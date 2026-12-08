---
name: "Reyn Series"
category: "decision"
tasks: []
modalities_in: ["text"]
modalities_out: ["action"]
languages: ["en"]
domains: ["gaming"]
role: "application"
architecture: "transformer"
training_stage: ["sft", "rlhf"]
access: "open-weights"
status: "stable"
size_class: ""
params: ""
context_length: ""
family: "Faynt / Reyn"
base: "Faynt"
license: "MIT"
author: "Frisson Labs"
updated: "2026-12-08"
published: "2026-11-12"
paper: ""
link: "https://huggingface.co/collections/frisson-labs/reyn"
hf_id: ""
hf_collection: "frisson-labs/reyn-6af5d6e9506dca3a131b13c3"
collection_models: ["frisson-labs/Reyn-26C", "frisson-labs/Reyn-Pair", "frisson-labs/Wombo-Combo"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "Frisson Labs 语言操控 Melee 智能体家族：Reyn-26C（全 26 角色语言操控，81.8% 指令跟随）、Reyn-Pair（Fox 2v2 实验，102 条指令）、Wombo Combo（双 Fox 合作连段趣味实验）。源自 Faynt（84 万人类回放 + RL）。MIT。"
tags: ["frisson-labs", "game-playing", "language-steering", "melee", "reinforcement-learning", "ppo"]
---

# Reyn Series

## Overview

Reyn 是 Frisson Labs 的**语言操控 Super Smash Bros. Melee 智能体家族**：用自然语言指令操控打法、移动与战斗。源自其上一代 Melee 模型 Faynt（约 84 万人类回放训练 + RL 精修，见 Faynt Series 条目），Reyn 在其上加装语言操控栈。推理时权重完全固定，不做在线学习。

系列成员：

- **Reyn-26C**：支持全部 26 个 Melee 角色、6 个场地；同一套权重通吃所有角色；组合测试 81.8% 达成指令目标（1,368/1,672 例）。
- **Reyn-Pair**：实验性 Fox 2v2——可给两只 Fox 各自指令、下相同指令或保持不操控；102 条可用指令。
- **Wombo-Combo**：趣味实验——双 Fox 合作对木桩对手打连段，基于 Faynt；不接收语言指令。

## 模型特点

- 结构化张量输入 → 预测动作 + 标签 + logits；PyTorch 推理包，加载后权重不变。
- 指令经神经 router 映射为命令语义（用缓存的语言表示，不支持任意改写）；接受后持续生效，可 `clear()`/`reset()`，可中途换角色（`set_context`）。
- 命令覆盖打法风格、移动、站位、平台、攻击/抓取、防御、连段、边沿/道具，以及全部 104 个角色专属特殊技。
- 在线对战的平台合规警告：未经对方与平台/赛事方明确许可请勿在线使用。

## 训练要点

- 基座（Faynt 栈）：帧编码器 + Transformer + 动作头，继承模仿训练（回放数据）。
- 操控栈：PPO 训练 cross-attention adapter、命令嵌入、状态 adapter（读 16 个游戏特征）与 taunt head，约 2.2M 参数；无指令时操控组件旁路。
- router 单独监督训练，把文本映射为命令语义。

## 关键技术

- 冻结策略 + 可操控适配器的分离架构：推理零学习成本。
- 跨角色/跨场地共享权重（26C）；2v2 分支展示同栈扩展到队友操控。

## 局限

- Reyn-Pair 为实验发布，指令会失手或依赖场面；Wombo-Combo 只在木桩对手上验证，未测与人配合/对抗、其他场地、开启友伤。
- 参数量未在模型卡披露。

## Links

- Collection：https://huggingface.co/collections/frisson-labs/reyn
- 博客：https://www.frisson-labs.com/reyn
