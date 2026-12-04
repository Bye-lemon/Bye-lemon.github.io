---
name: "Ergo"
category: "language"
tasks: ["text-generation", "code", "agent"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["en"]
domains: []
role: "chat"
architecture: "moe"
training_stage: ["pretrained", "rlhf"]
access: "open-weights"
status: "stable"
size_class: ">1T"
params: "1.1T total / 55B active"
context_length: "1M (max output 128K)"
family: "Ergo"
base: ""
license: "Amazon Ergo Open-Weights License"
author: "Amazon Frontier Model Research (FMR)"
updated: "2026-12-02"
published: "2026-12"
paper: ""
link: "https://huggingface.co/Amazon-FMR/Ergo"
hf_id: "Amazon-FMR/Ergo"
downloads: 41
likes: 724
hf_last_modified: "2026-12-01T17:33:36.000Z"
note: "Amazon FMR 前沿开放权重模型，专攻软件工程与 agentic 工作流：1.1T MoE（256 路由专家 top-8 + 1 共享）、55B 激活、原生 1M 上下文；Bedrock 上 >400 tok/s（Turbo 预览 2,200）。实际许可为 Amazon Ergo Open-Weights License（免费可商用，含 AUP）。"
tags: ["amazon", "fmr", "moe", "coding", "agentic", "1m-context", "mxfp4"]
---

## Overview

Ergo 是 Amazon Frontier Model Research（FMR）于 2026 年 12 月 1 日发布的前沿开放权重模型，定位**软件工程与 agentic 工作流**：复杂、长周期任务，同时保持速度与成本效率。**1.1T 总参 / 55B 激活**的 MoE Transformer，每层 256 个路由专家（每 token 激活 8 个）+ 1 个共享专家，**原生 1M 上下文**（最大输出 128K），知识截止 2026 年 6 月。提供 MXFP4（626 GB）/ MXFP8（1.17 TB）/ BF16（2.22 TB）三档精度，SGLang 与 vLLM 首日支持。Amazon Bedrock 上 $1/M input、$3/M output，零数据保留（不存 prompt、不用于训练），运行于 AWS Nitro System（零运营方访问）。

## 模型特点

- **SWE 评测**：DeepSWE 74.2、FrontierSWE v2 31.5、Terminal-Bench 4.0 46.2、内部 FMR-Bench AI SWE 65.4（对比对象为 Kimi K3.1 Pro、GLM 5.3、Mistral Large 4 等开放权重模型，内部基准口径需注意）。
- **速度**：Bedrock 上 >400 output tok/s；Turbo 模式 2,200 tok/s（限量预览，定价未公布）。
- **安全评估**：按 Amazon Frontier Model Safety Framework 评估（Offensive Cyber、CBRN、失控、操纵性伤害四类，由专业机构执行）；针对 agent 场景测试「危险动作前停下询问」，并训练抵抗读取内容中注入的恶意指令。安全报告 forthcoming。
- **许可**：Amazon Ergo Open-Weights License——免费，可运行、微调、修改、再分发及商用，需遵守 acceptable use policy。

## 训练要点

- 模型卡仅披露**safety-focused scaling**：预训练数据治理与加工 + safety post-training。后训练具体配方（RL 细节）未公开，标注未证实。
- EU AI Act 合规：公开训练内容摘要；EU 市场提供方为 Amazon Media EU S.à r.l.。

## 关键技术

- **MoE 架构**：1.1T / 55B 激活，256 路由专家 top-8 + 共享专家。
- **1M 原生上下文 + 128K 输出**。
- **Bedrock 托管特性**：零数据保留、Nitro 零运营访问、Guardrails 可选。

## 局限

- **纯文本**：不能读取图像/截图/图示。
- **固定推理强度**：始终 reasoning，简单任务也消耗更多输出 token。
- **首发准确率**弱于最强闭源模型——长程 agent 任务建议让模型自测自验。
- 聚焦 coding/agentic，通用知识与科学推理相对弱；可能产出自信但错误的代码。
