---
name: "LLM-jp-4.2 Series"
category: "language"
tasks: ["reasoning", "code", "instruction", "chat", "agent"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["ja", "en"]
domains: []
role: "chat"
architecture: "dense"
training_stage: ["pretrained", "sft", "dpo", "rlhf", "distillation"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "8.59B（另规划 33B dense / 32B-A3B MoE）"
context_length: "65536"
family: "LLM-jp"
base: ""
license: "Apache-2.0"
author: "LLM-jp（NII 国立情報学研究所）"
updated: "2026-12-26"
published: "2026-12"
paper: ""
link: "https://huggingface.co/collections/llm-jp/llm-jp-42-models"
hf_id: ""
hf_collection: "llm-jp/llm-jp-42-models"
collection_models: ["llm-jp/llm-jp-4.2-8b-thinking", "llm-jp/llm-jp-4.2-8b-thinking-FP8", "llm-jp/llm-jp-4.2-8b-thinking-GGUF", "llm-jp/llm-jp-4.2-8b-thinking-eagle3"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "LLM-jp 4 系列新一代（2026-12）：4.2-8b-thinking 与 4.1-8b-thinking 共享预训练检查点，靠后训练五件套（SFT+DPO+专家RL+模型合并+MOPD 多教师蒸馏）把总分从 55.45 拉到 67.14（agent +19.89、推理 +15.85），整体持平 Qwen3.5-9B 的 67.02。11.7T token 预训练，Harmony 响应格式。33B/32B-A3B 档位已公布规格、尚未发布。本条目替换 LLM-jp-4 Series。Apache-2.0。"
tags: ["llm-jp", "japanese", "thinking", "reasoning", "harmony", "mopd", "distillation", "apache-2.0"]
---

# LLM-jp-4.2 Series

## Overview

LLM-jp-4.2 是 LLM-jp（NII）2026-12 发布的日语 LLM 新一代，替换 LLM-jp-4 系列（本站旧条目已移除）。系列规划三档：8B dense、33B dense、32B-A3B MoE；**当前已发布 8B thinking**（含 FP8 / GGUF / eagle3 草稿变体），33B 与 32B-A3B 已公布规格、权重尚未放出。

## 系列成员

| 模型 | 参数量 | 层数 / hidden | 状态 |
| --- | --- | --- | --- |
| llm-jp-4.2-8b-thinking | 8.59B | 32 / 4,096 | 已发布（BF16 + FP8 + GGUF + eagle3 投机草稿） |
| llm-jp-4.2-33b-thinking | 33.2B | 64 / 5,120 | 规格已公布，未发布 |
| llm-jp-4.2-32b-a3b-thinking | 32.1B / 激活 3.83B | 32 / 2,560，128 路由专家激活 8 | 规格已公布，未发布 |

全系列：上下文 65,536，词表 llm-jp-tokenizer v4.0（Unigram byte-fallback），Harmony 响应格式，Apache-2.0。

## llm-jp-4.2-8b-thinking 详解

与 llm-jp-4.1-8b-thinking **共享同一个预训练检查点**，升级全部来自 post-training——官方五类基准总分从 55.45 提升到 **67.14**（+11.69），整体与 Qwen3.5-9B 的 67.02 持平（指令跟随更高、推理略低）。

- **训练量**：pre-training + mid-training 共 11.7T token；语料公开（llm-jp-corpus-v4.1 / midtraining-v2，少数部分因许可未公开）。
- **Post-training 五件套**：SFT → DPO → 面向专用专家的 RL → 模型合并 → **MOPD（multi-teacher on-policy distillation，多教师在线蒸馏）**；SFT / DPO / RL 数据集全部公开。
- **Harmony 格式**：chat template 兼容 OpenAI Harmony response format，支持 `reasoning_effort`（high 档为官方评测配置）与 `reasoning_history`；tokenizer 与 `openai-harmony` 库不兼容，必须用模型自带 tokenizer。
- **代码能力**：README 标注 C/C++/C#/Go/Java/JS/Lua/PHP/Python/Ruby/Rust/Scala/TS。

## 评估（官方口径，8B thinking）

五类基准（知识 / 推理 / 代码 / 指令跟随 / agent），0–100 分：

| 模型 | 总分 |
| --- | ---: |
| **llm-jp-4.2-8b-thinking** | **67.14** |
| llm-jp-4.1-8b-thinking（同检查点） | 55.45 |
| Qwen3.5-9B | 67.02 |

提升最大：agent +19.89、推理 +15.85。agent 基准含 Terminal-Bench 2.1 / SWE-bench Verified / BFCL V4；推理含 GPQA Diamond / AIME 2024–2026 / MATH-500 等。

## 局限

- 研究用模型，非生产就绪；仍可能输出不准确或不恰当内容。
- 33B / 32B-A3B 档尚未发布，需要大模型的场景暂只能回退旧代（官方不再推荐）。

## Links

- Collection：https://huggingface.co/collections/llm-jp/llm-jp-42-models
- 主模型：https://huggingface.co/llm-jp/llm-jp-4.2-8b-thinking
- 技术博客（日语）：https://llmc.nii.ac.jp/llm-jp/blog/llm-jp-4-2-8b/
- Cookbook：https://github.com/llm-jp/llm-jp-4-cookbook
- 前代（已替换）：https://huggingface.co/collections/llm-jp/llm-jp-4-models
