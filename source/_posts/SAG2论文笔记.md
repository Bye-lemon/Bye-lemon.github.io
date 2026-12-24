---
slug: post-38
title: "《SAG2: Embedding-Free Multi-Hop Retrieval with BM25 and Decision Models》论文笔记"
tags:
  - RAG
  - Multi-Hop Retrieval
  - BM25
  - Lexical Retrieval
  - Enterprise Search
categories: 论文笔记
date: 2026-12-24 18:30:00
---

## Introduction

### Problem：多跳检索的默认方案是向量库，但向量库在企业场景是负担

多跳问答（multi-hop QA）的标准管线：embedding 模型把 chunk 向量化 → 向量库检索 → LLM 推理。问题：
- 向量库是额外基础设施，需要持续维护、更新、调参。
- 领域漂移后 embedding 质量不可控。
- 数据更新频繁时，向量重建成本高。

### SAG2：完全无 embedding，唯一持久结构是 SQLite 词法索引

![Retrieval architectures](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2610.22588/fig1.jpg)

核心组件：
1. **BM25 + SQLite**：语料只存一张词法索引表，无向量。
2. **Decision model**：对候选 passage 的 answer-chain fact 打分，判断哪些事实是回答当前问题所必需、且能从该 passage 推出。
3. **多跳扩展**：把已确认的中间答案作为新查询项继续检索，逐步逼近最终答案。

思想接近 SAG（Synthesis-Augmented Generation），但 SAG2 去掉了所有向量依赖，用 decision model 替代 embedding 的相关性排序。

## 实验

- **多跳 QA**：MuSiQue、2WikiMultiHopQA、HotpotQA。
- **企业检索**：EnterpriseRAG-Bench（9 个嵌套层级规模的语料）。

### 结果

| 数据集 | Recall@10 |
|---|---|
| MuSiQue | 86.62% |
| 2WikiMultiHopQA | 97.43% |
| HotpotQA | 99.00% |

- **EnterpriseRAG-Bench**：document Recall@10 = 81.12%，且 BM25 召回随语料增长保持稳定（无需像向量库那样调参）。
- **成本**：MuSiQue 上每千题 $4.33，对比 SAG 的 $14.85，约 1/3。

![Corpus growth](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2610.22588/fig3.jpg)

语料从 1 层增长到 9 层，召回曲线平稳；dense retrieval 基线随规模增长明显下滑。

## 意义

- **基础设施简化**：一个 SQLite 文件就是全部持久状态，部署和备份成本极低。
- **成本与规模解耦**：词法索引的维护成本不随语料规模超线性增长。
- 对"embedding 是否永远是 RAG 必需品"给出了一个反例：在 answer-chain 明确的结构化检索任务上，decision model + BM25 的组合足以替代。

## 局限

- decision model 的打分质量是瓶颈：若中间答案识别错误，后续跳会沿错误路径扩散。
- 对词法匹配不友好的场景（大量同义改写、跨语言跳）未充分评测。
- 无 embedding 意味着失去语义层面的兜底能力——query 与 passage 表达方式差异大时，BM25 的天花板更明显。

## 判断

方向务实：把 RAG 系统里最贵的两部分（向量基础设施 + embedding 推理）砍掉，换成一个可解释的 decision model。81% 的企业文档召回够不够用取决于场景，但"SQLite + BM25 + LLM 打分"这个最小架构值得放进工具箱。
