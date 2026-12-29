---
name: "DT-OCR-1.0"
category: "vision"
tasks: ["document-extraction", "ocr"]
modalities_in: ["image", "document"]
modalities_out: ["text"]
languages: ["en", "zh"]
domains: ["document"]
role: "application"
architecture: "transformer"
training_stage: ["continual", "sft"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "0.8B（识别模型 BF16，权重约 1.7 GiB；24 语言层 + 12 视觉层）"
context_length: ""
family: "DT-OCR"
base: "Qwen3.5"
license: "Apache-2.0"
author: "InclusionAI（蚂蚁数科）"
updated: "2026-12-29"
published: "2026-12"
paper: ""
link: "https://huggingface.co/inclusionAI/DT-OCR-1.0"
hf_id: "inclusionAI/DT-OCR-1.0"
collection_models: []
downloads: 0
likes: 14
hf_last_modified: "2026-12-28T11:20:59.000Z"
note: "蚂蚁数科 InclusionAI 的 0.8B 文档 OCR：Qwen3.5 微调，识别印刷文本、LaTeX 公式与复杂表格（OTSL）。两种用法：裁剪块直跑（transformers/vLLM），或配 PP-DocLayoutV4 版式做整页解析出 Markdown/JSON。OmniDocBench v1.6 97.83 官方口径第一（对比 PaddleOCR-VL-1.8 的 97.44）、Real5 94.07 第二；单 A800 4.09 页/秒（并发 160）。Apache-2.0。"
tags: ["ocr", "document-parsing", "table-recognition", "formula-recognition", "otsl", "latex", "qwen3.5", "vllm", "apache-2.0"]
---

# DT-OCR-1.0

## Overview

DT-OCR-1.0 是 InclusionAI（蚂蚁数科）2026-12-28 开源的 **0.8B 文档 OCR 模型**，Qwen3.5 微调，做三件事：印刷文本识别、数学公式转 LaTeX、复杂表格结构重建。定位与同月发布的 PaddleOCR-VL-1.8 正面竞争——同量级（0.8B vs 0.9B）、同两阶段方案、同榜单口径。

两种用法：

1. **元素级识别**：直接对裁剪好的 `text` / `table` / `formula` 图像跑模型（HF `transformers` 或 vLLM），三个固定任务 prompt。
2. **整页解析**：配 [PP-DocLayoutV4](https://huggingface.co/PaddlePaddle/PP-DocLayoutV4)（Paddle 版式模型，需单独下载）做版面检测与阅读顺序，逐块识别后导出 **Markdown**（HTML 表格 + LaTeX 公式）和带坐标的结构化 **JSON**。配套 GitHub 仓库提供 CLI、Python SDK 与 HTTP API。

## 模型特点

- **架构**：视觉语言模型，24 语言层 + 12 视觉层；任务 prompt 固定——text 用 "Extract the text in the image."，table 输出 **OTSL** 标记（`<fcel>/<ecel>/<lcel>/<ucel>/<xcel>/<nl>`，可转 HTML），formula 输出 LaTeX。
- **轻量**：权重约 1.7 GiB（BF16），16GB 显存卡可服务（预留 6 GiB KV cache）。
- **输入**：多页 PDF、PNG/JPEG/WebP/BMP/TIFF；图像超 2048px 自动缩略。
- **输出**：Markdown 或结构化 JSON（块坐标 + 阅读顺序）。

## 训练要点

- 底座 Qwen3.5，0.8B 识别参数（BF16）。训练数据构成与完整训练参数未披露，技术报告承诺后续发布（截至 2026-12-29 未出）。
- 整页管线复用百度 PP-DocLayoutV4 做版式（与本站 PaddleOCR-VL-1.8 条目中的版式模型同一来源，DT-OCR 单独拉取而非随权重分发）。

## 关键技术

- **OTSL 表格表示**：表格用 OTSL token 序列输出，结构上比 HTML 直出更规整，再经 `dtocr.postprocess.otsl.convert_otsl_to_html` 转 HTML。
- **vLLM 高并发服务**：官方给 `vllm==0.17.0` + `transformers==5.9.0` + `mistral_common==1.10.0` 的固定组合（vLLM 元数据 pin 住 transformers<5，需手动升级）；高并发下 vLLM 异步 tokenizer 有已知 race（HTTP 400 "Already borrowed"），官方客户端自动重试。
- **HPS 加速**：接 PaddleX High Stability Serving 后到 6.77 页/秒。

## 评估（官方口径）

- **OmniDocBench v1.6**（1,651 页）：**97.83 总分第一**——Text Edit 0.0251（归一化编辑距离，越低越好）、Formula CDM 98.90、Table TEDS 97.11、Table TEDS-S 98.75。对比：PaddleOCR-VL-1.8 官方口径 97.44（2026-12-03），两家都是「对比系统第一」的 vendor claim，第三方复现缺失。
- **Real5-OmniDocBench**：**94.07 总分，18 个对比模型中第二**（Text 96.18 / Formula CDM 91.20 / Table TEDS 94.81 / TEDS-S 97.14）。注意：其中 16 个模型的分数直接取自 PaddleOCR-VL-1.8 模型卡，DT-OCR 与 PaddleOCR-VL-1.8 是自家评测协议跑的——榜首即 PaddleOCR-VL-1.8（94.67）。
- **吞吐**：单 A800 同步推理、并发 160 下 **4.09 页/秒**，双榜均分 95.95；HPS 下 6.77 页/秒、均分 95.94。官方口径「精度与吞吐双第一」。

## 局限

- 官方自述：可能漏字、拆数字、误读公式、阅读顺序排错；重要数值/公式/扫描件需对原件复核。
- 多页文件逐页处理，**不做跨页表格拼接**，不支持图表问答。
- 无技术报告，训练细节空白；榜单均为官方自跑口径。
- 整页解析依赖 Paddle 生态组件（PP-DocLayoutV4 + 可选 GPU 版 PaddlePaddle），部署链条比单模型重。

## Links

- Hugging Face：https://huggingface.co/inclusionAI/DT-OCR-1.0
- GitHub：https://github.com/ant-research/DT-OCR（dtocr CLI / SDK / HTTP API）
- 版式模型：PP-DocLayoutV4（见本站条目）
- 同生态位竞品：PaddleOCR-VL-1.8（见本站条目）
