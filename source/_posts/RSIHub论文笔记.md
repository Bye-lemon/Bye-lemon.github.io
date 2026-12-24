---
slug: post-32
title: "《RSIHub: A Composable Framework for Agent-Evolution Methods》论文笔记"
tags:
  - Agent Evolution
  - Framework
  - LLM Agents
  - Infrastructure
  - Evaluation
categories: 论文笔记
date: 2026-12-24 15:00:00
---

## Introduction

### Problem：Agent-evolution 研究在重复造同一套实验基础设施

Agent-evolution 方法（AHE、GEPA、Hyperagents、A-Evolve 等）通过执行反馈来改进 prompt、技能、工具和编排策略。虽然各方法的研究角度不同，但它们依赖的底层基础设施高度雷同：隔离的候选 workspace、任务执行与评估、artifact 保留、故障恢复、谱系追踪。问题在于：**每个方法的实现都把这些基础设施和方法策略捆绑在一起**，导致研究者在提出一个新演化想法时，不得不先重建一整套端到端系统；跨方法比较时，又需要调和不同的 runner、配置和评估器接口。

### Motivation：把方法策略从基础设施中分离

RSIHub 的目标是让研究者专注演化策略本身，而执行、评估、恢复和谱系追踪由框架统一提供。核心设计原则是：**评估和档案记录必须留在可变范围（mutable surface）之外**，否则方法本身可以修改评估条件或改写证据记录，使任何观测到的增益变得不可解释。

### 一句话结论

RSIHub 以 recipe 抽象（可复用 lifecycle operator + 声明式可变资源）统一实现了 AHE、Hyperagents、A-Evolve、GEPA 四种 agent-evolution 方法。在 Terminal Bench 2 和 τ³ Banking 上，最大 pass@1 增益 13.5 个百分点，但**方法排名随 seed agent、benchmark 和 split 变化，优化增益不总是迁移到 held-out 任务**。

## Methodology

### 1. Recipe 抽象

![](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2610.32253/fig1.jpg)

Recipe 把方法策略表达为：一组 lifecycle operator 绑定（Select、Rollout、Analyze、Mutate、Gate 等）+ 声明式可变资源（mutable surface）+ 运行配置（target agent、evaluator、runtime、data splits）。框架管理的演化循环调用这些 operator：选父代 → 收集证据 → 修订候选 → 决定保留。关键约束：

- **受保护运行时**：评估在框架控制下执行，候选不能篡改评估条件。
- **验证档案（verified archive）**：每条结果与候选 commit、评估条件指纹、谱系绑定，不可被候选修改。
- **可变范围强制**：候选的修改被限制在声明的 surface 内，超出即拒绝。

### 2. 两种运行模式

- **Recipe-driven**：研究者写好的 recipe 在迭代间保持不变，框架执行固定循环。
- **Agent-driven**：外部 agent 在每轮迭代后根据反馈修订 recipe 的 operator 绑定和策略设置，但修订本身也受同一套生命周期边界和评估边界约束。

### 3. 单次候选事务（Algorithm 1）

一次完整的候选生命周期：Select → ForkCertifiedParent → Rollout → Analyze → Mutate → CheckSurface → Validate → Novelty → CommitReviewedTree → Evaluate → Certify → Gate → Record → Reflect。其中 CheckSurface、Validate、Novelty 是守卫检查点，任何一步失败都会关闭并记录原因。已运行阶段的代码变更在下一轮生效，Validate/Novelty 的变更可能影响当前提案。

### 4. 谱系与溯源

每条认证评估事件绑定：候选 commit、父代、recipe 快照、评估器与任务集指纹、模型身份、重试策略、框架版本。哈希引用的合约还可以记录评估器配置和数据集内容摘要。这让区分"方法策略变化"和"评估条件变化"成为可能。

## Experiments

### 设置

两个 seed agent（MiniSWE 2.4.5、Codex 0.143.0）× 两个 benchmark（Terminal Bench 2、τ³ Banking）× 四种方法 recipe + hill-climbing 基线。统一 GPT-5.4 作为 target 模型，Codex mutation agent 用 GPT-5.4 xhigh。每 recipe 每代一个子代，最多 10 代。Terminal Bench 2：50 train / 19 gate / 20 sealed；τ³ Banking：50 train / 20 gate / 27 sealed。

### 演化效果（Table 1）

**Terminal Bench 2**：所有方法提升 MiniSWE 基线 7.8–13.5 pp，Hyperagents 和 A-Evolve 并列最高 69.7。Codex 基线更强，增益缩小：AHE +2.2，Hyperagents/A-Evolve 各 +1.1，GEPA 持平。

**τ³ Banking**：Hyperagents 给 MiniSWE 最大增益（27.8→33.0），AHE 给 Codex 最大增益（24.7→34.0），GEPA 次优（33.0）。

**关键发现：没有方法在所有配置下 dominate。** 排名依赖 seed agent 强度和任务领域。Split 级别揭示了整体分数隐藏的风险：MiniSWE 在 Terminal Bench 2 上所有方法提升 train 和 sealed，但只有 Hyperagents 提升 gate；AHE 和 Hyperagents 在 Codex 上反而降低 gate 分数。τ³ Banking 上多个方法在 sealed split 上有回归。

### 执行保真度

Generation-zero 对照实验：RSIHub 框架执行未演化的 seed agent 与直接执行（Direct-A/B）对比，确认框架本身不改变测得能力。

### 完整性与恢复

故障注入实验证明：中断后可从认证评估记录恢复；边界强制阻止候选修改评估器和档案；框架核心在整个过程中未被修改（四种 adaptation 仅用 47–61 行 recipe 声明，复用两个 operator 绑定，方法特有代码 216–1,087 行）。

## 局限

- **单 trial 无重复**：pass@1 结果基于单次运行，接近的差异无法排除噪声。
- **仅两个 benchmark**：Terminal Bench 2 和 τ³ Banking 覆盖了终端操作和知识对话，但更多领域（多语言代码重构、仓库探索等）未测。
- **模型覆盖窄**：全部实验用 GPT-5.4，框架在其他模型上的保真度未验证。
- **适应而非复现**：四种 recipe 是接口级适配（operator 选择和配置），不完全等同于各方法原始实现的 prompts、模型、budget 和 runtime adapter。

## 个人评价

这篇的定位不是提出新方法，而是把 agent-evolution 领域从"每个方法一套系统"拉向"共享基础设施 + 可插拔策略"。这个方向的价值在于：它把比较从"谁的系统更好"变成"谁的策略更好"，同时用受保护评估和认证档案解决了广泛可变演化系统中最致命的归因风险——方法自己改了评估条件，你分不清增益是真改进还是测量条件漂移。

最有意思的发现是**方法排名的不稳定性**。在同一个框架、同一套评估、同一个模型下，换一种 seed agent 或换一个 benchmark，最优方法就变了。这说明 agent-evolution 文献中的"方法 A 优于方法 B"结论，很多可能是配置特定而非方法固有的。对实践者的直接启示是：不要盲信任何单一方法的排名，你的 seed agent 和任务领域可能恰好让另一种方法更合适。

一个需要关注的空白：论文提到 generational variance 但没有给重复运行的方差分析。10 代演化、单 trial、接近的差异——排名不稳定究竟多少来自方法本身、多少来自采样噪声，需要更多重复才能确认。
