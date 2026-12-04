---
name: "YuE2-3B"
category: "generation"
tasks: ["music", "audio-generation"]
modalities_in: ["text"]
modalities_out: ["audio"]
languages: ["en", "zh"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "3B"
context_length: ""
family: "YuE"
base: ""
license: "Model-Specific"
author: "m-a-p（Multimodal Art Projection 社区）"
updated: "2026-12-04"
published: "2026-11"
paper: ""
link: "https://huggingface.co/m-a-p/YuE2-3B"
hf_id: "m-a-p/YuE2-3B"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "开源音乐生成，歌曲质量对标 Suno v5/v6：歌词+风格提示→完整歌曲（人声+伴奏），乐谱可编辑；WildSongBench SongBench 均值 6.9632（best-of-8）超 Suno v5（6.8721）/v6（6.5562）。CC-BY-NC-4.0，非商用。"
tags: ["music-generation", "tts-adjacent", "song", "editable-score", "open-source-music"]
---

# YuE2-3B

## Overview

YuE2-3B 是 m-a-p 社区的开源音乐生成模型：歌词 + 风格提示 → 带人声与伴奏的完整歌曲，且**旋律与和弦可通过可编辑乐谱（score）塑形**。官方宣称歌曲质量与 Suno v5/v6 竞争；盲听竞技场（Music Arena）持续收集中。

## 模型特点

- **质量**：WildSongBench 上 SongBench 均值 **6.9632**（best-of-8），高于 Suno v5（6.8721）、Suno v6（6.5562）与 Suno v6 Wild（6.4195）——全部参评模型（含闭源）中最高（官方口径）。
- **可编辑乐谱**：生成后可改旋律/和弦再合成；配套 **SheetSage2** 乐谱理解模型（独立 arXiv）。
- 3B 规模，覆盖全曲生成、翻唱（Cover）、编辑（Edit）等工作流。

## 训练要点

- 卡片未披露数据配比；路线延续 YuE 系列的「LLM 生成音乐 token」范式。

## 关键技术

- **乐谱条件生成**：显式 score 作为中间表示，兼顾可控性与质量。

## 局限性

- **CC-BY-NC-4.0：非商用**。
- 最佳质量需 best-of-8 采样，推理成本高于单次生成。
- 人声歌词理解弱于专用 ASR 管道（生成质量主观性强）。

## Links

- Hugging Face：https://huggingface.co/m-a-p/YuE2-3B
- Demo：https://huggingface.co/spaces/m-a-p/YuE2
