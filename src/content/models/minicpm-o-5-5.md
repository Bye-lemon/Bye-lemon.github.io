---
name: "MiniCPM-o 5.5"
category: "multimodal"
tasks: ["chat", "agent", "tool-use", "asr", "tts"]
modalities_in: ["text", "image", "audio", "video"]
modalities_out: ["text", "audio"]
languages: ["zh", "en"]
domains: []
role: ""
architecture: "moe"
training_stage: []
access: "open-weights"
status: "stable"
size_class: "10-100B"
params: "35B-A3B（35.9B 总参，256 专家 top-8）"
context_length: "262144"
family: "MiniCPM"
base: "MiniCPM-V 4.7（视觉理解能力对齐）"
license: "Apache-2.0"
author: "面壁智能（OpenBMB / ModelBest / THUNLP）"
updated: "2026-12-30"
published: "2026-12"
paper: ""
link: "https://huggingface.co/openbmb/MiniCPM-o-5_5"
hf_id: "openbmb/MiniCPM-o-5_5"
downloads: 43
likes: 327
hf_last_modified: "2026-12-29T17:09:19.000Z"
note: "MiniCPM-o 5.5：面壁开源原生全双工全模态智能体，35B-A3B MoE（256 专家 top-8）、256K 上下文。OmniAgent-Flow 时分复用把变长推理与工具调用折进实时语音视频流，工具运行期间持续感知对话；DuFlex 可定制跟踪目标与发声 / 静默策略。Omni-StreamingEval 76.6、FDB v1.5 86.4、FDB v3 60.0 均为开源 SOTA 口径（自报），视觉语言对齐 MiniCPM-V 4.7。LES 2.0 端侧优化内存 42.4→7.58GiB、P95 帧决策 2.28→0.88s，M4 iPad 可本地运行。2026-12-23 API 首发、12-29 权重开源，暂无论文。Apache-2.0。"
tags: []
---

# MiniCPM-o 5.5

## Overview

MiniCPM-o 5.5 是面壁智能 2026-12-23 TechDay 发布、12-29 开源权重的**原生全双工全模态智能体模型**：边听、边看（摄像头 / 屏幕实时视频流），边说话、边推理、边调用工具。35B-A3B MoE（约 3B 激活），256K 上下文，完整保留 MiniCPM-V 4.7 的视觉语言理解能力（后者在 30+ 项基准可比肩或超过 GPT-5.2、Claude 4.5 Sonnet）。

发布节奏：API + Demo + CPM-o Desktop（12-23）→ 权重 + 部署指南（12-29，BF16 / GGUF / GPTQ / AWQ 多格式，Hugging Face 与 ModelScope 同步）。

## 模型特点

- **全双工行动**：训练时连续视频、用户语音、外部事件对齐到统一毫秒级时间线；推理时 OmniAgent-Flow 用时分复用保证实时语音生成优先，剩余算力预算跑推理与工具调用，复杂任务跨时间片持续生成。
- **DuFlex 交互规则**：开发者可指定跟踪摄像头 / 屏幕流中的哪些事件、何时调用工具、结果用语音还是 UI（高亮 / 动态卡片）静默呈现。
- **CPM-o Desktop + AgentBus**：与 Codex、Claude Code 等 harness 协作，对话不中断地派单、改单、取消后台任务。
- **端侧可用**：LES 2.0 内存占用降 82%（42.4 → 7.58 GiB），P95 帧级决策延迟 2.28s → 0.88s，M4 iPad 本地流畅运行。

## 基准（100B 以下开源 SOTA 口径，官方自报）

| 基准 | MiniCPM-o 5.5 | 对比 |
|:--|--:|--|
| Omni-StreamingEval | **76.6** | Doubao-Seed-Realtime-1.0 61.5、Gemini 4 Live 48.5 |
| Full-Duplex-Bench v1.5 | **86.4** | GPT-Live-1 80.1 |
| Full-Duplex-Bench v3 | **60.0** | Gemini 4 Live 59.0 |

TechDay 现场口径另有 OmniLiveAct 37（Gemini 4 Live 6.3）、tau-Voice 87.7（GPT-Live-1 81.7），与卡面数字略有出入，以模型卡为准。

## 训练要点

- **时间线对齐训练**：连续视频、用户语音、外部事件在训练时按毫秒粒度对齐到同一根时间线，引入全双工工具调用语料——这是相对 4.5 的主要增量。
- **能力继承**：视觉语言理解与推理保持 MiniCPM-V 4.7 水平；语音链路沿用 o 系列全双工管线（其架构脉络见 4.5 报告 arXiv 2604.27393）。
- 独立技术报告截至 2026-12-30 未发布（后续论文列表仅以「Technical Report」占位引用，无 arXiv 号）。

## 关键技术

- **OmniAgent-Flow**：Omni-Flow 的升级版。以约 1s 时间片调度：每片先保障语音帧输出，未用的算力槽位留给「未发声」的推理与工具调用；用户可在工具运行中打断或改需求，结果异步回流。
- **LES 2.0（前瞻专家调度 2.0）**：MoE 专家预取从 decode 扩展到 prefill，端侧显存 -82%、P95 延迟 -61%，配套推出 VL-only 的 DSpark 草稿模型用于投机解码（不支持全双工）。
- **部署生态**：Day-0 支持华为昇腾、Intel、MetaX、燧原（FlagOS 覆盖更多平台）；官方 recipe 实时全双工 + 工具调用 2×H100 80GB，纯音视频对话单卡可跑。

## 局限

- 基准全部官方自报，无第三方复现；256K 上下文在实时音视频下的可用长度未披露。
- 无独立技术报告；与 API 版本权重是否一致未见说明。
- 官方 WebSocket 接入（wss://api.modelbest.ai），计费方式未公开。

## Links

- 模型：https://huggingface.co/openbmb/MiniCPM-o-5_5
- GitHub：https://github.com/OpenBMB/MiniCPM-o
- 前代（本站）：MiniCPM-o 4.5（9.4B dense，手机级本地实时，保留——小参数形态 5.5 未覆盖）
- 同源对照（本站）：MiniCPM-V 4.7（视觉语言）、MiniCPM5 Series（纯文本）
