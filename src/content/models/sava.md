---
name: "SAVA"
category: "speech"
tasks: ["vad", "asr"]
modalities_in: ["audio"]
modalities_out: ["text"]
languages: ["en"]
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
link: "https://huggingface.co/inworld/sava"
hf_id: "inworld/sava"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "Semantic Acoustic Voice Activity：流式语音 + 话尾检测合一——共享网络结合声学与句子上下文，区分人声与咳嗽、笑声、音乐、键盘敲击；开放许可。Apache-2.0。"
tags: ["vad", "end-of-turn", "streaming", "inworld", "semantic"]
---

# SAVA

## Overview

SAVA（Semantic Acoustic Voice Activity）是 Inworld 的**语义声学语音活动检测**模型：流式语音检测与话尾（end-of-turn）判定合一。共享网络同时利用**声学**与**句子上下文**，把人声从咳嗽、笑声、音乐、键盘敲击等干扰中区分出来——传统 VAD 只看声学能量，容易把笑声/咳声误判为语音。

## 模型特点

- 流式 + EOT 一体：一个模型同时回答「是不是人说话」与「说完了没」。
- 语义级判别：借助句子级上下文降低噪声误触发。

## Links

- Hugging Face：https://huggingface.co/inworld/sava
