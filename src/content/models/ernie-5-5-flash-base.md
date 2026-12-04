---
name: "ERNIE-5.5-Flash-Base"
category: "language"
tasks: ["chat", "reasoning", "code", "math", "translation"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "moe"
training_stage: ["pretrained"]
access: "open-weights"
status: "stable"
size_class: "100B-1T"
params: "280B（激活 14B）"
context_length: "1M"
family: "ERNIE"
base: ""
license: "Baidu ERNIE 5.5 License v1.0"
author: "百度（Baidu）"
updated: "2026-12-04"
published: "2026-12"
paper: ""
link: "https://huggingface.co/baidu/ERNIE-5.5-Flash-Base"
hf_id: "baidu/ERNIE-5.5-Flash-Base"
collection_models: ["baidu/ERNIE-5.5-Flash-Base", "baidu/ERNIE-5.5-Flash-Base-BF16"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "ERNIE 5.5 Flash 预训练底坐：280B-A14B MoE，33.5T token 从头预训练（Muon），128K 训练 / 1M 推理上下文；Base 检查点开放域适配与指令微调研究。百度专用许可 v1.0（非 OSI）。"
tags: ["baidu", "ernie", "moe", "base-model", "muon", "long-context"]
---

# ERNIE-5.5-Flash-Base

## Overview

ERNIE-5.5-Flash-Base 是百度 ERNIE 5.5 Flash 的**预训练结束检查点**（未做任何中/后训练）：280B 总参数、14B 激活的稀疏 MoE 语言模型，从头在 33.5T token 上预训练，训练上下文 128K，微调与推理支持 1M。官方将其定位为领域适配、指令微调与 RL 研究的公共起点，并强调效率是贯穿架构与训练系统的一等设计目标。取代此前的 ERNIE 5.5 Flash Preview。

## 模型特点

- **280B-A14B 混合注意力 MoE**：43 层 = 1 层 dense FFN + 42 层 Multi-Router Latent MoE；注意力侧 37 层 Heavily Compressed Attention（HCA）+ 6 层 MLA+DSA 稀疏注意力。
- **512 路由专家**（top-10）+ 每层 1 个共享专家。
- **33.5T token** 从头预训练，**Muon 优化器**，训练上下文 128K / 推理 1M。
- 预训练数据强调「事后难补」能力：仓库级代码与长上下文理解。
- FP8 与 BF16 两个权重变体同时发布。

## 训练要点

- 效率贯穿设计：注意力、残差连接、MoE 层、输出头逐一重审，把激活算力、KV cache 与长上下文成本作为整体优化目标；训练系统与架构协同设计，使效率选择本身也能高效训练。
- 官方统一评测管线下与 DeepSeek-V4-Flash-Base（284B-A13B）、Hy3-preview-Base（295B-A21B）、MiMo-V2.5-Base（310B-A15B）同管线对比，知识/推理/数学/代码/多语言/长上下文全面较强（详细数值见官方博客，统一管线官方口径）。

## 关键技术

- **Multi-Router Latent MoE**：多路由器潜在 MoE 层设计。
- **HCA（Heavily Compressed Attention）**：37 层重度压缩注意力承担主干，6 层 MLA+DSA 补长程精确检索。
- **Muon 优化器**在 33.5T token 规模上的生产级验证。

## 局限性

- 仅 Base 检查点：官方 instruct/后训练版本尚未发布，开箱对话能力需自行微调。
- 百度 ERNIE 5.5 专用许可 v1.0，非 OSI 标准开源。
- 1M 上下文为微调/推理上限，预训练只到 128K。

## Links

- Hugging Face：https://huggingface.co/baidu/ERNIE-5.5-Flash-Base
- 技术博客：https://ernie.baidu.com/release/ernie-5-5-flash-base/
