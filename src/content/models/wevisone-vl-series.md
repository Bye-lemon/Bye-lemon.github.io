---
name: "WeVisOne-VL Series"
category: "multimodal"
tasks: ["detection", "segmentation", "ocr"]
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
params: "2B / 4B"
context_length: ""
family: "WeVisOne"
base: "Qwen3-VL"
license: "Apache-2.0"
author: "腾讯微信视觉（WeChat Vision, Tencent）"
updated: "2026-12-04"
published: "2026-10"
paper: "https://huggingface.co/papers/2610.31329"
link: "https://huggingface.co/collections/tencent/wevisone-vl"
hf_id: ""
hf_collection: "tencent/wevisone-vl"
collection_models: ["tencent/WeVisOne-VL-2B", "tencent/WeVisOne-VL-4B"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "微信视觉统一感知模型：对象级（开放词表检测、指代表达定位、计数、指向、OCR）+ 像素级（指代分割、可提示 alpha matting）统一于结构化 next-token 预测 + 9.6M 轻量像素解码器；WeVisOne = WeChat Vision All-in-One。Apache-2.0。"
tags: ["tencent", "wechat-vision", "detection", "segmentation", "matting", "unified-perception"]
---

# WeVisOne-VL Series

## Overview

WeVisOne-VL（**We**Chat **Vis**ion All-in-**One**）是腾讯微信视觉的统一感知模型：基于 Qwen3-VL，把**对象级感知**（开放词表目标检测、指代表达定位、目标计数、目标指向、OCR）与**像素级感知**（指代分割、可提示 alpha matting）统一在一个模型里。通过**结构化 next-token 预测** + 轻量 **9.6M 参数像素解码器**输出框、mask 与文本。论文 2610.31329。

## 模型特点

- **两级感知统一**：从「图里有什么物体」到「把这个人精确抠出来」一套权重完成。
- 专用坐标 token（`<` … `>` 系列）表示归一化坐标；检测/分割/matting 全部落成 token 预测。
- **2B / 4B 双档**，配官方推理包（`pip install wevisone_vl`，两行代码调用）。

## 训练要点

- 基于 Qwen3-VL 做多任务统一后训练；数据配比未公开。

## 关键技术

- **结构化 next-token 预测**：把感知输出结构化进自回归解码。
- **9.6M 像素解码器**：轻量头即生成分割/matting mask。

## 局限性

- 感知专用，不主打自由问答与长文推理。
- 2B/4B 在密集小目标与复杂 matting 边界上精度有限。

## Links

- Collection：https://huggingface.co/collections/tencent/wevisone-vl
- 论文：https://huggingface.co/papers/2610.31329
- 项目页：https://tencent.github.io/WeVisOne-VL
