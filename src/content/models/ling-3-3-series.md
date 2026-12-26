---
name: "Ling 3.3 Series"
category: "multimodal"
tasks: ["chat", "reasoning", "captioning", "qa", "code"]
modalities_in: ["image", "video", "text"]
modalities_out: ["text"]
languages: ["zh", "en"]
domains: []
role: "chat"
architecture: "moe"
training_stage: ["pretrained", "continual", "sft"]
access: "open-weights"
status: "stable"
size_class: "100B-1T"
params: "560B"
context_length: "1048576"
family: "Ling"
base: "Ling-3.2-flash"
license: "MIT"
author: "InclusionAI"
updated: "2026-12-26"
published: "2026-12"
paper: ""
link: "https://huggingface.co/collections/inclusionAI/ling-33"
hf_id: ""
hf_collection: "inclusionAI/ling-33"
collection_models: ["inclusionAI/Ling-3.3-flash", "inclusionAI/Ling-3.3-flash-dspark"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "InclusionAI Ling 3.3 多模态 MoE 系列：flash 560B/25B 旗舰（同规模下 AA Intelligence Index v5.1.1 41 分，较 3.2-flash 的 30 提升 11 分），1M 原生上下文，文本/图像/视频输入；dspark 为配套投机解码草稿模型。本条目替换 Ling 3.2 Series（flash 生态位）；3.2-air（124B/5.5B 轻量档）无后继，保留独立条目。"
tags: ["moe", "vlm", "hybrid-linear-attention", "kda", "inclusionai", "long-context"]
---

## Overview

Ling 3.3 是 InclusionAI Ling 主线的新一代原生多模态 MoE 系列（2026-12 发布）。当前 collection 含两个仓库：**Ling-3.3-flash**（旗舰）与 **Ling-3.3-flash-dspark**（DSpark 投机解码草稿模型）。与 Ling-3.2-flash 同参数量级（560B 总 / 25B 激活），但 **Artificial Analysis Intelligence Index v5.1.1 从 30 提升至 41（+11）**，科学推理、复杂工作流自动化、专业文档理解与事实可靠性全面增强。

## 系列成员

| 模型 | 定位 |
| --- | --- |
| Ling-3.3-flash | 560B/25B 旗舰多模态 MoE，1M 上下文，8×141GB GPU 标准部署（4× GB300 TP4 亦可） |
| Ling-3.3-flash-dspark | 投机解码草稿模型，SGLang `--speculative-algorithm DSPARK` / vLLM `--speculative-config method=dspark` 调用 |

## Ling-3.3-flash 核心数据

同参数规模下对 Ling-3.2-flash 的全面提升：

- **AA Intelligence Index v5.1.1**：**41**（3.2-flash 为 30）
- **Terminal-Bench-Science 0.1**：19.1% → **39.0%**
- **HLE Diamond**：18.5 → **37.1**
- **AutomationBench-AA**：64.4 → **78.7**
- **GDP.pdf** all-pass：24.8% → **38.0%**
- **AA-Omniscience**：幻觉率 34.7% → **20.8%**（-40%），准确率 31.8% → **34.0%**

架构（config 口径）：72 层，63 KDA + 9 CSA（7:1），4 dense 层，512 路由专家 + 1 共享，每 token 激活 8，64 注意力头，hidden 4,096，expert intermediate 1,280，dense intermediate 10,240，词表 157,184。Indexer：32 头、压缩比 4、top-k 2,048。

## 模型特点

- **同规模全面升级**：不换架构主线、不加参数，靠训练把 AA Index 拉高 11 分；科学推理类任务近乎翻倍。
- **幻觉控制**：AA-Omniscience 幻觉率降 40%，为同规模档内的显著差异点。
- **1M 原生上下文**：文本/图像/视频统一 1M token 窗口，视频输入 `video_url` 与图像同一消息结构。
- **DSpark 投机解码**：配套草稿模型，官方 SGLang day-0 镜像（`lmsysorg/sglang:ling-3.3-flash`）与 cookbook 覆盖 TP4/TP8、HiCache、PD 分离等配置。
- **训练内容透明度**：发布即附 Training-content summary PDF（AI-Transparency 仓库）。

## 训练要点

- 三阶段路线延续 Ling 主线：大规模视觉-语言预训练 → 高质量 mid-training → 强化 post-training；具体数据配比与算力未公开。
- 相比 3.2 的变化集中在后训练：科学推理（Terminal-Bench-Science/HLE）与 agentic 工作流（AutomationBench-AA）增幅最大，指向推理与工具使用数据的强化。
- 详细训练内容摘要见官方 TDS 文档（见 Links）。

## 关键技术

- **Hybrid-linear MoE**：KDA（Kimi Delta Attention）线性注意力与 Gated MLA 混合，63:9（7:1），512 路由 + 1 共享专家，激活 8。
- **Indexer 稀疏检索层**：32 头、压缩比 4、top-k 2,048（在 3.2 基础上的延续配置）。
- **DSpark 投机解码**：草稿模型独立发布， block size 4、num-draft-tokens 5，SGLang/vLLM 双栈支持。

## 局限

- 具体训练配比未公开，提升归因依赖官方 benchmark 口径。
- 560B/25B 体量仍需 8×141GB 级部署，轻量场景请看 Ling-3.2-air（124B/5.5B，本站保留条目）。

## Links

- Collection：https://huggingface.co/collections/inclusionAI/ling-33
- Ling-3.3-flash：https://huggingface.co/inclusionAI/Ling-3.3-flash
- 前代（flash 生态位已被本条替代）：https://huggingface.co/collections/inclusionAI/ling-32
- 训练内容摘要：https://huggingface.co/inclusionAI/AI-Transparency
- SGLang cookbook：https://docs.sglang.io/cookbook/autoregressive/InclusionAI/Ling-3.3-flash
