---
name: "PaddleOCR-VL-1.8"
category: "vision"
tasks: ["document-extraction", "ocr"]
modalities_in: ["image", "document"]
modalities_out: []
languages: ["en", "zh", "multilingual"]
domains: ["document"]
role: "application"
architecture: "transformer"
training_stage: ["continual", "sft"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "0.9B（识别模型，架构同 1.5/1.6 仅更新权重）；版式模型 PP-DocLayoutV4 参数量未披露"
context_length: ""
family: "PaddleOCR-VL"
base: "ERNIE-4.5-0.3B & NaViT；识别模型自 PaddleOCR-VL-1.6 继续训练"
license: "Apache-2.0"
author: "百度"
updated: "2026-12-04"
published: "2026-12"
paper: "https://arxiv.org/abs/2612.04209"
link: "https://huggingface.co/PaddlePaddle/PaddleOCR-VL-1.8"
hf_id: "PaddlePaddle/PaddleOCR-VL-1.8"
downloads: 51
likes: 359
hf_last_modified: "2026-12-03T07:53:57.000Z"
note: "PaddleOCR-VL 1.8（2026-12-03）：两阶段文档解析——新版式模型 PP-DocLayoutV4（四边形回归 + 页面形变校正 + D²RO 阅读顺序）+ 0.9B 识别模型（架构同 1.5/1.6，权重更新，罕见字/民族文字/复杂表格公式数据重建）。OmniDocBench v1.6 97.44、Real5 94.67、MDPBench 91.02（17 语）、Wild 91.18，均为对比系统第一；CMLOCRBench 0.868（8 种民族文字）；单 A100 4.34 页/秒。系 PaddleOCR-VL-1.6 的直接升级，按代际替换规则取代 1.6 条目。"
tags: ["paddle", "ocr", "document-parsing", "layout", "multilingual", "ernie", "navit"]
---

## Overview

PaddleOCR-VL-1.8（技术报告 arXiv:2612.04209）是百度 2026-12-03 发布的文档解析系统，沿用系列两阶段设计：版式分析 + 区域识别。1.8 的架构变化集中在版式侧——新模型 **PP-DocLayoutV4** 一次前向输出元素类别、四边形框和阅读顺序，并新增页面几何形变估计（roll / shear / 透视）用于识别前校正；识别侧 0.9B 模型（ERNIE-4.5-0.3B 语言底座 + NaViT 视觉）**网络架构与 1.5/1.6 完全相同，仅更新权重**，训练数据围绕罕见字、少数民族文字、复杂表格与公式重建。系统级成绩：OmniDocBench v1.6 **97.44**、Real5-OmniDocBench 94.67、MDPBench（17 语言）91.02、Wild-OmniDocBench 91.18，均为所对比的专业 OCR 与通用多模态系统（Gemini 4 Argon、GPT-6 Astra、Claude Opus 5.5、Qwen3.8-Max-0902）中最高；单 A100 端到端 **4.34 页/秒**（1.34–1.57× 于次快系统）。

## 模型特点

- **版式新模型 PP-DocLayoutV4**：直接回归四边形（10 维参数化，去掉了 V3 的 mask 分支）；deformation head 预测页面级 roll / shear / 水平垂直透视系数供区域校正；**D²RO** 双关系阅读顺序——局部 successor 关系 + 全局 precedence 关系，配 S2R 调和与结构化解码器。版式每页耗时较 V3 降约 52%。
- **识别长尾重建**：罕见汉字 1−CER 从 47.92 提至 98.91；CMLOCRBench（藏文、传统蒙古文、维吾尔文、哈萨克文、凉山规范彝文、朝鲜文、壮文、白文 8 种民族文字）0.868（最强基线 0.703）。
- **文档级重建**：轻量后处理跨页重建标题层级、续表、断段，MPDocBench 从 79.02（页拼接）提至 87.80。
- **吞吐**：异步 serving 流水线 + 视觉编码批量化的 A100 上 4.34 页/秒；图表与印章识别默认关闭（对应区域保留为图像）。
- **对比 1.6（PP-DocLayoutV3）**：OmniDocBench 96.33→97.44，Wild 84.83→91.18，Wild 阅读顺序编辑距离 0.1345→0.0635；Real5 扭曲/形变子集 +2.12 / +2.10 分。

## 训练要点

- **识别模型**：从 PaddleOCR-VL-1.6 权重继续训练，全参数 SFT；数据引擎闭环——候选区块挖掘 → 与开发/测试参考去污染 → 按任务标注修复 → 混合全参 SFT；开发集区块级诊断把反复出错转为新挖掘规则、覆盖缺口转为合成规格，迭代下一轮。
- **版式模型两阶段**：阶段一从 PP-DocLayout_plus-L 预训练权重初始化，联合训练 backbone / encoder / decoder / 类别头 / 四边形头 / D²RO；阶段二冻结以上全部，只用合成形变 + 摄影退化页面训练 deformation head——使几何估计不影响已训好的检测与排序精度。
- **四边形监督免裁剪**：用可微高斯近似（Bhattacharyya 距离）度量几何重叠，端到端训练无非可微多边形裁剪；增广覆盖 90° 旋转、≤45° 剪切、随机透视、自然背景与随机裁剪。

## 关键技术

- **D²RO 阅读顺序**：把「块内连续」与「块间先后」拆成两种关系，均从同一阅读索引导出、无需额外块边界标注；结构化解码器建图 → 破环 → 组件内拓扑排序（平局由全局 precedence 裁决）→ 组件间投票排序。
- **页面几何校正策略**（默认关闭，按页自适应）：quadrant 置信 <0.9 不校正；残差旋转/剪切/边倾角达 2° 则整页单应变换重采样；纯 90° 倍数旋转走无损直角旋转；其余保留原裁图。
- **异步流水线**：视觉编码批量化与识别解耦，是 4.34 页/秒吞吐的主要来源。

## 局限

- **Paddle 权重格式**：主仓发布 Paddle 推理权重（inference.pdiparams），safetensors 需另取 PP-DocLayoutV4_safetensors / 官方 PaddleOCR 3.8 流水线镜像。
- **系统级归因**：1.6→1.8 的端到端增益同时来自版式与识别权重更新，不能全部归因于 PP-DocLayoutV4（模型卡明确说明）。
- **对比口径**：分数对比含 Gemini 4 Argon / GPT-6 Astra 等商用系统，出自官方技术报告；图表、印章识别默认关闭。
