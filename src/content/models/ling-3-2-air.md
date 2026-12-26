---
name: "Ling 3.2-air"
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
params: "124B"
context_length: "262144"
family: "Ling"
base: "Ling-3.0-flash-VL"
license: "MIT"
author: "InclusionAI"
updated: "2026-12-26"
published: "2026-11"
paper: ""
link: "https://huggingface.co/inclusionAI/Ling-3.2-air"
hf_id: "inclusionAI/Ling-3.2-air"
downloads: ""
likes: ""
hf_last_modified: ""
note: "InclusionAI Ling 3.2 轻量档：124B/5.5B 多模态 MoE，262K 上下文，4×141GB GPU 可跑。原 Ling 3.2 Series 条目被 Ling 3.3 Series（flash 档）替代后，air 作为 3.3 未覆盖的小参数档保留。MIT。"
tags: ["moe", "vlm", "hybrid-linear-attention", "inclusionai"]
---

## Overview

Ling-3.2-air 是 InclusionAI Ling 3.2 系列的**轻量档**：124B 总参数 / 5.5B 激活的多模态 MoE，文本 + 图像 + 视频输入、文本输出，262K 上下文，4×141GB GPU 即可部署，MIT 协议。定位是 Ling-3.0-flash-VL 的直接后继，用远低于 flash 档的算力预算获得多模态 MoE 能力。

> 代际说明：Ling 3.3 已发布（见本站 Ling 3.3 Series 条目），但仅覆盖 flash 档（560B/25B），未推出 air 级小参数后继。按收录规则，Ling 3.2 Series 原条目已由 Ling 3.3 Series 替代，air 因差异化算力档位（124B vs 560B）保留为独立条目。

## 模型特点

- **轻量高效**：124B/5.5B（激活约 4.4%），4×141GB GPU 可跑（flash 档需 8 张）。
- **工作流与文档推理强化**（相对 Ling-3.0-flash-VL）：
  - AutomationBench-AA 15.7% → **61%**（+45.3 分）
  - GDP.pdf all-pass 8.4% → **16%**
  - AA-Briefcase v1.1 Elo 987 → **1340**（+353）
  - Terminal-Bench 4.0 0% → **27%**
  - Harvey LAB-AA v1.1 87.7% criterion pass rate
  - GTA-Vid **81.1**（超越 Gemini-3.1-Flash-Preview 的 80.9）
  - Artificial Analysis Intelligence Index v5.0.1 **23**
- **架构**：35 KDA + 7 Gated MLA（5:1），2 dense 层，512 路由专家 + 1 共享，激活 8，hidden 2,560。

## 训练要点

- 三阶段：大规模视觉-语言预训练 → 高质量 mid-training → 强化 post-training。
- 具体数据配比与算力未公开。未证实。

## 关键技术

- Hybrid-linear MoE：KDA + Gated MLA 混合，35:7（5:1）。
- 262K 上下文，支持 `image_url` 与 `video_url` 输入。

## Links

- Hugging Face：https://huggingface.co/inclusionAI/Ling-3.2-air
- 后继（flash 档）：Ling 3.3 Series（本站条目）
