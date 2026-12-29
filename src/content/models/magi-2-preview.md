---
name: "MAGI-2 Preview"
category: "generation"
tasks: ["video-generation", "audio-generation"]
modalities_in: ["text", "image"]
modalities_out: ["video", "audio"]
languages: []
domains: []
role: "application"
architecture: "moe"
training_stage: ["pretrained"]
access: "open-weights"
status: "preview"
size_class: "100B-1T"
params: "114B（每 token 激活 6B）"
context_length: ""
family: "MAGI"
base: ""
license: "Apache-2.0"
author: "Sand AI"
updated: "2026-12-29"
published: "2026-08"
paper: ""
link: "https://huggingface.co/sand-ai/MAGI-2-preview"
hf_id: "sand-ai/MAGI-2-preview"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "MAGI-2 Preview：114B 参数 MoE（每 token 激活仅 6B）的音视频联合生成模型，基于 MagiMoE 架构，T2V/I2V 生成 10 秒 1080p 视频并同步生成音频。两阶段推理（preview 低分辨率 + refiner 至 1088×1920），约 307GB 权重，需 8×Hopper。Apache-2.0。"
tags: ["magi", "video-generation", "audio-video-joint", "moe", "magimoe", "t2v", "i2v", "synchronized-audio"]
---

# MAGI-2 Preview

## Overview

MAGI-2 Preview 是 Sand AI 的 114B 参数统一音视频生成模型，基于 **MagiMoE** 架构，每 token 仅激活 **6B** 参数。它在架构、训练系统与数据管线上协同设计，探索视频生成高效扩展路径。支持文本生成视频（T2V）与「图+文」生成视频（I2V），视频与声音同步生成并合流输出，片段固定 10 秒。

## 模型特点

- **统一音视频生成**：视频与音频在同一生成流程中产出并 mux 进输出文件，而非后期配音。
- **两阶段 1080p 推理**：`magi2_preview` 先在 512×896 低分辨率去噪，`magi2_refiner` 再上采样至 1088×1920（VAE stride 16 的倍数约束）。
- **超长结构化提示**：训练 caption 为长结构化文本，官方附带 prompt 增强 LLM 的系统提示词（t2v / i2v 各一），把原始提示转成 10 秒分镜 JSON。
- **重量级组件复用**：文本编码器 Qwen3.5-27B（56GB）、视频 VAE 取自 Wan2.2-TI2V-5B、音频 VAE 为 Stable Audio Open 1.0、蒸馏 Turbo VAE 加速解码。

## 训练要点

- 架构、训练系统、数据管线三方协同设计，围绕 MoE 稀疏激活（114B 总参 / 6B 激活）追求扩展效率。详见官方技术博客《MAGI-2 Preview: Scaling Video Generation Models Efficiently》。
- 推理分阶段 offload（preview/refiner 默认 roundtrip 模式，在 80GB 卡上轮流驻留）。
- `MAGI2_DETERMINISTIC=1` 可让 MoE scatter 与 attention kernel 位级确定（以速度为代价）。

## 关键技术

- **MagiMoE**：MoE 稀疏激活视频生成骨干，每 token 6B 激活参数支撑 114B 总容量。
- **MagiAttention / MagiCompiler**：配套的注意力 kernel 与编译栈（独立开源），pinned revision 记录在 Dockerfile。
- 蒸馏 Turbo VAE 作为默认解码器加速；文本编码器可用 cpu/gpu/roundtrip 三档 offload。

## 局限性

- **部署门槛极高**：需 8×NVIDIA Hopper GPU，全部权重约 307GB。
- 仅支持 10 秒固定时长；仅 1080p 交付档（可输出重缩放至精确分辨率）。
- Preview 阶段权重 228GB，单机无法完整驻留，必须分阶段调度。
- 为 preview 版本，API 与能力可能变动。

## Links

- Hugging Face：https://huggingface.co/sand-ai/MAGI-2-preview
- 后继开放权重旗舰：**MAGI-2**（482B / ~27B 激活，MAGI Model Community License，非商用限制严格；见本站条目）
- 技术博客：https://sand.ai/blog/magi-2-preview
- GitHub：https://github.com/SandAI-org/MAGI-1（推理代码）
- Docker 镜像：sandai/magi-2-preview
