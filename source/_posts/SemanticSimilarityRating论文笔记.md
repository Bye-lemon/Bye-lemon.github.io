---
slug: post-47
title: "《LLMs Reproduce Human Purchase Intent via Semantic Similarity Elicitation of Likert Ratings》论文笔记"
tags:
  - Synthetic Consumers
  - Surveys
  - Embeddings
  - Likert
  - Market Research
categories: 论文笔记
date: 2026-12-24 23:00:00
---

## Introduction

### Problem：LLM 当合成消费者时，直接问打分就失真

用 LLM 模拟消费者做概念测试是大市场（企业每年在全球消费者调研上花数十亿美元），但直接让 LLM 输出 Likert 分数（direct Likert rating, DLR）会得到过窄、系统性偏移的分布——回归均值、过度自信。本文主张：**问题不在 LLM，在引出方式**。

## 方法：Semantic Similarity Rating（SSR）

三步：
1. 让 LLM 扮演带人口属性的受访者，对概念生成自由文本购买意向陈述；
2. 把陈述 embedding，与预定义锚点陈述（1-5 分的参考语句）算余弦相似度；
3. 投影到 5 点 Likert 分布。

对比基线：DLR（直接输出整数）、FLR（自由文本 + 另一个 LLM 实例当 "Likert 专家" 转分数）。数据：某头部个护公司的 57 个真实消费者调研、9,300 份真人回复。

## 评估指标

- **分布相似度**：每调研 KS similarity（尊重量表次序性），57 调研取均值；
- **相关达成率（correlation attainment）**：真人与合成均值 PI 的 Pearson 相关 ÷ 真人 test-retest 天花板（每个调研拆两半，2000 次模拟估计 E[R_xx]）。因为 57 个调研的均值 PI 分布很窄（mean 4.0, sd 0.1），相关上限天然受限，必须归一化才有意义。

![KS similarity comparison](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2510.08338/fig1.jpg)

## 主要结果（GPT-4o, T=0.5, 完整人口属性 + 概念图刺激）

| 方法 | KS similarity | 相关达成率 ρ |
|---|---|---|
| DLR | 0.26 | 80.2% |
| FLR | 0.72 | 92.1% |
| **SSR** | **0.88** | **90.6%** |

- SSR 的分布相似度远超 DLR，相关达成率约 90%（Gemini-2.0-Flash 上 SSR KS 0.80、ρ 未细列）。
- 人口属性条件是**必要**的：去掉人口属性，GPT-4o 文本刺激下 SSR 相关从 R=0.72 跌到 0.41；Gem-2f 图像刺激无人口属性时甚至 R=0.14（p=0.29，不显著）。
- 分层结果：年龄、收入层的均值变化方向与真人基本一致；LLM 合成样本的分布反而比真人更宽（较少正向偏差），动态范围更大。
- 温度扫描稳健：后处理温度 T 对 SSR 指标影响平缓。

## 副产品：定性反馈

自由文本引出天然附带"为什么想买/不想买"的推理链，可挖主题、异议、价值主张——这是真人 Likert 数据通常缺失的。

## 局限

- 单一行业（个护）、单一市场（美国）、单一题项（购买意向 5 点量表）；均值 PI 分布窄（sd 0.1）可能高估相关指标的敏感性。
- LLM grader 参与部分评估环节。
- 只验证了"相关性排序"和"分布形状"，未验证因果/干预效应的模拟。
- 合成分布比真人宽这一点既可能是优点（更大区分度）也可能是校准偏差。

## 判断

方法论很简单（文本引出 + embedding 投影），但对所有做"synthetic survey / synthetic focus group"的人都是直接可用的修正：先elicitation 方式错了，LLM 的锅。相关达成率这个归一化指标设计得聪明——它把"合成样本像不像真人"从绝对分数问题转化为相对天花板问题。注意 SSR 在相关系数上没有超过 FLR（92.1% vs 90.6%），它的优势集中在分布形状恢复上。
