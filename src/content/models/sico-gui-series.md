---
name: "Sico-GUI Series"
category: "multimodal"
tasks: ["agent", "tool-use"]
modalities_in: ["image", "text"]
modalities_out: ["text", "action"]
languages: ["en"]
domains: []
role: "agent"
architecture: "transformer"
training_stage: ["sft", "continual"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "0.85B~9.4B"
context_length: "262,144"
family: "Sico-GUI"
base: "Qwen/Qwen3.5 系列"
license: "MIT"
author: "Microsoft"
updated: "2026-12-06"
published: "2026-12"
paper: "https://github.com/microsoft/Sico/blob/main/docs/papers/sico-gui.pdf"
link: "https://huggingface.co/collections/microsoft/sico-gui"
hf_id: ""
hf_collection: "microsoft/sico-gui"
collection_models: ["microsoft/Sico-GUI-0.8B", "microsoft/Sico-GUI-2B", "microsoft/Sico-GUI-4B", "microsoft/Sico-GUI-9B"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "Microsoft Sico 项目的 Android GUI agent 系列（0.8B/2B/4B/9B），验证数据-模型协同进化（data-model co-evolution）：模型交互产生轨迹 → 更新 App 状态机图（SMG）生成纠错/覆盖任务 → 回流微调模型，循环 7 轮。基于 Qwen3.5 系列 LoRA 微调（视觉编码器冻结），AndroidWorld 成功率较基座提升 +16~+29 分（4B：37.4→54.3；9B：45.4→61.5）。输入截图+任务+历史摘要，输出 tap/type/scroll 等结构化动作（坐标归一化 [0,1000]）。MIT。"
tags: ["gui-agent", "mobile-agent", "android", "computer-use", "vision-language", "agent", "sico"]
---

# Sico-GUI Series

## Overview

Sico-GUI 是 Microsoft Sico 平台（构建与进化 Digital Workers 的开源项目）在 GUI 领域的技术验证，四个尺寸：**0.8B / 2B / 4B / 9B**，均为基于 Qwen3.5 系列的 Android GUI agent。模型观察手机屏幕截图，代表用户执行结构化动作（tap、type、scroll、navigate、answer），端到端完成任务。核心技术主张是**数据-模型协同进化**：模型的交互塑造下一轮数据，更新后的数据再精炼模型，循环往复。

- **Sico-GUI-0.8B**：852M 参数，AndroidWorld 29.0（基座 12.4，+16.7）
- **Sico-GUI-2B**：2.2B 参数，AndroidWorld 41.1（基座 12.1，+29.0）
- **Sico-GUI-4B**：4.5B 参数（基座 Qwen/Qwen3.5-4B），AndroidWorld 54.3（基座 37.4，+17.0）
- **Sico-GUI-9B**：9.4B 参数，AndroidWorld 61.5（基座 45.4，+16.1）

## 模型特点

- 多模态 decoder-only（image + text → text），上下文 262,144 token；输入为用户任务文本、当前截图与历史步骤摘要。
- 输出为 reasoning block + 步骤摘要 + 一个 XML 标签包裹的 JSON 动作；坐标相对截图归一化到 [0, 1000]。
- 评测基于 AndroidWorld（116 任务），三轮均值；仅验证 Android 平台，桌面/网页未评测。
- 有专用 system prompt 模板（Sico harness 的 system.j2，scale_factor=1000），脱离模板效果下降。

## 训练要点

- **协同进化闭环**（7 轮）：模型进化侧——跑任务 → 收集轨迹 → 提取训练样本 → 在累积数据上微调；数据进化侧——从轨迹更新每个 App 的状态机图（SMG）→ 生成纠错与覆盖任务 → 合成能力数据（页面识别、结构理解、图标功能、元素定位、转移预测）。
- 具体训练：LoRA SFT（rank 16、α 32，作用于语言模型全部线性层，视觉编码器与 projector 冻结），每轮 3 epoch、共 7 轮，每轮从前一轮选出的 adapter 继续训练；8×NVIDIA H20，累计 3.4 天。
- 轨迹数据：当前模型在 Android 模拟器上尝试训练任务，rollout assistant 审查动作并在偏离目标时介入，被判定成功的尝试中的受助步骤成为训练样本；执行错误导向新的纠错任务。
- 规模：最终轮 102,817 条训练样本（90,830 轨迹 + 11,987 能力）。
- 推理：vLLM 0.24.0 + Transformers 5.12.1。

## 关键技术

- **数据-模型协同进化（Data-Model Co-Evolution）**：把自我改进 agent 的训练数据生产从一次性构建改为闭环系统，SMG（State Machine Graph）是数据侧的核心结构——轨迹不断丰富图，图再派生新任务与新数据。
- 规模有效性：小尺寸增益更大（2B +29 分），说明该方法对数据效率敏感；9B 已达 61.5，但未对真实设备和真实账号验证。

## 局限性与风险

- 仅 AndroidWorld 基准验证；多步任务误差累积，可能误读屏幕或虚假汇报任务完成。
- GUI agent 能点击、输入、提交，也可能做错——建议模拟器沙箱执行 + human-in-the-loop。
- 存在间接提示注入（XPIA）风险：截图/第三方文本中的恶意指令可诱导越权操作。

## Links

- Collection：https://huggingface.co/collections/microsoft/sico-gui
- 论文：https://github.com/microsoft/Sico/blob/main/docs/papers/sico-gui.pdf
- Harness：https://github.com/microsoft/Sico/tree/main/evolution/model-evolver/sico-gui
