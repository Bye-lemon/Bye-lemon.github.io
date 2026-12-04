---
name: "Xiaomi-Lens-0"
category: "multimodal"
tasks: ["grounding", "segmentation", "visual-question-answering"]
modalities_in: ["image", "text"]
modalities_out: ["text", "image"]
languages: ["zh", "en"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "4B"
context_length: ""
family: "Xiaomi Lens"
base: "Qwen3.5-4B"
license: "Apache-2.0"
author: "小米（Xiaomi Research / SeerRay-Lab）"
updated: "2026-12-04"
published: "2026-10"
paper: "https://arxiv.org/abs/2610.23279"
link: "https://huggingface.co/xiaomi-research/Xiaomi-Lens-0"
hf_id: "xiaomi-research/xiaomi-lens-0"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "视觉定位/分割统一模型（Qwen3.5-4B 微调）：指代表达理解/分割、多实例定位、推理分割、具身指代（embodied referring）、细粒度感知（计数/空间关系/属性）六域任务。技术报告 arXiv:2610.23279。Apache-2.0。"
tags: ["visual-grounding", "segmentation", "embodied-ai", "referring-expression", "xiaomi"]
---

# Xiaomi-Lens-0

## Overview

Xiaomi-Lens-0 是小米（Xiaomi Research / SeerRay-Lab）的视觉定位与分割模型：基于 Qwen3.5-4B 微调，统一六类视觉 grounding 任务——指代表达理解（REC）、指代表达分割（RES）、多实例定位、推理分割、具身指代（embodied referring）与细粒度感知（计数、空间关系、颜色属性问答）。输出为文本回答与定位/分割结果。技术报告 arXiv:2610.23279。

## 模型特点

- **六任务统一**：指代表达理解/分割、多实例 grounding（"all bottles" 式）、推理分割（需要常识推理的目标，如"能挤在海鲜上的酸味调味品"）、具身指代（"把左边白色杯子递给我"）、细粒度感知（计数、相对位置、属性）。
- **4B 规模**（Qwen3.5-4B 底座），Apache-2.0；在线 demo 已在 HF Spaces 上线。

## 训练要点

- 官方未在卡片披露训练数据配比；任务覆盖面向具身智能与机器人操作场景设计（embodied referring 为显著特色）。

## 关键技术

- **统一 grounding 头**：单一模型同时输出类别级定位框与像素级 mask。
- 推理分割要求模型先常识推理再定位（"什么能用来包装礼物"→礼品包装物），考验视觉-语言联合推理。

## 局限性

- 技术细节（训练数据、基准数值）在报告（arXiv:2610.23279）中，模型卡较简。
- 4B 规模，复杂遮挡与长尾概念的定位精度受限。
- 仅图像输入，无视频 grounding。

## Links

- Hugging Face：https://huggingface.co/xiaomi-research/Xiaomi-Lens-0
- 项目页：https://xiaomi-research.github.io/xiaomi-lens-0/
- 技术报告：https://arxiv.org/abs/2610.23279
