---
name: "Jina-OCR-v1"
category: "vision"
tasks: ["ocr", "document-extraction"]
modalities_in: ["image", "document"]
modalities_out: ["text"]
languages: ["multilingual"]
domains: ["document"]
role: "application"
architecture: "moe"
training_stage: ["sft", "rlhf"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "3.4B total / 0.57B active"
context_length: "32K"
family: "Jina OCR (jinaai)"
base: "deepseek-ai/DeepSeek-OCR"
license: "CC-BY-NC-4.0"
author: "Jina AI"
updated: "2026-12-17"
published: "2026-09"
paper: "https://arxiv.org/abs/2609.03181"
link: "https://huggingface.co/jinaai/jina-ocr-v1"
hf_id: "jinaai/jina-ocr-v1"
downloads: 1210
likes: 212
hf_last_modified: "2026-09-18T04:37:12.000Z"
note: "Jina 端到端文档解析：DeepSeek-OCR 底座（DeepEncoder 1024²→256 token + 3B MoE 解码器 ~570M active）+ FastMTP 投机解码（K=3）。OmniDocBench v1.6 91.14、olmOCR-Bench 83.4（+7.4 vs 底座）、2.57 页/s A100 并发 32。"
tags: ["jina", "ocr", "document-parsing", "moe", "speculative-decoding", "multilingual", "deepseek-ocr"]
---

## Overview

Jina-OCR-v1 是 Jina AI 2026-09 发布的端到端文档解析模型，目标是在**高效服务点**上实现高质量 OCR：以 DeepSeek-OCR 为底座——**DeepEncoder** 视觉塔（1024×1024 全局视图 → 256 视觉 token，动态局部 tile 增补）+ **3B MoE 解码器**（每 token ~570M active）——并新增 **FastMTP** 投机解码头（单个 dense draft block 递归共享 K=3 步，贪心验证接受最长 token 相等前缀，按构造保持 verifier 贪心输出序列）。OmniDocBench v1.6 **91.14**、olmOCR-Bench **83.4**（较 DeepSeek-OCR 底座 +7.4），单 A100 并发 32 下 **2.57 页/s**，为所测 14 个系统最高页吞吐。

## 模型特点

- **DeepEncoder 高效视觉侧**：1024×1024 全局视图从 4,096 patch 压到 256 token（3,887 像素/视觉 token，对比 28–32px patch encoder 的 783–1,022），配动态局部 tile。
- **3B MoE 解码器**：12 层，64 路由专家 + 2 共享专家，每 token 6 专家（~570M active），hidden 1280，词表 129,280；服务成本按 active 参数计。
- **FastMTP 加速**（vLLM only）：单 dense draft 头递归共享 K=3 步，L4 上较贪心自回归解码接近翻倍；`method="eagle"` 保留递归 hidden-state feedback（vLLM 默认 `method="mtp"` 会破坏）。
- **双帕累托前沿**：精度-吞吐与精度-active 参数两个坐标系上均落在 Pareto 最优线上；1,085 token/页，为 83+ 分系统中输出最短（2,792 token/s）。
- **输出 Markdown**：默认 prompt 保留自然阅读顺序转 Markdown；严格评测 prompt 输出 LaTeX 数学 + HTML 表格、去页眉页脚、可读手写。

## 训练要点

- 后训练较 DeepSeek-OCR 底座在 olmOCR-Bench 上 **+7.4 分**（83.4），OmniDocBench v1.6 91.14。
- **Reward-dense post-training**（技术报告标题：《Efficient Document Parsing with Speculative Decoding and Dense Verifiable Rewards》）：以稠密可验证奖励做 RL 后训练——OCR 转写质量天然可程序化验证，奖励信号稠密。
- 仓库自带权重 + 全部自定义代码（`trust_remote_code=True`），无独立训练/服务包。

## 关键技术

- **FastMTP**：递归 MTP 投机解码——draft block 以递归 hidden-state feedback 跨 3 步复用，配贪心验证保证输出序列与 verifier 逐 token 一致。
- **重复抑制**：`SlidingWindowNoRepeatNgramProcessor`（no_repeat_ngram_size=35，窗口 1024，白名单 `<td>`/`</td>`）；vLLM 路径用内置 `repetition_detection` 替代自定义 logits processor 以兼容 FastMTP。
- **托管链路**：Jina Reader（`r.jina.ai` + `X-Respond-With: jina-ocr-v1`）直接 URL→Markdown，支持 `X-Page` 单页转写；OpenAI 兼容 chat/completions 端点。

## 局限

- Transformers 后端**无 FastMTP**（`generate()` 仅 3B MoE 解码器，MTP 键加载时忽略），加速需走 vLLM ≥0.21 注册路径。
- 单次调用一张图（一页），多页文档需逐页转写。
- CC BY-NC 4.0，商用需联系 Jina 授权。
