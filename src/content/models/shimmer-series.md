---
name: "Shimmer Series"
category: "retrieval"
tasks: ["retrieval", "embedding"]
modalities_in: ["text"]
modalities_out: ["embedding"]
languages: ["en", "multilingual"]
domains: []
role: "base"
architecture: ""
training_stage: ["distillation"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "851KB~26MB（30K~250K token 词表）"
context_length: "2048"
family: "Shimmer"
base: "minishlab/blink-8M / blink-multilingual-64M"
license: "MIT"
author: "MinishLab"
updated: "2026-12-11"
published: "2026-12"
paper: ""
link: "https://huggingface.co/minishlab/shimmer-multilingual"
hf_id: ""
hf_collection: ""
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "MinishLab（model2vec 团队）的静态稀疏检索系列，定位 BM25 的无语料统计替代品：从 Blink 静态 embedding 改造，文档侧 tokenizer + 稀疏查表（每秒数十万篇），查询侧每 token 常数加权、免编码；表示完全由文档自身文本决定，可存为倒排索引 impact。英文版 shimmer（blink-8M 基座，30K 词表，851KB）：BEIR-15 43.0 / Decon-BEIR 50.8 / RTEB 39.6，多数基准超 BM25。多语言版 shimmer-multilingual（blink-multilingual-64M 基座，250K 词表）：MIRACL 全语料 18 语言 nDCG@10 34.40（BM25 20.44）全语种反超；MMTEB(Multilingual, v2.1) retrieval 51.91（44.16）。MIT（用户确认；仓库未附 LICENSE 文件）。"
tags: ["embeddings", "static-embeddings", "sparse", "retrieval", "multilingual"]
---

# Shimmer Series

## Overview

Shimmer 是 MinishLab（model2vec 团队）的静态稀疏检索系列，目标很直接：**替代 BM25，且不使用任何外部语料统计**。整个表示完全由文档自身文本决定——文档侧只需 tokenizer + 稀疏查表（每秒数十万篇），查询侧每 token 常数权重、免编码（encoding-free），零推理计算；权重可存为任意倒排索引的 impact，语料分布频繁漂移时不会像 BM25 那样失效。系列由 Blink 静态词表改造而来，两个成员：

- **shimmer**：英文版。https://huggingface.co/minishlab/shimmer 。基于 blink-8M（30,000×256 静态词表），76K 参数、851KB，整个仓库约 1.5MB。
- **shimmer-multilingual**：多语言版。https://huggingface.co/minishlab/shimmer-multilingual 。基于 blink-multilingual-64M，250,000 token 词表，模型文件约 26MB，覆盖 100+ 语言。

用法一致：`model2vec[sparse]`（≥0.12.1）`SparseStaticModel`，或 Sentence Transformers `SparseEncoder`；`encode_document` / `encode_query` 返回 scipy 稀疏矩阵，点积即得分。

## 模型特点

**英文版 shimmer**

- BEIR-15 nDCG@10 **43.0**（BM25 41.3，blink-8M 37.7）、Decon-BEIR **50.8**（48.5）、RTEB(eng, beta) **39.6**（32.2）、MTEB(eng, v2) 44.7（43.2）、BRIGHT 17.2（14.2）、MIRACL-en R@100 81.4（81.2）——多数基准超过 BM25。
- 与 150M 级学习型稀疏模型（SparseUP 等）整体仍有差距，但 LegalPinCite-par（51.5）、Finance（64.8）、BRIGHT-Pro（39.1）、LIMIT（R@2 **80.8**，对照组最好 74.2）上反超。

**多语言版 shimmer-multilingual**

- MIRACL dev 全语料（18 语言）nDCG@10 **34.40**（BM25 20.44、blink-multilingual-64M 23.75），18 个语种无一落后；R@100 **62.33**（43.95）。
- MMTEB(Multilingual, v2.1) retrieval **51.91**（BM25 44.16、blink 48.78）；MNanoBEIR **48.05**；NanoMIRACL **66.21**；RTEB(beta) **38.63**。
- BM25 的 MTEB tokenizer 对泰语、印地语、泰卢固语几乎产不出 term（分数趋零），shimmer-multilingual 在这些语言上领先 30 分量级。

## 训练要点

- 均由 Blink 静态 embedding 改造：dense 词表 → 稀疏表示 + 查询侧常数权重；词表级参数学习而非 transformer 训练，具体流程模型卡未详述（未证实）。
- 评测口径注意：MIRACL 为完整语料 dev 集（MTEB 榜用缩减语料，分数不可比）；MMTEB 侧剔除 LEMBPasskeyRetrieval（合成任务，测上下文长度而非检索质量）。

## 关键技术

- **encoding-free 查询**：查询侧无模型前向，权重为常数表——检索延迟只剩倒排索引查找，这是它与一切神经检索模型的本质区别。
- **无语料统计的稀疏表示**：文档表示仅由文本决定，规避 BM25 的全局统计依赖，同时保留词面匹配的可解释性。
- **per-language 全量对照**：多语言版公布 18 语言 × nDCG@10 / R@100 完整表格，BM25 与 dense 母模型双对照。

## 局限

- 静态词表路线，对 OOV 与形态丰富语言的词面敏感；深度语义匹配仍不及学习型稀疏/稠密模型——定位是「零成本换明显增益」。
- 仅文本；最大序列 2048。

## Links

- shimmer（英文版）：https://huggingface.co/minishlab/shimmer
- shimmer-multilingual：https://huggingface.co/minishlab/shimmer-multilingual
- model2vec：https://github.com/MinishLab/model2vec
- 母系列：Blink Series
