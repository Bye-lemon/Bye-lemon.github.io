---
name: "Clef-2"
category: "decision"
tasks: ["classification"]
modalities_in: ["text", "image", "video"]
modalities_out: ["score"]
languages: []
domains: []
role: "application"
architecture: "moe"
training_stage: []
access: "open-weights"
status: ""
size_class: "10-100B"
params: "35B 总参 / 3B 激活 backbone；checkpoint 约 56.8B"
context_length: "16,384（默认编码上限，可配置）"
family: "Clef"
base: "Qwen/Qwen4-35B-A3B"
license: "Apache-2.0"
author: "Cloudflare"
updated: "2026-12-11"
published: "2026-12-08"
paper: ""
link: "https://huggingface.co/Cloudflare/clef-2"
hf_id: "Cloudflare/clef-2"
downloads: 2
likes: 41
hf_last_modified: "2026-12-11T06:42:07.000Z"
note: "Cloudflare 第二代 Clef 多模态决策模型：Qwen4-35B-A3B backbone + joint schema head，一次前向输出每个候选选项的 logit，按问题 softmax 得到概率；不生成自由文本。兼容 Jev/SystemOne。"
tags: ["decision-model", "typed-decision", "structured-output", "classification", "qwen4", "moe", "multimodal"]
---

## Overview

Clef-2 是 Cloudflare 2026-12-08 发布的第二代 **Clef 多模态决策模型**，Apache-2.0。输入 `state`（文本 / JSON / 图像 / 视频帧数组）与一组 typed questions，**一次前向传播直接输出所有允许选项的 logit**，按问题 softmax 后得到概率；没有自由文本生成，也没有输出解析。接口与 Clef 相同，支持 Jev / SystemOne。

## 模型特点

- **Backbone**：`Qwen/Qwen4-35B-A3B`，BF16，包含 vision encoder。
- **Joint schema head**：读取 backbone 最终 hidden states，对所有问题的候选选项做联合打分；输出层是**每个 allowed option 一个 logit**。
- **问题类型**：`choice` 返回选中项、confidence 与候选概率；`score` 返回期望分值、confidence、legend 与各级概率；`noul` 返回命题为真的概率。
- **多模态输入**：支持文本 / JSON、PIL 图像、视频帧数组；文本与视觉记录可共享 batch。模型卡明确说明当前 replay 分数**不是多模态质量测量**。
- **输入控制**：`encode_record` 默认 `max_length=16,384` tokens，并可用 `max_state_tokens` 限制状态长度。

## 结果

Clef-2 在 Cloudflare 内测的 public Decision Index 与 workflow evals 上相对 Clef 全面升级，但不是所有项目都领先：

- **提升明显**：BFCL 99.4（Clef 98.5）、API-Bank 94.9（91.9）、BANKING77 96.0（94.1）、CLINC150+OOS 99.0（97.4）、MMLU 97.6（90.2）、MMLU-Pro 91.0（66.0）、BBH 95.7（73.6）、PhishNChips 99.8（79.4）、HoVer 91.5（65.6）、When2Call MCQ 96.7（72.5）。
- **Workflow evals**：invoice processing exact actions 72.2（Clef 64.7）、security incidents exact actions 71.7（62.9）、agent trace observability primary action 75.2（68.5）。
- **相对短板**：ToolRet 65.3 低于 Clef 69.1 与 Baseten Bison 1 72.9；SGD/SGD-X 44.7 明显低于 Bison 73.4；RAGTruth 77.3 低于 Clef 79.5。

## 训练要点

- Clef-2 模型卡**未披露训练数据、训练流程、算力与 post-training 细节**。
- 可确认的只有工程与结构信息：Qwen4-35B-A3B backbone（BF16，含 vision encoder）+ 独立 joint schema head；模型卡没有沿用 Clef / Clef-omni 的 LoRA 配方描述，不能混同。

## 关键技术

- **Typed decision 输出**：把分类、排序、是非判断统一成 schema 约束的候选 logit；按问题 softmax 得到概率，避免自由文本解析。
- **Joint schema head**：跨问题共享 backbone hidden states，同时对所有问题与候选打分；比逐问题生成更适合低延迟结构化决策。
- **Jev / SystemOne 兼容**：同一 `state + questions` 协议可直接从 Clef 迁移到 Clef-2。

## 局限

- 仍是早期发布：抓取时 HF 下载量仅 2，第三方复现不足。
- 支持图像与视频帧，但**不支持 Clef-omni 的音频输入**；需要音频 / 原生视频决策应看 Clef-omni。
- 多模态结果标注较弱：模型卡明确 replay scores 不用于衡量视觉质量。

## Links

- 模型：https://huggingface.co/Cloudflare/clef-2
- Backbone：https://huggingface.co/Qwen/Qwen4-35B-A3B
- Decision Index：https://huggingface.co/spaces/multimodalart/jev-decision-index
