---
name: "LibreYOLO26 Series"
category: "vision"
tasks: ["detection", "segmentation", "classification"]
modalities_in: ["image"]
modalities_out: []
languages: ["en"]
domains: []
role: ""
architecture: "cnn"
training_stage: []
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "3.38M（n）/ 9.18M（s）/ 12.37M（m）/ 31.39M（l）/ 55.18M（xl）"
context_length: ""
family: "YOLO"
base: ""
license: "Apache-2.0"
author: "LibreYOLO（Xuban Ceccon）"
updated: "2026-12-30"
published: "2026-12"
paper: ""
link: "https://huggingface.co/collections/LibreYOLO/libreyolo26"
hf_id: ""
hf_collection: "LibreYOLO/libreyolo26-6b2d1d32b6c4721f06db6f80"
collection_models: ["LibreYOLO/LibreYOLO26n", "LibreYOLO/LibreYOLO26s", "LibreYOLO/LibreYOLO26m", "LibreYOLO/LibreYOLO26l", "LibreYOLO/LibreYOLO26xl", "LibreYOLO/LibreYOLO26n-seg", "LibreYOLO/LibreYOLO26s-seg", "LibreYOLO/LibreYOLO26m-seg", "LibreYOLO/LibreYOLO26l-seg", "LibreYOLO/LibreYOLO26xl-seg", "LibreYOLO/LibreYOLO26n-pose", "LibreYOLO/LibreYOLO26s-pose", "LibreYOLO/LibreYOLO26m-pose", "LibreYOLO/LibreYOLO26l-pose", "LibreYOLO/LibreYOLO26xl-pose", "LibreYOLO/LibreYOLO26n-obb", "LibreYOLO/LibreYOLO26s-obb", "LibreYOLO/LibreYOLO26m-obb", "LibreYOLO/LibreYOLO26l-obb", "LibreYOLO/LibreYOLO26xl-obb", "LibreYOLO/LibreYOLO26n-cls", "LibreYOLO/LibreYOLO26s-cls", "LibreYOLO/LibreYOLO26m-cls", "LibreYOLO/LibreYOLO26l-cls", "LibreYOLO/LibreYOLO26xl-cls", "LibreYOLO/LibreYOLO26n-obj365", "LibreYOLO/LibreYOLO26s-obj365", "LibreYOLO/LibreYOLO26m-obj365", "LibreYOLO/LibreYOLO26l-obj365", "LibreYOLO/LibreYOLO26xl-obj365"]
downloads: 3331
likes: 6
hf_last_modified: "2026-12-27T16:43:38.000Z"
note: "LibreYOLO26：Apache-2.0 的开放 YOLO 家族，5 种尺寸 × 6 种任务（检测/分割/姿态/旋转框/分类/Objects365）共 30 个检查点。骨干从 D-FINE Objects365 检查点热启动，先训 Objects365 v2 再微调 COCO。xl 检测 57.7 box mAP、55.18M 参数、T4 14.0ms。权重与代码均 Apache-2.0，是 Ultralytics YOLO26（AGPL-3.0）的自由许可替代。"
tags: []
---

# LibreYOLO26 Series

## Overview

LibreYOLO26 是 LibreYOLO 组织发布的**自由许可 YOLO 家族**，对标 Ultralytics YOLO26 的「单家族全覆盖」定位：同一架构给出 **5 种尺寸（n/s/m/l/xl）× 6 种任务（检测 / 实例分割 / 姿态 / 旋转框 OBB / 分类 / Objects365）共 30 个开放检查点**。与 Ultralytics YOLO26（AGPL-3.0）的核心差异是许可：权重以 **Apache-2.0** 发布，可自由商用。运行库为 pip 包 `libreyolo`（≥1.10.0），权重首次使用时自动下载。

家族成绩（COCO val2017，输入 640×640）：检测 xl **57.7 box mAP**，分割 xl **49.5 mask mAP**，姿态 xl **72.4 keypoint mAP**，旋转框 xl **43.3 rotated mAP**，分类 xl **84.3 top-1**。参数量 3.38M–55.18M，T4 延迟 1.80–14.00ms。

## 模型特点

- **五尺寸五任务**： Detect / Segment / Pose / Orient / Classify / Objects365 全任务矩阵，权重命名 `-seg`、`-pose`、`-obb`、`-cls`、`-obj365`，一套 pip 库统一加载。
- **Apache-2.0 权重**：对 AGPL 敏感的商用场景可直接选用；NOTICE 文件列出所借鉴工作的署名。
- **Objects365 中间检查点**：每个尺寸额外发布在 Objects365 v2 上训练的 `-obj365` 模型（xl 40.6 mAP），可作为下游微调起点。
- **微调适配**：RF100-VL（100 个真实数据集上训练后平均）xl 得 61.3 mAP，官方称高于同尺寸其他流行 YOLO。

## 成员与成绩

| 尺寸 | 参数 | FLOPs | T4 延迟 | Detect | Segment | Pose | OBB | Classify | Objects365 |
|:--|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| n | 3.38M | 8.7G | 1.80ms | 41.8 | 36.3 | 56.9 | 37.2 | 73.4 | 21.7 |
| s | 9.18M | 27.5G | 3.78ms | 50.7 | 43.5 | 66.3 | 40.1 | 75.4 | 30.8 |
| m | 12.37M | 38.7G | 4.70ms | 52.4 | 45.4 | 69.0 | 41.2 | 79.9 | 32.9 |
| l | 31.39M | 95.1G | 8.54ms | 56.0 | 48.0 | 71.1 | 42.0 | 82.4 | 37.5 |
| xl | 55.18M | 173.8G | 14.00ms | **57.7** | **49.5** | **72.4** | **43.3** | **84.3** | **40.6** |

> 单位：Detect/Segment/Pose/OBB 为对应 mAP，Classify 为 top-1（%），Objects365 为 mAP。

## 训练要点

- **三阶段配方**：HGNetv2 骨干从 D-FINE 的 Objects365 检查点（`dfine_x_obj365.pth`，其上游为 PaddleClas ImageNet 权重）热启动 → 在 Objects365 v2 上训练完整检测器（产出 `-obj365`）→ 在 COCO train2017 上微调（产出正式模型）。
- 训练框架与评测方法学见 GitHub 论文仓库（libreyolo26），正式学术论文未见，引用形态为 Zenodo 软件条目（DOI 10.5281/zenodo.25725781）。

## 关键技术

- **YOLO26 架构的自由许可复现**：沿用 YOLO26 家族「端到端、无 NMS」路线与 HGNetv2 骨干，但从开放数据重新训练，权重不携带 AGPL 约束。
- **任务头矩阵**：检测、mask 分割、关键点、旋转框、分类头共享同一骨干，统一发布。

## 局限

- 无同行评审论文，成绩均为官方自报；与 Ultralytics YOLO26 的逐项对比官方未给出。
- 生态（教程、部署工具、社区权重）尚不如 Ultralytics 成熟； likes/downloads 很低，成熟度待观察。

## Links

- Collection：https://huggingface.co/collections/LibreYOLO/libreyolo26
- 代表模型 xl：https://huggingface.co/LibreYOLO/LibreYOLO26xl
- GitHub：https://github.com/LibreYOLO/libreyolo · 论文仓库 https://github.com/LibreYOLO/libreyolo26
- 文档：https://www.libreyolo.com/docs/models/libreyolo26
- Zenodo：DOI 10.5281/zenodo.25725781
- 对照（本站）：YOLO26 Series（Ultralytics，AGPL-3.0）
