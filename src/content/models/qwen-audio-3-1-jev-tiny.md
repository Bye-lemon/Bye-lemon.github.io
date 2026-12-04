---
name: "Qwen-Audio-3.1-Jev-Tiny"
category: "decision"
tasks: ["classification"]
modalities_in: ["audio"]
modalities_out: ["score"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "hybrid"
training_stage: ["sft"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "≈0.8B+"
context_length: ""
family: "Qwen-Audio-Jev"
base: "Qwen3.5-0.8B"
license: "CC-BY-NC-SA-4.0"
author: "FunAudioLLM（通义实验室）"
updated: "2026-12-01"
published: "2026-11"
paper: "https://arxiv.org/abs/2610.21614"
link: "https://huggingface.co/FunAudioLLM/Qwen-Audio-3.1-Jev-Tiny"
hf_id: "FunAudioLLM/Qwen-Audio-3.1-Jev-Tiny"
downloads: 0
likes: 6
hf_last_modified: "2026-11-30T15:44:39.000Z"
note: "紧凑音频决策模型：音频+自然语言问题→结构化决策（Choice/Noul/Score 三接口），支持完整音频与流式（160ms/步）推理；权重 CC BY-NC-SA 4.0。"
tags: ["qwen-audio", "jev", "audio-decision", "streaming", "funaudiollm"]
---

## Overview

Qwen-Audio-3.1-Jev-Tiny 是 FunAudioLLM 的紧凑**音频决策模型**（技术报告 arXiv:2610.21614）。给定音频与一句自然语言问题，通过三个接口产出结构化决策：**Choice**（从候选中选类别/答案，给出选中项与候选概率）、**Noul**（评估关于音频的命题，给出 0–1 真值概率）、**Score**（有序属性评级，给出各级概率、期望层级与可选映射分值）。音频编码器 + **Qwen3.5-0.8B dense 语言骨干** + 专用决策头；支持完整音频与**流式**推理（每 2,560 个 16kHz 单声道采样一步，160ms）。只做决策，**不生成文本**。

## 模型特点

- **三接口决策**：Choice / Noul / Score，SDK `model.predict(task=...)` 统一入口；`score` 为零基期望层级索引，提供 `score_values` 可映射到自定义数值刻度（如 1–5）。
- **流式**：完整文件可 `streaming=True` 逐步输出；麦克风/网络音频用 `JevStreamingSession` 常驻模型、任意包长；新录音或新问题应开新会话。
- **非商用许可**：权重 CC BY-NC-SA 4.0（署名-非商用-相同方式共享）；配套代码保留各自许可证。模型卡未披露总参数量（骨干 0.8B，≈0.8B+ 为本库估计）。
- **自定义代码加载**：HF 目录含完整自定义 model/configuration 代码，`trust_remote_code=True` + `AutoModel` 可加载；推荐用官方推理仓库（音频解码、特征提取、请求打包、Python/CLI 接口）。

## 训练要点

- 训练细节未在模型卡披露（未证实）：架构为音频编码器 + Qwen3.5-0.8B dense LM + 决策头；参考环境 Linux、Python 3.10–3.12、Transformers 5.3.0、CUDA 版 PyTorch/TorchAudio、FFmpeg。
- 流式参考会话**重算因果前缀，不保证实时延迟**；BF16 文件推理与常驻会话概率存在差异，阈值应按实际使用路径标定。

## 关键技术

- **决策头架构**：共享音频-语言表示上接 Choice/Noul/Score 专用头，输出候选概率 / 命题概率 / 层级分布。
- **流式决策**：160ms 粒度逐步输出，支持 `pad_final_chunk` 处理尾块。

## 局限

不生成文本，非通用音频 LLM；流式不保证实时；BF16 与常驻会话概率不一致需标定；非商用许可（CC BY-NC-SA 4.0）限制生产商用。
