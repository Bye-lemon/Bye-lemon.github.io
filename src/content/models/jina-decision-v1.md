---
name: "jina-decision-v1"
category: "decision"
tasks: ["classification"]
modalities_in: ["text"]
modalities_out: ["score"]
languages: ["en"]
domains: ["security"]
role: "application"
architecture: "moe"
training_stage: ["sft"]
access: "open-weights"
status: "stable"
size_class: "10-100B"
params: "25.2B total / 3.8B active"
context_length: "256K"
family: "Jina Decision (jinaai)"
base: "google/gemma-4-26B-A4B-it"
license: "CC-BY-NC-4.0"
author: "Jina AI"
updated: "2026-12-17"
published: "2026-12"
paper: "https://arxiv.org/abs/2612.23866"
link: "https://huggingface.co/jinaai/jina-decision-v1"
hf_id: "jinaai/jina-decision-v1"
downloads: 57
likes: 21
hf_last_modified: "2026-12-17T01:41:27.000Z"
note: "Jina 通用决策模型：state + 封闭问题（choice/noul/score）→ 选项概率，不开放生成。Gemma 4 26B-A4B 微调，Decision Index 0.3 = 69.81（43 benchmarks / 140,620 requests），Security Index 82.3（AIDR core 94.2）。"
tags: ["jina", "decision", "classification", "moe", "gemma4", "security", "routing"]
---

## Overview

jina-decision-v1 是 Jina AI 2026-12 发布的**通用决策模型**：输入一个 *state* 和若干**封闭问题**，输出各允许答案上的概率分布——选项、是/否、或评分——仅此而已，不做开放生成。模型微调自 [Gemma 4 26B-A4B](https://huggingface.co/google/gemma-4-26B-A4B-it)（25.2B/3.8B active MoE），保持 256K 上下文。同一调用覆盖路由、分级、检索判断、工具选择、知识核查与分类；附加安全数据后在 Security Index 上达到 SOTA。核心指标：**Decision Index 0.3 = 69.81**（公开套件 `release-v3`，43 benchmarks、140,620 requests）；**Security Index 82.3**（按任务 overall，14 任务）。

## 模型特点

- **三类封闭问题**：`choice`（1–255 个命名选项）、`noul`（是/否，返回 P(true)）、`score`（2–10 级量表，返回期望等级索引 + 各级概率）；每题独立准备与打分，增删题目互不影响。
- **Marker-head 评分**：读取决策 prompt 末 token 的 marker 头（`<|choice_0|>`…`<|choice_254|>`、`<|level_0|>`…`<|level_9|>`、`<|yes|>`/`<|no|>`），仅在问题呈现的 marker 集合上归一化；用户文本中的 marker 拼写先转义，无法伪造选项。
- **大容量低服务成本**：MoE 每 token 仅 3.8B 激活，checkpoint 存满 25.2B；262K 词表，256K 上下文与底座一致。
- **安全方向领域强度**：Security Index overall 82.3（AIDR core 94.2、agentic guardrails 94.6、policy refusal 74.3、security reasoning & triage 68.3），覆盖直接/间接 prompt injection、工具调用护栏、命令执行安全、秘密外泄抵抗、恶意 agent/工具/MCP 检测、CWE 分类、钓鱼与恶意软件检测、日志分诊等；配套开源 [security-questions](https://github.com/jina-ai/security-questions) 库（33 题 8 包，含 MITRE ATLAS / OWASP 映射，周更）。
- **非生成式**：普通 causal `generate` 调用不能复现被评估的模型，须用自定义 `AutoModelForDecision`（Transformers ≥5.23）或 vLLM ≥0.29 注册架构。

## 训练要点

- 微调自 google/gemma-4-26B-A4B-it（8/128 experts + 1 shared，30 层），叠加通用决策数据与额外安全数据。
- 技术报告标题点明机制：《Efficient Decisions from a Token the Language Model Never Generates》——决策依赖的 marker token 是正常语言生成中永远不会出现的 token，因此输出空间封闭、概率可归一化。
- 每类问题一个 temperature（存于 `decision_config.json`），打分前对 logits 一次性除；官方建议仅在自有流量上校准后才覆盖默认值。
- 全部指标由 vLLM 后端在完整评估套件上跑出，无子采样。

## 关键技术

- **Marker-head 决策机制**：选项即 token，评分即下一 token 在 marker 子集上的 softmax；排序场景建议用 `noul` 问题的 logit 边际（true − false）而非概率（概率饱和，边际不饱和）。
- **vLLM 集成**：`Gemma4ForDecisionVllm` 把 marker 行追加进 token embedding、将 marker 头写入 `lm_head`，`logprobs_mode="raw_logits"`，单 80GB GPU 可服务（需注意 262K 词表 logits 的显存预留，官方建议 `max_num_seqs=32`、`max_num_batched_tokens=2048`）。
- **API 形态**：托管端点 `api.jina.ai/v1/decisions` 与本地后端请求/响应格式完全一致。

## 局限

- 不适合写作、摘要、翻译、开放问答等答案空间开放的任务。
- 官方明确：不应作为关于个人信用、就业、住房、护理或法律地位决策的唯一系统。
- 输出为概率，需要应用代码自行设定阈值驱动动作；单一 temperature 是跨任务的折中。
