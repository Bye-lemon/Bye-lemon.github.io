---
name: "Flint 1.1"
category: "language"
tasks: ["code", "agent", "tool-use", "reasoning"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["en"]
domains: ["code"]
role: ""
architecture: "moe"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "10-100B"
params: "39.8B total / ~2.5B active (40B-A2.5B)"
context_length: "262144"
family: "Flint"
base: "RecursiveSI/flint"
license: "Apache-2.0"
author: "Recursive"
updated: "2026-12-03"
published: "2026-12-02"
paper: ""
link: "https://huggingface.co/RecursiveSI/flint-v1.1"
hf_id: "RecursiveSI/flint-v1.1"
downloads: 0
likes: 50
hf_last_modified: "2026-12-02T17:08:23.000Z"
note: "Recursive 面向 coding agent 的 MoE 语言模型升级：39.8B 总参 / ~2.5B 激活，强化 agentic coding、工具调用与跨 harness 泛化，4-bit NVFP4 量化下精度损失仅 1.2 点。与 Flint 同预训练基座，全新后训练。"
tags: ["coding-agent", "agentic-coding", "tool-calling", "mixture-of-experts", "quantization-robust"]
---

## Overview

Flint 1.1 是 Recursive 为 coding agent 场景发布的 MoE 语言模型升级版，39.8B 总参数、约 2.5B 每 token 激活（含输出头；纯 body 约 2.2B）。定位是代码库勘察、bug 修复、功能实现与测试编写，支持文本输入输出、推理（reasoning）与多轮工具调用。

与 Flint 1.0 相比，1.1 在 agentic coding、工具调用与跨 harness 泛化上提升明显：Terminal-Bench 2.1 64.5%、SWE-bench Pro v2 91.5%、SWE-bench Verified 76.6%、MCP-Atlas（过滤子集）66.8%、WideSearch 66.6%、IFEval 96.2%；同时在六个编码 agent harness 上把不可执行工具调用错误压到 ≤0.4%，并在 4-bit 量化下保持精度。

## 模型特点

- 稀疏 MoE 架构：49 层（2 dense + 47 MoE），每层 256 路由专家选 6 个，外加恒激活共享专家；约 2.5B 激活参数实现接近更大稠密模型的 agent 能力。
- 混合注意力：35 层滑窗（窗口 513 token）+ 14 层全注意力；滑窗层用 RoPE，全注意力层无位置编码。
- 长上下文：文档化上下文配置 262,144 token（输入+输出共享），输出预算建议难题至少 32,768 token。
- 工具调用鲁棒性：六个 harness（Pi、Mini-SWE-Agent、Claude Code、Cline、Codex 等）上 solve rate 91.0%–93.5%，工具调用错误 ≤0.4%。
- 量化稳健：4-bit NVFP4 平均仅降 1.2 点（92.0% → 90.8%），BF16 工具错误 0.1%。

## 训练要点

- 预训练基座与 Flint 1.0 相同，1.1 为全新后训练模型；SFT 中含安全导向样本。
- 词表 150,144；注意力采用 per-head QK RMSNorm 与可学习的 per-head attention sinks。
- 注意力头配置：32 Q heads / 4 KV heads，head dim 128。
- 知识截止 2026 年 6 月（厂商声明）。
- 完整训练数据、流程与计算规模未披露。

## 关键技术

- Agent 基准成绩（temp 1.0 / top-p 0.95 / top-k 20，均值 pass@1×5 次）：Terminal-Bench 2.1（Terminus 2 评测，检索解题不计成功）64.5%；SWE-bench Pro v2 91.5%；SWE-bench Verified（mini-swe-agent）76.6%；MCP-Atlas（407/500 过滤子集 pass@0.75）66.8%；WideSearch（Item F1）66.6%；IFEval 96.2%。
- 跨 harness 泛化：单 attempt、每 harness 200 题，solve rate 91.0%–93.5%，覆盖 Pi、Mini-SWE-Agent（默认与改名工具参数两种）、Claude Code、Cline、Codex。
- 部署：仓库含 SGLang 部署套件（serve_b300.sh / serve_h200.sh / 多节点 8x 脚本），单 B300 或 H200 每副本；Transformers modeling code 尚未随仓库提供。
- OpenAI 兼容 API：支持 tool calls；服务端在请求缺省时自动应用推荐采样参数（temp 1.0 / top-p 0.95 / top-k 20）；需保留返回的 reasoning_content 于对话历史中。
- 许可：Apache 2.0；托管 API 条款与数据实践独立于权重许可。

## 局限

- 长推理增加延迟，可能在答案完成前耗尽输出预算；上下文配置是容量上限，不保证各长度/任务上均匀精度。
- 结构化工具调用语法不能阻止模型选择不安全或不正确的动作，工具应用需自行实施权限与执行边界。
