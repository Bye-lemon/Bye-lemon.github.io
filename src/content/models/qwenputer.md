---
name: "Qwen3.5-4B-Qwenputer"
category: "language"
tasks: ["reasoning", "code"]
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
author: "divagr1925（独立研究员）"
updated: "2026-12-04"
published: "2026-11"
paper: ""
link: "https://huggingface.co/divagr1925/Qwen3.5-4B-Qwenputer"
hf_id: "divagr1925/Qwen3.5-4B-Qwenputer"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "独立研究员作品：把 32 位 RISC-V CPU 编译进 Qwen3.5-4B 权重——11 个 transformer 层置于模型之前，权重全部由编译器计算（无学习参数）；Gated DeltaNet 状态作 RAM（逐行可覆写），在前向传播中运行 C/MicroPython，通过 riscv-tests 官方测试套件。Apache-2.0。"
tags: ["independent-research", "riscv", "cpu-in-weights", "delta-net", "qwen", "architecture"]
---

# Qwen3.5-4B-Qwenputer

## Overview

Qwenputer 是独立研究员（divagr1925）的实验模型：**把一台 32 位 RISC-V CPU 直接编译进 Qwen3.5-4B 的权重**。不是插件、不是工具调用、不是沙箱——CPU 由 11 个 transformer 层实现，置于 Qwen 自身层之前，这些层的权重**没有任何一个是学出来的**，全部由编译器计算。

## 模型特点

- **权重即计算机**：11 层「CPU 层」+ Qwen3.5-4B 本体；CPU 的代码、数据、寄存器、程序计数器都存放在模型自身 **Gated DeltaNet 的运行状态**里——DeltaNet 的 delta rule 可以逐行精确覆写状态，每行即一个存储单元。
- **前向传播内执行**：C 与 MicroPython 代码在模型 forward 中运行，通过官方 **riscv-tests** 测试套件。
- 姊妹作：Qwen3.5-4B-Qwenputer-Filesystem（文件系统变体）。

## 训练要点

- CPU 层零训练：权重由编译器从 RISC-V 语义综合而来——这是「编译进权重」路线的核心命题。
- 基准对比：base Qwen3.5-4B vs Qwenputer vs base+Python 工具，逐题对比算术/代码任务正确率（卡片有完整表格）。

## 关键技术

- **DeltaNet 状态即 RAM**：把线性注意力状态的可寻址覆写特性用作通用内存。
- **可微分硬件综合**：电路/ISA 语义 → transformer 权重，无需梯度。

## 局限性

- 实验性质：CPU 执行速度远低于真实硬件，仅证概念。
- 4B 基座的工具使用任务表现受基座能力限制。
- 单人维护，无 SLA。

## Links

- Hugging Face：https://huggingface.co/divagr1925/Qwen3.5-4B-Qwenputer
- 代码：https://github.com/divagr18/qwenputer
