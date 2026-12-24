---
slug: post-45
title: "《Large Language Models Do Not Always Need Readable Language》论文笔记"
tags:
  - Prompt Compression
  - Agent Memory
  - Multi-Agent
  - Long Context
  - LLM Communication
categories: 论文笔记
date: 2026-12-24 22:00:00
---

## Introduction

### Problem：接收者是 LLM 时，语义还必须编码成人类可读的自然语言吗

LLM 系统的默认假设是"知识用自然语言表达"。但自然语言为人类沟通优化：完整语法、话语标记、叙事连贯，这些都是冗余。如果读者是模型而非人类，能否放松"人类可读性"约束，换取更高的语义密度？本文把这类面向模型的紧凑文本表示称为 **BabelTele**——不是固定协议，而是对"LLM 生成并解读非标准文本形式"能力的实证探针。

![BabelTele overview](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2606.19857/fig1.jpg)

## 方法：放松可读性先验

BabelTele 把压缩表述为"可读性放松的语义投影"：压缩器 C 产出更短的序列 z，优化目标是**信息密度和模型端语义可恢复性**，而非流畅度。三个诱导原则（通过 zero-shot prompt 实现，黑盒、无需梯度或 tokenizer 修改）：
- **全语系词汇选择**：跨语言、跨文字选高密度词汇单元；
- **符号坍缩**：用紧凑符号、emoji、数学/逻辑运算符、标点替换啰嗦的句法结构；
- **可恢复语义密度**：保留可恢复的语义细节，无需外部密码本。

## 主要结果

### 语义保真度与压缩率
- 核心数字：99.5% 语义保真度下文本量压到原始的 **27.9%**。
- QuALITY / MeetingBank 上 BabelTele 的 accuracy-retention 前沿优于自然语言摘要和 LLMLingua-2；压缩越强，回答侧 CoT token 越多（时空权衡），但 BabelTele 不引入独有开销，轻度压缩时甚至低于原始上下文基线。
- 多个不同偏好的 prompt 变体共同描绘出同一条强前沿——BabelTele 是**一族**表示，不是单个 prompt 技巧。

### 跨模型迁移（通用密码？）
- LongBench v2-Short（180 样本）+ QuALITY（214 题）的压缩-回答矩阵：跨家族零样本可读，但保留率由 compressor-reader 对决定。Gemini 3.1 Pro 压缩最激进（>95% token reduction），GPT-5.4 保守（~75%）。
- 系统性强压缩器产出的符号形式许多模型仍能理解；Qwen/Kimi 压缩的输入在其他模型上掉分更多。
- Qwen 家族规模扫描：掉分不随规模单调改善（Qwen3.5-27B 保留 88.26%，397B 反而 85.07%）——BabelTele 理解不由规模单独解释。

### 下游任务
- **多智能体通信**（同构 Gemini×Gemini / 异构 Gemini×GPT-5.4，DeepResearch Bench）：token 减少 38.96% / 44.21%，最终得分保持 96.6% / 99.7%。
- **Agent 记忆**（LoCoMo）：比摘要保留更多可用细节（BabelTele 96.48% vs Summary 94.20%），压缩率约 50%（会话短，仅约 700 token）。
- **超窗口输入**（LongBench v2 Code Repo QA Long，截断 vs 分块 BabelTele）：Qwen3.6-Max 55.17 → 62.07，GLM-5.1 62.07 → 72.41，Kimi2.5 44.82 → 48.28——压缩比截断保住更多证据。

## 局限

- 只表征现象不解释机制：LLM 如何形成和解读模型原生表示缺乏理论。
- 有效性依赖 compressor-reader 对和任务设定；极限压缩触发空间-时间权衡（输入省 token、CoT 变长）。
- 基准和模型家族覆盖面有限；安全关键领域应用有未预期行为风险（压缩可能改变原文行为特性）。

## 判断

实用价值中等（压缩率没有超过专用方法，依赖具体模型对），概念价值更高：人类可读性、自然语言典型性、模型端语义可恢复性**可以部分解耦**。对做多智能体系统和 agent 记忆的人，值得试的中间表示层——尤其"超窗口截断 vs 语义压缩"这组实验，说明密集表示是绕过上下文限制的廉价路径。
