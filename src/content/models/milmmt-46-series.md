---
name: "MiLMMT-46 Series"
category: "language"
tasks: ["translation"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: ""
params: "1B / 4B / 12B"
context_length: ""
family: "MiLMMT"
base: ""
license: "Model-Specific"
author: "小米（Xiaomi Research / MiLMMT Team）"
updated: "2026-12-04"
published: "2026-10"
paper: "https://arxiv.org/abs/2602.11961"
link: "https://huggingface.co/collections/xiaomi-research/milmmt-46"
hf_id: ""
hf_collection: "xiaomi-research/milmmt-46"
collection_models: ["xiaomi-research/MiLMMT-46-1B-v1.0", "xiaomi-research/MiLMMT-46-4B-v1.0", "xiaomi-research/MiLMMT-46-12B-v1.0"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "小米多语言机器翻译系列：1B/4B/12B 三档（Pretrain/v0.1/v1.0 阶段），覆盖 46 语言方向；论文 arXiv:2602.11961 与 2608.10812。Gemma 许可。"
tags: ["xiaomi", "machine-translation", "multilingual", "milmmt"]
---

# MiLMMT-46 Series

## Overview

MiLMMT-46 是小米的多语言机器翻译系列：面向 **46 个语言方向**，提供 **1B / 4B / 12B** 三档规模（每档含 Pretrain / v0.1 / v1.0 阶段检查点）。研究论文 arXiv:2602.11961 与后续报告 2608.10812。

## 模型特点

- 小参数覆盖多语向：1B 档适合端侧/低成本部署，12B 档冲质量。
- 阶段权重全公开（预训练→中间→正式），便于研究训练动态。

## 局限性

- Gemma 许可（非 Apache），商用需遵守 Gemma 条款。
- 以翻译单任务为主。

## Links

- Collection：https://huggingface.co/collections/xiaomi-research/milmmt-46
- 论文：https://arxiv.org/abs/2602.11961
