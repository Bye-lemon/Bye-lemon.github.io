---
slug: post-25
title: >-
  《e-means: outperforming k-means (in one-tenth the epochs)》论文笔记
tags:
  - Clustering
  - k-means
  - EMA
  - Vector Search
  - Scaling Laws
categories: 论文笔记
abstract: >-
  【arXiv:2611.09501】 Swann Bessa, Pierre-Emmanuel Mazaré, Gergely Szilvasy, Loïc Cabannes, Hugo Touvron, David Picard, Matthijs Douze, Hervé Jégou (FAIR at Meta). e-means: EMA mini-batch k-means with formulaic scaling laws, 12–102× GPU wall-clock speedups over SOTA Lloyd implementations.
date: 2026-12-23 17:00:00
---
## Introduction

### Problem：Lloyd k-means 太慢，mini-batch 版又调参难、收敛差

k-means（最小化样本到最近质心的均方误差）是聚类、检索索引、量化、数据筛选的标配。全批 Lloyd 算法保证收敛但 epoch 多；mini-batch 版（MacQueen 1967；Sculley 2010）延迟低但近似误差大，且 **batch size 和 step size 只能靠猜**——面对陌生数据集，从业者没有可操作的调参规则。死质心（dead centroid）问题也少有方法处理。

### Motivation：把 VQ-VAE 的 EMA 更新改造成 k-means 的专用优化器

VQ-VAE 一族用指数滑动平均（EMA）维护码本，但目标是跟踪漂移的嵌入分布，从未与 Lloyd 正面比较过；EMA 衰减率被视为继承来的常数。作者把这套机制专用化到"固定数据集上的 MSE 最小化"：耦合余弦退火步长、改进初始化与死质心复活、加 finalization 阶段，并给出**从问题配置 $(k, n, T)$ 直接算出超参的 scaling law**，使用成本与 Lloyd 一样低。

### 一句话结论

e-means 平均 **1.1 个 epoch** 就降到 Lloyd 25 epoch 的 loss（0.7–1.6 epochs），对 Faiss-GPU / Flash-KMeans 实现 **12–102× wall-clock 加速**，且收敛 loss 更低——经常 beating k-means++。在 DINO10B（100 亿 DINO 嵌入）上，1.5 epoch + 近似指派即分出 1,600 万聚类；e-means-ivf 在 10B 规模比精确指派便宜 **86×**（单 GPU 一天内训完 16.7M 质心）。

## Methodology

### 1. EMA 更新规则（Algorithm 1）

每个聚类 $j$ 维护计数 $N_j \in \mathbb{R}^+$ 和向量和 $S_j \in \mathbb{R}^d$，对每批 $B$ 做指数滑动平均：

$$N_j \leftarrow \gamma N_j + (1-\gamma)\, n_j, \qquad S_j \leftarrow \gamma S_j + (1-\gamma)\, s_j$$

其中 $n_j, s_j$ 是本批指派给 $j$ 的样本数与向量和。质心**不直接存储**，读出即比值 $c_j = S_j / N_j$。初始化 $N_j = 10^{-10}$、$S_j = N_j c_j^{(0)}$ 使初始质心精确生效又几乎不占权重。

### 2. 三个专用化改动

- **余弦退火步长**：退的是 $\alpha = 1-\gamma$，按 $\alpha(t) = \alpha_0[\epsilon + \frac{1-\epsilon}{2}(1+\cos(\pi t/M))]$ 从峰值降到 $0.1$ 倍地板，$\epsilon=0.1$。训练 MSE 降 0.28–0.92%，test MSE 与精调定步长差距 ≤0.11%。
- **死质心复活**：每 $F=5$ 批，按 removal cost 升序选出候选，由"donor"聚类（按运行中误差下降估计排序）分裂重建。消融显示这是**所有组件中影响最大的一项**（去掉它 train MSE +3.51%）；VQ-VAE 式重采样策略次优（+2.74%）。
- **双 finalization**：last-epoch-mean（默认，保证降 train MSE）与 slow-EMA（单一半衰期 $h$，优化 out-of-sample 泛化）。开销可忽略，一次训练可出两套质心。

### 3. Scaling laws：免调参的核心

对验证 MSE 曲线拟合两条 log 线性律（75k 次优化运行，DEEP 单数据集拟合，外推成立）：

- **步长律**：$\alpha_0 = \min(a_c\, k^{a_k} B^{a_B} n^{a_n} T^{a_T},\, 1)$，系数 $a_k=-0.46, a_B=0.90, a_n=-0.45, a_T=-0.11$，$R^2=0.95$；
- **批律**：$B = b_c k^{0.13} n^{0.88} T^{0.81}$（knee 定义：MSE 不超过各自地板 +0.2% 的最大 batch），四舍五入到 2 的幂、上限 $n$；$n>2$M 时除以 8。

OOD 数据集（SIFT、SPACEV、arXiv、AG-News）上 regret 中位数 0.19%，接近目标的 0.2%。局限：律只对高维数据调过，局部内在维度未知是本质障碍。

### 4. 两个变体

- **e-means-ivf**：质心多了以后指派变 ANNS 问题，用 IVF 索引剪枝；10M/100M/1B/10B 规模分别便宜 1.7×/8.4×/10.6×/86×。
- **e-means-balanced**：每个聚类加可学偏置 $b_j$，$j^* = \arg\min_j (\|x - S_j/N_j\|^2 - b_j)$；偏置即平衡指派问题的对偶变量，mini-batch 给一步廉价 dual ascent。IVF 索引场景下 16/16 配置 recall 全面高于 Lloyd。

![](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2611.09501/em_fig1.jpg)

图 1：DINO10B（$d$=1024）上的 headline 结果。左：test MSE vs epoch——e-means 1.0 epoch 即低于 Faiss-GPU 与 Flash-KMeans 25 epoch 的 loss，且收敛更低。右：各数据规模下达到 Lloyd@25 loss 的聚合 GPU 时间，e-means 省 7–38× 算力；大规模叠加 IVF 进一步加速。

## Experiments

### 1. FLOPs-MSE 曲线（Figure 3）

每 epoch FLOPs 与 Lloyd 相当（都 dominated by 指派步），故比固定 epoch 预算下的 loss。4 数据集 × 2 规模：e-means 在 train/test 上**全部**低于 Lloyd（random init 与 greedy k-means++ 两种），Sculley 和 Staleness-Reduction 一 epoch 能赢 Lloyd 但收敛在同一水平——只换速度不换质量。

![](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2611.09501/em_fig3.jpg)

图 3：loss vs epoch（train 上排、test 下排，按 Lloyd@25 归一）。蓝线为 e-means，全程最低且下降最快。

### 2. 对 SOTA 实现的 wall-clock 加速（Table 4, Figure 4）

GPU 上对 Flash-KMeans：达到其 25 epoch loss 需 **0.7–1.6 epoch**，折算 **13.4×–102.1×** wall-clock 加速（1B 规模 SPACEV 上 66.6×、SimSearchNet++ 上 102.1×），且最终 loss 更低。CPU 上对 Faiss 与距离剪枝最强的 SuperKMeans 也全面领先。固定预算对比（Table 5）：随机初始化 3 epoch 的 e-means 在 8/8 配置上低于 25 epoch 的 Flash-KMeans；对 greedy k-means++ 初始化 25 epoch 的 Flash-KMeans，e-means 5 epoch 仍全胜（margin 0.30–0.85%）。

![](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2611.09501/em_fig4.jpg)

图 4：test MSE vs wall-clock。(a) CPU 64 核对 Faiss/SuperKMeans；(b) GPU 上 10M（上排）与 100M（下排）对 Flash-KMeans/cuML/Faiss-GPU。曲线上数字为 epoch 数。

### 3. 收敛质量（Figure 5）

40 seeds 的 MSE 分布直方图：e-means（random init）在 train/test 两端都大幅低于 Lloyd（random 与 greedy k-means++ 两种初始化）。在能精确算全局最优的微小规模（$n \le 40$）上，e-means 也比 Lloyd 更接近最优（附录 O）。

### 4. DINO10B 数据集（附录 M）

新发布的 100 亿规模 DINOv3 特征数据集，$d$=1024，兼作大规模聚类与 ANN search benchmark。e-means-ivf 分 1,670 万聚类 <1 GPU 天。

## 局限

作者自述：scaling law 只对高维嵌入调优（内在维度不可知）；IVF 变体在 10B 只试了 2 种 IVF 设置；balanced 变体的对偶上升步长未做收敛率分析。我的补充：全部评测都在 $n/k \ge 8$ 的"嵌入聚类"体制（$k \approx \sqrt{n}$ 到 $32\sqrt{n}$），对 $n/k$ 极大或概念漂移流式场景的覆盖依赖附录 F 的少量实验；与 Flash-KMeans 的对比里对方用 fp16 而 e-means 用 bf16，精度差异对 loss 的影响未量化。

## 个人评价

问题平凡（让 k-means 既快又不用调参），答案也"平凡"（EMA + 余弦退火 + 复活 + scaling law），但工程完成度极高：单数据集拟合的律跨数据集外推、75k runs 拟合、8 配置消融、40 seeds 分布对比、CPU/GPU 双端 SOTA 正面打。最有价值的单点是 scaling law 本身——把 mini-batch k-means 从"每个新数据集都要扫参"降级为"套公式"，这对生产环境的意义大于 10–100× 加速本身。

一个值得注意的信号：死质心复活的消融增益（+3.51%）远大于退火（+0.33%）和 finalization（+0.12%），说明大规模高 $k$ 下码本覆盖率才是 loss 的主因，这与 VQ-VAE 文献里"复活策略决定码本利用率"的经验一致——方法有效性的大头来自这里而非 EMA 本身。
