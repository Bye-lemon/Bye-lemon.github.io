---
name: "ZAC-1"
category: "speech"
tasks: ["tts"]
modalities_in: ["audio"]
modalities_out: ["audio"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: ""
context_length: ""
family: "Zonos"
base: ""
license: "Apache-2.0"
author: "Zyphra"
updated: "2026-12-04"
published: "2026-11"
paper: ""
link: "https://huggingface.co/Zyphra/ZAC-1"
hf_id: "Zyphra/ZAC-1"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "ZONOS3-Mini 的 44.1kHz 语音编解码器：15Hz 帧 × 10 个码本 × 4096 条目；码本 0 为语义码本（由冻结 Wav2Vec2-BERT 2.0 教师蒸馏），码本 1-9 为声学码本。Apache-2.0。"
tags: ["zyphra", "codec", "speech-tokenizer", "zonos"]
---

# ZAC-1

## Overview

ZAC-1 是 **ZONOS3-Mini 的 44.1 kHz 语音编解码器**：15Hz 帧率、每帧 **10 个码本 × 4096 条目**。**码本 0 为语义码本**（由冻结的 Wav2Vec2-BERT 2.0 教师蒸馏），码本 1–9 负责声学细节——语义/声学解耦的 RVQ 变体设计。

## 模型特点

- 语义-声学分层：码本 0 承载内容，其余承载音色/音质，利于 TTS 条件控制。

## 局限性

- 作为 Zonos 生态组件发布，独立文档少。

## Links

- Hugging Face：https://huggingface.co/Zyphra/ZAC-1
