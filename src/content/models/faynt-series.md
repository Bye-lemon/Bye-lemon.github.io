---
name: "Faynt Series"
category: "decision"
tasks: []
modalities_in: []
modalities_out: ["action"]
languages: []
domains: ["gaming"]
role: "application"
architecture: "transformer"
training_stage: ["pretrained", "sft", "distillation", "rlhf"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "10M~75M"
context_length: "256 帧 ring cache"
family: "Faynt"
base: ""
license: "MIT"
author: "Frisson Labs"
updated: "2026-12-08"
published: "2026-09"
paper: ""
link: "https://huggingface.co/collections/frisson-labs/faynt"
hf_id: ""
hf_collection: "frisson-labs/faynt-6abaff49a001f08539167e8d"
collection_models: ["frisson-labs/Faynt-10M-Base", "frisson-labs/Faynt-75M-Base", "frisson-labs/Faynt-10M-Expert", "frisson-labs/Faynt-75M-Expert", "frisson-labs/Faynt-10M-Arena", "frisson-labs/Faynt-75M-Arena"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "Frisson Labs Melee 策略家族：10M/75M 两档 × Base（回放预训练）/ Expert（排名课程 + 10M 档蒸馏）/ Arena（Fox 镜像 PPO RL）共 6 个检查点。839,942 场天梯回放训练，一套权重操控全 26 角色。Reyn 的基座。MIT，仅限离线，禁止 Slippi Online。"
tags: ["frisson-labs", "melee", "game-playing", "reinforcement-learning", "knowledge-distillation", "ppo"]
---

# Faynt Series

## Overview

Faynt 是 Frisson Labs 的 **Super Smash Bros. Melee 竞技策略家族**，从结构化游戏状态直接预测下一帧 GameCube 手柄指令，**一套权重操控全部 26 个角色**。后续 Reyn 语言操控家族即构建在 Faynt 的游戏栈之上。

家族矩阵（10M / 75M × 三阶段）：

- **Base**：天梯人类回放预训练。10M-Base 初始评测 32.2% 胜率（49/152），75M-Base 45.4%。
- **Expert**：排名/胜负课程继续训练；10M-Expert 额外做两轮自 75M-Expert 的蒸馏（教师权重 0.5、温度 1）。75M-Expert 初始评测 80.9% 胜率，为监督阶段终点。
- **Arena**：Fox 镜像 PPO 强化学习。75M-Arena 支持镜像 61.1%（149/244）、对零延迟私有 Slippi-AI 58/68；10M-Arena 对同一 Slippi-AI 68/68。

## 模型特点

- 控制器分布分解为 **728 类联合控制选择**（含按键、肩压、C-stick）+ 条件于其上的 **85 类主摇杆选择**，codec 还原为完整手柄指令。
- 每帧预测（one-frame offset），零额外策略延迟；参考对手多保留 21/24 帧动作队列（评测差异未隔离）。
- 学习式角色/动作状态/角色-动作嵌入表示状态类别；共享物品 MLP + 掩码求和聚合道具特征。
- 256 帧连续 ring cache 流式推理，FP32 存储与计算。

## 训练要点

- **数据**：839,942 场天梯排位回放（erickfm/melee-ranked-replays），178.4 亿有效目标；98/1/1  train/val/test 按局切分。
- **Base**：256 帧窗口控制器 NLL；骨干隐藏矩阵用 Muon，其余参数组 AdamW。
- **Expert**：课程 progressively 偏向高排名胜者；二期约 90% 大师胜者 + 10% 钻石胜者回放；检查点按 W = 0.9×Master-NLL + 0.1×Diamond-NLL 选取。
- **Arena**：PPO，奖励含命数/伤害/移动/站位，4 秒奖励半衰期，对监督策略前向 KL 惩罚 0.1；自博弈 + 9 级 CPU 轨迹各担一半策略损失；RL 经验仅来自六场地 Fox 镜像。75M-Arena 选自 RL step 980（自 Expert step 127,214 初始化）。

## 关键技术

- **Full Attention Residuals**：每层学习如何混合更早深度的表示。
- GQA（12 query / 3 KV，head dim 64）+ RoPE + QK-RMSNorm + 门控注意力输出 + SwiGLU。
- 10M 档蒸馏 75M 教师：小模型保留记录动作监督的同时迁移动作分布。

## 局限

- 仅限本地与离线研究；Slippi Online 规则禁止宏与机器人，不得用于在线对战。
- RL 只见过 Fox 镜像，其余 25 角色共享权重但无 RL 经验；对战顶级条件化对手（如 Cody、Ginger Falco）胜率仍低。

## Links

- Collection：https://huggingface.co/collections/frisson-labs/faynt
- 评测代码：https://github.com/Na00s/Faynt-Benchmarks
- 锦标赛软件：https://github.com/Na00s/Faynt-Tournament
- 报告：《Faynt: Scaling and Optimizing Policies for Competitive Melee》（模型卡引用，未附 arXiv 链接）
