---
name: "MetaEncoder v1"
category: "decision"
tasks: ["embedding", "rerank", "classification", "retrieval"]
modalities_in: ["text", "image", "video"]
modalities_out: ["text"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "未公开（单卡 80GB 可跑 BF16）"
context_length: ""
family: "MetaEncoder"
base: ""
license: "Apache-2.0"
author: "Meta（facebook）"
updated: "2026-12-04"
published: "2026-11"
paper: ""
link: "https://huggingface.co/facebook/meta-encoder-v1"
hf_id: "facebook/meta-encoder-v1"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "Meta 统一编码器：encode（6656 维 L2 归一化、指令条件多模态嵌入）/ retrieve（跨语料排序）/ decide（Jev 式状态问答，输出答案+概率）三调用合一；transformers>=5.15（muse_glimmer），单张 80GB GPU 可跑。Apache-2.0。"
tags: ["meta", "embedding", "multimodal-embedding", "jev", "decision", "retrieval"]
---

# MetaEncoder v1

## Overview

MetaEncoder v1 是 Meta 的统一编码器：单一模型提供三个调用——`encode`（把文本/图像/视频嵌入为 **6656 维 L2 归一化向量**，支持指令条件，同一输入在不同指令下嵌入不同）、`retrieve`（查询对语料排序）、`decide`（回答 **Jev 式状态问题**，返回答案与概率）。面向存储/聚类/比较、跨模态检索与决策问答三类负载。

## 模型特点

- **三调用统一**：嵌入、检索、Jev 式决策共用一个 backbone；封装器自动按训练时的 prompt 格式书写全部提示。
- **多模态条目**：item 可以是字符串、PIL 图像，或含 `text`/`image`/`images`/`video`（帧列表）+ `instruction` 的 dict。
- **指令条件嵌入**：查询与文档通常使用不同指令（如 "Represent the given image." vs "Find a document image that matches the given query."）。
- 部署轻：transformers ≥5.15（首发 muse_glimmer），单张 80GB GPU 可跑 BF16。

## 训练要点

- 卡片未披露规模与训练配比；统一的 prompt 格式是训练的一部分（模型期望固定版式）。

## 关键技术

- **Jev 式 decide**：对给定 state（可含图像/视频）回答是非/选择类问题并输出概率——与 Jev 决策模型同口径。
- **多模态统一嵌入空间**：文本、图像、视频帧在同一空间可比。

## 局限性

- 模型规模、参数量与训练细节未公开（未证实）。
- 依赖较新的 transformers（muse_glimmer，≥5.15），生态兼容性窄。
- 深度生成任务非其定位。

## Links

- Hugging Face：https://huggingface.co/facebook/meta-encoder-v1
