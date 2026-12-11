---
name: "Kanaria v1.0"
category: "speech"
tasks: ["asr"]
modalities_in: ["audio"]
modalities_out: ["text"]
languages: ["ja"]
domains: []
role: "application"
architecture: "hybrid"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "262M"
context_length: ""
family: "Kanaria"
base: "ReazonSpeech k2-v2"
license: "Apache-2.0"
author: "Parakeet-Inc"
updated: "2026-12-11"
published: ""
paper: ""
link: "https://huggingface.co/Parakeet-Inc/kanaria"
hf_id: "Parakeet-Inc/kanaria"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "262M 日语 ASR（RNN-T），ONNX 导出面向 CPU 实时转写：asr-ja-bench 5 集加权 strict CER 6.19（greedy）/ 6.14（beam-4），4 P-core i9-12900K RTF 0.016。最终 epoch 用约 44,300 小时日语语音（ReazonSpeech 34,806h + YODAS v3 6,788h + YODAS v2 2,678h + Common Voice 24h）。提供 RNN-T encoder（FP32 / INT8 动态量化，融合 ConvNeXt pointwise 投影）+ predictor + joiner 与 Python 推理示例。Apache-2.0。"
tags: ["asr", "japanese", "rnnt", "onnx", "cpu"]
---

## Overview

Kanaria v1.0 是 Parakeet-Inc 发布的约 262M 参数日语语音识别模型（RNN-T 架构），以轻量、准确的 CPU 转写为目标。发布物为 ONNX 模型（encoder / decoder / joiner / 词表 / 元数据），配 Python 推理示例，单次可转写约 0.09–60 秒语音。配套应用 Parapper 支持麦克风/系统音频的实时转写、翻译与语音合成。

## 模型特点

- **RNN-T 架构**：编码器 + predictor + joiner 三件套；encoder 提供 FP32 与动态 INT8 两个导出（INT8 融合 ConvNeXt pointwise 投影），decoder/joiner/词表共享。
- **精度**：asr-ja-bench 五测试集（FLEURS / JSUT / JVNV / TEDxJP-10K / SpeechBSD）加权 strict CER 6.19（greedy）、6.14（beam search width 4）；kana CER 2.65/2.58，与 Haas-ja-v1.0 同档互有胜负。
- **CPU 速度**：4 P-core i9-12900K 上 RTF 0.016（greedy），与 ReazonSpeech k2-v2（0.014）同档，约为 Parakeet-TDT-CTC 0.6B ja 的 1.75 倍速。
- **初始化**：部分权重来自 ReazonSpeech k2-v2 与 ModernBERT-Ja-70M（均为宽松许可）。

## 训练要点

最终 epoch 训练数据约 44,300 小时日语语音：ReazonSpeech v2.0（34,806h）、ESPnet YODAS v3 日语（6,788h）、YODAS v2 日语（2,678h）、Common Voice 26.0 日语 train（24h）。

## 关键技术

- **CPU 优先的 ONNX 交付**：RNN-T 三件套 + INT8 动态量化编码器，sherpa-onnx 2.0.3 可直接加载；面向边缘实时场景。
- **ConvNeXt 点积投影融合进 INT8 量化**：降低量化损失的工程细节。
- **评测口径完整**：strict / flex / kana 三套 CER × greedy / beam search × CPU RTF，对照 Haas-ja、Parakeet-TDT-CTC、ReazonSpeech k2-v2。
