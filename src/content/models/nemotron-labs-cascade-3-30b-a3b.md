---
name: "Nemotron-Labs-Cascade-3-30B-A3B"
category: "language"
tasks: ["code", "reasoning", "agent", "tool-use"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["en"]
domains: []
role: "agent"
architecture: "hybrid"
training_stage: ["pretrained", "sft", "rlhf", "distillation"]
access: "open-weights"
status: "stable"
size_class: "10-100B"
params: "31.6B total / ~3B active"
context_length: "1,048,576"
family: "Nemotron Cascade"
base: "Nemotron 3 Nano 30B-A3B Base"
license: "OpenMDW-1.1"
author: "NVIDIA"
updated: "2026-12-19"
published: "2026-12"
paper: ""
link: "https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B"
hf_id: "nvidia/Nemotron-Labs-Cascade-3-30B-A3B"
collection_models: []
downloads: 1392
likes: 153
hf_last_modified: "2026-12-19T00:12:06.000Z"
note: "NVIDIA Nemotron Labs 第三代 agentic 编码模型：30B-A3B MoE 混合架构（23 Mamba + 23 MoE + 6 attention），从 Nemotron-3-Nano-30B-A3B-Base 后训练。Cascade RL + 多域 on-policy 蒸馏（MOPD），自建近 100 万环境/任务（SWE、终端、前端、网络安全、3D）。SWE Verified 75.7、Terminal Bench 2.1 85.3、CyberGym 74.5。OpenMDW-1.1。"
tags: ["nvidia", "nemotron", "cascade", "moe", "hybrid-mamba", "agentic-coding", "rl", "on-policy-distillation", "openmdw"]
---

# Nemotron-Labs-Cascade-3-30B-A3B

## Overview

Nemotron-Labs Cascade-3 是 NVIDIA Nemotron Labs 的第三代 agentic 编码模型，承继 Cascade 与 Cascade-2 的工作。30B-A3B MoE 混合架构（23 Mamba + 23 MoE + 6 attention 层），从 Nemotron-3-Nano-30B-A3B-Base 后训练，使用 **Cascade RL** 与**多域 on-policy 蒸馏（MOPD）**。训练环境规模大幅扩展：自建近 **100 万环境/任务**，覆盖软件工程、终端操作、前端编码、网络安全与 3D 创作。OpenMDW-1.1 许可。

## 模型特点

- **混合架构**：52 层 = 23 Mamba + 23 MoE + 6 attention；hidden 2,688；GQA 32/2；词表 131,072；上下文 1,048,576 token。
- **MoE 路由**：128 routed experts，每 token 选 6，另有 1 个 shared expert；总参数 31.6B，激活约 3B。
- **Agentic 编码成绩**：SWE Verified **75.7**、SWE Multilingual 73.1、SWE Pro V1 59.4、SWE Pro V2 **95.3**、DeepSWE v1.1 55.4、Terminal Bench 2.1 **85.3**、Terminal Bench 4.0 19.1、NL2Repo 55.6、CyberGym **74.5**。
- **通用 agent**：BrowseComp 70.5、Tau3 72.9。
- **推理**：AIME26 93.8、LiveCodeBench v6 84.2、GPQA-Diamond 84.8、HLE（no tool）15.4。
- **双模式推理**：thinking 模式（默认，`<think>` 开头）与 instruct 模式（`<think></think>`）；ChatML 边界；`truncate_history_thinking=True` 可裁掉历史推理只留最终回复。

## 训练要点

- **基座**：NVIDIA-Nemotron-3-Nano-30B-A3B-Base-BF16（与 Cascade-2 同基座）。
- **Cascade RL**：大规模环境 RL 训练管线。
- **MOPD（Multi-domain On-policy Distillation）**：多域 on-policy 蒸馏，将教师模型在真实环境中的 on-policy 轨迹蒸馏进学生。
- **环境构建**：近 100 万环境/任务，覆盖 SWE、终端、前端、网络安全、3D 创作五大域。

## 关键技术

- **Mamba + MoE + Attention 混合层**：52 层中仅 6 层全局 attention，23 层 Mamba 提供线性复杂度长程依赖，23 层 MoE 提供稀疏算力扩展——1M 上下文下控制推理成本。
- **Cascade RL + MOPD 组合**：RL 直接在自建环境中优化 agentic 行为；on-policy 蒸馏把多域能力压缩进 3B 激活参数。
- **工具调用**：vLLM 配 qwen3_coder tool parser + auto tool choice；支持 mini-swe-agent、Claude Code、OpenCode、OpenHands 四种 agent 框架。

## 评估（厂商口径）

- Agentic coding：SWE Verified 75.7（Inkling2 Mini loop 79.2 / Muse Glimmer 76.0）；SWE Pro V2 **95.3** 为当前最高；Terminal Bench 2.1 85.3（Qwen4 85.7 持平）；CyberGym 74.5 超 Qwen3.8 的 73.6。
- 通用 / STEM：BrowseComp 70.5 持平 Qwen3.8；AIME26 93.8（Muse Glimmer 94.7 更高）；GPQA-Diamond 84.8。
- HLE（no tool）15.4 低于 Qwen3.8 的 30.0。

## 局限

- OpenMDW-1.1 非 OSI 许可，商用需遵守其条款。
- 仅英文优化；多语言能力未覆盖。
- 推理需 vLLM ≥ 0.25.1 + `trust_remote_code`；混合 Mamba 架构的推理框架支持面窄于标准 Transformer。
- HLE 等部分推理基准落后于同尺寸通用模型。

## Links

- Hugging Face：https://huggingface.co/nvidia/Nemotron-Labs-Cascade-3-30B-A3B
- 博客：https://research.nvidia.com/labs/nemotron/nemotron-cascade-3/
- 前代：https://huggingface.co/collections/nvidia/nemotron-cascade-2
