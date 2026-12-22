---
name: "LLM-jp-Moshi-v1.1-base"
category: "speech"
tasks: ["audio-generation"]
modalities_in: ["audio"]
modalities_out: ["audio"]
languages: ["ja"]
domains: []
role: "chat"
architecture: "dense"
training_stage: ["sft"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "7.7B"
context_length: ""
family: "LLM-jp-Moshi"
base: "kyutai/moshiko-pytorch-bf16"
license: "Apache-2.0"
author: "LLM-JP"
updated: "2026-12-22"
published: "2026-11"
paper: "https://arxiv.org/abs/2410.00037"
link: "https://huggingface.co/llm-jp/llm-jp-moshi-v1.1-base"
hf_id: "llm-jp/llm-jp-moshi-v1.1-base"
downloads: 183
likes: 8
hf_last_modified: "2026-12-18T08:27:51.000Z"
note: "日语 full-duplex 语音对话模型：与 v1 同源的 J-CHAT 检查点出发，混合 LLM-jp 合成对话语料与 LLM-jp-Zoom1 实对话数据追加训练 2 epoch。"
tags: ["llm-jp", "moshi", "full-duplex", "speech-dialogue", "japanese"]
---

## Overview

LLM-jp-Moshi-v1.1-base 是 LLM-JP 的日语 **full-duplex 语音对话模型**（v1.1，2026-11 更新），基于 Kyutai Moshi 架构。与 v1 从**同一个 J-CHAT 事前训练检查点**出发，改用 **LLM-jp 独自构建的日语合成对话语料（15 话题，93,679 段训练对话）与 LLM-jp-Zoom1 真实对话数据混合追加训练 2 epoch**（第 2 epoch 学习率减半）。合成语音由 LLM-jp-Zoom1 微调版 FireRedTTS-2 生成，系统侧说话人参照语音取自 LLM-jp-Zoom1。模型卡自述为**试作阶段**，回应可能不自然。BF16 权重约 15.38 GB（约 7.7B），另存 `fp32` tag（30.75 GB）。token 器与 v1 相同（rinna/japanese-gpt2-medium 文本 + Mimi 语音 tokenizer）。

## 模型特点

- **Full-duplex**：边说边听边规划，日语全双工对话；可用 Kyutai 官方 moshi PyTorch 实现直接起服务（`pip install 'moshi<=0.2.2'`，`python -m moshi.server`）。
- **混合数据训练**：合成对话语料 + 真实对话（Zoom1 train split）混合，是比 v1 的关键变化；test split 不参训、只用于评测。
- **对照检查点已撤回**：同一起点曾发布仅合成数据微调的 `llm-jp-moshi-v1.1-base-synthetic-ft` 作对照（项目内评估两者接近，但日语全双工对话基准上对照模型较少抢话）；该合成专用检查点已被官方撤回，模型卡 2026-12-18 更新移除了相关引用。
- **教師对齐**：说话人级 ASR + CTC 对齐（`turnaligned_v1`）。
- 训练获 ABCI 3.0「开发加速利用」支援；感谢 Kyutai Labs 与 J-CHAT 数据集作者。

## 训练要点

- **起点**：LLM-jp-Moshi-v1 同源的 J-CHAT 事前训练检查点（基于 kyutai/moshiko-pytorch-bf16 的日语适配）。
- **追加训练**：合成对话语料（93,679 段，15 话题）+ LLM-jp-Zoom1 train split 混合，2 epoch，第 2 epoch 学习率减半；合成管线与训练方法细节计划后续公开（未证实）。

## 局限

试作阶段：可能产生不自然回应、错误信息、源自训练数据的偏见或不当发言；长对话与多样声学条件下的回应品质无保证。禁止用于冒充、诈骗等恶意目的。
