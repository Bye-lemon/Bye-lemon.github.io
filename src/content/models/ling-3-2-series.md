---
name: "Ling 3.2 Series"
category: "multimodal"
tasks: ["chat", "reasoning", "captioning", "qa", "code"]
modalities_in: ["image", "video", "text"]
modalities_out: ["text"]
languages: ["zh", "en"]
domains: []
role: "chat"
architecture: "moe"
training_stage: ["pretrained", "continual", "sft"]
access: "open-weights"
status: "stable"
size_class: "100B-1T"
params: "124B~560B"
context_length: "1048576"
family: "Ling"
base: "Ling-3.0-flash-VL / Ling-3.1-flash"
license: "MIT"
author: "InclusionAI"
updated: "2026-12-09"
published: ""
paper: ""
link: "https://huggingface.co/collections/inclusionAI/ling-32"
hf_id: ""
hf_collection: "inclusionAI/ling-32"
collection_models: ["inclusionAI/Ling-3.2-air", "inclusionAI/Ling-3.2-flash"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "InclusionAI Ling 3.2 多模态 MoE 系列：air 124B/5.5B 轻量 VLM（262K 上下文）；flash 560B/25B 旗舰（1M YaRN 上下文，DeepSWE 72.1%）。本条目替换 ling-3-2-air.md 单条目。"
tags: ["moe", "vlm", "hybrid-linear-attention"]
---

## Overview

Ling 3.2 是 InclusionAI 的新一代原生多模态 MoE 系列，文本+图像+视频输入、文本输出，MIT 协议。两个成员定位分明：**air** 走轻量高效路线，**flash** 走旗舰性能路线。本条目替换原 ling-3-2-air.md 单条目。

## 系列成员

| 模型 | 总参 / 激活 | 上下文 | 定位 |
| --- | --- | --- | --- |
| Ling-3.2-air | 124B / 5.5B | 262K | 轻量多模态 MoE，4×141GB GPU 可跑 |
| Ling-3.2-flash | 560B / 25B | 1M (YaRN) | 旗舰多模态 MoE，8×141GB GPU 可跑 |

## Ling-3.2-air

Ling-3.0-flash-VL 直接后继，hybrid-linear MoE VLM。核心增量在工作流自动化与专业文档推理：

- **AutomationBench-AA** 15.7% → **61%**（+45.3 分）
- **GDP.pdf** all-pass 8.4% → **16%**
- **AA-Briefcase v1.1** Elo 987 → **1340**（+353）
- **Terminal-Bench 4.0** 0% → **27%**
- **Harvey LAB-AA v1.1** 87.7% criterion pass rate
- **GTA-Vid** 81.1（超越 Gemini-3.1-Flash-Preview 的 80.9）
- **Artificial Analysis Intelligence Index v5.0.1** 23

架构 35 KDA + 7 Gated MLA（5:1），2 dense 层，512 路由专家 + 1 共享，激活 8，hidden 2560。

## Ling-3.2-flash

Ling-3.1-flash 后继，63 KDA + 9 Gated MLA（7:1），4 dense 层，hidden 4096，1M YaRN 上下文。核心数据：

- **DeepSWE** 72.1%（前代 Ling-3.1-flash-1019 为 59.7%）
- **Terminal-Bench-Science 0.1** 19.1%（前代 4.3%，4 倍+）
- **GDP.pdf** all-pass 24.8%（前代 12.6%，近 2 倍）
- **OmniDocBench 1.5** 92.1（七模型对比中最高）
- **AA-Briefcase v1.1** Elo 1534（GLM-5.3-Flash max effort 为 1448）
- **Artificial Analysis Intelligence Index v5.0.2** 33（前代 30）
- Checkpoint 含 MTP（NEXTN）权重，默认关闭

## 模型特点

- 架构沿 Ling 主线：hybrid-linear MoE——KDA（Kimi Delta Attention）线性注意力与 Gated MLA 混合，512 路由专家 + 1 共享，每 token 激活 8 专家，词表 157,184。
- 原生多模态：图像与视频联合建模，支持 `image_url` 与 `video_url` 输入。
- air 和 flash 共享设计哲学，按算力预算选尺寸。

## 训练要点

- 三阶段：大规模视觉-语言预训练 → 高质量 mid-training → 强化 post-training。
- flash 的工程与代码能力大幅强化：DeepSWE +12.4 分，Terminal-Bench-Science +14.8 分。
- 具体数据配比与算力未公开。未证实。

## 关键技术

- Hybrid-linear MoE：KDA + Gated MLA 混合，63:9（flash）与 35:7（air）两种比例。
- 1M 上下文：flash 经 YaRN 从 262K 扩展至 1M（factor 4.0），支持超长视频与文档理解。
- MTP 投机解码：checkpoint 内含 NEXTN 权重，SGLang day-0 支持。
