---
slug: post-35
title: "《Building Auditable AI Text Detectors with Sparse Autoencoders》论文笔记"
tags:
  - SAE
  - Interpretability
  - AI Detection
  - Auditable AI
  - Sparse Autoencoder
categories: 论文笔记
date: 2026-12-24 16:30:00
---

## Introduction

### Problem：AI 检测器部署在高风险场景，但最强检测器是黑箱

AI 生成文本检测器已被用于同行评审、教育、招生、新闻和内容审核——这些场景中错误判断直接影响个人。但现状是一个两难：最准确的检测器是 fine-tuned 神经网络分类器，决策完全不透明；透明的替代方案（stylometric 语言特征分类器）准确率差距大，且在 out-of-distribution 场景下更差。

### Motivation：用 SAE 把黑箱检测器转换成人类可审计的概念分类器

本文提出一个四阶段管线：在 fine-tuned 检测器的 residual stream 上训练 sparse autoencoder (SAE) → 对每个 SAE feature 运行 auto-interpretation 生成自然语言描述 → 只保留 simulation score 通过全局阈值的 feature → 在这些可解释 feature 上训练轻量 $L_1$ 正则 logistic regression 分类器。最终得到一个**由人类可读概念组成的检测器**，每个特征有自然语言描述，且能追溯其对最终预测的贡献。

### 一句话结论

SAE 分解出的特征对应高度具体、预测性强的语言"破绽"（"delve into"、em dash、"not X but Y"等）。在这些可解释特征上训练的分类器不仅保持了神经网络检测器的 ID 性能，在 OOD 文本上甚至**超越了**神经和 stylometric 两种替代方案。Base model SAE（不做 fine-tuning）构成的分类器本身就是一个强鲁棒的 AI 检测器。

## Methodology

### 管线（Figure 2）

![](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2610.30006/fig2.jpg)

给定 token 序列，从 residual stream 第 $\ell \in \{7, 13, 17, 22\}$ 层提取 activation，过 SAE encoder 得到 feature，沿序列维度 max-pool，沿层维度拼接成文档级特征向量 $h \in \mathbb{R}^{|L| \cdot d_{SAE}}$。然后：

1. 用 GemmaScope 预训练 SAE 做基础版（BASE-SAE）
2. Fine-tune SAE 更好地重建 in-domain activation（FT-SAE）
3. Fine-tune gemma-2-2b 做检测任务，再 fine-tune SAE 重建 fine-tuned model 的 activation（FT-MODEL+SAE）

对 SAE feature 运行 auto-interpretation：采样激活代表文档 → LLM 生成描述 → LLM 模拟特征激活模式 → 计算 simulation score。保留 score > 0.7 的 feature，在其上训练 $L_1$ 正则 logistic regression。

### 关键发现：BASE-SAE 和 FT-SAE 在 OOD 上超过 fine-tuned 检测器

Table 1 的核心结果：FT-MODEL+SAE 匹配了底层神经检测器的 ID 性能，但在 OOD（RAID）上不如 BASE-SAE 和 FT-SAE。后两者在 OOD 上大幅超越 Binoculars（Hans et al., 2024）和 FastDetectGPT（Bao et al., 2024）等已建立基线。BASE-SAE 尤其惊人——系统中唯一可训练的参数是 logistic regression 权重，SAE 本身未做任何 fine-tuning，说明 **base model 的 representation 中已经存在线性可分的 "AI text" 特征**。

### Paraphrase 消融

为验证特征描述忠实于底层动态（不只是 auto-interpretation score 高），用同义改写消融：改写后特征激活模式应相应变化。结果显示 top feature 的 paraphrase 不变性分数高——描述捕捉到了真正的因果特征而非表面相关。

### 检测器在用什么特征（§8）

对 PRDB 上近完美表现的审计发现：最强的正向特征中有一个是 **LaTeX 排版惯例**（如 `\emph{}` 和 `\cite{}`），仅出现在 7 篇人类文档中但出现在 22,000+ 篇 Llama 文档中——说明 AI 检测的"高准确率"可能部分来自数据集的混淆变量，而非真正的语言风格差异。最强的负向特征偏风格性：句首第一人称代词、"seem/seems"  hedge、"see" 作为指向性引用。

BASE-SAE 的 top feature 更多是领域信号（HTML 属性、软件许可证样板文本），而 FT-SAE 的 top feature 更像风格特征（"As an AI language model" 等）。这暗示 base model representation 的"AI 检测"能力可能更多依赖领域 shortcut。

## Experiments

### COLING Shared Task 1

- BASE-SAE w/o mask: AUC 97.1, F1 91.4
- FT-SAE w/o mask: AUC 97.8, F1 92.6
- FT-MODEL+SAE w/o mask: AUC 99.5, F1 97.5（匹配完整检测器）
- 在 mask (τ > 0.7) 下性能几乎不降：FT-MODEL+SAE AUC 99.2, F1 96.8

### RAID（OOD）

- FT-MODEL+SAE 在 OOD 上不如 BASE-SAE（AUC 91.7 vs 95.2）
- BASE-SAE 和 FT-SAE 大幅超越 Binoculars 和 FastDetectGPT

### PRDB（AI 生成的同行评审）

所有训练分类器接近完美表现（AUC ~100），但审计发现 spurious features（LaTeX 惯例）。这说明 PRDB 的"容易"可能来自混淆变量。

## 局限

- **Auto-interpretation 偏向 recall**：生成的描述高 recall 低 precision。约半数 feature 的描述完美（99.5+ F1），另一半存在 recall bias——描述捕捉了主要激活模式但遗漏了上下文依赖。
- **只测了 GemmaScope**：未在 Llama、Qwen 等模型的 SAE 上验证。GemmaScope 是最流行的选择，但不同 base model 的 SAE 特征可能有质的不同。
- **PRDB 近完美表现的可疑性**：审计表明存在 spurious features，实际应用价值受限。

## 个人评价

这篇论文在"可解释 AI 检测"这个交叉点上给出了一个切实可行的方案。最有价值的发现不是管线本身，而是**BASE-SAE 的 OOD 鲁棒性**——base model 的 representation 中已经线性可分了 AI 文本特征，这一发现独立于检测任务本身，对理解语言模型预训练学到了什么有启发。

审计部分（§8）是全文最诚实也最有趣的部分。作者没有停留在"我们的检测器可解释且准确"的叙事上，而是主动展示了 top feature 中存在的 spurious signals（LaTeX 惯例、领域样板文本），进而引出"哪些特征算合法的检测依据"这个规范性问题。这比大多数只报 accuracy 的检测器论文更有学术价值。

两个保留。其一，auto-interpretation 的 recall bias 意味着"可解释"的保证打了折扣——如果描述只捕捉了特征行为的一部分，审计者看到的解释就不完整。其二，"base model SAE 特征就够做检测"这个结果虽然有趣，但也可能意味着这些特征捕捉的是预训练数据分布的差异（AI 生成文本 vs 人类文本在 pretraining corpus 中的比例），而非普适的语言风格规律——这需要跨模型验证才能确认。
