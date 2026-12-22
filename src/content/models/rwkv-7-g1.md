---
name: "RWKV-7-G1"
category: "language"
tasks: ["text-generation"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["en", "zh", "fr", "es", "de", "pt", "ru", "it", "ja", "ko", "vi", "ar"]
domains: []
role: "base"
architecture: "rnn"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "0.1B~14B（0.4B/1.5B/2.9B/7.2B/13.3B 等；G0/G1 多数据版本）"
context_length: "4096 训练（RNN 无 KV cache，可外推更长序列）"
family: "RWKV"
base: ""
license: "Apache-2.0"
author: "RWKV（元始智能）"
updated: "2026-12-22"
published: "2026-03"
paper: ""
link: "https://huggingface.co/BlinkDL/rwkv7-g1"
hf_id: "BlinkDL/rwkv7-g1"
downloads: 108799
likes: 266
hf_last_modified: "2026-12-19T06:14:34.000Z"
note: "RWKV-7 'Goose' 纯 RNN 架构当前主力仓库，持续滚动更新：G1→G1a~G1f 按日期迭代（数据质量 G1c > G1b(G0b) > G1(G0)，2026-12-12 仍有新检查点），0.4B~14B 多档。线性推理时间、恒定显存、无 KV cache，边缘/长上下文场景独有生态位（web-rwkv / llama.cpp / rwkv.cpp）。RWKV-7-World 已删除，本仓库为其替代。RWKV-8（ROSA 机制）仅为架构预览，未发布权重。"
tags: ["rwkv", "rnn", "linear-attention", "edge-deployment", "apache-2.0"]
---

# RWKV-7-G1

## Overview

RWKV-7（代号 Goose）是 RWKV 当前的最新发布架构（纯 RNN、无注意力），本仓库（BlinkDL/rwkv7-g1）是其主力模型仓，自 2026-03 起**持续滚动发布按日期命名的检查点**（G1、G1a~G1f），覆盖 0.1B~14B 多档，多语言（中/英/日/韩/法/西/德/葡/俄/意/越/阿）。选型按官方口径：新架构优先于 RWKV-6 及更早（已全部 EOL），同参数量下选日期更新的检查点。

## 模型特点

- **线性推理成本**：推理耗时与序列长度无关，无 KV cache，显存恒定；RTX 4060 笔记本 nf4 下 2.9B 可达 86 t/s，手机 S8 Gen 3 可跑，RK3588 NPU W8A8 6.5 t/s。
- **训练可并行**：像 Transformer 一样高效训练，打破 RNN 串行限制。
- **13.3B (G0b) 官方宣称整体优于 Qwen3-14B**（MMLU 76.5 / GSM8K 92.3 / MATH 76.8）。
- 生态：web-rwkv（纯 WebGPU）、llama.cpp、rwkv.cpp、RWKV-Runner；HF Transformers 原生加载 PR 尚未合并（截至 2026-08 仍未合入，需社区加载方式）。

## 关键技术

- **Goose 架构**：数据驱动循环（data-driven recurrence）替代传统 token-shift，动态衰减机制——RWKV-6 → RWKV-7 的核心演进。
- **RWKV-8（ROSA）**：下一代架构方向，在线后缀自动机机制，长上下文检索（MQAR/NIAH）理论上 100% 解决；目前仅架构预览，**未发布权重**，发布后应单独收录。

## 局限

- 短上下文基准上纯 RNN 仍弱于同档 Transformer；长上下文/边缘部署才是差异化场景。
- HF Transformers 无原生支持，加载依赖社区方案。
- 实际上下文可靠召回约 8k~16k token（训练 4096 + 外推）。
