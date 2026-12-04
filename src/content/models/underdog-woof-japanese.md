---
name: "Underdog-Woof-Japanese"
category: "speech"
tasks: ["tts"]
modalities_in: ["text"]
modalities_out: ["audio"]
languages: ["ja"]
domains: []
role: "application"
architecture: "unknown"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: ""
context_length: ""
family: "Underdog Woof"
base: ""
license: "Underdog Non-Commercial License 1.0"
author: "ConwayResearch"
updated: "2026-12-04"
published: "2026-10"
paper: ""
link: "https://huggingface.co/ConwayResearch/Underdog-Woof-Japanese"
hf_id: "ConwayResearch/Underdog-Woof-Japanese"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "小型日语 TTS：单 CPU 线程上比实时快 14.5 倍（Apple M5 Max），无需 GPU/服务器/API key；正确处理汉字、日期、时间、价格、助数词、电话号码等日语读法。许可非标准。"
tags: ["tts", "japanese", "cpu-inference", "edge"]
---

# Underdog-Woof-Japanese

## Overview

Underdog Woof Japanese 是 ConwayResearch 的小型日语 TTS：**单 CPU 线程比实时快 14.5 倍**（Apple M5 Max 实测），无需 GPU、服务器或 API key。正确处理日语读法难点：汉字、日期、时间、价格、助数词、电话号码等。

## 模型特点

- 极致 CPU 推理优化，边缘/嵌入式可用。
- 日语文本规范化（数字/日期/计数）内置。

## 局限性

- 许可见卡（非标准）。
- 仅日语；表现力细节未公开。

## Links

- Hugging Face：https://huggingface.co/ConwayResearch/Underdog-Woof-Japanese
