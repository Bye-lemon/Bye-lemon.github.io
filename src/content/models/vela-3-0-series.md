---
name: "Vela 3.0 Series"
category: "decision"
tasks: ["classification", "moderation"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["en"]
domains: []
role: "application"
architecture: "encoder"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "0.15B~0.38B（vela3.1-pico 至 fast）"
context_length: "32K"
family: "Vela"
base: "dmis-lab/UltraBERT-380M"
license: "Apache-2.0"
author: "vLLM Semantic Router × KR Labs"
updated: "2026-12-04"
published: "2026-12"
paper: ""
link: "https://huggingface.co/collections/vllm-sr/vela-30"
hf_id: ""
hf_collection: "vllm-sr/vela-30"
collection_models: ["vllm-sr/vela3-fast", "vllm-sr/vela3-fast-vision", "vllm-sr/vela3-lite", "vllm-sr/vela3-mini", "vllm-sr/vela3-flash", "vllm-sr/vela3-turbo", "vllm-sr/vela3-studio", "vllm-sr/vela3.1-fast", "vllm-sr/vela3.1-pico-150m", "vllm-sr/vela3.1-pico-380m"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "决策模型/语义路由家族：UltraBERT encoder + 蒸馏决策骨干，单次编码前向输出决策、路由信号与命名 span（实体/关系/PII/幻觉证据），无生成文本；vela3-fast Decision Index 50.36 为 ≤500M 公开最高。Apache-2.0。"
tags: ["vela", "decision-model", "semantic-router", "encoder", "zero-shot-classification", "pii-detection"]
---

# Vela 3.0 Series

## Overview

Vela 3.0 是 vLLM Semantic Router 与 KR Labs 合作的决策模型（Decision Model）家族：问题即一次编码器前向，直接输出**决策（Choice / Yes-No）、路由信号与命名 span**（实体、关系、个人数据、无依据声明、证据），带概率与字符偏移，全程无生成文本。旗舰 vela3-fast（0.38B，UltraBERT-380M 微调 + 蒸馏决策骨干）在公开 Decision Index 上获 50.36，为 ≤500M 模型最高。

## 模型特点

- **单次编码前向即决策**：200 token 决策延迟 14ms；English，最长 32K token。
- **vela3-fast**：0.38B 决策骨干（UltraBERT-380M 微调，决策来自自蒸馏骨干而非 d3），门控适配器覆盖 span/实体/关系/证据/路由信号；整机 1.65B / 6.6GB。
- **家族成员**（10 个）：vela3-fast / fast-vision / lite / mini / flash / turbo / studio，及 vela3.1-fast / pico-150m / pico-380m。
- **Apache-2.0**，覆盖 generation 路由、零样本分类、NER、关系抽取、PII 检测、幻觉检测、内容安全。

## 训练要点

- 决策骨干蒸馏自 d3 决策模型；gated adapters 叠加于骨干之上，按任务开关。
- 官方基准（团队自跑，公开 index edition 0.3）：vela3-fast Decision Index 50.36，次位 Amber 0.4B 49.74、GLiClass v4 Edge (0.4B) 47.49；Tools & Automation 项超 GLiClass v4 Edge 15.6 分；路由信号 24 个公开测试文件 13 胜 Vela 2.0；零分类 GLiFormer 13 集 74.4，超 GLiFormer-base（264M）72.36 与 Qwen3.5-9B 71.4。

## 关键技术

- **Encoder-only 决策范式**：把「判断是否/选哪个/指出哪段」统一为编码任务，确定性输出、无采样幻觉，延迟比生成式低一个量级。
- **门控适配器**：span/实体/关系/证据/路由信号按需挂载，主干保持轻量。

## 局限性

- 仅英文。
- 输出类型限 Choice / Yes-No / Span，不支持开放式生成与推理链。
- 官方评测由团队自跑（公开 index 但未独立复现）。

## Links

- Collection：https://huggingface.co/collections/vllm-sr/vela-30
