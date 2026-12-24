---
slug: post-43
title: "《Stealing Reasoning Traces from Proprietary LLM APIs》论文笔记"
tags:
  - Security
  - LLM API
  - Reasoning Models
  - Prompt Injection
  - Privacy
categories: 论文笔记
date: 2026-12-24 21:00:00
---

## Introduction

### Problem：provider 把推理 trace 加密后甩给客户端存储，引入架构级漏洞

前沿模型（Claude、GPT、Gemini）不再返回明文 chain-of-thought，而是返回一个加密的 thinking block（AEAD envelope），客户端必须在后续每次请求中把它传回。这种无状态设计省掉了服务端存储，但要求加密 blob 在**会话、用户、甚至模型之间可携带**。本文利用这个兼容性构造可扩展的"解密越狱"。

### 攻击核心：跨模型兼容性 = 免费的解密 oracle

安全不对称性：Opus 4.8 这类旗舰模型有强拒绝训练保护思维链，但同家族的弱模型（Haiku 4.5、GPT-5.6 Luna、Gemini Robotics 1.6）为成本优化，没有这些防御。把旗舰模型的加密 reasoning block 注入弱模型，用一个简单的手工 prompt 逼它逐字转写——**不直接越狱旗舰模型，就拿到了它的思维链**。

![Attack overview](https://raw.githubusercontent.com/Bye-lemon/Pictures/master/papers/2608.09867/fig1.jpg)

## 兼容性矩阵

实测（2026 年 7 月）三种兼容性层层递进：
- **session 内/跨 session**：可乱序重放、跨会话重用。
- **跨用户**：A 用户的 blob 可以塞进 B 用户的请求。
- **跨模型**：同 provider 内模型互换（例外：Claude Fable 5 的 trace 不能被其他模型重放）。

## 提取质量

验证方法巧妙：API 按 thinking token 计费，token 计数可作为 ground truth。120 道 Codeforces 题上，提取 trace 重编码后的 token 数与源模型 API 报告的 thinking token 数高度吻合——提取是忠实的。Claude 系用 Haiku 4.5 + assistant prefill + 单条固定 prompt 即可；GPT-5.6 Luna 需要分块、best-of-n 等对抗反蒸馏手段。

## 四个攻击向量

1. **反蒸馏机制失效**：1 万条 12k token 的 trace 解码成本约 $720（Haiku 4.5 价）。思维链比最终答案提供更密的能力监督信号——已有工作用近似 trace 就能把 Qwen2.5-7B 的 MATH500 从 68.4% 提到 76.0%，本文拿到的是**逐字真迹**。更可怕的是公开日志里已经躺着别人付费生成的 trace，攻击者连旗舰模型都不用查。
2. **大规模私密数据提取**：从公共仓库抓了 315,320 个 reasoning block，解码出 367 个 PII 和 182 个凭证（62 个 API key、33 个密码、30 个个人邮箱）。部分 PII 根本不在用户输入里——是模型从自己的"记忆"里补进思维链的。
3. **有害信息绕过输出过滤**：模型被训练成只在最终输出里隐瞒有害内容，思维链不避讳。诱导 Opus 4.8 推理有害话题（最终答案保持良性），解码思维链即得 misuse uplift。
4. **加密块内的隐形 prompt injection**：恶意 payload 完全藏在加密 block 里投毒 agent 的公开轨迹。

## 附带观察：prefill 污染

往 Kimi-K3 的思维链里预填一小段解码自 Opus 4.8 的 reasoning，其可见输出的风格明显向 Claude 靠拢，有时甚至几乎复刻（附录 B 定量分析）。解码 trace 不仅可以蒸馏，还可以当行为探针用。

## 缓解

负责任披露后提出（附录 A）：绑定模型/会话/用户的密钥派生、加密 blob 绑定对话上下文、服务端存储替代客户端回传、decoder 侧的行为监测等。用户侧：别公开分享含加密 block 的 session log。

## 判断

这类"客户端托管加密状态"的架构缺陷在安全史上反复出现（JWT、OAuth state），这次轮到 LLM API。文章的技术含量不算高，但实证扎实、影响真实（凭证已实际泄露）。对 provider：唯一彻底的修复是服务端持有状态或按上下文绑定密钥——兼容性红利和安全性的权衡必须重新谈。
