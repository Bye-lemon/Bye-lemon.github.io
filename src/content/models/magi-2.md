---
name: "MAGI-2"
category: "generation"
tasks: ["video-generation", "audio-generation"]
modalities_in: ["text", "image", "video", "audio"]
modalities_out: ["video", "audio"]
languages: []
domains: []
role: "application"
architecture: "moe"
training_stage: ["pretrained"]
access: "open-weights"
status: "stable"
size_class: "100B-1T"
params: "482B（每 token 激活约 27B）"
context_length: ""
family: "MAGI"
base: ""
license: "MAGI Model Community License"
author: "Sand AI"
updated: "2026-12-29"
published: "2026-12"
paper: ""
link: "https://huggingface.co/sand-ai/MAGI-2"
hf_id: "sand-ai/MAGI-2"
collection_models: []
downloads: 0
likes: 211
hf_last_modified: "2026-12-28T15:57:01.000Z"
note: "Sand AI 旗舰音视频生成模型的开放权重版（2026-12-28 发布，托管版 11-24 上线）。482B Multi-Head Latent MoE 扩散 transformer，每 token 激活约 27B，一次生成画面与同步立体声：T2V / 首帧 I2V / 参考 R2V，540p 或 720p、12.5/25fps、44.1kHz 立体声，16 步无 CFG 采样。965GB bf16、需 8 卡各约 240GB。许可严格：非商用免费、商用需另行书面授权、禁止用输出训练其他模型。"
tags: ["magi", "sand-ai", "video-generation", "audio-video-joint", "moe", "multi-head-latent-moe", "t2v", "i2v", "r2v", "diffusion-transformer", "non-commercial"]
---

# MAGI-2

## Overview

MAGI-2 是 Sand AI 的旗舰**音视频联合生成模型**，托管版于 2026-11-24 上线，**基础模型权重与推理代码于 2026-12-28 开放**（HF + GitHub 同发）。总参数 **482B、每 token 激活约 27B**，单模型一次生成画面与同步声音，三种入口：文本生成视频（T2V）、提示 + 首帧图（I2V）、提示 + 参考图/视频/音频（R2V）。

本条目只覆盖开放权重版。注意它与托管版的差别：开放权重直接生成 540p 或 720p（无 1080p 升档器），托管版输出 1080p（ Sand AI 称托管侧另跑一个细节恢复模型，未随权重发布）。

## 模型特点

- **架构**：40 层、hidden 6,144；第 2–37 层为 MoE（每头 256 专家、每 token 激活 8 个），首尾各 2 层 dense。视频、音频、文本 token 共享一条序列、置于统一时间轴（Single-Stream Multi-Head Latent MoE 路线）。
- **输出**：540p / 720p，25 或 12.5 fps，44.1kHz 立体声，直接以该尺寸生成。
- **采样**：16 步去噪，无需 classifier-free guidance。
- **R2V 参考上限**：单次请求最多 50 张图、10 段视频、10 段独立音频；每段 2–30 秒，视频合计 ≤60 秒、音频合计 ≤60 秒。
- **提示词特性**：训练 caption 为长结构化文本，短手写提示会欠发挥；官方 pipeline 默认用 LLM 先做提示改写（走 OpenAI 兼容端点，不设 key 则跳过）。
- **体积**：transformer 约 965GB bf16（41 个 safetensors 分片）。

## 配套组件（各自独立仓库）

| 组件 | 仓库 | 体积 |
| --- | --- | --- |
| 扩散 transformer | sand-ai/MAGI-2（本条） | 965 GB |
| 视频解码器（默认） | sand-ai/MAGI-2-TurboVAED | 0.4 GB |
| 文本编码器 | Qwen/Qwen3.5-27B | 56 GB |
| 视频 VAE（首帧与参考编码） | Wan-AI/Wan2.2-TI2V-5B（Wan2.2_VAE.pth） | 2.8 GB |
| 音频 VAE | earlab/EAR_VAE（ear_vae_44k.pyt） | 0.6 GB |

## 训练要点

- 官方 11-24 发布文称预训练数据管线约 **4T token**；第三方技术汇总（specul.com）记为 350B 视频 token + 300B 音频 token——两个口径并存，未证实哪个对应开放权重版。
- 从 114B 的 MAGI-2 Preview 扩展 4 倍而来：模型、系统、数据三方协同 scaling。供应商口径：Artificial Analysis Video Arena v2.1 四任务平均 Elo 998.5 → **1150.3（+151.8）**，并承诺技术报告（截至 2026-12-29 尚未发布）。
- 完整的架构规格、系统细节、训练数据构成：等技术报告。

## 关键技术

- **Multi-Head Latent MoE**：每头独立专家 + 头间固定交换模式，路由保持本地、通信确定（延续 MAGI-2 Preview 的技术路线，参考 arXiv 2602.04870 / 2603.21986）。
- **16 步无 CFG 采样**：相比常规视频扩散几十步 + CFG 双前向，采样成本大幅降低。
- **vLLM-Omni day-0 支持**：8×B300 上把 routed experts 从 BF16 切到 NVFP4（FlashInfer），峰值显存 173.42 → 89.41 GiB，生成时间维持约 113 秒（vLLM 官方博客口径）。SGLang 亦宣布 day-0 支持（含 H200 / RTX PRO 6000 单卡推理方案）。

## 部署门槛

- 参考实现需 **8 张各约 240GB 显存的 GPU**：每卡驻留约 146GB transformer，峰值约 195GB；80GB / 141GB 卡无法容纳权重。
- 下载总量超 1TB（含 Qwen3.5-27B 文本编码器等组件）。面向有资金的实验室，非个人/工作室本地可跑。

## 许可（重要）

**MAGI Model Community License Agreement v1.0**——比 Preview 的 Apache-2.0 严格得多：

- 非商用免费：个人学习创作、非营利教学、学术研究、非营利开源项目。
- **任何营利性组织使用均需另行书面授权，包括内部评测**；对外托管服务同样需授权（联系 opensource@sand.ai）。
- **禁止用 MAGI-2 或其输出训练、微调、蒸馏其他模型**（未经书面许可）；MAGI-2 本身的微调/LoRA/量化衍生品仅限非商用。
- 再分发须保留 LICENSE 与 NOTICE、标注修改文件、衍生模型须注明基于 MAGI，接受方受同等约束。
- 文本编码器、Wan2.2 VAE、EAR VAE 不属本许可，按各自作者许可。

## 局限

- 硬件门槛：8×240GB 起步，消费级与多数租赁单节点均不可用。
- 开放权重最高 720p；1080p 仅托管版。
- 官方自述弱点：极高速运动偶发轨迹/连贯性瑕疵；中远景 2D 动画局部运动过滑；复杂声场的层次感与物理真实感不足。
- 供应商榜单成绩（Elo 1150.3）无独立第三方复现；技术报告未出。
- 权重版与托管版是否同一 checkpoint 无法从模型卡确认。

## Links

- Hugging Face：https://huggingface.co/sand-ai/MAGI-2
- GitHub：https://github.com/SandAI-org/MAGI-2
- 11-24 发布文（托管版架构与数据管线）：https://sand.ai/blog/magi-2/
- 视频解码器：https://huggingface.co/sand-ai/MAGI-2-TurboVAED
- 上一代研究版：MAGI-2 Preview（114B，Apache-2.0，见本站条目）
