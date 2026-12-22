---
name: "MERT-v2 Series"
category: "speech"
tasks: ["music"]
modalities_in: ["audio"]
modalities_out: ["embedding"]
languages: ["en"]
domains: ["music"]
role: "backbone"
architecture: "transformer"
training_stage: ["pretrained"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "632M（两版相同：24 层 / 1024 维 / 25 Hz 帧率 / 24 kHz 单声道）"
context_length: "30s（30s 版）/ 30–360s（FullSong）"
family: "YuE"
base: "MERT-v1（工作流沿袭，架构重训）"
license: "CC-BY-NC-4.0"
author: "m-a-p（Multimodal Art Projection 社区）"
updated: "2026-12-22"
published: "2026-09"
paper: "https://arxiv.org/abs/2609.33757"
link: "https://huggingface.co/m-a-p/MERT-v2-FullSong"
hf_id: "m-a-p/MERT-v2-FullSong"
downloads: 22189
likes: 110
hf_last_modified: "2026-12-20T13:07:14.000Z"
note: "MERT-v2 双向音乐表征编码器，YuE2 配套：MERT-v2-30s（30s 片段预训练，MARBLE 15 项中 14 项第一）+ MERT-v2-FullSong（整曲 30–360s 续训，13 项第一；SheetSage2 的挂载主干）。632M 参数，24 层 1024 维 25Hz。CC BY-NC 4.0。30s 版 downloads 1733 / likes 24。"
tags: ["music-understanding", "representation-learning", "self-supervised", "marble", "mert", "yue2", "frozen-encoder"]
---

# MERT-v2 Series

## Overview

MERT-v2 是 M-A-P 社区的**双向音乐表征编码器**（YuE2 技术报告 arXiv:2609.33757 的配套发布），沿用 MERT-v1 的加载工作流但架构重训：632M 参数，24 层、1024 维、25 Hz 帧率、24 kHz 单声道输入。两个版本同接口：

- **[MERT-v2-30s](https://huggingface.co/m-a-p/MERT-v2-30s)**：在 30 秒音频片段上预训练，短音频通用表征。
- **[MERT-v2-FullSong](https://huggingface.co/m-a-p/MERT-v2-FullSong)**：从 30s 版**继续在完整歌曲（30–360 秒）上预训练**，适配整曲上下文；[SheetSage2](https://huggingface.co/m-a-p/SheetSage2) 的 adapter 挂载主干即此版本。

输出帧级表征 `[batch, frames, 1024]`（25 Hz）或加掩码池化为整曲 embedding；`output_hidden_states` 取 24 层全部中间层。YuE2 音频 token 化走的是同一骨干的因果分支（README 图 C 分支说明）。

## 模型特点

- **MARBLE 冻结编码器基准全面领先**：对比 MERT-Large、Dasheng-1.2B、MuQ、MusicFM、AudioMAE++、MATPAC++、A-JEPA、PupuJEPA 等外部基线，30s 版 15 项指标 14 项第一，FullSong 13 项第一。代表性分数（30s / FullSong）：MTT ROC 91.91/91.74，GTZAN 流派 91.72/90.69，GiantSteps 调性 66.97/67.05，MTG-Jamendo 乐器 ROC 80.27/80.27，valence R² 63.23/63.52。
- **同接口双上下文**：两版权重规模、特征格式、probe 协议完全一致，短片段选 30s、整曲选 FullSong，切换只改 repo id。
- **逐层 probe 指南官方给出**：不同任务最优层差异大（GTZAN 流派 L23/L24，GiantSteps 调性 30s 版 L4 对 FullSong L23，EmoMusic 情绪用全层 MLP），README 附完整 layer guide + probe 学习率。
- **HF 复现已验证**：官方声明两个模型在固定评测设置下复现全部 10 项 MARBLE 任务（marble_results.json）。
- **工程适配**：2026-12-08 修复 transformers 5.x 兼容（rotary 频率改由 config 推导，权重不变，CPU float32 输出与 4.x bit-identical）；FlashAttention 2 标志适配新版命名。

## 训练要点

- **两阶段上下文扩展**：30s 片段预训练 → 整曲（30–360s）继续预训练，是 FullSong 与 30s 版的全部差异；特征接口刻意保持一致。
- **双向骨干 + 因果分支**：YuE2 架构图（B）为双向预训练骨干，（C）为整曲续训分支；同一骨干的因果分支单独服务 YuE2 tokenization——表征模型与生成 token 化共用一套预训练。
- **冻结编码器评测协议**：MARBLE 结果均为 frozen-encoder + linear/MLP probe，「best observed across representations and probe settings」；基线分数转引自 PupuJEPA 论文表 III/V，未重跑，跨来源协议可能不一致（官方注明）。

## 关键技术

- **FullSong 长上下文适配**：把 30s 预训练编码器扩到 6 分钟整曲且不退化（Chords1217 帧精度 77.79 vs 30s 78.48，基本持平）。
- **表征-生成共享骨干**：MERT-v2 既出通用表征，又以因果分支支撑 YuE2 音乐 token 化——降低整套系统的预训练成本。

## 局限

- CC BY-NC 4.0，商用需另行授权。
- 24 kHz 单声道输入，高采样率音频需重采样；情感/流派等任务最优层不同，直接取 last_hidden_state 可能非最优。
- 基线分数转引自第三方论文且协议不完全统一，跨模型比较需注意口径。
