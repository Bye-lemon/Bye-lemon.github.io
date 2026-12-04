---
name: "LFM3 Series"
category: "language"
tasks: ["chat", "agent", "tool-use", "reasoning", "code"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "hybrid"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "1.7B~2B"
context_length: "256K"
family: "LFM"
base: ""
license: "LFM Open License v1.0"
author: "Liquid AI"
updated: "2026-12-04"
published: "2026-12"
paper: ""
link: "https://huggingface.co/collections/LiquidAI/lfm3"
hf_id: ""
hf_collection: "LiquidAI/lfm3"
collection_models: ["LiquidAI/LFM3-1.7B-Base", "LiquidAI/LFM3-1.7B", "LiquidAI/LFM3-VL-2B", "LiquidAI/LFM3-Audio-2B", "LiquidAI/LFM3-Omni-2B", "LiquidAI/d1-Omni-2B", "LiquidAI/d1-2B"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "Liquid 第三代 LFM：tri-hybrid 架构（卷积+滑窗+全局注意力），面向本地 agent（后训练面向 Hermes Agent/Pi/OpenClaw 等 harness），256K 上下文，4-bit 约 1GB 可上手机；家族含 base/文本/视觉/音频/omni/决策（d1）模型。LFM Open License v1.0。"
tags: ["liquid", "lfm3", "edge", "agentic", "tri-hybrid", "local-inference"]
---

# LFM3 Series

## Overview

LFM3 是 Liquid AI 第三代高效架构模型家族，覆盖 base、文本、视觉、音频、omni 与**决策模型（d1）**六个方向。旗舰 LFM3-1.7B 定位「本地 agent 与专用应用的文本模型」：tri-hybrid 架构、256K 上下文、4-bit 量化仅约 1GB 内存，可跑在手机上。前代 LFM2.5 的 230M/350M 极小号端侧模型 LFM3 未覆盖，故 LFM2.5 Series 条目保留。

## 模型特点

- **Tri-hybrid 架构**（LFM3-1.7B）：24 层 = 13 层 gated 短卷积 + 5 层滑窗注意力 + 6 层全局注意力；1.73B 参数，128K 词表。
- **Agentic 后训练**：面向 Hermes Agent、Pi、**OpenClaw** 等本地 agent harness 优化，原生工具调用与结构化输出。
- **家族成员**：1.7B-Base / 1.7B（文本）、VL-2B（视觉）、Audio-2B（音频）、Omni-2B（全模态）、d1-2B 与 d1-Omni-2B（决策模型）。
- 多精度分发：BF16 / FP8 / NVFP4 / GGUF / MLX / ONNX / OpenVINO，端侧全覆盖。
- 16 语言（英阿中法德意日韩葡西越泰印尼 hindi 俄波）。

## 训练要点

- 后训练目标是 agentic harness 适配而非通用聊天：官方建议知识密集任务外挂检索/搜索。
- 官方明确不建议用于 agentic 编码与复杂多步推理（受 1.7B 规模限制）；定位域内微调底座——「快速单卡微调即可适配你的领域、格式与工具」。

## 关键技术

- **Tri-hybrid 层配比**：以 gated 短卷积为主干、滑窗注意力补局部依赖、少量全局注意力定长程依赖，是 LFM 系列「非 Transformer 高效架构」路线的第三代演进。
- 采样参数官方推荐：通用 `temperature=0.1, top_k=50, repetition_penalty=1.1`；数学 `temperature=1.0, top_p=0.95, top_k=20`。

## 局限性

- 规模上限 2B，复杂推理/编码不在能力圈。
- 许可为 LFM Open License v1.0（非 OSI 标准许可）。
- 无 1B 以下版本：230M/350M 级端侧需求仍需 LFM2.5。

## Links

- Collection：https://huggingface.co/collections/LiquidAI/lfm3
- 发布博客：https://www.liquid.ai/blog/lfm3
