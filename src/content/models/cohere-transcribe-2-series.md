---
name: "Cohere Transcribe 2.0 Series"
category: "speech"
tasks: ["asr"]
modalities_in: ["audio"]
modalities_out: ["text"]
languages: ["ar", "de", "el", "en", "es", "fr", "it", "ja", "ko", "nl", "pl", "pt", "vi", "zh"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "0.45B~2.1B"
context_length: ""
family: "Cohere Transcribe"
base: ""
license: "Apache-2.0"
author: "Cohere Labs"
updated: "2026-12-08"
published: "2026-12-03"
paper: ""
link: "https://huggingface.co/collections/CohereLabs/cohere-transcribe-20"
hf_id: ""
hf_collection: "CohereLabs/cohere-transcribe-20-6b16b2caa6e51ed5b803b472"
collection_models: ["CohereLabs/cohere-transcribe-2.0", "CohereLabs/cohere-transcribe-2.0-nano", "CohereLabs/cohere-transcribe-2.0-vllm", "CohereLabs/cohere-transcribe-2.0-nano-vllm"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "Cohere Transcribe 2.0 开源 ASR 家族：2B 主力 + 450M Nano，14 语言、词级时间戳（10ms）、语言自动检测、逐字/整洁双转写模式、可作强制对齐器；另有 vLLM 服务化变体两个。co-here-transcribe-03-2026 的后继。Apache-2.0。"
tags: ["cohere", "asr", "speech-recognition", "word-timestamps", "forced-alignment", "multilingual"]
---

# Cohere Transcribe 2.0 Series

## Overview

Cohere Transcribe 2.0 是 Cohere Labs 的开源语音识别家族，覆盖 14 种语言（欧/亚/中东），主打**词级时间戳 + 语言自动检测 + 双转写模式**（逐字 verbatim / 整洁 clean），同时可作强制对齐器（forced aligner）。是 `cohere-transcribe-03-2026` 的后继。

系列成员：

- **cohere-transcribe-2.0**：2.1B 主力模型，Conformer 编码器-解码器架构。
- **cohere-transcribe-2.0-nano**：450M 小杯，同等功能；平均成绩超过上一代 cohere-transcribe-03-2026，参数量仅其 1/4。
- **cohere-transcribe-2.0-vllm / -nano-vllm**：同权重的 vLLM 服务化变体，用于在线推理与高吞吐批量离线推理。

## 模型特点

- 输入 log-Mel 频谱（16kHz 单声道），输出转写文本 + 可选词级时间戳（10ms 分辨率），与转写共用同一次编码器前向。
- 语言自动检测，也可强制指定（14 语言码）；超过 35s 的音频在静音点自动切分，经 `audio_chunk_index` 重组。
- 逐字模式保留填充词与重复，整洁模式输出干净文本；同权重即插即用。
- transformers 原生支持（Python 3.11+），greedy 解码，可传 `num_beams`。
- 评测列入 hf-asr-leaderboard。

## 训练要点

- 从零训练（from scratch），主目标为输出 token 的监督交叉熵。
- 两个时间戳头分别以 Bayes-risk CTC 与二元交叉熵训练。

## 关键技术

- **FastConformer 编码器**：旋转位置编码、QK 归一化、SwiGLU、RMSNorm。
- **轻量 Transformer 解码器**：grouped-query attention 生成 token。
- **双时间戳头**：挂在编码器上，从同一次前向给出词级对齐（10ms 精度）。

## Links

- Collection：https://huggingface.co/collections/CohereLabs/cohere-transcribe-20
- Demo：https://huggingface.co/spaces/CohereLabs/cohere-transcribe-2.0
