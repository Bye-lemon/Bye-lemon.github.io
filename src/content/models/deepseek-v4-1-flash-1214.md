---
name: "DeepSeek-V4.1-Flash-1214"
category: "multimodal"
tasks: ["chat", "reasoning", "code", "math", "agent", "tool-use"]
modalities_in: ["text", "image"]
modalities_out: ["text"]
languages: []
domains: []
role: "chat"
architecture: "moe"
training_stage: []
access: "open-weights"
status: "stable"
size_class: "100B-1T"
params: "763.2B（552B backbone + 196B Engram）"
context_length: "1M"
family: "DeepSeek-V4"
base: ""
license: "MIT"
author: "深度求索"
updated: "2026-12-15"
published: "2026-12-14"
paper: "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash/blob/main/DeepSeek_V41_Tech_Report.pdf"
link: "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214"
hf_id: "deepseek-ai/DeepSeek-V4.1-Flash-1214"
downloads: 0
likes: 1984
hf_last_modified: "2026-12-14T15:00:11.000Z"
note: "DeepSeek-V4.1-Flash 的 12 月升级版，在 1017 基础上系统强化智能体能力：并行工具调用大幅减少调用往返，端到端任务耗时显著缩短。编码 Agent 基准跃升：Terminal-Bench 4.1 61.1（1017 为 39.2）、Terminal-Bench Science 46.5、SWE-sweep 13.1、OSWorld V2.1 83.3。总体输出长度与 1017 相当。技术报告《Pushing the Limits of KV Cache Compression》。MIT。"
tags: ["deepseek", "moe", "agent", "kv-cache-compression", "long-context", "fp8"]
---

## Overview

DeepSeek-V4.1-Flash-1214 是 DeepSeek-V4.1-Flash 系列的 12 月升级检查点（承接 V4.1-Flash 与 V4.1-Flash-1017），重点解决早期版本的智能体短板：用并行工具调用替代串行调用，在总输出长度可比的前提下大幅压缩工具调用往返与等待时间，端到端任务完成时间显著缩短。官方基准：Terminal-Bench 4.1 61.1、Terminal-Bench Science 0.1 46.5、SWE-sweep 13.1、OSWorld V2.1 83.3（离线子集）、THU-ResearchMath 65.7。编码 Agent 评测使用 Claude Code harness；官方定位为整体与数倍体量的开源模型持平，仍逊于头部闭源模型。

架构与训练沿用 V4.1-Flash 技术报告（《Pushing the Limits of KV Cache Compression》）：总参数 763.2B（552B backbone + 196B Engram 条件记忆模块），Prefill 每 token 激活 8B、Decode 每 token 激活 16B，原生 1M 上下文，FP8 权重（专家 FP4）。

## 模型特点

- **智能体取向的升级版**：相比 1017，核心变化在 Agent 行为——并行工具调用、更少轮次、更短墙钟时间；DeepSWE v1.1 与 Terminal-Bench 4.1 上性能-时间 Pareto 前沿大幅外移。
- **CED 架构（Causal Encoder-Decoder）**：40 层 = 20 层因果编码器 + 20 层解码器；解码器全局 KV 由编码器末层隐藏状态经逐层投影生成，Prefill 复杂度从 O(NL) 降至约 O(NL/2)，Prefill 计算近乎减半。
- **CSA2 稀疏注意力**：纯 CSA2（V4 为 CSA+HCA 混合），三静态模式（Full / Reindex / Reuse）解耦主 KV 与索引复用；层级稀疏索引器用「Top-512 索引 + 2048 块×8 位置候选池」使深层索引打分成本与上下文长度无关（常数化）。
- **极限 KV cache 压缩**：全局 KV 仅 890 字节/token（V4-Flash 的 1/4、V1 的 1/437）；上下文从 4K 扩到 1M（256 倍）Decode FLOPs 仅增 1/4；FP4 主 KV（MXFP4）+ SWA Bounded Replay 使持久 KV 再降至 1/8。
- **Engram 条件记忆**：196B 参数分置于第 1、14 层，N-gram 阶数 {2,3,4}、8 哈希头，FP8 存储、host 内存 RDMA 预取。
- **视觉输入**：DeepSeek-ViT（2D-RoPE，从零训练）→ 3×3 pixel-unshuffle（视觉 token 减 9 倍）→ MLP 投影，最高约 1344×1344；多模态从预训练起联合训练，图像/文本 token 用独立的专家纠正偏置做负载均衡。
- **推理规格**：推荐 temperature 1.0 / top_p 1.0，1M 上下文，max_tokens ≥256K；DSpark 投机解码（3 块草稿器单次前向出 5 个草稿位置）。

## 训练要点

- **预训练**：45T token 多模态语料；稀疏注意力从零训练（64K 序列，无稠密 warmup）；不用 MTP；视觉编码器在 LR 衰减阶段前冻结、衰减阶段解冻小学习率联合优化。
- **后训练**：SFT → RL → 蒸馏（OPD 在线策略蒸馏），算法沿用 DeepSeek-V4 范式，变化在数据管线——大规模 Agent 任务合成、在合成任务中 RL（逐步扩大任务/rollout 规模）、DSec 超大规模并行 rollout、RL 中指数级 token 惩罚控制推理长度、异步后训练基础设施缓解长度偏置。
- **优化器**：head-wise Muon（Q/K 按头拆分预处理）；Engram/词嵌入/预测头用动量 + Sinkhorn 平衡（γ=0.18），省 Adam 状态内存。
- **结果**：V4.1-Flash-Base 以 1/3 总参数、1/4 激活参数达到与 V4-Pro-Base 相当的知识/推理/代码能力，留出评测提升 5%–10%。

## 关键技术

- **跨层 KV 复用与 CSA2**：主 KV + 索引器 K 跨层共享、Top-K 索引可复用；压缩器去除重叠与绝对位置嵌入。
- **FP4 主 KV cache**：OCP MXFP4（E2M1 + 每 16 通道 E4M3 缩放），RoPE 后量化 + 量化感知训练；SWA KV 保留 FP8。
- **SWA Bounded Replay**：只重放最近 n_win token 近似重建 SWA 状态，性能损失可忽略，持久 KV 砍掉约占 V4 持久缓存近半的 SWA 存储。
- **Single-Pass μHC**：混合系数前移一个 block，配合 Mega-μHC 融合 kernel，激活内存流量 (4n+4)d → (2n+2)d 减半。
- **DSpark 投机解码**：马尔可夫头 + 置信度头调度验证长度。
- **推理工程**：Reuse 层 prefill 15 kernel / decode 11 kernel；EPD（Encoder-Prefill-Decoder）解耦部署；全局 KV 持久缓存 ≥72 小时，SWA KV 放主机 DRAM 分布式内存池（TTL 分钟级）；影子索引器解决跨 pipeline stage 注意力共享。
