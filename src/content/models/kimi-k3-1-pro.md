---
name: "Kimi K3.1 Pro"
category: "multimodal"
tasks: ["chat", "reasoning", "code", "agent", "tool-use"]
modalities_in: ["text", "image"]
modalities_out: ["text"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "hybrid"
training_stage: ["pretrained", "sft", "rlhf"]
access: "open-weights"
status: "stable"
size_class: ">1T"
params: "2.8T（激活 104B）"
context_length: "1M"
family: "Kimi K3"
base: "Kimi K3"
license: "Kimi K3.1 Pro License"
author: "Moonshot AI（月之暗面）"
updated: "2026-12-04"
published: "2026-12"
paper: ""
link: "https://huggingface.co/moonshotai/Kimi-K3.1-Pro"
hf_id: "moonshotai/Kimi-K3.1-Pro"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "K3.1 系列首个模型：K3 之后大规模联合 RL 后训练，原生多模态 agentic，1M 上下文；编码、3D 创作、金融研究、事实准确性显著提升。Kimi K3.1 许可（修改版，非 OSI）。"
tags: ["kimi", "moe", "agentic", "multimodal", "long-context", "moonshot"]
---

# Kimi K3.1 Pro

## Overview

Kimi K3.1 Pro 是月之暗面 K3.1 系列首个开放权重模型：由 Kimi K3 经跨数百个下游领域的大规模联合强化学习后训练而成，2.8T MoE / 104B 激活，原生多模态 agentic，1M token 上下文。官方定位迄今最强 3T 级模型，编码、3D 创作、金融研究与事实准确性较 K3 大幅提升。

## 模型特点

- **2.8T MoE / 104B 激活**，93 层：1 层 dense + **69 层 KDA（Kimi Delta Attention）+ 24 层 Gated DSA（稀疏注意力）**混合架构。
- **原生多模态**：图文输入、文本输出（image-text-to-text）。
- **1M 上下文**，面向长程 agentic 负载。
- 推理强度可调（max 档对标各家旗舰 max 模式）。

## 训练要点

- 底座为 Kimi K3（非从头训练），后训练采用**大规模联合 RL**（joint RL），跨数百个下游领域统一优化。
- 官方基准（max 档，官方口径，跨源引用未证实）：Terminal-Bench 4.0 65.7（对 Claude Opus 5.5 66.4、Fable 5.1 57.9、GPT-6 Astra 58.2、DeepSeek-V4.1-Flash-1017 42.3、GLM-5.3 41.8）；Terminal-Bench-Science 0.1 38.1；SWE Marathon v1.1 51.7 为对比组最高。

## 关键技术

- **KDA + Gated DSA 混合**：linear attention（KDA）承担主干，24 层 Gated DSA 提供精确稀疏检索（index 头 dim 128 × 32 头），长上下文效率与精确性兼得。
- Agentic 工作流原生集成工具调用；编码与终端任务为核心优化方向。

## 局限性

- 2.8T 规模本地部署门槛极高，消费级硬件不可行。
- 许可为 Kimi K3.1 Pro 专用修改版许可，非 OSI 标准开源；商用需遵守附加条款。
- 终端类基准与 Claude Opus 5.5 仍互有胜负，非全面领先。

## Links

- Hugging Face：https://huggingface.co/moonshotai/Kimi-K3.1-Pro
- 技术博客：https://www.kimi.ai/blog/kimi-k3-1-pro
- API Quickstart：https://platform.kimi.ai/docs/guide/kimi-k3-1-pro-quickstart
