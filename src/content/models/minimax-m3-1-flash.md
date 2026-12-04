---
name: "MiniMax-M3.1-Flash"
category: "multimodal"
tasks: ["chat", "code", "agent", "tool-use", "moderation"]
modalities_in: ["text", "image", "video"]
modalities_out: ["text"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "moe"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "100B-1T"
params: "≈428B（激活 23B）"
context_length: "1M"
family: "MiniMax M3"
base: "MiniMax-M3"
license: "MiniMax Community License"
author: "MiniMax"
updated: "2026-12-04"
published: "2026-12"
paper: "https://arxiv.org/abs/2606.13392"
link: "https://huggingface.co/MiniMaxAI/MiniMax-M3.1-Flash"
hf_id: "MiniMaxAI/MiniMax-M3.1-Flash"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "M3 升级版：原生多模态 MoE（文本/图像/视频输入），全模型稀疏注意力 + 量化感知训练 + DSpark 投机解码；agentic、编码、computer use 与网安能力代际跃升。MiniMax 社区许可（非 OSI）。"
tags: ["minimax", "moe", "video-understanding", "sparse-attention", "speculative-decoding", "agent"]
---

# MiniMax-M3.1-Flash

## Overview

MiniMax-M3.1-Flash 是 MiniMax-M3 的升级版：面向编码、agentic 工作流、computer use 与网络安全的原生多模态 MoE，支持文本、图像、视频输入，上下文窗口达 1M token。M3.1 通过全模型稀疏注意力、量化感知训练与 DSpark 投机解码同时提升任务性能与推理效率。

## 模型特点

- **≈428B 总参数 / 23B 激活**的原生多模态 MoE；文本、图像、视频输入，文本输出。
- **1M token 上下文**。
- **全模型 MiniMax Sparse Attention（MSA）**：注意力层全程稀疏化（arXiv:2606.13392）。
- **DSpark 投机解码头**随检查点附带。
- 官方亮点（官方口径）：BankerToolBench 76.2、DeepSWE v1.1 73.7%、OSWorld V2 61.7、Agents' Last Exam 29.6、CyberGym 82.2。

## 训练要点

- 基于 M3 迭代：引入量化感知训练（quantization-aware training），权重直接面向低精度部署优化。
- 训练后聚焦 agentic 任务代际提升（computer use、网安、编码），并配套 MiniMax Code / Agent 平台。

## 关键技术

- **MSA 稀疏注意力**：线性扩展的长上下文注意力，覆盖全部层。
- **DSpark 投机解码**：与 Mistral Large 4 同款思想的开箱即用草稿头，降低解码延迟。
- 量化感知训练使 FP8/低精度推理损失最小化。

## 局限性

- 视频理解 + 1M 上下文对推理基础设施要求高。
- MiniMax 社区许可非 OSI 标准许可，商用需遵守其条款。
- 部分基准（如 Agents' Last Exam 29.6）绝对值仍低，复杂多跳 agentic 推理未达闭源前沿。

## Links

- Hugging Face：https://huggingface.co/MiniMaxAI/MiniMax-M3.1-Flash
- 论文：https://arxiv.org/abs/2606.13392
