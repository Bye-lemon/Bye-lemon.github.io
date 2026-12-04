---
name: "saihai Series（采配）"
category: "decision"
tasks: ["classification"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["ja", "en"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: ""
params: "310M / 8B"
context_length: ""
family: "saihai"
base: "llm-jp-4.1-8b-thinking"
license: "Apache-2.0"
author: "hotchpotch（secon.dev）"
updated: "2026-12-04"
published: "2026-10"
paper: ""
link: "https://huggingface.co/collections/hotchpotch/saihai"
hf_id: ""
hf_collection: "hotchpotch/saihai"
collection_models: ["hotchpotch/saihai-v1-8b", "hotchpotch/saihai-v1-310m", "hotchpotch/saihai-v1-dataset", "hotchpotch/saihai-v1-310m-dataset"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "日语 Typed Decision 模型「采配」：状态（文本/JSON）+ 命名问题 → 单次前向给出类型化决策，不生成文本——Noul（是非概率）/ Choice（1~255 候选选择+各候选概率）/ Score（2~10 级量表期望级+分布）。8B 与 310M 两档，配日语决策基准与训练数据集。Apache-2.0。"
tags: ["decision", "typed-decisions", "japanese", "llm-jp", "classification"]
---

# saihai Series（采配）

## Overview

saihai（采配）是日语 **Typed Decision 模型**：给定状态（文本或 JSON）与命名问题，**单次前向传播**直接输出类型化决策，不生成文本。三种问题类型：**Noul**（是/非 → true 概率）、**Choice**（1~255 候选 → 选中项及全部候选概率）、**Score**（2~10 级量表 → 期望级与每级概率）。基于 llm-jp-4.1-8b-thinking 微调，附日语决策模型基准与数据集。

## 模型特点

- 两档：**8B** 与 **310M**（后者适合低成本高并发判定）。
- 同步公开训练数据集（saihai-v1-dataset / v1-310m-dataset）——决策数据配方可复用。
- 发布文（secon.dev）系统介绍了日语 Decision 模型与基准的设计。

## 关键技术

- **无生成决策**：把决策从「采样文本再解析」变为「一次前向的分布输出」，延迟与确定性兼得。

## 局限性

- 日语为主；英文能力来自基座但非验证重点。
- 输出类型限于 Noul/Choice/Score 三种。

## Links

- Collection：https://huggingface.co/collections/hotchpotch/saihai
