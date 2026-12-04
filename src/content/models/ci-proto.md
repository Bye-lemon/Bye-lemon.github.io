---
name: "CI-Proto"
category: "time-series"
tasks: ["forecasting"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["en"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained"]
access: "open-weights"
status: "stable"
size_class: "unknown"
params: ""
context_length: "2M+"
family: "CI (Continuous Intelligence)"
base: ""
license: "Model-Specific"
author: "ContinuousIntelligence"
updated: "2026-12-04"
published: "2026-10"
paper: ""
link: "https://huggingface.co/ContinuousIntelligence/ci-proto"
hf_id: "ContinuousIntelligence/ci-proto"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "时序基础模型原型：**2M+ 上下文窗口**（官方称 64× 于其他时序模型的历史处理量）；多变量预测——把信号间关系转为更准的预测。许可非标准。"
tags: ["time-series", "foundation-model", "forecasting", "multivariate", "long-context"]
---

# CI-Proto

## Overview

CI-Proto 是 ContinuousIntelligence 的**时序基础模型原型**：**2M+ 上下文窗口**（官方称可处理 64 倍于其他时序基础模型的历史长度），支持**多变量预测**——把信号之间的关系转化为更准确的预测。

## 模型特点

- 超长历史窗口：适合低频长周期信号（工业传感、金融长周期）。
- 多变联联合建模。

## 局限性

- Proto 原型阶段；许可非标准（商用需自查）。
- 参数量与训练细节未公开（未证实）。

## Links

- Hugging Face：https://huggingface.co/ContinuousIntelligence/ci-proto
