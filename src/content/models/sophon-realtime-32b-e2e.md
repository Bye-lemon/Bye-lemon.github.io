---
name: "Sophon-Realtime-32B-E2E"
category: "speech"
tasks: ["tts", "asr"]
modalities_in: ["audio", "image", "text"]
modalities_out: ["audio", "text"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained", "sft", "rlhf"]
access: "open-weights"
status: "stable"
size_class: "10-100B"
params: "32B"
context_length: ""
family: "Sophon (adventists-ai)"
base: ""
license: "Apache-2.0"
author: "adventists-ai"
updated: "2026-12-04"
published: "2026-11"
paper: ""
link: "https://huggingface.co/adventists-ai/Sophon-Realtime-32B-E2E"
hf_id: "adventists-ai/Sophon-Realtime-32B-E2E"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "端到端全双工实时语音模型：可被打断、可开摄像头；浏览器免 GPU 可试（HF Spaces）；同设计有 Sophon-Realtime-4B-Flash（单张 24GB GPU / 16GB Mac）。Apache-2.0。与 DuplexJev 同团队。"
tags: ["adventists-ai", "full-duplex", "realtime", "speech", "e2e"]
---

# Sophon-Realtime-32B-E2E

## Overview

Sophon-Realtime-32B-E2E 是 adventists-ai（DuplexJev 同团队）的**端到端全双工实时语音模型**：可以打断它、可以开摄像头，语音进语音出。浏览器免 GPU 免注册可试（HF Spaces）；同设计还有 **Sophon-Realtime-4B-Flash**（单张 24GB GPU 或 16GB Mac，ZeroGPU 免费试用）。

## 模型特点

- E2E：语音输入直接语音输出，非 ASR→LLM→TTS 级联。
- 32B 质量档 + 4B-Flash 普及档覆盖。

## 局限性

- 32B 档部署成本高；实时性依赖其服务栈。
- 多语言细节见卡片；情感控制范围有限。

## Links

- Hugging Face：https://huggingface.co/adventists-ai/Sophon-Realtime-32B-E2E
