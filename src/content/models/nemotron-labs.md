---
name: "Nemotron Labs（Dory / Unified-ASR）"
category: "language"
tasks: ["chat", "reasoning", "asr"]
modalities_in: ["text", "audio"]
modalities_out: ["text"]
languages: ["en"]
domains: []
role: "application"
architecture: "hybrid"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "0.6B~4B"
context_length: "256K"
family: "Nemotron Labs"
base: ""
license: "Model-Specific"
author: "NVIDIA（Nemotron Labs）"
updated: "2026-12-04"
published: "2026-10"
paper: ""
link: "https://huggingface.co/nvidia"
hf_id: ""
hf_collection: ""
collection_models: ["nvidia/NVIDIA-Nemotron-Labs-Dory1.0-4B-BF16", "nvidia/nemotron-labs-unified-asr-0.6b"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "NVIDIA 研究线：Dory1.0-4B——循环（latent-recurrent）归一化 GPT，共享循环块反复应用 + 输入每轮重注入，256K 上下文，小算力换高智能；Unified-ASR-0.6b——Parakeet 多语言版，25 欧洲语言离线+流式统一（160ms 延迟，语言 ID 提示条件）。OpenMDW-1.1。"
tags: ["nvidia", "nemotron-labs", "looped-transformer", "recurrent", "asr", "streaming"]
---

# Nemotron Labs（Dory / Unified-ASR）

## Overview

Nemotron Labs 是 NVIDIA 的前沿研究模型线，与 Nemotron 3.5 产品线平行。当前两个代表：**Dory1.0-4B**（循环 LLM）与 **Nemotron-Labs-Unified-ASR-0.6b**（统一离线/流式多语言 ASR）。

## 模型特点

- **Dory1.0-4B**（2026-10-16）：循环（looped / latent-recurrent）归一化 GPT——层栈分输入块（I）、共享循环块（R）、输出块（O），R 块在 I/O 之间反复应用且**输入每轮重新注入**；层间交替滑窗注意力（SWA）与全局注意力；4B 参数、256K 上下文；以小算力换更高单 token 智能。
- **Unified-ASR-0.6b**：Parakeet-unified-en-0.6b 的多语言版，**25 种欧洲语言**；离线 + 流式推理统一于单一模型（最低算法延迟 160ms）；**语言 ID 提示条件**选目标语言；Granary 数据集训练（与 parakeet-tdt-0.6b-v3 同数据配比）；带标点与大写。

## 训练要点

- Dory 验证 looped 架构路线：共享权重循环加深有效深度而不增参数，测试时算力可调。
- Unified-ASR 离线模式超 parakeet-tdt-0.6b-v3，流式多数场景超 nemotron-3.5-asr-streaming-0.6b（官方对比）。

## 关键技术

- **Looped latent-recurrence**：循环块 + 每轮输入重注入，兼顾深度与状态刷新。
- **统一 ASR**：离线/流式同权重，语言 ID 作提示条件，避免多模型维护。

## 局限性

- Dory 仅英文；循环架构的推理框架支持面窄于标准 Transformer。
- Unified-ASR 覆盖欧洲语言 25 种，中文/日文等未含。
- OpenMDW-1.1 非 OSI 许可。

## Links

- Dory：https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory1.0-4B-BF16
- Unified-ASR：https://huggingface.co/nvidia/nemotron-labs-unified-asr-0.6b
