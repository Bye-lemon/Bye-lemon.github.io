---
name: "Mistral-Multimodal-Embed-1B (Clipstral)"
category: "retrieval"
tasks: ["retrieval", "embedding", "classification"]
modalities_in: ["text", "image", "video"]
modalities_out: ["embedding"]
languages: ["en", "fr", "de", "es", "it", "pt", "zh", "ja", "ko"]
domains: []
role: ""
architecture: "transformer"
training_stage: ["pretrained"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "1.24B"
context_length: ""
family: ""
base: ""
license: "Apache-2.0"
author: "Mistral AI"
updated: "2026-12-01"
published: "2026-11-30"
paper: "https://www.alphaxiv.org/abs/2611.clipstral-mistral-multimodal-embed-1b"
link: "https://huggingface.co/mistralai/Mistral-Multimodal-Embed-1B"
hf_id: "mistralai/Mistral-Multimodal-Embed-1B"
downloads: 28
likes: 94
hf_last_modified: "2026-11-30T13:59:18.000Z"
note: "Mistral 开放多模态双编码器（代号 Clipstral）：图像/视频/多语言文本进同一 1024 维空间，37 基准零样本协议下 4B 以内最佳图文/视频检索、分类第二。"
tags: ["mistral", "embedding", "clipstral", "dual-encoder", "video-retrieval"]
---

## Overview

Mistral Multimodal Embed（代号 **Clipstral**）是 Mistral 的 1.24B 开放权重双编码器（2026-11-30 发布，论文见 alphaxiv），把**图像、视频与多语言文本**嵌入同一 **1,024 维**共享空间。匹配的文本与视觉在空间中相邻，因此同一套向量可用于图文/视频双向检索、以图/视频搜视觉、零样本图像与视频分类、以及数据集整理（去重、错配过滤）。在统一零样本协议（37 基准：6 图文检索 + 18 图像分类 + 5 视频检索 + 8 视频分类，每模型取 4 分辨率 × 3 变换的最优）下，Clipstral 是 4B 参数以内**最佳图像与视频检索器**，图像/视频分类列第二（输给 1.7–2 倍大的模型）；以 Qwen3-VL-Embedding-8B 作大模型参照。

## 模型特点

- **原生分辨率与纵横比**：ViT 按原生尺寸处理图像，224–1,036 px 精度稳定；默认 `keep_ratio` 448px 变换（边长取 28 的倍数）。
- **视频原生支持**：4 层时空编码器联合注意全部 16 帧的 patch token（训练/评测均 16 帧）。
- **长多语文本**：文本塔 131k 词表、无固定上下文限制；嵌入取 EOS token。
- **紧凑快**：视觉塔 409M + 时空编码器 50M + 文本塔 783M；单张 H100 可索引大规模图像视频库。
- **专项表现**：长标题检索（DOCCI/ActivityNet/PVD/DiDeMo）均值 R@1 71.2（4B 内最高）；XM3600 36 语 R@1 59.7（4B 内最佳，非英语 59.7 vs 英语 57.8）；分辨率鲁棒——视频检索从 224 到 1,036 px 变化 <1 分，而 PE-Core-L 掉 17 分、TIPSv2-g 掉 16 分。
- 仓库自包含：权重、tokenizer、图像处理器与全部推理代码随包发布。

## 训练要点

- 双塔对比学习训练细节未在模型卡披露（未证实）；评测采用对其余 13 个开放编码器完全一致的零样本协议（每数据集保留最优分辨率/变换分数），并明确 Qwen3-VL-Embedding 与 EmbeddingGemma 2 使用任务指令调优口径。
- 归一化：(0.4815, 0.4578, 0.4082) / (0.2686, 0.2613, 0.2758)；输出为 L2 归一化的 1024 维 float32，点积即余弦相似度。

## 关键技术

- **视觉塔**：24 层 ViT，hidden 1,024，patch 14，2D RoPE，2×2 patch merging，global amax 池化。
- **视频路径**：每帧过视觉塔后，4 层时空编码器以 3D RoPE 跨帧联合注意，global max pool 得每剪辑一向量。
- **文本塔**：14 层，hidden 1,792，因果注意力 + RoPE，EOS 处取向量。

## 局限

**短视频**：训练用 ≤1 分钟剪辑的 16 帧，长视频需更多帧或分段聚合。**单输入**：每次只编码一种模态，图+文不联合编码（可后融合平均）。**内容范围**：面向自然图像与视频，文档、OCR 重度内容、代码超出本版范围。
