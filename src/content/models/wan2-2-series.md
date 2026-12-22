---
name: "Wan2.2 Series"
category: "generation"
tasks: ["video-generation"]
modalities_in: ["video", "image", "text"]
modalities_out: ["video"]
languages: ["zh", "en"]
domains: []
role: "application"
architecture: "diffusion"
training_stage: ["pretrained"]
access: "open-weights"
status: "stable"
size_class: "10-100B"
params: "10B~40B（T2V/I2V/Animate 为 A14B 激活，TI2V-5B 为 5B）"
context_length: ""
family: "Wan"
base: "Wan2.1"
license: "Apache-2.0"
author: "阿里巴巴"
updated: "2026-12-22"
published: "2025-09"
paper: "https://arxiv.org/abs/2503.20314"
link: "https://huggingface.co/collections/Wan-AI/wan22-68ac4ae80a8b477e79636fc8"
hf_id: ""
hf_collection: "Wan-AI/wan22-68ac4ae80a8b477e79636fc8"
collection_models: ["Wan-AI/Wan2.2-Animate-2-14B", "Wan-AI/Wan2.2-Animate-14B", "Wan-AI/Wan2.2-S2V-14B", "Wan-AI/Wan2.2-TI2V-5B", "Wan-AI/Wan2.2-I2V-A14B", "Wan-AI/Wan2.2-T2V-A14B", "alibaba-pai/Wan2.2-Fun-A14B-InP", "alibaba-pai/Wan2.2-Fun-A14B-Control", "alibaba-pai/Wan2.2-Fun-A14B-Control-Camera", "alibaba-pai/Wan2.2-VACE-Fun-A14B"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "Wan2.2 视频生成家族：官方 T2V/I2V-A14B（MoE 高/低噪双专家切换）、TI2V-5B 小档、Animate 动画、S2V 语音驱动；另有 alibaba-pai 的 Fun 生态——VACE 可控编辑（Canny/Depth/Pose/MLSD/轨迹/主体指定）、Control 相机镜头控制、InP 首尾帧。81 帧 16fps、512/768/1024 多分辨率。Wan2.1-VACE 已由 alibaba-pai/Wan2.2-VACE-Fun-A14B 替代。Apache-2.0。"
tags: ["wan", "video-generation", "image-to-video", "text-to-video", "vace", "controllable-video", "apache-2.0"]
---

# Wan2.2 Series

## Overview

Wan2.2（通义万相 2.2，2025-09）是阿里 Wan 视频生成家族第二代：MoE 架构 A14B（高噪/低噪双专家切换），覆盖文生视频、图生视频、文本+图像（TI2V-5B 小档）、动画生成（Animate-2-14B）、语音驱动视频（S2V-14B）。

## PAI Fun 生态（可控生成）

alibaba-pai 在 Wan2.2-T2V-A14B 之上发布的官方扩展权重，补齐可控编辑链路：

- **Wan2.2-VACE-Fun-A14B**：以 VACE 方案训练的控制权重——Canny / Depth / Pose / MLSD / 轨迹控制 + 主体指定生视频。是 **Wan2.1-VACE-14B 的直接替代代际**（后者已从本站删除），81 帧 @ 16fps，512/768/1024 多分辨率，多语言提示。
- **Wan2.2-Fun-A14B-Control / Control-Camera**：控制生成与相机镜头控制权重。
- **Wan2.2-Fun-A14B-InP**：首尾帧预测（首末图引导中间生成），多分辨率训练。

## 局限

- A14B 权重 64GB BF16，消费级部署需量化（GGUF/FP8 社区版多）。
- Fun 生态权重由 PAI 社区维护，更新节奏独立于 Wan-AI 官方仓。
