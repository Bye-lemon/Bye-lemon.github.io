---
name: "Lumine2"
category: "multimodal"
tasks: ["agent"]
modalities_in: ["image", "text"]
modalities_out: ["action"]
languages: ["zh", "en"]
domains: []
role: "agent"
architecture: "hybrid"
training_stage: ["pretrained", "continual", "sft"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "9B (base)"
context_length: "128K"
family: "Lumine"
base: "Qwen/Qwen3.5-9B"
license: "Apache-2.0"
author: "LumineResearch"
updated: "2026-12-09"
published: ""
paper: "https://arxiv.org/abs/2612.02332"
link: "https://huggingface.co/LumineResearch/Lumine2"
hf_id: "LumineResearch/Lumine2"
hf_collection: ""
collection_models: []
downloads: 5097
likes: 642
hf_last_modified: "2026-12-02T05:56:03.000Z"
note: "首个通关完整 AAA 游戏主线剧情的开放通用智能体：赛博朋克 2077 23.7h、蜘蛛侠 2 ~23h。Qwen3.5-9B 基座，单张 RTX 5090 实时运行，5Hz 视觉 / 30Hz 键鼠 / 136ms 步延迟，SASH 双时间尺度记忆。"
tags: ["game-agent", "generalist-agent", "real-time", "vision-language", "computer-use"]
---

## Overview

Lumine2 是 LumineResearch 发布的开放通用游戏智能体，**首个自主通关现代 AAA 游戏完整主线剧情的 agent**：赛博朋克 2077 全主线 23.7 小时（快于平均人类玩家）、漫威蜘蛛侠 2 ~23 小时、原神蒙德主线 14.3 小时（新号）、魔兽世界新角色练到 31 级（21 小时）。对训练时未见过的游戏具有泛化能力（赛博朋克 DLC"往日之影"零样本通关；35 款评估游戏中 14 款未见）。

基于 Qwen3.5-9B，单张 RTX 5090 D v2 上与游戏同卡实时运行（峰值显存 14.1 GB）；另有 Lumine2-EN 变体（更多英文思考数据）。

## 模型特点

- **双时间尺度记忆（SASH）**：128K 上下文分上下两层——上层滑窗存最多 15 条推理 episode（跨数分钟的关键决策），下层锯齿窗存最近 120 帧（24 秒全细节）；推理步提升为 episode 时锯齿重置，119 步未思考则强制思考。
- **Adaptive Thinking**：每步首 token 决定模式——`<|thought_start|>` 先推理再行动，`<|action_start|>` 直接行动。每 200ms 输出一个动作（鼠标相对位移 + 滚轮 + 6 段 33ms 键控），85 键词汇表。
- **实时性**：5Hz 截屏输入、30Hz 键控输出、平均 136ms/步。Qwen3.5 hybrid backbone（8 full-attention + 24 Gated DeltaNet），KV cache 复用 + 循环状态快照，episode 滑出时原地压缩注意力缓存。
- **长程自主**：SASH 使任意时长会话保持有界上下文；推理 episode 让模型记得"几分钟前决定了什么、为什么"。

## 训练要点

- 两阶段、256 张 H100：
  - **持续预训练** 399.2B token / 250h：10K+ 小时 134 款游戏玩法 + 263h 指令数据 + LLaVA-OneVision 通用多模态 + 少量推理数据。
  - **推理训练** 32.3B token / 21h：288 小时带人工标注 thought 的玩法数据。
- 8,788 小时玩法数据已开放（Lumine2-data）。
- 游戏系统 prompt 定义按键语义；改键需同步更新 prompt。

## 关键技术

- **SASH 上下文管理**：Sliding-And-Sawtooth Hybrid——滑窗（episodic）+ 锯齿（recent）双窗结构；锯齿重置 = 单次内存拷贝（循环状态快照），episode 滑出 = 原地注意力缓存压缩 + 旋转位置移位（~5ms）。
- **自适应思考触发**：模型自主决定何时推理；119 步（约 24s）未思考则强制触发，保下窗不溢出。
- **FP8 实时推理引擎**：自定义 serving（OpenAI 兼容 API），与游戏共享单卡消费级 GPU。
