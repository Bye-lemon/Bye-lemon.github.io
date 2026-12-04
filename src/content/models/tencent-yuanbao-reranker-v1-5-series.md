---
name: "Tencent Yuanbao Reranker v1.5 Series"
category: "retrieval"
tasks: ["rerank"]
modalities_in: ["text"]
modalities_out: ["score"]
languages: ["zh", "en", "multilingual"]
domains: []
role: ""
architecture: "dense"
training_stage: ["distillation"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "0.4B / 2.37B"
context_length: ""
family: "Yuanbao"
base: "Tencent-Yuanbao-Reranker v1 (0.6B / 4B)"
license: "Tencent Yuanbao Reranker License"
author: "Tencent"
updated: "2026-12-03"
published: "2026-11-30"
paper: ""
link: "https://huggingface.co/collections/tencent/tencent-yuanbao-reranker-v15"
hf_id: ""
hf_collection: "tencent/tencent-yuanbao-reranker-v15"
collection_models: ["tencent/Tencent-Yuanbao-Reranker-v1.5-0.4B", "tencent/Tencent-Yuanbao-Reranker-v1.5-2B"]
downloads: 29
likes: 11
hf_last_modified: "2026-12-02T02:47:24.000Z"
note: "腾讯元宝搜索团队的点式 dense reranker 剪枝系列：从 Yuanbao-Reranker v1 沿 FFN 宽度 / GQA 头组 / 深度三轴结构化剪枝，再以排序感知目标恢复。标准 Qwen3 架构、yes/no 双 token 打分，同参数量下优于 Qwen3-Reranker 剪枝基线。专有许可（非 Apache）。"
tags: ["reranker", "cross-encoder", "structured-pruning", "text-ranking"]
---

## Overview

Yuanbao-Reranker v1.5 是腾讯元宝搜索团队发布的紧凑点式（pointwise）dense reranker 系列，通过对已训练的 Yuanbao-Reranker v1 checkpoint 做结构化剪枝（structured pruning），再用排序感知目标在完整源深度上恢复排序质量。两个成员：

- **v1.5-0.4B**（0.410B）：由 v1 0.6B 沿 FFN 宽度与深度两轴剪枝（28 → 18 层，FFN 3072 → 2560），参数保留 68.84%，T=2048 decoder FLOPs 保留 59.21%。
- **v1.5-2B**（2.370B）：由 v1 4B 三轴联合剪枝（36 → 24 层，FFN 9728 → 8192，注意力头 Q32/KV8 → Q24/KV6 且 GQA 组数 G=4 不变），参数保留 58.93%，T=2048 decoder FLOPs 保留 54.20%。

两模型均为标准 dense Qwen3 架构（无 mask、无稀疏 kernel、无自定义代码），走常规 transformers 加载路径，可服务在任何 Qwen3 兼容栈上。架构与 tokenizer 衍生自 Qwen3（Apache-2.0），模型本体按 Tencent Yuanbao Reranker 专有许可发布。

## 模型特点

- 两 token 打分读出：在词表位置读 `yes`(9693) 与 `no`(2152) 的 logit，以 sigmoid(z_yes − z_no) 为相关性分数；margin 与两 token softmax 概率排序等价。
- 专用 prompt 布局（Yuanbao v1）：字段以冒号前缀，assistant 前缀以四个换行 cue 结尾（含 header 换行共 5 个换行 token），从最后一个位置读相关性 logit。误用 Qwen3 模板（`<think>\n\n</think>\n\n`）会静默改变 token 序列、改变分数。
- 非对话模型：只支持打分路径，不随仓库提供 `generation_config.json`，`generate()` 不是预期用法。
- 点式评分的 batch 必须左填充（`padding_side="left"`），否则右填充会读到 pad token 的 logit。

## 训练要点

- 剪枝 + 恢复的两阶段流程：先结构化剪枝，再以 ranking-aware 目标在完整源深度上做恢复训练（recovery）。
- 2B 的三轴剪枝消融：相比只剪 FFN+层的 2.527B 同门模型，剪头再省 6.2% 参数、代价 0.55 平均分——用少量质量换明显体积。
- 每个目标只做一次恢复运行，无种子方差与显著性估计，零点几分的差异在 run 间波动范围内。
- 未发布训练数据与 teacher checkpoint；产生这两个文件的完整流程见 GitHub 仓库 Tencent/Tencent-Yuanbao-Reranker-v1.5。
- 技术报告：Cao 等《Yuanbao-Reranker v1.5: Joint Pruning of FFN Width, Attention Heads, and Layers》（Tencent Yuanbao Search，2026）。

## 关键技术

- 五面板评测协议（沿袭 v1）：Qwen3-Embedding-0.6B 检索 Top-100 候选、MTEB v1.38.9、FP16、nDCG@10×100；面板为 CMTEB-R / MMTEB-R / BEIR / MLDR / MTEB-Code。
- 2B 成绩：五面板平均 71.59（CMTEB-R 77.05 / MMTEB-R 72.27 / BEIR 62.73 / MLDR 67.61 / MTEB-Code 78.28）。同形状（2.370B）Qwen3-Reranker-4B 剪枝目标为 70.67，高 0.92；对前代 v1 4B 让 2.04 分换 41% 参数缩减。
- 0.4B 成绩：五面板平均 69.50（CMTEB-R 75.32 / MMTEB-R 69.42 / BEIR 59.53 / MLDR 68.05 / MTEB-Code 75.19）。同形状 Qwen3-Reranker-0.6B 剪枝目标 69.10，高 0.40；对前代 v1 0.6B 让 1.46 分换 31% 参数缩减。同面板 Qwen3-Reranker-0.6B 原版仅 67.32。
- 词表 151,669；BF16 精度；2B 权重文件 4.41 GiB，0.4B 为 0.76 GiB。

## 局限

- 最大面板损失在 MTEB-Code：2B 相对源模型 −2.70，0.4B 相对源 −3.25。
- 延迟数据在同形状的 Qwen3 剪枝目标上测得（FiQA2018 百候选、候选 batch 1、单卡 eager PyTorch，中位端到端加速 1.49×），非本 checkpoint 实测。
