---
name: "Nanbeige4.3-33B"
category: "language"
tasks: ["chat", "reasoning", "code", "agent", "tool-use"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["zh", "en"]
domains: []
role: "application"
architecture: "moe"
training_stage: ["pretrained", "sft", "rlhf"]
access: "open-weights"
status: "stable"
size_class: "10-100B"
params: "33B"
context_length: ""
family: "Nanbeige"
base: ""
license: "Apache-2.0"
author: "Nanbeige（南洋理工等）"
updated: "2026-12-04"
published: "2026-12"
paper: ""
link: "https://huggingface.co/Nanbeige/Nanbeige4.3-33B"
hf_id: "Nanbeige/Nanbeige4.3-33B"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "Nanbeige4.3 系列旗舰教师模型：~30B 档开源 agentic SOTA，主打复杂编码与专业协作；Terminal-Bench 2.1 80.9 大幅领先 Qwen3.8-27B（73.0）；其学生模型 Nanbeige4.3-3B 已发布（OPD 蒸馏），41 项基准全超 ≤4B 对手。Apache-2.0。"
tags: ["nanbeige", "agentic", "coding", "teacher-model", "distillation"]
---

# Nanbeige4.3-33B

## Overview

Nanbeige4.3-33B 是 Nanbeige4.3 系列的旗舰**教师模型**：~30B 参数档开源模型中 agentic 性能 SOTA（官方口径），擅长复杂编码与专业协作任务。其战略定位是先建高容量教师 agent，再把 agentic 能力蒸馏进小模型（4.3-3B 已在路线图上）。与 Nanbeige4.2-3B 并存（后者为上一代小模型）。

## 模型特点

- **Agentic 编码**：Terminal-Bench 2.1 **80.9**（Qwen3.8-27B 73.0、Muse-Glimmer-30B 61.8、Gemma4-31B 47.2）；Terminal-Bench 4.0 23.8（对比组 6.3/1.6/0.0）；DeepSWE 65.5（对比最高 42.5）。
- **专业协作**：AutomationBench 54.2（对比最高 38.3）、GDPval 84.8、Claw-Eval pass^3 78.3、DeepPlanning 63.3；YC-bench（创业模拟）终值 $1,025,437（对比组最高 $641,290）。
- **推理**：GPQA Diamond 等推理项同档领先（最高思考档位评测，同管线对比）。

## 训练要点

- 官方未披露训练数据配比；明确「教师先行、蒸馏随后」的路线——4.3-3B 小模型将由本模型蒸馏。
- 全部基准在统一推理超参与 harness 下对比（最高 thinking effort），对比集为同期 30B 档旗舰。

## 关键技术

- 以**蒸馏源**为首要设计约束的教师模型训练：除能力外还注重 agentic 行为模式的可迁移性。

## 局限性

- 33B dense 级部署成本高于 MoE 同档。
- 官方基准均为自评口径（同管线），缺第三方复现。
- 学生模型 4.3-3B（OPD 蒸馏）已发布，见长程能力跨规模迁移效果。

## Links

- Hugging Face：https://huggingface.co/Nanbeige/Nanbeige4.3-33B
- 学生模型：Nanbeige4.3-3B（见本站条目）
