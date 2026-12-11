---
name: "Stockmark-OCR"
category: "multimodal"
tasks: ["ocr", "document-extraction"]
modalities_in: ["image", "document"]
modalities_out: ["text"]
languages: ["ja"]
domains: ["document"]
role: "application"
architecture: "dense"
training_stage: ["sft", "dpo", "rlhf"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "0.8B"
context_length: ""
family: ""
base: "Qwen3.5-0.8B-Base"
license: "Apache-2.0"
author: "Stockmark"
updated: "2026-12-11"
published: ""
paper: ""
link: "https://huggingface.co/stockmark/Stockmark-OCR"
hf_id: "stockmark/Stockmark-OCR"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "0.8B 端到端日文结构化 OCR：单页图像输出 JSON（块类别、边界框、转写、阅读顺序），处理竖排/横排混排、段组与见开き非局部阅读顺序、超大字符集与手写。三阶段训练：render-as-annotation 合成页 SFT（约 60 万页）→ 可验证偏好优化（DPO，PDF 文本层打分）→ 在线 DAPO（复合可验证奖励）。OmniDocBench-JASyn 总分 93.58 超 MistralOCR-4.1 与所有日文 OCR 模型。vLLM OpenAI 兼容端点。Apache-2.0。"
tags: ["ocr", "japanese", "document-parsing", "vlm"]
---

## Overview

Stockmark-OCR 是 Stockmark 发布的 0.8B 端到端结构化 OCR 模型，面向复杂日文文档（竖排、多栏段组、见开き跨页、振假名、 warichū、手写）。单页图像输入，输出页面全部块的 JSON：类别、边界框、转写内容与阅读顺序。以 OpenAI 兼容端点（vLLM）提供服务，固定任务提示 `STMK OCR`，输出约定（类别、坐标、HTML 表格、LaTeX 公式、竖排阅读顺序、振假名）由权重习得。

## 模型特点

- **小模型打大模型**：0.8B 参数在 OmniDocBench-JASyn（518 页合成日文，14 种版式）总分 93.58，超过 MistralOCR-4.1（93.07）、MinerU2.5-Pro（92.08）与 125B-A6B 的 Qwen3.8-Flash-Next（91.64）；VJRODa 真实竖排文档 CER 0.0628 为全体最低。
- **端到端 JSON 输出**：不依赖版面检测器、OCR 引擎或 PDF 文本层，一个模型完成块分类、定位、转写与阅读顺序。
- **基座**：Qwen3.5-0.8B-Base（image-text-to-text，transformers）。

## 训练要点

三阶段后训练：

1. **SFT**：约 60 万合成页。数据引擎采用 render-as-annotation——页面以 HTML/CSS 描述并渲染，块类别、框、阅读顺序与文本直接取自渲染过程，天然全标注。覆盖竖排、纵中横、warichū、振假名、见开き与合成手写，带难度课程。
2. **可验证偏好优化（VPO/DPO）**：on-policy 偏好数据——模型在真实 born-digital PDF 页上的多样本，以 PDF 文本层自动打分，最优样本为正例、贪心输出为负例。
3. **可验证策略优化（DAPO）**：在线强化学习，复合可验证奖励惩罚漏字、文字吞入图内、局部重复、幻觉图号与跨页顺序错误。

已知边界：真实手写（JaWildText）弱于大型通用 VLM——手写训练数据全为合成。

## 关键技术

- **Render-as-annotation 数据引擎**：HTML/CSS 描述→渲染→标签自动获得，解决日文文档标注稀缺。
- **可验证奖励的偏好/强化学习链路**：PDF 文本层与规则化错误类型提供无需人工标注的奖励信号。
- **评测组合**：OmniDocBench-JASyn（合成日文端到端）、VJRODa（真实竖排）、JaWildText（真实手写），16 模型三分组对照（通用 VLM / 专用解析 / 日文 OCR）。
