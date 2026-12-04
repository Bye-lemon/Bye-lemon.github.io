---
name: "WeMM-Video-35B-A3B"
category: "multimodal"
tasks: ["captioning", "qa"]
modalities_in: ["text", "image", "audio", "video"]
modalities_out: ["text"]
languages: ["zh", "en"]
domains: []
role: "chat"
architecture: "moe"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "10-100B"
params: "35B 总参，3B 激活"
context_length: ""
family: "WeMM"
base: ""
license: "Apache-2.0"
author: "腾讯微信视觉（WeChat Vision, Tencent）"
updated: "2026-12-04"
published: "2026-11"
paper: "https://arxiv.org/abs/2611.26409"
link: "https://huggingface.co/tencent/WeMM-Video-35BA3B"
hf_id: "tencent/WeMM-Video-35BA3B"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "中英双语音视联合理解 MoE（35B/3B 激活）：接受文本、图像、音频、视频，生成文本回复；BF16 67.39GiB，配 FP8 / AWQ / GGUF 变体。技术报告 arXiv:2611.26409。Apache-2.0。"
tags: ["tencent", "wechat-vision", "video-understanding", "audio-visual", "moe"]
---

# WeMM-Video-35B-A3B

## Overview

WeMM-Video-35B-A3B 是腾讯微信视觉 WeMM-Video 家族的 MoE 检查点（**35B 总参 / 3B 激活**）：中英双语、**音视联合理解与推理**，接受文本、图像、音频与视频输入，生成文本回复。技术报告 arXiv:2611.26409。

## 模型特点

- **四模态输入**：文本 + 图像 + 音频 + 视频统一理解，主打音视联合推理（带声音的视频问答等）。
- **MoE 高效激活**：3B 激活量降低推理成本。
- **变体齐全**：BF16 67.39 GiB；FP8 Block128、AWQ W4A16、GGUF Q4_K_M 量化版另发；ModelScope 同步。

## 训练要点

- 技术报告见 arXiv:2611.26409；数据配比与训练流程以报告为准。

## 关键技术

- **音视联合建模**：音频与视频流在同一表示空间对齐推理。
- MoE 稀疏激活支撑多模态容量。

## 局限性

- 仅中英双语。
- 35B 档对显存仍有门槛（BF16 约 68GB）。
- 生成侧仅文本（无音视频生成）。

## Links

- Hugging Face：https://huggingface.co/tencent/WeMM-Video-35BA3B
- 技术报告：https://arxiv.org/abs/2611.26409
- GitHub：https://github.com/Tencent/WeMM-Video
