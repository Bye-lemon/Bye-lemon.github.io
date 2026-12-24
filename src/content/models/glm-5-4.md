---
name: "GLM-5.4"
category: "language"
tasks: ["chat", "reasoning", "code"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["zh", "en"]
domains: ["code"]
role: "chat"
architecture: "hybrid"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: ""
params: ""
context_length: "1M"
family: "GLM"
base: ""
license: "GLM-5.4 License"
author: "智谱AI"
updated: "2026-12-24"
published: "2026-12"
paper: "https://arxiv.org/abs/2602.15763"
link: "https://huggingface.co/zai-org/GLM-5.4"
hf_id: "zai-org/GLM-5.4"
downloads: ""
likes: ""
hf_last_modified: ""
note: "智谱首个 Loop Transformer 旗舰：prelude(26)+loop(28×2 cycles)+coda(24) 共 78 层，hidden 6,144，256 路由专家/激活 8+1 共享，1M 上下文，对标 2T-3T 参数模型智能水平。主打 Generalized Coding。GLM-5.4 License（MIT 风格 + MaaS 收入超 10 亿美元需安全审查）。参数量未披露。"
tags: ["zhipu", "glm", "loop-transformer", "coding", "moe", "long-context"]
---

# GLM-5.4

## Overview

GLM-5.4 是智谱首个基于 **Loop Transformer** 架构的旗舰模型，官方称智能水平对标 2T-3T 参数模型，标志着 **Generalized Coding**（代码成为解决更广泛任务的基础）路线的开端。2026-12-01 发布，技术报告沿用 GLM-5（arXiv:2602.15763）。

## 模型特点

- **Loop 架构**：78 层 = 26 层 prelude + 28 层 loop block × 2 cycles + 24 层 coda，循环部分重复执行以加深计算深度。
- **MoE**：hidden 6,144，256 路由专家 / 每 token 激活 8 + 1 共享专家；MLA 式注意力（qk head 256 = 192 nope + 64 rope），SWA window 128；indexer 结构（32 头 × 128 维）疑似用于长上下文检索。
- **1M 上下文**，MXFP8 量化分发。
- 配置中含 vision tower（hidden 1,024 + MRoPE），模型卡未提及多模态能力，**图像输入支持未证实**。
- 参数量未披露（配置推断为 MoE 大模型，具体数字未证实）。

## 训练要点

- 训练细节以 GLM-5 技术报告（arXiv:2602.15763，"from Vibe Coding to Agentic Engineering"）为准；模型卡本身无数据/训练信息披露。

## 关键技术

- **Loop Transformer**：prelude/loop/coda 三段式循环架构，与 Nemotron Dory2.0 的 Elastic Latent Recurrence 同属 2026 年末"循环加深推理"路线。
- **Generalized Coding**：以代码为中心的通用任务求解定位，配套 Z.ai API 与 SGLang/vLLM/TokenSpeed/Transformers 推理生态。

## 局限性

- 参数量、训练数据、对齐流程均未公开，可审计性有限。
- GLM-5.4 License 含 MaaS 条款：被许可方运营模型即服务且连续 12 个月总收入超 10 亿美元，商用前需通过 Z.AI 安全审查。
- 多模态能力未在模型卡声明。

## Links

- Hugging Face：https://huggingface.co/zai-org/GLM-5.4
- Blog：https://z.ai/blog/glm-5.4
- 技术报告：https://arxiv.org/abs/2602.15763
