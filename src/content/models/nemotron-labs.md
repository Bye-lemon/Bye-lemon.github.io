---
name: "Nemotron Labs Unified-ASR"
category: "speech"
tasks: ["asr"]
modalities_in: ["audio"]
modalities_out: ["text"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "hybrid"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "0.6B"
context_length: ""
family: "Nemotron Labs"
base: ""
license: "OpenMDW-1.1"
author: "NVIDIA（Nemotron Labs）"
updated: "2026-12-25"
published: "2026-10"
paper: ""
link: "https://huggingface.co/nvidia/nemotron-labs-unified-asr-0.6b"
hf_id: "nvidia/nemotron-labs-unified-asr-0.6b"
hf_collection: ""
collection_models: ["nvidia/nemotron-labs-unified-asr-0.6b"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "NVIDIA Nemotron Labs 统一离线/流式多语言 ASR：25 种欧洲语言，单一模型覆盖离线+流式（最低算法延迟 160ms），语言 ID 提示条件；Granary 数据集训练，带标点与大写。OpenMDW-1.1。"
tags: ["nvidia", "nemotron-labs", "asr", "streaming", "multilingual"]
---

# Nemotron Labs Unified-ASR

## Overview

Nemotron-Labs-Unified-ASR-0.6b 是 NVIDIA Nemotron Labs 的统一离线/流式多语言 ASR 模型：**25 种欧洲语言**，单一模型同时支持离线识别与流式识别，最低算法延迟 **160ms**；通过语言 ID 提示条件选择目标语言。Dory 循环语言模型路线现由独立条目 Dory2.0-4B 覆盖。

## 模型特点

- **25 种欧洲语言**：覆盖欧洲主流语言；中文/日文等未含。
- **离线 + 流式统一**：同一权重支持两种模式，避免多模型维护。
- **语言 ID 提示条件**：以提示方式指定目标语言。
- **输出格式**：带标点与大写。

## 训练要点

- Parakeet-unified-en-0.6b 的多语言版；Granary 数据集训练（与 parakeet-tdt-0.6b-v3 同数据配比）。

## 关键技术

- **统一 ASR**：离线/流式同权重，语言 ID 作提示条件。
- **低延迟流式**：最低算法延迟 160ms。

## 局限性

- 覆盖欧洲语言 25 种，中文/日文等未含。
- OpenMDW-1.1 非 OSI 许可。

## Links

- Unified-ASR：https://huggingface.co/nvidia/nemotron-labs-unified-asr-0.6b
