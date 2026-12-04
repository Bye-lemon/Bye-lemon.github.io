---
name: "PP-DocLayoutV4"
category: "vision"
tasks: ["detection", "ocr", "document-extraction"]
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
params: "未披露"
context_length: ""
family: "PaddleOCR"
base: "PP-DocLayout_plus-L"
license: "Apache-2.0"
author: "百度"
updated: "2026-12-04"
published: "2026-12"
paper: "https://arxiv.org/abs/2612.04209"
link: "https://huggingface.co/PaddlePaddle/PP-DocLayoutV4"
hf_id: "PaddlePaddle/PP-DocLayoutV4"
downloads: 1
likes: 11
hf_last_modified: "2026-12-03T05:09:01.000Z"
note: "PaddleOCR-VL-1.8 的版式分析组件（2026-12-03），替换 PP-DocLayoutV3：纯视觉 query-based RT-DETR（HGNetV2 backbone + AIFI/FPN-PAN hybrid encoder + Transformer decoder），单次前向输出元素类别、四边形框与阅读顺序，deformation head 额外估计页面 roll/shear/透视供区域校正。D²RO 双关系阅读顺序 + S2R 调和；四边形用可微高斯重叠免裁剪训练；两阶段训练（第二阶段仅训形变头）。版式每页耗时较 V3 -52%；随 1.8 系统 OmniDocBench v1.6 97.44 / Wild 91.18。"
tags: ["paddle", "layout-detection", "document-parsing", "reading-order", "rt-detr", "ocr"]
---

## Overview

PP-DocLayoutV4 是 PaddleOCR-VL-1.8 的版式分析模块权重（Paddle 格式；safetensors 见 PP-DocLayoutV4_safetensors），2026-12-03 与 PaddleOCR-VL-1.8 同期发布。它是一个**纯视觉、基于 query 的端到端版式模型**：单次前向同时预测元素类别、四边形边界与阅读顺序，并额外估计页面级几何形变（roll、剪切、水平/垂直透视），使拍摄歪斜、透视变形的页面区域能在识别前被校正回正视形态。设计上把错误阻断在产生阶段：V3 的级联误差（mask → 多边形 → 排序）被「直接回归四边形 + 显式几何建模 + 双关系排序」替代。

## 模型特点

- **RT-DETR 框架**：HGNetV2 backbone 提多尺度特征，AIFI + FPN/PAN hybrid encoder 做尺度内交互与跨尺度融合，Transformer decoder 解码为一组共享元素 query；**每个 decoder 层有独立类别头与四边形头**（V3 为 encoder 共享头）。
- **四边形表示**：每元素 10 维参数 `[cx, cy, Δx1, Δy1, …, Δx4, Δy4]`（中心 + 四角偏移）；训练用可微高斯近似（Bhattacharyya 距离）度量重叠，无非可微多边形裁剪；增广含直角旋转、≤45° 剪切、随机透视、自然背景、随机裁剪。
- **相对 V3 的量化**：版式每页耗时约 **-52%**（免 mask 传输与多边形后处理）；随 PaddleOCR-VL-1.8 系统的端到端：OmniDocBench v1.6 96.33→97.44，Wild-OmniDocBench 84.83→91.18，Wild 阅读顺序编辑距离 0.1345→0.0635。
- **部署**：默认关闭页面校正；按页自适应选择校正模式（quadrant 置信 <0.9 不动；倾角 ≥2° 整页单应重采样；90° 倍数走无损旋转；其余原样）。

## 训练要点

- **阶段一**：从 PP-DocLayout_plus-L 预训练权重初始化，联合训练 backbone / encoder / decoder / 类别头 / 四边形头 / D²RO 模块。
- **阶段二**：冻结阶段一全部参数，仅训练 deformation head——合成形变 + 摄影退化页面数据，保证几何估计能力加上后检测与排序精度不变。
- **免块边界标注**：D²RO 的 successor 与 precedence 两种关系均从同一阅读索引导出，无需额外人工块标注。

## 关键技术

- **D²RO（Dual-Relation Reading Order）**：局部 successor 关系回答「下一个读谁」，全局 precedence 关系处理跨距离先后；S2R（successor-to-relative reconciliation）把 successor 蕴含的多步先后注入全局分数；推理时结构化解码器建图 → 删最低置信环边 → 组件内拓扑排序（平局看全局 precedence）→ 组件间 precedence 投票定序。
- **deformation head**：页面级形变分解为 roll（象限四分类 + ±45° 残差，最大象限概率即校正置信度）、shear 角、水平/垂直 keystone 系数四组参数。
- **形状先验换鲁棒性**：固定参数量的四边形规避 mask 在相邻区域粘连、背景纹理干扰、mask 碎裂时的错框/割裂/毛边问题。

## 局限

- **参数量未披露**：模型卡与技术报告均未给出权重规模（RT-DETR 级别估计千万级，未证实）。
- **系统级归因**：1.6→1.8 的端到端增益同时含识别模型权重更新，不能全部归因于本模型（官方明确）。
- **格式绑定 Paddle**：主仓为 Paddle 推理权重；safetensors 在独立仓库。页面校正默认关闭，启用需按置信策略逐页决策。
