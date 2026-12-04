---
name: "Xiaomi-OCR-0"
category: "multimodal"
tasks: ["ocr", "visual-question-answering"]
modalities_in: ["image"]
modalities_out: ["text"]
languages: ["zh", "en"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained", "sft", "rlhf"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "0.8B"
context_length: ""
family: "Xiaomi OCR"
base: "Qwen3.5-0.8B-Base"
license: "Apache-2.0"
author: "小米（Xiaomi Research / SeerRay-Lab）"
updated: "2026-12-04"
published: "2026-09"
paper: ""
link: "https://huggingface.co/xiaomi-research/Xiaomi-OCR-0"
hf_id: "xiaomi-research/Xiaomi-OCR-0"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "0.8B 统一 OCR 模型：Real5-OmniDocBench 95.24 第 1；170M 样本 OCR 语料渐进训练（Q-Mask 锚定→CPT→Mix-RL）；历史书法 73 分追平 Seed 2.0 Pro；五类 OCR-VQA 均值 83.2 超 Qwen3.5-2B。Apache-2.0。SeerRay-Lab/Xiaomi-OCR-0 为同仓迁移链接。"
tags: ["ocr", "document-parsing", "handwriting", "small-model", "xiaomi"]
---

# Xiaomi-OCR-0

## Overview

Xiaomi-OCR-0 是小米（Xiaomi Research，技术报告亦署 SeerRay-Lab）的 0.8B 统一 OCR 模型：单一权重覆盖文档解析、OCR 向 VQA 与关键信息抽取。以 Real5-OmniDocBench 95.24 分居公开榜第一，且在历史书法识别上以 73 分追平 Seed 2.0 Pro（大模型级）。2026-09-30 发布技术报告与权重。

## 模型特点

- **规模**：0.8B（Qwen3.5-0.8B-Base 起步），五项 OCR-VQA 均值 83.2，超 Qwen3.5-2B（80.9）。
- **精度**：Real5-OmniDocBench **95.24 第 1**；OmniDocBench v1.6 96.83 与 Wild-OmniDocBench 87.94 均第 2；UniMER-Test 公式 97.84；PubTabNet 表格 92.27。
- **书法**：Chronicles-OmniDocBench 成熟书体（隶/草/行/楷）73 分，与 Seed 2.0 Pro（72）同档。
- 社区生态：GGUF（prithivMLmods / xzl01）与 BF16 NInfer 转换已可用。

## 训练要点

- **渐进训练配方**：约 **170M 样本** OCR 语料；三阶段——
  1. **Q-Mask 文本锚定**：细粒度文本与位置对齐；
  2. **OCR 向持续预训练（CPT）**：建立广泛多任务能力；
  3. **混合任务强化学习（Mix-RL）**：可验证奖励专攻难例。

## 关键技术

- **Q-Mask**：把文本区域显式锚定到位置的训练信号设计。
- **Mix-RL**：多 OCR 任务统一 RL，奖励可自动验证。

## 局限性

- 0.8B 规模，复杂推理型文档任务上限明确。
- 中英文为主，多语言泛化未主打。

## Links

- Hugging Face：https://huggingface.co/xiaomi-research/Xiaomi-OCR-0
- 技术报告：见模型卡（2026-09-30 发布）
