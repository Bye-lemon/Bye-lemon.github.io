---
slug: post-48
title: "《A Deep Dive into RL for LLM Reasoning》论文笔记"
tags:
  - RL
  - LLM Reasoning
  - PPO
  - GRPO
  - DAPO
categories: 论文笔记
date: 2026-12-24 23:30:00
---

## Introduction

### Problem：RL4LLM 技巧泛滥，结论互相矛盾，实践者无从下手

2025 年 RL for LLM 爆发式增长，但缺乏使用指南：GRPO 主张 group-level 归一化，REINFORCE++ 说 batch-level 更好；GRPO 用方差归一化，Dr. GRPO 说要去掉防 bias；GRPO 用 sequence-level loss，DAPO 用 token-level。各家实验设置、数据、初始化不同，结论打架。本文（ROLL，阿里巴巴等）在统一开源框架下对广泛使用的 RL 技巧做严格复现和隔离评估，回答"什么场景该用什么技巧"，并给出一个最简组合 Lite PPO。

![ROLL overview](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2508.08221/fig1.jpg)

## 核心发现（8 条 Takeaway）

1. **归一化**：group-level 归一化在各 reward 设置下都稳健高效；batch-level 在大 reward scale 下提供更稳定的提升。
2. **更稳的组合**：group-level mean + batch-level std 是最鲁棒的归一化方式（batch std 提供更强正则、压低梯度幅度，配合稀疏 reward 下 biased advantage 拟合更稳）。
3. **Clip-Higher**：对 aligned 模型促进高质量探索；base 模型 policy clip rate 只有约 0.003，提高上界几乎无效甚至有害。
4. **Clip 上界的"scaling law"**：小模型上 clip 上界与性能之间存在近似 scaling 关系。
5. **Token-level loss**：对 base 模型有效，对 aligned 模型提升有限。
6. **Overlong filtering**：短中程推理任务上提升精度与清晰度；长尾推理任务收益有限（8k 阈值有效，20k 阈值收益消失——高阈值下被截断的多是退化重复样本，低阈值才真正塑造简洁输出）。
7. **单一 prompt 上过度优化导致 reward hacking**，尤其在响应多样性低时。
8. **两个技巧就够**：Lite PPO。

## Lite PPO

只用两个技巧：**advantage normalization（group-level mean + batch-level std）** + **token-level loss aggregation**，配合无 critic 的 vanilla PPO loss。在 Qwen3-4B/8B-Base 上（Easy/Hard 数据，Math500/OlympiadBench/AMC23/Minerva/AIME24/25 六个数学基准）稳定超过 GRPO 和 DAPO——后两者快速冲顶后 collapse，Lite PPO 稳定上升。原因：归一化抵抗非均匀 reward 分布的干扰，token-level loss 对 base 模型效率更高，且去掉了限制小模型长尾生成能力的 overlong filtering。

## 实验设置

统一初始化 Qwen3 系列（4B-Base/8B-Base/4B/8B），数据分 Easy/Medium/Hard 难度，奖励 [1,0] 与 [1,-1] 两种 scale，11 步滑动窗口 + 0.8 指数平滑画训练曲线。覆盖 normalization / clip / loss aggregation / overlong filtering / advantage clip / value clip / reward clip 等技巧族。

## 局限

- 全部用 Qwen3 系列初始化，结论跨模型家族可能变化（作者呼吁闭源厂商披露实现细节）。
- 只覆盖数学推理任务和 verifier reward 场景。
- 单 prompt 过度优化与 reward hacking 的关系只在分析中点到。

## 判断

对做 RL post-training 的人这是 2025 年下半年最实用的一篇：把"该用哪个技巧"从论文立场之争变成可复现的隔离实验结论。Lite PPO 的启示和 score centering 那篇（post-41）同源——RL4LLM 的很多复杂组件是在错误归一化上打的补丁；先把 advantage 估计修对，简单方法就能赢。
