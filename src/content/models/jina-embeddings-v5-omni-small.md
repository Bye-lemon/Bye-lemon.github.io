---
name: "jina-embeddings-v5-omni-small"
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
params: "1.74B"
context_length: "32K"
family: "Jina Embeddings v5 Omni (jinaai)"
base: "jinaai/jina-embeddings-v5-text-small（共享向量空间）"
license: "CC-BY-NC-4.0"
author: "Jina AI"
updated: "2026-12-17"
published: "2026-04"
paper: "https://arxiv.org/abs/2605.08384"
link: "https://huggingface.co/jinaai/jina-embeddings-v5-omni-small"
hf_id: "jinaai/jina-embeddings-v5-omni-small"
downloads: 35056
likes: 173
hf_last_modified: "2026-10-11T21:24:39.000Z"
note: "Jina v5 omni 多模态 embedding（small）：text/image/video/audio 四模态输入，与 v5-text-small 共享向量空间（文本建索引、任意模态查询免重建索引），1024 维，32K 上下文，Matryoshka 32–1024，4 任务适配器。"
tags: ["jina", "embeddings", "omni", "multimodal", "matryoshka", "retrieval", "multilingual"]
---

## Overview

jina-embeddings-v5-omni-small 是 Jina AI 2026-04 发布的多模态 embedding 模型，接受 **text、image、video、audio** 四种输入，产出与纯文本 [`jina-embeddings-v5-text-small`](https://huggingface.co/jinaai/jina-embeddings-v5-text-small) **共享同一向量空间** 的 embedding——可以用文本建索引、用任意模态查询，无需重建索引。~1.74B 参数，1024 维，32K 最大序列长度，last-token pooling。这是 base repo，内置 4 个任务适配器（retrieval / classification / clustering / text-matching）；单任务预合并变体（`-retrieval` 等）单独发布，输出 bit-exact 一致。

## 模型特点

- **四模态统一向量空间**：图片（含 SVG/PDF 渲染）、视频（取帧，不隐式读音轨）、音频（Whisper 特征）、文本在同一空间对齐；跨模态融合输入（tuple）单次前向得到一个 embedding。
- **与 v5-text-small 互操作**：文本侧用 v5-text-small 建索引，图像/视频/音频侧用本模型查询，直接检索，无需 reindex。
- **Matryoshka 截断**：32/64/128/256/512/768/1024 维，截断后 L2 重归一化保持单位范数。
- **任务适配器架构**：4 个 LoRA 式任务 adapter 共存于 base repo，加载时以 `default_task` 选一；retrieval 任务区分 `Query: ` / `Document: ` 前缀（对所有模态生效）。
- **选择性模态加载**：`modality="omni"/"vision"/"audio"/"text"` 按需加载塔组件，节省显存。
- **服务路径**：transformers（≥4.57，推荐 ≥5.1）/ sentence-transformers（一次调用四模态）/ vLLM 0.20.1 高吞吐 serving（每实例一任务，`hf_overrides` 或 `JINA_V5_TASK` 环境变量选择）。

## 训练要点

- **Locked Aligned Towers**（技术报告标题：《Geometry-preserving Embeddings via Locked Aligned Towers》）：文本塔与 v5-text-small 锁定对齐，视觉/音频塔以几何保持方式对齐——这是跨模态检索不退化的关键。
- 文本编码器 + 视觉塔（Qwen3-VL 系组件）+ 音频塔（Whisper 128 维特征）三塔结构；bf16 权重，视觉 token 预算 256–1280。
- 音频侧训练注意点：Whisper 特征提取器将每段补齐到 30s 窗，须按真实非填充帧数计算 audio token 数（sentence-transformers 路径已自动处理）。

## 关键技术

- **几何保持对齐**：锁定文本塔、对齐其他塔，避免多模态联合训练破坏文本侧已有几何结构。
- **任务 adapter 分离**：检索/分类/聚类/匹配四任务以独立 adapter 共存，避免多任务相互干扰；预合并变体免 adapter 管理。
- **文档直读**：支持 PDF（渲染）与 SVG（cairosvg）直接作为输入，省去文档解析前置管线。

## 局限

- CC BY-NC 4.0，商用需联系 Jina 授权。
- 视频输入只取帧不取音轨；音画联合 embedding 需把音频作为独立部分传入。
