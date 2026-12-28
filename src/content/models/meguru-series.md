---
name: "Meguru Series"
category: "language"
tasks: ["chat", "text-generation"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["ja"]
domains: []
role: "chat"
architecture: "hybrid"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "preview"
size_class: "1-10B"
params: "29M~6.08B"
context_length: "4096"
family: "Meguru"
base: ""
license: "MIT"
author: "alfredplpl"
updated: "2026-12-28"
published: "2026-12"
paper: ""
link: "https://huggingface.co/alfredplpl/Meguru-2-6B-A0.1B"
hf_id: ""
hf_collection: ""
collection_models: ["alfredplpl/Meguru-2-6B-A0.1B", "alfredplpl/Meguru-30M"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "alfredplpl 的日语 Looped Transformer 实验系列：Meguru-2-6B-A0.1B（6.08B，Looped MoE + 混合 SFT）与 Meguru-30M（29M 对话研究原型，6 物理层 ×10 循环 = 42 有效层）。权重与代码 MIT；均为预览级研究原型，评测有限。"
tags: ["alfredplpl", "meguru", "looped-transformer", "moe", "japanese", "research-prototype"]
---

## Overview

Meguru 是独立研究者 alfredplpl 发布的日语实验模型系列（2026-12），核心主题是**权重共享的 Looped Transformer**——用少量物理层多次循环模拟深层网络，以极低推理成本换取有效深度。系列现有两个成员，定位互补：

| 成员 | 发布 | 规模 | 定位 |
|---|---|---|---|
| `alfredplpl/Meguru-2-6B-A0.1B` | 2026-12-18 | 6.08B 总参数 | Looped Transformer × MoE 日语对话模型，预训练 + 混合 SFT |
| `alfredplpl/Meguru-30M` | 2026-12-23 | 29.1M 唯一参数 | 极小日语对话研究原型，验证循环架构在 CPU 上的可用性 |

两者权重与自定义代码均 MIT 许可，但作者明示均为**研究原型**：未做全面安全与质量评估，输出可能含事实错误、复读或不适当内容。

## 模型特点

### Meguru-2-6B-A0.1B

- **Looped MoE 架构**：共享核心 2 个 block，每个 block 含 1,280 个 expert（top-2 路由 + 共享 expert），推理时核心迭代 4 次。命名中的 "A0.1B" 暗示约 0.1B 级激活参数，但模型卡未给出官方激活参数量，未证实。
- **配置**：隐藏 768；GQA（Q 12 头 / KV 4 头）；词表 16,384；上下文 4,096 token。BF16 单文件 `model.safetensors` 约 12.16 GB。
- **自定义实现**：`ClimbMixForCausalLM`（`model_type: climbmix_looped_moe`），需 `trust_remote_code=True`；Transformers 解码路径不使用 KV cache，CPU 生成较慢。作者提供 CPU 推理 demo Space（`alfredplpl/meguru-cpu-demo`）。
- **评测（口径保守）**：JGLUE JCommonsenseQA validation 1,119 题四选一 0-shot 得 315/1,119 = 28.15%（自定义题型模板，非官方排行榜口径）；JamC-QA v1.0 test 仅完成 1,600/2,309 题，402 题正确 = 25.13%（部分完成，非全量分）。作者明确这些结果不保证一般日语能力、事实性与安全性，MT-Bench 及 JGLUE 其余任务未测。

### Meguru-30M

- **权重共享 Looped Transformer**：唯一参数 29,126,144；隐藏 512；物理 6 层 × 循环 10 次 = 42 有效层；上下文 512 token；词表 20,000。F32 权重约 111 MB，纯 CPU 可跑。
- **纯对话研究原型**：预训练于 ClimbMix-Ja（ODC-BY），再以 nu-dialogue/real-persona-chat（Yamashita et al., PACLIC 2023 / NLP 2024，CC BY-SA 4.0）做 SFT，6,115 优化器步。仅使用对话轮次并做角色 mask，未使用 persona 元数据。
- **非标准接口**：自定义 PyTorch 模型（`model_type: meguru_looped`），不走 Transformers AutoModel；`modeling_meguru.py` 内建 `chat()` 便捷函数。
- **作者明示局限**：可能复读文本、误解上下文、幻觉个人经历或产生不当输出；禁止用于识别或冒充真实说话人；未做全面安全与质量评测。

## 训练要点

- **2-6B 预训练**：第 2 epoch 使用日语 FineWiki 与 ClimbMix-Ja 各约 31.28 亿 token，合计 **6,255,428,860 token**；训练结束验证 loss 2.1271。数据修订版记录于随附 `manifest.json`。
- **2-6B 混合 SFT**：4 个数据集混合，仅对回答部分计损，多轮例子带完整历史：

  | 数据集 | 训练例 | 目标 token |
  |---|---:|---:|
  | `llm-jp/magpie-sft-v1.0` | 131,195 | 38,053,354 |
  | `llm-jp/AnswerCarefully` v3.0 + v2.2 | 14,967 | 1,341,189 |
  | `kanhatakeyama/AutoMultiTurnByCalm3-22B` | 116,944 | 40,199,574 |
  | `alfredplpl/japanese-magpie-sft-100k` | 98,985 | 13,044,880 |
  | **合计** | **362,091** | **92,638,997** |

  SFT 终步 18,304，验证 loss 1.6923。
- **30M**：ClimbMix-Ja 预训练 → RealPersonaChat SFT（6,115 步）；超参与预训练规模未在模型卡披露。

## 关键技术

- **循环权重共享**：30M 以 6 物理层 ×10 循环达到 42 有效层；2-6B 以 2 个 MoE 核心 block ×4 循环扩展有效深度。用循环次数换深度，是小参数对话模型在 CPU 上可行的关键。
- **大规模专家路由**：每 block 1,280 expert、top-2 激活并配共享 expert，总参数主要由专家表贡献（6.08B 中绝大部分为 expert 权重）。
- **数据透明与口径保守**：训练数据出处与 revision 写入 `manifest.json`；评测结果均标注自定义口径与完成度，不刷榜、不宣称官方分数。

## 许可与注意

模型权重与代码 MIT；训练所用数据集各归其许可（ClimbMix-Ja 为 ODC-BY，RealPersonaChat 为 CC BY-SA 4.0，SFT 混合集各随其原许可）。2-6B 发布权重经 BF16 舍入，FP32 加载不会还原已失落的下位比特。
