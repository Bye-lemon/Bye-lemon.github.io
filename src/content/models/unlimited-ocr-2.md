---
name: "Unlimited OCR 2"
category: "multimodal"
tasks: ["ocr"]
modalities_in: ["image"]
modalities_out: ["text"]
languages: ["zh", "en"]
domains: []
role: "application"
architecture: "hybrid"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "3.3B（沿用 v1 报告值，模型卡未明示，未证实）"
context_length: ""
family: "Unlimited OCR"
base: ""
license: "MIT"
author: "百度（Baidu）"
updated: "2026-12-04"
published: "2026-10"
paper: "https://arxiv.org/abs/2610.39308"
link: "https://huggingface.co/baidu/Unlimited-OCR-2"
hf_id: "baidu/Unlimited-OCR-2"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "无限视界文档解析：SR-SWA（Streaming Receptive Sliding Window Attention）实现 unlimited-horizon 长文档解析；vLLM/SGLang 支持，Baidu AI Cloud TextMind 上线。MIT。论文 2610.39308。"
tags: ["ocr", "long-document", "sliding-window-attention", "baidu", "document-parsing"]
---

# Unlimited OCR 2

## Overview

Unlimited OCR 2 是百度的第二代「无限视界」文档解析模型：通过 **SR-SWA（Streaming Receptive Sliding Window Attention）** 实现不受固定上下文窗口限制的长文档（unlimited-horizon）解析——任意长度文档流式处理而不错乱结构。2026-10-27 发布，已上 Baidu AI Cloud TextMind。

## 模型特点

- **SR-SWA 流式滑窗注意力**：长文档按流式 receptive 窗口处理，保持全局结构一致性，突破固定上下文长度限制。
- 中英文文档解析；vLLM / SGLang / ms-swift 训练推理生态支持；ModelScope 同步分发。
- 前代 Unlimited OCR（v1，3.3B）为 2025-06 发布，v2 为本代正式版。

## 训练要点

- 官方论文见 arXiv:2610.39308；具体训练配比与数据规模卡片未披露。
- 训练框架集成 ms-swift，便于社区微调复现。

## 关键技术

- **Streaming Receptive 窗口**：流式 receptive field 设计，将「无限长输入」转化为有界状态传递。

## 局限性

- 模型卡信息密度低（参数规模、基准数据未明示），细节需读论文。
- 聚焦文档解析单任务，无通用 VQA 定位。
- 官方服务入口在百度云，开源权重为同系技术展示。

## Links

- Hugging Face：https://huggingface.co/baidu/Unlimited-OCR-2
- 论文：https://arxiv.org/abs/2610.39308
- GitHub：https://github.com/baidu/Unlimited-OCR
