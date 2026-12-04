---
name: "RubatoCodec"
category: "speech"
tasks: ["tts", "asr"]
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
family: "Rubato (third-intelligence)"
base: ""
license: "Apache-2.0"
author: "third-intelligence"
updated: "2026-12-04"
published: "2026-10"
paper: ""
link: "https://huggingface.co/third-intelligence/RubatoCodec"
hf_id: "third-intelligence/RubatoCodec"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "third-intelligence 的开放语音编解码器（Rubato = 速度弹性/伸缩），经 RubatoCodec 包直接 from_pretrained 加载；与 Haas-ja 同团队。Apache-2.0。"
tags: ["codec", "audio-tokenizer", "third-intelligence"]
---

# RubatoCodec

## Overview

RubatoCodec 是 third-intelligence（Haas-ja 同团队）的开放语音编解码器：经 `RubatoCodec` Python 包一行 `from_pretrained` 加载，把语音与离散 token 互转，供语音生成/理解模型作分词器。

## 模型特点

- 即插即用的包化发布；与团队 ASR/TTS 工作同一生态。

## 局限性

- 技术细节披露有限；主要面向团队内部管线复用。

## Links

- Hugging Face：https://huggingface.co/third-intelligence/RubatoCodec
- GitHub：https://github.com/third-intelligence/RubatoCodec
