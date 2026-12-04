---
name: "Liquid Codec"
category: "speech"
tasks: ["asr", "tts"]
modalities_in: ["audio"]
modalities_out: ["audio"]
languages: ["en"]
domains: []
role: "application"
architecture: "hybrid"
training_stage: ["pretrained"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: ""
context_length: ""
family: "Liquid (Codec)"
base: ""
license: "LFM Open License v1.0"
author: "LiquidAI"
updated: "2026-12-04"
published: "2026-11"
paper: ""
link: "https://huggingface.co/LiquidAI/Liquid-Codec"
hf_id: "LiquidAI/Liquid-Codec"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "紧凑流式音频编解码器：语音 ↔ 离散 token；LFM3-Audio-2B / LFM3-Omni-2B 的官方音频分词器。GFSQ（分组有限标量量化）码本无序依赖，可并行预测整帧全部码本。许可为 LiquidAI 自定义。"
tags: ["liquidai", "codec", "audio-tokenizer", "gfsq", "streaming"]
---

# Liquid Codec

## Overview

LiquidCodec 是 LiquidAI 的**紧凑流式音频编解码器**：语音压缩为离散 token 并可还原，是 **LFM3-Audio-2B 与 LFM3-Omni-2B 的官方音频分词器**。

## 模型特点

- **GFSQ（分组有限标量量化）**：码本间无顺序依赖，语音模型可**并行预测一帧的全部码本**——显著提升自回归音频生成速度。

## 局限性

- 许可为 LiquidAI 自定义条款。
- 主要面向 Liquid 自家语音模型生态。

## Links

- Hugging Face：https://huggingface.co/LiquidAI/Liquid-Codec
