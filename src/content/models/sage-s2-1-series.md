---
name: "Sage-S2.1 Series（Atria Dawn）"
category: "language"
tasks: ["chat", "reasoning", "code", "agent", "tool-use"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["zh", "en"]
domains: []
role: "agent"
architecture: "moe"
training_stage: ["pretrained", "sft", "rlhf"]
access: "open-weights"
status: "stable"
size_class: "100B-1T"
params: "744B MoE"
context_length: ""
family: "InternLM / Sage"
base: "GLM-5.2（744B MoE）"
license: "MIT"
author: "上海人工智能实验室（Shanghai AI Lab / InternLM）"
updated: "2026-12-04"
published: "2026-11"
paper: ""
link: "https://huggingface.co/internlm/Sage-S2.1"
hf_id: "internlm/Sage-S2.1"
hf_collection: "internlm/sage-s21"
collection_models: ["internlm/Sage-S2.1", "internlm/Sage-S2.1-Flash", "internlm/Sage-S2.1-FP8", "internlm/Sage-S2.1-Flash-FP8"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "上海 AI Lab 新一代 agentic 模型（代号 Atria Dawn）：基于 744B MoE GLM-5.2，面向科研与工程场景——把开放问题推进到可执行、可验证、可复现结果；覆盖发现/实验/写作/交付四维度。标准与 Flash 双档。MIT。"
tags: ["internlm", "sage", "agentic", "science", "glm", "shanghai-ai-lab"]
---

# Sage-S2.1 Series（Atria Dawn）

## Overview

Sage-S2.1（发布名 **Atria Dawn**，上海人工智能实验室）是新一代 agentic 模型：基于 **744B 参数的 MoE GLM-5.2** 基座，面向科研与工程场景——持续环境理解、工具使用、多步任务完成，把开放问题推进到**可执行、可验证、可复现**的结果。支持「问题分析→方案设计→工具调用→代码实现→实验执行→结果分析→失败恢复」全循环。

## 模型特点

- **四维度 agentic 覆盖**：Discovery（证据检索与深研）、实验、写作、交付；主打科学自动化与办公等真实生产力的端到端交付。
- **双档发布**：Sage-S2.1（标准）与 Sage-S2.1-Flash（高速档），各配 FP8 推理变体。
- 推理栈：SGLang ≥0.5.13、vLLM ≥0.23（社区 GLM-5.2 配方兼容）。

## 训练要点

- 在 GLM-5.2（744B MoE）基座上做 agentic 后训练；结合任务目标与环境反馈的强化学习。
- 具体数据与 RL 配方未公开。

## 关键技术

- **可验证性导向**：训练目标显式要求结果可复现（环境反馈闭环）。
- 复用 GLM-5.2 生态的推理与部署配方。

## 局限性

- 744B 规模部署门槛高；无小型号。
- 训练细节披露有限；基准以官方报告为主。

## Links

- Hugging Face：https://huggingface.co/internlm/Sage-S2.1
- Collection：https://huggingface.co/collections/internlm/sage-s21
