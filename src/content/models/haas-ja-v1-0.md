---
name: "Haas-ja-v1.0"
category: "speech"
tasks: ["asr"]
modalities_in: ["audio"]
modalities_out: ["text"]
languages: ["ja"]
domains: []
role: "application"
architecture: "hybrid"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: ""
context_length: ""
family: "Haas (third-intelligence)"
base: "Parakeet-TDT"
license: "Apache-2.0"
author: "third-intelligence"
updated: "2026-12-04"
published: "2026-10"
paper: ""
link: "https://huggingface.co/third-intelligence/Haas-ja-v1.0"
hf_id: "third-intelligence/Haas-ja-v1.0"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "日语 ASR：基于 NVIDIA Parakeet-TDT 架构——FastConformer 编码器 + Token-and-Duration Transducer (TDT) 解码器（含预测网络）。Apache-2.0。"
tags: ["asr", "japanese", "parakeet", "fastconformer", "tdt"]
---

# Haas-ja-v1.0

## Overview

Haas-ja-v1.0 是 third-intelligence 的**日语语音识别模型**：基于 NVIDIA **Parakeet-TDT** 架构——FastConformer 编码器 + Token-and-Duration Transducer（TDT）解码器（含 prediction network），延续 Parakeet 系列高吞吐、低延迟的转写特性，专注日语。

## 模型特点

- TDT：token + 时长联合预测，减少自回归步数，提升长语音转写速度。

## 局限性

- 仅日语；细节基准见卡片。

## Links

- Hugging Face：https://huggingface.co/third-intelligence/Haas-ja-v1.0
