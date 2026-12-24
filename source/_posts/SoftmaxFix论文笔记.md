---
slug: post-33
title: "《A Fix for Softmax and Cross-Entropy》论文笔记"
tags:
  - Numerical Stability
  - Softmax
  - Cross-Entropy
  - Training Dynamics
  - Grokking
categories: 论文笔记
date: 2026-12-24 15:30:00
---

## Introduction

### Problem：标准 softmax/cross-entropy 实现有两个数值 bug

所有深度学习框架（JAX、PyTorch、TensorFlow）的标准实现都通过减去最大值 $z_{max}$ 来防止 overflow。但这留下两个 bug：

**Bug 1: Softmax Collapse。** 当模型对正确类别高度自信时（logit margin $m = z_t - \text{LSE}_{j \neq t}(z_j)$ 很大），分母 $1 + e^{-m}$ 中的 $e^{-m}$ 在加到 1.0 时被舍入丢失（精度悬崖：bf16 约 5.5，fp32 约 16.6，fp64 约 36.7）。这导致 $q_t$ 被算成精确的 1.0，目标梯度 $\tilde{g}_t = q_t - 1 = 0$。但非目标梯度 $\tilde{g}_j = q_j$ 在 0 附近计算、不受影响，仍然为正。**梯度不再求和为零。** 在 Adam/AdamW 下，这种不对称导致 slingshot loss spikes 和 grokking 停滞。

**Bug 2: Softmax Cancellation。** 在知识蒸馏中，标准实现分别计算 $q = \text{softmax}(z_S)$ 和 $p = \text{softmax}(z_T)$ 然后相减。当 $z_S \to z_T$ 时，两个几乎相等的概率相减丢失精度；且 forward pass 的 softmax 和 backward pass 的 log-softmax 用了略微不同的操作序列，即使 $z_S = z_T$ 也留下非零残差梯度。

![](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2610.31642/fig1.jpg)

### Motivation：直接修函数，不用代理损失或高精度转换

已有方案各有缺陷：StableMax 改了激活函数形状（线性增长导致 margin 爆炸到 $10^4$）；Zero-sum Projection 只解决梯度非零问题但目标梯度被错误分配；fp64 cast 开销大且只推迟问题（fp64 的悬崖在 36.7）。本文直接在 log space 重写 softmax、log-softmax 和 cross-entropy，不内部转换到更高精度。

### 一句话结论

用 softplus、expm1、log1p 在 log space 重写三个函数后，梯度在 bf16/fp32/fp64 下都精确且求和为零。修复消除了 grokking 中的 slingshot 现象，防止蒸馏中 student 从 teacher 漂移，并揭示了一个理论结果：**logit margin 在 AdamW + weight decay 下自然收敛到 $\log(1/\epsilon)$**。

## Methodology

### 修复 Softmax Collapse

核心思路：**永远不直接把 1 加到 $e^{-m}$ 上**。在 logsoftmax 中，把 argmax 位置设为精确的 0（而非 $z_{max} - z_{max}$），从 log-sum-exp 中排除 $i_{max}$，然后用数值稳定的 softplus 组合：

$$\tilde{z}_k = \mathbb{1}[k \neq i_{max}](z_k - z_{i_{max}}), \quad m = -\text{LSE}_{j \neq i_{max}}(\tilde{z}_j), \quad \text{logsoftmax}(z)_k = \tilde{z}_k - \text{softplus}(-m)$$

对 hard-target cross-entropy，直接用目标 $t$ 替代 $i_{max}$，不需要 argmax。由于 $t$ 位置被替换为常数 0 而非 $z_t - z_t$，$z_t$ 只通过 $K-1$ 个差值 $z_j - z_t$ 出现在 loss 中，autodiff 自动算出目标梯度为非目标梯度的负和。JAX 实现仅数行，用 log1p 计算 $\log(1 + e^{-m})$，在 exponent underflow（$m \approx 88$）之前保持精确。

### 修复 Softmax Cancellation

核心思路：**在 log space 直接算 $q - p$**，避免先算两个接近的概率再相减。给定 $\delta = z_S - z_T$，在 $p$ 下中心化 $\delta$ 得到 $d_k = \delta_k - \sum_i p_i \delta_i$，然后用 expm1 和 log1p 计算 log-ratio $s_k = \log(q_k / p_k)$ 和差值 $u_k = q_k - p_k$。当 $|s_k| \geq 1$ 时回退到直接减法（避免 $0 \times \infty$），并强制 $\sum_k g_k = 0$。$z_S = z_T$ 时精确返回零梯度。

### Slingshot 机制解释

修复后的 cross-entropy 使目标梯度 $g_t = -e^{-m}/(1 + e^{-m})$ 在精度悬崖处不再舍入为零，$\hat{m}_i$ 和 $\sqrt{\hat{v}_i}$ 平滑衰减，slingshot spikes 消失。对 grokking 的影响取决于 weight norm 控制方式：有 weight decay 时 slingshot 只拖慢 grokking（94% vs 100%）；无 weight decay 无 LayerNorm 时是破坏性的（61% → 23%）。

### Margin 均衡理论

在 AdamW stationary point 处，normalized gradient step 与 weight decay 平衡要求 $|g_i| \approx \epsilon \lambda |\theta_i|$。由于 $|g_i| \propto e^{-m}$，margin 停在 $m^\star(\epsilon) \approx \log(1/\epsilon)$。这解释了为什么默认 $\epsilon = 10^{-8}$ 在 fp32 下导致 slingshot：均衡点 $\log(10^8) \approx 18.4$ 刚好在悬崖 $c_{32} \approx 16.6$ 之上——标准 CE 还没到均衡就掉下悬崖。用固定 CE，margin 平滑穿过悬崖到达 $\log(1/\epsilon)$。

## Experiments

### 跨精度 grokking（Table 1）

a+b mod 31 上，fixed CE 在 bf16/fp32/fp64 三种精度下都达到 100% 测试精度，margin 到达理论预测 $\log(1/\epsilon)$。标准 CE 在 bf16 卡在 $c_{16} \approx 5.5$，fp32 在 $c_{32} \approx 16.6$ 反复 spike，fp64 在 $\epsilon = 10^{-16}$ 时也因 $m^\star = 36.8 > c_{64} = 36.7$ 而失败。Zero-sum Projection 在小 $\epsilon$ 下准确率跌到 50% 以下，StableMax 的 margin 爆炸到数千且准确率落后。

### 蒸馏实验（Figure 7）

Student 初始化为 teacher 权重（$\theta_S^{(0)} = \theta_T$），真实梯度为零，student 不应移动。标准 soft-target CE 在 bf16 下残差梯度约 $10^{-3}$，被 Adam 放大导致 student 漂移、测试精度下降；fp32 下约 $10^{-8}$，导致初始 KL spike 和 $10^{-6}$ 平台。Fixed soft-target CE 在所有精度下 KL 精确为零，精度保持 100%。

### 跨任务验证（Figure 6）

四个 grokking 任务（a+b mod 113、mod 31、a²+b² mod 97、a³+b mod 97）上，fp32 fixed CE 均匹配 fp64 标准 CE，达到 100% 测试精度。

## 局限

- **极端场景非常见**：论文自己承认，实验中探测的极端 margin 和近零 student-teacher gap 在标准大规模训练中不常见。修复是"容易替换、无 slowdown"的保险措施，但对常规训练的增益可能有限。
- **仅覆盖 hard-target 和 soft-target CE**：其他使用 softmax 的场景（如 attention 中的 softmax）虽然也有类似数值问题，但论文只修了 loss 端。
- **v3 有 errata**：早期版本的代码在 causal attention masking 场景下产生 NaN 梯度（$s=0$ 时 autodiff 穿过 $\log 0$）。内部代码库无此 bug，是论文排版时被引入的。不影响核心结论。

## 个人评价

这篇论文的贡献分两层。表层是修了两个人人都在用但很少有人意识到的数值 bug——JAX 十行代码替换所有框架的默认实现。深层贡献是**理论解释**：$m^\star = \log(1/\epsilon)$ 这个均衡结果把 Adam 的 $\epsilon$ 参数从"数值稳定性的补丁"重新定位为"隐式正则化强度的旋钮"，统一了 Wortsman et al. 和 Molybog et al. 等人的分散观察。 $\epsilon \lambda$ 等价于 $L_2$ 正则权重这个联系，值得写进教科书。

最有意思的观察是精度悬崖与均衡点的相对位置决定了行为：$\epsilon$ 太大则均衡在悬崖下（标准 CE 无 spike 但更差），$\epsilon$ 默认 $10^{-8}$ 则均衡恰在悬崖上方（slingshot）。这不是巧合——默认超参是在"标准 CE 有 bug"的时代调出来的。修复 bug 后，超参的含义变了，整个 loss landscape 的稳定性分析也需要重看。
