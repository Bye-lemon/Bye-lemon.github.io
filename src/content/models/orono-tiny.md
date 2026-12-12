---
name: "Orono Tiny"
category: "multimodal"
tasks: ["ocr", "document-extraction"]
modalities_in: ["image", "document"]
modalities_out: ["text"]
languages: ["ja"]
domains: ["document"]
role: "application"
architecture: "hybrid"
training_stage: ["sft"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "检测 2.3M / 识别 2.06M / 读序 7.2M（INT8 ONNX）"
context_length: ""
family: "Orono"
base: "RepViT-M0.6（检测器初始化）"
license: "MIT"
author: "Mori-kamiyama（森川結太）"
updated: "2026-12-11"
published: "2026-12-09"
paper: ""
link: "https://huggingface.co/Mori-kamiyama/orono-tiny"
hf_id: "Mori-kamiyama/orono-tiny"
downloads: 0
likes: 2
hf_last_modified: "2026-12-11T06:10:46.000Z"
note: "日文竖排/横排混排纸面 OCR 三模型流水线：orono-det 行检测（RepViT-M0.6 初始化）+ orono-rec 行识别（CTC，8,707 字 + blank，纵横分模型）+ orono-order 读序（koruri）；也可用无模型的 NDLOCR-Lite 块 XY-cut 规则读序。INT8 ONNX 权重，浏览器 WASM / Node CLI / Python（图像·PDF·可检索 PDF）/ CUDA turbo 四种运行方式。MIT。"
tags: ["ocr", "japanese", "vertical-text", "reading-order", "onnx", "ctc", "repvit"]
---

## Overview

Orono Tiny 是森川結太（Mori-kamiyama）2026-12-09 发布的日文 OCR 模型群，目标是从竖排・横排混排的纸面图像中取出行本文、4 点坐标和阅读顺序。由三个小模型组成：行检测 `orono-det`、行识别 `orono-rec`、读序 `orono-order`；读序也可用无权重的规则方案 NDLOCR-Lite 块 XY-cut（`--order ndl-xycut`）。权重为 INT8 ONNX，附带 PyTorch FP32 原始权重（turbo 用）。

## 模型特点

- **三段流水线**：检测（koume，2.3M）→ 识别（kibinago，纵/横各 2.06M，CTC，词表 8,707 字 + blank）→ 读序（koruri，7.2M）；每段可独立替换，读序可切换规则模式。
- **极轻量**：全部 ONNX INT8，浏览器 WASM 可直接跑（官方 demo Space 无服务器端推理）；Node CLI 首次运行自动下载并 SHA-256 校验。
- **多运行方式**：浏览器 demo、`npx @orono-ocr/cli`、`orono-ocr` Python 库（图像 / PDF / 可检索 PDF）、`turbo/` CUDA 批处理（L40S fp16 b16）。
- **速度 / 精度**（VJRODa 开发 61 页、62,775 字，官方自测口径）：ONNX CPU 1.83 页/秒、全文 CER 2.914%（orono-order）/ 3.896%（XY-cut）；turbo L40S 17.9~30.6 页/秒、CER 2.625%~3.955%。

## 训练要点

- **检测器初始化**：RepViT-M0.6 distill 300e（THU-MIG，Apache-2.0，预训练源 ImageNet-1k）。
- **学习数据**（全部只列出来历，数据本体不随模型分发）：市報のおがた（CC BY 4.0）、近代雑誌 OCR 学習用データセット v1（CODH・国語研究所，CC BY 4.0）、PDM OCR Dataset Part 1 / NDL 実スキャン（PDM 1.0）、OCR-Synthetic-Multilingual-v1（NVIDIA，CC BY 4.0）、FinePDFs（ODC-By 1.0）、LLM-jp PDF Collection v1（日本著作権法 30 条の 4 情報解析）、ETL9B（縦校准・合成行素材）、JSSODa / Synth-JDoc / 青空文庫公版作品 / Common Voice 日文句（CC0）等合成与语料池。
- **读序辅助标注**：DeepSeek 输出用于直方市広報的部分顺序标签（§4.2 条款）。
- **排除项**：OmniDocBench / ReadingBank / CompHRDoc / ROOR 训练过的读序权重不在分发物内；VJRODa 仅作开发评估不参与训练。

## 关键技术

- **三模型解耦 + 规则回退**：读序既可神经网络（koruri）也可 NDLOCR-Lite 块 XY-cut，给 CPU 场景留零模型路径。
- **tiny 化设计**：检测 2.3M / 识别 2.06M / 读序 7.2M 的参数规模，配合 INT8 量化实现浏览器端实时。
- **可审计分发**：manifest.json / weights-manifest.json 记录全文件 SHA-256、源 checkpoint、训练 run 与 commit；safetensors 元数据只含结构配置与字符表。

## 局限

- 面向日文活字文档：手写、くずし字、縁取り装飾文字、表格结构复原、数学 LaTeX 化都不支持。
- 图・表・数式区域不参与检测与读序，可能被误拾为文本行。
- 读序辅助标注来自 DeepSeek 输出，模型提供方未对上游生成内容做额外事实核验。
- 开发评估集 VJRODa 仅 61 页，独立第三方评测不足。

## Links

- 模型：https://huggingface.co/Mori-kamiyama/orono-tiny
- 推理代码：https://github.com/Mori-kamiyama/orono-ocr
- 浏览器 demo：https://huggingface.co/spaces/Mori-kamiyama/orono-tiny-demo
