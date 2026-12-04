---
name: "GLiDE v1.2"
category: "decision"
tasks: ["classification", "reasoning"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["en"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained", "sft", "distill"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: ""
context_length: ""
family: "GLiDE (Fastino)"
base: ""
license: "Model-Specific"
author: "Fastino"
updated: "2026-12-04"
published: "2026-11"
paper: "https://arxiv.org/abs/2611.26509"
link: "https://huggingface.co/fastino/GLiDE"
hf_id: "fastino/GLiDE"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "Fastino 的快速校准决策模型：从推理教师蒸馏，主打低延迟类型化决策（systemone）；Fastino 提供托管 API。论文 arXiv:2611.26509。许可非标准。"
tags: ["fastino", "decision", "distillation", "calibrated", "typed-decisions"]
---

# GLiDE v1.2

## Overview

GLiDE 是 Fastino 的**快速、校准的决策模型**：从推理教师蒸馏而来（论文 arXiv:2611.26509《GLiDE: A Fast, Calibrated Decision Model Distilled from Reasoning Teachers》），面向需要低延迟且概率可信的类型化决策场景。Fastino 提供托管 API（`api.fastino.ai/v1/systemone`，模型名 `fastino/GLiDE`）。

## 模型特点

- **校准（calibrated）**是核心卖点：决策概率可直接当置信度用。
- 教师蒸馏保留推理教师的质量，推理成本远低于教师。

## 局限性

- 许可见卡（非标准 SPDX）；参数量未公开（未证实）。
- 英文场景；指标以官方托管服务为准。

## Links

- Hugging Face：https://huggingface.co/fastino/GLiDE
- 论文：https://arxiv.org/abs/2611.26509
