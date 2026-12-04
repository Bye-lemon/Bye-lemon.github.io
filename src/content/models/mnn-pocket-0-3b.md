---
name: "MNN-Pocket-0.3B"
category: "language"
tasks: ["chat", "text-generation"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["zh", "en"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "约 300M"
context_length: ""
family: "MNN-Pocket"
base: ""
license: "Apache-2.0"
author: "淘宝（taobao-mnn）"
updated: "2026-12-04"
published: "2026-10"
paper: ""
link: "https://huggingface.co/taobao-mnn/MNN-Pocket-0.3B"
hf_id: "taobao-mnn/MNN-Pocket-0.3B"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "与阿里巴巴 MNN 推理栈协同设计的端侧小模型家族：0.3B 通用指令版，INT4(W4A16) QAT MNN 构建仅 173MB。Apache-2.0。"
tags: ["taobao", "mnn", "on-device", "small-model", "edge"]
---

# MNN-Pocket-0.3B

## Overview

MNN-Pocket 是淘宝与 **MNN 推理栈协同设计**的端侧小模型家族：0.3B 为通用指令版，**INT4（W4A16）QAT 的 MNN 构建仅 173MB**，面向手机级内存的本地 AI。

## 模型特点

- **协同设计**：模型与推理栈联合优化（QAT 直接产出 MNN 部署格式）。
- 173MB 超小足迹，离线可用。

## 局限性

- 300M 能力上限明确（简单指令/分类/续写）。
- MNN 栈外部署需自行转换。

## Links

- Hugging Face：https://huggingface.co/taobao-mnn/MNN-Pocket-0.3B
