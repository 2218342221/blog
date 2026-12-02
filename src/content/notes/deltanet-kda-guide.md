---
title: 'DeltaNet 与 KDA (Kimi Delta Attention) 深度教程'
description: '从线性代数积木与 Fast Weights 视角零跳跃推导 DeltaNet、GDN 与 KDA，含 2×2 手算算例、5 幅高清图解、Chunkwise WY 并行实现与 NoPE-MLA 解析。'
destination: 'lab/deltanet-kda-guide/'
published: 2026-12-02
category: 'AI 工程'
tags: ['DeltaNet', 'KDA', '线性注意力', 'Kimi Linear', 'Transformer']
cover: 'transformer'
featured: false
draft: false
---

线性注意力把可变长度的历史上下文压缩进固定大小的矩阵状态 $S_t \in \mathbb{R}^{d_k \times d_v}$。这篇科研期刊排版教程沿 **Softmax Attention → Linear Attention → DeltaNet → Gated DeltaNet (GDN) → KDA (Kimi Delta Attention)** 主线展开，补齐对角阵、秩-1 投影、谱范数次乘性与单位下三角求逆等关键线性代数基础，并给出零跳跃推导、$2 \times 2$ 手算算例与实测等价误差 $< 5 \times 10^{-15}$ 的完整 Python 实现。

**[打开科研期刊排版全文 →](/blog/lab/deltanet-kda-guide/)**

## 全文结构导览

- **30 秒复习速查卡与符号表**：5 句话串起全部主线，把 $S_t, \alpha_t, \beta_t, g_r, M, T_{\text{wy}}, U, W, H$ 的维度与物理意义集中前置。
- **数学前置工具箱（7 个线性代数与 ODE 积木）**：从“对角阵左乘 = 通道独立调音量”和“秩-1 矩阵左乘 = 按 $b$ 读摘要再按 $a$ 写回/抠掉”讲起，补齐正交投影、DPLR、特征值 vs 奇异值/谱范数以及连续时间 ODE 对数衰减。
- **全景零跳跃公式推导**：融合 Fast Weights / Test-Time Training 直觉（为何让 $f_S(k_t) \approx v_t$、为何必须 L2 归一化）、DeltaNet 特征值几何图解，以及 KDA 的 $2 \times 2$ 亲手算例与非交换性证明。
- **Chunkwise WY/UT 并行算法与可运行验证代码**：完整推导三阶段并行 GEMM 分解，提供递归推理与分块并行实现及定量覆写/多尺度分离实验。
- **现代大模型落地与 Active Recall 复习自检**：拆解 KDA Layer 工程骨架、Kimi Linear 3:1 混合架构中 NoPE-MLA 的三大工程红利，并附 6 道带折叠参考解析的自检题。

## 源码下载

- [下载完整可运行验证与实验脚本 `deltanet_kda.py`](/blog/lab/deltanet-kda-guide/code/deltanet_kda.py)
