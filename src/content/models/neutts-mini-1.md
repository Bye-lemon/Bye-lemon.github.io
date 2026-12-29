---
name: "NeuTTS Mini 1"
category: "speech"
tasks: ["tts"]
modalities_in: ["text", "audio"]
modalities_out: ["audio"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "unknown"
training_stage: ["pretrained", "distillation"]
access: "gated"
status: "stable"
size_class: "<1B"
params: "53.8M（37.0M backbone + 16.8M decoder；加可选声纹编码器共 92.7M）"
context_length: ""
family: "NeuTTS"
base: ""
license: "NeuTTS Open License 1.1"
author: "Neuphonic"
updated: "2026-12-29"
published: "2026-12"
paper: ""
link: "https://huggingface.co/neuphonic/neutts-mini-1"
hf_id: "neuphonic/neutts-mini-1"
collection_models: []
downloads: 11747
likes: 554
hf_last_modified: "2026-12-22T15:16:37.000Z"
note: "Neuphonic 开源的端上 TTS：9 语言（en/fr/de/es/pt/it/ko/zh/ja）、24kHz 流式输出，81MB Q8_0 GGUF 合成体积（37.0M backbone + 16.8M decoder），附 CoreML Neural Engine 包与可选声纹编码器（38.9M，Apache-2.0）做端上语音克隆。22 个内置音色、词级时间戳。65 台真机实测 iPhone 中位 19ms / Android 48ms 首音延迟，HF Open TTS Leaderboard 九语平均错误率第 1。NeuTTS Open License 1.1：年营收 <100 万美元可商用。"
tags: ["neuphonic", "neutts", "tts", "on-device", "voice-cloning", "multilingual", "gguf", "coreml", "streaming", "edge"]
---

# NeuTTS Mini 1

## Overview

NeuTTS Mini 1 是 Neuphonic 于 2026-12-22 开源的**端上文本转语音模型**，定位「小到能装进手机」而非「云侧最大音质」：9 语言、24kHz 流式输出，合成体积仅 **81.0MB（Q8_0 GGUF）**，另有可选声纹编码器做端上语音克隆。Neuphonic 明确称其为后续端上语音 AI 的主力方向（云端旗舰为 NeuTTS-Max，44 语言，不在本条范围）。

权重在 Hugging Face（gated 仓库，需同意许可并填写机构/角色表单），代码在 GitHub（neuphonic/neutts，v2.0.0 同步发布），Python 包 `pip install neutts`。

## 模型特点

- **体积与参数**：37.0M backbone（51.6MB）+ 16.8M 解码器（29.4MB）= 53.8M / 81.0MB；可选声纹编码器 38.9M（46.9MB，克隆专用，单独 Apache-2.0 许可）。GitHub README 注：发布版解码器实际更小（10.7M，测得更快），性能数字用早期 16M 解码器测得。
- **9 语言一体**：英语、法语、德语、西班牙语、葡萄牙语、意大利语、韩语、中文、日语；日语用仓库内置的 Open JTalk 1.11 词典（约 102MB，BSD）。
- **22 个内置音色**，按语言分配（英 amelia/oscar、德 jonas/lena/felix、日 haruka/kenji、中 wei/mei/hao 等）；音色可跨语言但可靠性下降。
- **端上语音克隆**：5–8 秒干净录音 + 逐字文稿即可克隆，全部本地完成。
- **流式输出**：句子未合成完即可开始播；词级时间戳用于字幕/高亮；数字/日期/价格按各语言习惯朗读。
- **连续隐变量路线**：官方报道其放弃了 codec 式生成，转向连续隐变量建模，并对 NeuTTS-Max 做激进剪枝/蒸馏以保住特征对齐（第三方转述，未逐字核实原文）。

## 运行方式

| 场景 | 运行时 | 平台 |
| --- | --- | --- |
| Python 脚本/服务 | `neutts`（pip，无 PyTorch，装约 130MB） | macOS 13+ Apple silicon、Linux x86-64/ARM64、64 位 Windows |
| iPhone/Mac 应用 | Swift 包 + CoreML Neural Engine 包 | iOS 16+/macOS 13+（Apple silicon） |
| Android 应用 | AAR（C API + Kotlin 封装） | Android 7+ ARM64 |
| 其他语言 | C/C++ 库（`neutts.h`） | 以上全部 |

硬件要求：x86 需 AVX2（2013 年后的 Intel / 2015 年后的 AMD）；ARM Linux 需 Armv8.2 + dotprod + fp16（如树莓派 5、Graviton2）。

## 训练要点

- 发布博客未给出完整训练配方；官方定位是从 NeuTTS-Max 向端上剪枝/蒸馏得到的旗舰（连续隐变量 + 蒸馏保特征对齐，据发布报道）。
- GGUF Q8_0 权重 + CoreML 预编译 bundle（backbone prefill + decoder 多套 SeaNet 变体 seanet1/2/4/8/p1/p2/p4/p8）。
- 组件许可拆分：主体 NeuTTS Open License 1.1，声纹编码器 Apache-2.0，日语词典 BSD 3-Clause。

## 性能（官方实测，2026-12-17/18，65 台真机）

| 指标（中位） | NeuTTS Mini 1 | Phonon 40M | Kokoro-82M |
| --- | --- | --- | --- |
| Android 首音可闻 | **48ms**（43/43 台更快） | 209ms | 2,752ms |
| Android RTF / 峰值内存 | 0.095 / 206MB | 0.193 / 262MB | 1.081 / 673MB |
| iPhone 首音可闻 | **19ms**（20/20 台更快） | 147ms | — |
| iPhone 峰值内存 | 115MB（Neural Engine） | — | — |

对 Kokoro-82M：Android 上首音快 54 倍、RTF 低 11 倍；iPhone 上首音快 77 倍、RTF 低 14 倍。

**榜单**：HF Open TTS Leaderboard（2026-12）九语言平均错误率第 1——固定音色 2.36%、克隆 1.94%；英语固定音色 1.07%。

## 许可

**NeuTTS Open License 1.1**（gated 下载，需接受条款）：

- 年营收 **100 万美元以下可商用**；超过需购买商业许可。
- 声纹编码器：Apache-2.0；日语词典：BSD 3-Clause。
- 仓库为 gated：需 HF 账号 + read token，接受许可并填写机构/角色。

## 局限

- 音质定位是「端上够用」：社区反馈约等于大模型的 80–90% 主观自然度（对比 BreezeTTS2 需约 7GB 显存），适合作为常驻低资源回退。
- 小模型的文本归一化边缘 case：如缩写 "CI" 被读作 "one hundred and one"、时间戳样式字符串读错（社区报告）。
- 跨语言混读、情绪表达非其目标（情绪请用 NeuTTS-2E）。

## Links

- Hugging Face：https://huggingface.co/neuphonic/neutts-mini-1（gated）
- Demo Space：https://huggingface.co/spaces/neuphonic/neutts-mini-1
- GitHub：https://github.com/neuphonic/neutts
- 发布博客：https://www.neuphonic.com/blog/introducing-neutts-mini-1
- PyPI：https://pypi.org/project/neutts/
