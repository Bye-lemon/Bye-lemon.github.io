---
name: "Aion-1.0-Instruct-2.3B"
category: "language"
tasks: ["chat", "text-generation"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["en"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "2.3B"
context_length: ""
family: "Aion"
base: ""
license: "MIT"
author: "Microsoft"
updated: "2026-12-04"
published: "2026-11"
paper: ""
link: "https://huggingface.co/microsoft/Aion-1.0-Instruct-2.3B"
hf_id: "microsoft/Aion-1.0-Instruct-2.3B"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "Windows 生态的基础端侧 SLM：为本地 AI/文本/OS 场景优化，2.3B 参数；配套内容审核模型将随 2027 年 1 月底成为 Windows OS 内置 SLM。MIT。"
tags: ["microsoft", "windows", "slm", "on-device", "edge"]
---

# Aion-1.0-Instruct-2.3B

## Overview

Aion Instruct 是微软 **Windows 生态的基础端侧小语言模型（SLM）**：2.3B 参数，针对设备端 AI、文本与操作系统场景优化，提供企业级语言理解/生成能力——响应快、隐私本地、无需持续联网。

## 模型特点

- **Windows OS SLM 先导版**：与微软内容审核模型组合的进一步优化版将于 **2027 年 1 月底**成为 Windows 内置 SLM；本 HF 版用于透明预览与收集反馈。

## 局限性

- 2.3B 能力上限明确；当前为预览性质。
- 英文场景为主。

## Links

- Hugging Face：https://huggingface.co/microsoft/Aion-1.0-Instruct-2.3B
