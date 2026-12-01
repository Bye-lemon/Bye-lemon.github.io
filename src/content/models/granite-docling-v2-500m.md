---
name: "Granite-Docling-V2-500M"
category: "vision"
tasks: ["document-extraction", "ocr"]
modalities_in: ["image"]
modalities_out: ["text"]
languages: ["en", "zh", "ja", "ko", "ar", "de", "es", "fr", "it", "nl", "pl", "pt"]
domains: ["document"]
role: "application"
architecture: "transformer"
training_stage: ["sft"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "0.54B（含 MTP 头 0.58B）"
context_length: "32768"
family: "Granite Docling"
base: "ibm-granite/granite-4.0-350m"
license: "Apache-2.0"
author: "IBM"
updated: "2026-12-01"
published: "2026-11-30"
paper: "https://arxiv.org/abs/2611.37727"
link: "https://huggingface.co/ibm-granite/granite-docling-v2-500m"
hf_id: "ibm-granite/granite-docling-v2-500m"
downloads: 7
likes: 81
hf_last_modified: "2026-11-30T16:53:43.000Z"
note: "Granite Docling V2 小杯：页面图像 → DocLang 结构化标记，九基准 16,205 页 content 1−NED 94.9%，编辑距离较 258M 前代降至 1/4，H100+vLLM+MTP 约 18.5 页/秒。"
tags: ["granite", "docling", "doclang", "ocr", "document-parsing"]
---

## Overview

Granite Docling V2 500M 是 IBM Docling 团队文档解析家族 V2 的小杯成员（技术报告 arXiv:2611.37727），继承 SmolDocling 与 Granite-Docling 258M。它把页面图像转换为 **DocLang**——一种记录元素类型、位置（512 网格上的 4 个 location token）与阅读顺序的 XML 词汇；一次生成给出标题、段落、列表、含合并/表头单元格的表格、LaTeX 公式、代码、带图注与图内文字的图片、页眉页脚，可经 docling-core 无损导出为 Markdown / HTML / JSON。九个基准共 16,205 页上 content 1−NED **94.9%**，高于 Nemotron 3.5 Parse（0.6B）与 Unlimited-OCR 2（3.3B）；相对 258M 前代编辑距离从 20.6% 降至 5.1%。同族另有 2B 版本。

## 模型特点

- **精度超尺寸**：94.9% content 1−NED 汇总 9 个基准；表格用 OTSL 单元格 token（`<ched/>` 表头 / `<fcel/>` 填充 / `<nl/>` 换行 + 合并 token），公式为 LaTeX，行内上下标/粗体/手写标记内嵌正文。
- **自适应视觉预算**：学习得到的密度路由器读视觉特征，普通页 64 token/tile，报纸/小字号 CJK 等密集页自动改走 256 token/tile 重编码。
- **结构即输出**：每个元素带类型与包围盒；图片读类型、图注与图内文字（`<detailed>` prompt 追加描述），不是跳过。
- **任务 prompt 按需解码**：`<doclang> [<table>, <formula>]` 等组合（ocr/table/formula/picture/code/layout/detailed 七类）只生成所需部分，格式必须严格（单空格、尖括号、逗号分隔）；不支持自由指令。
- **多语言与手写**：12 语，CJK、印地、俄、阿及中英混排显著强于 258M；手写笔记表单可读，印刷体仍更准。
- **快且轻**：H100 + vLLM + MTP 投机解码约 18.5 页/秒（无 MTP 约 14.2），Transformers / vLLM 均可跑。

## 训练要点

- 基于 **ibm-granite/granite-4.0-350m** 微调：视觉编码器 157M + 语言解码器 387M + 密度路由器 0.1M；3 层 MTP 头（各 11M）仅供投机解码起草。
- DocLang 是 SmolDocling/258M 所用 DocTags 的继任格式，每个标签与坐标只占一个 token，整页结构成本远低于 HTML。
- **重要使用约束**：解码必须 `skip_special_tokens=False`，否则 DocLang 标签与位置 token 被吞；路由器判定花一次视觉编码前向，批处理时按路由分组。
- **评测口径注意**：所有系统对"转换成 DocLang 并经人工修订"的统一真值评分，同一评分器同一路径，与原始基准/榜单分数**不可比**。

## 关键技术

- **DocLang 表示**：类型 + 4 位置 token + 内容 + OTSL 表格 + LaTeX 公式，可无损还原为 DoclingDocument 再导出多格式。
- **密度路由器**：一次视觉前决定在 64 与 256 token/tile 间选路，把算力花在密集页上。
- **MTP 投机解码**：自带多 token 预测头，vLLM 下 3 token 起草再校验，吞吐 +30%。

## 局限

仅接受 `<doclang>` 及任务 prompt，不跟随自由指令或问答；手写识别弱于印刷体；DocLayNet v2 与 Creative Layouts 为内部 held-out 基准（页面与真值未公开）；上述分数与公开榜单不可比。整页转换场景应搭配 Granite Docling V2 2B 或下游工作流。
