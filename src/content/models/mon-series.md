---
name: "mOn Series（mDenseOn / mLateOn / mSlideOn）"
category: "retrieval"
tasks: ["embedding", "rerank", "retrieval"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "307M~339M"
context_length: ""
family: "On (LightOn)"
base: ""
license: "Apache-2.0"
author: "LightOn"
updated: "2026-12-04"
published: "2026-12"
paper: "https://arxiv.org/abs/2607.27178"
link: "https://huggingface.co/collections/lightonai/mdenseon-and-mlateon"
hf_id: ""
hf_collection: "lightonai/mdenseon-and-mlateon"
collection_models: ["lightonai/mDenseOn", "lightonai/mLateOn", "lightonai/mSlideOn"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "LightOn 多语言检索三件套：mDenseOn（307M 稠密单向量）、mLateOn（307M ColBERT 多向量 late-interaction）、mSlideOn（339M 稀疏倒排，SAE 预训练 + Matryoshka 稀疏度）；translate-train 覆盖 9 语但泛化到未见语言，MIRACL/MLDR/BEIR/MTEB Code 全线 SOTA。Apache-2.0。"
tags: ["lighton", "retrieval", "colbert", "sparse-retrieval", "multilingual", "translate-train"]
---

# mOn Series（mDenseOn / mLateOn / mSlideOn）

## Overview

mOn 系列是 LightOn 的多语言检索模型三件套，承袭英文版 DenseOn/LateOn 的开放数据配方：mDenseOn（稠密单向量）、mLateOn（ColBERT 多向量 late-interaction）、mSlideOn（稀疏倒排表示），分别覆盖三种工业检索范式。三者均在 MIRACL（多语言）、MLDR（长文档）、BEIR（英文）、MTEB Code 上取得 SOTA 档成绩。论文 arXiv:2607.27178。

## 模型特点

- **mDenseOn**：307M 稠密（单向量）检索；translate-train 把验证过的英文数据机翻为 8 种目标语言，构建迄今最大开放多语言检索训练集之一（**28 亿对**）。
- **mLateOn**：307M ColBERT（多向量 late-interaction）；仅 9 种语言训练却泛化到未见语言与文字体系，证明 late-interaction 让 translate-train 成为多语言覆盖的可行路线。
- **mSlideOn**：339M 稀疏检索——从 mLateOn 经**稀疏自编码器（SAE）预训练** + 检索监督微调得到；较 mDenseOn MIRACL +4.76、MLDR +10.19；MTEB Code 74.78 超 mDenseOn 与 mLateOn；**Matryoshka 训练**支持查询/文档稀疏度可调，兼容倒排索引。

## 训练要点

- 核心方法论是 **translate-train**：不从零采集多语语料，而是机翻已验证的英文配方，保证跨语言数据质量一致、成本可控。
- 训练数据全开放（数据配方公开）。

## 关键技术

- **SAE 稀疏化**：把 late-interaction 检索知识经稀疏自编码器转为倒排兼容的稀疏表示。
- **Matryoshka 稀疏度**：一次训练，多档稀疏度可调。

## 局限性

- 仅英文/欧洲主流语言验证充分，东亚语言覆盖依赖泛化。
- 稀疏/多向量范式的推理基础设施要求高于稠密单向量。

## Links

- mDenseOn/mLateOn Collection：https://huggingface.co/collections/lightonai/mdenseon-and-mlateon
- mSlideOn Collection：https://huggingface.co/collections/lightonai/slideon-and-mslideon
- 论文：https://arxiv.org/abs/2607.27178
