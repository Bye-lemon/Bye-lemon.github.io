---
name: "jina-reranker-v3.5"
category: "retrieval"
tasks: ["rerank"]
modalities_in: ["text"]
modalities_out: ["score"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "hybrid"
training_stage: ["sft", "distillation"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "0.6B"
context_length: "131K"
family: "Jina Reranker (jinaai)"
base: "Qwen/Qwen3-0.6B"
license: "CC-BY-NC-4.0"
author: "Jina AI"
updated: "2026-12-17"
published: "2026-07"
paper: "https://arxiv.org/abs/2607.18152"
link: "https://huggingface.co/jinaai/jina-reranker-v3.5"
hf_id: "jinaai/jina-reranker-v3.5"
downloads: 37989
likes: 62
hf_last_modified: "2026-07-30T11:35:06.000Z"
note: "Jina 0.6B 多语言 listwise 重排器（v3 直接升级，接口 drop-in）：LBNL 一次前向联合排序，BEIR 63.20 反超 4B Qwen3-Reranker-4B，Struct-IR 较 v3 +24.8% 相对，推理 1.22×–1.56× 更快。"
tags: ["jina", "rerank", "listwise", "multilingual", "qwen3", "hybrid-attention"]
---

## Overview

jina-reranker-v3.5 是 Jina AI 2026-07 发布的 0.6B 多语言 **listwise 文档重排器**，[`jina-reranker-v3`](https://huggingface.co/jinaai/jina-reranker-v3) 的直接升级——请求 schema 完全相同，换模型名即可。沿用 v3 的 **last-but-not-late（LBNL）** listwise 接口：query 对全部候选**一次前向联合排序**，同时提升领域鲁棒性、结构化数据排序、多语言检索与推理效率。统一 top-100 协议（一阶段 `jina-embeddings-v5-text-small`）下：BEIR **63.20**、MIRACL 74.11、RTEB 70.95、Struct-IR 48.3。

## 模型特点

- **LBNL listwise**：query 与全部候选经 causal self-attention 联合编码，cosine scoring 一次性给出整组排序；接口与 v3 一致。
- **混合 3L2G attention**：28 层，sliding-window（window=1024）层与 global 层交错，末端 pinned global 层是 LBNL 所需；轻量 MLP projector（1024→512→512）。
- **超长上下文**：支持至 131K tokens，长列表无需截断。
- **对 v3 的提升**：BEIR +1.10（以约 1/7 参数反超 4B 的 Qwen3-Reranker-4B 62.28）、MIRACL +2.6% 相对、RTEB +4.3% 相对（法律领域提升大）、Struct-IR +24.8% 相对；listwise 推理速度 1.22×–1.56×（短→长上下文，A100 + FlashAttention-2）。
- **部署形态**：transformers `AutoModel` + `model.rerank()` 即开即用；GGUF 与 MLX 版本已发布；Jina Reranker API 托管。

## 训练要点

- 基于 Qwen3-0.6B（28 层 hybrid attention 骨干）微调，加 MLP projector 适配打分头。
- **自蒸馏**（技术报告标题：《Hybrid-Attention Listwise Reranking with Self-Distillation for Domain-Robust Retrieval》）：以自蒸馏换取领域鲁棒性——这是 v3.5 在 Struct-IR（结构化数据）上 +24.8% 相对提升的主要来源。
- 训练目标保持 LBNL listwise：排序信号来自列表内联合编码而非逐对打分。

## 关键技术

- **LBNL（last-but-not-late）listwise 接口**：继承自 v3 的专利式接口设计——候选在序列中出现得晚（last）但打分不滞后（not late），一次前向输出全组相关性。
- **3L2G 混合注意力**：局部窗口层控制成本，全局层保证跨候选信息交换，末端全局层承担最终打分聚合。
- **领域鲁棒性配方**：自蒸馏 + 混合注意力，使 0.6B 小模型在法律、医疗、结构化数据等专业域上接近或超过 4B 级模型。
