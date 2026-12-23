---
slug: post-31
title: "《Memory Tax: Dissecting the Net Value of Agent Memory》论文笔记"
tags:
  - agent
  - memory
  - RAG
  - evaluation
categories: 论文笔记
abbrlink: 46031
date: 2026-12-23 19:00:00
---

## Introduction

### Problem

长期记忆已是 long-horizon agent 的标准组件，表征形式层出不穷：flat store、层级生命周期管理、graph-based、trained policy。但一个基础问题始终没人系统回答：**建记忆相比直接从原始历史里检索（naive RAG），净值到底是正是负？** 既有记忆论文大多只和别的记忆系统比，naive RAG 要么缺席、要么配置语焉不详（作者在 Appendix B.2 逐篇核查了这一点），导致记忆的边际价值与"检索本身的价值"纠缠在一起。

### Motivation

记忆系统的复杂度在膨胀，而我们对其"复杂度是否买来收益"的理解没有同步增长。如果建记忆引入的信息重组反而丢失或遮蔽了证据，那么更复杂的系统可能只是更贵的系统。本文要建立一套以 naive RAG 为参照的净价值评估框架，并把"记忆税"（memory tax）这个概念系统地刻画出来。

### 一句话结论

**在多个个人 agent 记忆基准上，大量专职记忆系统跑不过调好的 naive RAG，净价值为负。** 记忆相对原始历史的"偏差"是双刃剑——有益的重组带来 memory benefit，但证据丢失、可及性下降、backbone 敏感放大构成 memory tax；在当前 retrieval-friendly 的基准上，后者常常盖过前者。

## Methodology

### 净价值分解

把历史 $H = \{h_1, ..., h_T\}$ 经 ingestion 处理成记忆 $M = I(H)$，查询时检索 $C = R(q, M)$ 再生成 $\hat{y} = G(q, C)$。以 naive RAG（最小加工、直接检索原始 chunk）为参照，逐 query 对比记忆系统与 RAG 的正误集合：

- **Memory benefit**：RAG 错、记忆对的 query（重组/蒸馏/聚合带来的收益）；
- **Memory tax**：RAG 对、记忆错的 query（证据在建记忆过程中丢失、被遮蔽或取不回）。

净值 = benefit − tax，为负则整体不如 RAG。

### 实验设置

- **基准**：LongMemEval-s、PersonaMem-v2（抽 20%）、MINT-Eval（抽 10%），按题型分层抽样。
- **系统**：12 个开源记忆系统，覆盖四类——flat store（A-MEM、SIMPLEMEM、MEMOS）、hier/lifecycle（MEMORYOS、LIGHTMEM、OPENVIKING）、graph-based（HIPPORAG2、PLUGMEM、MAGMA）、trained policy（MEM-T、MEMORY-R2）。
- **backbone**：Qwen3.5-4B、Qwen3.6-27B、GPT-5.6-luna(low) 三个，统一 embedding（Qwen3-Embedding-0.6B）与 reranker。
- **公平性关键**：不同系统的记忆单元粒度差异巨大（单 turn 到 session 摘要），固定 top-k 会让"检索预算"不可比。作者定义 **Retrieval Scope (RS)** = 检索到 QA 过程中 LLM 实际看到的记忆单元 token 数 / 系统可检索范围内全部单元 token 数，为每个系统调 top-k 使 RS 不低于 RAG (1-round) 且跨系统大致可比。

![准确率–成本 Pareto：naive RAG 位于左上，多数记忆系统花更多 token 却更低分](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2610.34073/fig1.jpg)

## Experiments

### 主结果：多数记忆系统净价值为负

Table 1（21 个系统–基准–backbone 组合）的核心事实：naive RAG（1rd/2rd）在绝大多数组合里是最好或次好。以 RAG (2rd) 为参照，12 个记忆系统里多数单元格为负差值，例如 OpenViking 在 LongMemEval-s 5.6-luna 上 −40.4，MAGMA 在 4B 上 −11.4~−14.0。作者在 Appendix B 做了三组 RAG 消融、审查了既往工作的 RAG 基线、验证了记忆系统配置公平性，排除"RAG 调太好"的解释。

### Tax 从哪来：faithfulness、accessibility、robustness 三维归因

**Faithfulness（§4.2）**：抽样原子事实追踪到记忆单元，标注信息损失程度。MemoryOS 98.4% 无损失，而 OpenViking 38.0% 的 facts 直接没有对应记忆单元、13.0% 重大损失。用 gold memory units（去掉检索失败）重放 QA 后 tax 下降，说明损失有一部分发生在 construction 阶段、不可恢复；但部分系统（MAGMA、LIGHTMEM）gold-mem 分数接近 gold-raw-turns 却仍远低于原始分——**证据保住了，却变得难取**。

**Accessibility（§4.3）**：多轮重放检索，统计取回全部 gold memory units 需要几轮。记忆系统首轮取回率低于 RAG，证据被埋得更深。微观机制有三种反复出现的模式：证据被**切碎**到多个单元、被**稀释**进无关信息、被**改写**（rephrase）削弱了与 query 的对齐。Figure 5 的 (query, evidence) 相似度对比直接显示记忆化后证据与 query 的 alignment 整体漂移。

**Robustness（§4.4）**：固定 QA backbone 换 construction 模型、或固定 construction 换 QA 模型，多数记忆系统的波动大于 RAG——模型依赖的中间操作给原始历史引入了额外变异源。长寿 agent 换 backbone 消费记忆是现实场景，这条税很实际。

### 评估侧：基准 headroom 让 tax 更可见

在 15 个记忆基准上跑 No Memory / IDF-keyword / RAG-Emb / RAG-Hybrid 四个朴素基线（Qwen3.6-27B）：EverMemBench-MCQ 上 RAG-Hybrid 达 82.7，LoCoMo 75.3；IDF-keyword 在部分基准上也能过 50。当前基准以 retrieval-friendly 查询为主，**naive RAG 已经把天花板顶得很高，留给复杂记忆的增益空间小，稍有损失就净亏**。这也顺带解释了轻量/无显式记忆的系统为何近年表现强势——它们"继承"了检索的收益又几乎不缴税。

![逐 query 正误重叠 Venn：记忆系统既解 RAG 解不了的题（benefit），也丢 RAG 能解的题（tax）](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2610.34073/fig2.jpg)

### 推广：经验记忆与世界模型记忆

- **经验记忆**（§5.1，ALFWorld/WebShop/Mind2Web/BigCodeBench/AppWorld/τ²-Bench）：web 类任务里把长轨迹蒸馏成 workflow 能赢 RAG，但 tool-use 类多个记忆方法输给 RAG——tax 跨场景存在，但幅度任务相关。
- **世界模型记忆**（§5.2，Context-as-Memory、MemoBench）：直接检索重注入原始帧的一致性（SSIM/LPIPS）优于 latent/cache 类记忆。tax 概念与记忆形式无关。

### 设计启示（§6）

三条不需要新架构的减税手段：

1. **Source augmentation**（construction 侧）：记忆检索之外并行检索原始历史、联合 rerank，给证据留一条回到源头的轻量恢复路径。SimpleMem 上 LongMemEval-s 73.6→82.8，tax 从 12.0 降到 5.2。
2. **Recursive/self-referential memory**（access 侧）：把过去的 query、证据与检索路径本身存入记忆，"remember how it remembers"，深轮次找到的证据可被相似 query 直接命中。
3. **Modeling future demand**（方向性）：AoT（ahead-of-time）记忆不知道未来 query，盲目扩大加工只会放大偏差；JiT（just-in-time）把计算挪到线上增加延迟。中间路线是把记忆看作隐式推荐系统——用过去的兴趣与访问模式预测未来 relevance，有选择地分配 construction 精力。

## 局限

- 基线选择是代表性而非穷尽的，遵循官方配置，系统特定调优可能改善部分结果；
- 基准以静态、离线、英文为主，长寿部署中的交错查询与多语言交互未覆盖；
- 成本限制：未测更强的 frontier 模型，部分基准用了分层抽样子集（PersonaMem-v2 20%、MINT-Eval 10%）；
- omni-modal、latent、parameteric memory 等形式留作 future work；
- memory tax 是**参照系依赖**的概念（本文相对 naive RAG 定义），换参照系数值会变——这不是缺陷，但引用结论时应说明参照。

## 个人评价

这篇论文的问法比答案更重要。Agent memory 是当下堆复杂度最凶的方向之一，而"先证明你比 naive RAG 强"这条最低标准，大量论文没过关。benefit/tax 分解 + RS 对齐的检索预算协议，是可以直接搬进任何记忆系统评测的现成方法论；尤其 RS 这个指标，指出了既往记忆对比中"同 top-k 不同预算"的隐性不公平，值得成为社区惯例。

两点保留。其一，headroom 分析暗示部分结论是**基准构造问题**而非记忆系统问题——retrieval-friendly 题占主导的基准天然偏袒 RAG，真实 agent 负载里需要跨时段聚合、偏好的 query 占比可能更高，tax 结论在这些负载下是否翻转，需要 deployment-scale 证据。其二，source augmentation 的增益也可能部分来自"双倍检索预算"而非恢复路径本身——RS 对齐是在系统间做的，系统内加一路检索是否重新引入预算不公平，消融里值得再抠。但整体而言，这是 2026 年 agent memory 方向最该先读的体检报告。
