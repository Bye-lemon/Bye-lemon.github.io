---
name: "MOSS-Image-SFT"
category: "generation"
tasks: ["image-generation"]
modalities_in: ["text"]
modalities_out: ["image"]
languages: ["zh", "en"]
domains: []
role: "application"
architecture: "diffusion"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: ""
params: ""
context_length: ""
family: "MOSS-Image"
base: "OpenMOSS-Team/MOSS-Image-Base"
license: "Apache-2.0"
author: "OpenMOSS"
updated: "2026-12-04"
published: "2026-10"
paper: ""
link: "https://huggingface.co/OpenMOSS-Team/MOSS-Image-SFT"
hf_id: "OpenMOSS-Team/MOSS-Image-SFT"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "OpenMOSS 文生图后训练版：与 MOSS-Image-Base 同架构同推理管线，SFT 带来更清晰的文字分组与更有组织的版面（如白板文字排版示例）。Apache-2.0。"
tags: ["openmoss", "text-to-image", "sft", "chinese"]
---

# MOSS-Image-SFT

## Overview

MOSS-Image-SFT 是 OpenMOSS 文生图模型的**后训练（SFT）版**：与 MOSS-Image-Base 同架构、同推理管线（diffusers），支持自然语言驱动的图像编辑与生成。SFT 的增量收益示例：更清晰的文字分组、更有组织的版面（如白板手写布局）。

## 模型特点

- 中英双语提示；编辑 + 生成一体。
- 开放权重 + Apache-2.0，可商用。

## 局限性

- 参数规模卡片未明示（未证实）。
- 文字渲染能力为增量优化，复杂版式仍弱于专用模型。

## Links

- Hugging Face：https://huggingface.co/OpenMOSS-Team/MOSS-Image-SFT
