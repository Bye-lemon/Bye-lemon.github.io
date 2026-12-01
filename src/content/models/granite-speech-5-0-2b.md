---
name: "Granite-Speech-5.0-2B"
category: "speech"
tasks: ["asr", "translation"]
modalities_in: ["audio"]
modalities_out: ["text"]
languages: ["en", "fr", "de", "es", "pt", "ja"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["continual", "sft"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "2B"
context_length: "4096"
family: "Granite Speech"
base: "ibm-granite/granite-4.0-1b-base"
license: "Apache-2.0"
author: "IBM"
updated: "2026-12-01"
published: "2026-10-20"
paper: "https://arxiv.org/abs/2505.08699"
link: "https://huggingface.co/ibm-granite/granite-speech-5.0-2b"
hf_id: "ibm-granite/granite-speech-5.0-2b"
downloads: 13796
likes: 89
hf_last_modified: "2026-11-25T18:46:39.000Z"
note: "IBM 紧凑语音语言模型：六语多语言 ASR + 英法德西葡日双向语音翻译，39 万小时音频训练，关键词偏置词表扩至 2000。"
tags: ["granite", "speech", "asr", "speech-translation", "keyword-biasing"]
---

## Overview

Granite Speech 5.0 2B 是 IBM 的紧凑语音语言模型（2026-10-20 发布），面向企业语音场景：英、法、德、西、葡、日六语 **ASR** 与**双向自动语音翻译（AST）**（另支持英→意、英→中）。在 **390,000 小时**音频上训练（公开语料 + 面向日语 ASR、关键词偏置、语音翻译的合成数据）。以 granite-4.0-1b-base 中间检查点做模态对齐。相对前代 granite-speech-4.1-2B（同参数量）：英语短式 ASR 更准，抗噪/混响/远场更稳；多语言 ASR 支持语言 ID prompt；长程与会话翻译改进；关键词偏置词表从 500 扩至 **2000**。Apache-2.0，生态覆盖 transformers / vLLM / llama.cpp / Ollama / mlx-audio / LiteRT-LM（端侧）/ audio.cpp。

## 模型特点

- **任务化 prompt**：转写（原文/带标点）、关键词偏置（`Keywords: <kw1>, <kw2>...`）、语言 ID（`The speech is in <language>...`）、翻译（`translate the speech to <language>`），均支持多语言 prompt。
- **架构**：16 层 conformer 语音编码器（CTC 双头：348 字素 + 100,353 BPE；4 秒 block-attention、自条件 CTC、中层后验加权池化）→ 2 层 window Q-Former 时序下采样（总 10×，LLM 端 10Hz 声学嵌入）→ granite-4.0-1b-base 中间检查点（YaRN 扩至 16k）+ LoRA。
- **长音频**：建议按 ~2 分钟分段（VAD 切分）；audio.cpp 支持 120 秒单遍、更长自动分块。
- **安全设计**：陌生/畸形 prompt 默认回落为转写模式，限制音频对系统的指令注入面；建议与 Granite Guardian 搭配。

## 训练要点

- **数据 39 万小时**：CommonVoice-17（六语）、MLS、LibriSpeech/LibriHeavy（45.6k h）、VoxPopuli + Granary（24k h 英语等）、YODAS（英/日/六语长程）、Earnings-22、Switchboard/Fisher/CallHome/Voicemail、AMI、ReazonSpeech（日语 3.3k h）、Fineweb-2 TTS 日语合成（9.6k h）、多说话人合成（2k h）、书面语合成（450 h）；带标点版本数据（LibriSpeech-PC、LibriHeavy 45.8k h 等）；上下文 ASR（加噪前段上下文 59.9k h）；关键词偏置 CV/MLS/YODAS 各语（合计 23.6k h）；AST 用 Granite-3/Phi-4/MADLAD 翻译合成（CoVoST 向 + FLEURS 向 + 伪标注 43.4k h）。
- **流程**：CTC 编码器先在无标点 ASR 子集上训练 → projector 与 LLM LoRA 在全部语料上联合训练；BlueVela 集群 8×H100 共 40 天（26 天编码器 + 14 天 projector）。
- **评测**：Open ASR Leaderboard 英语基准（2026-10-21 官方口径）、FFASR 噪声混响榜、CommonVoice 多语言 WER、CoVoST X→En 与 FLEURS En→X BLEU、KWB F1（去常用词）、标点/大小写 PER 与 Cap-F1——5.0 多数指标优于 4.1（详见模型卡表格）。

## 关键技术

- **语音-语言模态对齐 + LoRA**：小 LLM 低成本接语音，保持文本能力。
- **关键词偏置（KWB）**：推理时注入关键词表，提升术语/专名召回，词表上限 2000。
- **自投机解码**：CTC 编码器作草稿（arXiv:2603.11243），加速 LLM 解码。
- **全栈推理生态**：GGUF（Q8_0 与未量化一致）、Ollama、LiteRT-LM 端侧单文件、audio.cpp C++ 引擎。

## 局限

建议分段 ≤2 分钟；低比特量化在 >1 分钟音频上掉精度；未做人口统计学偏倚缓解，小模型幻觉风险需按场景评估；超出转写/翻译的通用语音任务风险更高。更多扩展（词级时间戳、说话人归因、非自回归转写编辑）见 IBM 系列论文 arXiv:2604.22817 / 2604.11269 / 2603.08397。
