---
name: "Qwenx86-4B-compact"
category: "language"
tasks: ["reasoning", "code", "tool-use"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["en"]
domains: []
role: "application"
architecture: "hybrid"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "4B"
context_length: ""
family: "Qwen3.5（独立研究员衍生）"
base: "Qwen3.5-4B"
license: "Apache-2.0"
author: "Quazim0t0（独立研究员）"
updated: "2026-12-04"
published: "2026-11"
paper: ""
link: "https://huggingface.co/Quazim0t0/Qwenx86-4B-compact"
hf_id: "Quazim0t0/Qwenx86-4B-compact"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "独立研究员作品：64 位 x86 计算机编译进 Qwen3.5-4B 权重（13 层置于模型之前，权重全由编译器计算）；模型以 tool call 调用计算机，固件含计算器/Python/C 编译器/备忘/理化查表；compact 版约 9GB 显存可上 16GB 卡；v2 加文件系统、千条事实存储、5 万 token 逐字记忆、JPEG、可编程头、搜索索引、精确 64 位算术。Apache-2.0。"
tags: ["independent-research", "x86", "cpu-in-weights", "tool-use", "qwen", "architecture"]
---

# Qwenx86-4B-compact

## Overview

Qwenx86 是独立研究员（Quazim0t0）的「权重里的 x86 计算机」：**64 位 x86 电脑编译进 Qwen3.5-4B 权重**——13 个 transformer 层置于 Qwen 自身层之前，全部权重由编译器计算、零学习参数。模型通过自己的 tool call 调用这台计算机，计算机在权重里编译并执行代码（banner 即真实录制的执行过程）。

## 模型特点

- **固件级工具集**：计算器、Python、C 编译器、备忘录、物理/化学查表、Python 文档查表都是检查点内的固件。
- **compact 版**：约 **9GB 显存**，适配 16GB 显卡。
- **v2 内存系统**（同权重新增）：文件系统、1,000 条事实存储、**50,000 token 逐字背诵**、JPEG 图像、可编程注意力头、搜索索引、精确 64 位算术、状态快照——与模型并行运行。
- 配 Qwenx86 Debugger Space：逐步回看寄存器、flags、PC、RAM 与机器输出。

## 训练要点

- 同 Qwenputer 路线：ISA 语义经编译器综合为 transformer 权重，无需训练；模型只学「何时调用」计算机。

## 关键技术

- **x86 权重综合**：比 RISC-V 更复杂的指令集语义编译进层权重。
- **权重内外存分离**：v2 的「记忆」与「计算」在同一检查点内分工。

## 局限性

- 概念验证：执行吞吐远低于真实 CPU。
- 仅英文；单人维护。
- compact 版为全量版的显存裁剪，能力细节差异见卡片。

## Links

- Hugging Face：https://huggingface.co/Quazim0t0/Qwenx86-4B-compact
- Debugger：https://huggingface.co/spaces/Quazim0t0/Qwenx86-Debugger
