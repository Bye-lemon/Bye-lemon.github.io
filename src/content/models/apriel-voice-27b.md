---
name: "Apriel-Voice-27B-preview"
category: "multimodal"
tasks: ["asr", "tool-use", "reasoning"]
modalities_in: ["audio", "text", "image"]
modalities_out: ["text"]
languages: ["en"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "preview"
size_class: "10-100B"
params: "27B"
context_length: ""
family: "Apriel"
base: "Gemma 4"
license: "MIT"
author: "ServiceNow AI Research"
updated: "2026-12-04"
published: "2026-11"
paper: ""
link: "https://huggingface.co/ServiceNow-AI/Apriel-Voice-27B-preview"
hf_id: "ServiceNow-AI/Apriel-Voice-27B-preview"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "ServiceNow 语音接口模型：理解 spoken 请求、对话上下文推理、经共享 Gemma 4 主干输出文本回复与 tool call；保留文本/图像输入。检查点输出文本+工具调用（非原生全双工语音），配外部 TTS 即成语音助手。MIT。"
tags: ["servicenow", "voice-interface", "speech-llm", "function-calling", "gemma"]
---

# Apriel-Voice-27B-preview

## Overview

Apriel-Voice-27B-preview 是 ServiceNow 的**语音接口模型**：理解语音请求、对对话上下文做推理，通过共享的 **Gemma 4** 主干生成文本回复与工具调用。在文本/图像输入能力之上增加语音入口，配外部语音合成即可搭交互式语音助手、客服工作流与口语化工具调用。

## 模型特点

- 支持转写、语音翻译、口语指令跟随、推理与函数调用。
- 检查点本身输出**文本 + 工具调用**（非原生全双工语音），实时交互由应用与服务栈实现。
- MIT 许可。

## 局限性

- Preview：接口与行为可能变。
- 不产出音频，需外接 TTS。

## Links

- Hugging Face：https://huggingface.co/ServiceNow-AI/Apriel-Voice-27B-preview
