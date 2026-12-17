---
name: "edama-petit-0.1-31B-A3B"
category: "language"
tasks: ["chat", "reasoning", "math", "code", "tool-use"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["ja", "en"]
domains: []
role: "chat"
architecture: "hybrid"
training_stage: ["pretrained", "sft", "rlhf"]
access: "open-weights"
status: "preview"
size_class: "10-100B"
params: "31.2B total / 3.2B active"
context_length: "64K"
family: "edama (third-intelligence)"
base: "Nemotron 3 Nano (NemotronH)"
license: "Apache-2.0"
author: "third-intelligence"
updated: "2026-12-17"
published: "2026-12"
paper: ""
link: "https://huggingface.co/third-intelligence/edama-petit-0.1-31b-a3b"
hf_id: "third-intelligence/edama-petit-0.1-31b-a3b"
collection_models: []
downloads: 40
likes: 18
hf_last_modified: "2026-12-16T05:12:58.000Z"
note: "Third Intelligence 从零训练的日英双语推理模型（research preview）：31.2B-A3.2B 混合 Mamba-2 + attention + MoE（NemotronH 架构），SFT + RL 后训练，多项日本知识/数学基准为日本开发模型最优。Apache-2.0。"
tags: ["third-intelligence", "edama", "moe", "mamba", "hybrid-mamba", "reasoning", "japanese"]
---

# edama-petit-0.1-31B-A3B

## Overview

edama-petit-0.1-31b-a3b 是日本 Third Intelligence **从零训练**的日英双语推理语言模型，**research preview**（2026 年 12 月）。**31.2B 总参 / 约 3.2B 激活**的混合 Mamba-2 + attention + MoE，架构基于 NVIDIA Nemotron 3 Nano（`NemotronHForCausalLM`）。后训练为 SFT + RL。模型卡同口径自评 19 个对比模型：多项日本知识与数学基准为**日本开发模型中最优**（JamC-QA v1/v2、JCulture、JFinQA、AIME 系列等），整体 TrueSkill 列第 8。

## 模型特点

- **混合架构**：52 层 = 23 Mamba-2 + 23 MoE + 6 全注意力层；128 个路由专家 + 1 共享专家，每 token 激活 6 个路由专家；hidden size 2,688。BF16 权重约 62 GB，单卡 80 GB 可跑。
- **日英聚焦**：预训练以公开日英文语料为主（按日本法规筛选）；词表基于 CyberAgent CALM3-22B tokenizer，新增 tool calling 等特殊 token，词表 65,280。
- **推理模式**：chat template 默认开 `<think>` block（可 `enable_thinking=False` 关闭）；官方推荐 thinking budget 32,768 tokens——未结束则强制关闭让模型直接作答（答案预算 4,096 tokens）；可用上下文 **64K**（config 标 262,144 但仅验证到 64K）。
- **评测口径**：自家 lighteval + vLLM harness，对比模型均按各自推荐采样设置同口径自跑（分数常低于各官方公布值）；BFCL v4 只跑部分类目（agentic 40% 权重记 0，满分 60 非 100，不可比官方榜）。
- **日语强项**：JamC-QA v1 81.5 / v2 79.7、JCulture 59.5、JFinQA 86.5、JFBench 77.0、AIME 2024/2025/2026 三项均日本开发模型第一；τ²-bench Telecom 98.2。

## 训练要点

- **从零预训练**：非基于现有模型微调；语料为公开日英文数据，按日本法律法规筛选使用。
- **后训练**：监督微调（SFT）+ 强化学习（RL）。
- **推荐推理参数**：temperature 1.0、top_p 0.95、top_k 20、presence_penalty 0。
- **Serving**：vLLM 示例 `--reasoning-parser nemotron_v3 --enable-auto-tool-choice --tool-call-parser qwen3_coder`；默认 system prompt "You are edama, a language model developed by Third Intelligence."

## 关键技术

- **NemotronH 混合架构**：Mamba-2 线性注意力与全注意力分层交错 + 稀疏 MoE，线性层负责长程效率、全注意力层保底质量（源自 NVIDIA Nemotron 3 Nano，arXiv:2512.20848）。
- **Thinking budget 截断策略**：针对长推理不收敛的工程缓解——超限后手动闭合 `</think>` 再续写，迫使模型输出最终答案。
- **同口径自评 harness**：统一 harness / 统一思考预算跑全部对比模型，降低跨模型卡比较的水分；LLM 评审用 GLM-5.3-Flash、JA SimpleQA 用 Gemma 4 26B-A4B。

## 局限

Research preview，已知问题按模型卡：thinking 在长难推理中不稳定（可产生 null token、重复，甚至思考不结束）；function calling 明显弱于同规模模型（BFCL v4 29.9/60，单轮常以纯文本代替工具调用，简单 Python 类目 320/400 项失败）；对话中可能混入其他语言或日语方言；短代码生成与仓库级任务偏弱（SWE-bench Live 7.5%），agentic 安全基准低（CVE-Bench 12.5%、CyberGym 3.3%）；上下文仅验证 64K；日英以外语种未优化；未验证生产环境使用。
