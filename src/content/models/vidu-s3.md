---
name: "Vidu S3"
category: "generation"
tasks: ["video-generation"]
modalities_in: ["image", "video", "audio", "text"]
modalities_out: ["video"]
languages: []
domains: []
role: "application"
architecture: "moe"
training_stage: ["pretrained"]
access: "open-weights"
status: "stable"
size_class: "10-100B"
params: "12.8B~133B（Avatar/Editing Pro 为 MoE：133B/24B active、125B/16B active；Mini 为稠密 19B/12.8B）+ 任务共享 refiner 13B/6B INT8"
context_length: ""
family: "Vidu S"
base: "T5Gemma / Wan video encoder / LightVAE"
license: "Vidu S3 Community Model License Agreement"
author: "GensPI（生数科技）"
updated: "2026-12-08"
published: "2026-12-07"
paper: "https://arxiv.org/abs/2612.05429"
link: "https://huggingface.co/GensPI/Vidu-S3"
hf_id: "GensPI/Vidu-S3"
hf_collection: ""
collection_models: []
downloads: "0"
likes: "126"
hf_last_modified: "2026-12-07T13:28:11.000Z"
note: "实时视频生成家族：Avatar（可交互数字人直播流，唇形/动作同步）与 Editing（实时视频编辑）双任务，各含 Pro（MoE）/ Mini（稠密）两级骨干 + 任务共享 refiner；消费级多 GPU 可跑 1080p 实时流，亦支持离线推理。自定义社区许可（含可接受使用政策），商用需遵守协议；权重需 HF 账号访问，T5Gemma 需另行接受条款。"
tags: ["vidu", "video-generation", "image-to-video", "video-to-video", "audio-to-video", "real-time", "avatar", "video-editing"]
---

# Vidu S3

## Overview

Vidu S3 是生数科技（GensPI / shengshu-ai）发布的**实时视频生成模型家族**，含两个任务线：

- **Avatar**：生成连续直播流的交互角色，支持唇形同步与肢体动作；可对话、下指令，或在会话中插入参考图。
- **Editing**：实时变换摄像头画面或录制视频，用文本 / 参考图 / 两者改换主体外观、道具或环境，同时跟随源视频运动。

两条线各有 Pro 与 Mini 两个骨干，共享任务专属 refiner；均支持实时 1080p（消费级多 GPU）与离线推理。Studio 中 S3-Director 可生成驱动语音与视频提示词。

## 模型特点

- **Avatar Pro**：MoE，133B 总参 / 24B 激活，量化导出为校准 W4A8；**Avatar Mini**：稠密 19B，INT8。
- **Editing Pro**：MoE，125B 总参 / 16B 激活（W4A8）；**Editing Mini**：稠密 12.8B（INT8）。
- Avatar Pro/Mini 共享 13B INT8 refiner；Editing Pro/Mini 共享 6B INT8 refiner。
- 统一 LightVAE 解码器；文本编码用上游 T5Gemma，视频编码用 Wan video encoder；Avatar 另含 Audio VAE 与 Meta wav2vec2 语音编码器。
- 离线模式输入更完整：Avatar 吃初始肖像 + 驱动音频 + 视频提示词（时间线可选参考图）；Editing 吃源视频 + 编辑提示 + 1~2 张参考图。

## 训练要点

- 技术报告见 arXiv:2612.05429（推理部署细节以报告为准）。
- 分骨干 + 分任务 refiner 的模块化权重组织；量化导出（W4A8 校准 / INT8）面向实时推理。

## 关键技术

- MoE 大骨干（Pro 档）+ 稠密小骨干（Mini 档）同族覆盖实时到高质量两档。
- 共享任务 refiner 在两个任务的四档骨干间复用。
- 实时 1080p 流式生成，支持会话中动态插入指令与参考图。

## 局限与许可

- 自定义社区许可（Vidu S3 Community Model License Agreement，含 Acceptable Use Policy），商用受限。
- 权重需 HF 登录获取；推理另需 T5Gemma（需接受其访问条款）。

## Links

- 模型：https://huggingface.co/GensPI/Vidu-S3
- 代码：https://github.com/shengshu-ai/Vidu-S3
- 报告：https://arxiv.org/abs/2612.05429
