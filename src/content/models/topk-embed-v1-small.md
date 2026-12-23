---
name: "topk-embed-v1-small"
category: "retrieval"
tasks: ["embedding"]
modalities_in: ["image"]
modalities_out: ["image"]
languages: ["en", "ru", "fr", "nl", "de", "es", "it", "pt", "da", "no", "sv", "zh", "ja", "ko"]
domains: []
role: ""
architecture: "transformer"
training_stage: []
access: "open-weights"
status: ""
size_class: "1-10B"
params: "2.2B"
context_length: ""
family: ""
base: "Qwen/Qwen3.5-2B"
license: "Apache-2.0"
author: "Topk.io"
updated: "2026-09-23"
published: ""
paper: ""
link: "https://huggingface.co/topk-io/topk-embed-v1-small"
hf_id: "topk-io/topk-embed-v1-small"
downloads: 380
likes: 14
hf_last_modified: "2026-10-02T14:16:29.000Z"
note: "TopK 2B 多模态 late-interaction 检索器（Qwen3.5-2B 基座）：文本查文本与图像，MaxSim 打分保留 token/patch 级多向量，需 Ampere+ GPU bf16。Apache-2.0。"
tags: []
---
Multi-Vector Search
