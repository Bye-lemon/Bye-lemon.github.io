---
name: "JA Typo Detector (ModernBERT-Ja base 30M)"
category: "language"
tasks: ["ner"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["ja"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["sft"]
access: "open-weights"
status: ""
size_class: "<1B"
params: "30M（FP32 36.8M）"
context_length: ""
family: "ModernBERT-Ja"
base: "sbintuitions/modernbert-ja-30m"
license: "MIT"
author: "SB Intuitions"
updated: "2026-11-12"
published: "2026-11-12"
paper: ""
link: "https://huggingface.co/sbintuitions/ja-typo-detector-modernbert-ja-base-30m"
hf_id: "sbintuitions/ja-typo-detector-modernbert-ja-base-30m"
downloads: 68
likes: 0
hf_last_modified: "2026-11-12T06:21:44.000Z"
note: "日文误字脱字检测：对输入文本的每个 token 输出 9 类标签（OK / deletion / insertion_a·b / kanji-conversion_a·b / substitution / transposition / others），区分脱字、衍字、误变换、误字、转字。微调自 SB Intuitions ModernBERT-Ja-30M，参考 Recruit 的 japanese-typo-detector-roberta-base，训练数据为京都大学日本语 Wikipedia 入力誤りデータセット v2。同系列另有 70M / 130M / 310M。MIT。"
tags: ["typo-detection", "token-classification", "modernbert", "japanese", "proofreading"]
---

## Overview

ja-typo-detector-modernbert-ja-base-30m 是 SB Intuitions 2026-11-12 发布的日文误字脱字检测模型。对输入句子的每个 token 判定是否有误及错误类型，输出 9 类标签：`OK`、`deletion`（脱字）、`insertion_a/b`（衍字）、`kanji-conversion_a/b`（同音・近音汉字误变换）、`substitution`（误字）、`transposition`（转字）、`others`。参考了 Recruit 公开的 japanese-typo-detector-roberta-base 的设计。

## 模型特点

- **Token 级 9 类判定**：比二分类「有误/无误」更细，能区分脱字、衍字、误变换、误字、转字五类典型日文输入错误。
- **基座**：SB Intuitions 自研 ModernBERT-Ja-30M（`ModernBertForTokenClassification`，FP32 权重合计 36.8M）。
- **训练数据**：京都大学公开的「日本語 Wikipedia 入力誤りデータセット v2」。
- **同系列**：30M / 70M / 130M / 310M 四个尺寸同时公开，本条目为最小档。
- 使用标准 transformers 流水线：`AutoModelForTokenClassification` + offset mapping 即可定位原文 span。

## 训练要点

- 微调（SFT）自 ModernBERT-Ja-30M，仅做监督式 token 分类训练；模型卡未披露训练超参、数据配比与评测指标。
- 错误类型体系继承自 Recruit 的 typo-detector 设计（8 类错误 + OK）。

## 关键技术

- **ModernBERT 基座**：现代BERT 架构（去掉 token-type embedding、GeGLU MLP、RoPE 等），日文适配版。
- **细粒度错误类型**：覆盖日文输入错误的典型形态（同音汉字误变换区分 a/b 两档、衍字区分单字符/重复串），便于下游自动校正。

## 局限

- 模型卡未给出独立测试集精度，实际检出率与误报率未证实。
- 仅处理 token 级判定，本身不输出修正后的文本；需要接校正模块。
- 30M 最小档对低频错误类型的覆盖可能弱于 310M 档。

## Links

- 模型：https://huggingface.co/sbintuitions/ja-typo-detector-modernbert-ja-base-30m
- 基座：https://huggingface.co/sbintuitions/modernbert-ja-30m
- 训练数据：https://nlp.ist.i.kyoto-u.ac.jp/?日本語Wikipedia入力誤りデータセット
- 参考模型：https://huggingface.co/recruit-jp/japanese-typo-detector-roberta-base
- 姊妹尺寸：70M / 130M / 310M（同仓库命名）
