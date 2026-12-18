---
name: "Mistral 5 Series"
category: "multimodal"
tasks: ["chat", "reasoning", "code", "agent", "tool-use"]
modalities_in: ["text", "image"]
modalities_out: ["text"]
languages: ["multilingual"]
domains: []
role: "application"
architecture: "moe"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "preview"
size_class: "100B-1T"
params: "422.1B（Flash，激活 24.1B）/ 95.2B（Nano，激活 6.7B）"
context_length: "1M"
family: "Mistral 5（NemoChonk）"
base: ""
license: "Mistral 5 Ecosystem Open-Weight License"
author: "Mistral.ai"
updated: "2026-12-18"
published: "2026-12"
paper: ""
link: "https://huggingface.co/collections/mistralai/mistral-5"
hf_id: ""
hf_collection: "mistralai/mistral-5"
collection_models: ["mistralai/NemoChonk-Flash-422B-A24B-Preview", "mistralai/NemoChonk-Nano-95B-A7B-Preview"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "Mistral 5 预览系列（代号 NemoChonk）：与 NVIDIA 经 Nemotron Coalition 联合预训练，512 路由专家 top-10 + 共享专家 + GDP 线性注意力混合 + MTP，1M 上下文，图/文输入三档推理强度。Flash 422B/24.1B 对标前沿，Nano 95.2B/6.7B 单卡可跑。Mistral 5 Ecosystem Open-Weight License（修改版 MIT，MaaS 或年营收超 $1B 需另签）。"
tags: ["mistral", "moe", "preview", "long-context", "vision", "reasoning-effort", "nemotron-coalition"]
---

# Mistral 5 Series

## Overview

Mistral 5（代号 NemoChonk）是 Mistral 与 NVIDIA 通过 Nemotron Coalition 联合预训练的新一代开放权重模型家族，2026-12-17 以 Preview 形式首发两名成员：Flash（422.1B 总参 / 24.1B 激活）与 Nano（95.2B / 6.7B）。两者均为文本+图像输入、文本输出的 MoE，带 1M token 上下文与低/高/最大三档可调推理强度（reasoning effort），主打 agentic 与编码负载的速度-成本-智能帕累托前沿。官方定位：Nano 是联合预训练的第一个成果，Flash 在同代开放权重前沿模型中以更小总参达到同等智能档。

## 系列成员

| 模型 | 总参数 | 激活 | 最低硬件 | 精度 |
|---|---|---|---|---|
| NemoChonk-Flash-422B-A24B-Preview | 422.1B | 24.1B | 8×H100 / 4×H200 / 2×B200 / 2×B300 | 未注明（卡面标 TBD） |
| NemoChonk-Nano-95B-A7B-Preview | 95.2B | 6.7B | 1×H100 / 1×H200（FP8） | MXFP4 |

共同规格：1M 上下文；n4-v6 分词器（约 262k 词表）；约 50 种语言；文本+图像输入；推理强度 low / high（默认）/ max 按请求切换；检查点自带 3-token MTP 投机解码。

## 模型特点

- **细粒度 MoE + 线性注意力混合**：512 个路由专家（top-10）+ 1 个共享专家，shortcut MoE，GDP 线性注意力混合层；MTP 头从零随主模型一起训练。
- **联合预训练**：Mistral 与 NVIDIA 经 Nemotron Coalition 合作；Flash 数据配比 91.31% Mistral + 8.69% NVIDIA，NVIDIA DSX AI Factory 平台训练。
- **三档推理强度**：low 走延迟敏感场景，max 走多步复杂推理；采样推荐 `temperature=1.0, top_p=1.0, min_p=0.005`。
- **多模态输入**：文本与图像进、文本出；工具调用为原生能力（vLLM fork 内置 Mistral 分词/reasoning/tool-call 解析器）。
- **参考实现**：官方推理路径为 Mistral 维护的 vLLM fork（Mistral5-NemoChonk-Preview），Blackwell 建议源码编译拿 SM100 sparse-MQA FlashMLA kernel，Hopper 可用预编译 wheel。

## 训练要点

- **从零预训练**（非蒸馏/合并），两阶段 70/30 数据课程：Flash 共 30T token（21T + 9T），Nano 共 21T（14.7T + 6.3T），序列长 8,192。
- Flash 92 个子层、Nano 72 个子层；Muon 优化器（GDP 路由器用 AdamW），MXFP8 精度预训练；Nano 用 Megatron。
- 后训练沿用 Mistral 既往对齐与安全流程；恶意网络请求基准（StrongREJECT / JailbreakBench / AgentHarm 网安子集）拒答率 97.7%–100%（初步口径），外部红队进行中。

## 关键技术

- **GDP 线性注意力混合**：与全注意力混合的线性注意力层，支撑 1M 上下文下的长程 agentic 会话。
- **3-token MTP 投机解码**：检查点内置，vLLM `--speculative-config '{"method":"mtp","num_speculative_tokens":3}'` 直接开启。
- **稀疏 MQA kernel**：Blackwell SM100 FlashMLA / Triton sparse-MQA 双路径，按硬件与编译方式取舍。

## 初步基准（Artificial Analysis，厂商口径）

- Flash（Max）：Intelligence Index v5.0.2 总分 40.4（对照 DeepSeek V4.1 Flash 1214 的 40.6）；Coding Agent Index v2.1 43.1；Cyber Index v1 65.0（防御网安三项均值，同榜最高）。
- Nano（Max）：Intelligence Index 35.7，高于 Inkling 2 Small（30.7）与 Qwen3.8-Flash-Next（28.2）；Cyber Index 64.4；编码 agentic 子项为相对短板（Coding Agent Index 31.1）。
- 两型号网安防御项（DeepsecBench、CyberGym-E2E）均显著领先对照组； offensive 网安自评为非最强项。

## 局限性与许可

- Preview 状态：serving 精度、外部红队结果等待确认；1M 上下文的实际长程稳定性未充分验证。
- Flash 部署门槛 8×H100 起步；本地推理依赖 Mistral vLLM fork 参考实现（官方自嘲 "not max brrrr"）。
- 许可为 Mistral 5 Ecosystem Open-Weight License（MIT 修改版）：商用与非商用均可，但运营 MaaS 业务或年营收超 $1B 的组织需与 Mistral 另行签约。

## Links

- Collection：https://huggingface.co/collections/mistralai/mistral-5
- Flash：https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview
- Nano：https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview
- 推理参考实现：https://github.com/mistral/Mistral5-NemoChonk-Preview
