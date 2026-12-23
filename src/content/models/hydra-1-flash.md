---
name: "Hydra 1 Flash"
category: "language"
tasks: ["agent", "tool-use", "qa", "reasoning", "text-generation", "retrieval"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["en"]
domains: []
role: "agent"
architecture: "moe"
training_stage: ["rlhf"]
access: "open-weights"
status: "stable"
size_class: "100B-1T"
params: "321B total（288 专家，8 active/token）"
context_length: ""
family: "Hydra"
base: "zai-org/GLM-5.3-Flash"
license: "MIT"
author: "Perplexity AI"
updated: "2026-12-23"
published: "2026-12"
paper: "https://arxiv.org/abs/2612.35149"
link: "https://huggingface.co/perplexity-ai/hydra-1-flash"
hf_id: "perplexity-ai/hydra-1-flash"
downloads: 1698
likes: 308
hf_last_modified: "2026-12-22T22:24:18.000Z"
note: "Perplexity 开放权重的多智能体 Deep Research 模型：GLM-5.3-Flash 基座纯 RL 后训练（rank-32 LoRA + CISPO，无智能体间监督），异步多 peer 共享权重、经共享 message board 协调，在 JS sandbox 里跑搜索与代码。WANDR K=1 超 Claude Sonnet 5.5，K=4 达 80.6% 且降延迟；Legal Research Bench v2 开放权重第一。MIT。"
tags: ["perplexity", "deep-research", "agent", "multi-agent", "rl", "cispo", "web-research", "moe", "glm-5.3", "mit"]
---

## Overview

Hydra 1 Flash 是 Perplexity 2026 年 12 月 15 日开放的 **Deep Research 多智能体模型**：321B 总参 MoE（每层 288 专家、每 token 激活 8 个），由 GLM-5.3-Flash 后训练而来。多个 peer 共享同一套策略权重，各自执行网页搜索并在 JavaScript sandbox 中运行代码，通过**共享 message board 异步协调**。权重为合并后的 FP8-GPTQ 格式，需配合官方 Rust harness / CLI（perplexityai/hydra）使用，也支持用 vLLM / SGLang 起 OpenAI 兼容端点后接入 Hydra CLI。MIT 许可。

## 模型特点

- **成绩（WANDR）**：单智能体 K=1 在同等推理强度下比基座 GLM-5.3-Flash 提升 35 分以上，超过 Claude Sonnet 5.5，以更低任务成本匹配 Claude Opus 5.5；团队规模 K=1→K=4（high effort）平均奖励 65.5% → **80.6%**，建模延迟 97 → 69.3 分钟——加 agent 提速且提质；K=8 / K=16 零样本泛化。
- **OOD 泛化（Vals AI 独立评测）**：Legal Research Bench v2 开放权重第一（截至 2026-12-16），55.77% @ $0.09，到达公开成本-准确率 Pareto 前沿（基座 47.60% @ $0.23）；Finance Agent v2.1 63.52% @ $0.06（基座 60.59% @ $0.07）。
- **使用方式**：`cargo install --locked --git https://github.com/perplexityai/hydra.git hydra-harness`，`hydra chat --model perplexity/hydra-1-flash --peers 4 --allow-shell` 起交互式 4-peer 研究会话。

## 训练要点

- **纯 RL 后训练**：rank-32 LoRA，CISPO（top-k score centering），mixed-effort 训练，奖励里加入 critical-path 延迟与工具成本 shaping；**智能体之间的消息没有任何监督信号**。
- **规模**：约 212B 训练 token，12,000 个 sandbox，1,000 张 NVIDIA GB300，约 5 天。
- **异步多智能体**：peer 间不同步等待，共享 message board 通信，因此 K=4 反而比 K=1 更快。

## 关键技术

- **共享权重的多 peer RL**：同一策略副本并发扮演多个研究员角色，去中心化协调。
- **成本-延迟 shaping**：把工具开销与关键路径写进奖励，规模扩大时延迟反降。
- **Rust harness + JS Code Mode**：独立的执行与通信基建，模型本体通过 OpenAI 兼容接口接入。

## 局限

- 专用 Deep Research / web 研究 agent：不作为通用对话或 coding 模型定位。
- FP8-GPTQ 合并权重，321B 体量本地部署门槛高；官方路径依赖自有 harness。
- WANDR 与 Vals AI 均为外部 harness 评测，跨基准分数不可与 BrowseComp / GAIA 等直接换算。
