---
name: "zyphra-fusealign-v2"
category: "speech"
tasks: ["asr"]
modalities_in: ["audio", "text"]
modalities_out: ["text"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["sft"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "~335M（fp32 1.34GB）"
context_length: ""
family: "FuseAlign"
base: "Zyphra/fusealign"
license: "Apache-2.0"
author: "Zyphra"
updated: "2026-12-24"
published: "2026-12"
paper: "https://arxiv.org/abs/2609.33650"
link: "https://huggingface.co/Zyphra/zyphra-fusealign-v2"
hf_id: "Zyphra/zyphra-fusealign-v2"
downloads: ""
likes: ""
hf_last_modified: ""
note: "多语种词级强制对齐器复现（Vaidya et al. 2026）：给定音频+文本，预测每词 1ms 网格起止+presence 概率。v1 25k 小时 73 语种 noisy student 上，用 IFA 荷兰语手工标注（3.8h）微调后 WiSE-FT 合并回 v1；词边界偏移减半。safetensors/gguf 双格式，Apache-2.0。"
tags: ["zyphra", "forced-alignment", "word-alignment", "multilingual", "speech", "apache-2.0"]
---

# zyphra-fusealign-v2

## Overview

FuseAlign multilingual v2 是 Zyphra 对 FuseAlign（Vaidya et al., 2026, arXiv:2609.33650）的复现升级：**词级强制对齐器**——给定录音与文本，预测每个词在 1ms 网格上的起止时间及 presence 概率。v2 在 v1（73 语种 25,000 小时训练的 noisy student）基础上，用 IFA 语料库手工标注荷兰语微调后 WiSE-FT 合并回来，词边界偏移约减半（TIMIT 上 start/end 中位偏移 +10.5/+16.6ms → +5.3/+7.5ms）。

## 模型特点

- **输出**：逐词 start/end（1ms 精度）+ presence 概率 + placed 标记，长音频对齐与 C++/ggml CLI 见 GitHub。
- **格式**：safetensors（PyTorch，fp32 + Dia 文本编码器 bf16）、gguf（F32 / Q8_0 量化）。
- **词边界校准**是 v2 的唯一卖点：针对 v1 系统性偏晚的边界做手工标注微调 + 模型合并。

## 训练要点

- **v1**：单多语种 noisy student，从多语种模型的 CJK 微调出发训练 60,000 步，约 25,000 小时、73 语种音频；主要由各语种 teacher 在干净音频上标注，从增强音频学习。
- **v2**：IFA Spoken Language Corpus 手工分段荷兰语（6 名说话人，2,824 句 / 33,581 词 / 3.8h，含朗读与自发语体）微调 3,000 步（batch 16，peak lr 3e-5）；WiSE-FT 合并：v1 + 0.75×(微调 − v1)，保留 v1 的 presence head。另 2 名说话人留出测试。
- 两个版本均未在 TIMIT 或 Buckeye 上训练。

## 关键技术

- **手工标注边界校准**：小体量高质量标注（3.8h）+ WiSE-FT 系数 0.75 合并，把系统性偏移减半且不损多语种覆盖。
- **评测**：>50ms 边界误差词占比，IFA 荷兰语留出集 v2 7.19% vs v1 15.96%。

## 局限性

- 对齐精度仍以 IFA 荷兰语为主要证据，其他语种边界改善幅度未逐一验证。
- 3.8h 微调数据的覆盖语种单一（荷兰语），向其他语种的泛化靠 WiSE-FT 保持。

## Links

- Hugging Face：https://huggingface.co/Zyphra/zyphra-fusealign-v2
- GitHub：https://github.com/Zyphra/fusealign-multilingual
- 论文：https://arxiv.org/abs/2609.33650
