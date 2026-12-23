---
name: "TinyASR"
category: "speech"
tasks: ["asr", "vad"]
modalities_in: ["audio"]
modalities_out: ["text"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "INT4 量化 ~30-38 MiB/语言包"
context_length: ""
family: "tinyasr"
base: ""
license: "GPL-3.0+"
author: "Telegram（dkaraush）"
updated: "2026-12-23"
published: "2026-12"
paper: ""
link: "https://huggingface.co/TelegramMessenger/TinyASR"
hf_id: "TelegramMessenger/TinyASR"
downloads: 0
likes: 51
hf_last_modified: "2026-12-22T19:28:11.000Z"
note: "Telegram 出品的极致端侧多语 ASR：38 个 INT4 语言包覆盖 75 语言，单包仅 30-38 MiB（RAM ~46 MB），Rust/C API/WebAssembly 零依赖，移动端到浏览器可跑。streaming + 全文二遍 pass、内置 Silero VAD / 标点 / 词时间戳 / 自动分段，附 78 语言 LID（tinylid ~4 MiB）。FLEURS / Common Voice 17 多项超 MLKit 与 Apple Speech。权重同库 GPL-3.0+，商用需开源。"
tags: ["telegram", "asr", "on-device", "streaming", "int4", "quantized", "multilingual", "zipformer", "wasm", "vad"]
---

## Overview

TinyASR 是 Telegram 工程师 dkaraush 发布并集成进 Telegram-Android 的**端侧多语语音识别库 + 模型集**：38 个 INT4 量化语言包覆盖 **75 种语言及文字变体**，单包仅 30-38 MiB（加载后 RAM 约 46 MB，INT4 权重常驻不反量化），移动、桌面、浏览器（WebAssembly）通吃。每个模型带 float32 训练 checkpoint（safetensors），可 fine-tune 后 QAT 导回 .tzf.gz。Rust 库零依赖，带 ARM（i8mm / dotprod / NEON）、x86_64（AVX-512 VNNI / AVX-VNNI / AVX2）、WASM SIMD128 内核。

## 模型特点

- **速度**：全文二遍模式（beam=4）下 Galaxy Z Fold7 约 39× 实时、Apple M5 Pro（4 线程）约 120× 实时、Chrome WASM 约 60× 实时。
- **流式 + 二遍**：开放句子实时流式输出，录音结束后再做高准确率全文 pass。
- **开箱输出**：标点、大小写、词级时间戳、长文自动分段（>300 字符，经 700 KB tinypar）、内置 Silero VAD 与 turn 检测；附 tinylid（78 语言口语 LID，4-bit Whisper-tiny encoder，~4 MiB）。
- **基准**（FLEURS / Common Voice 17，WER/CER）：英语 7.8/3.4 与 13.5/6.6，俄语 5.1/1.4 与 7.6/2.1，西班牙语 5.7/2.0 与 8.9/3.3，日语 7.7 与 15.1，韩语 5.5 与 5.1；多数条目优于 MLKit 与 Apple Speech/Dict。完整表见项目 benchmark 页。

## 训练要点

- **架构**：Zapformer（Zipformer 系）encoder + CTC/attention 解码路线（tags 标 zipformer / zapformer）。
- **数据**：主要在 YODAS v3（ESPnet，CC BY 3.0，Creative Commons YouTube 音频）上训练；Silero VAD 为 MIT。
- **训练链**：官方提供数据准备、分词器训练、from-scratch 训练、checkpoint 平均、QAT、导出完整脚本（train/）。

## 关键技术

- **INT4 常驻量化推理**：权重在内存中保持 4-bit，配合 SIMD VNNI 内核拿到端侧速度。
- **流式 + 全文二遍混合**：首遍低延迟流式，二遍全上下文纠错。
- **同-repo 全套工具**：ASR + LID + VAD + 分段器一体，C API 可直接嵌入原生 App。

## 局限

- **GPL-3.0+ copyleft**：分发含本模型的应用（无论商用与否）需开源你的应用源码，商用闭源场景不可用。
- 专用 ASR，无翻译 / 理解能力；长语音依赖二遍 pass 保证准确率。
- 与云端大模型（Whisper-large 级）比，小语种与高噪场景仍有差距。
