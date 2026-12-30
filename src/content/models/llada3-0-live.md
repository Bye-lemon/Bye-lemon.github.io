---
name: "LLaDA3.0-Live"
category: "speech"
tasks: ["chat", "asr", "tts", "agent"]
modalities_in: ["audio", "text"]
modalities_out: ["audio", "text"]
languages: ["zh", "en"]
domains: []
role: ""
architecture: "moe"
training_stage: []
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "7.9B-A1.3B（Thinker MoE）+ Talker 流式音频解码器"
context_length: ""
family: "LLaDA"
base: ""
license: "Apache-2.0"
author: "蚂蚁集团（Inclusion AI / AntAfu / Venus Team）"
updated: "2026-12-30"
published: "2026-12"
paper: "https://arxiv.org/abs/2612.44721"
link: "https://huggingface.co/inclusionAI/LLaDA3.0-Live"
hf_id: "inclusionAI/LLaDA3.0-Live"
downloads: 0
likes: 118
hf_last_modified: "2026-12-29T17:06:35.000Z"
note: "LLaDA3.0-Live：蚂蚁开源中英全双工语音对话模型。流式编码器每 400ms 出 5 个嵌入，7.9B-A1.3B MoE Thinker（自投机解码：块扩散起草+AR 并行校验，2.63 tok/forward）+ Code2Wav Talker（24kHz、80ms 帧、约 10ms 首帧）。AA 对话动态 94.3（开源第一），FDB v3 任务委托 53.0% Pass@1，打断停说 600ms / 续答 990ms，均为同测唯一全项 <1s。支持边对话边委托搜索 / 天气后端与桌面智能体。Apache-2.0。"
tags: []
---

# LLaDA3.0-Live

## Overview

LLaDA3.0-Live 是蚂蚁集团（Inclusion AI / AntAfu / Venus Team）开源的**中英双语全双工（full-duplex）语音对话模型**：听你说话的同时可以被打断、改口、追问，并把搜索、天气、桌面操作等任务**在对话不中断的情况下委托**给外部后端执行。系统由三部分组成：

- **流式音频编码器**：每 400ms 将最新音频编码为 5 个嵌入（16kHz）；
- **Thinker**：7.9B 参数 MoE（每 token 激活 1.3B），负责听、想、说、决定让渡话轮或发起工具调用；
- **Talker**：基于 Code2Wav 的流式神经声码器，80ms 音频帧、24kHz 输出、约 10ms 首帧延迟，支持韵律、语速、音高、音量、情绪、方言与副语言特征控制。

定位对标 GPT-Live / Gemini-Live 系列，但是开放权重（推理代码与 Thinker 为 Apache-2.0）。

## 模型特点

- **全双工**：支持停顿、抢话（barge-in）、「嗯」「等一下」等反馈语、与第三方对答等真实对话动态。
- **对话中委托**：可把搜索 / 天气查询 / 桌面智能体（Agent-Venus PoC）拆到后台线程执行，结果异步回流进对话；用户可随时改需求或取消。
- **低延迟**：FDB v1.5 打断后 600ms 内停说、用户说完 990ms 内续答；FDB v1.0 常规轮 730ms 应答——同测唯一三项全部 <1s 的系统。
- **音色可控**：Talker 可换声并跟随语速 / 音高 / 音量指令；方言控制成功率 58.4%（官方自测，偏难）。

## 训练要点

- **训练数据保留真实口语痕迹**：停顿、重复起句、说话重叠均保留在训练对话中，并专门构造用户与身旁他人交谈等困难场景。
- **强化学习奖励「时机」**：RL 同时奖励应答内容与应答时机（何时开口、何时闭嘴、何时插话）。
- **委托场景训练**：覆盖用户中途改需求、结果延迟返回、工具失败 / 限流等情景，模型学会解释延迟并继续。
- 训练配方细节见技术报告 arXiv 2612.44721（2026-12-28 提交，未逐条核实）。

## 关键技术

- **自投机解码（self-speculative decoding）**：Thinker 在同一套权重与输出头上联合优化自回归与块扩散目标——先用块扩散并行起草多个 token，再用 AR 路径单次并行校验，实测平均 **2.63 token/forward**（纯 AR 基线 1.00），同输出长度约省 62% 串行前向。
- **说话权让渡与音频取消**：Thinker 决定让渡话轮时服务端停止合成、客户端丢弃已排队音频，避免「已经决定不说却仍被听到」。
- **工具调用与音频流解耦**：工具请求不进音频流，结果摘要随后续语音块回流，Thinker 同时持有答案与用户修正。

## 基准（官方自报）

| 基准 | 成绩 | 说明 |
|:--|--:|:--|
| AA Intelligence Index 对话动态 | **94.3/100** | 停顿 92 / 轮次 97 / 打断 91 / 反馈语 97；开源第一，整体第三（次于 GPT-Live 97.3、Gemini 3.8-Live 96.1） |
| Full-Duplex-Bench v3 | **53.0% Pass@1** | 三后端（Qwen3.5-9B / DeepSeek4.1-Flash / Ling3.2-Flash）同分；工具选择 F1 92.6–93.8%，参数正确率 59.0–60.5% |
| FDB v1.0 | 0.73s | 正常轮结束到开始应答 |
| FDB v1.5 | 0.60s / 0.99s | 打断后停说 / 用户说完后续答 |

对比参考：同一份官方对比中 MiniCPM-o 4.5 打断停说 2.54s，GPT-Live 2.12s。

## 局限

- 全部基准为官方自报，第三方复现尚缺；Talker 方言控制成功率仅 58.4%。
- 发布初期（2026-12-29 上线，下载量 0），推理栈成熟度、并发与长会话稳定性待验证。
- 面向语音对话场景，通用文本 / 视觉能力不是目标。

## Links

- 模型：https://huggingface.co/inclusionAI/LLaDA3.0-Live
- 技术报告：https://arxiv.org/abs/2612.44721
- 发布博客：https://www.inclusion-ai.org/LLaDA-Research/blog/llada3-live/
- 硬件要求：https://huggingface.co/inclusionAI/LLaDA3.0-Live/blob/main/docs/requirements.md
- 同源对照（本站）：LLaDA2.2-flash（102.9B 文本扩散 LLM，同团队，模态不同，不互相替代）
