---
name: "LLM-jp-4.2-8B-thinking"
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
params: "8.59B（embedding 805M + non-embedding 7.78B）"
context_length: "65536"
family: "LLM-jp"
base: "llm-jp-4.2 同系列预训练检查点（与 llm-jp-4.1-8b-thinking 共享）"
license: "Apache-2.0"
author: "LLM-jp（NII 国立情報学研究所）"
updated: "2026-12-26"
published: "2026-12"
paper: ""
link: "https://huggingface.co/llm-jp/llm-jp-4.2-8b-thinking"
hf_id: "llm-jp/llm-jp-4.2-8b-thinking"
downloads: 82
likes: 14
hf_last_modified: "2026-12-25T01:56:40.000Z"
note: "LLM-jp 4.2 系列 8B 思考档：与 4.1-8b-thinking 共享预训练检查点，靠后训练把总分从 55.45 拉到 67.14（agent +19.89、推理 +15.85），整体持平 Qwen3.5-9B 的 67.02。32 层 dense，65,536 上下文，Harmony 响应格式（llm-jp-harmony）。11.7T token 预训练，SFT+DPO+专家 RL+模型合并+MOPD 多教师蒸馏。Apache-2.0。"
tags: ["llm-jp", "japanese", "thinking", "reasoning", "harmony", "mopd", "distillation", "apache-2.0"]
---

# LLM-jp-4.2-8B-thinking

## Overview

LLM-jp-4.2-8B-thinking 是 LLM-jp（NII）2026-12 发布的 **8B 思考档日语 LLM**，属 LLM-jp-4.2 系列（同系列还有 33B dense 与 32B-A3B MoE）。关键点：它与 llm-jp-4.1-8b-thinking **共享同一个预训练检查点**，升级全部来自 post-training——官方五类基准总分从 55.45 提升到 **67.14**（+11.69），整体与 Qwen3.5-9B 的 67.02 持平（指令跟随更高、推理略低）。

## 模型特点

- **架构**：dense Transformer，32 层，hidden 4,096，32 头，上下文 65,536；总参数 8.59B（embedding 805M + non-embedding 7.78B）。
- **Harmony 响应格式**：chat template 兼容 OpenAI Harmony response format（llm-jp-harmony），支持 `reasoning_effort`（high 档为官方评测配置）与 `reasoning_history` 等字段；注意 tokenizer 与 `openai-harmony` 库不兼容，必须用模型自带 tokenizer。
- **Tokenizer**：Unigram byte-fallback，词表来自 llm-jp-tokenizer v4.0。
- **代码能力强**：README 标注编程语言覆盖 C/C++/C#/Go/Java/JS/Lua/PHP/Python/Ruby/Rust/Scala/TS。

## 训练要点

- **预训练 + mid-training**：共 11.7T token；语料公开（llm-jp-corpus-v4.1 预训练 / llm-jp-corpus-midtraining-v2），少数部分因许可未公开。
- **Post-training 五件套**：SFT → DPO → 面向专用专家的 RL → 模型合并 → **MOPD（multi-teacher on-policy distillation，多教师在线蒸馏）**。SFT / DPO / RL 数据集全部公开。
- 与 4.1-8b-thinking 同检查点、仅后训练不同，是观察 post-training 增量的干净对照。

## 评估（官方口径）

五类基准（知识 / 推理 / 代码 / 指令跟随 / agent），0–100 分：

| 模型 | 总分 |
| --- | ---: |
| **llm-jp-4.2-8b-thinking** | **67.14** |
| llm-jp-4.1-8b-thinking（同检查点） | 55.45 |
| Qwen3.5-9B | 67.02 |

- 提升最大的两类：agent +19.89、推理 +15.85。
- 相对 Qwen3.5-9B：指令跟随更高，推理更低。
- Agent 基准含 Terminal-Bench 2.1 / SWE-bench Verified / BFCL V4；推理含 GPQA Diamond / AIME 2024–2026 / MATH-500 等。

## 局限

- 研究用模型，非生产就绪；仍可能输出不准确或不恰当内容。
- 仅 8B 档位 + 65,536 上下文，长上下文与超大模型场景请看同系列 33B / 32B-A3B。

## Links

- Hugging Face：https://huggingface.co/llm-jp/llm-jp-4.2-8b-thinking
- 系列 Collection：https://huggingface.co/collections/llm-jp/llm-jp-42-models
- 技术博客（日语）：https://llmc.nii.ac.jp/llm-jp/blog/llm-jp-4-2-8b/
- Cookbook：https://github.com/llm-jp/llm-jp-4-cookbook
