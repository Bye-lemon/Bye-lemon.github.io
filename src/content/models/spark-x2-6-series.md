---
name: "Spark-X2.6 Series"
category: "language"
tasks: ["chat", "reasoning", "code", "agent", "tool-use"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained", "sft", "rlhf"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "1.7B / 4B"
context_length: ""
family: "Spark-X"
base: ""
license: "Apache-2.0"
author: "XHToken"
updated: "2026-12-04"
published: "2026-12"
paper: ""
link: "https://huggingface.co/collections/XHToken/spark-x26"
hf_id: ""
hf_collection: "XHToken/spark-x26"
collection_models: ["XHToken/Spark-X2.6-4B", "XHToken/Spark-X2.6-4B-Base", "XHToken/Spark-X2.6-1.7B", "XHToken/Spark-X2.6-1.7B-Base", "XHToken/Spark-X2.6-4B-FP8", "XHToken/Spark-X2.6-4B-INT8", "XHToken/Spark-X2.6-4B-INT4", "XHToken/Spark-X2.6-4B-GGUF", "XHToken/Spark-X2.6-1.7B-FP8", "XHToken/Spark-X2.6-1.7B-INT8", "XHToken/Spark-X2.6-1.7B-INT4", "XHToken/Spark-X2.6-1.7B-GGUF", "XHToken/Spark-X2.6-4B-DSpark", "XHToken/Spark-X2.6-4B-DSpark-GGUF", "XHToken/Spark-X2.6-1.7B-DSpark-GGUF"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "端侧 agent 前沿：1.7B/4B 与 X2.5 架构完全相同、靠后训练提升；可控思考预算 none/low/high，多项基准比肩 9B 级；DSpark 投机解码变体同步开源。Apache-2.0。"
tags: ["spark", "edge", "on-device", "thinking-budget", "agent", "dspark"]
---

# Spark-X2.6 Series

## Overview

Spark-X2.6 是 XHToken 端侧系列的新一代（距 X2.5 约一个月）：1.7B 与 4B 两个尺寸，**架构与 X2.5 完全一致，增益全部来自改进的后训练**。定位紧凑通用端侧语言模型，编码、agent、长上下文、多语言、推理全面增强，多项基准匹配甚至超过约 9B 参数模型。

## 模型特点

- **尺寸**：1.7B / 4B，各含 Base、Instruct 与量化（FP8/INT8/INT4/GGUF）变体，另有 DSpark 投机解码变体。
- **可控思考预算**：三档 none / low / high，动态平衡推理质量、延迟与成本；4B 从 high 降到 low 均分仅降 1.7 点、输出长度缩 22%，1.7B 降 4.0 点、缩 37.3%。
- **端侧效率**：推理效率与 Qwen3.5-4B、Gemma-E4B 持平或更优。
- 官方提示：短提取任务（ID/标签/短 JSON）务必关思考或开 low，否则推理与答案共享输出额度，可能生成空内容。

## 训练要点

- 后训练全面迭代：复杂工具使用、多步规划、软件工程类 agentic 工作流为重点；同尺寸开源模型 SOTA 档（官方口径）。
- DSpark 投机解码变体随系列发布，降低端侧解码延迟。

## 关键技术

- **Thinking budget** 三档开关：同权重内切换推理深度，端侧场景实用的成本旋钮。
- 架构沿用 X2.5（同构升级），兼容既有端侧推理栈（llama.cpp / LM Studio / GGUF 生态）。

## 局限性

- 仅文本模态，无视觉/音频分支。
- 4B 规模复杂 agentic 仍受容量限制，官方建议短提取任务关闭思考并校验输出。
- 架构零变化，相对 X2.5 的提升幅度依赖任务类型（推理增益 < 编码/agent 增益）。

## Links

- Collection：https://huggingface.co/collections/XHToken/spark-x26
