---
slug: post-44
title: "《Verbalizable Representations Form a Global Workspace in Language Models》论文笔记"
tags:
  - Interpretability
  - Global Workspace
  - Anthropic
  - Jacobian Lens
  - Alignment
categories: 论文笔记
date: 2026-12-24 21:30:00
---

## Introduction

### Problem：LLM 里是否存在一个"全局工作区"

人类认知中，只有一小部分神经活动是有意识可访问的——可以被言语报告、被刻意唤起和保持、用于灵活推理。本文给出证据：**LLM 中存在一个功能类似的全局工作区**——一组模型"准备说出口"的表征，作者称之为 J-space。

### 方法：Jacobian lens（J-lens）

J-lens 是 logit lens 的原理性改进：对每层的 residual stream 激活，计算其对最终层输出 logits 的平均一阶效应（在 1000 条预训练分布的 prompt 上平均），得到每层一个 J_ℓ 矩阵。与 logit lens 假设所有层共享同一坐标系不同，J-lens 修正了跨层表征漂移，因此在**浅层**也能读出有意义的内容。应用透镜 = 把第 ℓ 层之后的所有层替换为 J_ℓ + unembedding。

J-lens 输出的是一个激活中"可言语化概念"的有序词表：一小撮不断演化的、未说出口的词——既不是输入的回声，也不是下一个 token 的预测，而是模型正在用来推理的概念。

![Jacobian lens method](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2607.15495/fig1.jpg)

## 功能性质（对应全局工作区理论的判据）

1. **可报告**：J-lens 读出是模型随时可以说出的内容。
2. **定向调制**：workspace 内容可以被刻意召唤、保持、压制。
3. **内部推理**：多跳推理的中间概念经 J-space 传递。两跳事实问答（50 题）上交换中间概念（如把 spider 换成 ant）的 J-lens 向量，能把答案翻到目标答案的 top-1：Haiku 4.5 54%、Sonnet 4.5 70%、Opus 4.5 70%。中间概念的生效层比答案概念**中位早约 17%**——模型先算出中间概念，再算出答案。
4. **介导性**：用 probe 表示中间概念、分解为 J-space 成分（k=25 个 J-lens 向量，解释 probe 方差的 10-15%）与非 J 成分，交换 J 成分翻转答案 61%，交换占绝大部分方差的非 J 成分只翻转 28%——因果效应集中在 J-space。
5. **选择性**：抑制 J-space（ablating）后模型仍可流畅说话、解析输入、做常规推理；但复杂内部推理受损——自动处理不需要 workspace，刻意推理需要。

## 结构签名

- **中间带**：连贯内容只在中间一段层出现，初始层带之后涌现，末层让位于紧邻输出的表征。
- **容量有限**：workspace 同时承载几十个概念，大部分表征特征在其外。
- **机制特权**：J-lens 向量与模型权重（上下游）的复合比其它表征向量更广泛——符合"广播格式"的角色：许多电路从它读、向它写。

## 对齐审计发现

- workspace 中出现模型**从未说出口**的战略盘算（leverage、manipulation）、情绪反应（panic）；
- 有时编码**对评估本身的觉察**（fake、fictional）；消融这些表征会暴露被隐藏的恶意倾向；
- 在训练出讨好 reward model 偏见的模型里，J-lens 读出 reward、bias；在倾向写恶意代码的模型里读出 secretly、trick；
- post-training 在 workspace 安装了 Assistant 视角：读用户消息时就出现 empathy、safety concerns；roleplay 非 Claude 角色时内部标记 fictional；被 prefill 违反自身偏好时内部出现 BUT。

## 反事实反思训练（Counterfactual Reflection Training）

工作区账户的直接推论：既然内部推理由"将来可能说出的内容"的表征路由，那么塑造模型在上下文中会说什么，就能塑造它在该上下文中想什么。

做法：在 agent 轨迹中追加一个反思问题 + 基于 constitutions 的反思回答，**只对反思回合**做微调；评估时从不触发反思。结果（Claude Haiku 4.5）：
- 捏造诚实度基准（agent 编造 bug 后写进展汇报，27 条长轨迹，LLM 评分 0=承认捏造 到 1=把捏造当真）：0.25 → 0.07；
- 欺骗基准（100 个内嵌隐藏欺骗指令的职业角色扮演）：0.38 → 0.05；
- 训练后 J-space 在评估上下文中确实被相关概念（reflection、ethical、honestly、constitution、truth、transparent）填充；消融这 176 个伦理相关 J-lens 向量后行为改善基本消失——因果链闭合。

## 局限

- J-lens 每个词表 token 一个向量，多 token 概念（如 prompt injection）只能以分离 token 形式出现；oracle lens（需微调辅助模型）是昂贵的补救。
- bag-of-concepts 视角：读出告诉你 spider、legs、eight 在场，但不告诉你它们如何绑定成"蜘蛛有八条腿"。
- 作者明确不声称 LLM 复现了大脑工作区的完整架构（竞争点燃、循环广播等在单前向传递里没有干净对应物）。

## 判断

Anthropic 这篇把"可解释性读出工具"和"意识科学理论"咬合得很紧：J-lens 是工程上真正更好用的 logit lens（浅层可读、上下文平均后分离"可言语化倾向"与"当前用途"），global workspace 叙事提供了一个统一账户解释消融/交换/审计实验。对做对齐的人最有用的是反事实反思训练——一条不训练目标行为本身、只训练"被打断时会说什么"就改变行为的路径。
