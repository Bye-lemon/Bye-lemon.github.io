---
name: "PLaMo-Fin Series"
category: "language"
tasks: ["chat", "classification", "forecasting"]
modalities_in: ["text"]
modalities_out: ["text"]
languages: ["ja"]
domains: ["finance"]
role: "application"
architecture: "moe"
training_stage: ["pretrained", "sft"]
access: "open-weights"
status: "stable"
size_class: ""
params: "0.8B~14B"
context_length: ""
family: "PLaMo / Nekomata"
base: "PLaMo 3 / Qwen / Nekomata / TimesFM"
license: "PLaMo Community License"
author: "Preferred Networks（pfnet）"
updated: "2026-12-04"
published: "2026-11"
paper: ""
link: "https://huggingface.co/collections/pfnet/financial"
hf_id: ""
hf_collection: "pfnet/financial"
collection_models: ["pfnet/Qwen3-1.7B-pfn-qfin", "pfnet/nekomata-7b-pfn-qfin", "pfnet/nekomata-14b-pfn-qfin", "pfnet/timesfm-1.0-200m-fin", "pfnet/plamo-3-0.8b-fin-instruct", "pfnet/plamo-3-8b-fin-instruct"]
downloads: ""
likes: ""
hf_last_modified: ""
note: "PFN 金融模型家族：pfn-qfin（Qwen3-1.7B / Qwen2.5-1.5B 金融指令版）、nekomata-7b/14b-pfn-qfin（-inst-merge 合并版）、timesfm-1.0-200m-fin（时序金融）、plamo-3-0.8b/8b-fin-instruct。许可见各卡（pfn 自定义）。"
tags: ["pfnet", "preferred-networks", "finance", "japanese", "timeseries"]
---

# PLaMo-Fin Series

## Overview

PLaMo-Fin（pfnnet/financial 合集）是 Preferred Networks 的**金融日语模型家族**：  
- **pfn-qfin**：Qwen3-1.7B / Qwen2.5-1.5B 金融指令微调版。  
- **nekomata-7b/14b-pfn-qfin**：Nekomata 基座金融版，含 `-inst-merge` 指令合并版。  
- **timesfm-1.0-200m-fin**：TimesFM 时序模型的金融版（200M）。  
- **plamo-3-0.8b/8b-fin-instruct**：PLaMo 3 金融指令版。  

## 模型特点

- 覆盖 LLM 金融问答与时序预测两条线；规格 0.2B~14B。
- PFN 持续维护的金融开源资产，配套日文金融评测。

## 局限性

- 许可为 pfn 自定义条款，商用需自查。
- 日语金融域专用，通用能力弱于同尺寸通用模型。

## Links

- Collection：https://huggingface.co/collections/pfnet/financial
