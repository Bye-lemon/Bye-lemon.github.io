---
name: "FLUNG 8B"
category: "language"
tasks: ["chat", "math", "code"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["en"]
domains: []
role: "research"
architecture: "diffusion"
training_stage: ["pretrained", "sft", "distillation", "rlhf"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "7.9B（9.0B 含嵌入）"
context_length: ""
family: "FLUNG"
base: ""
license: "Model-Specific"
author: "Black Forest Labs（BFL）"
updated: "2026-12-04"
published: "2026-12"
paper: "https://arxiv.org/abs/2612.06003"
link: "https://huggingface.co/black-forest-labs/flung-8b"
hf_id: "black-forest-labs/flung-8b"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "BFL（FLUX 团队）首个语言模型：把 FLUX 的 flow 建模搬到文本——一次性起草 128 token 的噪声块并并行精修，默认采样 4.8 tok/前向（64 步 + 早停），32 步可达 6.5 tok/前向且与全 64 步差距 <2 分。变分流匹配（variational flow matching）从头训练约 1T token 开源数据，后训练走 guidance 蒸馏 + flow-map 步数蒸馏 + 离线 DPO + 在线 GRPO。与开源离散扩散模型在数学/代码/指令跟随上同台竞技，单卡可跑。权重与代码 CC BY-NC 4.0（仅非商用研究）；tokenizer 为 Qwen3 tokenizer（Apache-2.0）。"
tags: ["flow-matching", "non-autoregressive", "parallel-decoding", "language-flow", "research-artifact"]
---

# FLUNG 8B

## Overview

FLUNG 8B 是 Black Forest Labs（FLUX 系列图像模型的团队）2026 年 12 月发布的**首个语言模型**：把 FLUX 背后的 flow 模型带到文本——不是逐个 token 自回归，而是**一次性起草 128 token 的噪声块，然后并行地去噪精修全部 token**。定位为非商用研究 artifact，论文《Towards Training Your Language Flow Model from Scratch》（arXiv:2612.06003，作者含 Robin Rombach）。

## 模型特点

- **规模**：7.9B 参数（含嵌入 9.0B），变分流匹配从头训练，纯开源数据约 1T token。
- **并行解码**：默认采样（64 步 + 早停，连续 4 步 argmax 不变即停）每次前向出 4.8 token；32 步配置达 6.5 tok/前向，所有基准上与全 64 步差距在 2 分以内。
- **训练管线**：预训练 ~0.82T（web/code/math）→ mid-training 200B（更高质量 + 指令数据）→ SFT 4.7B → 蒸馏（guidance 蒸馏 + flow-map 步数蒸馏）→ 偏好优化（离线 DPO + 在线 GRPO，奖励来自单元测试、参考答案、约束检查器与 LLM judge）。
- **数据**：Nemotron-CC、FineMath、FinePDFs-Edu、Dolma 3 Dolmino、OpenMathInstruct-2、OpenCodeInstruct、Tülu 3、SmolTalk 等（完整配比与许可见论文数据附录，权重不随附数据）。
- **基准**（零样本，3 seed 均值）：GSM8K 87.9–89.1、MATH ~50、HumanEval 70.7、MBPP 56–57、IFEval ~76、MT-Bench 5.68–5.78——与开源离散扩散模型同台竞技，单 GPU 可跑。

## 关键技术

- **Language flow**：连续潜空间上的流匹配生成，把语言建模从「下一个 token 预测」改为「块级并行去噪」，是 flow 架构在通用语言模型 8B 规模上的一次完整验证。

## 局限性

- CC BY-NC 4.0：仅限非商用研究，不可生产部署；主要英文，其他语言未评测。
- 与同等规模自回归模型相比无明确精度优势，价值在架构路线验证。

## Links

- Hugging Face：https://huggingface.co/black-forest-labs/flung-8b
- 论文：https://arxiv.org/abs/2612.06003
