---
name: "Rumble-2-Flash"
category: "speech"
tasks: ["asr"]
modalities_in: ["audio"]
modalities_out: ["text"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "0.5B"
context_length: ""
family: "Rumble (Reson8)"
base: "Qwen3-ASR-0.6B"
license: "Apache-2.0"
author: "Reson8"
updated: "2026-12-04"
published: "2026-11"
paper: ""
link: "https://huggingface.co/Reson8/Rumble-2-Flash"
hf_id: "Reson8/Rumble-2-Flash"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "0.5B 多语 ASR：45 语言（含粤语 yue），原生 Hugging Face Transformers 与 vLLM 支持；基于 Qwen3-ASR-0.6B。Apache-2.0。"
tags: ["asr", "multilingual", "qwen-asr", "vllm", "cantonse"]
---

# Rumble-2-Flash

## Overview

Rumble-2-Flash 是 Reson8 的轻量多语言 ASR：**0.5B 参数、45 语言**（含粤语 yue），原生支持 Hugging Face Transformers 与 vLLM，基于 Qwen3-ASR-0.6B 蒸馏/微调而来，定位快速转写。

## 模型特点

- 45 语言覆盖 + 粤语；解析输出可选纯转写或结构化。
- 0.5B 规模利于高并发部署。

## 局限性

- 小模型在长音频/重口音场景精度受限。

## Links

- Hugging Face：https://huggingface.co/Reson8/Rumble-2-Flash
