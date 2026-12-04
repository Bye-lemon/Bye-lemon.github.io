---
name: "Haru-4B"
category: "speech"
tasks: ["asr", "tts"]
modalities_in: ["audio", "text"]
modalities_out: ["audio", "text"]
languages: ["multilingual"]
domains: []
role: "backbone"
architecture: "hybrid"
training_stage: ["pretrained"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "4B"
context_length: ""
family: "Haru / Melte"
base: ""
license: "Apache-2.0"
author: "higurashi-ai（独立研究员）"
updated: "2026-12-04"
published: "2026-11"
paper: ""
link: "https://huggingface.co/higurashi-ai/Haru-4B"
hf_id: "higurashi-ai/Haru-4B"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "独立研究员作品：低延迟多语言全双工连续口语对话基座——像打电话一样同时听和说；7.5Hz（每 133ms 一帧），用户音频/模型音频/模型文本求和进 LM 单一位置；64 维音频潜变量 + MLP 头 MeanFlow 单步采样（无独立音频 transformer、无离散音频 token）；文本卡定角色、参考音频定音色；9 语言。权重 Apache-2.0 / 代码 MIT，研究发布。"
tags: ["independent-research", "full-duplex", "speech", "meanflow", "latent-audio", "multilingual"]
---

# Haru-4B

## Overview

Haru-4B 是独立研究员（higurashi-ai / Melte）的**低延迟多语言全双工连续口语对话基座模型**：像打电话一样同时听与说。这是预训练基座，面向研究发布。

## 模型特点

- **原生全双工 7.5Hz**：每 133ms 模型接收一帧用户音频，同时产出一帧自己的音频与文本；三类信号求和进语言模型的**单一位置**，听说互不等待。
- **连续音频、单步采样**：音频为每帧 64 维潜变量；小 MLP 头用 **MeanFlow** 从隐藏态单步产出——无独立音频 transformer、无离散音频 token。
- **角色与音色控制**：文本卡（character card）设定角色，短参考音频设定嗓音。
- **9 语言**：英/西/葡/德/法/中/日/俄/韩。

## 训练要点

- 端到端连续建模（非级联 ASR→LM→TTS）；训练细节见技术博客（blog.higurashi.ai/melte/haru4b/）。

## 模型家族

- **Haru-122B-A10B-Preview**（2026-12）：122B MoE 旗舰版，继续预训练自 Qwen3.5-122B-A10B，同构 7.5Hz 帧布局，BF16 约 247GB / NVFP4 单卡 Blackwell / GGUF。见 `haru-122b-a10b-preview`。

## 关键技术

- **单位置多模态求和**：用户音频 + 模型音频 + 模型文本共享 LM 一个位置，实现真正的同时听说。
- **MeanFlow 单步音频解码**：以扩散蒸馏的单步生成替代声码器/离散 token 两段式。

## 局限性

- 研究基座：无指令微调版（需自行后训练）。
- 单人项目：维护与文档有限。
- 长会话稳定性、噪声鲁棒性未系统验证。

## Links

- Hugging Face：https://huggingface.co/higrashi-ai/Haru-4B
- 代码：https://github.com/higurashi-ai/Haru
- 技术博客：https://blog.higurashi.ai/melte/haru4b/
