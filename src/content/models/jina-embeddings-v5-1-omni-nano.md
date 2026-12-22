---
name: "jina-embeddings-v5.1-omni-nano"
category: "retrieval"
tasks: ["embedding"]
modalities_in: ["text", "image", "video", "audio"]
modalities_out: ["embedding"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "hybrid"
training_stage: ["pretrained"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "1.22B（含全部任务适配器）/ 0.95B（合并单任务后）"
context_length: "8K"
family: "Jina Embeddings v5 Omni (jinaai)"
base: "jinaai/jina-embeddings-v5-omni-nano（同架构，加任务 LoRA）；retrieval、clustering 与 jinaai/jina-embeddings-v5-text-nano 共享向量空间"
license: "CC-BY-NC-4.0"
author: "Jina AI"
updated: "2026-12-22"
published: "2026-12"
paper: "https://arxiv.org/abs/2605.08384"
link: "https://huggingface.co/jinaai/jina-embeddings-v5.1-omni-nano"
hf_id: "jinaai/jina-embeddings-v5.1-omni-nano"
downloads: 427
likes: 4
hf_last_modified: "2026-12-18T21:25:17.000Z"
note: "Jina v5.1 omni 多模态 embedding（nano）：v5 omni nano 的增量升级，视觉/音频编码器加任务 LoRA。五基准均分 48.0→53.3，其中 MVEB 37.5→49.5、MIEB 47.9→55.4 提升显著。768 维，8K 上下文。CC BY-NC 4.0。"
tags: ["jina", "embeddings", "omni", "multimodal", "matryoshka", "retrieval", "multilingual"]
---

## Overview

jina-embeddings-v5.1-omni-nano 是 Jina AI 2026-12 发布的 v5 omni nano 的**增量升级版**：保持四模态统一向量空间设计（text / image / video / audio），在视觉与音频编码器内部新增**任务特定 LoRA adapter**。全适配器状态 ~1.22B 参数，合并单任务后 ~0.95B；768 维，8K 上下文，last-token pooling。base repo 内置 4 个任务适配器（retrieval / classification / clustering / text-matching），单任务预合并变体单独发布。是小尺寸端的开源 omni embedding 性价比选项。

## 模型特点

- **v5.1 相对 v5 omni 的变化**：视觉/音频编码器加任务 LoRA。nano 的 retrieval / clustering 只动视觉侧（vision encoder LoRA + 双 projector，rank 32，**无文本与音频 LoRA**）；text-matching（rank 64）与 classification（rank 128）才加 text + audio encoder LoRA。比 small 更省参数的取舍。
- **性能提升**（官方五基准对比，v5 → v5.1）：MTEB(Multilingual v2) 65.5→65.5，MIEB 47.9→**55.4**，MAEB 50.1→53.9，**MVEB 37.5→49.5**，MMEB-V3 39.0→42.2；五基准均分 48.0→**53.3**。多模态侧收益巨大，纯文本持平。
- **与 v5-text-nano 互操作**：retrieval 与 clustering 任务下文本 embedding 与 [`jina-embeddings-v5-text-nano`](https://huggingface.co/jinaai/jina-embeddings-v5-text-nano) 共享向量空间；text-matching / classification 不同，旧索引需重新 embed。
- **nano 特有行为**：Query/Document 前缀主要影响文本侧——图像 embedding 在 query 与 document 间差异很小，跨模态语料可以任选一侧编码（官方明示）。
- **占位符简化**：视觉/视频用 `<image>` 占位（small 用完整 vision token 序列），其余加载方式、选择性模态加载（`modality=`）、vLLM 服务路径与 small 一致。

## 训练要点

- 沿用 v5 omni 的 **Locked Aligned Towers** 路线（arXiv:2605.08384）：锁定文本塔几何、对齐视觉/音频塔；v5.1 技术报告已提交 arXiv，截至收录时未见公开（未证实）。
- nano 的任务 LoRA 配置比 small 更克制：retrieval / clustering 不引入文本与音频 LoRA，以最小参数代价换取检索/聚类性能。
- 音频侧注意点同 small：Whisper 特征提取器 30s 补齐窗，须按真实帧数计算 audio token（sentence-transformers 路径自动处理）。

## 关键技术

- **任务级 LoRA 解耦**：四任务 adapter 共存 base repo，`default_task` 选一；vLLM 启动时合并所选任务 LoRA。
- **尺寸分级策略**：nano 与 small 同版本同架构族，覆盖 0.95B–1.56B（单任务合并）档位，两者在五基准上均构成 Pareto 前沿（官方图 1）。

## 局限

- CC BY-NC 4.0，商用需联系 Jina 授权。
- 8K 上下文、768 维，长文档场景应选 small。
- 视频输入只取帧不取音轨；text-matching / classification 文本向量与 v5-text-nano 不兼容。
