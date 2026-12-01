---
name: "LightOn-rerank-LW-4B"
category: "retrieval"
tasks: ["rerank"]
modalities_in: ["text", "image"]
modalities_out: ["text"]
languages: ["en", "fr"]
domains: []
role: "application"
architecture: "hybrid"
training_stage: ["sft"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "4.5B"
context_length: ""
family: "LightOn-rerank"
base: "Qwen/Qwen3.5-4B"
license: "Apache-2.0"
author: "LightOn"
updated: "2026-12-01"
published: ""
paper: "https://huggingface.co/blog/lightonai/lighton-rerank"
link: "https://huggingface.co/lightonai/LightOn-rerank-LW-4B"
hf_id: "lightonai/LightOn-rerank-LW-4B"
downloads: 1763
likes: 3
hf_last_modified: "2026-07-22T12:22:33.000Z"
note: "LightOn 统一文本+视觉文档重排器（listwise 质量天花板）：4 候选同 prompt 生成排列，ViDoRe V3 64.69 nDCG@10 超 Qwen3-VL-Reranker-8B，半数参数。"
tags: ["lighton", "rerank", "cross-encoder", "multimodal", "vidore", "qwen3.5", "listwise"]
---

## Overview

LightOn-rerank-LW-4B 是 LightOn 统一重排器家族的 **listwise 最强成员**（家族详见 PW-2B 条目：**LightOn-rerank** 用单一 Qwen3.5 混合骨干同时重排文本段落与文档页面图像）。**LW（listwise）**为生成式列表排序：每 prompt 放入 4 个候选，模型生成排列（`[2] > [4] > [1] > [3]`），更大候选池用滑窗（窗 4 步长 2，自底向上）让优者上浮。跨文档注意力使 LW 在难视觉重排上显著更强，且与 pointwise 不同——随骨干规模继续提升。LW-4B 在 ViDoRe V3 以 **64.69 nDCG@10** 压过官方 Qwen3-VL-Reranker-8B（64.23），参数仅一半；对自家 LW-2B 的 16 个域×语言split赢 14 个，法语增益（+2.4）大于英语（+1.7）。

## 模型特点

- **生成式列表排序**：4 候选/prompt 生成排列；滑窗 4/2 处理大池；解析失败（实测 ≈0.01%）回落输入顺序。
- **ViDoRe V3**（ColQwen2.5 一阶段，取 100 排 100，统一重测协议）：overall nDCG@10 **64.69**（EN 65.69 / FR 63.69），该协议下最佳，超 Qwen3-VL-Reranker-8B 的 64.23。
- **BEIR 文本**：去污染均值 **48.33**（LW-2B 为 48.12）——2B→4B 的升级收益主要在视觉（+2.0 nDCG），文本温和。
- **参数与部署**：≈4.5B（bf16 9.1GB）；transformers ≥5.4.0；评测时 vLLM 尚不能服务 Qwen3.5-4B hybrid 的生成，用 HF `generate()`；**必须在 assistant 轮前加空 thinking 块**（`<think>\n\n</think>\n\n`），否则推理 token 吃掉生成预算、排列不出现。
- **延迟**：滑窗顺序解码，rerank-100 下单查询墙钟约为 2B pointwise 的 5×；想降延迟应缩小候选池（top-20 保留大部分收益、窗数 -80%）而非换打分法。

## 训练要点

- **联合文本+视觉 LoRA**（r=32, α=32, rsLoRA，合并发布），混合模态 batch（2 文本 + 2 视觉组/micro-batch），视觉损失权重 1.3，lr 5e-5，warmup 30%，1 epoch（419 步），训练图像 resize 512×512。
- **数据 213k 组**：107k 文本组（NQ/TriviaQA/MS MARCO，`[pos, neg×3]` 4 列表，NV-Retriever + GTE-ModernBERT 难负例）+ 106k 视觉组（ColPali 训练集，Nomic 难负例）；金排列直接由挖掘元数据构造（`pos > neg_0 > neg_1 > neg_2`），损失只对排列 token 做交叉熵。
- 训练数据英语单语；法语零样本迁移，均分略低于英语。

## 关键技术

- **生成式 listwise 排序**：候选间交叉注意力是难例上反超 pointwise 的关键；且规模越大优势越大（pointwise 4B 与 2B 持平）。
- **滑窗自底向上重排**：窗 4 步长 2，bottom-to-top 冒泡。
- **统一 LoRA 适配器**：一套适配器覆盖双模态（「One Adapter, Both Modalities」）。

## 局限

家族最慢成员：顺序滑窗解码在 rerank-100 下墙钟约为 2B pointwise 的 5×；评估时 vLLM 不支持 Qwen3.5-4B hybrid 生成（需 HF generate）。训练数据英语单语。BEIR 的 NQ/MSMARCO 属训练混入， headline 用去污染均值。数字为统一两阶段协议重测，与厂商端到端自报不可比。
