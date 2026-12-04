---
name: "ZONOS3-Mini"
category: "multimodal"
tasks: ["tts"]
modalities_in: ["text"]
modalities_out: ["audio"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "800M 主干，约 100M 激活/token"
context_length: ""
family: "Zonos"
base: ""
license: "Apache-2.0"
author: "Zyphra"
updated: "2026-12-04"
published: "2026-11"
paper: "https://arxiv.org/abs/2611.16525"
link: "https://huggingface.co/Zyphra/ZONOS3-Mini-hf"
hf_id: "Zyphra/ZONOS3-Mini-hf"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "Zyphra 紧凑 TTS：43 语言，800M 主干（约 100M 激活/token）；causal 多分辨率 iSTFT 解码器（keep2_plain）+ MECT-B2 说话人编码器 + SuperBPE 分词；44.1kHz 单声道，CPU 可跑；27 个官方音色。Apache-2.0。"
tags: ["tts", "zyphra", "speech-synthesis", "multilingual", "codec"]
---

# ZONOS3-Mini

## Overview

ZONOS3-Mini 是 Zyphra 的紧凑文本转语音模型：**43 种语言**，约 100M 参数/token 激活（800M 主干总量），纯 `torch + transformers` 即可在 CPU 或 GPU 上合成 **44.1 kHz 单声道**语音。本仓库为 HF Transformers 打包版（remote code），原生运行时（CUDA / MLX / ggml / WebGPU）与完整 HTTP API 见 GitHub。

## 模型特点

- **一体化检查点**：语言模型 + causal 多分辨率 **iSTFT 编解码解码器**（keep2_plain）+ **MECT-B2 说话人编码器** + SuperBPE 分词，单仓交付。
- **27 个发布音色**；支持 Lite 界面语音克隆与浏览器 Studio。
- 小激活量（~100M/token）设计，边缘设备友好。

## 训练要点

- 技术报告 arXiv:2611.16525；数据配比未公开。

## 关键技术

- **Causal 多分辨率 iSTFT 解码**：以 STFT 域参数化替代传统神经声码器，提升小模型音质。
- **MECT-B2**：说话人编码器，支撑克隆与音色控制。

## 局限性

- Mini 档音质与表现力弱于 Zonos 大版（另收）。
- 43 语言覆盖不均，小语种稳定性差。
- 情感/韵律细粒度控制有限。

## Links

- Hugging Face：https://huggingface.co/Zyphra/ZONOS3-Mini-hf
- 技术报告：https://arxiv.org/abs/2611.16525
- GitHub：https://github.com/Zyphra/ZONOS3-Mini
