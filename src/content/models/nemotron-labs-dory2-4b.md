---
name: "NVIDIA-Nemotron-Labs-Dory2.0-4B"
category: "language"
tasks: ["reasoning", "code", "chat"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["en"]
domains: []
role: "chat"
architecture: "hybrid"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "4B"
context_length: "256K"
family: "Nemotron-Labs"
base: ""
license: "OpenMDW-1.1"
author: "NVIDIA"
updated: "2026-12-24"
published: "2026-12"
paper: "https://arxiv.org/abs/2610.12582"
link: "https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16"
hf_id: "nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16"
downloads: ""
likes: ""
hf_last_modified: ""
note: "4B looped LM：hybrid Gated DeltaProduct + attention，Elastic Latent Recurrence 弹性推理算力（1–4 loops 单 checkpoint），K=4 时 AIME25 74.8→94.6、SWE-bench Verified 47.1→65.5。BF16/NVFP4/GGUF 多格式，支持 last-loop KV cache 与自投机解码。OpenMDW-1.1。"
tags: ["nvidia", "nemotron-labs", "looped-lm", "elastic-inference", "gdp", "openmdw"]
---

# NVIDIA-Nemotron-Labs-Dory2.0-4B

## Overview

Dory2.0-4B 是 NVIDIA Nemotron Labs 的 4B **循环语言模型**：hybrid Gated DeltaProduct（GDP）+ attention 架构，训练时用 Elastic Latent Recurrence——共享层块被重复应用 k 次（1–4 可调），**单 checkpoint 按请求弹性分配推理算力**，无需重训或换模型。2026-12-22 发布，商用可用（OpenMDW-1.1）。

## 模型特点

- **弹性推理算力**：k 从 1 到 4，AIME25 从 74.8 → 94.6，SWE-bench Verified 从 47.1 → 65.5。额外循环把算力投入 latent 空间思考而非更长输出——生成 token 数反而减少。
- **小体量高推理**：k=4 时在 τ³-Banking、AIME25、AIME26、IMO-AnswerBench、AA-LCR 上取得对比模型最高分，对手包括参数量大得多的 Qwen3.5/3.6、Gemma4 系列。
- **内存友好**：last-loop KV caching 让每个循环注意力层只保留一份 cache，显存占用与 1-loop 持平。
- **自投机解码**：同一 checkpoint 低循环数起草、高循环数验证，无需独立 drafter。
- **多格式**：BF16 / NVFP4 / GGUF。

## 训练要点

- 数据：nvidia/nemotron-pre-training-datasets + nemotron-post-training-v3。
- 结构：14 层 input block → 24 层共享 recurrent block（运行 k 次，每次加回 input block 输出 h_in 并接收 loop conditioning）→ 14 层 output block → LM head。论文 arXiv:2610.12582。

## 关键技术

- **Elastic Latent Recurrence**：循环次数作为推理期旋钮，是 looped/recurrent LM 路线里少见的生产级落地（与 GLM-5.4 的 Loop Transformer 同期呼应）。
- **GDP + attention 混合**：线性递推（gated delta product）处理长程依赖，attention 保证精确检索，256K 上下文。

## 局限性

- 仅英文。
- 多循环推理吞吐成本上升（每 token 算力 ×k），延迟敏感场景需权衡。
- 4B 基座在知识密集型任务上受容量限制。

## Links

- Hugging Face：https://huggingface.co/nvidia/NVIDIA-Nemotron-Labs-Dory2.0-4B-BF16
- 论文：https://arxiv.org/abs/2610.12582
- Blog：https://research.nvidia.com/labs/nemotron/dory2.0/
