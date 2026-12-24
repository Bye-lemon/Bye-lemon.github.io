---
slug: post-39
title: "《Tokenization: A Survey for Modern NLP》论文笔记"
tags:
  - Tokenization
  - NLP
  - Survey
  - Multilingual
  - Efficiency
categories: 论文笔记
date: 2026-12-24 19:00:00
---

## Introduction

### 定位：把 tokenization 从"预处理步骤"提升为核心设计选择

32 位作者、25+ 机构的联合综述（通讯作者 Marco Cognetta）。核心论点：tokenizer 不是中性的预处理步骤，而是同时塑造序列长度、计算成本、多语言公平性、评估口径和攻击面（attack surface）的设计决策。

全文 97+ 页，覆盖子词分词的全部版图：经典 BPE/WordPiece/Unigram、byte-level、latent、visual 等新兴路线，以及评估方法和开放问题。

## Tokenization Pipeline

文本到模型的接口分五阶段：

1. **Normalization**：文本规范化（大小写、Unicode 归一等）。
2. **Pretokenization**：切成粗略的预词元（空格、标点规则）。
3. **Tokenization**：词表切分为子词单元（BPE/WordPiece/Unigram）。
4. **ID mapping**：词元映射到整数 ID。
5. **Embedding**：ID 查 embedding 矩阵。

子词（subword）位于字符/字节与整词之间：词表不必覆盖所有词形，序列又比字符级短。

## 核心权衡

### 词表大小的代价

- 词表太宽：embedding 和输出层吃掉参数量。示例：Gemma 4 E2B 词表 262k，**59.80% 的 4.65B 参数**花在 embedding + 输出层。
- 词表太窄：序列更长，计算量上升（自注意力对序列长度平方级敏感）。

### 多语言公平性：oversegmentation

频率驱动的词表构建天然偏向训练数据中占比高的语言。共享词表下，高资源语言被紧凑编码，低资源语言被切成更多、语义更碎的片段（oversegmentation）。后果：
- 等长文本，低资源语言消耗更多 token → 更高延迟与成本。
- token 计量收费放大了这种不平等。

### 评估困难

- **PPL 不能跨 tokenizer 直接比**：PPL 是 token 级量，依赖"一个字符串被切成多少 token"。
- **bits-per-byte（BPB）** 用字节数归一化，更公平；但字节数本身随书写系统变化（中文 1 字 ≠ 英文 1 字符的信息量），BPB 也不是天然公平的跨语言指标。
- **CTC（characters/token 类压缩指标）只是计算负担的代理**，压缩率高不等于模型质量好、推理快或总成本低。

## 现状诊断

- **BPE 仍主导实践**。byte-level（如字节级 BPE）是主流补丁，但没有哪个 tokenizer 能同时优化压缩率、语言学对齐、下游质量和跨语言公平性。
- **研究关注度失衡**：2025 年，主流会议中提及 tokenization 的论文占比 ≤2%。
- tokenizer 消融实验昂贵且有噪声：需要从头训模型，结果对规模敏感，很难在小规模下下结论。

## 作者主张

不提出"替代 tokenizer"，而是三件事：

1. **改进测量与基准**：让 tokenizer 对比可复现、硬件无关。
2. **在相关规模上验证效果**：小规模结论不可外推。
3. **连接内在性质与下游性能**：压缩率等内在指标 ↔ 实际任务表现的映射需要建立。

## 判断

这篇综述的价值在"把隐藏选择显性化"：很多团队把 tokenizer 当成默认继承的组件，但它决定模型吃进去什么、每种语言付多少算力。对做多语言/端侧部署的人，oversegmentation 和 embedding 参数占比两个数字就够触发一次 tokenizer 审计。
