---
name: "Index-Translate Series"
category: "language"
tasks: ["translation", "asr"]
modalities_in: ["audio", "text"]
modalities_out: ["text", "audio"]
languages: ["zh", "en", "ja"]
domains: []
role: "application"
architecture: "moe"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: ""
params: "2B / 9B / 35B-A3B"
context_length: ""
family: "Index"
base: ""
license: "Model-Specific"
author: "IndexTeam"
updated: "2026-12-04"
published: "2026-11"
paper: ""
link: "https://huggingface.co/collections/IndexTeam/index-translate"
hf_id: ""
hf_collection: "IndexTeam/index-translate"
collection_models: ["IndexTeam/Index-Translate-2B", "IndexTeam/Index-Translate-9B", "IndexTeam/Index-Translate-35B-A3B-preview", "IndexTeam/Index-Translate-omni-2B", "IndexTeam/Index-Translate-omni-9B", "IndexTeam/Index-Translate-omni-35B", "IndexTeam/Index-Echo-S2ST-9B", "IndexTeam/Index-Echo-S2TT-2B", "IndexTeam/Index-Nailong-2B", "IndexTeam/Index-Homura-2B"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "IndexTeam 翻译家族：Index-Translate（2B/9B/35B-A3B，文本翻译）、Translate-omni（全模态版 2B/9B/35B）、Index-Echo（语音翻译 S2ST/S2TT）、Index-Nailong / Index-Homura（衍生 2B/9B）；GGUF/FP8/FP4 量化齐全。许可见各卡。"
tags: ["indexteam", "translation", "speech-translation", "omni", "multilingual"]
---

# Index-Translate Series

## Overview

Index-Translate 是 IndexTeam 的翻译模型家族，四条产品线：  
- **Index-Translate**：文本翻译（2B / 9B / 35B-A3B preview）。  
- **Index-Translate-omni**：全模态输入版（2B / 9B / 35B）。  
- **Index-Echo**：语音翻译——S2ST（语音到语音）与 S2TT（语音到文本），2B / 9B。  
- **Index-Nailong / Index-Homura**：衍生型号（2B / 9B）。  
所有档位提供 GGUF / FP8 / FP4 量化。

## 模型特点

- 文本-语音-全模态三层次覆盖；规格梯度细（2B→35B）。
- 社区有第三方 GGUF（audio-cpp / cstr）。

## 局限性

- 许可各卡不一，商用需逐卡自查。
- 技术报告与训练数据未公开（未证实）。

## Links

- Collection：https://huggingface.co/collections/IndexTeam/index-translate
