---
name: "WeMM-Embedding Series"
category: "retrieval"
tasks: ["embedding"]
modalities_in: ["text", "image", "video", "audio", "document"]
modalities_out: ["text", "image", "video", "audio"]
languages: []
domains: []
role: ""
architecture: ""
training_stage: []
access: "open-weights"
status: "stable"
size_class: "10-100B"
params: "0.9B~35B-A3B"
context_length: ""
family: "WeMM-Embedding"
base: "Qwen3.5"
license: "Apache-2.0"
author: "腾讯"
updated: "2026-12-11"
published: ""
paper: "https://arxiv.org/abs/2612.15097"
link: "https://huggingface.co/collections/tencent/wemm-embedding"
hf_id: ""
hf_collection: "tencent/wemm-embedding"
collection_models: ["tencent/WeMM-Embedding-2B", "tencent/WeMM-Embedding-4B", "tencent/WeMM-Embedding-9B", "tencent/WeMM-Embedding-Omni-0.9B", "tencent/WeMM-Embedding-Omni-3B", "tencent/WeMM-Embedding-Omni-5B", "tencent/WeMM-Embedding-Omni-9B", "tencent/WeMM-Embedding-Omni-35B-A3B"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "微信视觉团队的全模态嵌入家族。初代 WeMM-Embedding（2B/4/9B，arXiv:2608.24053）打通图文检索；2026-12 新增 WeMM-Embedding-Omni 子系列（0.9B~35B-A3B，arXiv:2612.15097）——文本/图像/视觉文档/音频/视频进统一向量空间，可编码带声道的视频与多模态交错输入，MMEB-v3 190 任务均分最高 65.4（35B-A3B，每 token 活跃约 3B）。各尺寸均有 FP8/GGUF 量化变体。Apache-2.0。"
tags: ["embedding", "multimodal", "mrl", "sentence-transformers"]
---

## Overview

WeMM-Embedding 是腾讯微信视觉团队的嵌入模型系列，两个子代：

- **WeMM-Embedding（2B / 4B / 9B）**：多模态嵌入初代（技术报告 arXiv:2608.24053）。
- **WeMM-Embedding-Omni（0.9B / 3B / 5B / 9B / 35B-A3B，2026-12）**：通用全模态嵌入，把文本、图像、视觉文档、音频、视频映射进共享向量空间；可连同音轨一起编码视频、处理多模态交错输入。35B-A3B 为 MoE，每 token 活跃约 3B。各尺寸均有 FP8 与 GGUF 量化版本。

## 模型特点

- **全模态统一空间**：Omni 系列五种模态共享向量空间，query 与 document 可以跨模态互检（如文本 query 检索音频/视频）。
- **MMEB-v3 成绩**（BF16，190 任务均分）：0.9B 58.1 / 3B 61.8 / 5B 63.8 / 9B 64.7 / 35B-A3B 65.4。其中 35B-A3B 视觉文档 82.7、视频 75.1、文本 54.8、Agent 任务 55.2。
- **MRL 可变维度**：Omni 系列支持 Matryoshka 维度 64/128/256/512/1024/2048，query 与索引选同维后按余弦排序。
- **`<embedding>` token 读出**：取输入序列末位专用 token 的最终层隐状态（L2 归一化）作为嵌入。
- **接口**：Sentence Transformers 适配器（`encode_query` / `encode_document`，`dimension=` 原生 MRL pooling）与 Transformers 直调双路径；多卡 `device_map="auto"`。

## 训练要点

模型卡未披露训练数据与配方（未证实）。已知：基座为 Qwen3.5 系；Omni 支持交错多模态输入的联合编码；详细评测协议见技术报告 arXiv:2612.15097。

## 关键技术

- **MoE 全模态编码器**：35B-A3B 以约 3B 活跃参数达到系列最高 MMEB-v3 分。
- **MRL 原生支持**：一次嵌入按需截断到任意登记维度。
- **双路线推理**：依赖 flash-linear-attention 0.5.2 + causal-conv1d 1.7.0（fused GDN），Transformers 5.11.0。
