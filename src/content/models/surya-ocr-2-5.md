---
name: "Surya OCR 2.5"
category: "multimodal"
tasks: ["ocr"]
modalities_in: ["image"]
modalities_out: ["text"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "689M"
context_length: ""
family: "Surya"
base: ""
license: "OpenRAIL"
author: "Datalab（datalab-to）"
updated: "2026-12-04"
published: "2026-12"
paper: ""
link: "https://huggingface.co/datalab-to/surya-ocr-2.5"
hf_id: "datalab-to/surya-ocr-2.5"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "689M 文档 OCR + 版面 VLM：OmniParseBench 85.9（<1B 开源模型最高）、olmOCR-bench 83.7%；H100 @192DPI 4.5 页/秒（1.7x v2，MTP）；91 语种 74.9%；轻客户端接 vLLM/llama.cpp/MLX。"
tags: ["ocr", "document-parsing", "layout-analysis", "multilingual", "edge"]
---

# Surya OCR 2.5

## Overview

Surya 2.5 是 Datalab 的 689M 参数文档 OCR 与版面分析 VLM：在 <1B 开源模型中 OmniParseBench 得分最高（85.9），同时速度较 Surya 2 提升 1.7 倍。支持 91 种语言的 OCR、版面分析（表格/图片/标题/公式/表单，含阅读顺序与 token 估算）、表格转 HTML（合并单元格 colspan/rowspan）。取代 Surya 2。

## 模型特点

- **精度**：OmniParseBench 85.9（官方测得 <1B 开源模型最高）；olmOCR-bench 83.7%；内部 91 语种基准 74.9%。
- **速度**：H100 @192DPI 吞吐 4.5 页/秒（配 MTP，1.7x Surya 2）。
- **版面分析**：Table / Picture / SectionHeader / Equation / Form 等区块 + 阅读顺序 + token 数估算。
- **零重依赖部署**：`surya-ocr` 仅作轻客户端/编排器，后端接 vLLM（Docker/Podman）、llama.cpp server 或 mlx_vlm.server（Apple Silicon）。

## 训练要点

- 延续 Surya 系列的文档专用训练路线（Qwen3.5 式架构微调至 ~690M）；本代重点为多语言扩展与 MTP 提速。
- 与 Datalab 托管平台及旗舰 Chandra 组成产品线，Surya 为开放权重档。

## 关键技术

- **MTP（multi-token prediction）解码**：吞吐提升的关键。
- 客户端-服务器分离架构：模型跑在推理服务里，Python 包只做编排。

## 局限性

- OpenRAIL 许可（使用行为受行为约束，非纯 Apache）。
- 仅文档解析场景，通用 VQA 非目标。
- 精度仍低于其旗舰 Chandra（闭源）。

## Links

- Hugging Face：https://huggingface.co/datalab-to/surya-ocr-2.5
