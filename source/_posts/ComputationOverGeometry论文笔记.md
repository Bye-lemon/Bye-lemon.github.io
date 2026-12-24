---
slug: post-40
title: "《Computation Over Geometry: Meaning Identity Is Computed, Not Shipped in the Embeddings》论文笔记"
tags:
  - Embedding
  - Paraphrase
  - Probing
  - Bi-encoder
  - Cross-encoder
categories: 论文笔记
date: 2026-12-24 19:30:00
---

## Introduction

### Problem：检索工业栈的地基假设可能是错的

整个 dense retrieval / RAG 工业栈建立在一个经验假设上：句子的含义是向量空间里的一个点，"两句话是否同义"可以通过比较两个独立编码的点来回答（cosine 相似度）。本文在 PAWS 式对抗 paraphrase 上检验这个假设，结论是——**同义判定不是 embedding 几何的性质，而是模型在 joint forward pass 里现场计算的关系**。

### 实验协议：overlap-matched PAWS-X

PAWS 的难点在于词袋重叠的 paraphrase 和非 paraphrase 对。作者进一步在每种语言×split 内部匹配 paraphrase 与非 paraphrase 的词法重叠度（gap < 0.02），使得"只看词重叠"的打分器只能到 chance（≈0.5）。在这个设置下，如果 identity 存在于几何中，它必须显形。

四种 pair readout 在同一份数据上比较：
1. **Separate cosine**：独立编码的 last-token 向量余弦。
2. **Separate probe**：两个向量上的 logistic probe（上界近似）。
3. **Late fusion**：两个向量拼接后接 probe——"只要拿到两个向量"的理论上界。
4. **Joint probe**：两句话拼接进同一个 forward pass，probe 最后一个 token 的 state。

外加 shuffle 对照（B 句换成同分布的另一句）：如果 probe 读的是"配对"而非"两句话出现过"，shuffle 必须塌回 chance。

## 核心结果

![Main AUC comparison](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2609.28290/fig1.jpg)

- **专用 encoder 全军覆没**：BGE/E5/GTE/MiniLM/E5-Mistral-7B 在 overlap-matched 确认集上 AUC 只有 0.55–0.65（峰值 0.70）。线性 probe 只能微调 0.02——不是"信息在但方向不对"，是**根本没有**。
- **late fusion 全部停在 chance**：3B–14B 现代模型 0.47–0.57。几何图景（P2）被证伪。
- **joint probe 0.90–0.96**：Llama 3 8B、Mistral 7B、Qwen2.5 1.5B–32B。shuffle 回到 0.46–0.54（P3 成立）——probe 读的是配对关系。
- **跨架构成立**：DeBERTa-v3 0.92、nli-DeBERTa 0.94、Flan-T5-base 0.95；encoder-decoder 小模型偏低但同号。
- **scaling 不涨几何**：14B 的 MaxSim 低于 7B；32B 的 separate cosine 0.569——规模永远不会把关系"搬"进向量。

### 深度位置

![Depth curves](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2609.28290/fig2.jpg)

信号在**中层**：Llama/Mistral 在 16/32 层，Qwen7B 在 21/28 层。postnorm 低于峰值——Qwen 保留已计算的关系，Llama 把它"花"在 next-token prediction 上。最终残差里从不存在这个关系。

### 一个算子，不是一个数据集 trick

- 六个独立训练的模型（Qwen/Llama/Mistral）的 joint 方向**两两相关 0.83+**，错误共现超独立假设 3 个数量级——计算的是同一个关系。
- 关系可蒸馏：1.5B student 用三个跨家族 teacher 的共识分数在**无标注**文本上训练，PAWS confirm 0.959，持平 7B teacher。
- 但 teacher 自己的独立向量**无法**线性重建这个关系（ridge 相关 −0.04~0.20）——算子装不进点。

### 微调 bi-encoder 的代价

MiniLM/BGE 在 leak-filtered PAWS 上微调到 0.87–0.93 可行，但：
- 迁移到 overlap-matched QQP 反而下降；
- STS-B Spearman 掉约 0.25。

向量可以被训练成携带 PAWS 判定标准，但那是**数据集特定的拟合**，代价是 aboutness 能力受损。没有获得通用的 meaning-identity 几何。

## 工程含义

作者在 FAQ 场景端到端验证（cosine 检索 + joint pass 认证）：
- trap bank 上 cosine top-1 只有 0.468，且 99% 的 out-of-KB 查询被自信地回答错（双胞胎顶替）；
- 融合 frozen PAWS 方向后 top-1 0.90，自信错误率 0.284 → 0.096；
- 1.5B 共识 reader 端到端复现（0.900 fused），推理时无需 7B，索引保持冻结。

实践公式：**用 embedding 做召回，用 joint pass 做身份认证**。bi-encoder 不该被要求做 cross-encoder 的工作。

## 局限

- 范围限于 PAWS 式 paraphrase + overlap matching；MRPC 上迁移有限（0.48–0.61）。
- Llama 3/Mistral 计算得出关系（0.90）但 verbalize 不出（verdict ≈0.61）——"mouth is optional"， mouth 和 circuit 是两回事。
- 主张针对的是"冻结独立编码上的 trained readouts 不可及"，不是信息论意义上的不存在。

## 判断

结果干净，对照设计（late fusion 上界 + shuffle 证伪 + 跨家族一致性 + 蒸馏不对称性）把"算子 vs 几何"这个二分逼到了死角。对做检索系统的人：如果你的应用需要判定"同一问题换了个说法"（客服 FAQ、去重、合规），在 cosine 后面加一个 joint 认证层，成本和 1.5B 推理相当。
