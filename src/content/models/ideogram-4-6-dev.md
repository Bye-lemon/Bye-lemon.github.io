---
name: "Ideogram 4.6-dev"
category: "generation"
tasks: ["image-generation"]
modalities_in: ["text", "image"]
modalities_out: ["image"]
languages: []
domains: []
role: "application"
architecture: "diffusion"
training_stage: ["pretrained"]
access: "gated"
status: "preview"
size_class: "1-10B"
params: "DiT ~8.6B（按 BF16 权重 17.3GB 推算，未证实）"
context_length: ""
family: "Ideogram"
base: ""
license: "Ideogram 4.6 Non-Commercial License"
author: "Ideogram"
updated: "2026-12-09"
published: "2026-11"
paper: ""
link: "https://huggingface.co/ideogram-ai/Ideogram-4.6-dev"
hf_id: "ideogram-ai/Ideogram-4.6-dev"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "Ideogram 4.6 的开放权重开发版（gated，非商业许可）：原生 4K（4096×4096）图像生成与精确编辑，flow-matching DiT + Qwen3-VL-8B 文本编码器 + FLUX.2 VAE，自带 Magic Prompt 增强 LoRA 与 Rapidata 多步编辑基准。对应闭源 API 端点 ideogram-4.6（2026-11-19 上线）。"
tags: ["ideogram", "image-generation", "image-editing", "4k", "precise-edit", "flow-matching", "dit", "diffusers"]
---

# Ideogram 4.6-dev

## Overview

Ideogram-4.6-dev 是 Ideogram 4.6 的**开放权重开发版**，以 Diffusers 格式发布（gated 申请自动批准），填补其 4.0/4.5 仅闭源 API 的空白。原生支持 4096×4096 输出与精确编辑（Precise Edit），延续 Ideogram 招牌的图中文字渲染能力，面向海报、包装、标签等需要「字准」的设计场景。闭源 API 版 4.6 于 2026-11-19 上线，开放权重版随后上架 HF。

## 模型特点

- **原生 4K**：直接以高分辨率生成皮肤、织物纹理等细节，非小图放大；最大 4096×4096（比例上限 6:1）。
- **精确编辑**：Precise Edit 路径保留未编辑区域（mask 黑改白留），`context_window` 可对 4K/8K 大图仅编辑局部区域、其余像素不动。
- **参考图编辑**：最多 5 张参考图（mask 场景 3 张），首张为被编辑源图。
- **Magic Prompt 内建**：自带 prompt 增强 LoRA（挂文本编码器）+ 系统提示词，本地可开关。
- **图中文字**：招牌能力，标题/菜单/标签引号内文字逐字还原。
- 量化变体：官方 INT8 ConvRot（ComfyUI 模板内置），另有 Comfy 专用仓库。

## 训练要点

- 官方未发布技术报告；训练细节未披露。
- 2026-11-19 起随 Ideogram 4.6 API 商用上线；dev 版为同权重的开放权重形态（许可限非商用）。
- Rapidata 多步编辑基准：连续 5 步编辑链中保持人脸身份与未编辑区域稳定（官方资产图，未给绝对分数）。

## 关键技术

- **Flow-matching DiT**：扩散 transformer，BF16 权重约 17.3GB。
- **Qwen3-VL-8B 文本编码器**（ComfyUI 模板确认，type=ideogram4）——相比常见 CLIP/T5 编码器更利于长提示词与文字内容理解。
- **FLUX.2 VAE**：图像 VAE 组件。
- 双路径推理：text-to-image 与 image-to-image（编辑）共用一套权重，经 pipeline tag 调度。

## 局限性

- **许可限制**：Ideogram 4.6 Non-Commercial License，商用需走 API（按质与分辨率分 4 档计价，4K High 编辑 $0.60/张）。
- 参数量未官方公布，~8.6B 为按权重文件体积推算（未证实）。
- 技术报告缺失，训练数据与对齐方式不明。
- DesignArena 参考图编辑榜 #9（Elo 1,242，2026-11-21 快照，样本量 302 场，早期参考值）。

## Links

- Hugging Face：https://huggingface.co/ideogram-ai/Ideogram-4.6-dev
- 官方模型页：https://ideogram.ai/models/4.6
- ComfyUI 模板：github.com/Comfy-Org/workflow_templates（image_ideogram_4_6_*）
