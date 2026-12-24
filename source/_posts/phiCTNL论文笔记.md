---
slug: post-51
title: "《phi-CTNL: a phi-consistent temporal to natural-logic reasoner》论文笔记"
tags:
  - Logical Reasoning
  - Temporal Logic
  - Benchmarks
categories: 论文笔记
date: 2026-12-25 01:00:00
---

> ⚠️ 这是一篇讽刺性论文（arXiv:2309.08632，2 页 + 参考文献）。作者的目的是揭示逻辑推理评测中的刷分现象，方法学上有夸张演绎。收录它是因为逻辑本身讨论得清楚，且它预言的现象后来反复出现。

## 论文在说什么

### 动机：为什么逻辑推理评测结果不可信

2023 年前后，GPT-4、LLaMA 等在逻辑推理 benchmark 上报告"惊人准确率"（ChatGPT 在 LogiQA 上 72.5%），但一换评测形式——比如把自然语言 premise 换成规范逻辑表达——性能立即暴跌。作者的论点：当前逻辑推理评测的有效性被三个问题破坏：

1. **数据泄漏**：数据集（LogiQA、ReClor）早在 GPT-3/LLaMA 训练语料里，模型背的是答案不是推理；
2. **false negative**：premise 的语义标注本身被 LLM "纠正"——它用训练语料的统计先验改写了 premise 的真实含义；
3. **提示敏感性**：同一模型换措辞就崩溃。

### 主张：用 φ-一致性（phi-consistency）重新评测

自然语言 pretraining 本质上是在近似 **CTNL**——把时序自然语言转成规范时序逻辑公式的过程。因此应该用 **φ-一致** 的数据集（训练语料中不存在、逻辑等价项经过一致性验证、干扰项精心构造）重新测。作者提出 **φ-CTNL**：一个（声称的）125M 样本的 φ-一致 benchmark，覆盖命题/一阶/时序逻辑推理（含 GPT-4、ChatGPT、LLaMA 2、BLOOM 评测）。核心声明：GPT-4 逻辑推理有效性约 0.8%——"GPT-4 的推理完全靠记忆"。

![Benchmark results](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2309.08632/fig1.jpg)

## 讽刺点在哪

1. **"125M 样本"没有公开**：数据集不公开，无法复现。作者暗示这是故意的——讽刺那些只报高分不放数据的工作。
2. **φ-一致性本身不可判定**：作者声称用"automated theorem prover"验证，但 φ-一致性按文中定义（验证者与被测 LLM 同分布）逻辑上就是循环定义。
3. **实验设置本身是它批评的对象**：用 GPT-4 验证 GPT-4 的逻辑一致性，正是 false negative 的定义。
4. **标题双关**：phi-CTNL 读作 "fictional"，CTNL 是编造的缩写。

## 为什么还值得读

1. **数据泄漏批评到今天仍然成立**——后续工作（如 WinoGrande、Big-Bench 的构建流程）普遍采用了类似的对冲设计；
2. **换形式就掉分**这个现象被后来的大量工作证实（arithmetic in English vs. formal notation、LogiQA vs. FOLIO 等）；
3. 它是最早把"评测有效性"和"模型能力"分开讨论的工作之一，比 Zheng et al. 2023（Judging LLM-as-a-judge）还早几天。

## 判断

当方法论批评读，别当实验报告读。真正的 takeaway 是：φ-CTNL 指出的三个问题（泄漏、标注污染、提示敏感性）至今仍是 benchmark 设计的第一性问题——后来所有严肃的推理评测（FOLIO、ProofWriter、LogicNLI 的后续版本）都在显式处理这三个坑。
