---
slug: post-27
title: >-
  《ForgeKernel: Self-Evolving Kernels Catching and Surpassing Experts and Agents》论文笔记
tags:
  - GPU Kernel
  - Code Generation
  - LLM Agents
  - Self-Evolution
  - Systems
categories: 论文笔记
abstract: >-
  【arXiv:2611.04998】 Yaojian Chen, Dazhi Peng, Yiyun Zheng 等 (Tsinghua / ModelBest). 自进化 kernel 生成系统：架构设计与代码实现分离、sealed reference 跨代更新、probe 验证的硬件知识库。NVIDIA Hopper/Blackwell 27 算子 29 配置 +10% geomean，Ascend 910C CANN-Bench 8 个 level-4 算子 +25.1%，截至 2026-10-30 居 CANN-Bench 2.0 三个榜单与 SOL-ExecBench FlashInfer-Bench 榜首。
date: 2026-12-23 17:40:00
---
## Introduction

### Problem：kernel agent 的两个结构性缺陷

专用 kernel agent 已能在部分算子上击败人类专家，但作者从优化轨迹里观察到两个反复出现的失败模式：

1. **架构早早固化**。工作划分（work partitioning）、数据流、流水线组织这些结构性决策在最初几次尝试就被定下，后续迭代全部是在这个架构内做局部调参。遇到结构性瓶颈时，agent 不会回头重审架构，只会继续微调——局部最优陷阱。
2. **run 结束即失忆**。一次 run 产出一个最优 kernel，但过程中验证过的发现（哪些 tiling 在该硬件上有效、哪个流水 stage 是瓶颈）没有沉淀为跨 run 可用的知识。下一次 run 从同一份初始知识重新开始，重新交学费。

### Motivation：向硬件学习，而不是向代码学习

作者主张 kernel agent 应该从**架构设计**出发而非从现有代码出发；用**测量验证过的硬件机制知识库**沉淀经验；并通过**自我进化**让一代 run 的输出成为下一代的 reference，实现"参考线不断上移"的持续优化。

### 一句话结论

ForgeKernel 在 NVIDIA Hopper/Blackwell 上 27 算子 29 配置中 25 个追平或超过专家库（geomean +10% 相对摘要口径，正文 operator 级 +1.6%）；Ascend 910C 上 CANN-Bench Season 1 决赛 8 个 level-4 算子相对公开最优 +25.1% geomean；截至 2026-10-30，ForgeKernel 生成的公开提交居 CANN-Bench 2.0 全部三个榜单（910C/950DT/950PR）与 SOL-ExecBench FlashInfer-Bench 榜首。对其它生成系统已发布 kernel（K-Search/KDA/CAKE）geomean +39.4%。

## Methodology

### 1. 总览：双 agent 分离

核心设计是把**架构推理**与**代码实现**拆给两个 agent（Figure 2）：

- **Architecture agent**：持有设计决策权。输入算子定义、输入配置、目标硬件与 reference 证据，产出计算组织、数据流、调度与硬件映射决策，并组织成**里程碑计划** $M_0, M_1, \ldots, M_k$。每个决策必须写明设计选择、支撑证据与预期效果，并区分"直接观测"与"待验证假设"。$M_0$ 只要求正确性与架构约束，不设绝对性能门槛。
- **Coding agent**：持有实现权。按计划实现计算、访存、同步，负责编译调试与计划约束内的局部优化。**它拿不到 reference kernel 的源码**——harness 强制执行这条边界，防止实现锚定到参考实现上。
- 接口是单向的：设计计划向下，实现反馈与测量证据向上。harness 负责正确性检查、配对计时（candidate 与 reference 在同一 GPU job 内计时）与机制验证。

![](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2611.04998/fig2.jpg)

图 2：ForgeKernel 架构。arch agent 分析 sealed reference（NCU/timeline 探测）→ 里程碑构建 → coding agent 实现决策行 → 里程碑 gate → shipped kernel； plateau 时回到 arch agent 重析重蒸馏；shipped kernel 成为下一代 reference。

### 2. 自进化（Self-Evolution）

两层闭环：

- **run 内计划修订**：优化停滞或里程碑验收受阻时，把实现轨迹与测量证据（必要时补探测实验）交回 arch agent 重审架构决策。结构性改动从最早受影响的决策重启实现（必要时回到 $M_0$）；无收益则回滚并记录失败条件。
- **跨 run reference 更新（sealed reference）**：通过正确性与性能验收的 kernel 被"封印"为下一次优化的 reference——**可运行、可计时、可 profile、可反汇编，但源码不可见**。新 run 的 agent 把它当黑盒分析，提炼其验证过的架构决策作为设计参考。终止条件：某代增益不超过测量噪声地板，或预算耗尽。

这个"promote / forge"对比是全文的问题陈述（Figure 1）：单 run agent 架构早早 settle、知识被丢弃；自进化 agent 每一代从上代终点出发，知识按 GPU 组织、跨算子共享，由硬件而不是 run 预算决定何时停止。

![](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2611.04998/fig1.jpg)

图 1：(a) goal-mode 单 run——架构早早固化、知识随 run 丢弃；(b) 自进化算子 agent——每个被接受的 kernel 是下一代 reference，知识库跨算子复用。

### 3. 硬件知识库（Knowledge Validation & Reuse）

知识库按目标硬件架构组织，每条记录：**机制描述、适用条件、触发症状、最小可运行示例、已知局限**。关键在准入门槛——候选机制必须在目标 GPU 上通过**独立 probe 验证**并附测量证据才能入库。后续 run 中 arch agent 按当前任务的测量特征与条目适用条件检索并显式引用，coding agent 在里程碑内实现对应机制；里程碑验收仍检查其当前任务中的实际效果。入库与使用全程留痕（provenance），支持跨 run 追溯。

## Experiments

### 1. 设置

硬件：H100 80GB (SXM, 132 SM)、B200 (148 SM)、Ascend 910C。arch/coding agent 分别用 Claude Fable 5.1 / Claude Opus 5。默认协议：sealed reference（无源码访问）；冷 L2 缓存下测 device 执行时间，$S = T_{ref}/T_{candidate}$，配对计时；正确性用各算子来源 benchmark 的容差；禁止 candidate 调用或委托 reference。对比对象：FlashAttention4、DeepGEMM、cuBLAS、cuDNN、FlashInfer、FlashMLA、FlashQLA 等专家库，以及 K-Search、Kernel Design Agents (KDA-v0.5)、CAKE 的已发布产物（在本文环境重新计时）。

### 2. 公开榜单（Table 1）

CANN-Bench v1.1 (Ascend 910C)：覆盖 53 算子，标准集 1,060/1,060、隐藏集 4,185/4,240 通过，总分 8566.1110 第一；geomean 加速 1.759×/1.854×（标准/隐藏），加权 1.835×。SOL-ExecBench FlashInfer-Bench (B200)：26/26 kernel、660 workload 全解，SOL Score 0.8152 第一，Fast1 = 647/660 (98.03%)，平均加速 5.54×。

### 3. 算子级对比

Hopper/Blackwell 22 配置中 18 个追平或超过专家库、另 3 个在 1% 以内，geomean +1.6%；对 7 个已发布的其它系统 kernel 全部追平或超过，geomean **+39.4%**（Figure 4——K-Search 的 MLA decode 上 +170.6%，说明这些产物本身相对专家库有很大水分可挤）。

![](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2611.04998/fig4.jpg)

图 4：相对 K-Search / KDA / CAKE 已发布 kernel 的增益。Hopper 四项来自 K-Search，Blackwell 四项来自 KDA-v0.5 与 CAKE。

Ascend 910C 上 8 个 level-4 算子（GQA、GMM-SwiGLU-Quant、GRU、LSTM、MHA、MLA、MLA-Prolog、SparseFA）全部超过同榜公开最优，geomean **+25.1%**（Figure 5）。

![](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2611.04998/fig5.jpg)

图 5：相对 CANN-Bench Season 1 决赛榜公开最优的增益（按同一 baseline 的加速比换算）。

### 4. 自进化实验（Table 2）

两条路径都验证 reference 更新的复利效应：

- 无参考生成 → 再以自产 artifact 为 reference：GDN prefill fwd 初始已 +82.6%（超专家库），再进化 +9.5%，累计约 **+100%**；GQA fwd 累计约 +29%；DeepSeek-V4.1 融合稀疏注意力 prefill（$s_q$=4096，$s_{kv}$=32768，topk=640，B200，单 coding agent 每代约 24h）：初始 +5.3% 超 FlashMLA → 一代后 +10.0% → 累计 +15.5%。
- 专家库 reference → gen 0 → 自进化两代：GQA fwd 相对专家库累计约 +15%。

### 5. 消融（Table 3）与机制分析

逐模块拆除：去掉里程碑模板在 GDN prefill-fwd 上大幅掉分（attention bwd 无模板时输出容差能过但内部精度降低）；去掉计划修订在三个任务全面下降；去掉知识库后 DSA 稀疏注意力 fwd 从 +3.71% 掉到 +1.78%。GQA/DSA 案例分析（§4.5，正文有大幅描述，附录 A 有完整记录）显示：revision 触发的架构改动——grid geometry 从 1×32 改 2×16 配 per-CTA KV 分片、DSA sparse attention 的 Score 重算从 online softmax 缓存改为 fp32 partials 显式重算——都是**结构性**的，单 run agent 在自己的初始架构内不会做这种决定。

知识溯源（Figure 6）展示了两条知识迁移链：DSA 的 fp32 partials 机制来自 GEMM 任务的矩阵乘经验；GQA 的 per-CTA 分片方案反哺 MHA。66 条入库条目中 46 条被后续 run 复用，2 条经 probe 验证后被修正——验证了"测量准入 + 跨算子共享"不是摆设。

## 局限

作者自述：不同 run 之间可能存在知识库初始状态差异；消融覆盖面有限（每配置一次 run，无多次重复取均值/方差——Table 3 脚注提到 DSA 无 KB 用了不同输入单独报告）；未量化单次进化的 token/时间成本（DeepSeek-V4.1 案例每代约 24h 是唯一的成本线索）；噪声地板的具体阈值未给出。我的补充：+1.6% 的 operator 级 geomean（相对摘要 +10%）与 +39.4%（对其它系统产物）并置阅读才有正确尺度——对**打磨过的专家库**优势是"追平到 +8%"量级，大幅领先的场景主要出现在对手 artifact 未经同等打磨时；榜单成绩（+25.1%、榜首）依赖 benchmark 自身的评分权重（编译 0.2/正确性 0.3/性能 0.5），泛化到其它 harness 需谨慎；"机制蒸馏"目前全靠 LLM 归纳 + probe 验证，没有机制正确性的形式保证。

## 个人评价

这是 OpenBMB/面壁那一脉（agent + systems）路线的集大成之作，问题的提出非常锋利：**把 kernel agent 的瓶颈从"模型写代码能力"重新定位到"知识是否跨 run 复利"**。两个设计决策我认为是真正的贡献增量：

1. **sealed reference**——只给测量证据不给源码，逼 agent 蒸馏"架构决策"而非"抄代码"，这个接口设计干净且可复用；
2. **probe 验证的知识库准入**——把 LLM 的硬件机制叙述降级为"假设"，只有独立 probe 验证过才能指导后续 run，这是对 agent 幻觉的标准工程化解法。

Figure 1 的问题陈述值得收藏：它把"goal-mode 单 run"的两个失效模式（架构固化、知识丢弃）画成了时间线对比，是写 system paper 的范式级 figure。短板也清楚：单 run 无重复实验，统计强度弱；"自进化收益 vs 成本"（每代 24h、Claude Opus 5 级别的 token 消耗）没有正面回答——它证明了天花板在移动，但没证明这条路比"更多并行单 run"便宜。
