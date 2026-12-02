---
name: "BEN3"
category: "vision"
tasks: ["segmentation"]
modalities_in: ["image", "video"]
modalities_out: ["image"]
languages: []
domains: []
role: "application"
architecture: "transformer"
training_stage: []
access: "open-weights"
status: "stable"
size_class: "<1B"
params: ""
context_length: ""
family: ""
base: "DINOv3 ViT-B/16"
license: "MIT"
author: "Prama LLC (BackgroundErase)"
updated: "2026-12-02"
published: "2026-12"
paper: "https://arxiv.org/abs/2611.38399"
link: "https://huggingface.co/PramaLLC/BEN3"
hf_id: "PramaLLC/BEN3"
downloads: 0
likes: 85
hf_last_modified: "2026-12-01T16:59:27.000Z"
note: "Prama LLC 第三代背景擦除网络：多假设分割 + DINOv3 视觉编码器，支持图像/视频背景移除、透明 WebM 输出与背景替换。开源版含 hypothesis generator（3 候选 mask + 学习打分头）；完整的第二阶段 fusion 网络（MHFNet）未开源。MIT。"
tags: ["background-removal", "dinov3", "multi-hypothesis", "dichotomous-segmentation", "alpha-matting"]
---

## Overview

BEN3（Background Erase Network）是 Prama LLC / BackgroundErase 于 2026 年 12 月 1 日发布的第三代图像/视频背景移除模型。核心思路是**多假设分割**（multi-hypothesis segmentation）：不直接输出单一前景 mask，而是生成多个候选 mask 并由辅助质量预测头选优；完整流水线在此之上还有第二阶段的 fusion 网络联合精修边界。**开源版仅包含 hypothesis generator**；fusion 网络（MHFNet）为专有技术，仅通过 backgrounderase.com 网页 demo、API 与商业授权提供。视觉编码器为 **DINOv3 ViT-B/16**（完整权重打包在 `ben3.pth` 内），配 DPT 式多尺度解码器。MIT 许可。

## 模型特点

- **开源版规格**：RGB 输入 → RGBA 前景 + 8-bit alpha mask；默认推理 1024×1024；DINOv3 ViT-B/16 编码 + DPT 式解码；3 个候选 mask + 学习辅助打分头选优。
- **视频能力**：批量帧推理，输出透明 VP9 WebM（保留音轨，依赖 ffmpeg）或纯色背景 MP4；支持背景替换。
- **图像推理**：单图或批量。
- **评测（研究框架口径，注意非开源版）**：MHFNet 在 DIS5K DIS-TE（2,000 图）上 weighted F 0.9054、MAE 0.0255，优于同 generator 单假设选择的 0.8915 / 0.0277，以及 S3OD / DiffDIS / BiRefNet 等 DIS 方法。

## 训练要点

- 在 Prama 私有数据集（**约 38,000 张**图像）上训练，训练集不开源。
- 架构继承自 S3OD（arXiv:2510.21605）的多假设分割思路；MHFNet 论文（arXiv:2611.38399，Meyer & Spruyt）给出融合网络的完整评估。
- 具体超参与训练流程未披露。

## 关键技术

- **多假设生成**：候选 mask 集合 + 学习质量打分，替代单假设回归。
- **两阶段流水线**：generator → fusion 精修边界与细结构（fusion 未开源）。
- **DINOv3 骨干** + DPT 式多尺度特征融合。

## 局限

- 开源版不含 fusion 网络，边界精修与细结构恢复能力弱于完整商业版。
- 训练数据私有、细节未披露，复现与审计受限。
- 透明 WebM 输出依赖系统安装 ffmpeg / ffprobe。
