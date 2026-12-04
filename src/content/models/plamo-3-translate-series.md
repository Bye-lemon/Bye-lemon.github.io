---
name: "PLaMo 3 Translate Series"
category: "language"
tasks: ["translation"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["ja", "en"]
domains: []
role: "application"
architecture: "moe"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: ""
params: "0.8B / 2B / 8B / 31B"
context_length: ""
family: "PLaMo"
base: "PLaMo 3"
license: "PLaMo Community License"
author: "Preferred Networks（pfnet）"
updated: "2026-12-04"
published: "2026-11"
paper: ""
link: "https://huggingface.co/collections/pfnet/plamo-3-translate"
hf_id: ""
hf_collection: "pfnet/plamo-3-translate"
collection_models: ["pfnet/plamo-3-translate-0.8b", "pfnet/plamo-3-translate-2b", "pfnet/plamo-3-translate-8b", "pfnet/plamo-3-translate-31b"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "PFN 的日英翻译系列：基于 PLaMo 3 的 0.8B/2B/8B/31B 四档，每档配 FP8/W4A16/W4AFP8/NVFP4/GGUF/MLX-4bit 全套量化。许可见各卡（pfnet 自定义）。"
tags: ["pfnet", "preferred-networks", "translation", "japanese", "plamo"]
---

# PLaMo 3 Translate Series

## Overview

PLaMo 3 Translate 是 Preferred Networks 的日英机器翻译系列：基于 PLaMo 3 的 **0.8B / 2B / 8B / 31B** 四档，每档提供 FP8 / W4A16 / W4AFP8 / NVFP4 / GGUF / MLX-4bit 全套量化变体，覆盖从边缘到服务器的部署需求。

## 模型特点

- 同族四档同配方，便于按成本选规格。
- 量化形态全：几乎每种常见推理栈都有对应变体。

## 局限性

- 以日英互译为主，多语向非重点。
- 许可为 pfnet 自定义条款，商用需自查。

## Links

- Collection：https://huggingface.co/collections/pfnet/plamo-3-translate
