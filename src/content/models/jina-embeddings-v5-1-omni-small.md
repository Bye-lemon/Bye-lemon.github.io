---
name: "jina-embeddings-v5.1-omni-small"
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
params: "2.13B（含全部任务适配器）/ 1.56B（合并单任务后）"
context_length: "32K"
family: "Jina Embeddings v5 Omni (jinaai)"
base: "jinaai/jina-embeddings-v5-omni-small（同架构，加任务 LoRA）；retrieval 与 jinaai/jina-embeddings-v5-text-small 共享向量空间"
license: "CC-BY-NC-4.0"
author: "Jina AI"
updated: "2026-12-22"
published: "2026-12"
paper: "https://arxiv.org/abs/2605.08384"
link: "https://huggingface.co/jinaai/jina-embeddings-v5.1-omni-small"
hf_id: "jinaai/jina-embeddings-v5.1-omni-small"
downloads: 435
likes: 6
hf_last_modified: "2026-12-18T21:25:13.000Z"
note: "Jina v5.1 omni 多模态 embedding（small）：v5 omni small 的增量升级——视觉/音频编码器内加任务特定 LoRA adapter，五基准均分 52.9→56.2（MVEB 46.8→55.2 提升最大）。1024 维，32K 上下文，Matryoshka 32–1024，retrieval 仍与 v5-text-small 共享向量空间。CC BY-NC 4.0。"
tags: ["jina", "embeddings", "omni", "multimodal", "matryoshka", "retrieval", "multilingual"]
---

## Overview

jina-embeddings-v5.1-omni-small 是 Jina AI 2026-12 发布的 v5 omni small 的**增量升级版**：保持 v5 omni 的四模态统一向量空间设计（text / image / video / audio 同一空间），在视觉与音频编码器内部新增**任务特定 LoRA adapter**。全适配器状态 ~2.13B 参数，合并单任务后 ~1.56B；1024 维，32K 上下文，last-token pooling，Matryoshka 32–1024。base repo 内置 4 个任务适配器（retrieval / classification / clustering / text-matching），单任务预合并变体（`-retrieval` 等后缀 repo）单独发布。

## 模型特点

- **v5.1 相对 v5 omni 的变化**：视觉/音频编码器加任务 LoRA（retrieval：vision/audio encoder LoRA + 两个 projector，rank 32；text-matching / clustering：rank 64；classification：rank 128），文本侧非 retrieval 任务另加 text LoRA。架构、向量空间互操作、加载方式与 v5 omni 一致。
- **性能提升**（官方五基准对比，v5 → v5.1）：MTEB(Multilingual v2) 67.0→67.1，MIEB 58.2→60.2，MAEB 50.4→55.1，**MVEB 46.8→55.2**，MMEB-V3 42.3→43.5；五基准均分 52.9→**56.2**。多模态侧（尤其视频）收益明显，纯文本几乎持平。
- **与 v5-text-small 互操作**：retrieval 任务下文本 embedding 与 [`jina-embeddings-v5-text-small`](https://huggingface.co/jinaai/jina-embeddings-v5-text-small) 共享向量空间——文本用 v5-text 建索引、图像/视频/音频用本模型查询，免重建索引；text-matching / clustering / classification 的文本 embedding 与 v5-text 不同，旧索引需重新 embed。
- **四模态输入**：图片（含 SVG/PDF 渲染）、视频（取帧，不隐式读音轨）、音频（Whisper 128 维特征）、文本；跨模态融合输入（tuple）单次前向得到一个 embedding。
- **retrieval 的 Query/Document 前缀对所有模态生效**：原始 transformers 路径在文本侧拼 `Query: ` / `Document: `，sentence-transformers 用 `encode_query()` / `encode_document()`。
- **选择性模态加载**：`modality="omni"/"vision"/"audio"/"text"` 按需加载塔组件。
- **服务路径**：transformers（≥4.57，推荐 ≥5.1）/ sentence-transformers / vLLM 0.20.1（每实例一任务，`hf_overrides` 或 `JINA_V5_TASK` 选任务）。

## 训练要点

- 沿用 v5 omni 的 **Locked Aligned Towers** 路线（arXiv:2605.08384）：锁定文本塔几何、对齐视觉/音频塔；v5.1 技术报告《jina-embeddings-v5.1-omni: Improving Embeddings Across Tasks and Modalities》已提交 arXiv，截至收录时未见公开（未证实）。
- v5.1 的关键训练变化是以任务 LoRA 解耦各任务对视觉/音频编码器的不同需求，避免 v5 omni 单一共享权重在多任务间的折中——这解释了非文本基准（MIEB/MAEB/MVEB）涨幅远大于 MTEB。
- 音频侧注意点：Whisper 特征提取器把每段补齐到 30s 窗，须按真实非填充帧数计算 audio token 数（sentence-transformers 路径自动处理）。

## 关键技术

- **任务级 LoRA 解耦**：四任务 adapter 共存于 base repo，加载时 `default_task` 选一；vLLM 启动时合并所选任务 LoRA 到目标层。
- **向量空间延续**：retrieval 侧保持与 v5-text-small 的跨版本互操作，v5 用户可平滑升级查询侧。
- **Matryoshka 截断**：32/64/128/256/512/768/1024 维，截断后 L2 重归一化保持单位范数。

## 局限

- CC BY-NC 4.0，商用需联系 Jina 授权。
- 视频输入只取帧不取音轨；音画联合 embedding 需把音频作为独立部分传入。
- text-matching / clustering / classification 的文本向量与 v5-text-small 不兼容，混用旧索引会出错。
