---
name: "DR-Tulu2-4B"
category: "language"
tasks: ["agent", "tool-use", "qa", "reasoning", "text-generation", "retrieval"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["en"]
domains: []
role: "agent"
architecture: "dense"
training_stage: ["rlhf"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "4B"
context_length: "128K"
family: "Tulu"
base: "Qwen/Qwen3.5-4B"
license: "Apache-2.0"
author: "Allen Institute for AI (Ai2)"
updated: "2026-12-02"
published: "2026-11"
paper: "https://allenai.org/papers/dr-tulu2"
link: "https://huggingface.co/allenai/DR-Tulu2-4B"
hf_id: "allenai/DR-Tulu2-4B"
downloads: 0
likes: 10
hf_last_modified: "2026-12-01T09:02:00.000Z"
note: "Ai2 全开放 Deep Research agent：Qwen3.5-4B 直接上 RL（DPPO，无 SFT 无蒸馏），在模拟搜索环境中按 General Web→Science→Finance 顺序训练。10 个 DR 基准平均 49.3，9/10 为开放模型最佳，距 ~100× 体量的 Qwen3.5-397B 仅 0.9 分。Apache-2.0。"
tags: ["allenai", "deep-research", "agent", "rl", "dppo", "search", "tulu"]
---

## Overview

DR-Tulu2-4B 是 Ai2 2026 年 11 月 30 日发布的**全开放 Deep Research agent**：给定问题 + 搜索/网页工具，多轮迭代地发查询、读文档、推理，最终产出短答案或长篇报告。与常见的蒸馏路线不同，它**直接在 Qwen3.5-4B base 上做 RL**（无 SFT、无教师蒸馏），使用 DPPO（GRPO 变体，prompt 级归一化），verifier 为 LLM judge（Qwen3.8-27B）。训练全程在**模拟搜索环境**中进行——本地数据存储 + 检索器替代 live web，规避 API 限流、服务波动与按次费用，且可复现。配套 **DR-Anything** 框架可从任意文档集合自动生成训练环境（任务 prompt、verifier、本地检索），支持下游继续训练。Apache-2.0，代码与 3 个训练数据集全部开放。

## 模型特点

- **成绩**：10 个 Deep Research 基准平均 **49.3**，9/10 个基准上为开放模型最佳；距 ~100× 体量的 Qwen3.5-397B（50.2）仅 0.9 分，对比 GPT-5 52.0、GPT-6.1-sol 67.9。单基准：BrowseComp 44.6、BrowseComp-Plus (BM25) 53.1、GAIA 78.7、FinSearchComp 57.8、HLE 31.7、HSCodeComp 41.8、DeepResearch Bench II 41.3。
- **训练顺序**：General Web（400 steps）→ Science（200）→ Finance（100），每个 update 8 个任务 prompt × 32 rollouts；128K 上下文，单 rollout 最多 150 次工具调用。
- **效率**：本地搜索使 rollout 等待时间中位数从 90.2s（live web）降至 1.34s（General Web）；16 张 B300 rollout + 16 张训练，24 小时完成 320 updates。
- **推理需求**：单会话 BF16 约 24 GB VRAM + 32 GB 内存。
- **安全**：Ai2 safety-eval 8 基准上 6 项与起始模型差距 ≤1 分，最大回落为 XSTest unsafe −6.0。

## 训练要点

- **纯 RL 后训练**：DPPO（GRPO 变体），奖励 = verifier 对最终回答的评分；短答案任务两段式抽取后比对（防 hedged 多答案骗分），Science 用 rubric 加权；无最终答案 −1，工具调用失败每次 −0.05。
- **模拟环境**：DR-Anything 从文档集合 + 种子实体自动生成环境；通用 Web、科学、金融三个领域依次训练，展示可顺序叠加新环境的扩展方式。
- **开销**：约 100k B300 GPU 小时（≈36.7 t CO2e，ERCOT 电网口径）。
- **基线提升**：相对 Qwen3.5-4B 在全部 10 个基准 +5.7 ~ +28.2 分（30.8 → 49.3）。

## 关键技术

- **DPPO**：GRPO 变体，prompt 级损失归一化。
- **DR-Anything**：自动化搜索环境构建框架——任务生成、verifier、本地检索一体。
- **模拟搜索替代 live web**：训练可复现、低成本、免第三方依赖。

## 局限

- 专用 Deep Research agent：不适合开放式 coding 等其它 agent 场景，也不应仅凭参数知识作答。
- 评测含 LLM judge 口径（GPT-4.1 / GPT-4o-mini / GPT-6.1-sol 等），跨基准可比性需注意；多数据源综合成报告的能力存在钓鱼/伪造引用等 misuse 面，部署需加护栏。
- 单次研究会话成本与长 rollout 延迟仍高于直接问答。
