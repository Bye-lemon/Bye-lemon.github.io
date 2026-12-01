---
name: "Olmicro Series"
category: "language"
tasks: ["text-generation"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["en"]
domains: []
role: "base"
architecture: "hybrid"
training_stage: ["pretrained", "continual"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "275M~2.7B"
context_length: "65536"
family: "OLMo"
base: "Dolma 3"
license: "Apache-2.0"
author: "Allen Institute for AI (Ai2)"
updated: "2026-12-01"
published: "2026-11"
paper: "https://allenai.org/papers/olmicro"
link: "https://huggingface.co/collections/allenai/olmicro"
hf_id: ""
hf_collection: "allenai/olmicro"
collection_models: ["allenai/olmicro-275m-base", "allenai/olmicro-450m-base", "allenai/olmicro-810m-base", "allenai/olmicro-1.4b-base", "allenai/olmicro-2.7b-base", "allenai/olmicro-evaluations"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "Ai2 完全开放的受控小模型套件：275M–2.7B 五个 base 模型，同一架构/数据/配方，Gated DeltaNet 与全注意力 4:1 混合无位置编码，预训练 2000 tokens/非嵌入参数，全套中间 checkpoint 开放可续训。"
tags: ["allenai", "olmo", "hybrid", "gated-deltanet", "open-science"]
---

## Overview

Olmicro 是 Ai2 发布的完全开放、受控的小语言模型套件（论文 allenai.org/papers/olmicro，2026-11），含 275M / 450M / 810M / 1.4B / 2.7B 五个 base 模型。五者共享同一架构、同一数据配方、同一训练流程，定位为现代、可及的语言建模研究试验台：每个模型预训练 **2,000 tokens/非嵌入参数**（约为 Chinchilla 最优量的 100 倍），再经 100B tokens mid-training 与 100B tokens 长上下文扩展（至 64k）。在同等尺寸开放模型中性能相当，而训练算力低于多数对手。每个模型开放**全部训练阶段的中间 checkpoint**（HF 权重 + OLMo-core 含优化器状态的数据加载器状态）与预训练复现代码。collection 另含 allenai/olmicro-evaluations 评测桶。

## 模型特点

- **统一混合架构**：Gated DeltaNet 与全注意力按 **4:1** 交错，无位置编码，head dim 128，上下文 65,536 tokens；推理依赖 flash-linear-attention 快速内核（缺失则退回慢速 PyTorch 路径）。
- **尺寸与成本**（非嵌入参数量 / 全部训练 token / 训练算力 6ND）：

  | 模型 | 层数(GDN+Att) | 隐藏 | 参数量 | 训练 token | 算力 |
  |---|---|---|---|---|---|
  | 275M | 10 (8+2) | 640 | 275.5M（非嵌入 211.3M） | 623B | 7.9×10²⁰ |
  | 450M | 15 (12+3) | 768 | 454.2M | 954B | 2.2×10²¹ |
  | 810M | 15 (12+3) | 1,024 | 810.4M | 1.62T | 6.9×10²¹ |
  | 1.4B | 20 (16+4) | 1,280 | 1.42B | 2.79T | 2.2×10²² |
  | 2.7B | 30 (24+6) | 1,536 | 2.69B（非嵌入 2.53B） | 5.27T | 8.0×10²² |

- **全程可复现**：2.7B 的 638 个中间 checkpoint 按分支开放（`stage<k>-step<NNNNNNN>`），可用 `revision=` 加载任意一步；训练状态（权重/优化器/数据加载器）存于 buckets，可断点续训。
- **安全基线透明**：随模型卡给出五尺寸在 OLMo 3 安全套件子集上的基线（BBQ / Do-Anything-Now / HarmBench / StrongReject / WildJailbreak / WildGuard / XSTest / WMDP），明确标注为未做安全微调的基线而非安全性证明。

## 训练要点

- **三阶段配方**（全部尺寸共享）：① Dolma 3 预训练（dolma3_mix-6T，2.7B 为 5.07T tokens，序列 8,192）；② Dolma 3 Dolmino mid-training 100B；③ Dolma 3 Longmino 长上下文扩展 100B（序列 65,536）。
- **超 Chinchilla 训练**：2,000 tokens/非嵌入参数，约 100 倍 Chinchilla 最优；配合混合架构在更少算力下达到同级性能。
- **数据以英文为主**（Dolma 3 系）；套件定位是研究试验台而非直接部署产品。

## 关键技术

- **Gated DeltaNet 混合层**：线性注意力与全注意力 4:1 交错的 hybrid 层，免位置编码，是「小而全」可控规模研究的核心变量。
- **完全开放流水线**：模型、数据（Dolma 3 系）、代码（github.com/allenai/olmicro）、全阶段 checkpoint 一体开放，可直接复现或改写任一环节。
- **OLMo-core checkpoint**：含优化器状态的训练桶格式，支持从任意中间步恢复训练。

## 局限

Base 模型：未做指令微调或安全微调，可能产生错误、有偏或有害文本，仅作后续安全/对齐研究的基线。训练数据以英文为主，非英语场景能力弱。需要 flash-linear-attention 才有实用推理速度。
