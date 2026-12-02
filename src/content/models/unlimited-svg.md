---
name: "Unlimited SVG"
category: "multimodal"
tasks: ["image-generation"]
modalities_in: ["image"]
modalities_out: ["text"]
languages: ["en"]
domains: []
role: "application"
architecture: "moe"
training_stage: []
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "0.5B activated (MoE; total undisclosed)"
context_length: "32K"
family: ""
base: ""
license: "MIT"
author: "百度 Baidu（ERNIE Multimodal Team）"
updated: "2026-12-02"
published: "2026-11"
paper: ""
link: "https://huggingface.co/baidu/Unlimited-SVG"
hf_id: "baidu/Unlimited-SVG"
downloads: 206
likes: 824
hf_last_modified: "2026-12-01T10:09:52.000Z"
note: "百度多模态模型：把任意图像重绘为结构化可编辑 SVG。DeepEncoder 将 2048×2048 图像压成 1024 vision tokens，DeepSeek-OCR 系 MoE 解码端仅激活约 0.5B 参数，支撑 >10K token 的长 SVG 实时生成。MIT 许可。"
tags: ["baidu", "svg", "deepseek-ocr", "moe", "vision-language", "long-context"]
---

## Overview

Unlimited SVG Works（Trace On）是百度 ERNIE 多模态团队 2026 年 11 月底发布的模型，目标是把**任意图像重绘为结构化、可编辑的 SVG**。核心矛盾：复杂图像的完整 SVG 常超过 10,000 token，大模型在该长上下文区间又慢又贵。模型从两端破局——输入端 **DeepEncoder**（基于 DeepSeek-OCR）把整张 2048×2048 图像压缩为仅 1024 个 vision tokens，保留小文字、细笔画、精确坐标；解码端为 **MoE 架构，每 token 仅激活约 0.5B 参数**，稀疏激活 + 极小视觉前缀使其在 >10K token 区间仍可实时生成。官方定位：替代 GPT-6.2 Astra、Claude Fable 5.2 等重型前沿 API 的本地可部署方案。MIT 许可。

## 模型特点

- **输入压缩**：2048×2048 → 1024 vision tokens，gray 画布居中 pad（不 tiling），alpha 先合成到白底。
- **长程生成**：greedy 默认；CAD/图表/示意图建议 temperature 0–0.3（几何与文字精确），自然场景 0.5–0.8（避免重复笔画）。
- **部署**：x86-64 Linux，单张 BF16 GPU；Transformers 4.46.3 或 vLLM 0.33（需把 vLLM 的 deepseek_ocr processor 设为 2048×2048）；2048×2048 全局推理。
- **语言侧配置**（来自 config.json）：DeepSeek-V2 式 12 层、hidden 1280、64 路由专家 top-6 + 2 共享专家、moe_intermediate 896、词表 129,280；总参官方未披露（按配置估算约 2–3B，未证实）。

## 训练要点

- 模型卡未给出训练数据与流程细节；架构基于 DeepSeek-OCR 构建（视觉编码侧）。训练细节未证实。

## 关键技术

- **DeepEncoder 压缩**：高分辨率图像 → 1024 tokens 视觉前缀，长 SVG 生成的输入侧解法。
- **稀疏 MoE 解码**：~0.5B 激活参数支撑 >10K token 实时解码。
- **混合工件思路**：与重型闭源 API 对标的紧凑本地模型路线。

## 局限

- 复杂 SVG 仍需上万 token 逐段自回归生成，错误会在长序列中累积；官方仅给单一 2048×2048 档位，无多分辨率 tiling。
- 训练细节完全未披露，可复现性有限。
