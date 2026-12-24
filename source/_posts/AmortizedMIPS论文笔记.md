---
slug: post-46
title: "《Amortizing Maximum Inner Product Search with Learned Support Functions》论文笔记"
tags:
  - MIPS
  - ANN
  - Convex Optimization
  - Retrieval
  - Apple
categories: 论文笔记
date: 2026-12-24 22:30:00
---

## Introduction

### Problem：ANN 索引对查询分布视而不见

MIPS（最大内积搜索）是检索、推荐、RAG、大规模分类的底层子程序。近似方法（哈希、树、图索引、量化）都是查询无关的索引结构，推理时按查询付费，完全没利用"查询来自已知分布"这个事实。本文反过来：**训练网络直接预测 MIPS 解，摊销固定 key 库上的重复搜索成本**。

### 关键数学观察：MIPS 值函数是 key 集合的支撑函数

对查询 x 和 key 库 Y，定义值函数：

```
v(x) = max_{y∈Y} ⟨x, y⟩
```

这正是集合 Y 的**支撑函数**（support function）——凸分析中的经典对象。它的性质直接给出两个互补的摊销模型：
- **v 是凸函数、正 1 次齐次**；
- **v 的（次）梯度恰好给出最优 key**：∇v(x) = arg max_y ⟨x, y⟩。

凸性 ⇒ 可以用输入凸神经网络（ICNN）回归 v；梯度 ⇒ 恢复出最优 key。这把"搜索"变成了"函数回归"。

![Amortized MIPS overview](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2603.08001/fig1.jpg)

## 两个模型

**SupportNet**：relaxed ICNN，回归支撑函数本身。推理时对输入自动微分取梯度得到 key。用途一：**cluster router**——把查询路由到 IVF 分区，替代质心路由。

**KeyNet**：向量值网络，直接回归最优 key（绕过梯度）。用途二：**query 投影器**——把原始查询映射到更接近其最优 key 的位置，映射后的查询直接喂给现成索引流水线，不改变索引本身。

## 实验（BEIR 文档嵌入）

- SupportNet 作 cluster router 在 IVF 匹配率上显著优于质心路由；
- KeyNet + 各类现成索引器，在 FLOPs、probe 数、wall-clock 三种计算度量下都改善了 recall-vs-compute 的 Pareto 前沿，规模到 15M key；
- 对 encoder 家族变化、中度查询分布漂移（加噪 σ 到 0.03）保持鲁棒；
- **小模型（XS、S）的计算-召回权衡最好**，大模型在延迟约束下恢复竞争力——模型尺寸选择应由部署成本度量决定。

## 局限

- 需要**有代表性的查询分布**；分布漂移下性能下降（但中预算区间仍优于直接查询索引）。
- 十亿级 key 库需要更高效的预计算管线，可能需要 SupportNet（路由）+ KeyNet（簇内）级联。
- 在线适应查询漂移、从大模型蒸馏是 future work。

## 判断

思路干净：支撑函数是凸分析里熟透的工具，本文第一次把它接到 MIPS 上，立刻得到凸性（可学）+ 梯度（可解）两个性质。工程上是"给 IVF 加一个学习型前置"的即插即用件——不动索引、不改查询接口，只加一个小网络就把 recall-compute 前沿往外推。对自建检索服务的人值得跟进，代码已开源（apple/ml-amips）。
