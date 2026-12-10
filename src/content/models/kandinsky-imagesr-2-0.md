---
name: "Kandinsky ImageSR 2.0"
category: "generation"
tasks: ["image-generation"]
modalities_in: ["image"]
modalities_out: ["image"]
languages: []
domains: []
role: "application"
architecture: "diffusion"
training_stage: ["pretrained"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: ""
context_length: ""
family: "Kandinsky"
base: ""
license: "MIT"
author: "KandinskyLab（Sber 系）"
updated: "2026-12-02"
published: "2026-12"
paper: ""
link: "https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0"
hf_id: "kandinskylab/Kandinsky-ImageSR-2.0"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "Kandinsky ImageSR 2.0：原生分辨率增强（×1）与 ×2/×4 放大的扩散超分模型，BF16 transformer 仅 7.39 GiB，内嵌预计算 zero-text 条件与 26 步视觉调制。transformer 与 pipeline MIT，VAE 来自 FLUX.1-schnell（Apache-2.0）。提供 GGUF / INT8 / W4A8 量化与 ComfyUI 节点。"
tags: ["kandinsky", "super-resolution", "image-enhancement", "diffusion", "diffusers", "comfyui", "upscaling"]
---

# Kandinsky ImageSR 2.0

## Overview

Kandinsky ImageSR 2.0 是 KandinskyLab 的图像超分/增强模型，以 Diffusers bundle 形式发布，提供**原生分辨率增强（×1）**与 **×2 / ×4 放大**三档。BF16 transformer 磁盘占用仅 7.39 GiB，内嵌预计算的 zero-text 条件与 26 步视觉调制（visual modulation），无需外接文本编码器即可「创造力可控」地重绘细节。另有 Kandinsky 6.0 Video Super-Resolution 负责视频超分。

## 模型特点

- **三档倍率**：×1 原生分辨率增强（默认 t=0.05）、×2（t=0.15）、×4（t=0.244）；Creativity 0–8 可调，默认 4。
- **轻量可本地**：transformer 7.39 GiB；H100 上 compiled 模式 ×1 仅 0.172s、×2 1.46s、×4 4.04s（1024×1024 输入）；×4 从 2048² 到 8192² 双卡 11.88s。
- **量化生态全**：官方提供 GGUF Q8_0、INT8 ConvRot、W4A8 ConvRot 变体；ComfyUI Manager 可直接装节点。
- **VAE 外源**：bundled VAE 来自 FLUX.1-schnell（Apache-2.0），transformer 与 pipeline 本体 MIT。

## 训练要点

- 预计算 zero-text 条件（baked conditioning）+ 26 步视觉调制，使推理免文本编码器前向。
- 提供配套 runtime 包 `kandinsky-image-sr`（支持 baked visual modulation）。

## 关键技术

- **免文本条件的条件机制**：把文本条件以预计算形式内嵌权重，推理时仅以图像 + 超参驱动，降低延迟与依赖。
- **ConvRot 量化**：官方 INT8 / W4A8 低比特变体采用的权重量化方案。
- Tiling 推理：1024×1024 输入、25% overlap 分块。

## 局限性

- 仅支持 1/2/4 三档整数倍率，任意比例需自行分块拼接。
- 官方未给出与 Real-ESRGAN / SUPIR 等超分基准的定量对比。
- 视频超分不在本模型内（另属 Kandinsky 6.0 VSR 产品线）。

## Links

- Hugging Face：https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0
- Demo：https://huggingface.co/spaces/kandinskylab/Kandinsky-ImageSR-2.0-Demo
- GitHub：https://github.com/kandinskylab/kandinsky-image-sr
