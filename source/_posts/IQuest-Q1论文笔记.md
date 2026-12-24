---
slug: post-34
title: "《IQuest-Q1: Advancing Foundation Capabilities for Agentic CLI Systems》论文笔记"
tags:
  - LLM
  - MoE
  - Agentic CLI
  - Post-Training
  - Open Source
categories: 论文笔记
date: 2026-12-24 16:00:00
---

## Introduction

### Problem：开源 agentic 模型在 CLI 场景下的能力缺口

LLM agent 通过迭代推理、行动和与外部环境交互来执行任务，其中命令行界面（CLI）是最通用的交互方式之一。但开源模型在 agentic coding、长周期推理执行、CLI 交互体验方面与闭源前沿模型仍有明显差距。IQuest Research 推出 IQuest-Q1，目标是**在保持开源的同时，让 320B MoE 模型在 agentic 场景中接近甚至超越 Claude Opus 5 等闭源模型**。

### Motivation：以 CLI 为核心的多阶段训练管线

论文的出发点是把训练管线围绕 CLI agentic 交互来设计：预训练通过课程式数据配比逐步建立通用能力，后训练用任务合成 + 多脚手架 RL + 多教师蒸馏（MOPD）把不同 frozen expert 的互补能力整合到统一模型中。

### 一句话结论

IQuest-Q1 在 8 个 agentic/reasoning benchmark 上表现突出：DeepSWE v1.1 73.7 分（超越 Claude Opus 5 的 66.9），Terminal-Bench 2.1 85.4，CyberGym 88.1，Humanity's Last Exam (无工具) 43.4——开放权重第一。320B 总参 / 15B active 的稀疏 MoE 架构，训练全程强调稳定性与效率。

## Methodology

![](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2610.30949/fig2.jpg)

### 1. 模型架构

Transformer + 稀疏 MoE（256 experts / 8 active）+ 混合滑窗注意力（3 SWA + 1 FA 交替）。关键设计：

- **Stable SplitNorm**：attention 子层 Pre-Norm，FFN 子层 Post-Norm 风格但保留 identity residual path。兼顾 Pre-Norm 的稳定性和 Post-Norm 的深度利用。第一个 Transformer 层用 dense FFN 缓解早期层 expert 负载不均。
- **QKNorm + Clip**：控制 query/key 尺度，防止 affine 参数爆炸。
- **Partial RoPE**：只对每个 head 的 32/128 维施加旋转位置编码，SWA 和 FA 用不同的 RoPE base（10000 / 1000000）。
- **Query-Aware Sink Token**：自适应 attention mass 汇聚点。
- **递归 MTP**：2 个独立 MTP 层在训练中做未来 token 监督，推理时第一个 MTP 层被改造成递归 drafter（EAGLE-3 风格，共享参数跨 7 步起草，SWA 限制注意力窗口）。

### 2. 预训练：稳定与效率

- **Muon + μP**：矩阵参数用 Muon 优化器（正交化更新 + spectral scaling），Adam 只用于 embedding/LM head/norm/router。μP 参数化在小 proxy（896 hidden × 18 层）上调 LR，零样本迁移到目标模型。
- **Critical Model Size (CMS)** 框架：借鉴 Critical Batch Size，定义 stability headroom $H_N = \log(\eta_{safe}/\eta_{opt})$，$H_N \leq 0$ 时优化被稳定性约束。外推得 CMS: active 572B，total 12T——说明当前设计有充分扩展空间。
- **Scaling 效率**：与同数据 Qwen3-MoE-30B-A3B 设计对比，IQuest-Q1 的 FLOPs 效率高 1.93×。
- **Data Packing**：best-fit packing + 有限 look-ahead window 减少 padding 开销。

### 3. 后训练：SFT → RL → MOPD → Model Merging

- **四阶段数据配比**：预训练阶段逐步把 code 数据从 40% 提到 70%。
- **任务合成**：从 production 环境 executed 任务，从 usage log 提取 reusable patterns 指导 instance synthesis。Verifiers 由 agent-written tests + 适配仓库测试 + 文档行为检查组成。Agent-judge loop 检查可执行性、泄漏、一致性。
- **防 reward hacking**：三层保护——环境准备（清理 Git 历史、移除可能暴露解决方案的文件）、执行时检查（网络限制、工具调用拦截）、轨迹审计（rubric-based review 过滤作弊和低质量执行）。
- **MOPD（Multi-teacher On-Policy Distillation）**：4 个 frozen expert（Agentic UX Expert、Multi-Harness Agentic Expert、Long-Horizon Agentic Expert、General Agentic Expert）在同一调度接口下轮换，通过权重切换复用 GPU。Student 从 SFT Stage 2 checkpoint 初始化，用 token-level advantages 做 on-policy rollouts。
- **跨阶段残差模型合并**：合并不同专家模型和不同阶段的 checkpoint，同时缓解参数更新冲突。

## Experiments

![](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2610.30949/fig1.jpg)

### 主结果（Figure 1 / Table 2）

- **DeepSWE v1.1**：73.7，超 Claude Opus 5（66.9）、GLM-5.3（64.6）、DeepSeek-V4.1-Flash（74.2 在其上方）
- **NL2Repo**：75.3，仅次于 Claude Opus 5，大幅领先 GLM-5.3（58.0）
- **CyberGym**：88.1，与 GLM-5.3 并列，接近 DeepSeek-V4.1-Flash
- **Terminal-Bench 2.1**：85.4，仅次于 Claude Opus 5（89.1）
- **Humanity's Last Exam (无工具)**：43.4，开放权重第一，超 GLM-5.3-Flash（39.2）、DeepSeek-V4-Flash（38.6）
- **IQuest-CLIBench（内部）**：58.5，仅次于 GPT-5.6 Sol（58.2）

### 人类协作 RSI

IQuest-Q1 参与了自身的迭代开发：failure analysis → intervention design → 实现 → 评估。在一个具体实例中，agent 实现数据清洗和增强管线，用 2.35B token / 938.7 GPU hours 训练出新 checkpoint，评估 held-out schema 和 familiar schema 的性能。

### 网络安全实战

3 天部署中，人类安全专家在 IQuest-Q1 辅助下产出 30 份漏洞报告，全部被独立验证。

## 局限

- **纯文本输入**：无原生图像/音频/视频能力。
- **输出可靠性**：生成的解释和代码可能不正确，需要人工 review。
- **工具集成**：tool call 使用 IQuest 特定 chat template 格式，需要兼容的 serving parser 和 agent harness。
- **真实 CLI 任务挑战**：迭代调试和验证场景中，可能忽略约束、重复失败尝试或遗留未解决问题。
- **持续开发中**：能力和可靠性仍有局限。

## 个人评价

这是 2026 年下半年开源 agentic 模型中信息量最大的技术报告之一。三个值得关注的点。

第一，**CMS 框架的提出**比模型本身更有方法论价值。把 Critical Batch Size 的思想推广到模型规模维度，用 $H_N = \log(\eta_{safe}/\eta_{opt})$ 量化稳定性余量，给 MoE 训练的"能不能再放大"提供了一个可操作的判据。

第二，**MOPD 的工程设计**。4 个 frozen expert 通过权重切换复用 GPU 而非各占一份副本，prefetch 下一个 teacher 的 shards 与当前 forward pass 重叠——这在多教师蒸馏的成本控制上很实用。比简单 ensemble 或 sequential fine-tuning 更优雅。

第三，"human-on-the-loop RSI"叙事值得冷静看待。论文展示了 IQuest-Q1 参与自身 successor 开发的一个实例，但这个实例本质上是"agent 做了一个数据增强实验"，距离真正的递归自我改进还很远。把它包装成 RSI 更多是愿景宣示而非可验证的能力。

主要保留：benchmark 数字很强，但评估配置中 IQuest-CLIBench 是自家内部基准，与外部可比性存疑；且部分结果使用的 harness 是 Claude Code 或内部 harness，与竞品可能不完全可比。另外 320B/15B 的配置在推理效率上需要仔细权衡——15B active 的性能如果接近 Claude Opus 5（参数量更大），推理成本优势可能显著，但论文没有给出具体的延迟/吞吐量数据。
