---
slug: post-21
title: >-
  《Language Model Harnesses can be Compositional Generalizers》论文笔记
tags:
  - Agent
  - RL
  - RLM
  - Long Context
  - Compositional Generalization
categories: 论文笔记
abstract: '【arXiv:2611.28298】 Alex L. Zhang, Souradip Chakraborty, Omar Khattab. Language Model Harnesses can be Compositional Generalizers.'
date: 2026-12-23 16:00:00
---
## Introduction

### Problem："trajectory-as-a-prompt" harness 把泛化负担全压回 Transformer

现代 LM 以 agent 形式部署在 harness 里，但标准 harness（ReAct 一脉）的设计是**把全部 agent 历史追加进上下文**，让神经网络自己去泛化。随着 trajectory 增长，模型被迫对越来越扭曲、越 out-of-distribution 的历史做决策，典型症状是 context rot。更严重的是训练经济学：要在长程任务上训练，就得用 harness 采完整 rollout 来构造环境，成本高、泛化差——换新 harness 或新环境就要重新攒数据。

社区应对更难更长任务的方式是堆 scaffold 和工具，但本文指出一个被忽视的缺口：**通过训练学到的 harness 行为本身不一定可组合**。因为 orchestrator LM 在每步都要以"截至当前的完整 trajectory"为输入学正确策略，这本质上是要求 Transformer 同时跨长度和跨任务结构做泛化——而 Transformer 在这两点上恰恰不可靠。

### Motivation：在文本层面分解信息，让每个 LM call 都 locally in-distribution

本文把组合泛化的研究视角从**神经层面**（circuit、representation）转到**文本层面**：harness 能否塑造传给每个 LM call 的信息，使得未见任务复用已熟悉的局部计算。作者把这个性质叫 **locally in-distribution（LID）**——整体任务可以是全新的，但只要 harness 学会把问题分解，每一次具体的 LM call 看到的输入都是它单独能可靠求解的。

![](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2611.28298/fig1.jpg)

图 1：LID 概念图。RLM 这类 harness 通过为每个 LM call 塑形 prompt 实现组合泛化；而 ReAct 式的 "trajectory-as-a-prompt" harness 依赖 root LM 对不断增长的 trajectory 泛化策略，在 OOD prompt 上频繁出错。

三个关键 harness 抽象共同支撑 LID（图 2，正文描述）：**context offloading**（全量上下文留在环境里，模型只看切片）、**programmatic tool calling**（工具/中间状态在代码里操作，模型不必看见）、**sub-agent calling**（显式 fan-out 到其他 LM，各自 fresh context）。它们可以组合，组合后泛化效果更强。

### 一句话结论

RL 训练 RLM harness：只在短任务上训练即可泛化到 2–64× 更长的任务，以及跨域迁移到共享潜在解题结构的新领域；在此基础上提出 **surrogate harness training**——用 Opus 5.5 为 8 个困难长上下文基准各合成一个与真实任务零上下文重叠、但共享解题策略的便宜训练环境（甚至用假 sub-call 代替真调用），SFT 出 **RLM-27B**，在同 harness 下平均超 Qwen3.8-27B 12.4 分、推理 turns 少 3×、root 输入 token 少 6×；再叠加 harness 级递归（把学完的 solver 当成更大任务的可复用组件），四任务链式 meta-task 的 full-solve 率从 55.2% 提到 77.5%。

## Methodology

### 1. 对照的四种系统

实验对比四个最小抽象的实例（刻意不用任务专用 harness 设计，因 Pan et al. 证明其对整体能力影响可忽略）：

- **Base Transformer**：即 "trajectory-as-a-prompt"，直接条件于全部上下文；
- **Pi-mono**：ReAct 循环 + terminal/compaction/sub-agent 工具，长上下文 offload 到文件；
- **LM + REPL（CodeAct）**：程序化的 tool calling，砍掉 sub-agent 调用与输出截断，用于消融 sub-call 的价值；
- **RLM**：context offloading + 程序化 sub-agent 调用，depth=1 子代理（与原论文及 Ax、Prime Agent 一致；depth=1 与更高深度表达能力相同）。

### 2. §3 实验一：长度泛化（Table 1）

六个可控长度环境：MRCRv2（32–64K/2-needle → 2M–4M/8-needle，**64×**）、GraphWalks（≤128K → 256K–1M，2–8×）、LongBench-Pro（32K 英 → 256K 英，8×）、OOLONG（32K trec-coarse → 256K trec-coarse，8×）、OOLONG-Pairs（8K → 32K，4×）、Ada-LEval（8K → 128K，16×）。基座 Qwen3-30B-A3B-Instruct-2507，GRPO 只在短 split 上训练，长 split 用 YaRN 扩窗评估。

![](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2611.28298/fig3.jpg)

图 3：六个环境上的训练/评估 reward 曲线。RLM 的评估 reward 紧密跟随训练 reward（深色线），而 base Transformer 即使训练 reward 更高，评估 reward 也不跟随——这正是 LID 的证据：RLM 在短任务上学到的 root 编排轨迹直接被复用到长任务上。

两个关键观察：

- **context offloading 的 harness 普遍比裸模型泛化好**。base Transformer 短任务训练 reward 常常最高，但长任务上崩掉；RLM 训练 reward 涨得慢，却与长任务评估 reward 几乎重合。
- **代码不够用时，RLM 靠组合 sub-call 能力做 LID 长度泛化**。MRCRv2/GraphWalks 这类任务 CodeAct 写一段对短长任务都成立的代码就能泛化；但 OOLONG/OOLONG-Pairs 没有清晰的程序化解法，harness 必须组合 sub-agent 在 in-distribution 子任务上的能力。

### 3. §3 实验二：策略泛化（Table 2）

三个训练/评估域完全不重叠的环境：OOLONG（trec-coarse 问句 → spam 问句，32K→132K）、OBLIQ-Bench（写作风格类比 → 数学类比；Twitter 立场 → LLM 对话错误）。任务 token 描述差异巨大，base Transformer 训练 reward 正常涨但评估崩；Pi 因需要密集长上下文处理而吃力。RLM 泛化最好，评估 reward 趋势与训练 reward 一致——root LM 学到的高层策略（如 ranking）跨域复用，域相关的子任务下放给 sub-call。

### 4. §3 诊断：轨迹复用与局部可靠性

- **加权 Jaccard 相似度**：context-offloading harness 的评估轨迹与训练期某条成功轨迹的 token 相似度显著更高（图 10）；
- **相似度不是充分条件**：Pi 在短任务上学到的策略（固定子集阅读、手写长中间列表）在长上下文上不泛化，所以相似度高≠迁移好；RLM 在语义型子任务（OOLONG、Ada-LEval）上迁移最强；
- **子任务可靠性**：有中间标签的 OOLONG 上，sub-task 准确率训练/评估一致（附录 Table 19），支持"局部计算可靠复用"这一机制解释。

### 5. §4：RL 后训练可能不产生可组合行为

把 §3 的短任务 RL 迁移到 8 个更难的 held-out 长基准（Table 3：LongReason 118K、OOLONG-Real 175K、OBLIQ 278K、CorpusQA 451K、LooGLE-v2 675K、BrowseComp-Plus 456M、ExpertLongBench 31K、CTC-Bench 32K–1M）：

- 弱模型 Qwen3-30B-A3B-2507：短任务 RL 平均涨 7 分；强模型 Qwen3.8-27B 只涨 2.4 分，且 token 用量反而上升；
- 学到的行为强依赖初始策略：弱模型学会**少委托**、靠程序化解法；强模型学会**更可靠地 fan-out** 到 sub-agent。直接 RL 学来的行为不可组合——训练轨迹迁移很弱。

### 6. §4.2 核心方法：surrogate harness training

既然组合泛化允许我们只针对 harness 内**某一个** LM call（root）的行为做训练，那就构造与真实任务**零上下文重叠**、但共享解题策略的合成环境：

1. 给 Opus 5.5（Claude Code）一个公开可用的任务独立 split + 若干 base 模型的 RLM 轨迹，让它找出能用 Qwen3.8-27B 解该任务的候选 LM program；
2. 再让它构造一个上下文不与真实任务重叠的合成环境，使得同一 LM program 能同时解合成任务和真实任务；
3. **假 sub-call**：BrowseComp-Plus/ExpertLongBench/OBLIQ 三个环境，把子任务调用替换成预置 oracle 答案——因为目标只是 root 行为，子调用可以故意便宜甚至造假。

![](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2611.28298/fig6.jpg)

图 6：（a）surrogate harness training——在合成环境（便宜 rollout、工具/sub-call 可假）里训练，把行为迁移到真实环境（昂贵 rollout、真实工具/sub-call）；（b）递归——把学到的分解策略作为 tail call 组合，每个阶段都是一条完整 harness 轨迹。

轨迹生成：把 LM program 作为 hint 给 RLM，让它按 hint 解合成任务；GPT-5-mini 当 judge + 合成环境 reward 做接受判据。共生成 **8,015 条 root-only 合成 RLM rollout**（外加 LongReason 上 1,465 条 sub-agent rollout 用于靶向子任务行为），SFT 得到 **RLM-27B**。

效果（Table 4/5）：RLM-27B 平均 58.5，比 Qwen3.8-27B base（46.1）高 12.4 分，比"RL on synthetic"（52.9）也高 5.6 分；delegation 率 97.4%，turns 从 18.4 降到 6.5（3×↓），root 输入 token 从 263K 降到 44K（6×↓），40-turn 上限触发率从 32.9% 降到 1.1%。注意 **SFT > RL**：RL on synthetic 也涨 6.8 分但无效率收益，且在有/无 teacher hint 下收敛到不同行为。

### 7. §4.3 递归：对已学分解的组合泛化

从 RLM-27B 能解（97.5%）而 Qwen3.8-27B 不能（57.7%）的 87 个任务中随机取 4 个排成链式 meta-task：必须按序解出 $T_i$ 才能拿到 $T_{i+1}$ 的输入，共 2000 个随机 meta-task。关键对照：只给递归 hint 没用（反而更差，47.2%→32.1% 级别的回退），但**递归 SFT 数据**（depth=3 的尾递归：解完 $T_i$ 就 launch 一个 sub-RLM 解剩余 $T_{>i}$）把 full-solve 从 55.2% 提到 **77.5%**——每个 $T_i$ 在独立 fresh context 的 harness 实例里解决，root LM 的泛化压力骤降。

## Experiments 数据速览

- **长度泛化**：6 环境，训练只在短 split，RLM 评估 reward ≈ 训练 reward；base/Pi/CodeAct 多数环境崩；
- **域泛化**：3 环境跨域，RLM 评估 reward 趋势跟随训练 reward，其余系统不行；
- **主结果**：8 困难基准，RLM-27B 58.5 avg，+12.4 over base，+5.6 over RL-synthetic；效率 3× fewer turns、6× fewer root input tokens；
- **递归组合**：4 链 meta-task full-solve 55.2% → 77.5%（递归 SFT）。

## 局限

- 假 sub-call 只在三个环境上验证（Table 13 有 wall-clock 对比），其适用边界（哪些任务族的子调用不可假造）未系统刻画；
- 合成环境由 Opus 5.5 生成，LM program 的质量上限受 teacher 能力约束；且合成/真实环境的描述重叠度不一（Table 12：BrowseComp-Plus $J_3=0.021$ vs CTC $J_3=1.0$），污染控制靠人工核对 13-gram，难言干净；
- 递归实验只到 depth=3、4 任务链，更深递归与更长链的行为未验证；
- 所有结论绑定 RLM depth=1 设定与 Qwen 系基座，换 harness/基座的外推性未检验。

## 个人评价

问题切得准。"训练 agent 很贵、换环境就废"是当下 RL agent 训练的真痛点，而本文给出的解释框架（LID）干净且可操作：**泛化不需要发生在神经层面，可以发生在文本层面**——harness 把全局 OOD 任务改写成一组局部 in-distribution 计算的编排。这比"scale 就完了"的叙事更有指导意义。

方法上最有价值的两个点。一是 **surrogate harness training** 的"假 sub-call"洞察：既然训练 root 行为，子调用的答案可以是 oracle——这把长 wall-clock 任务的训练成本直接打下来（OBLIQ 合成环境 p50 从 213s 降到 47s），是对"环境工程"成本结构的重构。二是**递归 SFT 优于递归 hint** 的对照：说明"会分解"本身也是需要训练的行为，光告诉模型可以 tail-recurse 反而打乱已学策略——这对所有在做 agentic SFT 的人是直接可借鉴的阴性结果。

保留意见：主表的 +12.4 分里，LooGLE（51.4→82.0）和 ELB（53.1→71.2）贡献了大部分，这两个基准恰好是"LM program 模板固定、子调用密集"的类型，与方法的甜点区重合；CTC-Bench 上 39.8 的绝对分依然很低，说明对真正需要跨片段推理综合的任务，surrogate 策略迁移有限。另外合成环境的 teacher 依赖（Opus 5.5 找 program、GPT-5-mini 当 judge）让整条 pipeline 的成本被低估——省的是 rollout 成本，不一定是总成本。

如果你在搭长上下文 agent 或做 agentic RL 的数据工程，这篇的 LID 诊断指标（轨迹加权 Jaccard、sub-task 准确率一致性）和"假 sub-call"技巧都值得直接搬进工具箱。
