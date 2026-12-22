---
name: "SheetSage2"
category: "speech"
tasks: ["music"]
modalities_in: ["audio"]
modalities_out: ["text"]
languages: ["en"]
domains: ["music"]
role: "application"
architecture: "transformer"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "adapter+结构化解码器 ~0.11B（0.23 GB）；MERT-v2-FullSong 主干（~2.5 GB）自动合并加载"
context_length: "360s（FullSong 上下文）"
family: "YuE"
base: "m-a-p/MERT-v2-FullSong（adapter 挂载）"
license: "CC-BY-NC-4.0"
author: "m-a-p（Multimodal Art Projection 社区）"
updated: "2026-12-22"
published: "2026-09"
paper: "https://arxiv.org/abs/2610.05336"
link: "https://huggingface.co/m-a-p/SheetSage2"
hf_id: "m-a-p/SheetSage2"
downloads: 22823
likes: 284
hf_last_modified: "2026-12-08T11:27:01.000Z"
note: "音乐音频→可编辑乐谱（lead sheet）转录：旋律/和弦/节拍/调性/结构五类标注一次输出，导出 ABC/MIDI/events.json。MERT-v2-FullSong + adapter，合成监督训练，15 项基准对比 12 项点估计第一（RWC-Pop 人声旋律 F1 82.51 vs SheetSage1 62.71）。YuE2 生态的符号监督供应方。CC BY-NC 4.0。"
tags: ["music-transcription", "lead-sheet", "abc-notation", "midi", "chord-recognition", "beat-tracking", "melody-transcription", "yue2"]
---

## Overview

SheetSage2 是 M-A-P 社区的**音乐转录模型**：把歌曲录音转成**可编辑的 lead sheet 与带时间戳的音乐标注**，一次输出旋律（人声/乐器分离）、和弦、节拍/下拍、调性、结构五类结果。导出格式：`score.abc`（可编辑乐谱）、`transcription.mid`（旋律+和弦伴奏）及分声部 MIDI（`melody_vocal` / `melody_instrumental` / `chords`）、`events.json` 与 `.lab` 标注文件。技术报告：《SheetSage2: Coherent Lead-Sheet Transcription with Synthetic Supervision》（arXiv:2610.05336）。

模型本体是挂在 [MERT-v2-FullSong](https://huggingface.co/m-a-p/MERT-v2-FullSong) 上的 adapter（加载时自动合并），另有符号解码器；BF16 推理，长歌曲用重叠窗口处理。首次作为 [YuE2](https://huggingface.co/m-a-p/YuE2-3B) 的符号监督组件公开（arXiv:2609.33757），`melody_only=True` 模式可直接把转录出的 ABC 喂回 YuE2 做翻唱/重编曲。

## 模型特点

- **一单模型覆盖五项音乐理解任务**：beat / downbeat / key / chord / structure / melody，免为每个任务配专用模型；相对 SheetSage1 与各任务专用模型（Beat This!、S-KEY、ChordFormer、SongFormer）在 15 项基准-指标对中 **12 项点估计第一**。
- **旋律转录提升最大**：RWC-Pop 人声旋律 F1 **82.51**（SheetSage1 62.71，+19.8）；Rock Corpus 人声 F1 **67.08**（SheetSage1 49.19）。
- **和弦识别超专用模型**：osu2017 Maj/min **90.08**（ChordFormer 86.55）；JAAH 全集 113 首 **64.50**，领先 ChordFormer 5.06 个百分点。
- **调性敏感的拼写校正**：和弦/调性标注按局部调性做等音拼写（如 C 小调中 D#/G#/A# 写作 Eb/Ab/Bb），2026-09 两次修正后拼写遵循 local key，时值与音高不变。
- **工程完整性**：`model.transcribe()` 一键输出全部格式；可选钢琴试听渲染与可打印乐谱（PDF/SVG/PNG）；支持导出 logits / token 预测 / 24 层 MERT  embedding 供下游工具复用；2026-12-08 起支持 transformers 5.x（权重不变）。

## 训练要点

- **合成监督**（技术报告核心）：从 MIDI 派生合成监督信号训练转录能力——解决真实乐谱标注稀缺且不一致的问题；配合结构化解码器（structured decoders）保证输出乐谱的连贯性。
- **自回归蒸馏**（AR distillation）：SheetSage2-AR 变体经自回归蒸馏获得，是基准中的主对比对象；另有 Prober 轻量评估头（JAAH 62.94%）。
- 主干 MERT-v2-FullSong 冻结，adapter 方式挂载；解码侧按任务结构化（chord spelling、key 解码、事件时序各自独立头）。

## 关键技术

- **MIDI 合成监督管线**：以符号 MIDI 自动生成带时间对齐的音频-标注训练对，是旋律/和弦一致性提升的主要来源。
- **FullSong 长上下文**：MERT-v2-FullSong 支持 360 秒整曲上下文，配合重叠窗口推理覆盖任意长度歌曲。
- **与生成侧闭环**：转录 ABC → YuE2 重生成，构成「音频→符号→音频」的音乐处理闭环；melody_only 模式专为 cover 工作流设计。

## 局限

- CC BY-NC 4.0，商用需另行授权；第三方组件 notices 见 repo。
- 官方自述 BF16 推理；beat/downbeat 指标用 70ms 匹配容差，与部分既有工作协议不同，横向比较需注意口径。
- 基准点估计领先但官方注明未做统计显著性检验；Chords1217 上 ChordFormer（83.94，五折协议）仍略高于 SheetSage2-AR（83.81）。
- 环境约束：Python 3.10/3.11、FFmpeg 6.1 共享库；transformers 5 之前保存的 standalone snapshot 需重新 `save_pretrained`。
