---
name: "Molmo3 Series"
category: "multimodal"
tasks: ["chat", "qa", "captioning", "detection", "segmentation", "depth-estimation"]
modalities_in: ["image", "video", "text"]
modalities_out: ["text", "image", "3d"]
languages: ["en"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained", "continual", "sft"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "4B / 8B"
context_length: ""
family: "Molmo3"
base: "Qwen3-4B-Instruct-2507（4B）/ Qwen3-8B（8B）+ SigLIP 2 so400m"
license: "Apache-2.0"
author: "Allen Institute for AI（Ai2）"
updated: "2026-12-04"
published: "2026-12"
paper: "https://allenai.org/papers/molmo3"
link: "https://huggingface.co/collections/allenai/molmo3"
hf_id: ""
hf_collection: "allenai/molmo3"
collection_models: ["allenai/Molmo3-4B", "allenai/Molmo3-8B"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "Ai2 全开放 VLM 新一代：把几何感知、2D/3D grounding、空间与具身推理统一进一个模型，同时保持 Molmo2 的通用图/视频/多图能力。指向与分割不用文本坐标，用专用注意力头（patch→subpatch→4×4 网格粗到细；分割头复用 pointing keys + 两步学习式扩散精修）。多项 3D 感知基准超最强 API 模型。许可 Apache-2.0，但部分第三方训练数据限学术/非商用研究，商用需自查。长视频略弱于 Molmo2（跳过长上下文训练阶段）。"
tags: ["vlm", "grounding", "spatial-reasoning", "3d-perception", "embodied", "pointing", "segmentation", "fully-open"]
---

# Molmo3 Series

## Overview

Molmo3 是 Ai2 2026 年 12 月发布的**全开放视觉语言模型家族**（4B / 8B），主线从「通用 VQA」转向**空间与 3D 理解**：相机视场角估计、度量深度、表面法线、多视角对应点、2D/3D 定位（点、掩码、带深度/法线的点、3D 框）、可供性指向、DoPoints（步骤指令 = 点 + 运动方向）、轨迹与具身规划——同时保持 Molmo2 的通用图像/视频/多图问答能力。

## 模型特点

- **底座**：4B 初始化自 Qwen3-4B-Instruct-2507、8B 自 Qwen3-8B；视觉编码器均为 SigLIP 2 so400m。checkpoint fp32 分别约 20GB / 35GB。
- **统一 grounding 输出**：点、分割掩码（COCO RLE）、深度、法线、运动方向、3D 框全部结构化输出，processor 解码成带 confidence 的 JSON 文档；grounding 元素也可作为输入（如给点问深度）。
- **性能亮点**（官方评测）：
  - 3D 感知超最强 API 模型：MegaDepth 相机 FoV 误差 2.3、Depth-Eval δ1.25 83.0（Gemini 4 Argon 62.0）、NYUv2 法线 <11.25° 67.8%、多视角指向 Localized J 84.3（GPT-6 Astra 68.8）。
  - 3D 检测 RefDet3D-Eval LET-F1 63.6，近倍杀 Gemini Robotics-ER 2（29.3）。
  - 指向 PixMoPoints2 F1 86.8（仅次 Gemini 4 Argon）；RefCOCO 分割微调后 84.8 cIoU 新 SOTA。
  - 机器人操作（VLA 骨干）：LIBERO 98.2%、RoboTwin 2.0 Hard 28.7%（Qwen3.5-4B 16.3%）。
- **通用能力 ≈ Molmo2**：图像 QA 82.8 / 多图 63.6 / 短视频 75.7；长视频 62.5 略降（跳过长上下文训练阶段）。

## 训练要点

- 数据：公开第三方数据集 + Ai2 PixMo / Molmo2 / MolmoPoint / WildDet3D + **11 个新建数据集**；两阶段训练（先纯图像，再多图与视频）。4B 约 4,000 B300 GPU 时、8B 约 4,900（32–64 卡、约 3 天墙钟）。
- 图像默认切 8 crops（推理可到 24），视频默认 2 FPS 采样；除输入嵌入原词表 151,936 行外全参数训练（新增 128 行训练）。

## 关键技术

- **指向头**：注意力式粗到细（patch → subpatch → 4×4 位置网格），不写文本坐标；**分割头**复用 pointing keys + mask token，锚点 + 两步轻量学习式扩散精修。
- 图像 token 在同图/同帧内双向注意力（因此不支持 flash attention，用 SDPA / flex_attention）；可选深度图输入（带缺失掩码）叠加到 ViT 特征。
- 连接器读 ViT 倒数第 3、9 层特征，2×2（视频 3×3）窗口注意力池化 + MLP 投影。

## 局限性

- 不做编码 / 工具调用 / computer use 等 agentic 任务；不直接预测机器人动作；不支持图文交错输入或图+视频混合输入。
- 几分钟以上长视频理解下降；分割掩码非像素级极致精度；部分第三方训练数据限学术/非商用研究。
- 安全性中等：HoliSafe ASR 62.3%（8B），伤害仅在图像中时拒绝率低。

## Links

- Collection：https://huggingface.co/collections/allenai/molmo3
- 技术报告：https://allenai.org/papers/molmo3 · 博客：https://allenai.org/blog/molmo3
- 代码：https://github.com/allenai/molmo3 · vLLM：https://github.com/allenai/molmo3-vllm
- Demo：https://playground.allenai.org/?model=molmo3-8b
