---
name: "Hy4.1-Flash"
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
params: "220B total（155.5B 主干 + 63.5B Engram），11.3B 激活 + 0.43B ViT"
context_length: "1M"
family: "Hy"
base: ""
license: "Tencent Hy License"
author: "腾讯（Tencent Hy / 混元）"
updated: "2026-12-24"
published: "2026-12"
paper: ""
link: "https://huggingface.co/tencent/Hy4.1-flash"
hf_id: "tencent/Hy4.1-flash"
downloads: ""
likes: ""
hf_last_modified: ""
note: "Hy4-Flash 升级代：220B 总参（含 63.5B Engram）12B 激活，1M 上下文。相对 Hy4 三大架构变化：混合注意力（IndexPool 稀疏 + SWA 1:3 交错）、LatentMoE（512 专家/激活 16，latent 维度 1536）、Engram 二元/三元组词表（8 头 hash 查找）。内置 0.85B DFly2.1 drafter 投机解码。"
tags: ["tencent", "hunyuan", "hy4", "moe", "multimodal", "long-context", "mla"]
---

# Hy4.1-Flash

## Overview

Hy4.1-Flash 是腾讯混元 Hy 家族迄今性价比最高的模型（**220B 总参 / 约 12B 激活**），原生接受文本与图像输入、生成文本，上下文窗口扩至 **1M tokens**。相对 Hy4-Flash 有三处显著架构变化（见下），并内置 DFly2.1 drafter 支持低成本长上下文投机解码。

## 模型特点

- **混合注意力**：IndexPool 稀疏注意力与滑动窗口注意力（SWA）按 1:3 交错（42 层中 12 稀疏 / 30 SWA），稀疏层每头最多选取 2,048 tokens；注意力形式为 MLA（q/kv LoRA rank 1,024/512）。
- **LatentMoE**：路由专家在更低维 latent 空间运算（latent 1,536，专家 intermediate 1,536），每层 512 路由专家 + 1 共享专家，每 token 激活 16 个。
- **Engram（N-gram embedding）**：主干嵌入学习的二元/三元组表示，multi-head hash 查找（每层 8 头 × 10.3M hash 词表 × 96 维，第 1/11/21/31 层），共 63.5B 参数。
- **残留连接**：identity Hyper-Connections（iHC），4 条 residual streams。
- **视觉**：SigLIP2-So400m-Patch16-Res512 编码器 + MLP projector，多模态位置编码为 interleaved MRoPE。
- **投机解码**：内置 5 层 DFly2.1 drafter（0.85B），复用目标模型 KV cache 与 sparse indices，长上下文下解码成本恒定。

## 训练要点

- 语言主干 42 层（1 dense FFN + 41 MoE），hidden 3,072，词表 120,832。
- 发布页未披露数据配比与训练流程；商用受 Tencent Hy License 约束（Apache 2.0 衍生、附加条款，商用限制见许可证正文）。

## 关键技术

- **Engram**：把 bigram/trigram 显式参数化进主干，绕过单 token embedding 的信息瓶颈，是 Hy4.1 相对前代的主要容量来源之一。
- **混合注意力排布**：2 稀疏 → 10 × (3 SWA → 稀疏) 的固定模式，在 1M 上下文下控制注意力开销。
- **LatentMoE**：专家低维化降低路由与专家计算成本。

## 局限性

- 仅中英双语。
- 220B 总参（含 63.5B Engram）部署门槛高，依赖量化与投机解码压成本。
- 生成侧仅文本。

## Links

- Hugging Face：https://huggingface.co/tencent/Hy4.1-flash
- 官网：https://hy.tencent.ai/research/hy4-flash
- GitHub：https://github.com/Tencent-Hunyuan/Hy4.1-flash
