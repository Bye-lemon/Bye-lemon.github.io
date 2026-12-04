---
name: "MedGemma 2 Series"
category: "multimodal"
tasks: ["qa", "classification", "document-extraction", "tool-use", "agent"]
modalities_in: ["text", "image", "audio"]
modalities_out: ["text"]
languages: ["en"]
domains: ["medical"]
role: "instruct"
architecture: "moe"
training_stage: ["sft"]
access: "gated"
status: "stable"
size_class: "10-100B"
params: "E4B：~8B 含分层嵌入（有效 ~4.5B）；26B-A4B：25.2B（激活 ~3.8B）"
context_length: "128K"
family: "Gemma"
base: "Gemma 4"
license: "Model-Specific"
author: "Google"
updated: "2026-12-04"
published: "2026-12"
paper: ""
link: "https://huggingface.co/collections/google/medgemma-2-6b0decfdeabf93b95b989c25"
hf_id: ""
hf_collection: "google/medgemma-2-6b0decfdeabf93b95b989c25"
collection_models: ["google/medgemma-2-E4B-it", "google/medgemma-2-26B-A4B-it", "litert-community/medgemma-2-e4b-it-litert-lm"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "Google 医疗多模态系列 MedGemma 第二代（2026-12-03），基于 Gemma 4 不改架构后训练：E4B dense（~8B 总/4.5B 有效，42 层，128K，唯一支持音频输入）面向边缘/移动；26B-A4B MoE（25.2B/3.8B 激活，30 层，128 专家 top-8+1 共享）面向院内服务器。原生工具调用（HL7 FHIR / SQL / Python）+ 临床 grounding；MedQA 82.3、MedAgentBench 86.3（26B）。许可为 HAI-DEF Terms（health-ai-developer-foundations），需申请非 OSI 许可。"
tags: ["google", "gemma", "medical", "healthcare", "multimodal", "moe", "edge", "vlm"]
---

## Overview

MedGemma 2 是 Google Health 的医疗多模态模型系列第二代，2026-12-03 随 Gemma 4 底座发布，把 MedGemma 从被动多模态问答推进到**面向真实临床工作流的推理与工具调用**。系列含两个指令微调检查点：**4B（E4B）**——dense，~8B 总参（含分层嵌入，有效 ~4.5B），42 层，唯一支持音频输入（~300M 音频编码器），定位边缘/移动/本地部署；**26B MoE（A4B）**——25.2B 总参、~3.8B 激活，30 层，128 专家（8 路由 + 1 共享），定位医院院内服务器与私有云。两者均验证 128K 上下文，视觉编码器用 Gemma 4 原生组件（不再沿用 MedSigLIP，也未做医学定向预训练）。参考论文：Sellergren et al., Nature Medicine 2026。许可为 **HAI-DEF Terms**（health-ai-developer-foundations），gated 下载。

## 模型特点

- **不改 Gemma 4 架构**：decoder-only 同构；local:global 注意力 5:1；全局层 p-RoPE（p=0.25）+ 局部层 RoPE，频率分别 1M / 10K。
- **多模态输入**：E4B 支持文本 + 图像（2D/3D 放射、病理、皮肤、眼科）+ 医疗音频（转写经 MSEB 框架评测）；26B 仅文本 + 图像。输出均仅文本。
- **临床基准（官方口径）**：26B 在 MIMIC-CXR 宏观 F1 89.8、CheXpert 51.2、US-DermMCQA 77.2；4B 文本 MedQA（四选一）82.3、MedMCQA 63.8、PubMedQA 78.6、MMLU-Med 81.6；26B 在 MedCaseReasoning 类推理显著强于 Gemma 4 26B。
- **Agentic 工具调用**：原生生成 HL7 FHIR API 查询、SQL 与 Python（外部沙箱执行）；MedAgentBench 成功率 4B 53.3 / 26B 86.3（Gemma 4 26B 为 81.3）；AgentEHR、ClinSeek-Bench、MedCalc-Bench 上均超同基座。
- **Grounding**：内部临床 grounding 基准准确率 4B 94.8 / 26B 95.6（MedGemma 1.5 仅 13.1）。
- **长程 EHR**：合成纵向记录 + 去标识临床笔记 + 出院小结的摘要与理解评测（内部数据集）。

## 训练要点

- **后训练起点 Gemma 4**：仅做 post-training，不改动基座架构与权重初始化。
- **医学数据（去标识 + 授权）**：医学文本、医学问答对、FHIR 格式 EHR、2D/3D 放射影像、组织病理、眼科、皮肤科影像、医学文档；4B 另含医疗音频。
- **视觉编码器不做医学预训练**：直接用 Gemma 4 原生视觉编码器（E4B ~150M / 26B ~550M），与 1/1.5 代的 MedSigLIP 路线不同。
- **训练细节未公开**：数据配比、规模、超参均未披露，标注未证实。

## 关键技术

- **Gemma 4 底座复用**：同一架构同时支撑 dense（E4B）与 MoE（26B-A4B）两档，local/global 混合注意力 + 双频 RoPE 直接继承。
- **临床工作流工具调用**：把 FHIR/SQL/Python 代码生成作为原生能力训练，是 MedGemma 2 相对前代和基座的最大增量。
- **医疗音频理解（仅 E4B）**：端侧语音入口，MSEB 框架评测。

## 局限

- **非诊断工具**：官方明确开发者须自行微调、验证与合规；模型不直接用于临床决策。
- **评测口径**：多个关键基准（PathMCQA、ClinSeek、grounding、EHR 系列）为 Google 内部数据集，外部不可复核；文本评测针对 4B 优化，26B 文本侧披露较少。
- **许可非 OSI**：HAI-DEF Terms 附加使用条款（gated 申请），商用与再分发受限制。
- **英语为主**；4B 与 26B 能力差异大，音频仅 4B 有；上下文标称 128K 但长程评测未充分公开。
