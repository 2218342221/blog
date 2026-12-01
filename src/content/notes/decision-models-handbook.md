---
title: '决策模型（System One / Jev）全景学习笔记：核心原理、五大开源架构源码、Score Loss 与 RLCD 校准'
description: '多邻国学习手册风格的决策模型全景笔记：四篇十章 + 10 幅自适应矢量图 + 4 个可交互计算实验室 + 8 道闯关测验，结合上游真实源码精讲 Kev / Laya / Decider / openjev-sglang / Nimble、Score 组合 Loss 与 RLCD 校准。'
destination: 'lab/decision-models-handbook/'
published: 2026-12-01
updated: 2026-12-01
category: 'AI 工程'
tags: ['决策模型', 'System One', 'Jev', 'Kev', 'Laya', 'Decider', 'RLCD', '概率校准']
cover: 'architecture'
featured: false
draft: false
---

一本兼顾第一性原理、源码级核验与互动实验的 **决策模型（System One / Jev）全景学习手册**，采用多邻国（Duolingo）触感学习界面排版，内含 **10 幅深浅主题自适应矢量架构图**、**4 个可拖拽互动实验室**（Confidence 口径对比、8×8 块对角/选项隔离掩码点击器、Score Loss 实时手算台、Brier 诚实度与温度缩放）、**8 道闯关测验（满分 500 XP）**、左侧可检索折叠目录与浅色/深色主题切换（零外部 CDN 依赖）。

**[打开多邻国风格完整学习手册 →](/blog/lab/decision-models-handbook/)**

## 四篇十章内容概览

- **第一篇 · 概念与范式（第 1–2 章）**：System One 与 Jev 的诞生背景（卡尼曼系统 1/2、杰文斯悖论），为什么砍掉自回归解码能带来两个数量级提速；Noul / Choice / Score 三大决策原语、Fan-out 扇出协议与不同实现间 Confidence 口径差异。
- **第二篇 · 底层机制与五大开源源码全解（第 3–6 章）**：共享前缀 + 块对角/选项隔离掩码的数学本质；逐行对照上游源码拆解 **Kev**（无 `lm_head` + Option Pointer Head + DeltaNet 状态复制）、**Laya**（Head 前置 + Parallel 位置去偏 + 双头 `act_head`）、**Decider**（零答案插入多槽位 + Schema-First 缓存 + 形状分桶 CUDA Graph）、**openjev-sglang**（1+N RadixAttention 预热并发）与 **Nimble**（MLX 广播缓存 vs CUDA 独立重算）。
- **第三篇 · 训练方法、Score Loss 与 RLCD 概率校准（第 7–8 章）**：手算对比 `L_CE` 与有序 `L_CDF`（RPS）的惩罚差异，拆解三项组合 `L_score` 与反事实防捷径数据工程；以 Brier Score 严格恰当评分规则证明“诚实汇报概率”的数学最优性，并图解单步 Contextual Bandit RLCD 与工业界四阶段实战训练配方。
- **第四篇 · 评测体系、能力边界与工程落地（第 9–10 章）**：Decision Index 公开基准与六维评测指标；拆解「零类型错误 ≠ 不会判错」、算术/日期/注入短板与阈值绑定纪律；总结 Agent 权限门控、级联路由、内容审核 Router/Score 分离与上线四道安全门禁。
