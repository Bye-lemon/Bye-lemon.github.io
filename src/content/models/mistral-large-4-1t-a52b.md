---
name: "Mistral Large 4 1T-A52B"
category: "multimodal"
tasks: ["chat", "reasoning", "code", "agent", "tool-use"]
modalities_in: ["text", "image"]
modalities_out: ["text"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "moe"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: ">1T"
params: "1T（激活 49B，含嵌入 52B）"
context_length: "1M"
family: "Mistral Large"
base: ""
license: "Mistral Ecosystem Open-Weight License"
author: "Mistral.ai"
updated: "2026-12-04"
published: "2026-12"
paper: "https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B/blob/main/assets/technical_report.pdf"
link: "https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B"
hf_id: "mistralai/Mistral-Large-4-1T-A52B"
collection_models: ["mistralai/Mistral-Large-4-1T-A52B", "mistralai/Mistral-Large-4-1T-A52B-NVFP4"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "Mistral 迄今最大模型：1T 原生多模态 MoE（128 路由专家/4 激活 + 1 共享），1M 上下文，内嵌 DSpark 投机解码头，视觉定位开源最强档。Mistral Ecosystem Open-Weight License（修改版 MIT，MaaS 需另签商业授权）。"
tags: ["mistral", "moe", "vision", "long-context", "speculative-decoding", "dspark"]
---

# Mistral Large 4 1T-A52B

## Overview

Mistral Large 4（代号 Le Chonk，API 名 `mistral-large-4`）是 Mistral 迄今最大的开放权重模型：1 万亿参数原生多模态 MoE，每 token 激活 49B（含嵌入与输出层 52B），在 Mistral 欧洲自有机房用 3,800 块 NVIDIA Grace Blackwell GPU 从零训练。单一权重统一指令遵循、推理、编码与 agentic 工作流，网络安全、金融、法律类任务尤其强，视觉定位自称超越闭源前沿。

## 模型特点

- **细粒度 MoE**：128 个路由专家（每 token 激活 4 个）+ 1 个共享专家；总参数 1T，激活 49B/token。
- **1M 上下文**，面向长文档与长程 agentic 负载。
- **原生多模态输入**：文本 + 图像输入、文本输出；Pixtral 式视觉编码器，原生处理可变图像尺寸与宽高比。
- **推理档位**：reasoning effort 三档 `low/medium/high`（默认 high），同一模型兼顾快速聊天与复杂 agentic。
- **多语言**：原生流利 160+ 语言，含欧盟全部官方语言。
- **嵌入式 DSpark 投机解码**：检查点自带 3 层密集 MLA 草稿头 + 循环 Markov 头，每块提议 3 token，官方测得最高 1.9x 吞吐（不改目标模型输出）；另有 NVFP4 量化检查点（Blackwell 目标）。

## 训练要点

- 从零训练（非合并/蒸馏自其他家权重），3,800 块 Grace Blackwell，欧洲数据中心。
- 训练后统一 instruct + reasoning + 函数调用能力于一套权重；严格 JSON schema 强制为原生能力。
- 官方基准（官方口径）：Artificial Analysis Coding Agent Index 48%（与开源榜首 GLM-5.3 持平，平均每任务省 47% token）；AA Intelligence Index v5 得分 26，西方开放权重最高，编程与网安子项突出（详细分项见博客）。

## 关键技术

- **DSpark 投机解码**：vLLM `--speculative-config '{"method":"dspark","num_speculative_tokens":3}'` 即可开启，SGLang 对应 `--speculative-algorithm DSPARK`。
- **视觉编码器**：Pixtral 风格可变分辨率，视觉定位（visual grounding）为开放权重 SOTA 档。
- **工具生态**：day-0 支持 vLLM/SGLang/transformers/llama.cpp；配套开源 CLI 编码助手 Mistral Vibe（内置该模型配置）。

## 局限性

- 1T 规模本地部署门槛极高（官方建议 8 卡 TP 起步，优先用 Mistral API）。
- 许可为 Mistral Ecosystem Open-Weight License（修改版 MIT）：商用可，但运营 MaaS 需与 Mistral 另签商业授权，非纯 OSI 许可。
- 官方长项集中在 agentic 编码与欧美语言场景；聚合智能分仍低于中国头部开源模型（AA Intelligence Index v5）。

## Links

- Hugging Face：https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B
- 发布博客：https://mistral.ai/news/mistral-large-4-oss/
- 技术报告：https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B/blob/main/assets/technical_report.pdf
