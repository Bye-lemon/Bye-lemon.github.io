---
slug: post-24
title: 《The Surprising Effectiveness of Deleting Weights in LLM Post-Training》论文笔记
tags:
  - LLM
  - Fine-tuning
  - Sparsity
  - Continual Learning
  - GRPO
categories: 论文笔记
abstract: '【arXiv:2611.10866】 Jack Lu, Zhenbang Yang, Mike Lasby, Tejas Pote, Yani Ioannou, Mengye Ren. Deletion Tuning: zeroing fewer than 0.05% of weights matches full fine-tuning across RLVR, SFT, and on-policy distillation.'
date: 2026-12-23 16:40:00
---
## Introduction

### Problem：后训练到底需要"改"多少参数

要让预训练 LLM 获得新能力，全量微调（FFT）改每一个参数，LoRA 学一个低秩增量，MTH/SHiRA 在选中位置写浮点值。一个被忽视的问题是：**能力获取能不能只靠"选择留哪些权重"来完成**——不写任何新数值，只把极少数权重置零。

### Motivation：微调解密集分布在预训练权重附近

近年证据指向同一方向：任务专家解密集分布在预训练权重邻域（Neural Thickets），RL 微调只动 5–30% 参数，且更新落在 principal weights 之外、谱几乎不动（Zhu et al. 2026 的 RLVR signature）。作者把这个观察推到极致：**如果只学习一个二元 mask（每个权重保留还是删除），能否在三种后训练范式下都匹配 FFT？**

### 一句话结论

能。**Deletion Tuning** 只对 transformer block 的 gate projection 学习一个二元 mask，置零少于 **0.05%** 的权重，在 RLVR（GRPO）、SFT、on-policy distillation（SDFT）三种范式、两个模型家族、0.5B–30B 共 8 个基座上，在每个设定的最大规模处匹配 FFT（Llama8B GSM8K 83.55 vs FFT 83.24；Qwen7B SimpleRL-Zoo 52.32 vs 51.89；Qwen3-30B-A3B MoE 58.54 vs 58.43）。mask 比 rank-1 LoRA 还小，比 FFT checkpoint 小 **3600–4700×**；且遗忘显著更少——prior-task 准确率全程贴近基线，而 FFT/LoRA/MTH 最多跌 5.4 分。

## Methodology

### 1. 形式化

对目标权重矩阵 $W \in \mathbb{R}^{d_{out} \times d_{in}}$ 配一个同形可训练 logit 矩阵 $G$。第 $t$ 步前向用 sigmoid 松弛：

$$W^{(t)} = W \odot \sigma(\alpha(t) G)$$

锐度 $\alpha(t)$ 从 $10^3$ 线性升到 $10^4$（mask sharpening），训练末 sigmoid 退化为 $G=0$ 处的硬阈值。部署时直接用硬 mask：

$$\tilde{W} = W \odot \mathbf{1}[G > 0]$$

即每个权重要么保持预训练值，要么置零。**整个 adapter 就是每权重 1 bit**。软/硬 mask 在部署时的精度差不超过 0.08 分。梯度经软 mask 回传，on-policy rollout（GRPO/SDFT）用硬 mask 采样。

### 2. 目标层与初始化

目标层选 SwiGLU MLP 的 **gate projection**（每个 block 一个权重矩阵）——沿 GLU 专用剪枝文献把 gate/up/down 通路视作耦合的稀疏化结构。初始化用 **Wanda prior**：按 Wanda 分数 $s_{ij} = |W_{ij}| \cdot \|X_j\|_2$ 的 $\eta$ 分位数把 $G_{ij}$ 分成两簇高斯 $\mathcal{N}(0.03, 0.01^2)$ / $\mathcal{N}(-0.03, 0.01^2)$，默认 $\eta = 1/2048$，初始硬 mask 约置零 0.18%。训练目标即各范式的原损失（SFT 的 NLL / GRPO 的 clipped surrogate / SDFT 的 forward KL）加上 MaskLLM 的稀疏正则 $-\lambda \|\tilde{W}^{(t)}\|_2^2$（SDFT 时 $\lambda=0$，EMA teacher 已提供锚点）。**不约束稀疏率**，删除多少由训练自己决定。

### 3. 存储与部署

mask bit 流用 NumPy bit-pack + zstd 压缩：Llama1B 压到 **1.0 MB**，Llama8B **8.4 MB**（约 0.03 bit/目标权重）。换任务只需加载一个 bitmask 往基座权重里散零，不用换整个 checkpoint。

![](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2611.10866/fig1.jpg)

图 1：Deletion Tuning 总览。预训练权重 $W$ 冻结，唯一可训练参数是 gate logits $G$；训练中每个权重乘平滑 mask $\sigma(\alpha G)$，锐度 $\alpha$ 渐升直至退化为硬阈值；部署时正 logit 保留原值、负 logit 置零——adapter 即每权重 1 bit。

## Experiments

### 1. GRPO 主结果（Table 1/2）

六个基座（0.5B–8B）+ Qwen14B + Qwen3-30B-A3B MoE。每个设定最大规模处匹配 FFT：Llama8B GSM8K 83.55 vs 83.24；Qwen7B 52.32 vs 51.89；Qwen14B 55.43 vs 54.87；30B MoE 58.54 vs 58.43（MoE 里 mask 128 个 expert 的 gate projection，router 不动）。小规模时恢复到 FFT 的 90–99%，**随规模 gap 收敛**。adapter 尺寸在所有规模上都是最小：0.5 MB（Qwen0.5B）到 29.6 MB（30B MoE），对比 FFT 的 1.9 GB–116 GB。

### 2. 新能力获取（Table 3, pass@k）

与剪枝文献"保持基线能力"的目标相反，Deletion Tuning 用稀疏本身当学习机制。pass@k 上全面领先 base：Llama8B 在 $k=128$ 时 base 95.29 vs Deletion Tuning 99.62——base 模型 128 次采样全解不出的题，Deletion Tuning 能解出。

### 3. 收益来自学习 mask 而非 Wanda prior（Table 4）

对每个 run 扫 8 个稀疏率做 one-shot Wanda 剪枝取最好成绩：best-Wanda 与 base 差距不超过 2.4 分，而 Deletion Tuning 同初始化涨最多 53.2 分。**学习过程本身是收益来源。**

### 4. 遗忘（Figure 2）

按 Shenfeld et al. (2026b) 的框架，forward KL 是遗忘的预测器。Llama 三个尺度上：FFT 的 forward KL 到 step 348 达 1.0–1.5，prior-task（HellaSwag/MMLU/TruthfulQA/WinoGrande/IFEval/HumanEval 六基准均值）跌 1.3–3.1 分；LoRA/MTH 的 forward KL 达 0.4–1.3，prior-task 最多跌 5.4 分；Deletion Tuning 的 forward KL **全程 ≤0.05**，prior-task 准确率始终在基线 1 分以内。关键对照：MTH 99.95% 只训 0.05% 参数，与 Deletion Tuning 删除的 0.035–0.046% 相当，却照样遗忘——**不是"改得少"而是"删除"这个操作本身保持了低扰动**。

![](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2611.10866/fig2.jpg)

图 2：三个 Llama 尺度上的训练动态。(a) GSM8K 上训练策略与基座策略间的 forward KL（遗忘预测器）；(b) 六任务 prior-task 套件相对基线的准确率变化。Deletion Tuning（蓝）全程贴基线，其余方法系统性漂移。

### 5. 为什么有效：更新几何（Figure 3）

在保存的 checkpoint 上比较 $\Delta W = W^+ - W_0$ 的三个几何量：

- **Stable rank**：Deletion Tuning 66–93，远高于 LoRA r=1 的 1–2，远低于 MTH 的 410–650；
- **Spectrum drift**：Deletion Tuning 与 FFT 的比值在 1.4× 内；LoRA r=1 在 Llama8B 上漂移最多达 FFT 的 84×；
- **Principal-weight overlap**：Deletion Tuning 0.43–0.46，匹配 FFT 的 0.41–0.46（低于随机基线 0.5，即 Zhu et al. 2026 报告的 RLVR signature）；LoRA/MTH 停在随机基线附近。

解释：低谱漂移 + 低于随机的 principal-weight overlap 是 RLVR 更新的几何签名。LoRA 有秩上限、MTH 的位置是随机选的，而 Deletion Tuning 两个限制都没有——既能学改哪些权重又无秩约束，所以能达到 FFT 式几何。

### 6. SFT 与 SDFT（Table 5/6）

- SFT（MMLU-Pro 14 学科 + BBEH 23 子任务）：Llama3B 上匹配 FFT（MMLU-Pro 22.28 vs 21.19，BBEH 11.39 vs 11.39）。SFT 是逐 token 稠密更新，比 GRPO 稀疏更新对"只能删除"的 adapter 是更难的考验。
- SDFT（ToolAlpaca 工具调用 + Science 科学问答，Qwen7B）：ToolAlpaca 69.07 vs FFT 68.04，Science 70.61 vs 71.20，打平。

### 7. 超参鲁棒性（§5.7）

$\eta \in \{1/2048, 1/4096, 1/8192\}$、lr、$\lambda$ 扫动下，Llama8B 所有设定距最优不超过 1.6 分、Qwen7B 不超过 3.2 分；$\eta$ 变 4× 精度变化 ≤1.7 分。主实验用同一套配置，无逐基准调参。

## 局限

作者自述：训练期需为每个 mask 权重保存一个 logit，训练显存低于 FFT 但高于 LoRA（可把 logits 限制在候选权重子集来补）；未验证持续学习序列任务（遗忘低使这是自然下一步）；mask 的可组合性（如按 union 合并不同任务 mask）只是设想。我的补充：匹配 FFT 的现象目前只在"每个设定的最大规模"成立，中等规模仍有 1–6 分 gap，说明删除法在小模型上的表达能力受限于 gate projection 的冗余度；删除率<0.05% 也意味着该方法的收益本质是"找到那几百个权重"，其可解释性分析（哪些权重被删）在文中只做了一小节级别的讨论。

## 个人评价

问题干净，答案干净，实验扎实（8 基座 × 3 范式 × ID/OOD × 消融 + 几何分析），是近期后训练效率方向少有的"一句话能讲完、且每个 claim 都有对照"的工作。最有信息量的单点是 Table 4 + Figure 2 的组合：Wanda prior 本身几乎不涨点（排除初始化红利），同参数量的 MTH 照样遗忘（排除"改得少"解释）——两个阴性对照把"删除"这个机制单独拎出来证明了有效，这比主表的匹配 FFT 更有说服力。

实践上，1–8 MB 的 bit-mask adapter + 换任务只散零不换权重，对多租户部署和持续学习场景是直接可用的工程方案；删除率作为可解释性切口（哪些权重被删、删了代表什么）也值得后续深挖。

保留意见：全部实验只在 gate projection 上做（依赖 SwiGLU 的耦合结构先验），对 attention 投影是否同样有效未验证；"匹配 FFT"的评测都用 best-checkpoint 协议，方差信息有限；0.05% 删除率意味着该方法找到的"有效子网络"极小，它到底是普遍现象还是 GRPO/SFT 任务的特例，需要跨任务类型的持续学习实验来裁决。
