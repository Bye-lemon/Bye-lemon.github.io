---
name: "Syte Series"
category: "decision"
tasks: []
modalities_in: []
modalities_out: ["action"]
languages: []
domains: ["gaming"]
role: "application"
architecture: "transformer"
training_stage: ["sft", "distillation"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "79M~160M"
context_length: "251 ticks @ 64Hz（约 3.9s）"
family: "Syte"
base: ""
license: "MIT"
author: "Frisson Labs"
updated: "2026-12-08"
published: "2026-11-30"
paper: ""
link: "https://huggingface.co/collections/frisson-labs/syte"
hf_id: ""
hf_collection: "frisson-labs/syte-6b0dfe8dac9f567213c09117"
collection_models: ["frisson-labs/Syte-80M", "frisson-labs/Syte-100M", "frisson-labs/Syte-160M"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "Frisson Labs CS2 策略家族：80M（SFT+KD 后 275 步在线 PPO RL，五智体 68% 胜 Elite bots）、100M/160M（事件蒸馏，分别最低 ordinary NLL / 最低 event NLL）。H16/P8 动作分块、64Hz 结构化因果观测。仅限私有/自定义服务器与离线研究。MIT。"
tags: ["frisson-labs", "counter-strike-2", "game-playing", "reinforcement-learning", "knowledge-distillation", "ppo"]
---

# Syte Series

## Overview

Syte 是 Frisson Labs 的 **Counter-Strike 2 策略家族**：从结构化游戏状态（64Hz 因果观测）直接预测 16-tick（H16）动作分块——移动、按键、yaw/pitch 增量、切枪，条件于 8-tick（P8）已提交前缀，并附带 belief / objective / buy / drop / ping 辅助决策。

系列成员：

- **Syte-80M**（79.3M）：SFT + 知识蒸馏后继续做**在线 RL**（275 次 PPO 更新）。五 Syte 组队对 5 个 Elite bots 胜率 68%±3%；对人类 + 4 Elite CT  Dust2 9-3 胜（2.41 K/D，60% 爆头）；对 5 人类 3-9（84% 爆头）。单卡 RTX PRO 6000 Blackwell 五并发 p50 18.8-20.0ms。
- **Syte-100M**（100.3M）：事件蒸馏，家族中最高单座监督评分（HLTV 0.73）与最低 ordinary NLL（1.308740）。
- **Syte-160M**（160.0M）：12 层骨干，家族最低 event NLL（1.653195）与最高监督 ADR（51）。

## 模型特点

- 感知与时序推理（10 层因果 Transformer 骨干，768 宽，251 ticks 上下文）同多 tick 运动规划（2 层动作解码器 + 共享 anchor-bounded HistoryAttention）分离。
- 自回归控制器头按 tick 预测 5 组动作：move(9) / btn(7 Bernoulli) / yaw(41 log 间隔 bin) / pitch(33) / switch(11)。
- 辅助头（belief 5x5、objective、buy 45 类、drop、ping）挂在骨干上联合训练。
- 结构化输入含 197 维自身特征 + 9×44 其他玩家特征 + 20 维游戏/地图特征；满足诚实因果观测契约（几何视线含烟雾/闪光/门、24-tick 延迟团队雷达、可走区射线、音频与道具轨迹）。
- 存储 FP32，推理 BF16 autocast；单座 p50 约 12-13ms。

## 训练要点

- **SFT**：2,430 场职业 CS2 比赛录像（10 地图，2,178 训练 / 121 验证 / 131 测试），多任务 H16 NLL + 辅助损失；隐藏 2D transformer 矩阵用 Muon，其余 AdamW，warmup-stable-decay，global_batch 256。
- **事件蒸馏**（100M/160M）：软教师目标 alpha=0.50、T=2，500M + 100M cooldown 步；聚焦高信号 combat/objective 窗口。100M 共 47,016 次更新、52.78 亿有效动作目标。
- **在线 RL**（80M）：在蒸馏父模型后做 275 次 PPO 更新，全 combat/aim/bomb/round/避墙奖励（wall=-0.05）；moving-behavior KL 正则（kl_target=0.0012，前后向各 0.03，side_leash=0.1），累计参数漂移仅 0.004090。

## 关键技术

- H16/P8 分块规划契约：每 2 tick 重规划检查，保证低延迟下动作连贯。
- 事件聚焦蒸馏：把训练信号集中到交战与目标窗口，显著降低 event NLL。
- 冻结期经济 harness：只接管冻结时间购买/丢弃，实战 combat/aim/移动/切枪 100% 由策略输出；五并发单卡实时 serving。

## 局限

- 仅限私有/自定义 `-insecure` 服务器与离线研究；禁止用于官方匹配、VAC 服务器、FACEIT 等竞技环境。
- 五人类对局 3-9 负于人类队伍，头部人类（含 AWP 专精）仍明显压制。

## Links

- Collection：https://huggingface.co/collections/frisson-labs/syte
