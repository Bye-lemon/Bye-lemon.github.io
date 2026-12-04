---
name: "UniTranslator"
category: "multimodal"
tasks: ["translation", "image-generation"]
modalities_in: ["image", "text"]
modalities_out: ["image"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: ""
params: ""
context_length: ""
family: "UniTranslator"
base: ""
license: "FluxDev Non-Commercial License"
author: "SeerRay-Lab"
updated: "2026-12-04"
published: "2026-10"
paper: ""
link: "https://huggingface.co/SeerRay-Lab/Unitranslator"
hf_id: "SeerRay-Lab/Unitranslator"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "ECCV 2026 图像内机器翻译（IIMT）：图 + 翻译指令 → 预测译文并把译文渲染回原文区域，保场景/布局/排版；UGAM 对齐翻译理解与生成条件。许可见卡（非标准）。"
tags: ["iimt", "image-translation", "eccv-2026", "scene-text", "rendering"]
---

# UniTranslator

## Overview

UniTranslator 是 SeerRay-Lab 的**图内机器翻译**（in-image machine translation, IIMT）框架，ECCV 2026 接收：输入图像 + 翻译指令，预测译文并把译文**渲染回源文字区域**，尽量保持周围场景、布局与字体排版。端到端，无需 OCR-翻译-重排版三段流水线。

## 模型特点

- **理解-生成对齐模块（UGAM）**：对齐「翻译理解」表征与图像生成条件，减少预测译文与渲染文本间的语义不一致。
- 单模型完成翻译 + 场景保持渲染，适合海报/菜单/界面截图本地化。

## 局限性

- 许可非标准（卡片未用 SPDX），商用需自查。
- 参数量未公开（未证实）；艺术字体与复杂背景渲染质量受限。

## Links

- Hugging Face：https://huggingface.co/SeerRay-Lab/Unitranslator
