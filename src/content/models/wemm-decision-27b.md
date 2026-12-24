---
name: "WeMM-Decision-27B"
category: "decision"
tasks: ["classification"]
modalities_in: ["text", "image"]
modalities_out: ["text"]
languages: ["zh", "en"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["sft"]
access: "gated"
status: "stable"
size_class: "10-100B"
params: "27B"
context_length: ""
family: "WeMM"
base: "Qwen3.5"
license: "Apache-2.0"
author: "腾讯（tencent，团队未证实，按 WeMM 家族推微信视觉）"
updated: "2026-12-24"
published: "2026-12"
paper: ""
link: "https://huggingface.co/tencent/WeMM-Decision-27B"
hf_id: "tencent/WeMM-Decision-27B"
downloads: ""
likes: ""
hf_last_modified: "2026-12-21T19:04:49.000Z"
note: "腾讯 WeMM 家族决策模型（gated manual，README 需申请）：Qwen3.5 底座，图像+文本输入的 image-text-to-text，structured/score 类输出（未证实）。Apache-2.0。多数细节未证实。"
tags: ["tencent", "wemm", "decision", "gated", "qwen3.5"]
---

# WeMM-Decision-27B

## Overview

WeMM-Decision-27B 是腾讯 WeMM 家族的 **27B 决策模型**（decision model）：以 Qwen3.5 为底座（HF tags: qwen3_5），接受文本 + 图像输入，走 image-text-to-text 管线，输出结构化决策结果。属 gated（manual）仓库，需申请访问。

⚠️ **未证实项**：模型卡 README 需登录可见，以下信息仅来自 HF API 元数据与命名惯例——团队归属（按 WeMM 家族推为微信视觉，未证实）、具体任务形态（按 Decision 家族惯例推为 choice/noul/score 类结构化输出，未证实）、训练细节均不可考。

## 模型特点

- **决策模型定位**：命名与家族（WeMM-Decision）指向结构化预测/评分，而非开放生成；同厂先例参考 SenseNova-Decision、Jina-Decision 的任务形态。
- **多模态输入**：image-text-to-text，支持图像 + 文本混合输入。
- **gated 分发**：manual 审核制，Apache-2.0 许可。

## 训练要点

- 未披露。base 按 HF tags 记为 Qwen3.5 系。

## 关键技术

- 未见公开资料（未证实）。

## 局限性

- 权重与研究资料均 gated，第三方无法复现或审计。
- 本条目大部分字段为推断值，待开放后修订。

## Links

- Hugging Face：https://huggingface.co/tencent/WeMM-Decision-27B
