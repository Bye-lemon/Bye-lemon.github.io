---
name: "Clover-35B-A3B-Preview"
category: "language"
tasks: ["chat", "reasoning", "code"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["en"]
domains: []
role: "application"
architecture: "diffusion"
training_stage: ["pretrained"]
access: "open-weights"
status: "preview"
size_class: "10-100B"
params: "35B 总参，约 3B 激活"
context_length: "128K"
family: "Clover"
base: ""
license: "Apache-2.0"
author: "DiffuSpace"
updated: "2026-12-04"
published: "2026-11"
paper: ""
link: "https://huggingface.co/Diffuspace/Clover-35B-A3B-Preview"
hf_id: "Diffuspace/Clover-35B-A3B-Preview"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "DiffuSpace 首个发布：开源扩散语言模型（dLLM）——35B MoE 主干 + block diffusion 生成 + 128K 上下文，发布时官方基准为开源 dLLM SOTA。Apache-2.0。"
tags: ["diffuspace", "diffusion-llm", "block-diffusion", "moe", "dllm"]
---

# Clover-35B-A3B-Preview

## Overview

Clover-35B-A3B-Preview 是 DiffuSpace 的第一个模型：**开源扩散语言模型**——35B 参数 MoE 主干（每 token 约 3B 激活）+ **block diffusion** 生成 + **128K 上下文**。官方称发布时在报告基准上为开源扩散语言模型 SOTA。

## 模型特点

- **Block diffusion**：块状扩散生成兼顾并行解码与长程一致性，是 dLLM 路线的新一代工程形态。
- MoE 稀疏激活降低扩散采样的算力开销。

## 局限性

- Preview 版：训练与评测细节以发布博客为准，迭代快。
- dLLM 生态（推理框架、KV 假设）与自回归模型不同。

## Links

- Hugging Face：https://huggingface.co/Diffuspace/Clover-35B-A3B-Preview
