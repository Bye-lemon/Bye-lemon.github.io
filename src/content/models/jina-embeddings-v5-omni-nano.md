---
name: "jina-embeddings-v5-omni-nano"
category: "retrieval"
tasks: ["embedding"]
modalities_in: ["text", "image", "video", "audio"]
modalities_out: ["embedding"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "hybrid"
training_stage: ["pretrained"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "1.04B"
context_length: "8K"
family: "Jina Embeddings v5 Omni (jinaai)"
base: "jinaai/jina-embeddings-v5-text-nano（共享向量空间）"
license: "CC-BY-NC-4.0"
author: "Jina AI"
updated: "2026-12-17"
published: "2026-04"
paper: "https://arxiv.org/abs/2605.08384"
link: "https://huggingface.co/jinaai/jina-embeddings-v5-omni-nano"
hf_id: "jinaai/jina-embeddings-v5-omni-nano"
downloads: 4707
likes: 50
hf_last_modified: "2026-10-11T21:24:23.000Z"
note: "Jina v5 omni 多模态 embedding（nano）：text/image/video/audio 四模态输入，与 v5-text-nano 共享向量空间，768 维，8K 上下文，Matryoshka。与 small 并列定义开源 omni embedding 帕累托前沿（MIEB-Lite / MMEB-V / MAEB 平均分 vs 参数量）。"
tags: ["jina", "embeddings", "omni", "multimodal", "matryoshka", "retrieval", "multilingual"]
---

## Overview

jina-embeddings-v5-omni-nano 是 Jina AI 2026-04 发布的多模态 embedding 模型的紧凑版，接受 **text、image、video、audio** 四种输入，产出与纯文本 [`jina-embeddings-v5-text-nano`](https://huggingface.co/jinaai/jina-embeddings-v5-text-nano) 共享向量空间的 embedding。~1.04B 参数，768 维，8K 最大序列长度，last-token pooling。官方报告的平均分-参数量图中，nano 与 [`omni-small`](https://huggingface.co/jinaai/jina-embeddings-v5-omni-small) 并列定义开源 omni embedding 的帕累托前沿（image: MIEB-Lite / video: MMEB-V / audio: MAEB）。base repo 内置 4 个任务适配器（retrieval / classification / clustering / text-matching）。

## 模型特点

- **四模态统一向量空间**：与 v5-text-nano 对齐，文本索引 + 任意模态查询免 reindex；跨模态融合输入（tuple）单次前向得到一个 embedding。
- **Matryoshka 截断**：32/64/128/256/512/768 维，截断后 L2 重归一化。
- **任务适配器架构**：4 任务 LoRA 式 adapter 共存，`default_task` 加载选一；retrieval 区分 `Query: ` / `Document: ` 前缀——但在 nano 上该前缀主要影响**文本侧**，图像 embedding 在 query/document 两侧差异很小，跨模态语料可任选一侧编码。
- **选择性模态加载**：`modality="omni"/"vision"/"audio"/"text"` 按需加载省显存。
- **多模态处理器需 transformers 5.x**：image/video/audio 处理依赖 transformers ≥5.0（纯文本路径 ≥4.57 可用）；vLLM 0.20.1 验证 serving。

## 训练要点

- 与 omni-small 同一 **Locked Aligned Towers** 配方（技术报告 arXiv:2605.08384《Geometry-preserving Embeddings via Locked Aligned Towers》）：文本塔与 v5-text-nano 锁定对齐，视觉/音频塔几何保持对齐。
- nano 的音频侧走 EuroBERT 系组件（`modeling_llava_eurobert_audio.py`），与 small 的 Qwen3-VL 系组件不同——同族两尺寸的底座选择不同。
- 音频 token 数须按真实非填充帧计算（Whisper 特征提取器补齐 30s 窗的陷阱与 small 相同，sentence-transformers 路径自动处理）。

## 关键技术

- **几何保持对齐**：锁定文本塔几何，视觉/音频塔对齐而不破坏。
- **同族异底座**：small（Qwen3-VL 系视觉/音频组件）与 nano（EuroBERT 系音频组件）共享训练配方但组件选择不同，各自对齐自家的 v5-text 尺寸。
- **任务 adapter 分离**：四任务独立 adapter，预合并变体 bit-exact。

## 局限

- CC BY-NC 4.0，商用需联系 Jina 授权。
- 8K 上下文显著短于 small 的 32K，长文档切块不可避免。
- 视频输入只取帧不取音轨。
