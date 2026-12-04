---
name: "MiniCPM-OCR-1.0"
category: "multimodal"
tasks: ["ocr", "document-extraction"]
modalities_in: ["image"]
modalities_out: ["text"]
languages: ["zh", "en"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "1.3B"
context_length: ""
family: "MiniCPM"
base: "MiniCPM-V 4.6"
license: "Apache-2.0"
author: "OpenBMB（面壁智能）"
updated: "2026-12-04"
published: "2026-12"
paper: ""
link: "https://huggingface.co/openbmb/MiniCPM-OCR-1.0"
hf_id: "openbmb/MiniCPM-OCR-1.0"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "1.3B 端侧文档解析 SOTA：Real5-OmniDocBench 93.68；SigLIP + Qwen3.5 组件（基于 MiniCPM-V 4.6 训练）；DSpark 提速 55%，吞吐 1.49x PaddleOCR-VL-1.6 / 3.62x MinerU2.5 Pro；vLLM/SGLang/llama.cpp/Ollama day-0。Apache-2.0。"
tags: ["ocr", "document-parsing", "edge", "dspark", "openbmb"]
---

# MiniCPM-OCR-1.0

## Overview

MiniCPM-OCR-1.0 是面壁智能的 1.3B 文档解析模型（OCR 任务版 MiniCPM-V 4.6）：Real5-OmniDocBench 93.68 分，同时达到开源 OCR 模型中最高吞吐（1.2 页/秒），处理中英文文档与 PDF（扫描、弯曲页、照片、斜拍、翻拍）。覆盖文字、表格、公式、图表、印章与关键信息抽取。

## 模型特点

- **组件**：SigLIP 视觉编码器 + Qwen3.5 语言模型，1.3B。
- **精度**：Real5-OmniDocBench 93.68，OmniDocBench v1.6、Wild-OmniDocBench、olmOCR-Bench 领先；OCRBench v2 54.7（通用识别 + KIE）。
- **效率**：DSpark 解码加速端到端 +55%；吞吐约 1.49x PaddleOCR-VL-1.6、3.62x MinerU2.5 Pro。
- **部署**：vLLM / SGLang / llama.cpp / Ollama day-0，量化与多卡变体齐全；pip SDK + 全量 API + agent 工作流。

## 训练要点

- 在 MiniCPM-V 4.6 上为 OCR 任务专门训练（视觉-语言全量微调路线）；支持社区微调（LLaMA-Factory / ms-swift 有官方教程，含法文手写示例）。

## 关键技术

- **DSpark 投机解码**：BF16 与 GGUF 变体均提供，吞吐提升 55%。
- 端侧友好：1.3B 规模 + GGUF，覆盖 CPU/手机级部署。

## 局限性

- 仅中英文为主（多语言泛化依赖微调）。
- 1.3B 复杂版面理解上限明确，难例仍需更大模型。

## Links

- Hugging Face：https://huggingface.co/openbmb/MiniCPM-OCR-1.0
- GitHub：https://github.com/OpenBMB/MiniCPM-OCR
