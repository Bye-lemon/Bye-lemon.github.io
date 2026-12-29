---
name: "MOBIUS Series"
category: "decision"
tasks: ["classification", "detection", "document-extraction", "moderation", "qa"]
modalities_in: ["text", "image", "video", "document"]
modalities_out: ["text", "score"]
languages: ["en"]
domains: ["document"]
role: "application"
architecture: "dense"
training_stage: ["continual", "sft"]
access: "open-weights"
status: "stable"
size_class: "10-100B"
params: "9B（Flash）/ ~28.4B（MOBIUS-1）"
context_length: "65536（MOBIUS-1）"
family: "MOBIUS"
base: "Muse Glimmer 1.5 30B / Qwen3.5"
license: "Apache-2.0"
author: "Semantic Router Labs（vllm-sr）"
updated: "2026-12-29"
published: "2026-12"
paper: ""
link: "https://huggingface.co/collections/vllm-sr/mobius-10-6b29e646abb22c91a84a0556"
hf_id: ""
hf_collection: "vllm-sr/mobius-10-6b29e646abb22c91a84a0556"
collection_models: ["vllm-sr/mobius-1", "vllm-sr/mobius-1-FP8", "vllm-sr/mobius-1-INT4", "vllm-sr/mobius-1-flash", "vllm-sr/mobius-1-flash-FP8", "vllm-sr/mobius-1-flash-INT4"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "vLLM-SR 的开放决策基础模型系列：One read, every decision——输入只读一次，零生成回答最多 4,096 个自然语言描述的问题，每个答案带校准概率。MOBIUS-1（30B，Muse Glimmer 底座）Decision Bench bench-v4 榜首 95.14%；MOBIUS-1 Flash（9B，Qwen3.5 底座的 Loop Transformer，中层 12 层跑两遍）单卡 12GB 可跑。6 个插件式扩展挂在冻结核心上。Apache-2.0。"
tags: ["mobius", "decision-model", "vllm-sr", "multimodal", "document-ai", "calibration", "one-read", "loop-transformer", "apache-2.0"]
---

# MOBIUS Series

## Overview

MOBIUS 1.0 是 vLLM-SR（Semantic Router Labs）的**开放决策基础模型**系列，核心主张一句话：**One read, every decision**——输入（文本/JSON、图像、10 分钟内视频、50 页 PDF）只被读取一次，模型不生成任何文字，直接以带概率的结构化答案回应最多 **4,096 个问题**。单次请求中 1,024 个问题在单张 AMD Instinct MI325X 上中位 2.7 秒（FP8）。

它解决的问题是：传统方案（生成式 LLM 逐题回答 / 专用分类头）在批量决策场景慢、贵、难校准。MOBIUS 把「读一次、答全部、每个答案带概率」做成模型原生能力，目标场景包括模型路由、agent 工具选择、guardrails、AI 评测打分、RAG grounding、文档智能、隐私合规、视频目标跟踪等 12 类。

系列成员（均含 BF16 / FP8 / INT4 三档精度仓库）：

- **MOBIUS-1（30B）**：系列首发，Muse Glimmer 1.5 30B 底座，~28.4B 参数。精度旗舰，Decision Bench bench-v4 榜首。BF16 单卡约 64GB；FP8 36 GiB（99.3% 答案与 BF16 一致）；INT4 权重 15.7GB、峰值 21 GiB。
- **MOBIUS-1 Flash（9B）**：2026-12-28 追加的轻量款，Qwen3.5 底座的 **Loop Transformer**（32 层模型跑出 44 层深度：prelude 4 层 + A/B/C 三组各 4 层跑两遍 + coda 16 层）。INT4 仅 6.4 GiB，12GB 消费卡可跑；BF16 15.7 GiB / FP8 9.2 GiB。

## 模型特点

- **九种问题类型**：核心 Choice / Yes-No / Score（最多 255 选项、10 级打分），扩展 Extract（字段抽取归一化）/ Span（序列标注）/ Verify（答案溯源核查）/ Relation（96 种关系类型）/ Box（图像定位）/ Track（视频跟踪）。问题用自然语言描述，无需微调、模板或输出解析。
- **校准概率**：每个答案附完整概率分布；MOBIUS-1 held-back 测试集 ECE 0.03，Flash 在 Decision Bench 上校准误差 0.02。
- **冻结核心 + 插件扩展**：6 个扩展各自带 adapter 与 head 挂在冻结核心上，扩展问题在第二遍读取；加载与否核心答案逐 bit 一致。
- **多模态输入**：图像最多 1.6MP、每请求 64 张；PDF 按「图像 + 文本层」联合读取；MOBIUS-1 上下文 65,536。
- **免费 API 与 Space**：app.vllm-sr.ai 提供 System One 标准 API（`/v1/systemone`、`/v1/decisions`、batch）。

## 训练要点

- 模型卡未披露具体训练数据与流程。已知：决策核心 + 6 个扩展以 adapter/head 形式在底座权重上训练；Flash 走「更深而非更大」路线，中层权重复用两遍。
- 官方审计与全部评测表见各仓库 EVALUATION.md。

## 关键技术

- **单次双向读取 + readout 矩阵**：输入 token 双向互读；每个问题块只读整个输入和自身、不读其他问题块，问题末位 token 经一个 readout 矩阵直接输出类型化答案——零生成，核心问题每题只增几个 token。
- **Loop Transformer（Flash）**：网络中部 12 层在回答前用同一组权重再跑一遍，32 层模型获得 44 层的有效深度。
- **指针头与序数箱头**：extract/span/verify 用指针头对输入特征打分；box 用 4 条边各 128 个序数 bin 回归，track 即逐时刻 box。

## MOBIUS-1（30B）

- **参数**：~28.4B（语言模型 26.51B + 视觉塔与 adapter + 1.7M readout 取代 LM head），Muse Glimmer 架构（52 层、hidden 6,656、3:1 滑窗/全局注意力、~1.8B ViT-G/14 视觉塔），每个扩展 adapter 约 +0.1B（relation 约 0.3B）。
- **评估（官方口径）**：Jev Decision Index public suite edition 0.3 **74.02 ± 0.48**（held-back 半套）；vision 子榜 77.65；私有测试集 88.39。Decision Bench bench-v4 **95.14%（1,019/1,071），62 个提交中第 1**（2026-12-24 榜；第二名 Microsoft-Decision-1.1 为 94.96%）；客户端观测中位延迟 208ms，准确率-延迟前沿无超越者。
- **扩展 held-out**：Extract EM 0.995；Span strict-F1 0.758（Few-NERD）/ 0.710（PII）；Verify F1 0.844 / unsupported 词 0.685；Relation micro-F1 0.791（96 类）；Box IoU≥0.5 占比 0.851；Track 0.794（1 时刻/秒）/ 0.797（2 时刻/秒）。
- **速度（MI325X）**：单请求中位 92ms；128 / 1,024 问题 × 2,000 token 文本：542ms / 2.7s（FP8）。

## MOBIUS-1 Flash（9B）

- **定位**：把决策能力压进单卡。官方口号 "Thinks twice. Decides in 70 ms."。
- **评估（官方自跑，boards 自家工具，BF16）**：Decision Bench **93.1%**，高于 Claude Sonnet 5、GPT-5.6 Luna、GLM-5.3-Flash；FP8 92.8%、INT4 92.3%。Jev Decision Index 图示节选第 4（前三为 MOBIUS-1 30B / Bespoke Nimble 27B / GLiDE 27B）。置信度报告 92% 时实际正确率 93%（校准误差 0.02）。
- **速度（MI325X，FP8，2,000 token 文本）**：64 问一次读取 222ms（逐题问需 4.5s）；单请求最多 4,096 问共 8.3s；256 问共享一次读取。
- **体积**：BF16 15.7 GiB（24GB 卡）/ FP8 9.2 GiB（16GB）/ INT4 6.4 GiB（12GB）；FP8、INT4 各约 99/100 答案与 BF16 一致。

## 局限

- 扩展已知问题：span 对部分日期/时间格式、长文档与密集表格会返回部分或空值；extract 在多个相似值（如发票行金额）中可能选错。
- 单进程只能加载一份 remote code；v1.1 将修复。
- 底座语言覆盖以英文为主，多语言能力未证实。
- Flash 明确标注为自家跑的榜单成绩，Board 官方分以发布后替换为准。

## Links

- Collection（MOBIUS 1.0）：https://huggingface.co/collections/vllm-sr/mobius-10-6b29e646abb22c91a84a0556
- MOBIUS-1：https://huggingface.co/vllm-sr/mobius-1 · Space：https://huggingface.co/spaces/vllm-sr/mobius-1
- MOBIUS-1 Flash：https://huggingface.co/vllm-sr/mobius-1-flash · Space：https://huggingface.co/spaces/vllm-sr/mobius-1-flash
- 免费 API：https://app.vllm-sr.ai
- 运行库：vLLM Semantic Router（https://github.com/vllm-project/semantic-router）；vLLM / SGLang / Ollama / llama.cpp 原生支持在推进中
- 底座家族：Muse Glimmer 1.5 30B（见本站条目）
