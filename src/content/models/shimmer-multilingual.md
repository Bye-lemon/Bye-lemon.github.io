---
name: "shimmer-multilingual"
category: "retrieval"
tasks: ["retrieval", "embedding"]
modalities_in: ["text"]
modalities_out: ["embedding"]
languages: ["multilingual"]
domains: []
role: "base"
architecture: ""
training_stage: ["distillation"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "250,000 token 词表"
context_length: "2048"
family: "Shimmer"
base: "minishlab/blink-multilingual-64M"
license: "MIT"
author: "MinishLab"
updated: "2026-12-11"
published: "2026-12"
paper: ""
link: "https://huggingface.co/minishlab/shimmer-multilingual"
hf_id: "minishlab/shimmer-multilingual"
hf_collection: ""
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "MinishLab（model2vec 团队）的稀疏检索模型 shimmer 的多语言版：从 blink-multilingual-64M（250K 词表 dense 静态 embedding）改造的无语料统计稀疏检索，定位多语言 BM25 替代品。文档侧 tokenizer + 稀疏查表（每秒数十万篇），查询侧免编码。MIRACL 全语料 18 语言 nDCG@10 34.40（BM25 20.44，blink-ml-64M 23.75）、R@100 62.33（43.95）；MMTEB(Multilingual, v2.1) retrieval 51.91（44.16 / 48.78）；RTEB 38.63（36.80 / 27.62）。全部 18 语言一致反超 BM25；泰/印地/泰卢固等 BM25 词法失效的语言分差最大。model2vec[sparse] SparseStaticModel 或 ST SparseEncoder，返回 scipy 稀疏矩阵点积打分。license MIT 经用户确认（仓库未附 LICENSE 文件）。"
tags: ["embeddings", "static-embeddings", "sparse", "retrieval", "multilingual"]
---

# shimmer-multilingual

## Overview

shimmer-multilingual 是 MinishLab（model2vec 团队）2026 年 12 月发布的稀疏检索模型，是英文版 shimmer 的多语言延伸：从 blink-multilingual-64M 的 250,000 token 静态词表改造而来，目标与 shimmer 相同——**替代 BM25，且不使用任何外部语料统计**。文档侧只需 tokenizer + 稀疏查表即可索引（每秒数十万篇）；查询侧每 token 常数权重、免编码，零推理计算；表示完全由文档自身文本决定，可存为任意倒排索引的 impact。

## 模型特点

- **多语言一致反超 BM25**：MIRACL dev 全语料（18 语言）nDCG@10 **34.40**（BM25 20.44、blink-multilingual-64M 23.75），18 个语种无一落后；R@100 **62.33**（43.95）。
- **多套基准全胜**：MMTEB(Multilingual, v2.1) retrieval **51.91**（BM25 44.16、blink 48.78）；MNanoBEIR **48.05**（43.92）；NanoMIRACL **66.21**（52.32）；RTEB(beta) **38.63**（BM25 36.80、blink 27.62）。
- **词法弱势语种收益最大**：BM25 的 MTEB tokenizer 对泰语、印地语、泰卢固语几乎产出不了 term（分数趋零），shimmer-multilingual 在这些语言上领先 30 分量级。
- **轻量**：模型文件约 26MB；词表 250,000 token（dense 母模型 blink-multilingual-64M 为 64M 参数）。
- **用法**：`model2vec[sparse]`（≥0.12.1）`SparseStaticModel`，或 Sentence Transformers `SparseEncoder`；`encode_document` / `encode_query` 返回 scipy 稀疏矩阵，点积即得分；最大序列 2048。

## 训练要点

- 由 blink-multilingual-64M（mean pooling + cosine 的 dense 静态模型）导出稀疏表示；与英文版 shimmer 同设计，具体训练流程模型卡未详述（未证实）。
- 评测口径注意：MIRACL 为完整语料 dev 集（MTEB 榜用的是缩减语料，分数不可比）；MMTEB 侧剔除 LEMBPasskeyRetrieval（合成任务，测的是上下文长度而非检索质量）。

## 关键技术

- **encoding-free 查询**：查询侧无模型前向，权重为常数表——延迟只剩倒排索引查找。
- **无语料统计的稀疏表示**：文档表示仅依赖文本本身，语料分布频繁漂移时不会像 BM25 那样失效。
- **per-language 全量对照**：18 语言 × nDCG@10 / R@100 完整公布，BM25 与 dense 母模型双对照。

## 局限

- 静态词表路线，对 OOV 与形态丰富语言的词面敏感；深度语义匹配仍不及学习型稀疏/稠密模型。
- 仅文本；最大序列 2048。

## Links

- Hugging Face：https://huggingface.co/minishlab/shimmer-multilingual
- model2vec：https://github.com/MinishLab/model2vec
- 母系列：Blink Series（blink-multilingual-64M）
