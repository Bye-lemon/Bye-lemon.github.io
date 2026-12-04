---
name: "Fujitsu Kozuchi PHOTON 35B A3B"
category: "language"
tasks: ["chat", "reasoning", "code"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["ja", "en"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained"]
access: "api-only"
status: "preview"
size_class: "10-100B"
params: "35B（A3B 命名暗示约 3B 激活，架构细节未公开，未证实）"
context_length: ""
family: "Fujitsu Kozuchi PHOTON"
base: ""
license: "Model-Specific"
author: "Fujitsu（富士通）"
updated: "2026-12-04"
published: "2026-12"
paper: ""
link: "https://global.fujitsu/en-global/pr/news/2026/12/04-02"
hf_id: ""
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "富士通 2026-12-04 官宣的国产自研 LLM：基于自研 PHOTON 架构（Parallel Hierarchical Operation for Top-down Networks——层级化解释文本，可将任意 transformer 开源模型转换提速）从头训练。26 项基准几何均值 56.5% vs Gemma 4 26B A4B 37.6%，21/26 胜，推理吞吐最高 8.3×。无公开权重（企业 PoC 阶段，access 记 api-only）；许可未公开。发布推文称约 2 个月完成、数据配比优化 + AI Agent 使训练速度 3×（新闻稿未载，未证实）。"
tags: ["fujitsu", "japanese", "photon", "sovereign-ai", "efficient-architecture"]
---

# Fujitsu Kozuchi PHOTON 35B A3B

## Overview

Fujitsu Kozuchi PHOTON 35B A3B 是富士通 2026-12-04 发布的**日本国产自研大语言模型**：基于自研 **PHOTON 架构**（Parallel Hierarchical Operation for Top-down Networks）从零训练，主打推理效率与 AI 主权（sovereign AI）。**未开放权重**，2026-12-04 起面向金融、制造、政府、社会基础设施等可靠性敏感行业启动客户 PoC。

## 模型特点

- **PHOTON 架构**：把文本按「有意义的单元」层级化解释，降低推理算力与显存占用；同时是一套**模型转换技术**——可将任意 transformer 开源模型转换到 PHOTON 结构并保持精度。
  - 转换实测（约 100 万 token 长文、PRIMERGY GX2580 M8s / 4×B300、agent 负载假设 15:1 输入输出比 + 90% KV 命中，富士通自测）：Poolside **Laguna S 2.1**（118B/8B 激活）吞吐 **11.4×**；Thinking Machines **Inkling 2 Small**（594B/17B 激活）**9.3×**。
  - 系统开发场景：10 台 GPU 服务器的工作负载可压到 1 台。
- **35B A3B**：26 项代表基准几何均值 **56.5%**，对比广泛用作本地模型的 Gemma 4 26B A4B（25.2B/3.8B 激活）的 37.6%——**26 项中 21 项更优，推理吞吐最高 8.3×**。基准覆盖 MMLU(-Pro)、GPQA Diamond、GSM 系、MATH500、HumanEval+、MultiPL-E、LiveCodeBench、BigCodeBench、JCommonsenseQA、JNLI 等（双方分数均为富士通实测）。
- 同场发布 **Kozuchi Multi LLM Orchestrator**：私有 LLM 与外部 AI 按信息敏感度分级混用；编程任务用例外部 AI token 量 -87%，LiveCodeBench 多模型集成 90.2%→92.2%。
- 路线：将在自研 CPU **FUJITSU-MONAKA**（SVE2）上评估 Takane 与 PHOTON 系的推理适配。

## 关键技术

- **层级化文本解释**：以高层语义单元为单位组织计算，绕开全 token 两两注意力的算力/显存瓶颈——与稀疏化路线（MoE 是稀疏参数、PHOTON 是稀疏计算）思路同源但机制不同。

## 局限性

- **无开放权重、无公开 API**：仅企业 PoC，无法独立验证基准分数；「A3B」激活参数与 MoE 关系未明示（未证实）。
- 精度与吞吐数字均为富士通单方测量，测试条件特殊（90% KV 命中假设偏乐观）。

## Links

- 新闻稿：https://global.fujitsu/en-global/pr/news/2026/12/04-02
