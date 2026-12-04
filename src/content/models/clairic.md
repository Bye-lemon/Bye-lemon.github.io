---
name: "Clairic"
category: "decision"
tasks: ["classification", "document-extraction", "reasoning"]
modalities_in: ["text", "image"]
modalities_out: ["text"]
languages: ["en"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "10-100B"
params: "27B"
context_length: ""
family: "Clairic"
base: ""
license: "Apache-2.0"
author: "Cloudflare"
updated: "2026-12-04"
published: "2026-11"
paper: ""
link: "https://huggingface.co/Cloudflare/clairic"
hf_id: "Cloudflare/clairic"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "Cloudflare 27B 多模态「状态→结构化答案」模型：状态 + 类型化字段 schema → 结构化回答；支持文本/图像输入，覆盖抽取、数值比较等决策面。Apache-2.0。"
tags: ["cloudflare", "decision", "structured-output", "schema", "multimodal"]
---

# Clairic

## Overview

Clairic 是 Cloudflare 的 27B 多模态模型：把「**状态 + 类型化字段 schema**」转成结构化答案。支持文本与图像输入，覆盖信息抽取、数值计算/比较等决策场景——即「按你定义的字段格式直接给判定/取值」，免解析生成文本。

## 模型特点

- **Schema 驱动**：输出结构由调用方给的字段定义决定，适合流水线嵌入。
- 多模态输入（文本 + 图像）。

## 局限性

- 英文为主；细节基准见卡片。
- 27B 规模非轻量。

## Links

- Hugging Face：https://huggingface.co/Cloudflare/clairic
