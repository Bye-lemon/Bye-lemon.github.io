---
name: "NVIDIA Nemotron 3.5 Series"
category: "multimodal"
tasks: ["chat", "reasoning", "code", "agent", "asr", "ocr", "moderation", "rerank", "embedding", "classification"]
modalities_in: ["text", "image", "audio"]
modalities_out: ["text"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "hybrid"
training_stage: ["pretrained", "sft", "rlhf"]
access: "open-weights"
status: "stable"
size_class: "10-100B"
params: "0.63B~120B"
context_length: "1M"
family: "Nemotron"
base: ""
license: "OpenMDW-1.1"
author: "NVIDIA"
updated: "2026-12-17"
published: "2026-08"
paper: ""
link: "https://huggingface.co/nvidia"
hf_id: ""
hf_collection: ""
collection_models: ["nvidia/NVIDIA-Nemotron-3.5-Bolt-E4B-BF16", "nvidia/NVIDIA-Nemotron-3.5-Bolt-74B-A9B-24GB", "nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-BF16", "nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16", "nvidia/NVIDIA-Nemotron-3.5-Transcribe-30B-A4B", "nvidia/Nemotron-3.5-Parse", "nvidia/Nemotron-3.5-Rerank-1B-BF16", "nvidia/Nemotron-3.5-Rerank-8B-BF16", "nvidia/Nemotron-3.5-Embed-1B-BF16", "nvidia/Nemotron-3.5-Embed-8B-NVFP4", "nvidia/Nemotron-3.5-Content-Safety", "nvidia/Nemotron-3-Diarization", "nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "Nemotron 3.5 全家桶：Bolt（E4B/74B-A9B 终端 MoE）、Lightning-30B-A3B（Mamba-2+MoE 混合、单卡 H100、1M 上下文）、Super-VL-120B-A12B（视觉）、Transcribe-30B-A4B（40 语 1 小时音频）、Parse（0.63B 文档解析）、Rerank/Embed、Content-Safety、Diarization 与 Decision-8B（8.49B 双向注意力决策模型，choice/noul/score）。MTP/DSpark/DFlash2 投机解码全线标配。OpenMDW-1.1 许可。"
tags: ["nvidia", "nemotron", "moe", "mamba-2", "speculative-decoding", "speech", "vision"]
---

# NVIDIA Nemotron 3.5 Series

## Overview

Nemotron 3.5 是 NVIDIA 的统一模型世代，家族覆盖语言、视觉、语音、文档解析、检索与安全，共同特征是 **Mamba-2 + MoE + Attention 混合架构**与全线投机解码（MTP/DSpark/DFlash2）。许可统一为 OpenMDW 1.1（商用可用，非 OSI）。

## 成员一览

- **Nemotron 3.5 Lightning 30B-A3B**（2026-08-11）：30B/3B 激活 MoE，Mamba-2+MoE+注意力混合；1M 上下文（单 H100 部署 256K），**单张 H100/A100 80GB 可跑**；DSpark 低并发投机解码；思考模式可开关。
- **Nemotron 3.5 Bolt**（E4B 4GB 版 / 74B-A9B 24GB 版）：面向终端/单卡的蒸馏 MoE 系列，以 NVFP4 为部署目标。
- **Nemotron 3.5 Super-VL 120B-A12B**：视觉旗舰；语言骨干初始化自 Nemotron 3 Super Base，并经 Nemotron 3 Ultra Base 蒸馏；印度语言继续预训练 + 长上下文 + 软件工程中训；C-RADIO 视觉编码器；1M 上下文 + MTP。
- **Nemotron 3.5 Transcribe 30B-A4B**：语音转写，40 语言、最长 1 小时录音、65,536 token 上下文，约 4.3B 激活（含音频编码器）；BF16/FP8/NVFP4。
- **Nemotron 3.5 Parse**（0.631B）：文档解析——文本/表格/图表数据/阅读顺序/语义类/包围盒 → Markdown、HTML 或 JSON；ParseBench 75.20（三遍解析，对比组最高）；163 种语言/文字；可选 89.3M **DFlash2** 草稿头。
- **Nemotron 3.5 Rerank（1B/8B）**：多语言多模态重排（文本 + 页面图像），文本 34 语、图像 18 语；ViDoRe v3.1 榜单 SOTA。
- **Nemotron 3.5 Embed（1B/8B）**：多语言嵌入系列。
- **Nemotron 3.5 Content Safety**：以 Gemma-3-4B-it 为基座的安全审核 SLM；统一 Nemotron 3 内容安全多模态模型与自定义策略能力；支持自定义安全策略 + 简短推理链输出。
- **Nemotron 3.5 Decision 8B**（2026-12-15）：8.49B dense（Ministral 3 骨干 + **全双向注意力**，readout token 一次前向打分，不走迭代解码），从 Nemotron-Labs-Diffusion-8B SFT；`state` + `questions`（choice ≤256 项 / noul 是-否概率 / score 有序评分）JSON 接口，128K tokens/read；AA Decision Index v2.1 = 66、HF Decision Index 0.4.1 public 70.61（均为 NVFP4 + packed 口径）；NeMo AutoModel 开放微调 recipe。
- **Nemotron 3 Diarization**：说话人分离（"谁何时说话"），流式 + 离线单检查点，最多 8 说话人；Sortformer + AOSC 到达序缓存；输入缓冲最低 80ms（推荐 0.32s），分块推理不限时长。

## 训练要点

- 混合架构（interleaved Mamba-2 / MoE / Attention）为全系共同底座：线性层省 KV cache、MoE 提容量、注意力保精确检索。**例外是 Decision 8B**：dense Ministral 3 + 全双向注意力 + readout 打分，是家族唯一非混合架构成员。
- 教师蒸馏贯穿：Super-VL 由 Ultra Base 蒸馏；Bolt 系列由大教师蒸馏到终端规模。
- Decision 后训练数据：**>1900 万** decision rows（NVIDIA 自有 + 公开集 + 合成，覆盖路由/工具/安全/推理/文档/结构化数据），对 Decision Index v0.3 / JevBench / AA Decision Index 做 exact + 13-gram 去污染。

## 关键技术

- **投机解码三件套**：MTP（多 token 预测）、DSpark（低并发数据中心）、DFlash2（Parse 专用草稿头）。
- 统一发布 BF16（全精度参考）与 NVFP4（部署优化）双变体。

## 局限性

- OpenMDW 1.1 非 OSI 许可。
- 家族庞大，成员间能力重叠（Bolt/Lightning/Super 分层需按部署资源选择）。
- 多数基准为 NVIDIA 自评口径。

## Links

- NVIDIA HF 主页：https://huggingface.co/nvidia
