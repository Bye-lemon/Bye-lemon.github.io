---
name: "Haru-122B-A10B-Preview"
category: "speech"
tasks: ["asr", "tts"]
modalities_in: ["audio", "text"]
modalities_out: ["audio", "text"]
languages: ["multilingual"]
domains: []
role: "backbone"
architecture: "moe"
training_stage: ["pretrained", "continual", "sft"]
access: "open-weights"
status: "preview"
size_class: "100B-1T"
params: "122B（10B 激活）"
context_length: ""
family: "Haru / Melte"
base: "Qwen3.5-122B-A10B"
license: "Apache-2.0"
author: "higurashi-ai（独立研究员）"
updated: "2026-12-04"
published: "2026-12"
paper: ""
link: "https://huggingface.co/higurashi-ai/Haru-122B-A10B-Preview"
hf_id: "higurashi-ai/Haru-122B-A10B-Preview"
collection_models: ["higurashi-ai/Haru-122B-A10B-Preview-NVFP4", "higurashi-ai/Haru-122B-A10B-Preview-GGUF"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "Haru-4B 的 122B MoE 旗舰版：从 Qwen3.5-122B-A10B 继续预训练（同款 7.5Hz 帧布局：用户音频/模型音频/模型文本求和进 LM 单位置，MeanFlow 单步采样），SFT 用 300 小时全双工合成对话 + 真实双通道录音。BF16 约 247GB；NVFP4 QAT 版单张 Blackwell 可跑，GGUF（IQ2_S+IQ4_XS）走 llama.cpp。9 语言、语音克隆。发布推文称基于约 4000 万小时真实世界音频训练（README 未载，未证实）。权重 Apache-2.0，音频 codec 为 VibeVoice（MIT）。"
tags: ["full-duplex", "speech-to-speech", "voice-cloning", "multilingual", "moe", "independent-researcher"]
---

# Haru-122B-A10B-Preview

## Overview

Haru-122B-A10B-Preview 是 higurashi-ai 发布的**全双工语音对话模型旗舰版**：像打电话一样同时听和说，每 133ms 一帧，用户音频、模型自身音频与模型文本**求和进语言模型的单一位置**，输出下一文本 token 并经 MeanFlow 头给出下一音频潜变量——与 Haru-4B 完全同构，只是底座从 4B dense 换成 **Qwen3.5-122B-A10B MoE**（122B 总参、10B 激活）。官方称其为目前最大的开放权重全双工语音模型。

## 模型特点

- **底座**：Qwen3.5-122B-A10B——48 层（linear attention，每 4 层插 1 层 full attention），hidden 3072，256 专家 top-8 + 共享专家；继续预训练加入音频投影、MeanFlow 头与音频 codec。
- **后训练**：300 小时全双工**合成对话**（内部全双工 LLM 写剧本 + 内部全双工 TTS 配音）+ 真实双通道对话录音，做稳定性 SFT。
- **部署档位**：BF16 约 247GB（4×80GB TP）；**NVFP4 QAT 版**单张 Blackwell（RTX PRO 6000 / B200 / B300 / DGX Spark）；**GGUF**（NVFP4、IQ2_S+IQ4_XS）走 llama.cpp，专家可放内存。
- 语音克隆：自带无声线，给 3 秒~3 分钟干净参考音频即可定音色。9 语言（en/es/pt/de/fr/zh/ja/ru/ko）。

## 关键技术

- **Router bias**：MoE 选专家用 router logits + 学习的 expert_bias，混合权重为所选专家的**无偏** logits softmax——运行时必须施加，否则选错专家。
- **PAD/EOP**：决定开始/停止说话的文本 logits 以 float32 训练，运行时也需 float32 计算。
- **音频 codec**：VibeVoice 声学分词器（因果，24kHz，每潜变量 3200 采样点），codec 参数为 MIT 许可的 VibeVoice 权重。

## 局限性

- 研究预览：能自然多语对话，但事实可靠性低、不像助手那样遵循指令；可能沉默不答，行为很依赖角色卡与参考音色。
- BF16 版部署门槛高（约 250GB）。

## Links

- Hugging Face：https://huggingface.co/higurashi-ai/Haru-122B-A10B-Preview
- 代码：https://github.com/higurashi-ai/Haru
- Haru-4B 架构/训练博客：https://blog.higurashi.ai/melte/haru4b/
