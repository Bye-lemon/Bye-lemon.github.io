---
name: "Xing4.1-Preview"
category: "language"
tasks: ["text-generation", "agent", "code"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["en", "zh"]
domains: []
role: "chat"
architecture: "moe"
training_stage: ["pretrained", "sft", "rlhf"]
access: "open-weights"
status: "preview"
size_class: "100B-1T"
params: "285B total / 17B activated"
context_length: "1M"
family: "Xing (TeleChat)"
base: ""
license: "Apache-2.0"
author: "中国电信人工智能研究院 (TeleAI)"
updated: "2026-12-01"
published: "2026-11"
paper: "https://arxiv.org/abs/2611.22115"
link: "https://huggingface.co/XingChen-AGI/Xing4.1-Preview"
hf_id: "XingChen-AGI/Xing4.1-Preview"
downloads: 11768
likes: 1066
hf_last_modified: "2026-11-30T10:09:07.000Z"
note: "星辰 Xing 4.1 预览版：8,192 张昇腾 910C + MindSpore 训练的 285B-A17B 稀疏 MoE（MLA+DSA），原生 1M 上下文，主攻 agentic coding 与长程 agent 任务。"
tags: ["xingchen", "teleai", "moe", "mla", "dsa", "ascend-910c", "agentic"]
---

## Overview

Xing4.1-Preview 是中国电信 TeleAI 星辰（Xing，前身 TeleChat）系列最新预览版（技术报告 arXiv:2611.22115）。**285B 总参 / 17B 激活**的稀疏 MoE，MLA + DSA（DeepSeek Sparse Attention）注意力，原生 **1M 上下文**，面向 agentic coding 与长程复杂 agent 任务。**8,192 张昇腾 910C + MindSpore 框架**完成训练，架构与国产芯片协同设计（而非把现成模型移植过来）。权重原生 MindSpore 格式，仓库提供转换后的 PyTorch safetensors，兼容 Transformers / SGLang / vLLM（vLLM 走官方外挂插件 xing4-vllm-plugin）。注意：与 Xing4.0 架构不同（4.0 为 29B-A4B 小 MoE），llama.cpp / KTransformers 仅适用 4.0 系列。

## 模型特点

- **硬件-软件协同设计**：DSA 以矩阵乘为主，贴合 910C 高矩阵（Cube）算力比、绕开 Vector 瓶颈；宽而浅架构（45 层 / hidden 4,096 / Dense FFN 18,432）提升 Cube 利用率；超节点内分片 + 跨超节点复制替代流水线并行消泡；三层通信与反向异步重叠。
- **领域定制词表**：对 agent 轨迹、工具调用、代码库语料做子词统计与 PMI 高频合并，同词表下 agent 场景 token −16%、code −23%。
- **Agent / Coding 评测**：SWE-Bench Pro V2 (Hard51) 74.5、Terminal-Bench 2.1 80.8、SciCode 53.95、SWE-Atlas QA 51.2；AutomationBench 52.3、Claw-Eval 80.58（自评口径为主，对比含 DeepSeek-V4-Flash / GLM-5.3 系列，†‡§ 来源混杂需注意）。
- **多 harness 验证**：Codex / OpenCode / Pi / Claude Code / WorkBuddy 均完成评测；支持 thinking 开关、结构化输出与 function calling（OpenAI 兼容 API，TeleAI 开放平台）。
- **部署门槛**：BF16 权重约需 8×80GB（TP=8），长上下文按需增加；ms-swift ≥4.6.0、SGLang main、LLaMA-Factory main 原生支持。

## 训练要点

- **训练框架**：8,192 张昇腾 910C + MindSpore；owner-based Muon 优化器（2D 矩阵的牛顿-舒尔茨正交化由 owner 设备算一次再按形状批广播，避免全矩阵重建冗余）；细粒度选择性重计算；长序列稀疏注意力优化（Indexer 逐层提前反向、动态序列块配对、文档级 KV 窗口剪枝）；host 侧调度（线程 CPU 亲和 + 系统服务/可迁移中断隔离到专用核池）。
- **后训练**：自研 **TeleGym** 平台做 agentic 后训练，覆盖任务执行、评测、轨迹构建与策略优化；异步执行、有界过采样、partial rollout 保证策略更新间轨迹连续与执行资源利用率。

## 关键技术

- **MLA + DSA**（源自 DeepSeek V3.2）：压缩 KV + 长上下文稀疏注意力，兼顾推理效率与 1M 原生上下文。
- **宽浅架构**：以宽度换深度，适配 910C 矩阵算力强、向量算力弱的特性。
- **超节点混合并行**：超节点内 shard / 跨超节点复制 + 三级通信重叠。
- **TeleGym**：agentic RL 后训练基础设施。

## 局限

Preview 版，能力与服务条款可能调整。评测多为自报口径（对比模型分数来源标注 † 官方报告 / ‡ Artificial Analysis / § 第三方，混用需谨慎）；部署需 8 卡 80GB 级资源；Xing4.0 的 llama.cpp/KTransformers 生态不适用 4.1。
