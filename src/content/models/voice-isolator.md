---
name: "Voice-Isolator v1.5"
category: "speech"
tasks: ["vad"]
modalities_in: ["audio"]
modalities_out: ["audio"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "131M（语音档 64M）；实时档 58M"
context_length: ""
family: "Inworld"
base: ""
license: "Apache-2.0"
author: "Inworld"
updated: "2026-12-24"
published: "2026-12"
paper: ""
link: "https://huggingface.co/inworld/voice-isolator-v1.5"
hf_id: "inworld/voice-isolator-v1.5"
downloads: ""
likes: ""
hf_last_modified: ""
note: "48kHz 全频带语音/人声分离离线模型：去噪声与背景音乐，离线档保留房间混响。8s 语音 / 12s 歌曲上下文，131M 参数（语音 64M）。pip 即装即用（inworld-voice-isolation），Apache-2.0。实时版（58M，0/20/40ms lookahead）仍在 inworld/voice-isolator。"
tags: ["inworld", "voice-isolation", "speech-enhancement", "source-separation", "48khz", "apache-2.0"]
---

# Voice-Isolator v1.5

## Overview

Voice-Isolator v1.5 是 Inworld 的 **48kHz 全频带语音分离离线模型**：去除背景噪声与音乐，离线处理时保留房间自然混响。前代 `inworld/voice-isolator` 现承载实时版（58M，0/20/40ms lookahead），v1.5 为离线档。Apache-2.0，pip 一行安装。

## 模型特点

- **双策略输出**：`foreground`（主说话人）、`both`（保留访谈所有人声）、`vocals`（立体声人声/伴奏分离）；前景与背景 48kHz float32 WAV 之和等于对齐后单声道输入（vocals 策略为伴奏估计，不严格求和）。
- **上下文窗口**：语音 8s、歌曲（vocals）12s。
- **参数量**：离线 131M（纯语音档 64M）；实时档 58M。

## 训练要点

- 未披露数据配比；已知限制：鼓声过大时人声可能失去明亮度、长音/处理过的人声可能丢失；不重建录音中已缺失的信息（如缺失高频）。

## 关键技术

- **全频带 48kHz 直接处理**：不做降采样分离再重采样，保留高频细节与混响特性。
- **轻量部署**：Python 包 `inworld-voice-isolation` 内置 CLI 与 API。

## 局限性

- 分离而非修复：丢失的高频、被掩蔽内容无法还原。
- 音乐分离（vocals）在大动态鼓组场景质量下降。
- 实时版与离线版分仓（v1.5 = 离线；v1-realtime 在 inworld/voice-isolator），选型时注意。

## Links

- Hugging Face：https://huggingface.co/inworld/voice-isolator-v1.5
- GitHub：https://github.com/inworld-ai/voice-isolator
