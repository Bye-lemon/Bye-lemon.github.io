---
name: "Blink Multilingual 64M"
category: "retrieval"
tasks: ["embedding", "similarity"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "unknown"
training_stage: ["pretrained"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "64.0M"
context_length: ""
family: "Blink (Minish)"
base: ""
license: "MIT"
author: "Minish（minishlab）"
updated: "2026-12-04"
published: "2026-11"
paper: ""
link: "https://huggingface.co/minishlab/blink-multilingual-64M"
hf_id: "minishlab/blink-multilingual-64M"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "极速多语言静态嵌入：单一 250,000×256 token 嵌入表（64.0M 参数，fp32 256MB）+ mean pooling，支持 100+ 语言；MMTEB 静态模型对比中 256 维最高均值，超更大模型。无激活参数，速度比 transformer 快多个数量级。MIT。"
tags: ["minish", "static-embedding", "multilingual", "fast-embed", "retrieval"]
---

# Blink Multilingual 64M

## Overview

Blink Multilingual 64M 是 Minish 的**静态嵌入模型**：一个 250,000 × 256 的 token 嵌入表（**64.0M 参数**，fp32 仅 256MB）+ mean pooling，支持 **100+ 语言**。在 MMTEB 上取得其对比静态模型中 256 维的**最高均值**，超过远大于它的模型。

## 模型特点

- **零激活参数**：所有参数都是嵌入参数，无 transformer 计算——速度比 transformer 快多个数量级，CPU 极友好。
- 成本远低于预期：静态范式的多语言能力被低估。

## 局限性

- 静态范式天花板：复杂语义排序弱于大模型嵌入。
- 只出向量，无生成能力。

## Links

- Hugging Face：https://huggingface.co/minishlab/blink-multilingual-64M
