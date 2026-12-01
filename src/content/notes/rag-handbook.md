---
title: 'RAG 技术全景学习笔记：从核心原理、检索算法到系统评估与工程落地'
description: '多邻国学习手册风格的 RAG 技术全景笔记：四篇十章系统覆盖全谱系分块、RAPTOR、GraphRAG、BM25、HNSW/PQ/DiskANN、RRF、Cross-Encoder、ColBERT/PLAID 与检索评估指标。'
destination: 'lab/rag-handbook/'
published: 2026-12-01
category: 'AI 工程'
tags: ['RAG', 'BM25', '向量检索', 'HNSW', 'ColBERT', 'GraphRAG', 'Rerank']
cover: 'rag'
featured: false
draft: false
---

一本兼顾理论严谨性与工程可落地性的 **RAG（检索增强生成）全景学习手册**，采用多邻国（Duolingo）视觉语言排版，支持学习路径导航、章节完成打卡、浅色/深色主题切换与离线 KaTeX 数学公式渲染（零外部 CDN 依赖）。

**[打开多邻国风格完整学习手册 →](/blog/lab/rag-handbook/)**

## 四篇十章内容概览

- **第一篇 · 基础架构与文档分块**：RAG 四代架构演进与边界权衡（长上下文 vs RAG vs 微调），全谱系分块策略（固定大小、重叠滑窗、递归、结构/AST、语义、命题、Small-to-Big、Anthropic Contextual Chunking 与 Jina Late Chunking 深度对比）。
- **第二篇 · 索引架构与底层检索算法**：稠密 + 稀疏混合表征（BGE-M3、MRL）、层次树索引与 RAPTOR、微软 GraphRAG / LightRAG / HippoRAG 与 ColPali 视觉索引；Okapi BM25 公式推导与手算、SPLADE vs BGE-M3 Lexical；向量检索算法 Flat / IVF / PQ / SQ / BQ / RaBitQ / HNSW / DiskANN 与 Filtered ANN（ACORN）。
- **第三篇 · 融合精排与智能体协同**：RRF / DBSF / CombMNZ 多路融合，Cross-Encoder / RankGPT / MMR 重排序与 Lost in the Middle 位置编排；ColBERT / ColBERTv2 / PLAID 延迟交互与 MaxSim 算子；Query 改写、HyDE、Self-RAG、CRAG、Agentic RAG 与上下文压缩。
- **第四篇 · 评估体系与工程落地**：Hit@k、Failed@k（双口径辨析）、Recall@k、Precision@k、MRR@k、MAP@k、分级 nDCG@k 的公式、手算例题与 Python 评测实现，RAGAS 端到端评估，以及生产级架构选型、排障矩阵与 30 篇核验权威文献。
