---
name: "Granite-Vision-5.0-4B"
category: "vision"
tasks: ["document-extraction", "ocr", "qa", "captioning"]
modalities_in: ["image", "text"]
modalities_out: ["text"]
languages: ["en", "de", "es", "fr", "ja", "pt", "ar", "cs", "it", "ko", "nl", "zh"]
domains: ["document"]
role: "application"
architecture: "transformer"
training_stage: ["sft", "rlhf"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "4B（3.4B LLM + 0.6B 视觉）"
context_length: ""
family: "Granite Vision"
base: "ibm-granite/granite-4.1-3b"
license: "Apache-2.0"
author: "IBM Research"
updated: "2026-12-01"
published: "2026-11-30"
paper: ""
link: "https://huggingface.co/ibm-granite/granite-vision-5.0-4b"
hf_id: "ibm-granite/granite-vision-5.0-4b"
downloads: 55
likes: 26
hf_last_modified: "2026-11-29T08:46:51.000Z"
note: "IBM 文档智能 VLM：图表数据提取/复杂表格/KVP/图片描述，与 Granite Docling v2（解析）、Granite Embedding Vision（检索）组成三件套；GRPO 任务族后训练。"
tags: ["granite", "vision-language-model", "chart-extraction", "table-extraction", "grpo", "docling"]
---

## Overview

Granite Vision 5.0 4B 是 IBM 的紧凑视觉语言模型，专注**视觉文档理解**：从图表提取数据、把复杂表格转为结构化格式、从表单与发票抓字段、描述图像与图表。它与 Docling 互补——converter 解析页面，Granite Vision 抽取其中复杂视觉元素的数据。与 Granite Docling v2（整页解析）、Granite Embedding Vision（图文检索）组成 IBM 文档智能三件套。语言模型初始化自 **Granite-4.1-3B**，视觉编码器为 SigLIP2（3.4B LLM + 0.6B 视觉/projector）。架构沿用 Granite Vision 4.1 4B，prompt 基本兼容（唯一例外：弃用 `<tables_json>`，改推更紧凑的 `<tables_html>` / `<tables_otsl>`）。2026-11-30 发布，Apache-2.0。

## 模型特点

- **图表**：Chart2CSV / Chart2Summary / Chart2Code（生成可复现图表的 Python 代码），多面板图表逐面板提取 CSV + 整图摘要；图表抽取支持 **12 种语言**（5.0 新增）。
- **复杂表格**：裁剪表格（含合并单元格与复杂版式）转 HTML 或 OTSL，TEDS 评分。
- **KVP 抽取**：按 JSON Schema 从发票/收据/表单抽取字段（VAREX 基准）。
- **图像/图表描述**与简单文档问答；UI 截图元素抽取（包围盒+类别+文本）。
- **5.0 新能力**：多面板图表（新）、多语言图表 12 语 + 中日表格（新）。
- **GRPO 后训练**：图表/表格/KVP/UI 四任务族各自训练 LoRA（rank 32，各 50 步 × 512 prompt × 8 completion），合并为 rank-128 折入权重；11 基准均分 4.1 → SFT 86.8 → GRPO **87.4**。
- 生态：Transformers（≥5.8.1）/ vLLM（≥0.32 原生）/ MLX VLM（Apple Silicon）/ Docling（≥2.151.0 图表 preset）。

## 训练要点

- **三阶段**：① 预训练/对齐——从 Granite-4.1-3B + SigLIP2 出发，训练视觉-LLM projectors 与注入层；② SFT——LoRA 适配（LLM rank 256），数据重做：歧义 prompt 改写为明示期望输出、输出约定逐样本变化并在 prompt 中指定、逐源审计清洗去重、仅做答案保持型图像增广（缩放/模糊/重采样/JPEG 压缩/噪声/亮度对比度，不裁剪以保坐标有效）；③ GRPO 任务族奖励（GriTS / GriTS-Con / 字段匹配 / UI 匹配+box F1，各自 LoRA）。
- **数据**：ChartNet 百万级图表数据（代码驱动增广管线，含渲染代码/图像/CSV/摘要对齐），新增加语言图表子集（11 语约 420 万样本）与多面板子集；表格含约 21.7 万中日样本；通用指令数据沿用 Granite Vision 指令跟随数据集。
- **基础设施**：IBM BlueVela，预训练+SFT 32×H100 约 200 小时；GRPO 每适配器 4 GPU 约 12 小时。

## 关键技术

- **SigLIP2 视觉编码**：图像切 384×384 瓦片 + 降采样全局视图，独立编码。
- **Window Q-Former projectors**：每 4×4 patch 窗口经 cross-attention 压成 2×2 token（4× 压缩）。
- **DeepStack 变体 8 层注入**：LayerDeepstack（4 个视觉深度特征逆序注入不同 LLM 层）+ SpatialDeepstack（最深特征按 4 组空间拆分注入后续层保留细粒度细节）。
- **GRPO 任务族奖励**：按评测口径定制奖励（TEDS 系的 GriTS / GriTS-Con、字段级 JSON 匹配、UI 元素匹配 + box F1），无方差组过滤，KL 惩罚锚定 SFT 模型。

## 局限

不做整页转换（整页用 Granite Docling v2）；开放式任务弱于通用 VLM；指令仅英文，多语言限于图表 12 语与中日表格，且摘要任务对非英语图表可能过度翻译（故中日只报 Chart2CSV）；输出需在高风险文档流程中校验（幻觉风险）。相关论文引用为 ChartNet（arXiv:2603.27064）。
