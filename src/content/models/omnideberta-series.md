---
name: "OmniDeBERTa Series"
category: "retrieval"
tasks: ["embedding"]
modalities_in: ["text", "image", "audio"]
modalities_out: ["text", "image", "audio"]
languages: ["en"]
domains: []
role: ""
architecture: "transformer"
training_stage: ["distillation"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "102M~300M（活跃 30M~115M）"
context_length: "8192（文本）；60s（音频）；256×256（图像）"
family: "OmniDeBERTa"
base: "EmbeddingGemma-2"
license: "Apache-2.0"
author: "Knowledgator"
updated: "2026-12-11"
published: ""
paper: "https://arxiv.org/abs/2612.11176"
link: "https://huggingface.co/collections/knowledgator/omnideberta"
hf_id: ""
hf_collection: "knowledgator/omnideberta"
collection_models: ["knowledgator/OmniDeBERTa-300M-A115M-Base", "knowledgator/OmniDeBERTa-300M-A115M-Embedder", "knowledgator/OmniDeBERTa-170M-A60M-Embedder", "knowledgator/OmniDeBERTa-100M-A30M-Embedder", "knowledgator/OmniDeBERTa-300M-A115M-Discriminator"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "单一 DeBERTa-v2 编码器替代模态塔：文本/图像 patch/音频帧共享全部注意力层，每层每模态一个 FFN expert（固定路由），每 token 过 115M 活跃参数。向量空间对齐教师 EmbeddingGemma-2，可直接与教师向量比对。旗舰 Embedder-300M：MTEB(eng,v2) 66.3（差教师 1.2），英文非 OCR 图像任务达教师 91.5% 且每图活跃参数 2.7× 更少。伴生 FlashDeBERTa 融合 GPU kernel。Apache-2.0。"
tags: ["embedding", "multimodal", "deberta", "efficient"]
---

## Overview

OmniDeBERTa 是 Knowledgator 的高效全模态嵌入系列：用一个 DeBERTa-v2 编码器同时嵌入英文文本、图像与语音，不建独立视觉/音频塔。文本 token、16×16 图像 patch 与 40ms 音频帧共享每一层注意力，每层为三种模态各设一个 FFN expert（固定路由）——每个 token 只经过自己模态的 115M 活跃参数（不含 32.8M 词表）。输出 768 维 L2 归一化向量，读自 `[EMBED]` token。

## 系列成员

| 模型 | 层数 | 总参数 | 活跃 | 用途 |
|---|---|---|---|---|
| OmniDeBERTa-300M-A115M-Base | 16 | 300M | 115M | 嵌入、图像描述、转写、分割 |
| OmniDeBERTa-300M-A115M-Embedder | 16 | 300M | 115M | 嵌入（Base 微调） |
| OmniDeBERTa-170M-A60M-Embedder | 8 | 168M | 58M | 嵌入（Embedder-300M 蒸馏） |
| OmniDeBERTa-100M-A30M-Embedder | 4 | 102M | 30M | 嵌入（Embedder-300M 蒸馏） |
| OmniDeBERTa-300M-A115M-Discriminator | 16 | 300M | 115M | replaced-token detection，供下游微调 |

## 模型特点

- **一个编码器三模态**：相对位置、注意力全共享；模态差异仅体现在每层 FFN expert 与输入接口（DeBERTa-v3 分词器 128,100 词 / 256 patch 2-D 相对位置 / 128-bin log-mel）。
- **向量与教师互通**：蒸馏自 EmbeddingGemma-2，向量活在教师空间，可直接比对教师向量——小模型索引可直接对接大教师检索。
- **效率**：旗舰 Embedder-300M 在 MTEB(eng, v2) 66.3（差教师 1.2 分）；MIEB 英文非 OCR 任务达教师 91.5% 而每图活跃参数少 2.7×；MAEB 英文语音任务差教师 1.2 分内。

## 训练要点

以 EmbeddingGemma-2 为教师蒸馏；170M/100M 两个小 Embedder 再由 Embedder-300M 逐级蒸馏（8 层 / 4 层）。bf16 权重。文本输入沿用教师 prompt（存于仓库，`prompt_name` 自动附加）；图像与音频无 prompt。

## 关键技术

- **模态塔消解**：用 per-modality FFN expert + 全共享注意力替代独立编码塔，是同代「单编码器全模态」路线的代表。
- **FlashDeBERTa**：配套融合 GPU kernel（github.com/Knowledgator/FlashDeBERTa）。
- **统一空间蒸馏**：学生向量对齐教师空间，跨尺度模型向量可互操作。
