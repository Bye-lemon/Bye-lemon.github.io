---
name: "Sophon-Realtime-v2-29B"
category: "speech"
tasks: ["tts", "asr"]
modalities_in: ["audio", "text"]
modalities_out: ["audio", "text"]
languages: ["en", "zh", "ja", "ko", "de", "fr", "es", "ru", "it", "pt", "vi", "th", "ar", "yue"]
domains: []
role: "application"
architecture: "transformer"
training_stage: ["pretrained", "sft", "rlhf"]
access: "open-weights"
status: "stable"
size_class: "10-100B"
params: "29B"
context_length: ""
family: "Sophon (adventists-ai)"
base: "DuplexJev-27B"
license: "Apache-2.0"
author: "adventists-ai"
updated: "2026-12-11"
published: "2026-12"
paper: "https://arxiv.org/abs/2612.12517"
link: "https://huggingface.co/adventists-ai/Sophon-Realtime-v2-29B"
hf_id: "adventists-ai/Sophon-Realtime-v2-29B"
collection_models: []
downloads: ""
likes: ""
hf_last_modified: ""
note: "开源全双工实时语音模型 v2：你停口半秒即开口，同时并行思考流持续推理并引导每句话。Big Bench Audio 97.1——开源全双工第一，超 GPT-Realtime-2 (96.6)/2.1 (95.8)/GPT-Live-1 (90.1)；副语言理解 51.5 第一（超 GPT-audio-1.5 的 40.9）；首词延迟 0.25s（H100）；「mm-hm」抢话 0%（v1: 34.5%），打断 100% 停；工具调用 Pass@1 49%（v1: 43%），Full-Duplex-Bench v1.0 98.2（v1: 84.3）。单卡 80GB 全精度 / 32GB 4bit / Mac MLX / GGUF。Apache-2.0。与 DuplexJev 同团队。另见 arXiv:2612.14317。"
tags: ["full-duplex", "speech-to-speech", "realtime", "voice-agent", "sophon"]
---

## Overview

Sophon-Realtime v2 是 adventists-ai 的开源全双工语音模型：用户说完半秒后开始回答，同时一条并行思考流持续推理并引导每一句话。29B、单 GPU、Apache-2.0。基座 DuplexJev-27B。浏览器可试（HF Spaces 可看实时思考流）。

## 模型特点

- **Big Bench Audio 97.1**：开源全双工模型第一，超过所有 OpenAI 实时语音模型——GPT-Realtime-2 (High) 96.6、GPT-Realtime-2.1 (High) 95.8、GPT-Live-1 90.1；v1 为 81.8。
- **副语言理解第一**：11 个公开数据集上 51.5，超 GPT-audio-1.5（40.9）与 GPT-Realtime-2.1（35.6）——听得出语调、重音与停顿。
- **对话节律**：你停→它说最快 0.25s（H100）；只对「mm-hm」接话率 0%（v1: 34.5%）、停顿误接 3.2%/0%（v1: 35.2%/22.6%）、被打断 100% 停下回应。
- **Agent 能力**：工具调用 Full-Duplex-Bench v3 Pass@1 49%（v1: 43%）；Full-Duplex-Bench v1.0 98.2（v1: 84.3）；VoiceBench BBH/MMSU/OpenBookQA 88.5/82.3/93.6（v1: 77.5/74.4/92.1）。
- **部署档位**：80GB 全精度；32GB 4bit；Apple Silicon MLX（约 23GB）；llama.cpp GGUF。

## 训练要点

模型卡未披露训练数据与配方细节（未证实）。已知：29B 规模，基座 DuplexJev-27B；评测为自跑（单 H100，思考与语音同卡），Big Bench Audio 采用发布配置全 1,000 题、语音回答转写后由 GPT-4.1 评判，其他模型分数引自 Artificial Analysis 榜。

## 关键技术

- **并行思考流**：说话与推理分流，思考结果实时引导语句——「think while it talks」的核心结构；得出结论前会先给出口头填充词（「Hold on, let me check that」）等待思考完成。
- **单卡全精度部署**：80GB 单 GPU 可跑全精度 29B 全双工。
- **评测协议开放**：Big Bench Audio 实时流式出题、模型自主决定何时开口的评测脚本随模型卡发布。

## 代际

替代 Sophon-Realtime-32B-E2E（v1，2026-11 发布）：v2 在 BBA（81.8→97.1）、Full-Duplex-Bench（84.3→98.2）、抢话率（34.5%→0%）、工具调用（43%→49%）全面跃升，且更小（32B→29B）。
