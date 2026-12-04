---
name: "MiniMax-H3-Image"
category: "generation"
tasks: ["image-generation"]
modalities_in: ["text", "image"]
modalities_out: ["image"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "10-100B"
params: "≈34B（BF16 DiT 68.65GB）"
context_length: ""
family: "MiniMax H3"
base: "MiniMax-H3"
license: "MiniMax H3-Image Community License"
author: "MiniMax"
updated: "2026-12-04"
published: "2026-12"
paper: ""
link: "https://huggingface.co/MiniMaxAI/MiniMax-H3-Image"
hf_id: "MiniMaxAI/MiniMax-H3-Image"
collection_models: ["MiniMaxAI/MiniMax-H3-Image", "MiniMaxAI/MiniMax-H3-Image-PE"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "H3 统一架构的图像分支：文生图 + 图像编辑（多参考图合成），文本渲染带推理能力（可解逻辑题板）。单流 transformer，H3 设计去音频分支；社区许可（非 OSI）。"
tags: ["minimax", "text-to-image", "image-editing", "dit", "multi-reference"]
---

# MiniMax-H3-Image

## Overview

MiniMax-H3-Image 是 MiniMax H3 统一多模态架构的开放权重图像模型：文生图与图像编辑一体，支持单图至多参考图（官方展示 10 张参考图合成）编辑。其文本渲染能力突出，官方展示在画面中正确解出中英文逻辑题。

## 模型特点

- **H3-Base 设计去掉音频分支**：文本提示与参考图像由 H3 文本编码器编码，参考图像同时经图像 VAE 编码，所有 token 打包成单一序列送单流 transformer，预测目标图像 latent 后由 VAE 解码。
- **文本编码器**：完整 Qwen3-VL 文本编码器（未改动），DiT 读取其第 50 层 hidden states。
- **图像 VAE**：CNN 编码器 + 24 层 2D ViT 解码器，16x 空间下采样。
- **可选 PE（Prompt Expander）**：NVFP4 提示词扩展模型（17.9GB），属同许可。
- BF16 DiT 权重 68.65GB。

## 训练要点

- 继承 H3 统一预训练底座（text encoder 冻结复用），图像分支为后续训练。
- 训练后能力覆盖：带推理的文本渲染、3D 渲染图照片化、地图转第一人称游戏视角、多参考图房间布置等复杂编辑。

## 关键技术

- **单流 packed sequence**：文本 + 多图参考统一序列建模，支撑多参考编辑。
- 与 H3 音频/视频分支共享架构底座，验证 H3 统一 backbone 可扩展到图像生成。

## 局限性

- 社区许可（MiniMax-H3-Image Community License Agreement），商用需书面授权申请，非 OSI。
- 仅输出图像，无视频生成分支（H3 视频能力未在此权重开放）。
- 推理需大显存（BF16 全量约 68.65GB）。

## Links

- Hugging Face：https://huggingface.co/MiniMaxAI/MiniMax-H3-Image
- GitHub：https://github.com/MiniMax-AI/MiniMax-H3-Image
