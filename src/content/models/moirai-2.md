---
name: "Moirai 2.0"
category: "time-series"
tasks: ["forecasting"]
modalities_in: ["time-series"]
modalities_out: ["time-series"]
languages: []
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "参数量未在模型卡标注（small 档，Moire-1.0 系为 14M~311M 供参考）"
context_length: ""
family: "Moirai"
base: ""
license: "CC-BY-NC-4.0"
author: "Salesforce AI Research"
updated: "2026-12-22"
published: "2025-08"
paper: "https://arxiv.org/abs/2511.11698"
link: "https://huggingface.co/Salesforce/moirai-2.0-R-small"
hf_id: "Salesforce/moirai-2.0-R-small"
downloads: 137136
likes: 53
hf_last_modified: "2026-01-29T02:01:22.000Z"
note: "Salesforce 通用时序预测基础模型 Moirai 2.0（'少即是多'）：decoder-only patch transformer，分位数损失 + 多 token 预测 + 数据过滤 + 缺失值感知 patch 嵌入 + patch 级随机掩码。预训练数据含 GIFT-Eval 子集、Chronos 数据 Mixup、KernelSynth 合成与 Salesforce 内部运营数据。仅 small 一档。CC BY-NC 4.0。Moirai-R（1.0/1.1-R）的替代代际。"
tags: ["moirai", "time-series", "forecasting", "zero-shot", "salesforce", "uni2ts"]
---

# Moirai 2.0

## Overview

Moirai 2.0 是 Salesforce 在 uni2ts 框架下的**通用时序预测基础模型**（论文《Moirai 2.0: When less is more for time series forecasting》，arXiv:2511.11698，2025-11），Moirai-1.0/1.1-R 的直接替代代际。decoder-only patch transformer，一次前向输出多步预测，走 uni2ts 库加载。

相对 1.0 的关键改动：

- **分位数损失**替代分布式损失（distributional loss）；
- **多 token 预测**替代单 token 预测，效率与稳定性提升；
- 预训练**数据过滤机制**：剔除不可预测/低质量序列；
- **带缺失值信息的 patch token 嵌入**；
- **patch 级随机掩码**增强推理鲁棒性。

## 训练要点

- 预训练数据：GIFT-Eval Pretrain / Train 子集（非泄漏历史上下文）、Chronos 数据集非泄漏子集 Mixup 生成数据、KernelSynth（Chronos 论文）合成序列、Salesforce 内部运营数据。
- 推理需从源码安装 uni2ts（`pip install -e '.[notebook]'`），官方提供 moirai_forecast.ipynb 入门 notebook。

## 局限

- 仅发布 small 一档（Moire-1.0 时代的 base/large 档位未延续，"少即是多"路线）。
- CC BY-NC 4.0，研究用途；Salesforce 内部商用版本未开放。
- 模型卡未给参数量与上下文长度；零样本基准数字需查论文。
