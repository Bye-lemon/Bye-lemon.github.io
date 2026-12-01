---
name: "LightOn-rerank-PW-2B"
category: "retrieval"
tasks: ["rerank"]
modalities_in: ["text", "image"]
modalities_out: ["text"]
languages: ["en", "fr"]
domains: []
role: "application"
architecture: "hybrid"
training_stage: ["sft"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "2.2B"
context_length: "2048"
family: "LightOn-rerank"
base: "Qwen/Qwen3.5-2B"
license: "Apache-2.0"
author: "LightOn"
updated: "2026-12-01"
published: ""
paper: "https://huggingface.co/blog/lightonai/lighton-rerank"
link: "https://huggingface.co/lightonai/LightOn-rerank-PW-2B"
hf_id: "lightonai/LightOn-rerank-PW-2B"
downloads: 1836
likes: 6
hf_last_modified: "2026-07-22T12:22:33.000Z"
note: "LightOn 统一文本+视觉文档重排器（pointwise 旗舰）：单候选独立打分 logit(Yes)−logit(No)，ViDoRe V3 59.87 nDCG@10，BEIR 去污染均值 49.13。"
tags: ["lighton", "rerank", "cross-encoder", "multimodal", "vidore", "qwen3.5"]
---

## Overview

LightOn-rerank 是 LightOn 的统一**跨编码器重排器**家族：单一模型同时给文本段落和文档页面图像（PDF 页、幻灯片、扫描件）针对查询打分，接在任意一阶段检索器（BM25、稠密嵌入、ColPali 系迟交互）之后。家族基于 **Qwen3.5** 混合骨干（线性+全注意力），文本与视觉重排数据联合微调（LoRA 已合并进发布权重），2 种打分范式 × 3 种尺寸（0.8B/2B/4B）。**PW（pointwise）**每候选独立打分：判断文档是否回答查询，得分为 `logit("Yes") − logit("No")`，每候选一次前向、无生成。**PW-2B** 是家族 pointwise 旗舰与延迟下限：ViDoRe V3 较自家上一代视觉重排器 MonoQwen2-VL-v0.1 +2.1 nDCG，优于 Qwen3-VL-Reranker-2B 与 jina-reranker-m0，同时保持逐候选独立打分的部署简单性。

## 模型特点

- **统一多模态**：同一模型打分文本段落或页面图像，可在同一调用中混合文本与图像候选。
- **Pointwise 打分**：`logit("Yes") − logit("No")`，sentence-transformers `CrossEncoder` 即开即用（模板已内置）；可 sigmoid 映射 0–1。
- **ViDoRe V3**（ColQwen2.5 一阶段，取 100 排 100，统一协议重测）：overall nDCG@10 **59.87**（EN 60.98 / FR 58.76），较一阶段 +4.3；对 jina-reranker-m0 59.40、Qwen3-VL-Reranker-2B 59.18。
- **BEIR 文本重排**（BM25 一阶段，13 集）：去污染均值 **49.13**（剔除训练集 NQ/MSMARCO），介于 jina-reranker-m0 51.97 与 Qwen3-VL-Reranker-2B 49.08 之间；略强于自家 LW-2B（48.12）——文本上 PW 略优，视觉上 LW 全胜。
- **参数与部署**：≈2.2B（bf16 4.4GB）；transformers ≥5.4.0（qwen3_5 架构）；vLLM 服务需 `--max-model-len 16384` 容纳整页图像，且 Qwen3.5 模板默认开 thinking，必须 `enable_thinking: False` 否则 Yes/No logprobs 失真。

## 训练要点

- **联合文本+视觉 LoRA**（r=32, α=32, rsLoRA，合并发布），混合模态 batch（每 micro-batch 2 文本组 + 2 视觉组），视觉损失权重 1.3，lr 1e-4，1 epoch（465 步）。
- **数据 213k 组**（与 LW 相同）：107k 文本组（NQ / TriviaQA / MS MARCO，每组 `[pos, neg×3]` 4 列表，难负例用 NV-Retriever 方法 + GTE-ModernBERT 挖掘）+ 106k 视觉组（ColPali 训练集，Nomic 挖掘难负例）；pointwise 训练把每组展平成 (query, doc, Yes/No) 三元组。
- 训练数据仅英语；法语靠多语骨干零样本迁移，均分略低于英语。

## 关键技术

- **Pointwise Yes/No 打分**：首生成位置读 logit 差值，无解码、可独立打分，天然适合高吞吐服务。
- **统一跨编码器**：一套 LoRA 适配器同时覆盖文本与视觉重排（家族博客主题「One Adapter, Both Modalities」）。
- **难负例挖掘**：NV-Retriever（文本）/ Nomic（视觉）双管线。

## 局限

Pointwise 不随骨干规模提升（PW-4B 与本模型持平 59.80）；愿意付 ~3× 单查询延迟应选 LW-2B（+2.8 nDCG）。训练数据英语单语，法语零样本略弱。BEIR 中 NQ/MSMARCO 属训练混入，表头为去污染均值。所有数字为统一两阶段协议下重测，与厂商端到端自报不可比。
