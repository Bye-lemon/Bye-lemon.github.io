---
name: "LLM-jp-Live-v1"
category: "speech"
tasks: ["chat", "audio-generation"]
modalities_in: ["audio", "text"]
modalities_out: ["audio", "text"]
languages: ["ja"]
domains: []
role: "chat"
architecture: "dense"
training_stage: ["sft", "rlhf"]
access: "open-weights"
status: "preview"
size_class: "1-10B"
params: "~0.96B（可训练部分；底座 8B LLM + 0.6B Whisper 编码器 + Mimi 冻结）"
context_length: ""
family: "LLM-jp-Live"
base: "llm-jp/llm-jp-4-8b-instruct + openai/whisper-large-v3 + kyutai/moshiko-pytorch-bf16"
license: "Apache-2.0"
author: "LLM-JP"
updated: "2026-12-26"
published: "2026-12"
paper: "https://doi.org/10.11517/jsaislud.108.0_244"
link: "https://huggingface.co/llm-jp/llm-jp-live-v1"
hf_id: "llm-jp/llm-jp-live-v1"
downloads: 59
likes: 4
hf_last_modified: "2026-12-24T19:28:50.000Z"
note: "LLM-JP 日语全双工语音对话模型：以 llm-jp-4-8b-instruct 为底座，冻结底座 + Whisper large-v3 编码器 + Mimi 编解码器，仅训练约 0.96B 参数（LoRA 168M + connector 37.8M + 语音输入 embedding 67.1M + Depth Transformer 686M）。80ms 步进同时听与说，无需外部轮次切分，处理打断、backchannel。仓库仅含训练部分权重约 1.9GB，推理代码在 GitHub。原型状态。Apache-2.0（含 Moshi CC-BY-4.0 归属部件）。"
tags: ["llm-jp", "full-duplex", "spoken-dialogue", "japanese", "moshi", "whisper", "mimi", "prototype", "lora"]
---

# LLM-jp-Live-v1

## Overview

LLM-jp-Live-v1 是 LLM-JP 的**日语全双工（full-duplex）语音对话模型**（2026-12 发布，原型）。它以 llm-jp-4-8b-instruct 为底座：用户语音每 80ms 步进入系统，同时系统以 80ms 步生成文本与语音——单模型处理 backchannel、被打断时停止、用户静默后恢复，**无需外部轮次切分**。

架构上是「冻结底座 + 轻量训练件」的组合：LLM、Whisper large-v3 编码器、Mimi 编解码器全部冻结，仓库只发布约 0.96B 可训练参数（BF16 约 1.9GB），推理时自动下载底座。

## 模型特点

- **80ms 全双工管线**：Whisper 编码器（30s 窗、约 27s 重启一次、重叠 ~3s）→ connector → LLM 输出文本 token（不说话时输出静音 token）→ Depth Transformer 生成 8 层音频码 → Mimi 解码为 24kHz 语音。
- **训练件构成**：LLM 全 32 层 LoRA（rank 64，~168M）+ 两层线性 connector（~37.8M）+ 8 层 Mimi 码系统语音输入 embedding（~67.1M）+ 6 层 Depth Transformer（~686M，自 Moshi 权重进一步训练）。
- **单一虚构说话人**：系统侧统一为单个虚构说话人（RVC/Applio 语音转换），无真人录音。
- **与 Moshi 不同构**：不能跑 `moshi.server`，推理代码独立维护于 GitHub。

## 训练要点

底座全部冻结，四阶段训练：

| 阶段 | 目的 | 数据 |
| --- | --- | --- |
| 1 | 语音输入接入 + 口答指令 | ReazonSpeech 5,000h + 合成口语文 4,040h |
| 2 | 多轮对话 + 80ms 时间轴对齐 | 合成多轮对话约 320 万段 |
| 3 | 全双工（重叠/打断/backchannel）+ 统一系统音色 | 合成多人全双工 8,770h + 单系统说话人 5,378h + LLM-jp-Zoom1 167h |
| 4 | 说话时机强化学习 | 阶段 3 切分场景约 30.6 万个 |

- 合成管线：脚本 Gemma 4 31B 生成；语音 Qwen3-TTS + FireRedTTS-2（全双工部分用后者，且在 LLM-jp-Zoom1 上微调）；停顿与重叠放置用 vap_jp_kyoto。
- ABCI 3.0「开发加速利用」支援。

## 局限（官方清单）

- 语音理解弱于文本：同一问题口语回答准确率更低，专名与数字尤甚；llm-jp-eval 均值底座 0.519 → 本模型 0.442。
- 训练目标为简短口语回答：不擅长长解释与指定格式输出。
- 偶发不启动回答或插话时机错误；音色不可更换，长句/数字/专名处语音可能崩坏。
- 噪声、回声、多人场景测试不充分；安全调优有限。
- 禁止用于冒充、诈骗等恶意用途。

## 许可说明

Apache-2.0；权重含自 Kyutai Moshi（CC-BY-4.0）初始化并进一步训练的部件，第三方归属见仓库 NOTICE。

## Links

- Hugging Face：https://huggingface.co/llm-jp/llm-jp-live-v1
- 代码：https://github.com/llm-jp/llm-jp-live-v1
- Demo：https://llm-jp.github.io/llm-jp-live-v1/
- 底座 LLM：https://huggingface.co/llm-jp/llm-jp-4-8b-instruct
- 同族参考：LLM-jp-Moshi-v1.1-base（本站条目）
