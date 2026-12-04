---
name: "Hy4-Flash"
category: "multimodal"
tasks: ["chat", "reasoning", "code", "agent"]
modalities_in: ["image", "text"]
modalities_out: ["text"]
languages: ["zh", "en"]
domains: []
role: "chat"
architecture: "moe"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: "100B-1T"
params: "220B total（含 64B Engram），12B 激活"
context_length: ""
family: "Hy"
base: "Hy4"
license: "Tencent Hy License"
author: "腾讯（Tencent Hy / 混元）"
updated: "2026-12-04"
published: "2026-11"
paper: ""
link: "https://huggingface.co/tencent/Hy4-flash"
hf_id: "tencent/Hy4-flash"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "Hy4 系列最高性价比档：220B 总参（含 64B Engram 参数）、12B 激活，原生图文输入；DFly2 投机解码。Tencent Hy License。与满血 Hy4（770B-A49B）并存的轻量档。"
tags: ["tencent", "hy", "moe", "engram", "multimodal", "dfly2"]
---

# Hy4-Flash

## Overview

Hy4-Flash 是腾讯 Hy4 系列的**高性价比档**：220B 总参数（含 64B Engram 参数）、每 token 仅 12B 激活，原生接受文本与图像输入。与满血版 Hy4（770B 总参、49B 激活，另收）共享技术路线，面向成本敏感的推理场景。

## 模型特点

- **Engram 记忆参数**：64B Engram 参数为可寻址知识记忆模块（archival memory），推理时按需检索，不计入每 token 激活。
- **激活量低**：12B 激活/ token，配合 DFly2 投机解码显著降低推理成本。
- 原生多模态（文本 + 图像输入，文本输出）；ModelScope / AtomGit 同步分发。

## 训练要点

- 沿用 Hy 系列后训练管线；官方主打「任务性能 / 成本」比与用户盲评胜率（详见卡片附录基准）。
- 具体数据配比与蒸馏来源未公开。

## 关键技术

- **Engram 参数化**：将事实性知识外置为可检索参数，压缩激活成本。
- **DFly2**：Hy 系列专用投机解码（满血 Hy4 亦用 DFly2）。

## 局限性

- Tencent Hy License（非 OSI）；商用需查阅条款。
- 仅中英文为主。
- 无公开技术报告细节（卡片以基准与部署文档为主）。

## Links

- Hugging Face：https://huggingface.co/tencent/Hy4-flash
