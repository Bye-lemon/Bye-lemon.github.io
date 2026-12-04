---
name: "Audio8 Series（TTS + ASR）"
category: "speech"
tasks: ["tts", "asr"]
modalities_in: ["audio", "text"]
modalities_out: ["audio", "text"]
languages: ["zh", "en"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "0.6B（TTS）"
context_length: ""
family: "Audio8 (Edge0)"
base: ""
license: "Apache-2.0"
author: "Edge0"
updated: "2026-12-04"
published: "2026-11"
paper: ""
link: "https://huggingface.co/Edge0/Audio8-TTS-Realistic-Air"
hf_id: "Edge0/Audio8-TTS-Realistic-Air"
collection_models: ["Edge0/Audio8-TTS-Realistic-Air", "Edge0/Audio8-ASR-Infinite"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "Edge0 语音双件套：Audio8-TTS-Realistic-Air——0.6B 紧凑 TTS，零样本语音克隆，真实感较 Preview 大幅增强，llama.cpp/GGUF 本地推理与流式已支持；Audio8-ASR-Infinite——流式实时 ASR（中英）。Apache-2.0。"
tags: ["edge0", "tts", "asr", "voice-cloning", "streaming", "llama-cpp"]
---

# Audio8 Series（TTS + ASR）

## Overview

Audio8 是 Edge0 的语音模型双件套，按用户裁决合并收录：  
- **Audio8-TTS-Realistic-Air**：0.6B 紧凑 TTS，基于 Audio8-TTS-Preview-0.6b，**真实感显著增强**且保留架构与**零样本语音克隆**；2026-11-16 起 llama.cpp / GGUF 原生本地推理、克隆与流式可用。  
- **Audio8-ASR-Infinite**：流式实时 ASR（中英），transformers + vLLM 支持。

## 模型特点

- 同一团队的 TTS/ASR 对，0.6B 级轻量定位。
- TTS 侧 GGUF 推理路径完整（含 runbook 与中文指南）。

## 局限性

- 主要面向中英；技术报告标注 "coming soon"。

## Links

- TTS：https://huggingface.co/Edge0/Audio8-TTS-Realistic-Air
- ASR：https://huggingface.co/Edge0/Audio8-ASR-Infinite
