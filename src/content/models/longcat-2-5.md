---
name: "LongCat-2.5"
category: "multimodal"
tasks: ["chat", "reasoning", "code", "agent", "image-generation"]
modalities_in: ["image", "text"]
modalities_out: ["text", "image"]
languages: ["zh", "en"]
domains: []
role: "chat"
architecture: "moe"
training_stage: ["pretrained", "sft", "rlhf"]
access: "open-weights"
status: "stable"
size_class: ">1T"
params: "1.6T 总参，约 48B 激活"
context_length: ""
family: "LongCat"
base: ""
license: "MIT"
author: "美团（meituan-longcat）"
updated: "2026-12-04"
published: "2026-11"
paper: ""
link: "https://huggingface.co/meituan-longcat/LongCat-2.5"
hf_id: "meituan-longcat/LongCat-2.5"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "原生多模态 MoE（1.6T/48B 激活），面向长程 agentic 任务：复杂代码库开发、全项目构建、创意设计、3D；长序列训练 + 大规模 RL + 多教师全词表 KL 蒸馏；国内加速器训练。MIT。"
tags: ["longcat", "meituan", "moe", "agentic", "multimodal", "distillation"]
---

# LongCat-2.5

## Overview

LongCat-2.5 是美团 LongCat 系列的新一代原生多模态 MoE：**1.6T 总参数、约 48B 激活**，在 LongCat-2.0 基础上把视觉理解与 agentic 编码结合，面向长程任务——复杂代码库开发、全项目构建、创意设计与 3D 任务。MIT 许可。

## 模型特点

- **原生视觉建模**：承袭 LongCat-Next（arXiv:2603.27538），原生分辨率视觉特征转为离散 token，与文本在共享语义空间联合对齐。
- **长程 Agentic RL**：真实工程任务 + 可复现 agent 失败样本，配高效 rollout 策略与防 reward hacking 护栏，提升端到端任务可靠执行。
- **多教师学习**：agent、推理、交互三类专门教师以**全词表 KL 蒸馏**引导。
- 长序列训练、大规模 RL 与国产 AI 加速器基础设施优化贯穿训练。

## 训练要点

- 多教师全词表 KL：比逐 token 蒸馏保留更完整的分布信息。
- RL 数据来自真实工程任务与失败案例回放。

## 关键技术

- **视觉离散 token 化**：原生分辨率→离散 token→共享语义空间。
- **全词表 KL 蒸馏**。
- 国产加速器上的长序列训练栈。

## 局限性

- 1.6T 规模部署门槛极高（需多节点 MoE 推理）。
- 官方基准多为自评口径；第三方复现少。

## Links

- Hugging Face：https://huggingface.co/meituan-longcat/LongCat-2.5
- LongCat-Next 论文：https://arxiv.org/abs/2603.27538
