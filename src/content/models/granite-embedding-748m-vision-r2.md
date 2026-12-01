---
name: "Granite-Embedding-748M-Vision-R2"
category: "retrieval"
tasks: ["retrieval", "embedding", "rerank"]
modalities_in: ["text", "image"]
modalities_out: ["embedding"]
languages: ["en", "zh", "ja", "ko", "de", "es", "fr", "it", "pt", "ar", "hi", "ru", "th"]
domains: ["document"]
role: ""
architecture: "transformer"
training_stage: ["distillation"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "748M"
context_length: "2048"
family: "Granite Embedding"
base: "ibm-granite/granite-embedding-311m-multilingual-r2"
license: "Apache-2.0"
author: "IBM"
updated: "2026-12-01"
published: "2026-11-30"
paper: "https://arxiv.org/abs/2611.35217"
link: "https://huggingface.co/ibm-granite/granite-embedding-748m-vision-r2"
hf_id: "ibm-granite/granite-embedding-748m-vision-r2"
downloads: 16
likes: 14
hf_last_modified: "2026-11-30T15:00:14.000Z"
note: "IBM Granite 视觉文档检索嵌入：单次前向产出 768 维单向量 + 128 维多向量双头，免 OCR/版面分析直接检索页面图像，8 基准平均 nDCG 0.721，H200 上 35.3 页/秒。"
tags: ["granite", "embedding", "multimodal-retrieval", "colbert", "late-interaction", "matryoshka"]
---

## Overview

Granite-Embedding-748M-Vision-R2 是 IBM Granite Embedding 系列的多模态检索模型（技术报告 arXiv:2611.35217，2026-11-30 发布）。给定文本查询，直接从页面图像中检索报告、幻灯片、扫描表单、财报或手册的相关页面，无需 OCR、版面分析或分块流水线，同时仍是一个称职的文本检索器。一次前向产生两种向量：**768 维单向量**（每查询/页一个，用于快速首轮搜索，Matryoshka 可截断至 512/384/256/128）和 **128 维多向量**（每 token 一个，MaxSim 迟交互精排）。8 个视觉文档检索基准平均 nDCG **0.721**，单张 H200 编码 **35.3 页/秒**，多向量索引约 147 KiB/页。

## 模型特点

- **单模型双检索头**：单向量做廉价近似最近邻初筛，多向量做高精度精排，同一次前向产出，可串联成"初筛+重排"流水线。
- **索引可压缩**：单向量 Matryoshka 截到 384 维仅损失 0.004 nDCG（存储减半）；多向量 token-pooling 到 128 个/页保留 98.8% 质量（索引小 78%），int8 存储再减半几乎无损。
- **编码快**：748M 参数中 22 层 ModernBERT 主干仅 110M；NaFlex 视觉塔按页面原生纵横比读取，不resize成固定瓦片。
- **多语言查询**：文本编码器来自 granite-embedding-311m-multilingual-r2（支持 200+ 语言），视觉对齐覆盖 22 种语言的 PDF 页面。
- **图文共索引**：文本段落与页面图像可存同一索引；纯文本集合建议用 311m/97m 文本模型（更小、每段一向量、英语更准）。
- 全部训练数据通过 IBM 数据治理审查（技术/业务/治理三审），Apache-2.0 发布。

## 训练要点

- **两阶段训练 + 合并**：① 模态对齐——视觉塔（初始化自 granite-vision-5.0-4b）与一层 window Q-Former 连接器，在文档问答数据上以 MLM 对齐文本编码器，同时蒸馏自冻结的 311m 多语言文本编码器以保持其文本嵌入不变；② 多教师蒸馏——先文本热身再多模态训练，两个头学习复现两位教师的排序：基于 Granite Vision 4.1 的 4B 多向量视觉检索器（8 基准 0.769，本模型保留其 94% 质量）与基于 granite-4.1-8b 的 8B 文本检索器；训练本身 pooling-aware 且 Matryoshka，故索引可即插即压缩；③ 与 311m 文本编码器按 0.1 权重合并，恢复文本检索能力。
- **训练数据六类**：文档/图像 QA 对齐数据（Cauldron 子集、Docmatix、Molmo2-SynMultiImageQA、IBM 文档问答、FinePDFs 22 语言页面对）、带难负例的查询–页检索对（含翻译）、图表表格 QA 与推理（六语翻译）、IBM 合成查询（科学论文/财报/代码图像，六语）、16 语言渲染段落 + 10 语言图文对 + 六语多页 PDF 检索 + 22 语言 FinePDFs 页面、以及来自 311m R2 训练数据的多语言文本检索三元组。
- **基础设施**：IBM BlueVela 集群（H100/H200）；蒸馏约 26.8 万步，对齐+蒸馏均 bf16、LoRA/DoRA 适配。

## 关键技术

- **SigLIP2 NaFlex 视觉塔**：每页按原生纵横比切 16×16 patch（576–2,880 个，约 0.15–0.74 MP），近原生分辨率读取。
- **Window Q-Former 连接器**：1 层，把每 4×4 patch 窗口压缩为学习查询（视觉 token 减 4 倍），加入 2D 位置嵌入与行末换行嵌入，帮助文本编码器恢复页面版面。
- **ModernBERT 双向编码 + 双头读出**：`[CLS]` 取 768 维单向量，逐 token 线性投影（768→128 无偏）取多向量；最大序列 2,048。
- **多教师排序蒸馏 + 模态合并**：视觉教师 4B、文本教师 8B；与 311m 权重空间合并恢复文本能力。

## 局限

检索质量依赖页面清晰度：低分辨率扫描、极密集页面或极小字号可能检索不稳（每页最多 2,880 个 16×16 patch）。跨语言表现不均：视觉训练语料覆盖的语言更好；同一文档多语言并存时，拉丁/印地语系页面常输给英文版——若已知页面语言并按查询语言过滤，单语内首位命中 97%。多向量索引远大于单向量（147 KiB vs 1.5 KiB/页）。纯文本集合应选 Granite Embedding Multilingual R2 文本模型。模型未针对人口统计学偏倚或有害视觉-文本关联做缓解。
