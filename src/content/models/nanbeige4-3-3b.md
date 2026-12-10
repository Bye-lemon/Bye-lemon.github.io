---
name: "Nanbeige4.3-3B"
category: "language"
tasks: ["chat", "reasoning", "code", "agent", "tool-use"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["zh", "en"]
domains: []
role: "application"
architecture: "dense"
training_stage: ["pretrained", "sft", "distillation", "rlhf"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "3B"
context_length: "512K"
family: "Nanbeige"
base: "Nanbeige4.2-3B"
license: "Apache-2.0"
author: "Nanbeige（南洋理工等）"
updated: "2026-12-09"
published: "2026-12"
paper: ""
link: "https://huggingface.co/Nanbeige/Nanbeige4.3-3B"
hf_id: "Nanbeige/Nanbeige4.3-3B"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "Nanbeige4.3-3B 是由 Nanbeige4.3-33B 教师模型经 On-Policy Distillation（OPD）蒸馏的 3B 紧凑 agentic 模型：41 项基准全超 ≤4B 对手，均分压过 9B–15B 大模型；Looped Transformer 架构、512K 上下文、支持 Non-Thinking 快速模式。Apache-2.0。"
tags: ["nanbeige", "agentic", "distillation", "on-policy-distillation", "looped-transformer", "local-agent", "coding"]
---

# Nanbeige4.3-3B

## Overview

Nanbeige4.3-3B 是 Nanbeige4.3 系列的 3B 紧凑 agentic 模型，基于 Nanbeige4.2-3B 构建，采用 **Looped Transformer** 架构（3B 非嵌入参数）。通过 **On-Policy Distillation（OPD）** 从 [Nanbeige4.3-33B](nanbeige4-3-33b.md) 教师模型迁移长程 agentic 能力，在 41 项基准上全面超越所有 ≤4B 对手，并在总分上领先 9B–15B 级大模型。支持 Non-Thinking 快速模式，适配本地低延迟工作流。

## 模型特点

- **跨规模性能**：41 项基准（编码、工具使用、专业办公、深度研究、推理）全面超越 ≤4B 对手，均分 50.67 对 Spark-X2.6-4B 39.25；总分领先 Qwen3.5-9B（30.72）、MiniCPM5-15B-A2.5B（39.19）。
- **硬任务突破**：DeepSWE 21.24、Terminal-Bench 4.1 12.15、OfficeQA-Pro v2 25.56——同档与中档对手基本在零分附近停滞。
- **跨 harness 泛化**：CodeBuddy Code / DeepSeek Harness / Claude Code 全部基准-harness 组合第一，即插即用。
- **Non-Thinking 模式**：`enable_thinking=False` 低延迟直出，19 项专业/深研基准均分仍高于所有 thinking 模式的 ≤4B 对手（32.96 vs 31.89）。
- **512K 上下文**：最长 524,288 token，适配长程代码库与多轮 agent 轨迹。

## 训练要点

- **SFT → OPD → RL** 三阶段：OPD 位于 SFT 与 RL 之间，为 RL 提供强初始化。
- **能力感知数据筛选**：在 assistant-turn 边界切分多轮轨迹，混合 thinking / non-thinking 上下文格式（Hybrid-Thinking Mixing），上采样工具错误与重复循环的失败恢复样本；judge 过滤保留「教师强、学生弱」的历史，并缓存教师参考回复。
- **奖励加权 OPD 目标**：学生对每条筛选历史在线生成新回复，从两个耦合信号学习——冻结 33B 教师的 token 级 reverse-KL 优势（细粒度对齐）+ 相对教师参考的 batch 归一化回复权重（聚焦薄弱回复）。
- 推理超参分场景：agentic/tool-use T=1.0 top_p=0.95 max 65,536；推理/对话 T=0.6 top_p=0.95 max 131,072。

## 关键技术

- **On-Policy Distillation（OPD）**：在 SFT 与 RL 之间插入的跨规模蒸馏阶段——学生在自己的策略分布上生成回复（on-policy），而非仅模仿教师离线输出；token 级 reverse-KL 与回复级奖励加权结合，缩小 33B→3B 的跨规模能力差距。
- **Looped Transformer**：3B 非嵌入参数下的循环架构，配合 512K 上下文。
- 可配置 chat template：`enable_thinking` 控制思考开关，`preserve_thinking` 控制多轮思考保留（工具使用建议 True），`tool_call_format="xml"` 工具调用最佳。

## 局限性

- 官方基准均为自评口径（同管线、同 harness 对比集），缺第三方复现。
- GDPval、AIME 2026 等个别项被 MiniCPM5-15B-A2.5B 反超，非全面碾压。
- 3B 规模的非思考模式在部分办公基准（WorkBuddy、JobBench-easy）低于 Spark-X2.6-4B。

## Links

- Hugging Face：https://huggingface.co/Nanbeige/Nanbeige4.3-3B
- 教师模型：Nanbeige4.3-33B（见本站条目）
- GGUF 量化版：https://huggingface.co/Nanbeige/Nanbeige4.3-3B-GGUF
