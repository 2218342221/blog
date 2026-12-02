---
title: 'MemoryOS：把操作系统段页式管理引入智能体记忆'
description: '三页精读 MemoryOS：30 秒看懂 STM-MTM-LPM 三级存储与热度驱动迁移，跟一次跨周回忆走完更新与检索闭环，再用实验边界、源码核对与自测校准判断。'
destination: 'papers/memoryos/'
published: 2026-12-03
category: 'AI 工程'
tags: ['论文精读', 'MemoryOS', 'Agent', 'Memory']
cover: 'memory'
featured: false
draft: false
paper:
  mode: 'study'
  shortTitle: 'MemoryOS'
  originalTitle: 'Memory OS of AI Agent'
  authors:
    - Jiazheng Kang
    - Mingming Ji
    - Zhe Zhao
    - Ting Bai
  year: 2025
  version: 'EMNLP 2025 Main · arXiv v1'
  sourceUrl: 'https://aclanthology.org/2025.emnlp-main.1318/'
  codeUrl: 'https://github.com/BAI-LAB/MemoryOS/tree/587ed7755c7aed179965792830ff1b5ad9a6fa92'
  codeVersion: '587ed77 · 2026-07-07'
  license: '论文与译稿 CC BY 4.0（EMNLP 2025）；官方代码仓库 Apache-2.0'
  reportPages: 3
  readingMinutes: 7
  takeaway: '借鉴操作系统段页式内存管理，把对话记忆拆为 STM/MTM/LPM 三层，以对话链保语境、以段热度驱动 LPM 画像演化，并在生成前并行召回。'
  assets:
    translationPdf: 'papers/memoryos/files/memoryos-zh.pdf'
    translationTex: 'papers/memoryos/files/memoryos-zh.tex'
    sourceBundle: 'papers/memoryos/files/memoryos-source.zip'
    originalSource: 'papers/memoryos/files/memoryos-arxiv-source-v1.tar.gz'
    originalPdf: 'papers/memoryos/files/memoryos-original-emnlp2025.pdf'
    reportPdf: 'papers/memoryos/files/memoryos-reading-report.pdf'
  questions:
    - prompt: '在 MemoryOS 的中期记忆（MTM）中，“段（Segment）”与“页（Page）”分别对应什么粒度？'
      options:
        - '段是单轮 QA，页是整个用户的静态档案'
        - '段是主题聚类容器，页是单轮 QA 及其时间戳与对话链摘要'
        - '段是向量索引文件，页是模型注意力头的 KV 缓存'
      correct: 1
      explanation: 'MTM 借鉴 OS 段页式管理：主题相似的对话页按语义+关键词得分归入同一个逻辑段，段内保存多个单轮对话页。'
    - prompt: '为什么 MemoryOS 在“段页式聚类”之外还要维护“对话页链（Dialogue Chain）”？'
      options:
        - '为了把连续多轮但字面语义跳转的对话串起来，并共享链级上下文摘要'
        - '为了替代向量检索，不再使用任何 embedding 模型'
        - '为了把所有用户对话压缩成一条不可拆分的字符串'
      correct: 0
      explanation: '同一段连续对话中可能插入语义偏离的细节（如逛公园时聊到松鼠），被分到不同段后仍可通过对话链元摘要保留上下文关联。'
    - prompt: '当一个 MTM 段的热度 Heat 超过阈值 τ 并完成向 LPM 的迁移后，系统为何要重置热度相关计数？'
      options:
        - '立即彻底删除该段所有历史对话原文'
        - '降低该段热度，避免对已分析页面反复触发冗余的画像与知识提取'
        - '强制把该段搬回短期记忆 STM 队列'
      correct: 1
      explanation: '论文重置 L_interaction（公开代码同时重置 N_visit 与 L_interaction 并标记页面 analyzed=True），防止旧内容重复触发 LLM 画像提取。'
    - prompt: '如何准确解读论文摘要中“LoCoMo 上 GPT-4o-mini 的 F1 平均提升 49.11%（ACL 页面为 48.36%）”？'
      options:
        - 'MemoryOS 在所有四类任务上都显著超过原论文报告的 A-Mem 数值'
        - '这是相对每列最佳复现基线（MemGPT 或 A-Mem*）的相对增幅均值，受 Temporal 低基线拉高；Multi-Hop 上原论文 A-Mem 报告值更高'
        - '包含了 LoCoMo 全部五类（含 Adversarial）问题的整体加权 F1 增幅'
      correct: 1
      explanation: '表 2 未列 Adversarial 类，且增幅是相对同环境复现基线计算的四类相对增幅算术平均（Temporal 9.15→20.02 达 +118.80%）；Multi-Hop 原论文 A-Mem 为 45.85，高于 MemoryOS 的 41.15。'
    - prompt: '对公开仓库（提交 587ed77）做静态核对后，下列哪项属于论文描述与代码的真实差异？'
      options:
        - '代码完全没有实现三层记忆结构'
        - '论文写 MTM 按最低 Heat 淘汰，而 eval 与 memoryos-pypi 实际调用按访问频次淘汰的 evict_lfu'
        - '代码在回答前不需要调用任何 LLM 接口'
      correct: 1
      explanation: '两个版本的代码都在超出容量时调用 evict_lfu() 按 access_frequency 淘汰，而非按最低 Heat 淘汰；此外 eval/main_loco_parse.py 将 STM 容量设为 1 而非论文的 7。'
---

<section class="report-sheet" id="report-1">

## 概念：30 秒看懂三级记忆与段页式架构

<div class="report-recap">

**30 秒速记：把“近期对话、主题归档、双边画像”拆成三层，用段页式聚类与热度阈值管流转。**

- **问题：** 固定上下文窗口在跨周长对话中易丢失细节与偏好；单一扁平向量库或纯遗忘曲线又容易主题混杂、难以兼顾细节回忆与长期画像。
- **机制：** 模仿操作系统内存管理，构建 **STM（短期）→ MTM（中期）→ LPM（长期个人）** 三级存储，配合 **存储、更新、检索、生成** 四大模块；写入时按 FIFO 与热度逐层沉淀，回答时三层并行召回再拼入提示词。
- **边界：** 系统依赖多步 LLM 管线维持结构（LoCoMo 上平均每轮仍需约 **4.9 次** LLM 调用）；效果高度依赖中期段页索引（消融去 MTM 掉分最剧烈），且公开代码与论文公式存在多处实现差异。

</div>

### 先分清三层存储与核心职责

| 记忆层级               | 存放内容与单位                                                             | 更新与淘汰机制                                                    | 检索方式                                                            |
| ---------------------- | -------------------------------------------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------- |
| **STM · 短期记忆**     | 固定容量队列（论文 `7`），存单轮对话页 `{Q, R, T, meta_chain}`             | 满容后按 **FIFO** 移出最旧页送入 MTM                              | **全量取回**，保证当前多轮语境连贯                                  |
| **MTM · 中期记忆**     | **段页式**结构：同主题对话页聚成逻辑段（Segment），段存摘要+关键词         | 相似度 `F_score > θ` 合并入段；满容淘汰；高热晋升                 | **两阶段**：先选 Top-`m` 段，再选 Top-`k` 页                        |
| **LPM · 长期个人记忆** | 双边画像：User（静态 Profile + 动态 KB/Traits）+ Agent（Profile + Traits） | 当段热度 `Heat > τ` 时由 LLM 抽取并演化；KB/Traits 限 100 条 FIFO | Profile 与 User Traits **全量**；KB 与 Agent Traits 各取 **Top-10** |

### 一眼看懂四模块流转与同类系统对比

<div class="memory-map" role="img" aria-label="用户查询并行检索 STM 全部近期页、MTM 两阶段 Top-m 段与 Top-k 页、LPM 双边画像与 Top-10 知识，汇总送入 LLM 生成回答；新对话页压入 STM，FIFO 溢出后经对话链与主题分析进入 MTM 段页存储，热度超阈值 τ 的段由 LLM 提炼进 LPM，低热段满容淘汰。">
  <div class="memory-map-context"><strong>STM · 短期记忆（FIFO 队列）</strong><span>保存最近对话页 {Q, R, T}，满容后 FIFO 迁出并建立对话链 meta 摘要</span></div>
  <div class="memory-map-flow">FIFO 迁出 · 多主题摘要 + F_score 归段</div>
  <div class="memory-map-engine"><strong>MTM · 段页式中期记忆</strong><span>→ Heat &gt; τ 提炼演化 →</span><strong>LPM · 双边长期画像</strong></div>
  <div class="memory-map-flow">查询并行召回：STM 全取 ＋ MTM 两阶段 Top-k 页 ＋ LPM 画像/知识</div>
  <div class="memory-map-stores"><div><strong>响应生成（Response）</strong><span>拼接上下文、历史页与画像<br>生成连贯且个性化的回复</span></div><div><strong>记忆回写与热度维护</strong><span>新问答入 STM；命中段累加 N_visit<br>并刷新时间衰减 R_recency</span></div></div>
</div>

| 对比维度      | MemoryBank        | MemGPT                 | A-Mem                  | **MemoryOS**                |
| ------------- | ----------------- | ---------------------- | ---------------------- | --------------------------- |
| 记忆组织形态  | 扁平对话+遗忘曲线 | 主上下文+扁平外存      | 笔记图网络（动态建链） | **STM/MTM/LPM 三层+段页式** |
| 控制/维护开销 | 低，但易主题漂移  | 需自调用读写，token 高 | 多步建链，LLM 调用多   | 固定管线，token 与调用折中  |

</section>

<section class="report-sheet" id="report-2">

## 流程：跟着一次跨周回忆与画像演化走

### 教学示例：数周后问“湿地公园那次发生了什么？”并聊到吃汉堡

以下为教学流程（化用论文图 4 案例，非实测日志），演示**写入沉淀**与**查询召回**如何衔接：

<ol class="report-steps" role="list">
  <li><strong>入队与 FIFO 迁出（STM → MTM）。</strong>前几周用户连聊三轮：“湿地公园风景很美”→“树上有小松鼠”→“跑了两圈，要健身变瘦”。后续对话填满 STM 后，最旧对话页按 FIFO 依次弹出。</li>
  <li><strong>对话链与摘要传播（Dialogue Chain）。</strong>弹出页进入 MTM 前，LLM 判断其与上一页是否连续（<code>is_continued</code>）：连续则以 <code>pre_page/next_page</code> 串联并更新传播整链 <code>meta_chain</code>，切换话题则重置新链。</li>
  <li><strong>多主题分段合并（Segmented Paging）。</strong>LLM 提取子主题摘要与关键词，按 <code>F_score = cos + F_Jaccard</code> 匹配已有段：高于 <code>θ=0.6</code> 则并入同主题段（“公园/跑步”），否则新建段（语义跳变的“松鼠”另成段，但共享链摘要）。</li>
  <li><strong>热度晋升画像（MTM → LPM）。</strong>段热度 <code>Heat = α·N_visit + β·L_interaction + γ·R_recency</code> 超过阈值 <code>τ=5</code> 时，LLM 扫描未分析页演化用户特质、写入 User KB（“健身减脂”）与 Agent Traits，再重置计数避免重复分析。</li>
  <li><strong>三层并行检索与生成。</strong>数周后重提公园或汉堡：并行取回 STM 近期对话、MTM 两阶段召回的 Top-<code>m</code> 段内 Top-<code>k</code> 页（链摘要补回“松鼠”）与 LPM 画像/Top-10 知识，拼接生成既全又个性化的回复。</li>
</ol>

### 核心公式与默认参数速查（EMNLP 2025 正式版）

| 机制 / 参数    | 论文定义与默认取值                                                   | 关键作用                      |
| -------------- | -------------------------------------------------------------------- | ----------------------------- |
| 段页匹配得分   | `F_score = cos(e_s, e_p) + F_Jaccard(K_s, K_p)`，`θ = 0.6`           | 语义+关键词共同决定归段与召回 |
| 段热度与衰减   | `Heat = α·N_visit + β·L_interaction + γ·R_recency`，`R = exp(-Δt/μ)` | `α=β=γ=1`，`μ=1e+7` 秒        |
| 容量与晋升阈值 | STM=`7`；MTM=`2000` 段（arXiv v1 为 `200`）；KB/Traits=`100`；`τ=5`  | 控制各层上限与 MTM→LPM 触发   |
| 检索召回超参   | MTM Top-`m=5` 段；Top-`k=5`（GVD）/ `10`（LoCoMo）；LPM 知识 Top-10  | 平衡召回覆盖率与上下文噪声    |

### 两个易混淆设计边界

<div class="report-split">
  <div><strong>① 段（Segment）管聚类，链（Chain）保跨段语境</strong><p>连续聊天中语义跳变的细节会被聚入不同段；对话链通过 <code>meta_chain</code> 保留跨段语境，但消融表明其单独贡献远小于 MTM 本身。</p></div>
  <div><strong>② 热度 Heat 同时牵涉晋升与淘汰</strong><p><code>Heat &gt; τ</code> 触发向 LPM 提炼画像并重置计数；满容时论文称淘汰最低热段，而公开代码实际走按访问频次淘汰的 <code>evict_lfu()</code>。</p></div>
</div>

</section>

<section class="report-sheet" id="report-3">

## 判断：实验证据、源码核对与自测

### 论文核心数字：连同基线与条件一起记

| 基准与设置               | 评测条件                         | 论文报告结果                                    | 读数边界                                              |
| ------------------------ | -------------------------------- | ----------------------------------------------- | ----------------------------------------------------- |
| **GVD**（15 用户×10 天） | DeepSeek-R1 评分；4o-mini / 7B   | 4o-mini `93.3/91.2/92.3`；7B `91.8/82.3/90.5`   | 7B Corr. 列 MemGPT `80.2` 高于原文划线的 A-Mem `79.5` |
| **LoCoMo**（4o-mini）    | ~300 轮，4 类（**不含对抗类**）  | F1 单/多/时/开：`35.27/41.15/20.02/48.62`       | 多跳低于原论文 A-Mem `45.85`；四列相对均值为 `48.36%` |
| **LoCoMo**（Qwen2.5-3B） | 同上，对比同环境 `A-Mem*` 等     | F1 单/多/时/开：`23.26/21.44/10.18/26.23`       | 多跳低于原 A-Mem `27.59`，但大幅超 `A-Mem*` `16.31`   |
| **效率（Table 3）**      | LoCoMo，4o-mini，每轮 token/调用 | `3,874` tok / `4.9` 次（Avg F1 `36.23`）        | 省于 MemGPT `16,977` tok 与 A-Mem* `13` 次，仍近 5 次 |
| **消融与 Top-k**         | 4o-mini（图 2、图 3）            | 去 MTM 掉分最重（GVD `93.3→40.4`）；`k=30` 更优 | 时序去 Chain（`20.34`）略高于完整版（`20.02`）        |

### 工程选型与公开源码静态核对（提交 `587ed77`）

- **适用边界：** 适合**跨天/跨周、强个性化陪伴或助理**；单会话长文问答引入每轮 ~4.9 次维护 LLM 调用成本偏高，且论文局限性也指出容量凭经验设定、缺相似段动态合并。
- **淘汰与衰减：** `eval/mid_term_memory.py` 与 `memoryos-pypi/mid_term.py` 满容均走 `evict_lfu()` 而非最低 `Heat`；`memoryos-pypi` 跨段指针清理为 `pass`、`RECENCY_TAU_HOURS=24`（非 `1e+7` 秒），检索设 `query_keywords=set()` 退化为纯向量搜索。
- **评测脚本：** `eval/main_loco_parse.py` 设 `STM max_capacity=1`（非 `7`），热度权重 `α=0.8, β=0.8, γ=0.0001`、检索 `lambda_t=1`；`eval/long_term_memory.py` 无 100 条 FIFO 上限且全量注入助手知识；`evalution_loco.py` 用集合去重算 F1；称“90 维特质”实列 **51 维**。

### 五个易混淆点自测

<ul class="report-checks" role="list">
  <li><strong>MTM 的段和页哪个大？</strong>段是主题容器，页是单轮 QA；一段含多个同主题页。</li>
  <li><strong>有段聚类为何要对话链？</strong>防止连续对话语义跳变被分入他段后丢失语境关联。</li>
  <li><strong>Heat &gt; τ 会删段吗？</strong>不会；它触发提炼至 LPM 并重置热度计数，防重复分析。</li>
  <li><strong>“平均提升 49.11%”从哪来？</strong>表 2 四列相对最佳复现基线增幅均值实为 48.36%（ACL 已更正），受时序 +118.80% 拉高。</li>
  <li><strong>代码与论文最大落差？</strong>MTM 淘汰走纯 LFU 而非最低 Heat，且容量、衰减与关键词检索实现均与正文不完全一致。</li>
</ul>

<div class="report-sources">

**来源与边界：** [Kang 等，Memory OS of AI Agent，EMNLP 2025 Main](https://aclanthology.org/2025.emnlp-main.1318/)（CC BY 4.0）与 [arXiv:2506.06326v1](https://arxiv.org/abs/2506.06326v1)；中文译稿与本报告由 **Clearer Notes** 整理。代码核对基于[官方提交 `587ed77`](https://github.com/BAI-LAB/MemoryOS/tree/587ed7755c7aed179965792830ff1b5ad9a6fa92)（Apache-2.0）的静态审查，未运行 API 或独立复现实验。

</div>

</section>
