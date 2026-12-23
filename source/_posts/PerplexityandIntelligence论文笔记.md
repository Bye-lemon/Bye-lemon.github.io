---
slug: post-23
title: 《Perplexity and Intelligence》论文笔记
tags:
  - OpenAI
  - Pretraining
  - Perplexity
  - AI Safety
  - Metrics
categories: 论文笔记
abstract: '【OpenAI 博客】 Jakub Pachocki. Perplexity and Intelligence: 主张以 perplexity 作为跨实验室的 AI 进展共享度量与安全 pacing 基准.'
date: 2026-12-23 16:30:00
---
> 来源：OpenAI 官方博客，作者 **Jakub Pachocki**（OpenAI Chief Scientist）。原文：https://openai.com/index/perplexity-and-intelligence 。非同行评审，是观点性文章 + 部分 OpenAI 内部数据披露。

## 核心主张

现代 AI 看似由多样化技术堆叠而成，但本质上是**在 harness 一个更简单的过程**：在海量数据上训练一个 compressor（等价于 predictor）。跟踪"更好的 compressor"的进展节奏，就是理解 AI 进展弧线的主线。作者主张：**把 perplexity（等价于 cross-entropy loss）确立为跨模型开发者比较进展、并支撑共享安全标准的度量**，并首次披露了 OpenAI 内部从 GPT-3.5 以来的 log-perplexity 数据。

## 论证结构

### 1. Perplexity 是"智能基底"的最稳进度条

预训练创造出能力难以预测地涌现的"智能基底"（作者称之为 alien mind），后续 prompting/finetuning/RL 只是定向 elicitation。而对基底进展的度量多年不变：held-out 数据集上的 perplexity——模型对下一个 token 的平均预测质量，越低越好。

内部数据点（主评测数据集上的 log-perplexity）：

- **GPT-3.5**：~0.99——流畅对话，构成初代 ChatGPT 的基础；
- **GPT-4**：~0.91——能有效利用 chain-of-thought 推理，催生了后续 reasoning model 的定向激发；
- **当前**：<0.8——网络安全、数学等领域出现 transformative 能力；
- **~0.76**：模型开始产出数学上的突破性结果（OpenAI 内部数学开放问题评测的经验拐点）；
- **预测**：进入 **~0.68–0.7** 窗口时会出现进一步的 transformative 能力——具体是什么 unknown，甚至可能今天没有在测。

关键论点：这些能力**先验不可知**，是单一压缩指标进展的涌现产物；下游 benchmark 会饱和、会换代，但预训练进展的度量长期有效。

### 2. AI 参与自身开发的阶跃点不在"全自动化"，而在预训练算法研究

作者不同意把"full recursive self-improvement"（完全自动化、无人类监督）当作主要叙事框架。真正可能的阶跃来自 AI 参与开发流程中一个关键部分：**预训练的算法研究**。经验外推：数学领域在模型达到 ~0.76 后出现了问题的雪崩式解决；深度学习研究同样可能被类似雪崩命中——**2027 年就可能看到预训练基础进展的 avalanche**。作者预期 AI 也会推进 alignment/monitoring，但那部分进展"不太可能快到足以支撑预训练的全部加速"。

### 3. 基于 perplexity 的共享安全 pacing

由此提议：前沿开发者应联合建立**共同限制（common limits）**——基于 perplexity 及其他度量设定开发红线，承诺在理解/监控 AI 行为的能力达到具体里程碑（如 CoT monitor 的后继者）之前不越过；并配套共享的评测、红队与透明度标准。愿景是形成 successive limits 的通用框架，为开发节奏定 pacing。

### 4. Perplexity 作为共享度量的四个挑战

- **跨实验室可比性**：各家用不同评测数据集、不同数据配比；需要建立可迁移的 base model 质量比较方法；
- **与可行动评测脱节**：perplexity 不直接对应任何具体任务，价值仅在于其进展带来新能力的涌现；
- **不覆盖预训练之外的进展**：最典型的是 CoT 推理大幅提升能力但不降低 perplexity；
- **未知下界**：数据固有熵未知，越接近下界 perplexity 的表观进展越慢，但相同的微小增益对应更大的智能跃升。

## 个人评价

这篇文章的**信息价值不在观点而在数据**：OpenAI 首次公开内部 log-perplexity 轨迹（0.99→0.91→<0.8→0.76 的台阶），并给每个台阶挂上能力涌现的锚点。无论是否接受"perplexity 作主指标"的规范性主张，这些数字本身就是校准行业预期的一手资料。

"0.76 数学拐点、0.68–0.7 下一窗口"的外推有实证基础（内部开放问题评测），但样本是单个实验室、单个数据集，跨实验室可比性恰是作者自己列出的头号挑战——这篇文章本身没有解决它，而是把它抛给了"透明度规范"。"AI 加速预训练研究"的 2027 预测同理：一个观察点外推一条曲线。

安全提议值得认真对待的部分是"limit 与能力里程碑挂钩"的结构——把红线绑在可验证的监控能力上（而非绑在发布时间或参数规模上）比现有自律框架更本质。但作为行业规范的可行性取决于头部实验室是否愿意接受对 perplexity 进展的自我设限；文章没有讨论执行机制。

如果你想跟踪前沿模型的真实进展节奏而不被 benchmark 噪声带偏，这篇的两个数字（0.76 数学拐点、0.68–0.7 预测窗口）值得记入自己的校准坐标系。
