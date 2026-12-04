---
name: "Mistral Medium 3.5 128B"
category: "multimodal"
tasks: ["chat", "reasoning", "code", "agent", "tool-use"]
modalities_in: ["text", "image"]
modalities_out: ["text"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "100B-1T"
params: "128B"
context_length: "256K"
family: "Mistral Medium"
base: ""
license: "Mistral Modified MIT License"
author: "Mistral.ai"
updated: "2026-12-04"
published: "2026-12"
paper: ""
link: "https://huggingface.co/mistralai/Mistral-Medium-3.5-128B"
hf_id: "mistralai/Mistral-Medium-3.5-128B"
collection_models: ["mistralai/Mistral-Medium-3.5-128B", "mistralai/Mistral-Medium-3.5-128B-EAGLE"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "Mistral 首个旗舰合并模型：dense 128B 统一 instruct/推理/编码，256K 上下文，Le Chat 与 Vibe 主力。修改版 MIT（对超大营收公司例外）。注意早期 transformers config 长上下文 bug。"
tags: ["mistral", "dense", "vision", "merged-model", "eagle"]
---

# Mistral Medium 3.5 128B

## Overview

Mistral Medium 3.5 是 Mistral 首个「旗舰合并模型」：dense 128B、256K 上下文，单一权重统一指令遵循、推理与编码。它在 Le Chat 中取代 Mistral Medium 3.1 与 Magistral，在编码助手 Vibe 中取代 Devstral 2，同时驱动 Le Chat 线上服务。

## 模型特点

- **Dense 128B**，256K 上下文；文本 + 图像输入、文本输出（视觉编码器从零训练，原生可变尺寸/宽高比）。
- **推理开关**：`none`（即时回复）/`high`（测试时计算），按请求切换；推荐高温 0.7 / top_p 0.95（high 档）。
- **Agentic**：原生函数调用与 JSON 输出；官方定位 best-in-class agentic。
- **配套 EAGLE 投机草稿模型**（`Mistral-Medium-3.5-128B-EAGLE`）同步发布，加速 vLLM/SGLang 推理。
- **许可**：修改版 MIT，商用可，但对超大营收公司设例外限制（非纯 OSI）。

## 训练要点

- 「合并模型」思路：在单一权重内统一此前多个专用模型（Medium 3.1 / Magistral / Devstral 2）的能力分布。
- 官方基准（官方口径）：τ³-Telecom 91.4%、SWE-Bench Verified 77.6%，全面超越 Devstral 系列；instruct/推理/编码统一评测见模型卡图表。

## 关键技术

- **已知 config 事故**：初版 Transformers 配置有误导致长上下文性能劣化，已在 commit `c4be198` 修复；此前生成的 GGUF 同样受影响，需用修复后配置（`transformers >= 5.4.0`）。
- 推理栈：vLLM（需 nightly 版）/ SGLang（官方 day-0 docker tag）/ transformers / llama.cpp / Ollama。

## 局限性

- 256K 上下文远小于同代旗舰的 1M。
- dense 128B 无稀疏激活，推理成本高于同能力 MoE。
- 许可对超大营收公司有例外条款，严格意义上非标准开源。

## Links

- Hugging Face：https://huggingface.co/mistralai/Mistral-Medium-3.5-128B
- 发布博客：https://mistral.ai/news/vibe-remote-agents-mistral-medium-3-5
