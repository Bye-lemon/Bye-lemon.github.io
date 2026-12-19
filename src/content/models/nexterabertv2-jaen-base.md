---
name: "NexteraBERTv2-JaEn-base"
category: "language"
tasks: ["fill-mask", "classification"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["ja", "en"]
domains: []
role: "backbone"
architecture: "hybrid"
training_stage: ["pretrained"]
access: "open-weights"
status: "stable"
size_class: "<1B"
params: "164.5M（90.1M 非嵌入）"
context_length: "65,536"
family: "NexteraBERT"
base: ""
license: "MIT"
author: "RikkaBotan"
updated: "2026-12-19"
published: "2026-12"
paper: ""
link: "https://huggingface.co/RikkaBotan/NexteraBERTv2-JaEn-base"
hf_id: "RikkaBotan/NexteraBERTv2-JaEn-base"
collection_models: []
downloads: 84
likes: 0
hf_last_modified: "2026-12-19T02:38:30.000Z"
note: "日英双语快速长上下文双向编码器：20 块混合 token mixer（9 MultiheadLily 液态网络 + 6 滑窗注意力 + 3 全注意力 SSSMax + 2 BGM2S 状态空间），GQA 12/6，MUDD 跳跃连接。MLM 预训练 145.5B token（日英混合语料）。JGLUE 11 任务均值 89.65，接近 2 倍参数量的 ModernBERT-Ja-310M；H200 上 1,024 token 输入吞吐 1,392K token/s。MIT。独立研究者作品。"
tags: ["encoder", "bert", "japanese", "english", "liquid-neural-network", "state-space", "hybrid-mixer", "long-context", "mlm", "mit"]
---

# NexteraBERTv2-JaEn-base

## Overview

NexteraBERT v2 是独立研究者 RikkaBotan 的日英双语快速长上下文双向编码器。base 版 164.5M 参数，MLM 预训练于 145.5B token。架构核心：20 个块各配 token mixer 与 squared-ReLU MLP，mixer 为**四种混合**——9 块 MultiheadLily（液态神经网络衍生，线性复杂度）、6 块滑窗注意力（窗口 256）、3 块全注意力（SSSMax 稳定可扩展 softmax）、2 块 BGM2S（双向分组查询状态空间，线性复杂度）。全注意力与 BGM2S 均用 GQA（12 query / 6 KV 头），MUDD 跳跃连接跨块传递早期输出。MIT 许可。

## 模型特点

- **混合 token mixer**：9 MultiheadLily（输入依赖门控液态 mixer，核宽 7，线性复杂度）+ 6 滑窗注意力（窗 256）+ 3 全注意力（SSSMax，按 key 数量缩放 logits 保持长输入选择性）+ 2 BGM2S（双向 GQA 状态空间 mixer，线性复杂度）。
- **规模**：20 块 / width 768 / MLP 1,728；164.5M 参数（90.1M 非嵌入）；词表 96,896（ku-nlp/deberta-v3-base-japanese 分词器）。
- **MUDD 跳跃连接**：块 13、15、18、20 后接跨块跳跃，改善梯度流与特征复用。
- **RoPE**：全注意力 base 100,000，滑窗注意力 base 10,000。
- **家族**：extratiny 31.5M / tiny 52.1M / small 85.8M / base 164.5M，同架构缩放。
- **下游变体**：JGLUE 系列微调模型（jcomqa / jcola / jnli / jsick / jsnli / kurte / jsts / livedoor / toxicity / marc_ja / wrime）、日语句向量模型 NexteraBERTv2-JaEn-base-msmarco-ja（日译 MS MARCO 对比微调）。

## 训练要点

- **MLM**：80/10/10 替换；Phase 1 132.5B token（≤1,024 token，masking 率 50%→20% 线性退火），Phase 2 13B token（≤8,192 token，masking 20%，40% 步数混入短上下文 batch）。
- **语料**（145.5B token 合计）：FineWeb-2 Edu Japanese 35B、FineWeb2-HQ（日）24B、FineWiki（日）2.5B、KAKEN 1B、Ultra-FineWeb-L1 35B、DCLM-Edu 25B、UltraData-Code-L3 10B。
- **优化**：AdamW β=(0.9, 0.95)，weight decay 0.1，grad clip 1.0；peak lr 1e-3（Phase 1）/ 1e-4（Phase 2）；bf16。

## 关键技术

- **MultiheadLily**：液态时变网络（liquid time-constant networks）衍生的输入依赖门控 mixer，序列长度线性复杂度。
- **SSSMax**：按 key 数缩放注意力 logits，长输入下保持注意力选择性，替代标准 softmax。
- **BGM2S**：双向分组查询状态空间 mixer，线性复杂度长程依赖。
- **异构混合**：以固定比例组合线性复杂度 mixer 与精确注意力，在速度与长上下文质量间取平衡。

## 评估

- **JGLUE 11 任务均值 89.65**（5-fold CV）：JNLI 92.03、JSNLI 94.15、Livedoor 98.48、MARC-ja 96.18；与两倍参数量的 ModernBERT-Ja-310M（90.16）接近，显著高于同量级 ModernBERT-Ja-130M（89.28）。
- **JMTEB v2**（28 任务，经日译 MS MARCO 对比微调后）：分类 58.49 / 聚类 44.89 / 重排 69.34 / 检索 59.38 / STS 81.70；类型均值 62.76，任务均值 60.98。同规模中最优，略低于 ModernBERT-Ja-310M（63.08）。
- **吞吐**（H200 NVL，torch.compile bf16，batch 65,536 token）：1,024 token 输入 1,392K token/s，8,192 输入 1,128K，65,536 输入 471K。

## 局限

- 预训练编码器，非句向量模型——检索/相似度需用 msmarco-ja 变体或自行微调。
- 仅日英双语；其他语言未覆盖。
- 需 `trust_remote_code=True`；自定义架构的推理框架支持面窄于标准 BERT。
- 独立研究者维护，长期维护性未证实。

## Links

- Hugging Face：https://huggingface.co/RikkaBotan/NexteraBERTv2-JaEn-base
- GGUF 量化：https://huggingface.co/RikkaBotan/NexteraBERTv2-JaEn-base-gguf
- 推理代码（ggml）：https://github.com/Rikka-Botan/NexteraBERTv2.cpp
- 句向量变体：https://huggingface.co/RikkaBotan/NexteraBERTv2-JaEn-base-msmarco-ja
