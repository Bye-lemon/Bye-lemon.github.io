---
name: "ZAYA1.5-8B-Diffusion"
category: "language"
tasks: ["text-generation", "code", "agent"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["en"]
domains: []
role: "base"
architecture: "moe"
training_stage: ["pretrained"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "8.8B-A1.3B（+0.67B 扩散草稿头，检查点 9.5B）"
context_length: "131072"
family: "ZAYA"
base: "ZAYA1-8B"
license: "Apache-2.0"
author: "Zyphra"
updated: "2026-12-11"
published: ""
paper: ""
link: "https://huggingface.co/Zyphra/ZAYA1.5-8B-Diffusion"
hf_id: "Zyphra/ZAYA1.5-8B-Diffusion"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "自投机扩散语言模型：一套权重用单步掩码扩散草拟 7 个 token，同一次前向自回归验证，任意温度下输出分布与 AR 解码一致，解码最高 2.1× 加速。B200 单请求约 1,200 tok/s，128 并发超 25,000。面向 agent 训练：SWE-bench Verified 61.1%，16 项编码/agentic/推理评测平均 49.5%，平 Nemotron 3.5 Lightning 且体积不足其 1/3。全开源数据训练，vLLM day-0 支持（Blackwell/H200/DGX Spark/MI355X）。Apache-2.0。"
tags: ["diffusion", "speculative-decoding", "moe", "agent", "fast-decoding"]
---

## Overview

ZAYA1.5-8B-Diffusion 是 Zyphra 的自投机扩散语言模型：8.8B 总参数（每 token 活跃 1.3B，含 embedding 表；不含则 0.75B），40 层——每层为压缩卷积注意力（CCA）+ top-1 MoE（16 expert 取 1，hidden 2,048）——外加 0.67B 的扩散草稿头（独立输出层 + rank-256 Markov head），检查点共 9.5B。词表 262,272，embedding 与 LM head 共享。架构与预训练基座同 ZAYA1-8B，ZAYA1.5 改变的是后续训练。

## 模型特点

- **无损扩散解码**：每次前向含 8 个因果验证位 + 16 个掩码位，草拟 7 个 token；prompt packet 上平均每前向接受 2.2 个草稿，即每次前向提交 3.2 个 token。输出分布与自回归解码在任意温度下一致。
- **吞吐**：单张 B200 单请求约 1,200 decode tok/s；128 并发超 25,000 tok/s。
- **Agent 训练**：SWE-bench Verified 61.1%；16 项编码、agentic 与推理评测平均 49.5%，与 Nemotron 3.5 Lightning 同档且体积不足其 1/3。
- **开放性**：全开源数据（自有过滤增强 + 自产合成数据），Apache-2.0；vLLM day-0 支持，NVIDIA Blackwell/H200/DGX Spark 与 AMD MI355X 均有镜像。

## 训练要点

基座为 ZAYA1-8B 的架构与预训练检查点；ZAYA1.5 重做了基座之后的训练阶段（技术报告待发布，细节未证实）。KV cache 40 KiB/token（BF16）。

## 关键技术

- **单前向自投机（single-forward self-speculative）**：无需独立草稿模型、无需第二次前向——一套权重内部完成「掩码扩散草拟 → 因果验证」循环。
- **rank-256 Markov 头**：草稿头的轻量条件结构。
- **vLLM `--speculative-config '{"method": "single_forward"}'`**：主流推理栈 day-0 集成，开箱即用。
