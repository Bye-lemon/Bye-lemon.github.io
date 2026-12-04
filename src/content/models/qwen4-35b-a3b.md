---
name: "Qwen4-35B-A3B"
category: "multimodal"
tasks: ["chat", "reasoning", "code", "agent", "tool-use"]
modalities_in: ["text", "image", "video"]
modalities_out: ["text"]
languages: ["en", "zh"]
domains: []
role: "chat"
architecture: "hybrid"
training_stage: ["pretrained", "sft", "rlhf"]
access: "open-weights"
status: "stable"
size_class: "10-100B"
params: "35B 总参 / 3B 激活 + 20B n-gram 嵌入表 + 2B MTP"
context_length: "1M（1,048,576）"
family: "Qwen"
base: ""
license: "Apache-2.0"
author: "阿里巴巴 Qwen 团队"
updated: "2026-12-04"
published: "2026-12"
paper: ""
link: "https://huggingface.co/Qwen/Qwen4-35B-A3B"
hf_id: "Qwen/Qwen4-35B-A3B"
downloads: 12
likes: 1572
hf_last_modified: "2026-12-04T04:11:15.000Z"
note: "Qwen4 系列首个开放权重模型（2026-12-04）：35B/3B 激活的视觉 MoE，Gated DeltaNet 线性注意力 + Qwen Sparse Attention 混合架构，原生 1M 上下文，Apache-2.0。主打长程 agentic 任务（DeepSWE 61.8、Terminal-Bench 21.2、AA-Briefcase Elo 1486，部分引自 Artificial Analysis），reasoning effort 四档可调（xhigh/high/low/off），MTP 投机解码开 4-bit llama.cpp 实测 +22% 速度。同日另有 FP8 版本（Qwen4-35B-A3B-FP8）。"
tags: ["qwen", "alibaba", "moe", "hybrid-attention", "gdn", "sparse-attention", "ngram-embedding", "agentic", "long-context", "vision"]
---

## Overview

Qwen4-35B-A3B 是阿里巴巴 Qwen 团队 2026-12-04 发布的 **Qwen4 系列首个开放权重模型**，Apache-2.0。它是带视觉编码器的因果语言模型：35B 总参 / 3B 激活，原生 **1,048,576 token** 上下文，文本、图像、视频输入（小时级长视频理解）。架构延续 Qwen3.8-Flash-Next 验证过的 Qwen4 设计并推进到「完整形态」——线性注意力 + 稀疏注意力混合，配合 n-gram 嵌入提升质量。旗舰 Qwen4-Max（API only、超稀疏、长程 agent）同架构。同日发布 FP8 版本（`Qwen/Qwen4-35B-A3B-FP8`）。官方定位：长程 agentic 任务与知识工作流助手，同时压低保活 token 成本。

## 模型特点

- **混合架构（40 层，hidden 2,048）**：每 4 层一组 `10 × (3 × (Gated DeltaNet → MoE) → 1 × (Qwen Sparse Attention → MoE))`。Gated DeltaNet：V 32 头 / QK 16 头，head dim 128；Qwen Sparse Attention：16 Q / 2 KV，head dim 256，RoPE dim 64，Indexer 为 MQA（4 Q 头 + 1 共享 K 头），检索预算 512 块或 2,048 token。
- **MoE**：256 专家，每 token 激活 8 路由 + 1 共享，expert intermediate 512；Gated Residual 4 分支、瓶颈秩 256。
- **n-gram 嵌入 + MTP**：第 2 层注入 bigram/trigram 表（10M 表项 / 20B 参数），不增加计算与显存开销；1 层 MTP 头（多步训练，2B）做投机解码——社区实测 4-bit llama.cpp 开 MTP 提速约 22%（Apple M5）。
- **Reasoning 可调**：`reasoning_effort` 四档 xhigh / high / low / off（默认 high），`preserve_thinking` 默认开。
- **官方基准（部分引自 Artificial Analysis / Mercor，官方口径）**：DeepSWE v1.1 61.8、Terminal-Bench 4.1 21.2、FrontierCode-AA 2.0 16.1、NL2Repo 51.7、Work360 42.9、APEX-Agents v1.1 59.0、AA-Briefcase v1.1 Elo 1486、AutomationBench-AA 57.9、HealthBench Professional 47.4、GPQA 86.9、Chartography 27.8、VideoIndex 52.9。对比 Qwen3.8-Flash-Next（125B 级）在 12 项中 6 项领先。
- **部署**：Transformers、vLLM、SGLang、TokenSpeed 官方配方；llama.cpp / ollama / unsloth / mlx-vlm / LiteRT-LM 首日支持；tokenizer 参考实现基于 tiktoken（`trust_remote_code=True`），另附 Jinja 兼容模板（token ID 可能与参考实现不同）。

## 训练要点

- **两阶段**：Pre-training & Post-training（模型卡口径），后训练细节未公开，标注未证实。
- **设计来源**：架构与训练技术同源 Qwen3.8-Flash-Next（Qwen4 架构实验预览），并服务 Qwen4-Max 旗舰；引用 techreport《On the Design of Qwen3.8-Next Architecture》（2026-08）。
- **官方建议推理配置**：thinking 模式 temperature 1.0 / top_p 0.95；non-thinking 0.7 / 0.80；1M 上下文内建议 reasoning 输出上限 262,144 token、最终输出 131,072 token。

## 关键技术

- **线性 + 稀疏注意力混合**：Gated DeltaNet 承担长程线性注意力，Qwen Sparse Attention（带 Indexer 的块稀疏检索）保底精确注意力，两者与 MoE 组合成 40 层结构——长序列推理快、KV cache 占用大幅下降。
- **n-gram 嵌入表（10M bigram/trigram，20B 参数）**：在第 2 层以查表方式注入 n-gram 信息，不耗 FLOPs，是 Qwen4 架构「不增算力提质」的关键部件。
- **MTP 投机解码**：1 层多步训练 MTP 头，服务端与 llama.cpp 均可用。

## 局限

- **基准口径**：12 项成绩中 Terminal Bench / FrontierCode-AA / AA-Briefcase / AutomationBench-AA 引自 Artificial Analysis，APEX-Agents 引自 Mercor 榜单，其余为官方自测（Work360、Chartography 为内置基准）。
- **显存现实**：MoE 只省计算不省权重——Q4 档需约 24GB 显存或 32GB 内存，BF16 需 80GB+；长上下文下 KV cache 成为主要成本。需要支持 Gated DeltaNet MoE 的新版推理引擎，旧版 llama.cpp / vLLM 无法加载。
- **早期状态**：发布当日下载量低、无第三方复现；Qwen Cloud 托管 API 已预告但价格未公布。
