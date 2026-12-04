---
name: "Mage-VL-Cowork"
category: "multimodal"
tasks: ["agent", "tool-use"]
modalities_in: ["image", "text"]
modalities_out: ["text"]
languages: ["en"]
domains: []
role: "agent"
architecture: "transformer"
training_stage: ["pretrained", "sft", "rlhf"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "4B"
context_length: ""
family: "Mage"
base: "Mage-VL 4B"
license: "Apache-2.0"
author: "Microsoft"
updated: "2026-12-04"
published: "2026-11"
paper: ""
link: "https://huggingface.co/microsoft/Mage-VL-Cowork"
hf_id: "microsoft/Mage-VL-Cowork"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "单一 4B 视觉-语言策略统一 GUI 操作（computer_use）与终端执行（bash），无外部编排器；五阶段「先专精后统一」课程 + 教师 harness 进化；Mage-CUA-Forge 合成 293,806 任务 / 6,915 原子技能；OSWorld-Verified 66.0%（50 步预算），4B 档最佳。Apache-2.0。"
tags: ["microsoft", "computer-use", "gui-agent", "vlm", "agent", "distillation"]
---

# Mage-VL-Cowork

## Overview

Mage-VL-Cowork 是微软的 4B 混合计算机使用（hybrid computer-use）智能体：**单一视觉-语言策略**同时掌握截图定位的 GUI 交互（`computer_use`）与持久代码/终端执行（`bash`），**无需外部编排器**——什么时候点鼠标、什么时候写代码，由模型自己决策。

## 模型特点

- **混合通道能力**：纯像素 CUA 需为单张截图付数千 token，而 GUI 点击重做结构化文件编辑既慢又难验证；Mage-VL-Cowork 把两条通道装进一个策略，消除通道税。
- **成绩**：4B 参数在 **OSWorld-Verified 66.0%**（50 步预算），4B 档最佳（官方口径）。
- **完整训练配方**：从中途 Mage-VL 4B 检查点端到端训练，非基于已重度特化的 CUA 检查点。

## 训练要点

- **教师 harness 进化**（训练上游）：剪除冗余动作路径、配领域库，修正前沿教师自身的次优通道习惯，避免蒸馏给学生。
- **五阶段「先专精后统一」课程**：GUI 与 bash 分别专精再统一。
- **Mage-CUA-Forge**：workflow-first 合成引擎——**293,806 个任务**覆盖 **6,915 个原子技能**，单任务生成成本降低 **82.6%**。

## 关键技术

- **合成引擎降本**：按技能复用工作流批量生成任务，边际成本大降。
- **通道习惯矫正**：把「何时用 GUI、何时用终端」作为可训练行为显式优化。

## 局限性

- 4B 规模，复杂多步任务成功率仍有限（66%）。
- 评测 50 步预算口径，与长预算榜单不可直接比。
- 英文场景为主。

## Links

- Hugging Face：https://huggingface.co/microsoft/Mage-VL-Cowork
