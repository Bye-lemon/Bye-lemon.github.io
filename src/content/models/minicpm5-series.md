---
name: "MiniCPM5 Series"
category: "language"
tasks: ["chat", "text-generation", "reasoning", "code", "math", "agent", "tool-use"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["en", "zh"]
domains: []
role: "chat"
architecture: "moe"
training_stage: ["pretrained", "sft", "rlhf", "distillation"]
access: "open-weights"
status: "stable"
size_class: "10-100B"
params: "1B / 2B dense；15B-A2.5B MoE（15B 总参 / 2.5B 激活）"
context_length: "524K（15B-A2.5B）"
family: "MiniCPM"
base: ""
license: "Apache-2.0"
author: "面壁智能"
updated: "2026-12-04"
published: "2026-09"
paper: "https://arxiv.org/abs/2506.07900"
link: "https://huggingface.co/collections/openbmb/minicpm5-15b-a25b-6b0e2547ec9bf46cd9177b10"
hf_id: ""
hf_collection: "openbmb/minicpm5-15b-a25b-6b0e2547ec9bf46cd9177b10"
collection_models: ["openbmb/MiniCPM5-15B-A2.5B", "openbmb/MiniCPM5-15B-A2.5B-Base", "openbmb/MiniCPM5-15B-A2.5B-Midtrain", "openbmb/MiniCPM5-15B-A2.5B-SFT", "openbmb/MiniCPM5-15B-A2.5B-GGUF", "openbmb/MiniCPM5-15B-A2.5B-GPTQ", "openbmb/MiniCPM5-15B-A2.5B-MLX", "openbmb/MiniCPM5-15B-A2.5B-LiteRT", "openbmb/MiniCPM5-15B-A2.5B-DSpark", "openbmb/MiniCPM5-15B-A2.5B-DSpark-GGUF", "openbmb/MiniCPM5-15B-A2.5B-Q3_gud-LCO-GGUF", "openbmb/MiniCPM5-15B-A2.5B-Q4_K_M-LCO-GGUF", "openbmb/MiniCPM5-15B-A2.5B-Demo"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "面壁智能 MiniCPM5 系列端侧旗舰：2026-12-03 新增 15B-A2.5B MoE（160 路由专家 top-16+1 共享，原生 512K 上下文），主打 on-device agent——iPhone 18 Pro Max 上 52 tok/s、约 3GB 内存 30 tok/s，官方认证 CMO 2026 金牌（123/126）、自评 IMO 2026 32 分过金线；后训练走 JustRL-II 长程 RL + 22 教师 MOPD 合并。系列另有 1B/2B dense 线（原 minicpm5 collection 已更名 minicpm5-1b-2b），均 Apache-2.0，全套 Base/Midtrain/SFT 检查点与 GGUF/MLX/GPTQ/DSpark/LiteRT 衍生格式。"
tags: ["openbmb", "minicpm", "moe", "on-device", "edge-ai", "agent", "long-context", "tool-calling"]
---

## Overview

MiniCPM5 是面壁智能的端侧模型系列。系列最初于 2026-09 发布 **MiniCPM5-1B / 2B** 两条 dense 线，2026-12-03 新增旗舰 **MiniCPM5-15B-A2.5B**——一个为本地 agent 设计的稀疏 MoE 模型：15B 总参 / 2.5B 激活，手机上跑完整 agent 工作流，数据不出设备。官方对标口径下，15B-A2.5B 以不到 Qwen3.6-35B-A3B 一半的参数量在其 36 项对比基准中的 22 项取得 MoE 组第一，AA-Index 得分 11、列 20B 以下第一；并成为首个达到 IMO 金牌水平的端侧模型（CMO 2026 决赛官方金牌 123/126；IMO 2026 自评 32 分，金线 29）。原 `openbmb/minicpm5` collection 已更名拆分：dense 线现归 `minicpm5-1b-2b`，15B 线独立为新 collection（即本条目 link）。技术报告 arXiv:2506.07900；UltraData 分层数据管理实践见 arXiv:2602.09003。

## 模型特点

- **15B-A2.5B（MoE 旗舰）**：28 层，hidden 2,048，vocab 130,560，原生上下文 524,288；Gated Attention GQA（32 Q / 2 KV，head dim 128）；第 0 层 dense MLP（intermediate 8,192），1–27 层 MoE：160 路由专家、每 token 激活 16 路由 + 1 共享，expert intermediate 512。
- **端侧速度**：iPhone 18 Pro Max 无内存约束 52 tok/s；约 3GB 内存占用下 30 tok/s。在 LES 1.0 基础上引入原生 prefetch-routing 训练，专家预取预测准确率平均提升约 11%。
- **Agent 兼容性**：适配 Codex、Claude Code、DeepSeek Harness、WorkBuddy 等 agent harness，通用工作 agent 与编码 agent 双定位；支持 hybrid thinking 与工具调用。
- **dense 线（1B / 2B）**：MiniCPM5-1B、MiniCPM5-2B 及各自 Base/Midtrain/SFT 检查点；衍生 GGUF / MLX / GPTQ / DSpark（投机解码草稿）/ LiteRT 格式。1B/2B 的技术细节以原模型卡为准。
- **推理落地**：vLLM（需含 PR #69127 / #69128 的新版本）、llama.cpp（Q3_gud / Q4_K_M LCO-GGUF）、MLX、LiteRT-LM 均有对应发布件。

## 训练要点

- **UltraData 分层数据管理**（arXiv:2602.09003）贯穿预训练 → mid-training → 大规模后训练：预训练稳定期 + 衰减期建核心语言能力，mid-training 强化目标能力并适配数据分布。
- **数据开源**：预训练语料部分以 Ultra-FineWeb / Ultra-FineWeb-L3 / UltraX-Preview 释放，另开源 UltraData-Code / UltraData-Math。
- **后训练（15B-A2.5B）**：合成数百万复杂任务交互环境，用 JustRL-II 做稳定长程 RL；随后大规模多教师 on-policy 蒸馏（MOPD）把 **22 个 RL 教师专家**合并为单一发布模型——每个响应位置用学生/教师全词表分布的反向 KL 作优势估计，替代原验证式优势；直接复用各 RL 教师的 prompt 作蒸馏数据，无需额外语料构建。RL + OPD 在 agent 基准上较 SFT 基线平均 +7.85 分。后训练数据部分开源为 UltraData-SFT-2605 / UltraData-SFT-Agent-2609。
- dense 线的后训练同样标注为 RL + OPD（官方表述），细节以各自模型卡为准。

## 关键技术

- **稀疏 MoE + 端侧推理工程**：160 专家 top-16 + 1 共享的小激活设计，配合 LES 1.0 系列专家预取与原生 prefetch-routing 训练，是 15B 模型能在手机内存预算内跑 agent 长程任务的核心。
- **DSpark 投机解码**：独立发布的草稿模型（含 GGUF），加速主模型解码。
- **能力密度路线**：以「<20B 第一」为目标的 capability density 设计，对标 30B 级 MoE。
- **全程检查点开放**：Base → Midtrain → SFT → RL+OPD 终版四级检查点全部发布，可复现训练路径。

## 局限

- 性能数字多为**官方自报**：与 Qwen3.6 / Gemma-4 / LFM / Nemotron 的对比均出自面壁自家模型卡与雷达图，非第三方榜单；IMO/CMO 成绩中 IMO 为自评。
- 端侧 52/30 tok/s 为 iPhone 18 Pro Max 特定环境下的官方数据，其他设备未证实。
- dense 线（1B/2B）与 MoE 线（15B）架构不同，能力差距大；选型时不能按「同系列」直接外推。
- vLLM 支持依赖尚未合入稳定版的新 PR；llama.cpp-omni 的 LCO 量化版为社区衍生路径。
