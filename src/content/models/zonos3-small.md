---
name: "ZONOS3-Small"
category: "speech"
tasks: ["tts", "asr", "translation", "audio-generation", "captioning", "qa"]
modalities_in: ["text", "audio"]
modalities_out: ["audio", "text"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "hybrid"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "10-100B"
params: "61B total / 3.9B active（MoE）"
context_length: ""
family: "Zonos"
base: ""
license: "Apache-2.0"
author: "Zyphra"
updated: "2026-12-23"
published: "2026-12"
paper: ""
link: "https://huggingface.co/Zyphra/ZONOS3-Small"
hf_id: "Zyphra/ZONOS3-Small"
downloads: 213
likes: 29
hf_last_modified: "2026-12-22T23:05:35.000Z"
note: "Zyphra 统一音频语言模型：48 层 Gated DeltaNet + 全局注意力 hybrid，latent MoE（256 专家/8 active），配 ZAC 1 编解码器（15fps、10 codebook、44.1kHz）。单一模型覆盖 TTS / ASR / Omni 音频理解 / 音效生成，100+ 语音语言、195 翻译目标语。ZTTS2-Eval 35 语言 macro WER 4.84% 第一；Open ASR Leaderboard 总榜 #3、开放权重 #1。训练数据开放（ZONOS3-dataset / Omni-Atlas）。Apache-2.0。"
tags: ["zyphra", "zonos3", "tts", "asr", "omni", "moe", "voice-cloning", "speech-translation", "audio-captioning", "apache-2.0"]
---

## Overview

ZONOS3-Small 是 Zyphra 2026 年 12 月 17 日发布的**统一音频语言模型**：61B 总参 / 3.9B 激活的 MoE，单一权重同时做 **TTS、ASR、语音翻译、音频理解（Omni）、音效生成与续写**。backbone 为 48 层 hybrid（36 层 Gated DeltaNet + 12 层全局注意力），latent MoE FFN（256 专家、8 active、640 维潜空间路由），音频侧接 Zyphra Audio Codec 1（15 fps、10 codebook、44.1 kHz）。Apache-2.0，训练数据（ZONOS3-dataset 系列 + Omni-Atlas 标签集）全部开放。端侧需求仍由 ZONOS3-Mini 覆盖，本模型面向服务器级质量。

## 模型特点

- **TTS**：35 语言 ZTTS2-Eval Clean macro-WER **4.84%**（23 个全覆盖系统第一），中英子集 2.52% 第一；零样本克隆（最多 240 秒参考、可带/不带转写）、文字描述音色设计（voice design）、自然语言内联标签（[laughs]、[pause:x] 等 65 种规范非语音事件）、[speaker:N] 多说话人场景生成、系统提示控制录音环境质感。
- **ASR**：HF Open ASR Leaderboard v1.20.0（2026-12-18）总榜 #3、**开放权重 #1**（10 语言平均排名 10.8；8 语 mean ER 4.07% #4）；支持提示控制输出格式（说话人轮次、语码切换标注、YAML/JSON utterance card、描述性 ASR）。
- **Omni**：MMAU 74.9% standalone；作为 Qwen4-35B-A3B 的音频工具达 81.1%（Big Bench Audio 99.1%、MMSU 84.2%）；支持 OpenAI 格式音频 tool use。
- **翻译**：语音→文本 195 目标语言（~71M 对训练）。
- **部署**：自研 zonos3-serve（CuTe DSL, sm_90a）q8 单卡 H100 ~73 GiB、TTFA p95 70ms（1 并发）；vLLM-Omni / SGLang day-0 支持；bf16 需 2×H100。

## 训练要点

- **规模**：269,000 steps × 12M tokens/step，Muon + AdamW，warmup-stable-decay（末 20% decay）。
- **数据配比**：58% 语音+转写 ~5M 小时（TTS/ASR 双向使用）、35% 文本 1.1T tokens、4% 原始音频续写 2.2M 小时、1.4% ASR/翻译预训练 ~330k 小时、0.8% SFT 级 ~19k 小时；1700 万同说话人 clip 对做参考匹配。
- **词表**：SuperBPE 40,960 词表（较 Mini 的 8,192 提升 1.37× 文本 FLOP 效率并降 TTS WER）。
- **音频上下文压缩**：16 层 transformer encoder，voice reference 压 2×、ASR/Omni 压 8×（训练提速 1.29×、prefill 提速 ~5×），无独立 speaker-embedding 通路。

## 关键技术

- **GDN + 全局注意力 hybrid + latent MoE**：线性注意力承担长音频主干，全局层补足精确检索。
- **统一 chat 格式承载所有语音任务**：TTS/ASR/翻译/Omni 在加载时渲染为同一对话模板，单模型多任务。
- **音频压缩编码器替代说话人嵌入**：参考音频直接进上下文，支持 240 秒超长 voice reference 与多 clip 混合。
- **全开放数据链**：语音数据按许可族分仓发布（cc0 / cc-by / cc-by-sa + labels-only），Omni 任务标签 2590 万行。

## 局限

- 服务器定位：q8 也要单张 H100 80GB，端侧/浏览器仍推荐 ZONOS3-Mini。
- 技术报告尚未发布（forthcoming），部分训练细节仅模型卡口径。
- 语音能力按语言覆盖不均：100+ 主语言之外的小语种依赖长尾暴露，稳定性弱。
