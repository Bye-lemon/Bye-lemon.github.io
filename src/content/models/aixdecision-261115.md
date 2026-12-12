---
name: "aiXdecision-261115"
category: "decision"
tasks: ["classification"]
modalities_in: ["text"]
modalities_out: ["score"]
languages: ["en", "zh"]
domains: ["code"]
role: "application"
architecture: "dense"
training_stage: []
access: "open-weights"
status: ""
size_class: "1-10B"
params: "4.54B"
context_length: "65,536"
family: "aiXdecision"
base: "Qwen/Qwen3.5-4B"
license: "Apache-2.0"
author: "aiXcoder"
updated: "2026-12-03"
published: "2026-11-20"
paper: ""
link: "https://huggingface.co/aiXcoder/aiXdecision-261115"
hf_id: "aiXcoder/aiXdecision-261115"
downloads: 23
likes: 3
hf_last_modified: "2026-12-03T10:15:56.000Z"
note: "4B 软件工程决策模型：输入代码 / 测试记录 / 工具输出 + 问题 + 决策标准，一次请求可对同一证据提问多个 typed decision（predicate / choice / score），返回结构化答案与概率。SWE Decision Bench 261105 92.50% 第一。双向 prompt attention + 校准单 token 候选读出头，需配套 patched 后端，不能用 stock transformers.generate 直接跑。"
tags: ["decision-model", "typed-decision", "software-engineering", "structured-output", "qwen3.5", "dense"]
---

## Overview

aiXdecision-261115 是 aiXcoder 2026-11-20 发布的 4B 文本决策模型，面向软件工程工作流。把代码、测试记录或工具输出连同问题和决策标准一起送入模型，它返回结构化答案与概率。单次请求可以就同一证据提问多个问题，工作流据此决定下一步检查什么、还需验证什么、哪些信息该进上下文。

支持三种决策类型：

- `predicate`：判断条件是否成立（如测试是否覆盖了改动分支）。
- `choice`：在选项中选择（如查日志还是定位调用方）。
- `score`：按给定刻度打分（如现有证据对验收结论的支持强度）。

## 结果

**SWE Decision Bench 261105**（4,000 题 / 20 个软件工程任务，2026-11-19 评测）：**92.50%**（3,700/4,000）正确率第一，领先第二名 0.90 个百分点。分项：代码行为与证据 95.29%、工程规则 92.32%、证据与完整性 90.91%、上下文与进度 92.59%、反驳 / 工具 / 工作量 86.06%。概率质量指标 NLL 0.2181、ECE 2.03%、Brier 0.1173。

通用决策基准：

- DecisionBench 23,900 题公开标签集：81.32%。
- Decision Index 0.4.1 Public（140,178 请求）：67.53。
- JevBench 公开核心集（231 题）：88.74%。

同题 4B 对比：SWE Decision Bench 上 Karpo Decision 4B 82.15%、StartLux v1.1 4B Instant 82.60%；Decision Index 上 Karpo 67.58、StartLux 67.83 略高于本模型。

## 模型特点

- **Backbone**：`Qwen/Qwen3.5-4B`，BF16，safetensors 合计约 4.54B 参数，权重采用与 Qwen3.5-4B 相同的 Apache-2.0。
- **决策接口而非生成接口**：一次前向对多个 typed question 输出结构化答案与概率，没有自由文本生成与输出解析环节。
- **专用推理栈**：全注意力层使用 bidirectional prompt attention，配 calibrated single-token candidate readout；必须用 GitHub 仓库（aixcoder-plugin/aiXdecision-4b）提供的 PyTorch 或 vLLM 后端服务，不能用未打补丁的 `transformers.generate()` / `vllm serve` 直接跑因果生成。
- **部署参考**：Linux x86_64 + Docker + NVIDIA GPU，BF16 推理一张 A100 40GB 即可；评测配置 vLLM 0.31.0、max length 65,536。

## 训练要点

- 模型卡未披露训练数据、训练流程与算力细节。
- 可确认：监督微调自 Qwen3.5-4B，面向软件工程证据下的 predicate / choice / score 三类决策输出校准；概率温度（predicate 1.3~1.5、choice 1.3、score 1.3）是推理配置而非训练披露。

## 关键技术

- **Typed decision 协议**：`state + questions` 请求体，一次请求多个问题共用同一证据，按 `name` 匹配答案；适合 agent 工作流逐步验证。
- **校准单 token 读出头**：候选答案以单 token 候选形式读出并校准为概率，避免生成式采样的不确定性。
- **可复现评测**：SWE Decision Bench 261105 评测数据公开（aiXcoder/SWE-DecisionBench-261105）。

## 局限

- 需要专用推理后端，不能像普通因果 LM 一样直接 serve。
- 发布初期下载量低，第三方独立复现不足；Decision Index 分项也略低于 Karpo / StartLux 两个 4B 对手。
- 面向软件工程证据决策，不是通用聊天或代码生成模型。

## Links

- 模型：https://huggingface.co/aiXcoder/aiXdecision-261115
- 推理代码与 SWE Skills：https://github.com/aixcoder-plugin/aiXdecision-4b
- 评测数据：https://huggingface.co/datasets/aiXcoder/SWE-DecisionBench-261105
- 简体中文模型卡：README_cn.md
