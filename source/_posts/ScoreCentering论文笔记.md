---
slug: post-41
title: "《Score Centering Stabilizes Off-policy Reinforcement Learning》论文笔记"
tags:
  - RL
  - LLM Training
  - Off-policy
  - Importance Sampling
  - Training-Inference Mismatch
categories: 论文笔记
date: 2026-12-24 20:00:00
---

## Introduction

### Problem：LLM RL 对训练-推理不匹配（TIM）病态敏感

Policy gradient RL 要求采样分布 = 梯度计算分布。实际部署中两者必然不同（推理引擎量化、异步训练导致 staleness、浮点非结合性），这个 training-inference mismatch (TIM) 轻则掉点，重则 reward collapse。而 SFT 在"用完全不同的模型生成的数据上训练"却稳定——为什么 RL 这么脆？

### 根因分析：drift 项

作者把 policy gradient 按协方差恒等式在每个 prefix 处分解：

```
E_q[R·s] = E_q[R]·s̄ + Cov_q(R, s)
            ^^^^^^^^        ^^^^^^^^^^
             "drift"         "signal"
```

- **drift = 对采样器的蒸馏**。s̄ 是 trainer 相对 sampler 的期望 score，正好是"以 sampler 为 teacher 的 SFT 梯度"。on-policy 时 s̄=0 消失；off-policy 时每步把 trainer 拉向 sampler，权重再同步回 sampler——误差在反馈环路里复利累积。
- **group centering 不能消除 drift**：drift 产生在每个 prefix 处，而 prefix 的期望 advantage 非零（易答对的前缀为正、已出错的前缀为负）。恰恰在学习信号最强的位置 drift 最大。

## Score Centering：一个加性修正项

```
s̃ = s − s̄    （s̄ = E_q[s]，采样器下的期望 score）
```

期望更新变为 Cov_q(R, s̃) = Cov_q(R, s)——**drift 在每个 prefix 被精确归零**，剩余项与 on-policy 更新的差别只剩协方差的采样分布。

性质：
- **无超参数**，加性、确定性（不依赖采样 token），可写成 scalar loss。
- **on-policy 时是 no-op**。
- **与 importance sampling 正交可组合**：IS 是随机乘性修正、增方差；SC 是确定性加性修正、零方差代价。组合形式在 staleness 实验中最优。
- 与 reward baseline 的区别：SC 是 bias correction 不是 variance reduction——on-policy 时 baseline 不改均值，SC 减的向量 off-policy 下均值非零。

### 实现

完整分布不可得 → 只存 sampler 的 top-k logprobs（k=128，甚至 32 足够），tail 用 trainer 分布按 tail mass 比重新缩放。实现十几行 JAX。

## 实验

设置刻意加重 mismatch（作者坦白：轻微 TIM 下所有方法重叠，只有放大才能分离）：Qwen3-0.6B Countdown + Qwen3-30B-A3B-Base 数学（INTELLECT-2），量化 FP8 W/A + FP8/FP4 KV、INT8 W/A + INT4 KV，以及 staleness。

![Main results under quantization](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2609.20807/fig1.jpg)

- 轻度量化：PG 也能训，各方法持平。
- **重度量化：只有 SC（单独或与 TIS/MIS 组合）稳定训练**，IS 类方法全部 collapse。
- **staleness：SC + TIS/MIS 组合最优**，纯 SC 次之——因为剩余更新的协方差是在 q 而非 p 下测的，staleness 越重越需要 IS 修正采样分布。

![Weight noise ablation](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2609.20807/fig3.jpg)

合成权重噪声扫描给出一致图景：噪声越大 collapse 越早，SC 系始终最后倒。

## 附带发现：为什么 SFT 稳、RL 崩

- offline SFT 只在奖励全正（+1/0）时稳定；全负时 loss 无界会崩。
- online RL 恰好相反：+1/0（无负梯度）最不稳——因为 TIM 下它退化为"向移动中的蒸馏目标蒸馏"。
- 关键不是 mismatch 大小，而是 **teacher 是固定的还是追着 student 跑的**。

## 局限

- SC 只消 drift；重 staleness 下剩余更新测的是 q 下的协方差，仍需 IS 组合。
- 头条实验用刻意加重的 mismatch + 短序列代理"长训下的轻 mismatch"，外推需谨慎。

## 判断

诊断比方法更有价值：把 RL under TIM 的失稳机制定位到一个具体的 drift 项，并解释了一票经验现象（SFT 鲁棒、+1/0 online 最脆、IS 需要 clip 所以重引入 drift）。SC 实现成本几乎为零，值得所有自研 RL 框架内置——代码已开源。
