---
slug: post-36
title: "《Why is AI-generated language so hard to understand?》论文笔记"
tags:
  - AI Text
  - Psycholinguistics
  - Readability
  - Post-training
  - Linguistics
categories: 论文笔记
date: 2026-12-24 17:30:00
---

## Introduction

### Problem：AI 文本"难读"是普遍直觉，但缺系统性证据

大模型生成的文本常给人一种说不上来的难读感——不是语法错误，而是"不像人写的"。本文用心理语言学的可读性特征（psycholinguistic features）对 9 个前沿/近前沿模型的输出做系统性测量，给出定量证据。

### 核心发现：所有模型都系统性地比人类文本使用更多"难懂"特征

特征族包括：object relative clauses（客体型关系从句）、长句法依赖（long syntactic dependencies）、低频 n-gram、无生命主语搭配有生命动词（inanimate subjects with animate verbs）等。9 个模型无一例外。

![Overview](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2610.29162/fig1.jpg)

## 核心假说

**AI 文本优化的是信息密度，不是沟通效率。**

后训练（RLHF / RLVR）用数学、代码、推理任务上的 reward 塑造输出分布。这些任务奖励压缩信息、链式展开、显式逻辑——即"适合推理"的文本，而不是"适合人读"的文本。人类写作是在沟通约束下演化出来的（听者要在工作记忆极限内实时解析），模型没有这个约束。

由此产生可检验的预测：如果把"简洁/易懂"作为显式目标微调，这些特征应当下降。作者做了 proof-of-concept——用 length penalty 微调，难懂特征确实减少。

## 实验设置

- **模型**：9 个前沿/近前沿模型（含开源与闭源）。
- **特征**：基于心理语言学文献的可读性指标，涵盖句法结构、词汇频率、语义角色配置等维度。
- **对照**：人类文本（相同领域/任务）、round-trip 翻译语料。

## 结果

![Main results](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2610.29162/fig5.jpg)

- 所有模型在所有设置下，难懂特征的使用率都高于人类文本。
- 变化方向一致：object relative clauses 更多、句法依赖更长、低频 n-gram 占比更高。

![Relative comparison](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2610.29162/fig6.jpg)

- round-trip 翻译（先翻译成别的语言再译回）会进一步放大某些特征，说明问题不仅在采样温度，而在模型学到的分布本身。

## 意义与局限

**意义：**
- 给"AI 文本难读"提供了可操作的心理语言学解释框架。
- 指出 post-training 的目标函数选择是根因：我们奖励推理表现，无意中惩罚了沟通友好性。

**局限：**
- proof-of-concept 只用 length penalty 粗调，未验证人类主观可读性是否同步提升。
- 特征集合是否完备、是否存在模型刻意模仿的人类"难读风格"（如学术腔），未深入区分。

## 判断

问题定位准：这不是"文风"偏好，是目标函数错位。对做 post-training 的人有直接启示——reward 里应显式包含沟通效率约束，否则模型会继续产出"对推理友好、对人脑不友好"的文本。
