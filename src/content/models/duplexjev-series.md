---
name: "DuplexJev Series"
category: "decision"
tasks: ["asr", "classification", "reasoning"]
modalities_in: ["audio", "text"]
modalities_out: ["text"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained", "sft", "rlhf"]
access: "open-weights"
status: "stable"
size_class: "<1B~10-100B"
params: "4.2B（4B 系）/ 32B"
context_length: ""
family: "DuplexJev"
base: "Qwen3-4B / Qwen3-32B + Qwen3-ASR-0.6B"
license: "Model-Specific"
author: "adventists-ai / BitKnight"
updated: "2026-12-04"
published: "2026-11"
paper: "https://arxiv.org/abs/2610.02638"
link: "https://huggingface.co/collections/adventists-ai/duplexjev"
hf_id: ""
hf_collection: "adventists-ai/duplexjev"
collection_models: ["BitKnight/DuplexJev", "BitKnight/DuplexJev-Vision", "adventists-ai/DuplexJev-4B-Para", "adventists-ai/DuplexJev-4B-Para-LiveTurn", "adventists-ai/DuplexJev-4B-Stress", "adventists-ai/DuplexJev-32B-Para", "adventists-ai/DuplexJev-32B-Vision", "adventists-ai/DuplexJev-32B-Stress"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "全双工语音决策模型家族：Qwen3-ASR-0.6B 编码器 + Qwen3（4B/32B），4.2B 版约 10GB 显存；Para（对话）、Vision（视觉）、Stress（压力/情绪）、LiveTurn（话轮转换：判断用户说完没，4B 比肩 32B）；v1.4 全片长音频「听完整段」。论文 arXiv:2610.02638，专用 vLLM 插件。CC-BY-NC-4.0。"
tags: ["duplexjev", "full-duplex", "speech", "turn-taking", "decision", "jev", "emotion"]
---

# DuplexJev Series

## Overview

DuplexJev 是 adventists-ai / BitKnight 的**全双工语音决策模型**家族（论文 arXiv:2610.02638）：边听边说的话音交互中做 Jev 式决策——何时接话、对方情绪与压力如何、该做何回应。架构为 **Qwen3-ASR-0.6B 音频编码器 + connector + Qwen3-4B/32B**（4B 系共 4.2B 参数，约 10GB 显存），需专用 `duplexjev-vllm` 插件。

## 成员一览

- **DuplexJev-4B-Para / 32B-Para**：主对话模型。v1.4（2026-11-04）用完整数据配比一次重训（含日语、情绪语料、转写修正），并开启**全片长音频**（Qwen3-ASR 编码器实为 6.5 token/s，`audio_full_length: true`）——「听完整个片段」再决策。
- **DuplexJev-4B-Para-LiveTurn**：话轮转换特化——判断「用户是否说完」，以上一条助手消息为上下文、在短停顿后即时决策；4B 的接话时机判断比肩 32B。
- **DuplexJev-4B/32B-Stress**：压力识别变体。
- **DuplexJev-Vision / 32B-Vision**（BitKnight）：加入视觉通道的全双工版本。

## 训练要点

- v1.4 改为「一次重训」而非在 v1.3 上叠加阶段，避免多阶段漂移；旧版以 revision 保留（v1.0~v1.3）。

## 关键技术

- **全双工话轮决策**：end-of-turn 判定作为显式可学习决策，是小模型接话自然的核心。
- 音频 token 速率修正（6.5 vs 6.25 token/s）对齐真实时长。

## 局限性

- CC-BY-NC-4.0：非商用。
- 依赖专用 vLLM 插件（duplexjev-vllm ≥0.4），生态绑定。
- 情绪/压力判断的跨文化泛化未验证。

## Links

- Collection：https://huggingface.co/collections/adventists-ai/duplexjev
- 论文：https://arxiv.org/abs/2610.02638
- 代码：https://github.com/adventists-ai/duplexjev
