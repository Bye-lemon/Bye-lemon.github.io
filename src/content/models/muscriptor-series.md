---
name: "MuScriptor Series"
category: "speech"
tasks: ["music"]
modalities_in: ["audio"]
modalities_out: ["text"]
languages: ["en"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: ""
params: ""
context_length: ""
family: "MuScriptor"
base: ""
license: "Model-Specific"
author: "MuScriptor"
updated: "2026-12-04"
published: "2026-10"
paper: ""
link: "https://huggingface.co/collections/MuScriptor/muscriptor-checkpoints"
hf_id: ""
hf_collection: "MuScriptor/muscriptor-checkpoints"
collection_models: ["MuScriptor/muscriptor-large", "MuScriptor/muscriptor-medium", "MuScriptor/muscriptor-small"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "音乐记谱（audio→score）模型家族：large / medium / small 三档检查点。CC-BY-NC-4.0 非商用。"
tags: ["music-transcription", "audio-to-score", "mir"]
---

# MuScriptor Series

## Overview

MuScriptor 是**音乐转谱**模型家族：把音频转写成乐谱（audio → score），提供 large / medium / small 三档检查点，覆盖不同精度/成本需求。

## 模型特点

- 三档规格；专注于自动记谱（AMT）单任务。

## 局限性

- CC-BY-NC-4.0：非商用。
- 参数量与训练数据未公开（未证实）；多乐器/复音上限见卡片。

## Links

- Collection：https://huggingface.co/collections/MuScriptor/muscriptor-checkpoints
