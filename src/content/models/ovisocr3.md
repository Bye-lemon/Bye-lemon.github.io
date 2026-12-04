---
name: "OvisOCR3"
category: "multimodal"
tasks: ["ocr", "visual-question-answering"]
modalities_in: ["image", "text"]
modalities_out: ["text"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained", "sft", "rlhf"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "0.8B"
context_length: ""
family: "OvisOCR"
base: "Qwen3.5-0.8B"
license: "Apache-2.0"
author: "Alibaba（AATH）"
updated: "2026-12-04"
published: "2026-12"
paper: ""
link: "https://huggingface.co/ATH-MaaS/OvisOCR3"
hf_id: "ATH-MaaS/OvisOCR3"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "统一 0.8B OCR/文档理解模型：单一权重覆盖文档解析、通用 OCR、关键信息抽取、文档图表描述、跨页表格重建五域，按任务提示切换；四阶段训练（CPT/中训/on-policy 蒸馏/RL），五域全部同尺寸 SOTA。Apache-2.0。"
tags: ["ocr", "document-understanding", "kie", "table-reconstruction", "small-model"]
---

# OvisOCR3

## Overview

OvisOCR3 是阿里巴巴 AATH 团队的统一 0.8B 多模态 OCR 与文档理解模型：文档解析、通用 OCR、关键信息抽取（KIE）、文档图表描述、跨页表格重建五种能力整合进单一紧凑模型，靠任务特定提示切换，无需为每个任务单独部署。基于 Qwen3.5-0.8B，四阶段训练后五个任务域全部达到同尺寸 SOTA。取代 OvisOCR 2。

## 模型特点

- **五能力单权重**：文档解析（结构化 JSON / 版面 JSON / Markdown+LaTeX+HTML 表格）、通用 OCR（文本/框/LaTeX/图表数据/标签/答案）、KIE（字段或 JSON 模板）、图表描述（含 Mermaid 流程图）、跨页表格重建。
- **按提示切换任务**：输入提示决定能力，无任务头、无多模型部署。
- 0.8B 同尺寸全五域 SOTA（官方口径）。

## 训练要点

- **四阶段**：持续预训练（CPT）→ 中训（mid-training）→ on-policy 蒸馏 → 强化学习；先建文本识别与文档结构理解底座，再用领域监督与可验证奖励精修。

## 关键技术

- **统一 prompt 路由**：任务即提示词，覆盖识别-抽取-理解全链路。
- on-policy 蒸馏 + RL 的紧凑模型后训练流水线。

## 局限性

- 0.8B 规模，复杂版面与多跳文档推理仍受容量限制。
- 官方基准为同尺寸对比，未给出与 7B+ 级模型的差距量化。

## Links

- Hugging Face：https://huggingface.co/ATH-MaaS/OvisOCR3
- 在线 Demo：见模型卡
