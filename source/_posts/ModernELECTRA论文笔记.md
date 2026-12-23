---
slug: post-20
title: >-
  《ModernELECTRA: Replaced-Token Detection with Boundary-Window Reconstruction
  for Compact Encoders that Classify and Embed》论文笔记
tags:
  - ELECTRA
  - DeBERTa
  - Encoder
  - Embedding
  - Pre-training
categories: 论文笔记
abstract: '【arXiv:2611.31495】 Mykhailo Shtopko, Ihor Stepanov, Dmytro Vodianytskyi, Oleksandr Lukashov. ModernELECTRA: Replaced-Token Detection with Boundary-Window Reconstruction for Compact Encoders that Classify and Embed.'
date: 2026-12-23 15:30:00
---
## Introduction

### Problem：RTD 编码器"分类强、检索瘫"的结构性缺口

ELECTRA 风格的 replaced-token detection（RTD）是预训练文本编码器里样本效率最高的目标之一。DeBERTaV3 这样的 RTD 模型在分类基准上长期强势：DeBERTaV3-base 的 GLUE 是 88.1，高于 BERT-base（84.7）和 RoBERTa-base（86.4）。

但同一批模型在 embedding 任务上是公认的事故现场：

- **BEIR 检索**：同样用 MS MARCO 微调成 DPR 式稠密检索器，DeBERTaV3-base 只有 20.2 nDCG@10，约为 BERT-base（38.9）和 ModernBERT-base（41.6）的一半；
- **MTEB English**：同样的对比微调流程，DeBERTaV3-base 平均 26.9，而同等规模的 BERT/RoBERTa/ModernBERT 在 45.0–49.1；
- **STS**：Rep et al. [2024] 发现 ELECTRA 句嵌入弱到社区"tacitly stopped"用它，且退化集中在判别器的**最后一层**。

原因出在目标函数本身。生成器提出的替换往往是语义近邻，判别器要在上下文里区分近义词——这正是它分类强的原因。但 RTD 对最后一层的要求是**每个 token 一比特**："原 token 还是被替换的"。没有任何损失要求最终隐状态保留"这个 token 是谁、它的邻居是什么"。MLM 则必须重建被遮 token 的身份，词汇与上下文内容因此留在最后一层——mean pooling 句嵌入依赖的恰恰是这些内容。

### Motivation：不重训架构，只补一个辅助任务

一个自然的想法是"把 MLM 加回判别器"。但这条路被反复证明走不通：He et al. [2023] 的 tug-of-war 动力学表明，共享 token embedding 时 MLM 与 RTD 梯度方向冲突；而 RTD 与 MLM 对**同一位置**的要求直接矛盾——RTD 要求被替换位置的隐状态"显得不合理"，MLM 要求同一状态重建出"原始 token"，且 MLM 需要 `[MASK]` 输入而 RTD 的输入里没有。

ModernELECTRA 的思路是：**保留 RTD 为主损失，加一个轻量辅助任务，专门把"邻域内容"塞回最后一层**。这个任务必须与 RTD 不抢同一表示、不在同一 forward 里对同一位置提矛盾要求。

### 一句话结论

ModernELECTRA 在 RTD 之上加 boundary-window reconstruction（每个 token 只由包含它的 3–12 token 窗口的两个边界状态插值重建），配冻结预训练生成器、温度课程与 512→8192 长度课程，训出 EdgeCoder-31M（英语 8 层，GLUE 86.0，超 Ettin-Enc-32m 的 83.5 与 MiniLM-L12 的 84.6）与 EdgeCoder-Multilingual-61M（46 语言 16 层，GLUE 85.1，超 2.3 倍大的 mmBERT-small），且两者在 MTEB 上追平同规模 MLM 编码器（51.1 / 50.4）——首次让 RTD 紧凑编码器同时"会分类、会嵌入"。配套的 FlashDeBERTa 内核让 8192 token 训练速度 ×10、显存 −93%。

## Methodology

### 1. 训练框架总览：冻结生成器 + 双损失

ModernELECTRA 训练一个判别器编码器 $D_\theta$，对抗一个**冻结的、单独预训练的 MLM 生成器 $G$**。训练完只发布判别器。

![](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2611.31495/fig1.jpg)

图 1：ModernELECTRA 的一个训练步。冻结生成器按温度 $T(s)$ 采样替换；判别器对 corrupted 序列做逐 token RTD；同时每个 token 由随机采样窗口的两个边界状态按相对偏移线性插值重建其 clean 身份。总损失 $\mathcal{L} = \mathcal{L}_{RTD} + \lambda \mathcal{L}_{win}$，$\lambda = 0.003$。

与原始 ELECTRA 的联合训练不同，生成器先单独训完再冻结（沿用 Fast-ELECTRA [Dong et al., 2024] 的思路），带来三个实际好处：

1. 替换难度由温度 $T$ 显式控制，而非生成器自己的训练动力学；
2. 生成器前向无梯度、跑在大的 "superbatch" 上，成本只是判别器步的一小部分；
3. 生成器尺寸可独立选：取判别器深度的 1/2（英语 4 vs 8 层，多语 8 vs 16 层），在 Clark et al. [2020] 建议的 1/4–1/2 区间内。

骨干是 DeBERTa-v2/v3 编码器：解耦相对注意力（c2p + p2c、共享 key 投影、512 个对数位置桶、相对 embedding 上加 LayerNorm）、无绝对位置 embedding、factorized token embedding（128 维词表 + 线性投影）。英语模型非 embedding 参数仅 14.2M，多语 28.4M——参数预算大头都留给 Transformer 层。

### 2. Hard-negative 温度课程

训练早期判别器需要容易的噪声替换，后期需要逼真的。采样温度按对数 schedule 下降（Phase 1 内）：

$$
T(s) = T_0 - c\ln\left(1 + \frac{s}{s_0}\right), \quad T_0 = 1.5,\ c = 0.1
$$

$s_0$ 约 460（英语）/ 660（多语）步，大部分下降发生在训练最初几个百分点。Phase 2 温度固定在 Phase 1 末值（0.9 / 0.93）。为了让 RTD 诊断曲线可比，所有诊断都在固定 $T=1$ 的独立 corrupted 副本上计算。

### 3. Boundary-window reconstruction：补回最后一层的邻域信息

核心创新。对每个非 padding、非特殊 token 的位置 $i$：

**窗口采样**：从 $[w_{min}, w_{max}] = [3, 12]$ 均匀采宽度 $w$，再均匀采左边界 $l \in \{i-w+2, \dots, i-1\}$，使 $i$ 严格落在窗口 $[l, r=l+w-1]$ 内部。目标自身的隐状态**绝不使用**。

宽度范围是经验选定的：太短任务太容易被 window head 过拟合；太长信号没用；单一固定宽度则泛化差——训练与推理时目标-边界距离稍有偏差重建质量就骤降。所以每个 token 都独立采样宽度与偏移，让每个边界状态都被训练去编码距离 1 到 $w_{max}-2=10$ 的全部邻居。

**边界插值**：两个边界状态按目标在窗口内的相对偏移线性插值，

$$
\alpha_i = \frac{i-l}{w-1}, \qquad \mathbf{b}_i = \mathrm{LN}\big((1-\alpha_i)\,\mathbf{h}_l + \alpha_i\,\mathbf{h}_r\big)
$$

不加位置 embedding：相对位置信息只通过 $\alpha_i$ 进入，因此边界状态自己必须编码"哪些 token 在哪些距离上"。

**经生成器解码**：$\mathbf{b}_i$ 过一个可训练 FFN $\phi$（$d \to 4d \to d$），再用**冻结生成器的 LM transform** $\tau_G$ 投影到 128 维 factorized embedding 空间，对**判别器自己的**词表 $E_D$ 与可训练词表 bias $\beta$ 取 softmax：

$$
p_\theta(\cdot \mid \mathbf{b}_i) = \mathrm{softmax}\big(E_D\,\tau_G(\phi(\mathbf{b}_i)) + \beta\big), \qquad \mathcal{L}_{win} = -\frac{1}{|\mathcal{W}|}\sum_{i\in\mathcal{W}} \log p_\theta(x_i \mid \mathbf{b}_i)
$$

目标 $x_i$ 始终是 **clean 原 token**，即使该位置被替换过——边界必须"看穿"corruption，这与 RTD"检测替换"恰好互补。

这个设计避开了 MLM+RTD 直接混合的两个冲突：token 永远不从自身状态重建（不抢同一位置）、与 RTD 共用同一次 corrupted 输入的 forward（不需要 `[MASK]`）。辅助头极便宜：$\phi$ 1.18M + $\beta$ 0.13–0.25M，且复用生成器 transform；训完连同 RTD head 一起丢弃，**推理零开销**。

### 4. 总损失与 $\lambda$ 的权衡

$$
\mathcal{L} = \mathcal{L}_{RTD} + \lambda\,\mathcal{L}_{win}, \quad \lambda = 0.003
$$

两个目标方向相反：增大 $\lambda$ 削弱 RTD、GLUE 降 MTEB 升；减小则反。$\lambda = 0.003$ 是"保住 RTD 大部分 GLUE 优势、又避免纯 RTD 判别器嵌入质量崩盘"的工作点。此时 RTD 仍是主信号，window loss 只是最后一层内容的正则项。

### 5. 数据：三阶段长度课程

英语语料约 1.0T token、14 个源；多语语料 46 语言约 1.1T token（英语部分整体并入）。按估计 token 长度（$\lfloor$字符数/3$\rfloor$，故意高估以免密文被截断）路由到三个阶段：512 → 2048 → 8192，文档级不相交。

有意思的机制是 **overflow cascade**：某阶段预算耗尽后，路由到该阶段的长文档被切成不超过下一级长度的 chunk 降级使用（chunk 须长于目标长度一半）。长文档因此在长阶段预算用完后仍贡献短上下文训练。Stage 3 被法律、论文、PDF、书籍等天然长文档源主导。

多语配比：英语占 Stage 1 的 47.5%（知识/代码主要载体），降至 Stage 3 的 29.8%；非英语按可用量平方根温度采样，拉大小语种差距；小语种仅在 Stage 1 内最多重复 2–5 次，Stage 2/3 不重复。

### 6. 训练配方

两个模型同框架：Phase 1 在 512 token 上训练（约占判别器 token 的 90%），Phase 2 续训长文档并退火。

- **英语 EdgeCoder-31M**：8×RTX PRO 6000 Blackwell 96GB，FSDP2，bf16 + TF32，StableAdamW（无梯度裁剪），WSD schedule。Phase 1 判别器 185k 步、902B token 一遍过；Phase 2 先 Stage 2（2048）再 Stage 3（8192）连续两个子阶段。
- **多语 EdgeCoder-Multilingual-61M**：8×H100。Phase 1 常数学习率 200k 步、1.01T token（把唯一的 decay 留给 Phase 2）；Phase 2 是单一 mixed decay run（20% Stage 1 / 52.3% Stage 2 / 27.8% Stage 3，10k 步 71.2B token）。
- **Chunked generator attention**：冻结生成器只在 ≤512 token 上训练过，长序列上直接退化。解法是给它块对角注意力（独立 512-token 段一次前向），判别器仍全序列注意力。 corruption 只需要局部可信替换，512 上下文足够。
- 全链路 **unpadded 计算**：编码器只跑真实 token，padding 仅影响每 batch 真实 token 数。

### 7. FlashDeBERTa：让 8192 token 训 DeBERTa 成为可选项

DeBERTa 注意力分三项：$s_{ij} = q_i^\top k_j + C_{i,\sigma(i,j)} + P_{j,\sigma(i,j)}$。参考实现把 $C$、$P$ gather 成两个稠密 $n \times n$ 矩阵，无法直接用 FlashAttention 这类只接受 Q/K/V 的融合内核。

FlashDeBERTa 的做法：$C$、$P$ 作为普通矩阵乘计算（每 token 一行、每位置桶一列，大小随序列长度**线性**增长），Triton kernel 按 Q/K tile 处理注意力，每 tile 现场算 content score、查 $C$、$P$ 对应项、更新 running softmax，全程不存 $n \times n$ 张量。位置桶 $\sigma(i,j)$ 从小表查得，对数桶不逐对重算。反向同样逐 tile 重算；位置分数梯度按距离累加（每 (token, distance) 单写者，无原子操作），再用 one-hot 矩阵映回位置桶。无 padding batch 直接拼真实 token，半 padding batch 约快 2 倍。

![](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2611.31495/fig2.jpg)

图 2：FlashDeBERTa 对照 transformers 参考实现（DeBERTa-v3-base，batch 4，BF16，L4）。前向加速从 128 token 的 1.4× 到 4096 的 10.2×，显存省 26%→93%；前向+反向 2048 token 加速 9.8×。参考实现 8192（前向）/ 4096（训练）直接 OOM，FlashDeBERTa 8192 token 训练仅 12GB。

## Experiments

### GLUE：RTD 优势的延续

EdgeCoder-31M 拿 86.0 GLUE，高于同尺寸的 Ettin-Enc-32m（83.5）、MiniLM-L12（84.6）、BERT-base（84.7），仅比两倍参数量的 Ettin-Enc-68m（87.2）低 1.2 分。最大增幅在 CoLA（+7.5）与 RTE（+8.0）——RTD 编码器的传统强项。EdgeCoder-Multilingual-61M 拿 85.1，反超 2.3 倍大的 mmBERT-small（84.7）；尽管一半以上训练量给了其他语言，与英语模型的差距只有 0.9 分。

### MTEB：RTD 嵌入缺口的首次补上

统一协议：MS MARCO 上单次对比微调（InfoNCE + in-batch negatives + 难负例，scale 20），评 MTEB English v2（41 任务）。

EdgeCoder-31M 拿 51.1，与 MLM 同尺寸编码器持平：Ettin-Enc-32m 50.9、BERT-small 51.1、MiniLM-L12 51.3。检索类 38.6 nDCG@10 落在 38.1–39.7 区间内——**这是纯 RTD 判别器此前崩盘的地方**。多语版 50.4，优于 Multilingual MiniLM（48.9）与 mDistilBERT（49.4），比 2.3 倍大的 mmBERT-small（52.1）低 1.7。

MTEB Multilingual（131 任务）平均 43.8 落后三个基线（47.1–50.7），差距几乎全来自 bitext mining（25.0 vs 37.2–50.5）与 reranking（54.5 vs 62.2–66.1）：这两项覆盖大量模型没见过的语言（基线覆盖 100+/1800+ 语言），且 bitext 依赖跨语对齐，而微调用的 MS MARCO 只有英语。

### XTREME：覆盖语言内的竞争力

46 语言语料覆盖 XTREME 40 语言中的 26 个。在这 26 个上平均 67.8，优于 1.9–2.3 倍大的 Multilingual MiniLM（67.3）与 mDistilBERT（57.7），比 mmBERT-small（70.0）低 2.2。放到全部 40 语言降到 62.7——16 个未见过语言（含泰语、泰米尔语、缅甸语等全新文字系统）token 级任务（WikiANN/UDPOS）崩掉，属预期行为。

### 局限

作者自己点明的关键缺口：**没有受控消融**。同数据上训"无 window loss"的判别器超出预算，所以"ModernELECTRA 补上 RTD 嵌入缺口"的证据是间接的——既有文献记录的 RTD 失败 vs. 本文两模型的 MTEB 结果。作者把小规模受控消融（window 权重、宽度范围、插值 vs. 拼接边界）列为最重要的后续工作。其次 MTEB/XTREME 均单次运行，GLUE/MTEB 基线数字转引自 Ettin/mmBERT 论文，零点几分的差异不宜过度解读；多语 Phase 2 单一混合 decay run 的效果也未与尺寸、数据解耦。

## 个人评价

问题选得准。RTD 嵌入缺口是社区里"人人知道、无人解决"的问题，且根因分析（最后一层只被要求输出一比特）清晰、有文献交叉验证。boundary-window reconstruction 是个漂亮的最小干预：不碰架构、不碰推理成本、一个超参 $\lambda$ 控权衡，把"邻域内容必须留在最后一层"直接写进损失。窗口采样（每 token 独立采宽度与偏移）和"目标不看自己"两个细节决定了它不与 RTD 抢同一表示——这是相对 MLM+RTD 混合失败的实质进步。

工程含金量同样高：FlashDeBERTa 把 DeBERTa 的解耦注意力搬进 FlashAttention 范式（$n \times n$ 张量→线性增长的 $C$/$P$ 矩阵 + tile 查表），长上下文训练从"不可能"变"比参考实现快 10 倍"，且直接加载旧 checkpoint；数据侧的 overflow cascade、字符级长度路由、平方根语言采样都是低成本高收益的实操细节。

主要保留意见在证据强度：核心主张缺受控消融，GLUE 与 MTEB 的双优是"配方整体有效"的佐证，而非"boundary-window reconstruction 是关键"的直接证明。窗口任务与 MLM 的边界情形（SpanBERT 的 SBO 只作用于 masked span、用学习的位置 embedding；本文作用于全 token、用线性插值、在 corrupted 序列上）区分得干净，但宽度假设 3–12 的敏感性和 $\lambda$ 的迁移性都还是开放问题。

如果你在做 RAG 检索、GLiNER/GLiClass 类轻量抽取或端上 embedding，这篇值得精读：它给出了一个有竞争力的 31M/61M 编码器选型，以及一条"RTD 分类质量 + MLM 级嵌入质量"兼得的预训练路径。
