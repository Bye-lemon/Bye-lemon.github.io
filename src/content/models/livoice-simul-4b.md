---
name: "LIVoice-Simul-4B"
category: "speech"
tasks: ["translation", "audio-generation"]
modalities_in: ["audio"]
modalities_out: ["audio"]
languages: ["zh", "en", "ja", "ko"]
domains: []
role: "application"
architecture: "hybrid"
training_stage: ["sft"]
access: "gated"
status: "stable"
size_class: "1-10B"
params: "Thinker 4.21B + Talker 0.47B，合计约 6.3B"
context_length: ""
family: "LIVoice"
base: "Qwen/Qwen3.5-4B, Qwen/Qwen3-0.6B, mistralai/Voxtral-Mini-4B-Realtime-2602, FunAudioLLM/CosyVoice"
license: "Apache-2.0"
author: "Tencent"
updated: "2026-12-16"
published: "2026-12"
paper: "https://github.com/Tencent/LIVoice-Simul/blob/main/docs/LIVoice-Simul_Technical_Report.pdf"
link: "https://huggingface.co/tencent/LIVoice-Simul-4B"
hf_id: "tencent/LIVoice-Simul-4B"
downloads: ""
likes: ""
hf_last_modified: "2026-12-15T08:43:53.000Z"
note: "腾讯端到端流式语音到语音同传：4 语言（中/英/日/韩）5 语对 10 方向；Voxtral 音频编码器 + Qwen3.5-4B Thinker（24 Gated DeltaNet + 8 全注意力层）+ 0.6B Talker + CosyVoice3 声码器；1920ms 分块自主决策 WAIT/WRITE；gated 仓库；欧盟境内限制使用。"
tags: ["simultaneous-translation", "speech-to-speech", "streaming", "voice-cloning", "multilingual"]
---

# LIVoice-Simul-4B

## Overview

LIVoice-Simul-4B 是腾讯发布的端到端流式语音到语音同传模型，覆盖中文、英文、日文、韩文四个语言、5 个语对、10 个翻译方向。模型以 1920ms 为步长逐块消费源语音，自主决策何时等待、何时翻译，同步生成目标语文本与 24kHz 语音，并保留源说话人音色。推理代码与 WebSocket 实时服务见 GitHub 仓库 Tencent/LIVoice-Simul。

## 模型特点

- **端到端流式同传管线**：Voxtral 流式音频编码器 → Thinker（流式决策 + 目标语文本生成）→ Talker（文本转语音 token）→ CosyVoice3 Flow/HiFT 声码器，单一合并权重目录（约 14GB），无需分别下载组件。
- **Thinker 采用 Qwen3.5-4B**：32 层、2560 维，其中 24 层 Gated DeltaNet + 8 层门控全注意力；Talker 为 Qwen3-0.6B 架构（28 层，0.47B 参数）。
- **自主流式决策**：默认 1920ms 输入步长（支持 640/1280/1920/2560ms），通过 write threshold 调节质量-延迟权衡；中英方向建议 argmax 决策，其他语对建议阈值 0.2。
- **音色迁移**：campplus 说话人编码器在线提取源说话人 embedding，翻译语音保留源音色。

## 训练要点

- Thinker、Talker 均针对同传任务微调；技术报告标题提及 0.6B 与 4B 两个规格，当前仅发布 4B 权重。
- 技术报告：LIVoice-Simul Technical Report（PDF，见 GitHub 仓库 docs/ 目录）。

## 关键技术

- **Gated DeltaNet + 全注意力混合架构**：Thinker 以线性注意力层（Gated DeltaNet）为主体保证流式效率，辅以 8 层全注意力保证质量。
- **Dual-Path Gating Bridge**：Thinker 与 Talker 之间的双路径门控桥接。
- **CUDA Graph 固定长度解码**：Talker 自回归生成采用 CUDA Graph 加速。
- **端到端 WAIT/WRITE 联合优化**：翻译质量、首音延迟、语音流利度与音色保持联合优化。

## 评估

FLEURS 十个方向基准上：中英方向首音延迟（4.369s）低于 Qwen3.8-LiveTranslate 与 Seed LiveInterpret 2.0；其余八方向首音延迟最低（4.808s），ASR-BLEU 与 ASR-COMET 高于 GPT-Realtime-Translate、低于 Qwen3.8-LiveTranslate；韩语目标 GAP 最优（1.464）。

## 局限性

- 仅覆盖中/英/日/韩 10 个翻译方向，其他语言不保证效果。
- 质量、延迟、流利度三者存在权衡，实际表现依赖 chunk_ms 与 write_threshold 参数。
- 可生成源说话人音色的翻译语音，禁止在未获同意的情况下用于模仿或克隆他人声音。
- 仓库为 gated，需申请获取；限制在欧盟境内使用。

## Links

- Hugging Face：https://huggingface.co/tencent/LIVoice-Simul-4B
- GitHub：https://github.com/Tencent/LIVoice-Simul
- 技术报告：https://github.com/Tencent/LIVoice-Simul/blob/main/docs/LIVoice-Simul_Technical_Report.pdf
