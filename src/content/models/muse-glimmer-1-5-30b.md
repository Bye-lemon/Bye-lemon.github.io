---
name: "Muse-Glimmer-1.5-30B"
category: "multimodal"
tasks: ["chat", "reasoning", "code", "agent", "tool-use"]
modalities_in: ["text", "image", "video"]
modalities_out: ["text"]
languages: ["en"]
domains: []
role: "agent"
architecture: "dense"
training_stage: ["pretrained", "sft", "rlhf"]
access: "open-weights"
status: "stable"
size_class: "10-100B"
params: "~29.6B（含 ~1.8B ViT-G/14 视觉编码器）"
context_length: "1M+"
family: "Muse Glimmer"
base: ""
license: "Apache-2.0"
author: "Meta"
updated: "2026-12-19"
published: "2026-12"
paper: ""
link: "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B"
hf_id: "meta-models/Muse-Glimmer-1.5-30B"
hf_collection: "meta-models/muse-glimmer-15"
collection_models: ["meta-models/Muse-Glimmer-1.5-30B", "meta-models/Muse-Glimmer-1.5-30B-INT4", "meta-models/Muse-Glimmer-1.5-30B-NVFP4", "meta-models/Muse-Glimmer-1.5-30B-GGUF", "meta-models/Muse-Glimmer-1.5-30B-assistant", "meta-models/Muse-Glimmer-1.5-30B-INT4-assistant", "meta-models/Muse-Glimmer-1.5-30B-NVFP4-assistant", "meta-models/Muse-Glimmer-1.5-30B-ExecuTorch"]
downloads: 4645
likes: 521
hf_last_modified: "2026-12-18T21:19:44.000Z"
note: "Meta Superintelligence Labs 的开源 agentic 多模态模型：30B dense causal transformer + 1.8B ViT-G/14 感知编码器，面向本地部署的 agent/编码场景。1M+ 上下文，原生图文视频输入；量化感知蒸馏出 NVFP4/INT4 变体（24/32GB 消费级可跑），配 DFlash-2 投机解码 drafter。AA-Briefcase Elo 1547、DeepSWE 74.1，全面超 1.0 与 Qwen4-35B-A3B。Apache-2.0。"
tags: ["meta", "muse-glimmer", "agentic", "coding", "multimodal", "local-inference", "quantization-aware-distillation", "speculative-decoding", "long-context", "apache-2.0"]
---

# Muse-Glimmer-1.5-30B

## Overview

Muse Glimmer 1.5 是 Meta Superintelligence Labs 发布的 30B 级开源多模态模型，Muse Glimmer 1.0 的正式继任者。dense causal transformer（~29.6B）外接 ~1.8B ViT-G/14 感知编码器，原生支持图像与视频输入，定位为**本地部署优先的 agentic / 编码模型**：更短的推理链、更精简的工具调用序列、1M+ 上下文。Apache-2.0 许可，BF16 全精度权重 + NVFP4 / INT4 两套量化变体（面向 24/32GB 消费级硬件），并开源 muse-inference 推理引擎。

## 模型特点

- **架构**：dense causal transformer，52 层，hidden 6,656，GQA 32/2（16:1），attention 模式 [Local, Local, Local, Global] 循环，滑窗 2,048，gated attention，SwiGLU FFN（intermediate 19,968），RoPE（θ=500,000，仅 local 层）。
- **感知编码器**：~1.8B ViT-G/14，50 层，width 1,536，patch 14；每图最多 4,096 visual token；输入 text + image + video，输出 text。词表 202,048（200K BPE + 2,048 special）。
- **Agentic / 编码强化**：reasoning effort 四档（low/medium/high/xhigh，默认 xhigh）；复杂任务用更短推理链与更精简工具调用完成。AA-Briefcase v1.1 Elo **1547**（1.0 为 480，Qwen4-35B-A3B 为 1485）；DeepSWE v1.1 **74.1**；Terminal-Bench 4.1 **34.9**；OSWorld v2.1 **32.1**；MMMU Pro **80**。
- **本地推理优化**：量化感知蒸馏（QAD）产出 NVFP4（Blackwell 原生）与 INT4w/INT8a（Apple M5+ Neural Accelerators / pre-Blackwell NVIDIA / AMD/Intel / CPU）两套方案，各配 ~2.8B DFlash-2 投机解码 drafter；NVFP4 平均精度损失 1.3%，INT4 2.0%。
- **muse-inference 引擎**：基于 PyTorch / ExecuTorch / Helion，kernel fusion 提升本地利用率；本地 HTTP 服务器，三行命令起服务，支持 tool calling 与多会话。

## 训练要点

- 训练数据：多模态公开数据 + 第三方数据 + Meta 产品数据，经外部供应商网络与 Meta 人员策展增强。知识截止 2026-02-28。
- 量化感知蒸馏（QAD）：BF16 → NVFP4 / INT4 的蒸馏训练，使低精度变体行为与全精度强一致。
- 安全对齐：按 Meta MSSF 框架评估，化学/生物/网络/失控风险均降至 Moderate 或更低后批准开放权重发布；内部越狱拒绝率 98.3%。

## 关键技术

- **长短交替注意力**：Local（SWA 2,048）×3 + Global ×1 循环，全局 KV cache 仅 13 层，其余 39 层本地滑窗——长上下文内存可控。
- **量化感知蒸馏 + DFlash-2**：QAD 训练低精度权重，配套 QAT W4A16 drafter 做投机解码；感知编码器用混合精度 PTQ（NVFP4/INT4 + MXFP8/INT8）。
- **安全后训练**：覆盖内容安全、agentic 滥用、隐私信息流、MSSF 四大域；发布前残余风险评估为 Moderate 或更低。

## 评估（厂商口径）

- Artificial Analysis Intelligence Index v5.0.2：**34**（1.0 为 6，Qwen4-35B-A3B 为 25）；平均每任务输出 token 66.2K（低于对比模型）。
- Agentic 编码：DeepSWE 74.1 / FrontierCode-AA 2.0 26.2 / Terminal-Bench 4.1 34.9 / Agent's Last Exam 39.7。
- 多模态：OSWorld 32.1 / Screenspot pro（with Python）83.9 / Chartography（with Python）78.0 / VideoMME v2 66.0 / MMMU Pro 80。
- 多语言：Omnilingual GAIA en 84.0 / non-en 73.0；Multiloko avg EM 74.9。
- 安全：Siren AgentDojo 攻击 pass@5 仅 1.3%（良性 95.9%）。

## 局限

- 不支持音频输入/输出。
- 预训练语言覆盖有限，强支持集之外的语言性能可能下降。
- 量化推理在边缘 case 可能与全精度有细微差异。
- 面向 18 岁以上用户；agentic 场景建议加人工确认护栏。

## Links

- Hugging Face：https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B
- Collection：https://huggingface.co/collections/meta-models/muse-glimmer-15
- 推理引擎：https://github.com/meta-models/muse-inference
- 评估方法学：https://research.meta.ai/static/muse-glimmer-1-5-evaluation-methodology
- 前代（已替换）：https://huggingface.co/meta-models/Muse-Glimmer-30B
