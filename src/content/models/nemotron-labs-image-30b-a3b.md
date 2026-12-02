---
name: "Nemotron-Labs-Image-30B-A3B"
category: "generation"
tasks: ["image-generation"]
modalities_in: ["text"]
modalities_out: ["image"]
languages: ["en"]
domains: []
role: "application"
architecture: "moe"
training_stage: ["pretrained", "rlhf"]
access: "open-weights"
status: "stable"
size_class: "10-100B"
params: "30B total / 3B active"
context_length: "262,144"
family: "Nemotron"
base: "Nemotron 3 Nano"
license: "Nvidia Open Model License"
author: "NVIDIA"
updated: "2026-12-02"
published: "2026-09"
paper: "https://arxiv.org/abs/2611.31358"
link: "https://huggingface.co/nvidia/Nemotron-Labs-Image-30B-A3B"
hf_id: "nvidia/Nemotron-Labs-Image-30B-A3B"
downloads: 3190
likes: 567
hf_last_modified: "2026-12-01T04:08:57.000Z"
note: "NVIDIA Nemotron-Labs-VisualCreation（Pixel as Code）的 raster 图像生成组件：30B-A3B MoE 自回归生成视觉 token，配套 642M Leech-lattice 视觉 tokenizer；初始化自 Nemotron 3 Nano，渐进 mid-training + GRPO。GenEval 92.86 / WISE Verified 91.50。非商用研究许可。"
tags: ["nvidia", "nemotron", "moe", "autoregressive-image", "visual-tokenizer", "pixel-as-code", "agentic-creation"]
---

## Overview

Nemotron-Labs-Image-30B-A3B 是 NVIDIA **Nemotron-Labs-VisualCreation**（Pixel as Code for Agentic Visual Creation，技术报告 arXiv:2611.31358）的首发组件——独立的自回归 raster 图像生成模型。框架统一「学习到的视觉 token」与「显式程序」（SVG / HTML / 图表 / 文档 markup）：路由选择工件族与渲染后端，用渲染证据（visual selection、renderer checks、视觉审计）做诊断与有界修复（默认 8 次尝试内接受 3 次修复）。本模型负责 raster 部分，配套 **Nemotron-Labs-Image-Tokenizer**（约 642M 参数的编解码器，16×16 patch，固定 196,560 个 Leech 格点码本向量）。许可为 **NVIDIA OneWay 非商用研究许可**。

## 模型特点

- **规模**：30B 总参 / 3B 激活 MoE，初始化自 Nemotron 3 Nano；词表 327,680 行 = 131,072 文本 + 196,560 视觉 token，上下文 262,144。
- **生成**：任意分辨率（宽/高为 16 的倍数），推荐 1024×1024 / 1184×880 / 1248×832 / 880×1184；图像块以 `height=… width=…` 头 + `<|vis_row|>` 行标记组织。
- **评测（框架口径）**：GenEval 92.86、UniGenBench++ 94.25、LongTextBench 97.98、WISE Verified 91.50、BizGenEval 86.0（GPT Image 2 为 83.2，Nano Banana Pro 76.7）；GenEval2 65.43 与 Qwen-Image-Bench 52.46 落后 GPT Image 2。
- **Tokenizer 效率**：178K 图重建上 PSNR 29.57 / SSIM 0.834 / FD-DINOv2 5.25，全面优于 Emu3.5 IBQ；A100 batch=1 编码 41.3 ms（Emu3.5 的 1/7.1）、解码 37.1 ms（1/10.9）。
- **Roadmap**：VisualCreation harness 已附 README；VisionCode-30B/120B（结构化代码接口）待法律 clearance 后发布。

## 训练要点

- **渐进式 mid-training**（progressive mid-training）后接 **GRPO** 做语义对齐与画质对齐——以 verifier 式强化优化生成质量。
- Harness 侧：Super-VL（Nemotron-3.5-Super-VL）负责路由与视觉选择；Ultra（Nemotron 3 Ultra）承担 browser-based 结构化/混合工件的布局规划与 Dual Coder 角色。
- 参考基础：Nemotron 3 Nano（arXiv）、Nemotron 3.5 Super/Lightning（arXiv:2610.38095）、Nemotron 3 Ultra（arXiv:2606.15007）。

## 关键技术

- **Pixel as Code**：视觉 token（外观）与显式程序（结构）共用「生成—渲染—检查」接口；混合工件 = 生成图像 + 显式结构。
- **L24SQ 视觉 tokenizer**：642M 参数、16×16 patch、196,560 Leech 格点码本；重建质量与延迟双优。
- **Agentic 修复回路**：渲染器检查 + 视觉审计定位问题（plan/asset/layout/code/interaction/content 六类 owner），有界修复 + checkpoint 选择。

## 局限

- **NVIDIA OneWay 非商用研究许可**，商用需另行授权。
- 非 Diffusers 管线，不兼容 `AutoPipelineForText2Image`；需 `trust_remote_code=True`（部署应锁定仓库 revision）。
- 生成有随机性：构图、解剖、计数、空间关系、渲染文字都可能出错；责任与内容控制由部署方承担。
- 完整框架（harness、VisionCode）尚未全部开放。
