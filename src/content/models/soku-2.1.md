---
name: "Soku 2.1"
category: "decision"
tasks: ["classification"]
modalities_in: ["text", "image"]
modalities_out: ["text"]
languages: ["ja", "en"]
domains: []
role: "application"
architecture: "moe"
training_stage: ["sft"]
access: "open-weights"
status: "stable"
size_class: "10-100B"
params: "25.8B（激活 3.8B，LoRA 合并 11.5M×11）"
context_length: "262144"
family: "Soku（原 Shisa DE）"
base: "Gemma-4-26B-A4B-it"
license: "Apache-2.0"
author: "Shisa.ai"
updated: "2026-12-18"
published: "2026-10"
paper: ""
link: "https://huggingface.co/shisa-ai/soku-2.1"
hf_id: "shisa-ai/soku-2.1"
downloads: 189
likes: 2
hf_last_modified: "2026-12-17T22:38:35.000Z"
note: "通用决策模型：输入状态+命名问题列表，在答案边界受限词表上读 logprobs 输出选项分布（≤256 项或 Yes/No），不生成答案文本。11 个 rank-16 LoRA run 权重平均合并（等效 rank-176）。Decision Index 0.3 公开榜 60.89（DE-2 58.89，Jev 1.13.0 57.96）。视觉编码器继承基座未训练。Apache-2.0，vLLM 主线直接可跑。"
tags: ["decision-model", "classification", "lora-souping", "calibration", "en", "ja"]
---

# Soku 2.1

## Overview

Soku 2.1（原名 Shisa DE-2.1）是 Shisa AI 的通用决策模型：接收一个状态与一组命名问题，每个问题返回到选项分布上的类型化答案（Yes/No 或最多 256 个选项之一，各带概率），不产生任何答案文本——答案从答案边界的 next-token 分布读出，限制在选项代码 token 上并归一化。它是 Shisa DE-2 的直接替代品：prompt 布局、读出契约与推理策略不变，仅权重不同。基座为 Gemma 4 26B-A4B-it（30 层、128 专家激活 8+1 共享），视觉编码器直接继承基座、未参与训练。

## 与 DE-2 的差异

| | Soku 2.1 | DE-2 |
|---|---|---|
| 权重 | 11 个 run 的 LoRA 更新取均值合并 | 单次训练（seed 13） |
| 训练选项顺序 | 每 epoch 重渲染（源序/逆序/乱序） | 只乱序一次 |
| 训练数据 | 每 epoch 15,373 题 / 31 个族，逐 epoch 重抽 | 14,637 题 / 28 族，固定 |
| 新增训练族 | 工具可用性（无匹配工具时）、none-of-the-above 选项、证据提及 | — |
| Decision Index 0.3 公开榜 | **60.89** | 58.89 |
| When2Call 无法回答轨道 | **90.0%** | 59.5% |

实验起点是验证 RSI-Jev 的训练技术，其中只有 model-souping 有明确正收益；其余提升来自数据抽取、排序与定向数据改良。

## 模型特点

- **读出契约**：system 指令 + JSON payload（evidence / criterion / options），`max_tokens=1` 读答案位置 logprobs，限制在选项代码（A–Z、AA… 至 256，每代码单 token）内归一化；`noul` 问题用 Yes/No 对。无任务头，图结构不变。
- **无改动推理**：主线 vLLM / SGLang / llama.cpp 直接可跑，`vllm serve shisa-ai/soku-2.1` 即可；配套 Soku SDK 实现契约、自适应策略与校准。
- **自适应推理策略**（SDK 自动应用）：先把 user turn 写两遍重读；top 概率 < 0.7 且选项 ≤ 26 时开启 thinking（最多 1,024 token）再读。全策略比单次读高 4.4 分（56.47 → 60.89），代价是均延迟从 103 ms 升到 1,197 ms（单 RTX PRO 6000）。
- **逐读数校准**：原始概率过自信；单次读 / 重读 / 思考后各配不同温度（noul 1.98/2.11/5.23，choice 1.53/1.64/5.23），ECE 降至 0.019–0.086。思考后的概率仍最不可靠（94% 原始置信仅 62% 正确）。

## 训练要点

- 11 个独立 LoRA run（rank 16、alpha 32、dropout 0.05，作用于语言模型注意力 q/k/v/o 投影），各自不同种子；更新取平均后合并入权重，等效 rank-176 更新。每 run 训练参数 11.5M。
- 目标即推理读出：答案边界选项分布上的 softmax 交叉熵。3 epoch，peak lr 1.5e-4，10% 预热 + cosine 衰减。
- 每 epoch 15,373 题（英 7,215 / 日 8,158，seed 1 首轮），覆盖 31 个训练族：蒸馏/程序决策数据、日语判断族（内部信息泄露、语感、政策、语域、间接拒绝）、欺诈与安全（反诈、prompt 注入、隐藏文本）、agent 工作流（压缩、护栏、分诊）、工具使用、宽选项与序数任务、精确性与逻辑、49 个短任务分类基准套件。

## 关键技术

- **Model souping 验证**：同配置多种子 LoRA 更新平均可稳定提升决策指标，是本文的主要方法论结论。
- **选项顺序增广**：每 epoch 重渲染源/逆/乱序，显著降低选项位置偏置。
- **双轮读 + 条件 thinking**：廉价重读先过滤高置信样本，仅低置信请求进入思考分支，是推理成本与准确率的交易框架。

## 评估

- Decision Index 0.3 公开榜 60.89（140,178 次 scored 请求），高于 DE-2 58.89、Jev 1.13.0 57.96、OpenAI Decisions 47.32；Plan-RewardBench 文本 75.5%。
- 分项：知识推理 52.4、检索分类 65.1、工具自动化 76.8 均领先 DE-2；语言理解 62.5 略低于 DE-2 62.9。
- JevBench 困难层 91/111（DE-2 86、Jev 81、OpenAI Decisions 94）。
- 视觉为基座能力 + Soku 读出：VL-RewardBench 81.2%，AgentRewardBench AUROC 0.911。
- 66 个内部 harness 套件全策略均值 90.0（DE-2 89.7）。

## 局限

- 并非全项提升：When2Call 单次读 88.3%（DE-2 91.0%）、隐藏文本 v2 重读 87.1%（DE-2 91.4%）回退。
- 思考后概率校准最弱；图像问题未拟合校准。ACOS 类 rare-positive 检测误报严重（precision 约 10%）。
- 多图比较对顺序敏感（40% 判分会翻转），需双向平均。知识型任务（HLE、ChessBench）提升有限。>65,536 token prompt 未单独评估。
- Hopper GPU 需 `TRITON_ATTN` backend（FlashAttention 4 路径会掉精度：48.59 vs 52.58）；文本问题经 chat 端点需 `--chat-template-content-format string`。

## Links

- Hugging Face：https://huggingface.co/shisa-ai/soku-2.1
- Soku SDK：https://github.com/shisa-ai/soku
- 前代（已替换）：https://huggingface.co/shisa-ai/shisa-de-2
