---
name: "Chronos-3 Series"
category: "time-series"
tasks: ["forecasting"]
modalities_in: ["time-series", "text"]
modalities_out: ["time-series"]
languages: []
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "25M~1.5B"
context_length: "32K"
family: "Chronos"
base: ""
license: "Apache-2.0"
author: "Amazon"
updated: "2026-12-04"
published: "2026-12"
paper: ""
link: "https://huggingface.co/collections/amazon/chronos-3-models"
hf_id: ""
hf_collection: "amazon/chronos-3-models-6b0d7db1c12d28a6104b36ca"
collection_models: ["amazon/chronos-3-large", "amazon/chronos-3-base", "amazon/chronos-3-small", "amazon/chronos-3-mini", "amazon/chronos-3-tiny"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "Amazon Chronos-3 时序预测家族：25M~1.5B 五尺寸，全部优于 Chronos-2。encoder-only patch transformer，非自回归一次预测多步分位数（103 档），支持单变量/多变量/协变量预测、聚合预测（sum/max/min）与自然语言引导预测（Qwen3-Embedding-0.6B）。fev-bench/GIFT-Eval/TIME 零样本 SOTA。Apache-2.0。Chronos-2 Series 的替代代际。"
tags: ["chronos", "time-series", "forecasting", "amazon", "zero-shot", "quantile-forecast", "text-steering"]
---

# Chronos-3 Series

## Overview

Chronos-3 是 Amazon 的新一代时序预测基础模型家族，共 5 个尺寸（tiny 25M 到 large 1.5B），全部实现**零样本单变量、多变量与协变量预测**。官方口径：即使最小的 chronos-3-tiny 也比 Chronos-2 更准确，建议全员升级。在 fev-bench、GIFT-Eval、TIME 三个榜单上取得零样本 SOTA。

系列成员：

- **chronos-3-tiny**：25M，49.5MB，CPU 最快，边缘/严格时延场景。
- **chronos-3-mini**：46M，92.9MB，低核 CPU，性价比高于 tiny。
- **chronos-3-small**：156M，311MB，多核 CPU 或 GPU 高吞吐。
- **chronos-3-base**：473M，947MB，接近最佳精度，成本约 large 一半，需 GPU。
- **chronos-3-large**：1.5B，3.02GB，最佳精度，需 GPU。

## 模型特点

- **相对 Chronos-2 的升级**：上下文 8,192→32,768；分位数 21→103（0.001–0.999）；新增聚合预测（总和/最大/最小）与文本引导；尺寸 2 个→5 个。微调支持暂缺（coming soon），Chronos-2 支持微调。
- **非自回归分位数输出**：一次前向预测多步，分位数按「中位数 ± 非负增量累积和」参数化，天然不相交。
- **文本引导预测**：LLM 把自然语言事件描述（如「流量 1 月 31 日 12 点回归，持续约 3 小时」）翻译成模型可读的陈述，再由 Qwen3-Embedding-0.6B 编码为 token 置于序列 token 前，每层都能 attend；不使用文本时精度已然 SOTA。
- 榜单成绩（概率预测 skill，% over Seasonal Naive）：large fev-bench 53.5 / GIFT-Eval 56.9 / TIME 48.5；tiny 49.9 / 53.8 / 46.3 全面超过 chronos-2（47.3 / 51.5 / 44.4）。

## 训练要点

- 真实 + 合成混合数据；训练截止 2025-01-15。
- 基准去污染：按数值匹配移除 fev-bench 与 TIME 的全部序列（含训练段）；GIFT-Eval 仅含个别数据集的 train 段，无测试泄漏。
- 每步组合时间维 self-attention 与跨序列/协变量的 group attention，实现 in-context 学习。
- 聚合预测头直接输出 horizon 内的 total/max/min。

## 关键技术

- **Encoder-only patch transformer**：与 Chronos-2 的 T5 式编码器-解码器不同，Chronos-3 改为纯编码器 + patch 化输入 + 并行多步分位数头。
- **文本条件注入**：翻译后的文本经小投影变为前缀 token，与序列 token 一同进注意力。
- pandas 原生 API（`predict_df`），协变量分过去/未来两段传入；`chronos-forecasting>=3.0` 包。

## 局限性

- 暂不支持微调（官方称 coming soon）；需要微调工作流者仍需 Chronos-2。
- 文本引导依赖 Bedrock Claude 翻译与 AWS 凭证，离线环境不可用。
- 固定 103 分位数输出，极端尾部（<0.001/>0.999）不覆盖。

## Links

- Collection：https://huggingface.co/collections/amazon/chronos-3-models
- GitHub：https://github.com/amazon-science/chronos-forecasting
- Amazon Science 博客：https://www.amazon.science/blog/introducing-chronos-3-steering-forecasts-with-natural-language
- 快速上手 notebook：chronos-3-quickstart.ipynb / chronos-3-text.ipynb
