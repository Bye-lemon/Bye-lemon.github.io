---
name: "Theta Series"
category: "generation"
tasks: ["embedding"]
modalities_in: []
modalities_out: ["embedding"]
languages: []
domains: []
role: "backbone"
architecture: "transformer"
training_stage: ["pretrained"]
access: "open-weights"
status: "stable"
size_class: "1-10B"
params: "0.20B / 0.91B / 3.17B"
context_length: ""
family: "Theta"
base: ""
license: "MIT"
author: "Weight Space Labs"
updated: "2026-12-09"
published: "2026-12-08"
paper: ""
link: "https://huggingface.co/collections/weightspacelabs/theta"
hf_id: ""
hf_collection: "weightspacelabs/theta"
collection_models: ["weightspacelabs/theta-3B", "weightspacelabs/theta-1B", "weightspacelabs/theta-200M", "weightspacelabs/theta-embeddings"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "首个直接在神经网络权重上预训练的基础模型（Weight Space Learning）：3 个 cVAE 尺寸（200M/1B/3.17B），从 3.2M+ HF 模型精选 50,000 个开放权重模型、170B weight tokens 训练。编码任意网络为 128-d 隐向量并解码回功能权重（2× 压缩），隐空间可梯度优化。theta-embeddings 为 gated。"
tags: ["weight-space-learning", "vae", "foundation-model", "meta-learning"]
---

## Overview

Theta 是 Weight Space Labs 发布的**首个直接在神经网络权重上预训练的基础模型**，将模型权重视为一种新的数据模态。类比 GPT-1 之于文本：Theta 之于权重——用无监督目标（cVAE 重建）在 50,000 个精选开放权重模型上预训练，将任意网络编码为紧凑隐空间表示，并可解码回功能权重。三个尺寸（Theta-200M / 1B / 3B）全部 MIT 协议。

## 系列成员

| 模型 | 参数量 | 训练精度 | Wall-clock (8×H100) |
| --- | --- | --- | --- |
| Theta-200M | 0.20B | bf16 | 1 d 7 h (248 GPU-h) |
| Theta-1B | 0.91B | bf16 | 4 d 11 h (856 GPU-h) |
| Theta-3B | 3.17B | fp8 | 9 d 11 h (1,819 GPU-h) |
| theta-embeddings | — | — | gated，模型卡不可访问 |

三个骨干均为 **cVAE**（条件变分自编码器），每个 256 维权值 token 压缩为 128 维隐向量（2× 压缩）。

## 模型特点

- **权重即模态**：与处理文本/图像/代码不同，Theta 直接编码和解码模型权重。每个权重矩阵按行（神经元）切分为 256 维权值 token，记录 [row, col] 位置。
- **Transformer 自编码器**：对称的 pre-norm encoder-decoder，窗口 2,048 token（= 524K 权重/窗口）。位置上使用 LAPE（Language-Augmented Positional Embedding）——将张量名称与 shape（如 `blocks.0.mlp.fc1.weight, (1536, 384)`）经文本编码器嵌入，兼作层嵌入与 shape 信息。
- **文本条件**：模型描述文本的 512-d 嵌入经 AdaLN 调制每个 decoder block；训练时 10% 概率丢弃（classifier-free guidance），使 decoder 也可无条件工作。
- **隐空间平滑可微**：与 Stable Diffusion/FLUX 的隐空间对图像的意义相同——Theta 的隐空间对神经网络具有相同性质：微小移动 = 有意义的网络变化，可用梯度在秒级单 GPU 上优化。
- **通用性**：训练集覆盖 2,345 种独立架构类别、55/57 个 HF pipeline 任务，跨文本（40%）/视觉（30%）/VLM（10%）/其他（20%）四域。

## 训练要点

- **数据**：从 HF 3.2M+ 模型中筛出 934K（safetensors + 参数数在元数据中），再经质量评分（流行度/原创性/影响力/文档四类十一信号）精选 50,000 个，均衡覆盖四域；≤3B 参数，约 170B weight tokens（~90 TB fp16）。
- **训练量**：80,000 步 × 1,024 窗口 × 2,048 token ≈ 168B token，约 1 epoch（无限数据 regime——每个模型约只见一次，训练损失≈泛化损失）。
- **优化器**：Muon（lr 2e-3）用于权重矩阵 + AdamW 用于其他参数，weight decay 0.1，cosine decay，2,000 warm-up。
- **Batch**：全局 1,024 窗口（2.1M token），窗口 2,048 token。
- **目标**：cVAE 重建 MSE + β·KL；β = 2e-4 / 3e-4 / 6e-4（200M/1B/3B），前 20K 步线性 ramp。
- **Scaling 发现**：等量算力下优先扩大模型尺寸 N 而非增加 token 数 D——200M 训 4× 长（≈1B 算力）仍低于 1B；D/N 比值（53~839）远高于 Chinchilla 的 ~20，暗示权重空间模型应优先 scale N。

## 关键技术

- **权重 tokenization**：每神经元行切 256 权重为 1 token。token 尺寸 256 是注意力内存与单 token 学习难度的平衡点；一个 ResNet-50 → ~100K token，Llama-3.2-1B → ~4.8M token。
- **LAPE**：用语言模型嵌入张量元数据（名称+shape），让 Theta 跨数千种命名规范识别层类型。
- **Permutation symmetry 隐式学习**：不像传统 weight-space 方法显式建模置换等变性，Theta 在 internet 规模下让每个模型仅见一次，让模型隐式学习对称性——与 CV 中旋转等变卷积在数据量增大时收益递减的规律一致。
- **隐空间优化（latent optimization）**：通过冻结 decoder 对隐向量做 Adam 优化，CIFAR-10 CNN 以 2.8× 更少的步数达到 66% 测试精度（2,674 步 vs Adam 的 7,582 步）；ResNet-50 重建后经 10 步隐空间精调 top-1 从 60.4% 升至 67.4%（原始 76.3%）。
- **模型嵌入**：50,000 训练模型的隐空间 t-SNE 投影显示同类自动聚集；最近邻同域率 94.3%（3B）、同族率 90.9%，高于原始权值 token 均值的 89.5%/86.0%。

## 备注

- theta-embeddings 模型卡在抓取时返回认证错误（gated），具体规格未证实。
- 训练数据、代码、模型 zoo 均已开放；Weight Space Labs + University of St.Gallen 合作。
