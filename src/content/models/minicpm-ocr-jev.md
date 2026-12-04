---
name: "MiniCPM-OCR-Jev"
category: "decision"
tasks: ["ocr", "classification"]
modalities_in: ["image", "text"]
modalities_out: ["text"]
languages: ["zh", "en"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "2B"
context_length: ""
family: "MiniCPM"
base: "Qwen3.5-2B"
license: "Apache-2.0"
author: "OpenBMB（面壁智能）"
updated: "2026-12-04"
published: "2026-12"
paper: ""
link: "https://huggingface.co/openbmb/MiniCPM-OCR-Jev"
hf_id: "openbmb/MiniCPM-OCR-Jev"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "2B OCR 正确性决策模型：区域图 + 候选 OCR 结果 → 0~1 置信分；JevOCRBench 决策 AUROC×100 93.6（超 JEV-35B-A3B 90.1，逼近 Qwen3.5-397B 93.8）；跨 MiniCPM-OCR/GLM-OCR/PaddleOCR-VL/Xiaomi-OCR 解析结果泛化 91.9~93.4。lm_head 换二分类头。Apache-2.0。"
tags: ["openbmb", "ocr", "decision", "jev", "quality-estimation", "classification"]
---

# MiniCPM-OCR-Jev

## Overview

MiniCPM-OCR-Jev 是面壁智能的 **2B OCR 正确性决策模型**：输入区域图像 + 候选 OCR 结果，输出 0~1 分数（越高越可能正确）。用于自动接受可靠区域、把存疑路由到人工复核、或在多个 OCR 模型结果中择优。属 Jev 决策模型口径。

## 模型特点

- **小模型超大模型**：2B 参数在 JevOCRBench 决策 AUROC（×100）达 **93.6**，高于 JEV-35B-A3B（90.1），逼近 Qwen3.5-397B-A17B（93.8）。
- **跨解析器稳定泛化**：对 MiniCPM-OCR 1.0、GLM-OCR、PaddleOCR-VL-1.6、Xiaomi-OCR-0 的解析输出，AUROC（×100）稳定在 **91.9~93.4**——不限自家 pipeline。
- 覆盖文本、公式、表格三类区域。
- 免费 API（platform.modelbest.ai）与 Skill 集成已上线。

## 训练要点

- 从 **Qwen3.5-2B** 训练：保留视觉编码器与语言主干，将 `lm_head` 替换为**二分类头**学习「候选是否正确」。

## 关键技术

- **判定式 OCR**：把「解析」与「质检」解耦——小决策模型给各家解析结果打分，工程上即插即用。

## 局限性

- 只判对错不给修正（需重跑解析或人工）。
- 训练分布以主流文档版式为主，极端艺术字体未覆盖。

## Links

- Hugging Face：https://huggingface.co/openbmb/MiniCPM-OCR-Jev
- 基准：https://huggingface.co/datasets/openbmb/JevOCRBench
