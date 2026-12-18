---
name: "Haas-ja-v1.5"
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
params: "629M（编码器 608.9M / 说话人网络 12.7M / 预测网络 3.9M / 联合网络 3.0M / 调制 0.4M）"
context_length: ""
family: "Haas (third-intelligence)"
base: "Parakeet-TDT"
license: "Apache-2.0"
author: "third-intelligence"
updated: "2026-12-18"
published: "2026-12"
paper: ""
link: "https://huggingface.co/third-intelligence/Haas-ja-v1.5"
hf_id: "third-intelligence/Haas-ja-v1.5"
collection_models: []
downloads: 69
likes: 20
hf_last_modified: "2026-12-18T05:25:21.000Z"
note: "日语 ASR（Hear Anything At Speed）：FastConformer 编码器 + TDT 解码器，预测网络用 Kimi Delta Attention。新增说话人条件 focus 模式（ReDimNet2-B6 + FiLM）与 verbatim/intended 双输出模式；同一权重支持离线、流式（0.56–1.12s 延迟）与端侧（Core ML/GGUF/ONNX）。asr-ja-bench v2.0 加权 CER strict 5.11%（v1.0 6.00%），RTFx 23,217（单 H200）。Apache-2.0。"
tags: ["asr", "japanese", "parakeet", "fastconformer", "tdt", "kda", "streaming", "speaker-conditioning", "on-device"]
---

# Haas-ja-v1.5

## Overview

Haas-ja-v1.5（Haas = Hear Anything At Speed）是 third-intelligence 的日语语音识别模型，Haas-ja-v1.0 的正式继任者。沿用 v1.0 的 FastConformer 编码器与 TDT 解码器骨架，预测网络换用 Kimi Delta Attention（KDA）；新增说话人条件（focus 模式）与双输出模式（verbatim / intended），并重新训练支持缓冲流式——同一套权重离线、直播流、端侧三种跑法通用。asr-ja-bench v2.0（8 个公开日语测试集，19,817 句 / 25.58 小时）加权 CER strict 5.11%，比 v1.0 低 15%，在含商用 API 的 36 个模型对比中列第四、开放模型第一。

## 模型特点

- **FastConformer + TDT + KDA**：24 层 FastConformer 编码器（hidden 1,024，8 头，8× 下采样，80 ms/帧）；Token-and-Duration Transducer 解码器（时长 0–4 帧，贪心解码）；预测网络 2 层 Kimi Delta Attention（hidden 640，5 头×64），替代常规 LSTM。
- **双输出模式**：同一模型逐次调用选 `verbatim`（照字面，含口头禅与重启）或 `intended`（说话人本意）；靠预测网络输入端的 learned mode vector 切换，verbatim 向量为零。标点 F1 从 44.8 升至 81.2。
- **Focus 模式（说话人条件）**：内置 ReDimNet2-B6 说话人网络把 0.5–60 s 注册录音变成 192 维 embedding，经 FiLM 调制第一编码器块输入；无注册时完全不加条件，精度无损。两人重叠语音（SIR 5 dB）CER 从 21.54% 降到 5.84%。
- **流式与离线同一权重**：缓冲流式解码，左上下文 5.6 s（70 帧），算法延迟 = (chunk + 右上下文) × 80 ms，推荐 0.56–1.12 s；默认 0.8 s 时 CER strict 5.55%，仍优于 v1.0 离线（6.00%）。延迟低于 0.56 s 精度骤降。
- **端侧三件套**：Core ML（macOS 15+/iOS 18+，FP16 1.2 GB 或 INT8 600 MB）、GGUF（Metal，Q8_0/Q4_K）、ONNX Runtime（INT8 733 MB），均无需 PyTorch，支持全部功能；Apple M5 Max 上单句 RTFx 76–332。
- **自定义词表**：注册专有名词及读音（通常假名），解码时提升读音并输出注册形式。
- **高速推理**：配套 Haas-ASR 快速引擎（动态 MXFP8@Blackwell、FP8 AOTInductor@Hopper、BF16@Ampere/MPS），单 H200 batch 512 下 RTFx 23,217（约 v1.0 推理代码的 7.3 倍），折合约 1,752–2,348 小时音频/美元。

## 训练要点

- v1.5 保留 v1.0 的编码器、预测网络与分词器，新增能力来自两个模块：speaker network（ReDimNet2-B6）与 mode tag 向量；编码器另做缓冲流式训练。
- 输入 16 kHz 单声道，128-bin log-mel（25 ms 窗 / 10 ms hop）；SentencePiece BPE 3,072 token，byte fallback。
- 评测口径：jacer 归一化后算 CER strict（主指标，计汉字/假名不匹配）；整体分按时长加权。实测用快速引擎 verbatim 模式。

## 关键技术

- **KDA 预测网络**：Kimi Linear 的 Kimi Delta Attention 用于 TDT prediction network，线性复杂度降低自回归解码成本，配 flash-linear-attention kernel。
- **FiLM 说话人条件**：192 维 unit-length 说话人 embedding 对首编码器块输入做特征级线性调制，实现 overlap 语音的目标跟随，且无条件时零开销。
- **流式缓冲**：70 帧左上下文 + 少量右上下文帧即输出，同一权重兼顾离线精度与直播延迟。

## 评估（厂商口径，asr-ja-bench v2.0）

- 加权 CER strict 5.11%（v1.0 6.00%）；增益最大为 TEDxJP-10K（8.34%→6.35%）与 SpeechBSD（5.42%→4.50%）。
- 噪声（asr-ja-noise-bench，2,500 句×5 类噪声）：SNR 0–30 dB 均值 5.07%（v1.0 6.07%）；SNR 0 dB 6.35%（8.61%，-26%），0 dB 档开放模型第一。
- 标点 F1 81.2（句号/逗号可靠，问号较弱）。
- 说话人标签需外接分离模型（如 NVIDIA Nemotron-3-Diarization，官方有示例）。

## 局限

- 仅日语；基准不覆盖所有领域与说话风格。
- 相似音色说话人之间 focus 模式困难；流式延迟 < 0.56 s 精度骤降。
- 转写内容不识别情感等非语言信息；真实房间混响口语未被噪声基准覆盖。

## Links

- Hugging Face：https://huggingface.co/third-intelligence/Haas-ja-v1.5
- 代码与 API：https://github.com/third-intelligence/Haas-ASR
- 发布说明（日文）：https://third-intelligence.com/ja/posts/haas-ja-v1-5-release
- 基准数据：https://huggingface.co/datasets/third-intelligence/asr-ja-bench ／ https://huggingface.co/datasets/third-intelligence/asr-ja-noise-bench
- Demo：https://third-intelligence-haas-ja-v1-5.hf.space/longform
- 前代（已替换）：https://huggingface.co/third-intelligence/Haas-ja-v1.0
