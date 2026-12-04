---
name: "Voice-Isolator"
category: "speech"
tasks: ["asr"]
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
family: "Inworld"
base: ""
license: "Apache-2.0"
author: "Inworld"
updated: "2026-12-04"
published: "2026-10"
paper: ""
link: "https://huggingface.co/inworld/voice-isolator"
hf_id: "inworld/voice-isolator"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "Apache-2.0 开放许可的 48kHz 语音隔离：从嘈杂录音与实时音频中提取干净人声；用于发布前清理录音、清洗语音数据集与身份必须保真的语音管线。"
tags: ["voice-isolation", "speech-enhancement", "denoise", "inworld"]
---

# Voice-Isolator

## Overview

Voice-Isolator 是 Inworld 的**语音隔离模型**：开放许可（Apache-2.0）的 48 kHz 人声提取，从嘈杂录音或实时音频中分离干净语音，同时保留说话人身份特征。

## 模型特点

- **开放许可**：同类语音增强模型多为闭源/商用，Apache-2.0 是显著差异点。
- 用途：发布前清理录音、清洗训练数据集、身份保真要求的语音管线。

## Links

- Hugging Face：https://huggingface.co/inworld/voice-isolator
