---
name: "Nex-N2.6"
category: "multimodal"
tasks: ["chat", "reasoning", "code", "agent", "tool-use"]
modalities_in: ["text", "image"]
modalities_out: ["text"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "moe"
training_stage: ["pretrained", "sft", "rlhf"]
access: "open-weights"
status: "stable"
size_class: "100B-1T"
params: "≈321B（FP8）"
context_length: ""
family: "Nex-N"
base: "GLM-5.3-Flash"
license: "Apache-2.0"
author: "Nex-AGI"
updated: "2026-12-04"
published: "2026-12"
paper: ""
link: "https://huggingface.co/nex-agi/Nex-N2.6"
hf_id: "nex-agi/Nex-N2.6"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "基于 GLM-5.3-Flash 的多模态 agentic 模型：面向 computer use、编码与工具型长程任务；重点修复重复推理（16%→1.6%）与工具列表遵循（100%），OSWorld 83.0。Apache-2.0。"
tags: ["nex-agi", "agentic", "computer-use", "tool-use", "glm-base"]
---

# Nex-N2.6

## Overview

Nex-N2.6 是 Nex-AGI 基于 GLM-5.3-Flash 构建的多模态 agentic 模型（本仓库为 FP8 量化权重，约 321B 参数），面向 computer use、编码与涉及工具的长程任务。作为 Nex-N2.5-Pro 的后续版本，本代聚焦两个真实使用痛点：重复推理与工具列表遵循。

## 模型特点

- **重复推理大幅下降**：内部 checkpoint-replay 评估中，推理重复率从 N2.5-Pro 的 16.0% 降至 1.6%（相对降 90%）。
- **工具列表遵循 100%**：发起工具调用的回复中 100% 只使用请求中声明的工具。
- **Computer use 增强**：OSWorld 83.0（N2.5-Pro 82.2，基座 GLM-5.3-Flash 78.0）。

## 训练要点

- 基于 GLM-5.3-Flash 后训练（非从头训练），迭代方向由真实任务中团队与合作伙伴遇到的问题驱动。
- 官方基准（Nex-AGI 口径）：Terminal-Bench 2.1 84.1（基座 84.3，基本持平）、AutomationBench 45.7；内部可靠性评估：总体非重复率 97.8%、有效工具选择率 100%。

## 关键技术

- **Checkpoint-replay 修复评估**：固定前序对话与工具输出，只测模型下一步回复，专门度量已知问题的修复效果——小版本迭代的工程化评估方法。
- 推理栈兼容 GLM-5.3-Flash（SGLang 部署，FP8 配置）。

## 局限性

- 大参数 MoE（FP8 约 321B），本地部署门槛高，官方主推 OpenRouter API。
- Terminal-Bench / AutomationBench 较基座无显著提升，增益集中在可靠性维度。
- 评测多为内部口径，外部可比性有限。

## Links

- Hugging Face：https://huggingface.co/nex-agi/Nex-N2.6
