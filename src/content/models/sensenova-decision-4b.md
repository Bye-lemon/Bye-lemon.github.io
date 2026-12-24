---
name: "SenseNova-Decision-4B"
category: "decision"
tasks: ["classification", "detection"]
modalities_in: ["text", "image", "video"]
modalities_out: ["text"]
languages: ["zh", "en"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["sft"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "4B"
context_length: "256K"
family: "SenseNova Decision"
base: "Qwen/Qwen3.5-4B"
license: "Apache-2.0"
author: "商汤科技（SenseNova）"
updated: "2026-12-24"
published: "2026-12"
paper: ""
link: "https://huggingface.co/sensenova/SenseNova-Decision-4B"
hf_id: "sensenova/SenseNova-Decision-4B"
downloads: ""
likes: ""
hf_last_modified: ""
note: "轻量多模态决策模型：统一结构化预测（choice/noul/score）、图像 bbox 定位、视频时序定位，JSON 输出带概率。Qwen3.5-4B 微调，256K 上下文，Apache-2.0。Decision Index：Vision Public 79.02（4B 档 #1）、Text Public 75.80。"
tags: ["sensenova", "decision", "multimodal", "grounding", "qwen3.5", "apache-2.0"]
---

# SenseNova-Decision-4B

## Overview

SenseNova-Decision-4B 是商汤的轻量**多模态决策模型**：统一结构化预测、空间定位与时序定位三类任务，4B 参数、256K 上下文，输出 JSON（带概率），中英双语，Apache-2.0。2026-12-23 发布，GGUF Q8/Q4 量化版同日上架。

## 模型特点

- **五类请求范式**：`choice`（1–255 候选的选项概率分布）、`noul`（陈述为真概率 [0,1]）、`score`（1–10 有序分级的概率与期望分）、`bbox`（图像目标定位，归一化坐标）、`temporal_grounding`（视频事件起止时间 + 定位质量估计）。
- **输入灵活**：context + questions + 候选答案，可选配单图或单视频。
- **决策性能**：Decision Index Vision Public **79.02**（4B 档第一）、Text Public **75.80**。
- **部署友好**：BF16 safetensors + GGUF（Q8 4.5GB / Q4_K_M 2.8GB），Python 推理入口与 llama.cpp 运行时均有。

## 训练要点

- Qwen3.5-4B 微调，处理器文件 pinned 到特定 revision；训练细节未披露。

## 关键技术

- **决策即服务接口**：不开放自由生成，所有输出收敛为带概率的结构化 JSON，可直接驱动路由、审核、证据选择等下游。
- **多模态 grounding 统一**：bbox 与 temporal_grounding 共用同一决策头范式。

## 局限性

- 4B 容量限制复杂推理深度。
- 仅支持单图/单视频附加，非多图多视频。
- 决策 Index 的具体 benchmark 构成见其 GitHub，外部复现性一般。

## Links

- Hugging Face：https://huggingface.co/sensenova/SenseNova-Decision-4B
- GitHub：https://github.com/OpenSenseNova/SenseNova-Decision
