---
name: "PPLX-Decider-v1.3"
category: "decision"
tasks: ["classification"]
modalities_in: ["text", "image"]
modalities_out: ["text"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "moe"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "10-100B"
params: "27B（Qwen3.8-27B 微调）"
context_length: ""
family: "PPLX-Decider"
base: "Qwen3.8-27B"
license: "Apache-2.0"
author: "Perplexity AI"
updated: "2026-12-04"
published: "2026-12"
paper: ""
link: "https://huggingface.co/perplexity-ai/pplx-decider-v1.3"
hf_id: "perplexity-ai/pplx-decider-v1.3"
collection_models: ["perplexity-ai/pplx-decider-v1.3", "perplexity-ai/pplx-decider-flash-v1.3", "perplexity-ai/pplx-decider-v1.2", "perplexity-ai/pplx-decider-flash-v1.2"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "Perplexity 决策模型最新版：Qwen3.8-27B 多模态分类，v1.2 引入联合请求格式（一序列多问题、按问题读出口），v1.3 增 Locate 逐字 span 抽取（字符偏移+置信度）；另有 flash 轻量变体。仓库 gated。"
tags: ["perplexity", "decision-model", "classification", "multimodal", "qwen3.8", "locate"]
---

# PPLX-Decider-v1.3

## Overview

PPLX-Decider 是 Perplexity AI 的决策模型（Decision Model）：对给定 state 回答一组结构化问题（choice / 是否 / 打分），直接输出决策而非生成文本。v1.3 基于 Qwen3.8-27B 微调，多模态（文本 + 图像，最高 1.6MP），在 v1.2 的联合请求格式之上进一步提升了性能与鲁棒性，并新增 **Locate** 能力：从 state 中抽取逐字文本 span，附字符偏移与置信度。取代 v1.1-27B。

## 模型特点

- **多问题联合请求（v1.2 引入）**：整个请求（state + 全部问题）放入单一序列，每个问题在紧随其选项的 marker token 处读取自己的答案——同一 state 答多个问题的成本约等于答一个，且问题间可互相参考。
- **Locate（v1.3 新增）**：逐字 span 抽取，输出字符偏移与置信度分数，支撑证据定位类决策。
- **问题类型**：choice（带标准）、noul（是否）、score（多档打分）。
- 家族含 flash 轻量变体（v1.2/v1.3 各一）；主检查点 BF16 约 49GiB，需 CUDA GPU。

## 训练要点

- v1.2 数据重做：纳入部分 Decision Index 任务的官方训练集（已对测试集去污染），使榜单对比公平；同时加入大量域外决策数据并全程跟踪 benchmark 回归。
- v1.2 采用 model souping（多训练 run 权重平均），选全评测妥协最优而非单榜最优。
- 官方 Decision Index 0.3（公开榜）：Knowledge 51.8→56.3、Language 67.5→72.8、Retrieval 61.2→68.4、Tools 79.1→84.4（联合请求；单列请求 Tools 85.4 更高）；v1.3 继续提升（细节见官方博客）。

## 关键技术

- **Marker-token 多读出口**：单序列内每问题独立读出口的工程设计，是降本核心。
- 权重平均（soup）作为发布前融合手段，提高跨评测稳健性。

## 局限性

- 仓库为 **gated**：需有权限的 HF token 认证下载。
- 基座 Qwen3.8-27B，BF16 权重 49GiB，部署门槛不低；flash 变体缓解但能力有折损。
- 输出形式限于结构化决策，不支持开放式生成。

## Links

- Hugging Face：https://huggingface.co/perplexity-ai/pplx-decider-v1.3
- 官方博客：https://www.perplexity.ai/hub/blog/perplexity-decider
