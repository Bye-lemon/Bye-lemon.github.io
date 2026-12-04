---
name: "Hy-SimulMT Series"
category: "language"
tasks: ["translation"]
modalities_in: ["audio", "text"]
modalities_out: ["text"]
languages: ["zh", "en"]
domains: []
role: "application"
architecture: "moe"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "10-100B"
params: "30B 总参，3B 激活"
context_length: ""
family: "Hy"
base: ""
license: "Apache-2.0"
author: "腾讯（Tencent Hy / 混元）"
updated: "2026-12-04"
published: "2026-11"
paper: ""
link: "https://huggingface.co/tencent/Hy-SimulMT-30B-A3B"
hf_id: "tencent/Hy-SimulMT-30B-A3B"
hf_collection: "tencent/hy-simulmt"
collection_models: ["tencent/Hy-SimulMT-30B-A3B", "tencent/Hy-SimulMT-30B-A3B-Interleave"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "腾讯混元同传（simultaneous translation）MoE：30B-A3B，流式语音/文本同传；Interleave 变体为交错式读写策略。Apache-2.0。"
tags: ["tencent", "hy", "simultaneous-translation", "streaming", "moe"]
---

# Hy-SimulMT Series

## Overview

Hy-SimulMT 是腾讯混元的**同传（simultaneous translation）**模型：30B-A3B MoE，面向会议/演讲场景的流式语音同传与文本同传——边接收边翻译，在延迟与质量间做策略权衡。含 **Interleave** 交错策略变体（读写交错调度）。

## 模型特点

- MoE 30B/3B 激活，FP8 / GGUF 量化变体齐全。
- 同传调度策略可变（标准 vs Interleave）。

## 局限性

- 仅中英；同传质量依赖调度超参。

## Links

- Hugging Face：https://huggingface.co/tencent/Hy-SimulMT-30B-A3B
- Collection：https://huggingface.co/collections/tencent/hy-simulmt
