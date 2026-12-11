---
name: "shimmer"
category: "retrieval"
tasks: ["retrieval", "embedding"]
modalities_in: ["text"]
modalities_out: ["embedding"]
languages: ["en"]
domains: []
role: "base"
architecture: ""
training_stage: ["distillation"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "76K"
context_length: ""
family: "Blink"
base: "minishlab/blink-8M"
license: "MIT"
author: "MinishLab"
updated: "2026-12-06"
published: "2026-12"
paper: ""
link: "https://huggingface.co/minishlab/shimmer"
hf_id: "minishlab/shimmer"
hf_collection: ""
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "MinishLab 的稀疏检索模型，定位 BM25 的无语料统计替代品：从 blink-8M 静态 embedding 改造，文档侧只需 tokenizer + 稀疏查表（每秒数十万篇），查询侧每 token 常数加权、免编码；全部权重即 30,000 token 词表，可存为倒排索引 impact。76K 参数、851KB。BEIR-15 43.0 / Decon-BEIR 50.8 / RTEB 39.6，多数基准超 BM25；对比 150M 级学习型稀疏模型整体仍有差距，但 LegalPinCite、Finance、BRIGHT-Pro、LIMIT（R@2 80.8）上反超。无需语料统计，语料分布频繁变化或语义重叠重于精确匹配的场景适用。MIT。"
tags: ["embeddings", "static-embeddings", "sparse", "retrieval", "information-retrieval"]
---

# shimmer

## Overview

shimmer 是 MinishLab（model2vec 团队）2026 年 12 月发布的稀疏检索模型，目标很直接：**替代 BM25，且不使用任何外部语料统计**。它从 blink-8M 的静态 embedding 改造而来，整个模型只有 76K 参数（851KB），整个仓库约 1.5MB。

- 文档侧：tokenizer + 稀疏查表即可索引，速度达每秒数十万篇。
- 查询侧：每 token 常数权重，**查询免编码**（encoding-free），零推理计算。
- 表示完全由文档自身文本决定，可存为任意倒排索引的 impact，不需要语料或索引即可工作。

## 模型特点

- 极致轻量：30,000 token 词表上的稀疏表示，适合边缘部署与高频索引重建。
- 免语料统计：BM25 依赖 df/idf 类全局统计，语料分布变化时失效；shimmer 的文档表示只依赖文本本身，天然适配语料频繁漂移的场景。
- 使用方式：model2vec[sparse]（≥0.12.1）的 `SparseStaticModel`，或 Sentence Transformers 的 `SparseEncoder`；`encode_document` / `encode_query` 返回 scipy 稀疏矩阵，点积即得分。

## 训练要点

- 基于 blink-8M（30,000×256 静态词表）构建，具体训练流程模型卡未详述（未证实）；查询权重为每 token 常数，属于词表级参数学习而非 transformer 训练。
- 效果定位：BEIR-15 nDCG@10 **43.0**（BM25 41.3，blink-8M 37.7）、Decon-BEIR **50.8**（48.5）、RTEB(eng, beta) **39.6**（32.2）、MTEB(eng, v2) 44.7（43.2）、BRIGHT 17.2（14.2）、MIRACL-en R@100 81.4（81.2）——多数基准超过 BM25。
- 与 150M 参数、在检索数据上训练的学习型稀疏模型（SparseUP 等）相比整体仍有差距，但在 LegalPinCite-par（51.5）、Finance（64.8）、BRIGHT-Pro（39.1）、LIMIT（R@2 **80.8**）上反超——后者对照组最好成绩仅 74.2。

## 关键技术

- **encoding-free 查询**：查询侧无模型前向，权重为常数表——这是它与一切神经检索模型的本质区别，检索延迟只剩倒排索引查找。
- **无语料统计的稀疏表示**：文档表示仅由文本决定，规避了 BM25 的全局统计依赖，同时保留词面匹配的可解释性。

## 局限

- 仅英文；词表 30,000 token，对形态丰富语言与 OOV 词面敏感。
- 在需要深度语义匹配的任务上不及学习型稀疏/稠密模型，属于「零成本换明显增益」的定位。

## Links

- Hugging Face：https://huggingface.co/minishlab/shimmer
- model2vec：https://github.com/MinishLab/model2vec
- 多语言版：shimmer-multilingual（blink-multilingual-64M 基座，250K 词表）
