---
name: "MOBIUS-1 (30B)"
category: "decision"
tasks: ["classification", "detection", "document-extraction", "moderation", "qa"]
modalities_in: ["text", "image", "video", "document"]
modalities_out: ["text", "score"]
languages: ["en"]
domains: ["document"]
role: "application"
architecture: "dense"
training_stage: ["continual", "sft"]
access: "open-weights"
status: "stable"
size_class: "10-100B"
params: "~28.4B（LM 26.51B + 视觉塔与 adapter + 1.7M readout，随底座称 30B）"
context_length: "65536"
family: "MOBIUS"
base: "Muse Glimmer"
license: "Apache-2.0"
author: "Semantic Router Labs（vllm-sr）"
updated: "2026-12-26"
published: "2026-12"
paper: ""
link: "https://huggingface.co/vllm-sr/mobius-1"
hf_id: "vllm-sr/mobius-1"
hf_collection: "vllm-sr/mobius-10-6b29e646abb22c91a84a0556"
collection_models: ["vllm-sr/mobius-1", "vllm-sr/mobius-1-FP8", "vllm-sr/mobius-1-INT4"]
downloads: 269
likes: 28
hf_last_modified: "2026-12-25T08:03:10.000Z"
note: "vLLM-SR 的开放决策基础模型首作：文本/图像/视频/PDF 一次读取、零生成回答最多 4,096 个问题，每个答案带校准概率（ECE 0.03）。Muse Glimmer 架构，~28.4B。Jev Decision Index 74.02，Decision Bench bench-v4 榜首（62 队中 95.14%）。6 个插件式扩展（Extract/Span/Verify/Relation/Box/Track）挂在冻结核心上，加载与否不影响核心答案。Apache-2.0。"
tags: ["mobius", "decision-model", "vllm-sr", "multimodal", "document-ai", "calibration", "one-read", "bidirectional-readout", "apache-2.0"]
---

# MOBIUS-1 (30B)

## Overview

MOBIUS-1 是 vLLM-SR（Semantic Router Labs）**MOBIUS 1.0 开放决策基础模型**的首个模型，2026-12 发布。核心主张一句话：**One read, every decision**——输入（文本/JSON、图像、10 分钟内视频、50 页 PDF）只被读取一次，模型不生成任何文字，直接以带概率的结构化答案回应最多 **4,096 个问题**（vLLM-SR runtime；`model.decide()` 单次调用上限 128）。单次请求中 1,024 个问题在单张 AMD Instinct MI325X 上中位 2.7 秒（FP8）。

它解决的问题是：传统方案（生成式 LLM 逐题回答 / 专用分类头）在批量决策场景慢、贵、难校准。MOBIUS 把「读一次、答全部、每个答案带概率」做成模型原生能力，目标场景包括模型路由、agent 工具选择、guardrails、AI 评测打分、RAG  grounding、文档智能、隐私合规、视频目标跟踪等 12 类。

## 模型特点

- **参数与底座**：~28.4B（语言模型 26.51B + 视觉塔与 adapter + 1.7M readout，取代 LM head；随底座称 30B），Muse Glimmer 架构（config `muse_glimmer`：52 层、hidden 6,656、3:1 滑窗/全局注意力、~1.8B ViT-G/14 视觉塔），每个扩展 adapter 约 +0.1B（relation 约 0.3B）。
- **九种问题类型**：核心 Choice / Yes-No / Score（最多 255 选项、10 级打分），扩展 Extract（字段抽取归一化）/ Span（序列标注）/ Verify（答案溯源核查）/ Relation（96 种关系类型）/ Box（图像定位）/ Track（视频跟踪）。问题用自然语言描述，无需微调、模板或输出解析。
- **校准概率**：held-back 测试集上 ECE 0.03；每个答案附完整概率分布。
- **多模态输入**：图像最多 1.6MP、每请求 64 张；PDF 按「图像 + 文本层」联合读取；上下文 65,536。
- **三档精度**：BF16（单卡约 64GB）、FP8（36 GiB，99.3% 答案与 BF16 一致）、INT4（权重 15.7GB、峰值 21 GiB）。
- **免费 API 与 Space**：app.vllm-sr.ai 提供 System One 标准 API（`/v1/systemone`、`/v1/decisions`、batch）。

## 训练要点

- 模型卡未披露具体训练数据与流程。已知：底座为 Muse Glimmer 30B 级权重，决策核心 + 6 个扩展以 adapter/head 形式训练；扩展在冻结核心上分支训练，训练目标未公开（未证实）。
- 官方审计与全部评测表见仓库 EVALUATION.md。

## 关键技术

- **单次双向读取 + readout 矩阵**：输入 token 双向互读；每个问题块只读整个输入和自身、不读其他问题块，问题末位 token 经一个 1.7M readout 矩阵直接输出类型化答案——零生成，核心问题每题只增几个 token。
- **冻结核心 + 插件扩展**：扩展为带独立 adapter 与 head 的分支（span/extract 在输入行加 BA x，其余四者仅作用于问题行）；扩展问题在第二遍读取，加载与否核心答案逐 bit 一致。
- **指针头与序数箱头**：extract/span/verify 用指针头对输入特征打分；box 用 4 条边各 128 个序数 bin 回归，track 即逐时刻 box。

## 评估（官方口径）

- **Jev Decision Index** public suite edition 0.3：**74.02 ± 0.48**（held-back 半套，模型选择不可见）；私有测试集 88.39；vision 子榜 77.65。
- **Decision Bench bench-v4**：**95.14%（1,019/1,071），62 个提交中第 1**（2026-12-24 榜；第二名 Microsoft-Decision-1.1 为 94.96%）；客户端观测中位延迟 208ms，准确率-延迟前沿无超越者。
- 扩展 held-out：Extract EM 0.995；Span strict-F1 0.758（Few-NERD）/ 0.710（PII）；Verify F1 0.844 / unsupported 词 0.685；Relation micro-F1 0.791（96 类）；Box IoU≥0.5 占比 0.851；Track 0.794（1 时刻/秒）/ 0.797（2 时刻/秒）。
- 速度（MI325X）：单请求中位 92ms；128 / 1,024 问题 × 2,000 token 文本：542ms / 2.7s（FP8）。

## 局限

- 扩展已知问题：span 对部分日期/时间格式、长文档与密集表格会返回部分或空值；extract 在多个相似值（如发票行金额）中可能选错。
- 单进程只能加载一份 remote code；v1.1 将修复。
- 底座语言覆盖以英文为主，多语言能力未证实。

## Links

- Hugging Face：https://huggingface.co/vllm-sr/mobius-1
- Collection（MOBIUS 1.0）：https://huggingface.co/collections/vllm-sr/mobius-10-6b29e646abb22c91a84a0556
- Space：https://huggingface.co/spaces/vllm-sr/mobius-1
- 免费 API：https://app.vllm-sr.ai
- 底座家族：Muse-Glimmer-1.5-30B（见本站条目）
