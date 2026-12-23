---
slug: post-26
title: 《Reducing Representational Interference in Retrieval Embeddings with Trainable Prefix Tokens》论文笔记
tags:
  - Information Retrieval
  - Dense Embedding
  - Attention Sink
  - Prefix Tokens
categories: 论文笔记
abstract: '【arXiv:2611.07298】 Seongtae Hong, Youngjoon Jang, Jungseob Lee, Chanjun Park, Heuiseok Lim (Korea University / Soongsil University). Trainable [DUMP] prefix tokens reduce representational interference in retrieval embeddings, +2.46% standard / +2.41% long-context retrieval.'
date: 2026-12-23 17:20:00
---
## Introduction

### Problem：池化前的 token 级噪音被压进检索向量

Embedding 模型把变长文本压成定长向量，靠 pooling 或 token-selection（[CLS] / mean / last-token）完成。这个压缩瓶颈有个副作用：**与语义无关的 token 级残差信号**——位置模式、特殊 token 伪影、attention sink 引起的注意力偏置——会缠进最终的检索表示，稀释判别力。标准的对比检索微调只在宏观 embedding 层对齐 query–passage，并不显式控制池化前这些噪音如何被表示和路由。

### Motivation：给噪音一条专用的"下水道"

ViT 的 register token（Darcet et al. 2024）用可学习 token 吸收高范数 outlier、净化特征图——同一思路可以搬进检索编码：**在输入前加可训练前缀 token，让它们充当专用语义缓冲，把 sink 注意力从内容 token 引开**。架构、池化、损失全不动，pluggable。

### 一句话结论

在 query 和 passage 前拼 $K=4$ 个可训练 [DUMP] token，用标准 InfoNCE 训练即可。6 个 embedding 模型（4 encoder + 2 decoder）上平均相对提升 **2.46%**（标准检索）/ **2.41%**（LongEmbed 长上下文），无辅助损失、无结构改动；token 级分析显示 [DUMP] token 降低了低信息 token 的激活范数并把它们的注意力从 [CLS] 引开。

## Methodology

### 1. Dump-Token 条件编码

向词表加入 $K$ 个索引化特殊 token [DUMP1]..[DUMP$K$]，嵌入初始化进 embedding matrix 后与模型参数联合训练。对 $x \in \{q, p\}$ 前拼前缀：

$$\tilde{x} = [DUMP_1] \cdots [DUMP_K] \oplus x$$

前向时前缀通过 self-attention 与正常 token 交互，吸收结构性/无信息噪音。**池化策略不变**（仍作用于默认目标如 [CLS] 或 last token），但上下文化表示已受前缀影响。微调与推理用同一前缀编码；[DUMP] token 不接受单独监督，只通过检索损失更新。

### 2. 训练目标

标准 InfoNCE：

$$\mathcal{L}_{NCE} = -\log \frac{e^{s(q_i, p_i^+)}}{e^{s(q_i, p_i^+)} + \sum_{j=1}^{n} e^{s(q_i, p_{i,j}^-)}}, \qquad s(q,p) = \cos(e_q, e_p)/\tau$$

对比信号经全序列注意力分布回传进 [DUMP] 嵌入，自然优化它们管理非语义线索的能力。

## Experiments

### 1. 设置

模型：encoder 侧 gte-en-mlm-base、NeoBERT-base、EuroBERT-210m、bge-m3-retromae（[CLS] pooling）；decoder 侧 ettin-decoder-150m、MobileLLM-R1-140M（last-token pooling）。数据 110k：100k RLHN（重标 hard negative，缓解 false negative）+ 10k MLDR（长文档）。1 epoch、max len 8192、lr 1e-4、温度 20.0、bf16 + gradient caching、global batch 256。评测：MTEB/BEIR 硬负版（NQ、HotpotQA、Quora、DBPedia、MS MARCO）+ MTEB Wikipedia + LongEmbed，指标 nDCG@10。

### 2. 主结果（Table 1）

所有 6 个模型全面提升。encoder 例：EuroBERT 0.5786 → 0.5884；decoder 例：ettin-decoder 0.4377 → **0.4775**（+3.98）。值得注意的是 decoder 增益普遍大于 encoder——decoder 作为 embedding 模型时 last-token pooling 对 sink 行为更敏感，前缀缓冲的收益空间更大。

### 3. 长上下文（Table 2）

LongEmbed 上 6/6 模型全升：gte-en-mlm 0.4797 → 0.5024（+2.27），ettin-decoder 0.3330 → 0.3498。长输入池化时竞争信号更多，[DUMP] 的"引流"作用更值钱——与动机一致。

### 4. token 数量消融（Figure 1）

$K \in \{1,2,4\}$ 非单调。gte-mlm 上 $K=2$ 平均最好（$K=4$ 反伤 NQ）；MobileLLM-R1 上 $K=4$ 平均增益最大（DBPedia +4.31）。最优 $K$ 是数据集/模型相关超参，但"有比没有好"在所有设定成立。

![](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2611.07298/fig1.jpg)

图 1：$K=1/2/4$ 相对无 [DUMP] 基线的 nDCG@10 变化。上排 gte-mlm，下排 MobileLLM-R1-140M；增益非单调，但普遍为正。

### 5. [DUMP] 在内部做了什么（Figure 2）

gte-en-mlm 上的 token 级分析（低信息 token 用 NLTK 英文 stopword 标识）：(a) 基线模型低信息 token 的最终层 L2 范数偏高（massive activations 现象），加 [DUMP] 后其范数被压低，而 D1–D4 形成接近 [CLS] 的稳定激活范围；(b) 低信息 token 发出的注意力从 [CLS] 被重新分配到各 [DUMP] token——D1–D4 按前缀位置依次承接。即 [DUMP] token 提供了替代性前缀位置，把噪音注意力从序列表示上引开。

![](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2611.07298/fig2.jpg)

图 2：(a) 分组平均 L2 范数；(b) 低信息 token 指向 [CLS] 与 D1–D4 的最后一层注意力权重（×$10^5$ 缩放）。灰=基线，蓝=加 [DUMP]。

## 局限

作者自述：token 数 $K$ 需要按模型/数据集调；分析只在一个模型（gte-en-mlm）上做了 token 级验证。我的补充：提升量级（平均 2.4%）在绝对 nDCG 上是 0.01 上下，论文未报告方差/显著性，且训练数据只有 110k、1 epoch，增益与继续训练的交互未知；"低信息 token = stopword"的代理较粗，attention sink 与 stopword 集合并不重合；decoder 侧 gain 大但样本只有两个模型，"decoder 更受益"的结论强度有限。另外 [DUMP] 是训练期方案——已有模型不能像 register token 那样直接 inference 时插入，必须重训。

## 个人评价

问题真实（embedding 的池化瓶颈与 sink 纠缠）、方案极轻（只加 token）、分析到位（Figure 2 的范数+注意力双面板是全文最有说服力的部分——不止报分，还展示了机制）。属于"小而正确"的工作：机制解释与 ViT register token 对齐，实验覆盖面够用但不出彩。

最值得记住的是 Figure 2(b)：stopword 类低信息 token 的注意力被**逐位置**分配给 D1–D4，说明模型把前缀当作可寻址的垃圾桶而非单一 sink——这给"可路由 sink"设计提供了直接证据。对实践者：给检索 embedding 微调加 4 个前缀 token 是近乎零成本的默认增强，值得进训练配方。
