---
name: "ACE Music V1 Flash"
category: "generation"
tasks: ["music", "audio-generation"]
modalities_in: ["text"]
modalities_out: ["audio"]
languages: ["en", "zh", "ja", "ko", "es", "pt", "fr", "de", "ru", "it", "th", "vi", "id", "sv", "pl", "ms", "uk", "ro", "tl", "hu", "tr", "da", "cs", "hi", "nl", "sr", "af", "bg", "no", "el"]
domains: ["music"]
role: "application"
architecture: "hybrid"
training_stage: ["pretrained"]
access: "open-weights"
status: ""
size_class: "1-10B"
params: "核心约 4B+（2B looped-transformer LM + 2B flow-matching DiT + DSpark drafter / conv decoder）；仓库含多精度权重约 23.3GB"
context_length: ""
family: "ACE Music"
base: "Qwen/Qwen3.5-2B-Base"
license: "ACE Music v1 Flash Community License Agreement"
author: "ACE-Music"
updated: "2026-12-11"
published: "2026-12-11"
paper: ""
link: "https://huggingface.co/ACE-Music/ACE-Music-V1-Flash"
hf_id: "ACE-Music/ACE-Music-V1-Flash"
downloads: 35
likes: 211
hf_last_modified: "2026-12-11T18:23:56.000Z"
note: "ACE Music V1 Flash：Apache Codec 团队把 ACE-Step 路线压到秒级出歌。2B looped-transformer 语言模型负责规划、歌词节奏和 32768-vocab 音乐 token，2B flow-matching DiT 转成 128-channel audio latent，DSpark drafter 加速 DiT，conv decoder 输出 48kHz stereo；单窗口 10 秒、流式逐窗生成。文本+可选歌词/ABC 记谱输入，支持 30 语言歌词和 reference-audio 风格控制。"
tags: ["music-generation", "song-generation", "looped-transformer", "flow-matching", "dspark", "apache-codec", "streaming", "qwen3.5", "ace-step"]
---

## Overview

ACE Music V1 Flash 是 ACE-Music / Apache Codec 团队 2026-12-11 发布的**开放权重歌曲生成模型**：输入文本描述、可选歌词、可选 ABC 记谱，以及可选 reference audio / style tags，生成带人声与伴奏的完整歌曲。模型卡宣称覆盖 30 种歌词语言、最长约 10 分钟、48kHz stereo，并把「出第一口音频」压到秒级。

它不是单一 LM，而是三段式系统：

1. **语言模型**：2B looped transformer（基于 `Qwen/Qwen3.5-2B-Base`），输出 plan、可选 ABC score、音乐 token。
2. **DiT**：2B flow-matching DiT，把音乐 token 转成 128-channel audio latent。
3. **音频解码器**：conv decoder / inverse STFT 输出 48kHz stereo。

## 模型特点

- **Looped-transformer LM**：8 个 prelude layers + 8 个 recurrent layers + 8 个 coda layers；推理时 recurrent block 默认跑 2 遍，得到 32 个 effective layers。同一套权重支持 1/2/3 passes，便于质量-延迟权衡。
- **注意力混合**：每 4 层中约 3 层使用 gated linear attention，每 4 层保留 full attention，兼顾长音乐序列与局部精确建模。
- **音乐 tokenization**：vocab 32,768，25 tokens/second；流式按窗口生成，一个窗口 10 秒。
- **DSpark drafter**：从 DiT 蒸馏的小 draft model，用少步数预测 DiT 轨迹，再由 DiT 验证，降低流式延迟。
- **多语言歌词**：HF 元数据列出 31 个语言代码；模型卡宣称支持 30 种歌词语言。
- **可控生成**：支持风格描述、可选歌词、可选 ABC notation、reference audio / style tags；开源 GitHub 仓库提供 API 与 GUI demo。

## 训练要点

- 模型卡与 docs 明确给出**推理架构和评测**，但没有披露完整训练数据、数据配比、训练算力与 post-training 流程。
- 可确认信息：LM 侧基于 `Qwen/Qwen3.5-2B-Base`；DiT 使用 flow matching；DSpark 是从 DiT 蒸馏的 drafter；模型支持同一 recurrent block 多次 evaluation，属于质量-速度可调的训练/推理设计。

## 关键技术

- **三段式生成**：语言模型写结构，DiT 负责音频 latent，conv decoder 负责最终波形；比端到端 LM 生成音乐更贴近流式播放。
- **Looped transformer**：以较少 unique 权重获得更深 effective depth，支持 1/2/3 recurrent passes。
- **GLA + full attention 混合**：长程依赖交给 gated linear attention，关键位置保留 full attention。
- **Flow-matching DiT + DSpark**：DiT 做高质量 latent 生成，drafter 降低流式首音频延迟；README/docs 宣称首个窗口约 30.72 秒音乐 token 后即可开始播放。
- **窗口化流式生成**：按 10 秒窗口滚动生成，可扩展到最长约 10 分钟歌曲。

## 结果

官方 docs 自测宣称：

- **质量**：ACE Music V1 Flash 在 WildSongBench overall index 约 73.6；SongEval 上 Solo 95.3 / Duet 96.3 / Chorus 92.6。
- **速度**：官方表格宣称首个窗口音频约 10~14 秒，后续窗口约 0.8~2 秒；24GB VRAM 可参考运行。
- 这些都是官方自测口径；发布初期 HF 下载量只有 35，第三方复现有限。

## 局限与许可

- 自定义社区许可：**ACE Music v1 Flash Community License Agreement**，不是 OSI 开源许可；商用需遵守协议条款。
- 仓库附带 `LICENSE-APACHE-2.0.txt`，但模型整体许可仍以自定义 LICENSE 文件为准。
- 权重较大：HF 仓库含 BF16 / FP8 / MXFP8 / INT8 / INT4 多精度文件，usedStorage 约 23.3GB。
- 训练数据与完整训练流程未公开；结果以官方自测为主。

## Links

- 模型：https://huggingface.co/ACE-Music/ACE-Music-V1-Flash
- 代码：https://github.com/ACE-Music/ACE-Music-V1-Flash
- 官网：https://acemusic.ai/acemusic-v1-flash/
- Hugging Face Demo：https://huggingface.co/spaces/ACE-Music/ACE-Music-V1-Flash
