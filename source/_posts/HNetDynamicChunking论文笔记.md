---
slug: post-49
title: "《Dynamic Chunking for End-to-End Hierarchical Sequence Modeling》论文笔记"
tags:
  - Tokenization-free
  - Byte-level
  - Mamba
  - Hierarchical Architecture
  - LM
categories: 论文笔记
date: 2026-12-25 00:00:00
---

## Introduction

### Problem：tokenizer 是现代 LM 最后的手工预处理方式

固定词表 tokenization（BPE）带来字符级理解差、无语义不可解释、复杂语言/模态表现退化等老问题。此前端到端无 tokenizer 的尝试都没能打过同算力的 tokenized LM：直接 byte-level 等向架构（MambaByte/LlamaByte）算力浪费；分层架构（Hourglass/MegaByte）用固定步长池化，不是数据依赖的；SpaceByte/BLT 用启发式边界预测器（空格、熵），不是模态无关的真正端到端；可联合训练的边界预测器要优化离散选择，训练不稳定无法扩展。本文 H-Net 用动态分块（Dynamic Chunking）补上最后一块。

![H-Net architecture](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2507.07955/fig1.jpg)

## 方法

**架构**：自回归 U-Net 式分层——小 encoder 处理原始字节 → 下采样 → 主网络在压缩块上运行 → 上采样 → decoder 回到原始分辨率。主网络可以是 Transformer 或 Mamba，encoder/decoder 用 Mamba（SSM 有压缩归纳偏置，消融证明即使输入是 BPE token，Mamba 做 encoder/decoder 也显著优于 Transformer——压缩是其固有属性，不是字节级输入的偶然）。

**Dynamic Chunking（DC）**，两个互补技术：
- **routing module**：用相邻元素的缩放余弦相似度预测边界；
- **smoothing module**：用 router 输出插值表示，衰减不确定边界的影响——这是训练稳定的关键（去掉它压缩率剧烈波动，性能大幅退化）。
配合目标压缩率的辅助损失 + STE（straight-through estimator）实现标准可微优化下的离散边界学习。

**信号传播改进**：投影和归一化层的精心放置、按层维度和有效 batch size 调整每层优化参数。

**推理**：router/dechunking 有递归形式，推理时变成自回归；每个 token 单独决定用多少算力，形式类似 speculative decoding（小网络逐步走，大网络按块走）。

## 主要结果

- byte-level 1-stage H-Net 在 >1B 规模打平强 BPE Transformer 的困惑度和下游；自然压缩到 4.5–5 bytes/chunk，和 BPE 分辨率相当，无监督学到语义边界。
- **2-stage H-Net 在 30B 训练字节后超过 BPE Transformer**，下游平均超 2.2%（Large）/2.6%（XL）；Large 的 2-stage 追平 XL 的 BPE Transformer。
- 中文 XWinograd-zh 59.9 → 66.3；code 显著优于 BPE Transformer；DNA（HG38）上以 3.6× 更少数据达到等向模型的同等困惑度。
- 无特殊数据混合就对文本扰动（noisy HellaSwag）显著更鲁棒。
- 消融：固定宽度池化（H-Net pool）很差；SpaceByte++（Mamba 外网络+信号传播改进）> SpaceByte；H-Net (space) > SpaceByte++；H-Net (1-stage) > H-Net (space)——每个组件都贡献。

## 局限

- 规模只到 1.3B（XL），更大规模未验证；
- BLT 没能作为 baseline 复现（作者认为 delimiter 方法已很有竞争力）；
- 层次只迭代到 2 级。

## 判断

真正端到端的 tokenizer-free LM 第一次在同算力下赢过 BPE pipeline。最重要的概念贡献是把"tokenization 是一种特殊的 chunking"推广成递归分层抽象——字符→词→短语→句子和认知科学里的 chunking 对齐。Mamba 在 encoder/decoder 的普适优势（即便处理 BPE token 输入）是个意外收获，说明压缩归纳偏置是架构属性。代码和 checkpoint 已公开（goombalab/hnet）。
