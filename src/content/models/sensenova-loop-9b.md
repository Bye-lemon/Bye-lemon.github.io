---
name: "SenseNova-Loop-9B"
category: "multimodal"
tasks: ["chat", "reasoning"]
modalities_in: ["image", "text"]
modalities_out: ["text"]
languages: ["zh", "en"]
domains: []
role: "chat"
architecture: "hybrid"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "9B"
context_length: ""
family: "SenseNova"
base: ""
license: "Apache-2.0"
author: "商汤（SenseNova / 日日新）"
updated: "2026-12-04"
published: "2026-11"
paper: ""
link: "https://huggingface.co/sensenova/SenseNova-Loop-9B"
hf_id: "sensenova/SenseNova-Loop-9B"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "商汤多模态循环架构模型：looped-transformer（同权重块循环加深）+ MHC；图文输入；AWQ/GGUF 量化已发。Apache-2.0。"
tags: ["sensenova", "looped-transformer", "multimodal", "recurrent"]
---

# SenseNova-Loop-9B

## Overview

SenseNova-Loop-9B 是商汤的多模态模型，采用 **looped-transformer**（循环 Transformer）架构——共享权重块循环应用加深有效深度，官方标签含 MHC；图文输入、文本输出。2026-11-17 发布权重与代码。

## 模型特点

- 循环架构：以 9B 参数获得更深层的有效计算。
- 量化齐全：AWQ、GGUF 变体随发布提供；另有 Preview 版。

## 局限性

- 训练细节披露有限；中英文为主。

## Links

- Hugging Face：https://huggingface.co/sensenova/SenseNova-Loop-9B
