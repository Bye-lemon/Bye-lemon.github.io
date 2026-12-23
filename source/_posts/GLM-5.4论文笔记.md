---
slug: post-22
title: >-
  《GLM-5.4: Loop Depth × Model Size》论文笔记
tags:
  - GLM
  - Loop Transformer
  - Reasoning
  - Z.ai
categories: 论文笔记
abstract: '【智谱技术博客】 Z.ai. GLM-5.4: first flagship on Loop Transformer architecture, 28 layers × 2 iterations, intelligence comparable to 2T-3T models.'
date: 2026-12-23 16:20:00
---
> 来源：Z.ai 技术博客（GLM-5.4 发布博客），非 arXiv 论文。内容为官方发布说明，非同行评审。

## 核心主张

GLM-5.4 是智谱首个基于 **Loop Transformer** 架构的旗舰模型：把 GLM-5 base 的 28 层做两次迭代（loop），**不增加参数量**就把智能水平推到与 2T–3T 参数模型相当。官方把它定位成 **Generalized Coding** 的起点——代码能力成为解决更广泛任务（视频生成、游戏、3D 建模、机械设计）的基底。

## 架构：从预训练 base 改造出 Loop Transformer

标准 Transformer 每层每 forward 跑一次；Loop Transformer 让一组**权重共享**的层迭代多次，用上一轮的 hidden states 精修本轮输出。想法不新（2018 年的 Universal Transformer），但**从零训的 looped 模型在同预训练算力下打不过不共享的模型**。GLM-5.4 的关键决策是：**不从头训，拿已预训练好的 base 继续做 continued training 改造成 Loop**——用相对小的额外算力抬智能上限。

750B 规模上的三个工程改动：

1. **Gated Progressive Updates**：直接把中间层改成多趟循环会 overwrite hidden states，导致激活范数逐轮爆炸。GLM-5.4 给每轮迭代加独立的 per-token gate，按比例把候选更新写回 residual stream。训练后 gate 分化出清晰分工：第一趟建全局上下文、保守写（小 gate 值稳住 scale）；第二趟复用该状态精修输出，开大 gate 写满更新。gate 还按 token 难度动态调节步长——越难的 token 第一趟写得越激进，让复杂预测更多受益于迭代精修。
2. **Hybrid KV Cache（全局共享 + 独立滑窗）**：朴素实现下每轮 loop 都存全量 KV，显存随 loop 数倍增。GLM-5.4 在跨 loop KV 共享基础上补一个局部滑窗：第二趟复用第一趟选出的稀疏 KV，同时保留自己新产生的滑窗内 KV，两路在同一位置可重叠——于是多一轮 loop 只多付一个滑窗的 KV。1M 上下文下相对 GLM-5.3 的部署成本增幅被压在很低水平。
3. **Sparse Attention Index Reuse**：base 模型用稀疏注意力，第二趟直接复用第一趟 indexer 产生的注意力索引，索引零额外开销，实验显示与每轮重算几乎无差。

## Scaling Correctness 与等参消融

Loop 架构是对"scaling 正确性"的严格测试：任何架构改动必须在大规模仍成立。官方在 1B / 4B / 30B / 750B 上逐级验证后才押注旗舰。30B 上的受控等参对比（同参数量、仅多约 10% 训练算力、200K 长上下文 SFT 后开 thinking 评）两个发现：

- **推理链越长的任务收益越大**：数学、科学推理、长上下文增益最大——恰是 Generalized Coding 的核心；
- **thinking 更短**：GPQA-Diamond、MMLU-Pro 等多数基准平均输出长度降 10–14%，相当部分推理从显式输出 token 转移到了 loop 的隐式深度里。

推理效率：淡季最高 200 tokens/s，高峰 70–80 tokens/s。多趟 loop 要达到这个吞吐需要模型与推理基础设施的协同设计：KV cache 与稀疏索引的节省之外，还在系统层融合核心 kernel，减少中间显存读写，消除 loop 放大的碎片化开销。

## Generalized Coding

GLM-5.4 把代码能力外推到传统软件开发之外：写代码生成/编辑视频（自制旁白的音乐视频 *"Hello World"*）、在 FreeCAD 里做工程级 CAD 建模（六轴机械臂）、从零构建完整游戏（角色移动、物理、地图、战斗系统、美术资产）、纯数学几何 + 自定义 GLSL shader 生成可交互 3D 观鸟体验。

## 局限与开放问题

官方自己点明：模型会陷入过长的 "marathon thinking" 循环——但这种 prolonged reflection 与自我纠错确实稳定地带来了超出参数量的准确率。开放问题包括：adaptive compute（更难的 token 动态拿更多迭代）、loop 数与模型规模同时增长时的收益曲线。官方明示"下一代显著更大的模型"即将发布。

## 个人评价

"改造型 loop"是相对诚实的路线选择：避开从零训 looped 模型的算力陷阱，用 continued training 把深度换成智能——这实际上是把"深度"当成一种可插拔的推理时计算扩展。三个工程改动（gate 防范数爆炸、滑窗 KV 控显存、索引复用零开销）都是教科书式的"架构改动落地前必须解的系统问题"，价值不在新颖性而在可复现性。等参消融里"输出长度降 10–14%"是最值得注意的结论：推理 token 与 loop 隐式深度之间存在真实的替代关系，这对推理成本经济学有直接意义。

保留意见：博客声称"对标 2T–3T 参数模型"，但全篇未给出对照模型清单与可比基准数字；所有评测来自官方自报，且等参消融只在 30B 上做、750B 只有 scaling 验证没有同等严格的对照。"Generalized Coding"的演示视频是精心挑选的 showcase，真实任务成功率未披露。整体定位更接近产品发布博客而非技术报告，技术细节（gate 结构、训练配方、数据配比）披露有限。
