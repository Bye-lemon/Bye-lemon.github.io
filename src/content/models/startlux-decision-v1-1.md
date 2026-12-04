---
name: "StartLux-Decision-v1.1 Series"
category: "decision"
tasks: ["classification", "reasoning"]
modalities_in: ["text", "image"]
modalities_out: ["text"]
languages: ["en"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained", "sft", "rlhf"]
access: "open-weights"
status: "stable"
size_class: "<1B~10-100B"
params: "0.8B / 2B / 4B / 9B / 27B"
context_length: ""
family: "StartLux Decision"
base: "Qwen3.5"
license: "Model-Specific"
author: "startlux-models"
updated: "2026-12-04"
published: "2026-11"
paper: ""
link: "https://huggingface.co/collections/startlux-models/startlux-decision-v11-autothink"
hf_id: ""
hf_collection: "startlux-models/startlux-decision-v11-autothink"
collection_models: ["startlux-models/StartLux-Decision-v1.1-4B-AutoThink", "startlux-models/StartLux-Decision-v1.1-9B-AutoThink", "startlux-models/StartLux-Decision-v1.1-27B-AutoThink", "startlux-models/StartLux-Decision-v1.1-0.8B-Instant", "startlux-models/StartLux-Decision-v1.1-2B-Instant", "startlux-models/StartLux-Decision-v1.1-4B-Instant", "startlux-models/StartLux-Decision-v1.1-9B-Instant", "startlux-models/StartLux-Decision-v1.1-27B-Instant"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "Jev 决策模型系列，两档推理风格：AutoThink（先推理再给类型化决策）与 Instant（直接决策）；0.8B~27B 五个规格，GGUF/MLX 量化齐全，多模态输入。CC-BY-NC-4.0 非商用。"
tags: ["startlux", "decision", "jev", "typed-decisions", "classification", "multimodal"]
---

# StartLux-Decision-v1.1 Series

## Overview

StartLux-Decision-v1.1 是 startlux-models 的 **Jev 决策模型**系列：面向「给定状态与候选，输出类型化决策（typed decision）」任务，按推理风格分两档——**AutoThink**（先输出推理过程再给决策）与 **Instant**（直接给决策）。同规格两档同尺寸覆盖，便于在时延与质量间取舍。

## 模型特点

- **规格齐全**：0.8B / 2B / 4B / 9B / 27B 五档；每档有 AutoThink 与 Instant 两版。
- **部署形态全**：每版配 GGUF 与 MLX（4bit/8bit）量化，从边缘到服务器覆盖。
- **多模态**：接受文本与图像输入（官方标签 multimodal）。
- 任务口径：decision-model / typed-decisions / classification。

## 训练要点

- 基于 Qwen3.5 系列微调（官方标签 qwen3_5）；具体数据与 RL 配方未公开（未证实）。

## 关键技术

- **双模式决策**：同权重规格提供「慢思考」与「快决策」两种行为模式，是部署侧实用设计。

## 局限性

- CC-BY-NC-4.0：非商用。
- 英文为主；社区项目，技术报告缺失，基准以卡片自述为准。

## Links

- AutoThink Collection：https://huggingface.co/collections/startlux-models/startlux-decision-v11-autothink
- Instant Collection：https://huggingface.co/collections/startlux-models/startlux-decision-v11-instant
