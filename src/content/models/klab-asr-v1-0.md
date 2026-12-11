---
name: "KLab-ASR v1.0"
category: "speech"
tasks: ["asr"]
modalities_in: ["audio"]
modalities_out: ["text"]
languages: ["ja"]
domains: []
role: "application"
architecture: "hybrid"
training_stage: ["continual"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "约 0.6B"
context_length: ""
family: "KLab-ASR"
base: "nest-ja-0.6b"
license: "CC-BY-NC-4.0"
author: "TUT-SLP-lab（東京工業大学 SLP ラボ）"
updated: "2026-12-11"
published: ""
paper: ""
link: "https://huggingface.co/TUT-SLP-lab/KLab-ASR-v1.0"
hf_id: "TUT-SLP-lab/KLab-ASR-v1.0"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "日语 FastConformer-CTC ASR（24 层，d_model 1024，约 0.6B）：asr-ja-bench v1.1 五语料 strict CER 加权 6.07%，日语开源模型最上位；RTFx 4,679（RTX 6000 Ada bf16，同优化口径），与 Granite TurboCTC 同速且 CER 低 1.16pt。初始化自 nest-ja-0.6b，训练数据约 58,400h（ReazonSpeech 29,737h + J-CHAT 19,612h + YODAS3 7,556h + YODAS 1,522h）。NeMo EncDecCTCModelBPE，配独立 GitHub 高速推理代码。CC-BY-NC-4.0，限非商用。"
tags: ["asr", "japanese", "fastconformer", "nemo"]
---

## Overview

KLab-ASR v1.0 是东京工业大学 SLP 实验室（TUT-SLP-lab）发布的日语语音识别模型：FastConformer 编码器（24 层，d_model 1024）+ CTC，约 0.6B 参数，NVIDIA NeMo 框架（`EncDecCTCModelBPE`）。输入 16kHz 单声道，输出汉字假名混排文字（字符级，无标点）。

## 模型特点

- **速度精度双 pareto 前沿**：asr-ja-bench v1.1 五语料（FLEURS / JSUT / JVNV / TEDxJP-10K / SpeechBSD）strict CER 加权 6.07%，为日语开源模型最上位；RTFx 4,679 与 Granite-Speech 470m TurboCTC（4,682）同档，CER 低 1.16pt。
- **初始化自 nest-ja-0.6b**（SB Intuitions 日语基础模型），训练 58,427 小时。
- **专用推理栈**：GitHub 仓库提供长度排序子批批处理、绕过 `transcribe()` 的直接推理等优化，同为最优化的 Haas-ja-v1.0 口径下仍更快。

## 训练要点

| 语料 | 时长 |
|---|---:|
| ReazonSpeech | 29,737h |
| J-CHAT | 19,612h |
| YODAS3 | 7,556h |
| YODAS | 1,522h |
| **合计** | **58,427h** |

长音频（约 30 秒以上）建议先切分再输入。

## 关键技术

- **FastConformer + CTC 的极限调优**：在同优化口径（子批化、直接推理）下对比 Granite TurboCTC / Parakeet TDT-CTC / Haas-ja / Whisper large-v3，速度与精度同时占优。
- **评估口径透明**：jacer v1.2 评分、greedy 解码、Haas-ja 同流程测速，脚本与结果开源。
