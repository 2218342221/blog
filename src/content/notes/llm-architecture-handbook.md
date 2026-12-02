---
title: '2026 大模型主流架构全景学习手册：四大正交积木轴 × 五大主流整机范式'
description: '多邻国风格的视觉化 LLM 架构学习手册：严格遵循“先拆四维正交积木、再拼五大整机范式”MECE 体系，内含 15 幅深浅自适应原创矢量架构图、3 个交互计算实验室、PyTorch 核心代码与 8 道闯关测验。'
destination: 'lab/llm-architecture-handbook/'
published: 2026-12-02
updated: 2026-12-02
category: 'AI 工程'
tags: ['LLM', '模型架构', 'Sparse MoE', 'MLA', 'LatentMoE', '线性注意力', 'mHC']
cover: 'transformer'
featured: false
draft: false
---

一本坚持**图解为主、文字与 PyTorch 代码为辅**的 **2026 大模型主流架构全景学习手册**，采用多邻国（Duolingo）触感学习界面设计，零外部 CDN 依赖，支持浅色/深色主题自适应、图表放大预览、学习进度打卡、左侧可搜索导航与 650 XP 闯关测验。所有代表模型参数与 BF16 KV Cache 数据均核验自 Sebastian Raschka 维护的 `rasbt/llm-architecture-gallery`（2026 年 11 月快照）与官方配置。

**[打开多邻国风格完整学习手册 →](/blog/lab/llm-architecture-handbook/)**

## 为什么按「先拆四维正交积木，再拼五大整机范式」组织？

现代大模型架构本质是 **稳态门控 × Token Mixer × Channel/Memory × 深度拓扑** 四个正交维度的组合（例如 LatentMoE 同时被 GQA 工程派、Hybrid 混合派和超压缩派采用）。为了彻底避免分类维度打架与流水账堆砌，手册采用严格的 **MECE 三篇十单元** 结构：

- **第一篇 · 四大正交积木轴（Unit 1–4，拆零件）**：每个单元只切一个正交技术轴——
  - **轴① 骨架稳态与位置门控**：Sandwich RMSNorm、QK-Norm、Per-Head/Elementwise Gated Attention（根治 Attention Sink）、Local RoPE + Global NoPE / p-RoPE、Parallel 并行块；
  - **轴② Token Mixer 与 KV 压缩**：MHA → GQA/SWA → MLA 低秩吸收 → DSA 稀疏与跨层复用（840 KiB 到 3.125 KiB 的 268.8× 演进，配 **KV 显存墙模拟器**），以及 Mamba-2 SSM vs **Gated DeltaNet / KDA** 精准擦写机制；
  - **轴③ Channel Mixer 与静态查表记忆**：细粒度 MoE + Loss-Free 动态 Bias → **LatentMoE 降维通信**与 **Zero-Expert 动态跳算**（配 **MoE 带宽模拟器**）→ 端侧 **PLE** vs 云端 **196B Engram / N-gram** 容量与算力解耦；
  - **轴④ 深度拓扑与多词解码**：**4 流双随机 mHC** vs **Block AttnRes** 跨层注意力残差、**Looped Depth 循环深度共享**与原生 MTP / ECHO / DFlash 投机头。
- **第二篇 · 2026 五大主流整机范式（Unit 5–8，看整车）**：每款代表模型唯一归属且附带彩色「四维配方徽章」——
  - **范式① & ② 纯注意力 MoE 双雄**：MLA+DSA 压缩旗舰（DeepSeek V3.2、GLM-5.2、Tencent Hy4、Mistral Large 4 1T）正面 PK GQA+SWA 工程派（Meta Muse Spark 816B、Xiaomi MiMo-V2.6-Pro 1.02T、Cohere Command A+、Poolside Laguna S 2.1、MiniMax M3.1-Flash）；
  - **范式③ Hybrid 线性/SSM 混合阵营**：精确层混合 DNA 条带图拆解 Kimi K3.1 Pro (2.8T)、Ling 3.1 Flash (7:1)、GLM-5.3-Flash、Nemotron 3.5 Super VL (8 KiB) 与端侧 Liquid LFM3 1.7B；
  - **范式④ 因果编解码 & 超压缩破壁**：DeepSeek V4.1-Flash（20+20 CED + CSA2 仅 3.125 KiB + 196B Engram + mHC）与 Baidu ERNIE 5.5 Flash Base（37 HCA + 6 DSA + LatentMoE + ECHO）；
  - **范式⑤ 演进 Dense、端侧 PLE 与循环深度**：Gemma 4 (31B / E2B)、OLMo 3、NVIDIA Dory1.0 4B、ByteDance Ouro-Thinking 2.6B 与 Meituan LongCat-Flash-Lite。
- **第三篇 · 选型闭环与终极闯关（Unit 9–10）**：对数坐标 **2026 架构工程甜点象限气泡图** + **18 模型「四维正交配方」交互筛选浏览器** + 5 条架构师反直觉洞察 + **8 道多邻国实战闯关测验**。
