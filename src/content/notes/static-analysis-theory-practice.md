---
title: '代码静态分析理论与实践：研究生教材与 3b1b 配套视频'
description: '一套系统补齐程序分析理论功底并打通 Go 工程落地的学习套件：216 页研究生教材（79.7% 理论推导与证明 + 20.3% Go 1.22 实战代码及单元测试）与 4 分 40 秒 3Blue1Brown 风格 1080p 配套教学视频。'
published: 2026-12-31
category: '后端开发'
tags:
  ['静态分析', '程序分析', '抽象解释', 'IFDS', '指针分析', 'Go', '教材', '3b1b']
cover: 'static-analysis'
featured: false
draft: false
---

工程向的静态分析教程通常聚焦于 AST 遍历或 Linter 规则编写，而学术经典著作则往往停留在微型教学语言，缺少与现代编译器基础设施的端到端衔接。这份资料按 **“近八成严格数学理论 + 两成 Go 语言真实实现”** 的比例，整理了一套完整的研究生级学习套件：

- **216 页完整研究生教材 PDF**（四篇十二章 + 符号速查附录 + 参考文献，XeLaTeX 排版，含数十条完整定理证明与 TikZ 矢量图）
- **可独立编译并通过 `-race` 单元测试的 Go 1.22 实验工程**（基于 `go/ssa`、`go/analysis`、`go/callgraph/cha`，随源码包一并提供）
- **4 分 40 秒 3Blue1Brown 风格 1080p 配套导学视频**（ManimGL 制作，涵盖 5 个核心理论与 Go 映射章节，附同源单行字幕）
- **122 页工程向姊妹教材 PDF**：《Go 语言代码静态分析技术与应用》（偏重 `go/ast`、`go/analysis` 自定义 Linter、安全与并发检查及 CI/CD 工程落地，现已并入本文一并提供）
- **两部静态分析经典英文原著的完整中文译本（XeLaTeX 源码 + 编译后 PDF）**：Møller & Schwartzbach《静态程序分析》（_Static Program Analysis_, 2026 版，179 页含全部 286 道习题与 TikZ 矢量图）以及 Smaragdakis & Balatsouras《指针分析》（_Pointer Analysis_, FnTPL 2015，47 页含全部 12 组 Datalog 规范图与 74 条参考文献）

**[在线阅读 216 页完整 PDF →](/blog/lab/static-analysis-theory-practice/pdf.html)**

[直接下载教材 PDF（1.7 MB）](/blog/lab/static-analysis-theory-practice/static-analysis-theory-practice.pdf) · [下载 LaTeX 与 Go 源码包（281 KB）](/blog/lab/static-analysis-theory-practice/static-analysis-theory-practice-source.zip) · [下载 1080p 教学视频 MP4（10.6 MB）](/blog/lab/static-analysis-theory-practice/static-analysis-3b1b.mp4) · [下载 VTT 字幕](/blog/lab/static-analysis-theory-practice/static-analysis-3b1b.vtt) · [下载 SRT 字幕](/blog/lab/static-analysis-theory-practice/static-analysis-3b1b.srt) · [Go 工程向姊妹教材 PDF（122 页）](/blog/lab/go-static-analysis/go-static-analysis.pdf)

**经典原著中文译本直达**：[《静态程序分析》（SPA）在线阅读](/blog/lab/static-analysis-theory-practice/spa-zh-pdf.html)（[PDF](/blog/lab/static-analysis-theory-practice/spa-zh.pdf) · [LaTeX](/blog/lab/static-analysis-theory-practice/spa-zh.tex) · [源码包](/blog/lab/static-analysis-theory-practice/spa-zh-source.zip)） · [《指针分析》（Pointer Analysis）在线阅读](/blog/lab/static-analysis-theory-practice/points-to-tutorial15-zh-pdf.html)（[PDF](/blog/lab/static-analysis-theory-practice/points-to-tutorial15-zh.pdf) · [LaTeX](/blog/lab/static-analysis-theory-practice/points-to-tutorial15-zh.tex) · [源码包](/blog/lab/static-analysis-theory-practice/points-to-tutorial15-zh-source.zip)）

## 配套 3b1b 风格教学视频

全片使用 3Blue1Brown 的 **ManimGL** 在纯黑画布上渲染（`1920×1080`, `30 fps`），用连续视觉变换串联全书主线：从不可判定性与 Soundness 集合包含关系，到 CFG 回边与格上的 Kleene 不动点攀升、MOP vs MFP 与数轴区间 Widening/Narrowing、IFDS 爆炸超图与 Galois 连接，最终落回 Go 官方 `go/ssa` 与泛型 `Lattice[T]` 实现。

<figure>
  <video
    controls
    preload="metadata"
    poster="/blog/lab/static-analysis-theory-practice/video-poster.png"
    style="width: 100%; border-radius: 10px; background: #000;"
  >
    <source src="/blog/lab/static-analysis-theory-practice/static-analysis-3b1b.mp4" type="video/mp4" />
    <track
      kind="subtitles"
      src="/blog/lab/static-analysis-theory-practice/static-analysis-3b1b.vtt"
      srclang="zh-CN"
      label="简体中文"
      default
    />
    你的浏览器暂不支持 HTML5 视频播放，可<a href="/blog/lab/static-analysis-theory-practice/static-analysis-3b1b.mp4">直接下载 MP4 视频</a>观看。
  </video>
  <figcaption>《How Static Analysis Reasons Without Running Code》· 4 分 40 秒 · 1080p（注：当前音频为临时 TTS 测试配音轨道，画面内置并附带同源中文字幕）</figcaption>
</figure>

### 视频章节时间轴

| 章节                                      | 时间点  | 核心视觉内容                                                                   |
| :---------------------------------------- | :-----: | :----------------------------------------------------------------------------- |
| CH 01 · The Static Analysis Paradox       | `00:00` | 空指针解引用代码示例、无穷路径树、Rice 定理与 Sound 过近似包络                 |
| CH 02 · CFG, Complete Lattices & Fixpoint | `00:50` | 源码到正交 CFG 回边、四元完全格攀升、Kleene 不动点与 Worklist 终止性           |
| CH 03 · MOP vs MFP & Interval Widening    | `01:44` | 常量传播不可分配反例、数轴区间发散、Widening 跃迁与 Narrowing 精准回缩         |
| CH 04 · IFDS & Abstract Interpretation    | `02:54` | ICFG 不可行路径、IFDS 爆炸超图与摘要边、Galois 连接与不动点迁移定理            |
| CH 05 · From Theory to Go Toolchain       | `03:52` | Go 六层官方静态分析流水线、泛型 `Lattice[T]` 到数学算子的三色映射与 Soundiness |

![CFG 回边与四元完全格汇合示意图](/blog/images/static-analysis-theory-practice/cfg-lattice.png)

![Go 官方静态分析流水线与泛型 Lattice 接口到数学算子的映射](/blog/images/static-analysis-theory-practice/go-mapping.png)

## 教材体系与篇幅分布

全书正文共 202 页（含封面、前言、目录、符号附录与参考文献总计 **216 页**），其中第一至第三篇纯理论与形式化证明占正文 **79.7%**（161 页），第四篇 Go 语言工程实践占 **20.3%**（41 页）。

| 篇                              |    章节     |   页码    | 核心理论与证明主线                                                                                                                                                                                                                                                                                                                               |
| :------------------------------ | :---------: | :-------: | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **一 · 数学与语义基础**         |  第 1–3 章  |  p.1–46   | 核心语言 L 与 CFG、Rice 定理归约证明、Soundiness 宣言；完全格构造、Knaster–Tarski 与 Kleene 不动点定理完整证明；基于约束的类型推导、Union-Find 合一、0-CFA 与 O(n³) 三次方求解器、k-CFA                                                                                                                                                          |
| **二 · 过程内数据流与精度理论** |  第 4–6 章  |  p.47–92  | Kam–Ullman 单调框架、四大经典位向量分析、符号与常量传播；**MOP 与 MFP 精度定理**及常量传播不可分配反例；区间完全格、**拓宽（Widening）与窄化（Narrowing）**终止与可靠性证明；控制敏感、路径敏感与 DBM / Octagon / Polyhedra 关系型数值域                                                                                                         |
| **三 · 过程间分析与抽象解释**   |  第 7–9 章  | p.93–161  | ICFG 有效路径与 MOVP、Call-String 与函数摘要；**IFDS 表示定理、爆炸超图、CFL-Reachability 归约、制表算法及 O(\|E\|·\|D\|³) 复杂度证明**、IDE 概述；声明式 **Andersen / Steensgaard** 指针分析与统一上下文敏感模型（k-CFA / k-obj / k-type）；操作语义与收集语义、**Galois 连接、不动点迁移（全局 Soundness）、最优性与完备性完整证明**、轨迹语义 |
| **四 · Go 语言静态分析实践**    | 第 10–12 章 | p.162–202 | `go/ast`、`go/types`、`go/ssa`（Cytron 支配边界与 Go 特色指令）与 `go/analysis` `Fact` 跨包摘要；Go 1.22 泛型 `Lattice[T]` 与 RPO Worklist 求解器、区间抽象解释器、四元格流敏感 Nil 检查器；`go/callgraph`、Andersen PFG 求解器、跨过程安全污点分析与 Go 的 `reflect`/`unsafe`/`cgo` Soundiness 边界                                             |

## 配套 Go 实验工程

源码压缩包内的 `code/` 目录是一个独立可运行的 Go 模块（`module spa-go`，基于 Go 1.22 与 `golang.org/x/tools`），将教材中的数学概念直接落地为可执行代码：

- `lattice/`：泛型 `Lattice[T]`、`WideningLattice[T]`、`MapLattice[K, V]` 与带 DFS 循环头识别的 RPO Worklist 求解器 `Solve[N, T]`；
- `interval/`：基于 `go/ssa` 的区间抽象解释器，实现 Cousot--Cousot 拓宽/窄化与边级分支细化（在真实循环 `for i := 0; i < 100; i++` 上验证从 `[0, +∞]` 收紧回 `[0, 100]`）；
- `nilcheck/`：四元格流敏感空指针解引用检查器，完整集成 `go/analysis.Analyzer` 并通过 `analysistest` 6 组正反例测试；
- `pointer/`：Andersen 子集约束 PFG 求解器与跨过程污点分析器（结合 `callgraph/cha` 与堆别名传播，覆盖直接流、跨函数、堆别名、接口动态派发与经 `EscapeSQL` 净化的反例）。

解压源码包后，在 `code/` 目录运行以下命令即可复现全部 10 项测试与竞态检查，或在根目录用 `latexmk -xelatex main.tex` 重新编译整本教材 PDF：

```bash
cd static-analysis-theory-practice/code
go vet ./...
go test -v -race ./...
```

## 工程向姊妹教材：《Go 语言代码静态分析技术与应用》

此前单独发布的工程向 Go 静态分析教材现已合并归档至本文。两本教材定位互补：上面 216 页的研究生教材侧重**程序分析的形式化理论、数学证明与核心求解器实现**；而这本 122 页的工程向教材侧重**面向真实 Go 研发与工具链团队的上手实践**（涵盖 `go/ast`、`go/types`、`go/ssa`、`go/analysis` 带自动修复的自定义分析器、`go vet` / `staticcheck` / `golangci-lint` 生态配合、安全漏洞与并发缺陷检测以及 CI/CD 增量分析与误报治理）。

- **在线阅读**：[PDF 阅读器（122 页）](/blog/lab/go-static-analysis/pdf.html)
- **直接打开 / 下载 PDF**：[go-static-analysis.pdf](/blog/lab/go-static-analysis/go-static-analysis.pdf)
- **LaTeX 源码**：[完整源码包](/blog/lab/go-static-analysis/go-static-analysis-source.zip) · [主文件 main.tex](/blog/lab/go-static-analysis/go-static-analysis.tex)

## 经典原著全文中文译本（LaTeX & PDF）

为方便对照研读静态分析领域最具代表性的两部公开经典文献，本文配套提供两份**零删节、逐段逐题逐图完整重排的中文译本**（均基于 XeLaTeX + Noto CJK 零告警编译，同时提供在线阅读、单文件自包含 `.tex` 与分章节模块化 `.zip` 源码包，仅供个人学习与非商业学术交流参考）：

### 1.《静态程序分析》（_Static Program Analysis_, 2026 版）

- **原作者**：Anders Møller & Michael I. Schwartzbach（Aarhus University, October 15, 2026 revision；[英文原版 PDF](https://cs.au.dk/~amoeller/spa/spa.pdf)，CC BY-NC-ND 4.0）
- **译本内容**：全书 **179 页**（A4），完整覆盖前言、第 1–12 章（TIP 语言与 CFG、类型分析与合一、格论与不动点、单调框架与经典数据流分析、区间分析与拓宽/窄化、路径敏感与关系型分析、过程间分析、IFDS/IDE 可分配框架、λ-演算与控制流分析、指针分析、抽象解释与收集/轨迹语义）、**全部 286 道习题**、全书 TikZ 重绘矢量图（CFG/AST/Hasse 格图/二分图/爆炸超图/Galois 连接图）、**26 条符号索引**与 **57 条参考文献**。
- **在线阅读**：[PDF 阅读器（179 页）](/blog/lab/static-analysis-theory-practice/spa-zh-pdf.html)
- **下载译本 PDF**：[spa-zh.pdf（1.2 MB）](/blog/lab/static-analysis-theory-practice/spa-zh.pdf)
- **LaTeX 源码**：[自包含单文件 spa-zh.tex（534 KB）](/blog/lab/static-analysis-theory-practice/spa-zh.tex) · [分章节模块化源码包 spa-zh-source.zip（179 KB）](/blog/lab/static-analysis-theory-practice/spa-zh-source.zip)

### 2.《指针分析》（_Pointer Analysis_, FnTPL 2015）

- **原作者**：Yannis Smaragdakis & George Balatsouras（University of Athens；_Foundations and Trends in Programming Languages_, Vol. 2, No. 1, pp. 1–69, 2015；[英文原版 PDF](https://yanniss.github.io/points-to-tutorial15.pdf)）
- **译本内容**：全书 **47 页**（A4），完整覆盖摘要、第 1–6 章（核心 Andersen/Steensgaard 声明式指针分析、数组/异常/反射等真实语言建模、调用点敏感/对象敏感/类型敏感等上下文敏感统一模型、流敏感性与必然指向分析及 CFL-可达性/BDD/复杂度等前沿专题）、**全部 12 组 Datalog 关系域与推理规则规范图**（图 2.1–5.2）、致谢与 **74 条完整参考文献**。
- **在线阅读**：[PDF 阅读器（47 页）](/blog/lab/static-analysis-theory-practice/points-to-tutorial15-zh-pdf.html)
- **下载译本 PDF**：[points-to-tutorial15-zh.pdf（489 KB）](/blog/lab/static-analysis-theory-practice/points-to-tutorial15-zh.pdf)
- **LaTeX 源码**：[自包含单文件 points-to-tutorial15-zh.tex（146 KB）](/blog/lab/static-analysis-theory-practice/points-to-tutorial15-zh.tex) · [分章节模块化源码包 points-to-tutorial15-zh-source.zip（58 KB）](/blog/lab/static-analysis-theory-practice/points-to-tutorial15-zh-source.zip)

本地重新编译任意译本只需使用 XeLaTeX 运行两至三轮（需安装 Noto Serif/Sans CJK SC、TeX Gyre 与 DejaVu Sans Mono 字体）：

```bash
xelatex spa-zh.tex && xelatex spa-zh.tex
xelatex points-to-tutorial15-zh.tex && xelatex points-to-tutorial15-zh.tex
```

## 参考的一手学术文献

教材理论框架主要综合并致敬了程序分析领域的多部经典公开专著与奠基论文：

- Anders Møller & Michael I. Schwartzbach, [_Static Program Analysis_](https://cs.au.dk/~amoeller/spa/)（Aarhus University, 2026 revision, CC BY-NC-ND 4.0）— [中文译本 PDF](/blog/lab/static-analysis-theory-practice/spa-zh.pdf) · [LaTeX](/blog/lab/static-analysis-theory-practice/spa-zh.tex)
- Yannis Smaragdakis & George Balatsouras, [_Pointer Analysis_](https://yanniss.github.io/points-to-tutorial15.pdf)（_Foundations and Trends in Programming Languages_, 2015）— [中文译本 PDF](/blog/lab/static-analysis-theory-practice/points-to-tutorial15-zh.pdf) · [LaTeX](/blog/lab/static-analysis-theory-practice/points-to-tutorial15-zh.tex)
- Thomas Reps, Susan Horwitz & Mooly Sagiv, [_Precise Interprocedural Dataflow Analysis via Graph Reachability_](https://research.cs.wisc.edu/wpis/papers/popl95.pdf)（POPL 1995, IFDS 奠基论文）
- Ben Livshits et al., [_In Defense of Soundiness: A Manifesto_](https://yanniss.github.io/Soundiness-CACM.pdf)（_Communications of the ACM_, 2015）
- Patrick & Radhia Cousot（POPL 1977 / 1979）、Nielson, Nielson & Hankin（_Principles of Program Analysis_）、Rival & Yi（_Introduction to Static Analysis: An Abstract Interpretation Perspective_）
