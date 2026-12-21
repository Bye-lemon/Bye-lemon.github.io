---
name: "INTELLECT-4"
category: "language"
tasks: ["agent", "tool-use", "code", "reasoning", "text-generation"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["en"]
domains: ["code"]
role: "agent"
architecture: "moe"
training_stage: ["sft", "rlhf"]
access: "open-weights"
status: "stable"
size_class: "100B-1T"
params: "284B total / 13B active（MoE，43 层）"
context_length: "1M（训练打包至 256k/序列）"
family: "INTELLECT"
base: "DeepSeek-V4-Flash-Base"
license: "MIT"
author: "PrimeIntellect"
updated: "2026-12-19"
published: "2026-12"
paper: "https://www.primeintellect.ai/papers/intellect-4.pdf"
link: "https://huggingface.co/PrimeIntellect/INTELLECT-4"
hf_id: "PrimeIntellect/INTELLECT-4"
collection_models: []
downloads: 593
likes: 112
hf_last_modified: "2026-12-19T19:03:11.000Z"
note: "PrimeIntellect 首个原生 RLM（递归语言模型）：DeepSeek-V4-Flash-Base 后训练，284B/13B active MoE，1M 上下文，仅文本。在持久 IPython kernel 里写 Python 行动、压缩自身上下文越过窗口限制、向子代理委派子任务；配套 Prime Agent harness。14 项基准对同基座 DS-V4-Flash-0731 赢 13 项，知识工作均值 62.0%，成本 Pareto 前沿第一。MIT。"
tags: ["agentic", "rlm", "recursive-language-model", "moe", "deepseek-v4", "prime-rl", "verifiers", "mxfp8", "long-horizon", "code"]
---

# INTELLECT-4

## Overview

INTELLECT-4 是 PrimeIntellect 于 2026 年 12 月发布的首个原生按递归语言模型（RLM）训练的开放权重模型，面向长程智能体任务。它以 DeepSeek-V4-Flash-Base 为基座（284B 总参数 / 13B active 的 MoE，43 层，1M token 上下文，纯文本），完整自研后训练管线：数据生成、SFT、异步 RL 与评测全部跑在自家 Model Factory 平台上，配套开源 prime-rl、verifiers、Prime Agent。

模型在持久 IPython kernel 中通过写 Python 行动，仅有 `ipython` 与 `wait` 两个原生工具，其余能力（工具调用、MCP 加载、技能包）全部以 kernel 内 Python 函数实现。上下文接近窗口上限时写出 handoff 摘要并在新上下文中继续——kernel、子代理与后台任务均跨压缩存活，单次 rollout 预算 1000 万 token，理论上 horizon 无界。

## 模型特点

- **RLM 原生训练**：与 Prime Agent harness 共同设计训练。代理即进程，中央 supervisor（"OS kernel"）管理各代理 Engine（模型循环、重试、压缩、append-only 日志）与子代理、收件箱、后台任务、凭据、模型调用调度。
- **子代理委派**：一次 Python 调用生成，深度受限；one-shot（答完进父代理收件箱即退出）或 persistent（idle、按指令唤醒）两种模式；父子消息严格单向，兄弟代理不可通信；全部代理共享 4 槽模型调用池，根代理优先。
- **上下文压缩**：临近窗口写 handoff 摘要后在新上下文续跑，完整日志落盘；边界处的部分回复保留并记录 stop 位置。训练时摘要只允许一次尝试，失败记 −1 格式违规。
- **三档推理力度**：`low` / `high` / `max` 由同一渲染器以 depth 参数控制；RL 单次训练同时训出三档——DeepSWE 上 max 从 38.0% 提升至 56.6%，low 结束时反超初始 max 且省 33% token。
- **无 Jinja 模板**：XML 风格渲染器把结构/通道/字段标签映射为单个特殊 token（保留词表位、从零训练），直接输出 token ID 与 loss mask，推理用 renderers 库。
- **基座选择**：按 UncheatableEval held-out bits/byte 在相近 active 参数的基座中最低者选定 DeepSeek-V4-Flash-Base。

## 训练要点

- **SFT**：5.26M 序列、202 个 taskset、375 个 {taskset, harness, effort} 子集；74B 渲染 token（35.5B 可训练 / 38.5B 仅上下文），packing 至 512k；三档力度占可训练 token 比例 low 8.4% / high 39.5% / max 52.1%。数据全部来自 Data Factory 多智能体管线（命题、求解、评审 + 参考模型校准），覆盖软件工程、终端操作、企业知识工作与科学。
- **RL**：1,130 步、9.5 天、456 块 B200（264 推理 + 192 训练）；约 21,400 个校准任务；500 万+ rollout、峰值 2 万+ 并发、单批 2,048–4,096 条 rollout，共 0.6T token。全异步：丢弃滞后超过 64 个策略版本的 rollout，1000+ 步 trainer–sampler KL 差 < 0.007；组相对优势 + 精确分数中心化；采样侧支持 R3 路由回放与 top-k/p 重归一化。
- **奖励设计**：确定性离线测试集（SWE、终端）、SymPy 精确匹配（科学）、rubric/多评审 LLM 判分（企业、开放任务）；智能体评委专查测试篡改与硬编码；基础设施故障（崩溃、超时）的 rollout 不计分而非记零分；压缩失败等格式违规记 −1。
- **优化器**：Muon，LR 2×10⁻⁶；MXFP8 QAT 配随机舍入（否则 FP8 网格权重会丢失小更新），RL 阶段关闭随机舍入以降低方差。
- **训练吞吐**：FSDP2/HSDP，8 路 EP + 8 路 CP 限 NVLink 域内；micro-batch 按 FLOPs 而非 token 均衡（稀疏注意力对长度非线性）；全局中位 944k tok/s。峰值约 152 GiB/GPU，全层激活检查点。

## 关键技术

- **Mega MoE 训练内核**：融合 dispatch / expert GEMM / combine 的 persistent kernel，配 Least-Loaded Expert Parallelism（LLEP），极端不均衡下快至 5.3×、真实 DeepSeek-V4-Flash 偏斜下 1.22×；MXFP8 前向+反向。
- **稀疏注意力工程**：DeepSeek-V4 CSA/HCA 压缩器 + 自研 cuDNN 融合 kernel 与融合 RoPE；上下文并行只交换每 token 小 halo 而非全序列 all-gather。
- **推理栈（较 vLLM 默认 +3.37× tok/s/GPU）**：prefill/decode 分离（13+20 节点），NIXL 双向 KV 传输（跨轮次约 99% prompt token 复用），session-sticky 路由，DSpark 投机解码（接受率约 2.38，+19%），R3 路由存 KV-slot 表，GPU 侧截断 top-p 0.99 / top-k 512 采样；host 侧 prompt-hash 卸载把步时 42.2→20.1 ms。
- **异步权重广播**：单 NCCL 组逐层流式传输 + 在线 MXFP8 重量化，引擎不丢会话暂停，约 43 秒完成。
- **verifiers 评测架构**：拦截服务器在沙箱外渲染调用（代理无法篡改自身轨迹）；append-only 渲染使每个分支恰为一个训练样本（免前缀重算）；rollout 检查点（中位 30 秒快照）支持 48 小时 episode 中途恢复。
- **Prime Sandboxes**：Cloud Hypervisor microVM，7000+ 启动/分钟，峰值 6 万+ 并发，95% 启动来自快照。

## 评测

14 项基准对比同基座的 DS-V4-Flash-0731、GLM-5.3 Flash、Inkling 2 Small/Mini、Beam 1.0，全部在各家生产 harness 最高推理档下运行：13/14 项胜出。亮点：SWE-sweep 2.35（次名 0.47）、ProgramBench 16.5、AutomationBench 74.5、APEX-Agents 64.3、HLE-Diamond 68.3、Terminal-Bench 2.1 81.0；均值 54.3%，知识工作 62.0%，在得分-推理成本 Pareto 前沿上居首。反作弊措施：网络防火墙（deny-all/白名单）、离线任务、隐藏测试放独立验证容器、智能体评委查泄露。
