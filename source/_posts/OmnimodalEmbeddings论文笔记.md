---
slug: post-29
title: "《From Fragmentation to Fusion: A Survey and Roadmap for Omnimodal Embeddings》论文笔记"
tags:
  - embedding
  - multimodal
  - retrieval
  - survey
categories: 论文笔记
abbrlink: 46029
date: 2026-12-23 18:20:00
---

# 全模态嵌入：从碎片化到融合——综述与路线图

**arXiv:** [2611.00172](https://arxiv.org/abs/2611.00172)

> [!note]
> 这篇综述在 2026 年 10 月末进入我的收藏，当时我正在整理 embedding 与检索方向的资料。它回答的问题很大：文本、图像、视频、音频、3D、图、表格、时间序列各自的 embedding 研究能否收敛到**一套统一的框架**？作者的答案是可以，并给出了一条从 transformation 到 alignment 再到 joint fusion 的清晰路线图。正文 50+ 页，覆盖 600+ 文献，是近期我读到的视野最完整的 embedding 综述。图多表多，我把最核心的 Figure 1（研究地图）和 Figure 2（嵌入模型解剖图）配在文中。

![Figure 1: omnimodal embedding 研究地图](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2611.00172/fig1.jpg)

## Introduction

### Problem

Embedding 研究按模态分裂成孤岛：文本有 MTEB，视觉有 MIEB，音频有 SUPERB，图有 OGB，表格有 TEmBed…… 每个模态有自己的数据单元、编码器、训练目标和基准。调查也是碎片化的——既有综述大多只覆盖一两个模态。结果：没有人知道一个"全模态 embedding 模型"应该长什么样，甚至无法判断某篇论文声称的"多模态统一"到底算不算数。

### Motivation

三个驱动力让"收敛"不再只是口号：

1. **对比学习的通用化**：InfoNCE / SigLIP 配方可以不加本质修改地移植到任意模态对（CLIP → CLIP4Clip → CLAP → ULIP → TS-CLIP……），"paired data + 双塔"成了跨模态的标准接口。
2. **Transformer 作为通用骨架**：同一个序列模型接管了从像素到波形到点云的各种 token 流，模态之间的差异被压缩为 tokenizer 的前端差异。
3. **粒度上移**：embedding 的表示对象从"一句话 / 一张图"上移到了"一份文档 / 一个包"，单位本身的边界变得模态无关。

### 一句话结论

跨模态嵌入研究正在收敛。三条统一路径——**transformation**（转换输入格式）、**alignment**（共享度量空间）、**joint fusion**（融合期内交互）——按交互深度递进，其中 joint fusion 是作者论证的终点；用 3C 透镜（coverage → comparability → compositionality）可以严格检验任何"统一"声称，而当前所有系统的 C3（组合性）证据几乎为零。

## 分析透镜：Intersection, Difference, Reuse

作者的解剖工具是一把三刃刀，贯穿全文：

- **Intersection（交集）**：所有模态共享的东西——对比目标、Transformer 骨架、patch/token 聚合、相似度度量。收敛就发生在这一轴。
- **Difference（差异）**：每个模态必须保有的独特结构——文本的组合性、视觉的空间拓扑、音频的因子叠加、图的非欧几何、表格的网格语义、时间序列的幅度语义。
- **Reuse（复用）**：一个模态打磨成熟的技术被移植到另一个模态——这正是 Part IV 的核心主张。

嵌入模型被分解为五个组件：**data unit/tokenization → encoder architecture → aggregation（表示对象）→ training objective → evaluation paradigm**。评测任何一个"统一"声称，就是看这五个组件里哪些真正共享了。

![Figure 2: 嵌入模型的解剖——五组件分解](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2611.00172/fig2.jpg)

## 收敛的证据（Part II）

### 训练目标：通用语

四类目标族覆盖几乎所有模态：

| 目标族 | 代表 | 跨模态不变量 |
|---|---|---|
| Contrastive | InfoNCE、SigLIP sigmoid loss | paired positives + in-batch negatives |
| Reconstructive | MLM、MAE、masked feature prediction | 掩码什么、预测什么的差异 |
| Generative | 下一 token / patch 预测 | LM 生态复用 |
| Hybrid | 多目标加权 | 配方工程 |

Pretrain–finetune 配方同样跨模态复用：先自监督预训练，再用对比损失把表示对齐到下游检索。

### 架构：通用编码器

Transformer 是默认骨架；模态特定架构（CNN、点云网络、图网络）被降为**归纳偏置**注入 tokenizer 或 early layers。SSM / linear attention 是被认真讨论的替补，但在embedding 场景尚未取代 Transformer。共享骨干（Meta-Transformer、4M-21、OneLLM）证明了参数复用可行，但**参数共享 ≠ 表示空间共享**。

### 数据与表示对象：粒度上移

从单句 / 单图 → 文档 / 包 / 多轮对话。粒度上移部分可逆（指令条件化、late interaction），但不可逆的部分是任务真实需求。

## 三条统一路径（Part III）

作者用 **3C 透镜**给每条路径打分：

- **C1 Coverage**：能编码哪些模态？
- **C2 Comparability**：分别编码的模态能否在同一度量空间匹配？
- **C3 Compositionality**：融合表示是否真正依赖所有输入（而非简单求和）？

### Path 1: Transformation——转换即覆盖

把非原生输入转换成某个成熟编码器能处理的格式：

- **Rendering 为图像**：PIXEL / CLIPPO（文本→像素）、ColPali / Pix2Struct（文档截图语义即布局）、PointCLIP（点云→深度图）、GAF/MTF（时间序列→图）。成功条件是"二维投影是否保留了任务真正查询的结构"。文档类模态截图即语义，transform 大放异彩；图拓扑和数值幅度被压扁就失败。
- **Serialization 为文本**：LLMTime、PromptCast、Talk-like-a-Graph、TableRAG。一维线性化必然丢失原生结构——图的拓扑、表的网格几何、序列的多通道结构。
- **离散 token**：VQ-VAE、SoundStream/EnCodec、Chronos、TOTEM。借 LM 的接口，但依赖"存在自然重复单元"这一前提条件（音素有，任意连续信号未必有）。

Transformation 提供 C1，但不保证 C2 和 C3。代价是结构损失。

### Path 2: Cross-Modal Alignment——度量空间缝合

CLIP 配方（双塔 + 对比损失 + web-scale 配对语料）被原封不动移植到视频、音频、3D、医学、分子、时间序列。对齐的扩展靠 **hub-and-spoke**：所有模态对齐到一个枢纽（ImageBind 用图像、LanguageBind 用文本），避免两两重训。轻量做法是"缝合"：在冻结编码器上做 post-hoc 对齐（relative representations、ASIF、C-MCR、model stitching）。

天花板是 **modality gap**：即使训练后，不同模态的嵌入仍占据空间中分离的锥（cone effect + 初始化独立 + 信息不对称）。混合模态检索、跨模态互换场景下这会变成硬伤。缓解：I0T、C³、jina-embeddings-v5-omni 的 locked-tower、GR-CLIP 的 post-hoc centering。

值得注意：**MLLM 时代 alignment 并未过时**——Omni-Embed-Nemotron 报告音频-视频检索上，分开编码反而胜过自家 token 交错融合。

### Path 3: Multimodal Joint Fusion——作者倡导的终点

关键论证：**fusion 是 alignment 的严格推广**——双塔对齐模型就是把交互项设为零的 fusion 模型。反过来说，暴露交互只能增加信息。一个 joint embedding 模型有两种工作模式：多模态输入 → 融合；单模态输入 → 退化为更强的单模态编码器（E5-V 已验证）。

但要成为可靠的终点，必须满足五个设计准则：

1. **保留模态专属接口与参数**，防 gradient competition 与 modality collapse（VLMo 的 Mixture-of-Modality-Experts 路线）。
2. **融合要晚、交互要有界**——浅层混流会把模态结构平均掉；用压缩 projector / attention bottleneck 控制二次成本。
3. **为组合而融合，不只是共识**——融合表示必须严格超过最强单模态编码器与 score/vector-addition 基线（即 $\Delta_{\text{comp}} > 0$）。
4. **审计并强制 unimodal 模式**——联合训练几乎必然在单模态任务上负迁移（MM-Embed、Qwen3-VL-Embedding 都有文本检索退化），必须主动维护。
5. **缺失流与灵活读出是一等公民设计选择**——缺模态时的 fallback 策略、跨粒度读出都要显式定义。

## 评估：测不出就建不成（Part IV 之一）

既有基准是孤岛，只验证 C1 和 C2，几乎没人测 C3。组合性诊断（Winoground、SugarCrepe）只覆盖图文双模态。作者提出统一的 omnimodal benchmark 规格：

- 8 模态 × 单模态 / 跨模态检索 / 多模态融合任务三族；
- 冻结编码器 + 固定预算 probe 的统一协议；
- **组合增益**作为 C3 的可操作指标：

$$\Delta_{\text{comp}} = \text{Perf}\big(f_\theta(x_1,\ldots,x_k)\big) - \max\left\{ \max_{S \subsetneq \{1,\ldots,k\}} \text{Perf}\big(f_\theta(x_S)\big),\ \text{Perf}\Big(\sum_i w_i f_\theta(x_i)\Big),\ \text{Perf}\Big(\sum_i v_i s_i\Big) \right\}$$

只有 $\Delta_{\text{comp}} > 0$ 才配拿 C3 学分。截至 2026 年 9 月，作者审查的所有系统里 C3 证据几乎全部缺失，且仅有的强结果也只限于两个模态。统一基准自身的难点：融合数据标注贵且不可发布、多模态分数存在单模态捷径、静态快照快速过期、评测算力成本随模态爆炸。

## Frontier：跨模态授粉蓝图

作者给出一张"方法源模态 → 目标模态 → 预期收益"的机会地图，每个转移都带前提条件检验：

- **文本的 instruction tuning → 音频 / 时间序列**：一个接受指令的编码器（"按说话人身份嵌入，丢弃内容"）可以替掉音频的 per-factor 编码器全家桶。
- **音频的 codec 离散化 → 代码 / 时间序列**：神经音频码本的"学习语义码本"思路可移植——前提是被目标信号上存在稳定重复单元。
- **图的结构建模 → 文本 / 代码**：命名表示单元与关系目标后再比架构。
- **时间序列的连续时间索引 → 视频 / 动态图**：任何模态都在长出时间轴，连续时间嵌入机制可整体出口。
- **音频的因子台账 → 视觉 / 文本**："这个 embedding 不含 X"应该成为可审计属性（suppression 攻击 + 效用评测）。

## 局限

作者自己列得很诚实：

1. **C3 主张未证实**：joint fusion 优于 alignment 在容量受限时只是假设，$\Delta_{\text{comp}}$ 在大多数模态上从未被测量。
2. **统一基准不存在**：没有它，"收敛"的实证部分只能是叙事而非测量。
3. **跨模态移植的前提条件检验困难**：reuse 轴的每个转移都依赖目标模态满足前提（如稳定重复单元），文中多为提议而非已验证实验。
4. **覆盖偏置**：正文承认对 medical / embodied / 部分科学模态的覆盖依赖附录 cheat sheet，深度不均。

## 个人评价

这篇综述的价值不在信息汇总——单模态里程碑任何人都能列——而在**给出了可操作的判别工具**。3C 透镜 + 五组件分解 + $\Delta_{\text{comp}}$ 公式，让"这个模型是不是真统一"从口水战变成可以逐项打分的检查表。Table 11/12 对现有系统逐一打分（全部 C3 缺失或仅两模态部分成立）尤其锋利，几乎是公开处刑。

作者立场鲜明地押注 joint fusion 是终点，论证（fusion 严格推广 alignment）逻辑干净。但读的时候要保留一个清醒认识：押注终点是综述作者的权利，而他们的诚实之处在于反复强调这仍是 hypothesis——容量受限、数据配比、模态失衡每一个都能在实践中打破"fusion 弱支配"的结论。MM-Embed 和 Qwen3-VL-Embedding 的单模态退化就是活例证。

对我们做 embedding 选型的人，直接的行动项有三个。其一，凡是看到"omni"字样的新模型，先查它有没有 $\Delta_{\text{comp}}$ 证据，没有就按 alignment 对待。其二，混合模态语料检索（文本 / 图像 / 图文文档混排）正成为生产场景，modality gap 的 post-hoc centering（GR-CLIP 路线）是目前最便宜的对策。其三，跨模态授粉那张表值得收藏——instruction-conditioned embedding 进音频 / 时序几乎确定是未来两年的热点。
