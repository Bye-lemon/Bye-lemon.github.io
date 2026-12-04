---
name: "RMBG Series（RMBG 1.4/2.0/3.0 + VRMBG）"
category: "generation"
tasks: ["segmentation", "image-generation"]
modalities_in: ["image", "video"]
modalities_out: ["image"]
languages: []
domains: []
role: "application"
architecture: "diffusion"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "RMBG-3.0 蒸馏自 8B Fibo 2.0；VRMBG-3.0 约 220M"
context_length: ""
family: "RMBG"
base: "Fibo 2.0-dev（RMBG-3.0）"
license: "Model-Specific"
author: "BRIA AI"
updated: "2026-12-04"
published: "2026-10"
paper: ""
link: "https://huggingface.co/briaai/RMBG-3.0"
hf_id: "briaai/RMBG-3.0"
collection_models: ["briaai/RMBG-1.4", "briaai/RMBG-2.0", "briaai/RMBG-3.0", "briaai/VRMBG-3.0"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "BRIA 背景移除系列合并条目：1.4/2.0（判别式）→ 3.0（生成式——8B Fibo 2.0 蒸馏，4 步出 alpha matte，234 难图全分辨率对比第 1）；VRMBG-3.0 视频版（约 220M，自回归时序，实时）。全部 BRIA 许可：非商用可用、商用需协议；训练数据均为授权数据。"
tags: ["bria", "background-removal", "matting", "diffusion", "distillation", "video-matting"]
---

# RMBG Series（RMBG 1.4/2.0/3.0 + VRMBG）

## Overview

RMBG 是 BRIA AI 的背景移除（background removal / alpha matting）系列。按用户裁决，不同参数量的 1.4 / 2.0 / 3.0 合并为一条目；视频线 VRMBG 一并收录。全系列仅用授权数据训练；许可为 BRIA 自定义（非商用可用，商用需与 BRIA 签协议）。

## 成员一览

- **RMBG-1.4**（2024）：初代开源背景移除，判别式范式，社区广泛集成（写真/电商抠图）。
- **RMBG-2.0**：判别式二代，精度与边缘质量提升，此前为开源抠图默认选项之一。
- **RMBG-3.0**（2026-10）：**首个生成式背景移除**——由 **Fibo 2.0**（8B 流匹配 DiT，Qwen3-VL-4B 提示编码器，FLUX.2 VAE 潜空间）微调 + 蒸馏，**4 步**出干净软边 alpha matte。因基座"理解图像而非只描边缘"：群像全保留、运动模糊肢体保留、铁丝网/自行车辐条洞穿、投影与主体分离。234 张难图全分辨率对比 **6 家第 1**（平均名次 1.51，79% 图最优或并列最优；对 Photoroom 55.1%、remove.bg 59.4%、RMBG-2.0 60.9%、Ideogram 65.6% 胜率）。
- **VRMBG-3.0**：视频背景移除，约 **220M**，沿时间轴**自回归**（当前帧 RGB + 上一帧 RGB×alpha 联合输入），1024×1024，实时推理；时序一致性与单帧精度均优于 VRMBG-2.0；非商用许可。

## 训练要点

- RMBG-3.0：**生成基座微调 + 步数蒸馏**（多步扩散 → 4 步），任务特化极致压缩。
- 数据全部授权（BRIA "trained exclusively on licensed data" 政策）。

## 关键技术

- **生成式抠图**：理解语义的主体/阴影/遮挡判别替代边缘检测式分割。
- **自回归视频 matting**：上一帧 matte 作为条件，免光流即可时序一致。

## 局限性

- BRIA 许可：商用需付费协议；1.4/2.0 旧代精度明显落后 3.0。
- VRMBG 仅 1024² 输入；长视频误差会沿时间累积。

## Links

- RMBG-3.0：https://huggingface.co/briaai/RMBG-3.0
- VRMBG-3.0：https://huggingface.co/briaai/VRMBG-3.0
