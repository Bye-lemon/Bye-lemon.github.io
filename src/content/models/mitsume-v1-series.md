---
name: "Mitsume v1 Series"
category: "language"
tasks: ["text-generation"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["ja"]
domains: []
role: "application"
architecture: "hybrid"
training_stage: ["pretrained", "distillation"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "9.95M (nano) / 27.6M (xsmall) / 47.7M (small) / 252.5M (medium)"
context_length: "128 chars"
family: "Mitsume (sizumita)"
base: ""
license: "Apache-2.0"
author: "Sumito Izumita"
updated: "2026-12-17"
published: "2026-12"
paper: ""
link: "https://huggingface.co/collections/sizumita/mitsume-v1"
hf_id: ""
hf_collection: "sizumita/mitsume-v1-6b1ca3bedfee51678d8102e6"
collection_models: ["sizumita/mitsume-v1-nano", "sizumita/mitsume-v1-xsmall", "sizumita/mitsume-v1-small", "sizumita/mitsume-v1-medium", "sizumita/mitsume-v1-nano-mlx", "sizumita/mitsume-v1-xsmall-mlx", "sizumita/mitsume-v1-small-mlx", "sizumita/mitsume-v1-medium-mlx"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "sizumita 的端侧日语假名-汉字神经 IME 家族：Self-Conditioned Semi-Markov CRF Pruner + 双向 CharLM，统一 Mozc+Sudachi 词典。AJIMEE Bench 200 项霸榜（medium 95.5% Acc@1 / CER 0.49% 全家第一），nano 9.95M 6.8ms M4。权重 Apache-2.0，配 Rust mitsume-engine。"
tags: ["japanese", "ime", "kana-kanji", "on-device", "crf", "charlm", "mozc", "sudachi"]
---

## Overview

Mitsume v1 是 sizumita（Sumito Izumita）2026-12 发布的**端侧日语假名-汉字转换（IME）神经网络模型家族**：给定假名（或罗马字）输入序列，输出汉字混合转换结果，全部本地运行、CPU 毫秒级延迟。家族共性架构为 **Self-Conditioned Semi-Markov CRF Pruner + 多层双向 CharLM 融合**，工作在统一的 **Mozc + Sudachi 词典 lattice** 上；通过 Rust 实现的 [`mitsume-engine`](https://github.com/sizumita/mitsume-engine)（ggml）在 macOS / Linux / Windows 上推理。4 个 FP16 尺寸（nano 9.95M → medium 252.5M）+ 4 个 Apple Silicon MLX 预量化版。权重 Apache-2.0。

200 项 [AJIMEE Bench](https://github.com/azooKey/AJIMEE-Bench)（`JWTD_v2/v1` 句级精确 Top-1）上**家族包揽前四**：medium **95.5%**（CER 0.49%）、small **91.0%**、xsmall / nano 均 **90.0%**；最佳外部对手 sweet-zenz-v1.2-small 89.0%、zenz-v2.5-medium 88.5%（后者 309.5M 参数更大）——medium 以更低参数领先 7 个百分点。

## 家族成员

| 模型 | 参数 | FP16 体积 | AJIMEE Acc@1 | CER | M4 p50 | Intel p50 |
|---|---:|---:|---:|---:|---:|---:|
| `mitsume-v1-nano` | 9.95M | 18.8 MB | 90.0% | 1.22% | 6.8 ms | 8.1 ms |
| `mitsume-v1-xsmall` | 27.6M | 50.9 MB | 90.0%（FP16 89.0%） | 1.33% | 10.7 ms | 13.7 ms |
| `mitsume-v1-small` | 47.7M | 83.5 MB | 91.0%（FP16 90.5%） | 1.09% | 18.3 ms | 21.9 ms |
| `mitsume-v1-medium` | 252.5M | 422.5 MB | **95.5%** | **0.49%** | 33.5 ms | 41.3 ms |

**medium**（旗舰，252.5M）：3 层 Transformer Pruner（`d_model=256`，4 heads，第 2 层 self-conditioned）+ 2 层 EdgeStack（`ffn=512`）+ INT8 hashed 词嵌入（`1,000,003 × 64`，65.0M）；前向/反向**独立** CharLM 各 12 层（`d_model=768`，12 heads，`ffn=3072`，左上下文 120 字符 / 反向 32 字符，共 181.6M）。面向桌面 CPU 与 Apple Silicon / GPU 主机的最高转换精度。

**small**（均衡，47.7M）：同构缩容——Pruner `d_model=192`（3.7M 神经 + 8.7M hashed `262,139 × 32`）+ **共享**双向 CharLM 10 层 `d_model=512`（35.4M）。桌面与边缘 CPU 的精度-内存平衡点。

**xsmall**（27.6M，50.9 MB）：介于 nano 与 small 之间的轻量档，90.0% Acc@1 / 10.7 ms，适合内存敏感场景。

**nano**（超紧凑，9.95M）：专门设计的微型架构而非简单缩容——**2-Band Adaptive Micro-Pruner**（94.8 万参数：2 层 `d_model=96` + EdgeStack `ffn=192` + INT8 hashed surface 表 `16,381 × 12` + 2-band 分解字符嵌入 `1,024×96` 头部 + `6,435×16→96` 低秩尾部）+ **Forward-Only Decoupled Apex CharLM**（900 万参数：6 层 `d_model=512`，`attn_map=[0,1,0,1,0,1]` 两块 GQA 注意力交替共享（8 Q / 2 KV heads），**6 个完全独立的 SwiGLU FFN**（`unique_ffn_dims`），RMSNorm，2-band adaptive tied embeddings）+ **Exact Tier-3 Fusion**（解耦 DAG 探索 `crf_weight=0.45` + Prefix-Trie 精确重排 `F_exact + 0.45·P_CRF`）。从 91M 双向 CharLM 教师迭代投影 rank-16 两阶段蒸馏。<20 MB、亚 7 ms，面向移动端/边缘。

**MLX 预量化版**（Apple Silicon）：`medium-mlx` INT4 189.6 MB（95.0%，较 FP16 仅 -0.5）、`small-mlx` INT8 55.4 MB（90.5%）、`xsmall-mlx` INT8 34.0 MB（89.0%）、`nano-mlx` INT8 12.5 MB（**90.0%，与 FP16 零精度损失**）。

## 模型特点

- **CRF 剪枝 + CharLM 融合的两段式架构**：词典 lattice 上的 Self-Conditioned Semi-Markov CRF Pruner 负责候选剪枝，多层双向 CharLM 提供长左上下文语言建模信号，精度与延迟解耦。
- **统一 Mozc + Sudachi 词典**：`lexicon.dict` 内存映射词典 lattice 由 Mozc（BSD-3-Clause）与 SudachiDict（Apache-2.0）构建，绑定在模型包内；附罗马字英文词表 `english.dat`。
- **个性化内建**：4 轴文体偏好（数字、英数全半角、符号全半角、固有计数词）、7 列最近输入历史、用户自定义词典、zero-copy `.mdict` 扩展词典。
- **跨平台端侧推理**：官方 `mitsume-engine`（Rust + ggml），同一权重在 Apple M4（SME2 / Metal FP16）与 Intel F16C 上结果一致（nano：90.0% / CER 1.22% 全平台相同）。
- **bundle 即模型**：`model.safetensors`（Pruner + CharLM 统一权重）+ `config.json` + `vocab.json` + `lexicon.dict` + `english.dat`，无独立服务依赖。

## 训练要点

- **训练数据**（随 collection 发布，`mitsume-v1-dataset`）：**194.4M** 日语假名-汉字转换三元组（128 字符左上下文）+ validation/test + **628K 时间 holdout**（2026-07-01 之后的新鲜数据，防泄漏）。数据集下载 157，为家族内最高。
- **nano 的蒸馏配方**（模型卡最详）：从 91M 双向 CharLM + 12.4M Pruner 教师做**迭代投影 rank-16 两阶段知识蒸馏**，损失组合 **Full-KL + Homophone Confusable Distillation（HCD，同音混淆蒸馏）+ Skew-KL + Span KD**；小型号同样体现蒸馏痕迹（家族表标注 FP16 与 MLX 差异即来自量化+蒸馏校准）。
- **评测协议**：`mitsume-ggml-eval` CPU 默认无损设置；628 项 AJIMEE v2 更难集上 nano 为 76.43% / CER 2.68%（模型卡如实标注）。

## 关键技术

- **Self-Conditioned Semi-Markov CRF Pruner**：中间层自条件化，把序列标注式的转换候选压缩与语言模型打分统一在一个可微结构里。
- **Decoupled Attention/FFN CharLM**（nano）：注意力块跨层共享、FFN 层完全独立的解耦设计，在 <10M 参数预算内保留语言建模容量——小模型上 90% Acc@1 的主要来源。
- **Exact Tier-3 Fusion**：DAG 探索与精确词典重排的代价加权（`0.45`）融合，保证小模型不丢词典级精确性。
- **INT8 hashed 词嵌入**：百万级词表哈希到定长嵌入，避免大词表嵌入主导参数量（medium 的 65M hashed 占 26%）。

## 局限

- 仅日语（假名-汉字转换 + 罗马字英文词表），无多语言能力。
- 128 字符左上下文，长文跨句依赖受 CharLM 上下文窗口限制。
- 依赖官方 `mitsume-engine`（ggml）推理，无 transformers/vLLM 加载路径；模型权重为自定义打包格式而非标准 HF 架构类。
- 无技术报告，训练细节主要来自各模型卡（nano 卡最详，xsmall 架构未单独披露）。
