// Complete Chinese translation of https://sklinkert.github.io/go-ddd/
// Source repository: https://github.com/sklinkert/go-ddd

export const GO_DDD_BOOK = {
  id: 'go-ddd',
  shortTitle: 'Go DDD',
  title: 'go-ddd',
  subtitle: 'Pragmatic Domain-Driven Design in Go',
  chineseTitle: 'Go 领域驱动设计实战指南（中文完整译本）',
  author: 'Stefan Klinkert',
  year: 2026,
  edition: '中文完整译本',
  category: '领域实战',
  difficulty: '中高级',
  estimatedHours: '3–5 小时',
  description:
    'sklinkert/go-ddd 全站 12 篇完整中文译本：基于 Go、Echo、pgx/sqlc 与 PostgreSQL 的生产级 DDD 实战教程，涵盖实体、值对象、聚合、仓储、CQRS、事务 Outbox、幂等命令、分层测试与架构参考。',
  takeaway:
    '把 DDD 战术模式写成能通过编译器守卫、经得起并发重试与真实数据库考验的 Go 生产代码。',
  tags: ['Go', 'DDD 实战', 'CQRS', 'Outbox', '幂等性'],
  accent: '#00add8',
  accentSoft: 'rgba(0, 173, 216, 0.15)',
  monogram: 'GO\nDDD',
  lessons: [
    {
      id: 'go-ddd-00',
      number: '00',
      title: '导论：为什么领域驱动设计能让你的工作更轻松',
      description: '拆解 Go 后端代码库反复出现的三大顽疾，用五个核心战术概念给 DDD 去魅。',
      duration: 12,
      topics: ['DDD 去魅', '贫血模型', '战术核心'],
    },
    {
      id: 'go-ddd-01',
      number: '01',
      title: '1. 领域与通用语言',
      description: '在写第一行 Go 代码之前统一词汇：集市领域模型、包结构划分，以及让类型系统替代码审查干活。',
      duration: 14,
      topics: ['通用语言', '目录分层', '命名即设计'],
    },
    {
      id: 'go-ddd-02',
      number: '02',
      title: '2. 自我守护的实体',
      description: '用构造函数、ValidatedEntity 类型守卫与受控变更方法，让不合法状态在编译期就被挡在仓储之外。',
      duration: 18,
      topics: ['Entity', 'ValidatedProduct', '不变量'],
    },
    {
      id: 'go-ddd-03',
      number: '03',
      title: '3. 值对象，从 Money 说起',
      description: '为什么 float64 存金额注定出错，以及如何用整数最小货币单位、币种白名单和 JSON 边界校验构建不可变 Money。',
      duration: 20,
      topics: ['Value Object', 'Money', 'ISO 4217'],
    },
    {
      id: 'go-ddd-04',
      number: '04',
      title: '4. 聚合及其边界',
      description: '为什么 Product 只存 SellerId 而不嵌入 Seller，如何依据强一致不变量划定小聚合边界。',
      duration: 18,
      topics: ['Aggregate', '按 ID 引用', '小聚合'],
    },
    {
      id: 'go-ddd-05',
      number: '05',
      title: '5. 仓储',
      description: '接口留在领域层、sqlc 实现留在基础设施层，以及重建校验、哨兵错误与聚合级事务边界。',
      duration: 20,
      topics: ['Repository', '依赖倒置', 'sqlc'],
    },
    {
      id: 'go-ddd-06',
      number: '06',
      title: '6. CQRS、命令与查询',
      description: '不用独立读库也不用事件溯源：在单数据库内用代码级读写分离，兼顾业务守卫与查询性能逃生舱。',
      duration: 16,
      topics: ['CQRS', 'Command', 'Query'],
    },
    {
      id: 'go-ddd-07',
      number: '07',
      title: '7. 领域事件与事务 Outbox',
      description: '解决数据库与消息队列双写难题：聚合记录事件、单事务落库、部分索引与极简 Relay 轮询器。',
      duration: 22,
      topics: ['Domain Events', 'Transactional Outbox', 'At-least-once'],
    },
    {
      id: 'go-ddd-08',
      number: '08',
      title: '8. 幂等命令',
      description: '为什么先查后写一定有并发竞态，以及基于唯一索引原子抢占、TTL 接管与 context.WithoutCancel 清理的完整方案。',
      duration: 24,
      topics: ['幂等性', 'ON CONFLICT', '并发安全'],
    },
    {
      id: 'go-ddd-09',
      number: '09',
      title: '9. 测试 DDD 代码库',
      description: '分层决定测试策略：微秒级纯领域测试、手写 Fake 的毫秒级应用测试、以及基于 testcontainers 真实 Postgres 的基础设施测试。',
      duration: 18,
      topics: ['分层测试', 'Fakes', 'testcontainers'],
    },
    {
      id: 'go-ddd-10',
      number: '10',
      title: '参考：架构速查手册',
      description: '一页速查洋葱架构依赖规则、四层职责边界、读写与事件请求流、代码约定与完整工具链地图。',
      duration: 15,
      topics: ['洋葱架构', '依赖规则', '工具链'],
    },
    {
      id: 'go-ddd-11',
      number: '11',
      title: '参考：常见问题解答（FAQ）',
      description: '坦诚回答十个最高频疑问：是否过度设计、与整洁/六边形架构的关系、为何用 sqlc、为何字段导出，以及如何新增聚合。',
      duration: 16,
      topics: ['FAQ', '工程权衡', '实践清单'],
    },
  ],
  skills: [
    { label: 'Go 战术建模', value: 95 },
    { label: '事务与一致性', value: 91 },
    { label: '分层测试', value: 89 },
  ],
  question: {
    prompt:
      '在 go-ddd 模板中，为什么幂等命令不能采用「先查幂等记录 → 不存在就执行业务 → 最后写入缓存」的写法？',
    options: [
      '因为 PostgreSQL 不允许在事务外读取幂等表',
      '因为两个携带相同 IdempotencyKey 的并发请求会同时查到 nil 并双双执行业务逻辑；必须用唯一约束配合 INSERT ... ON CONFLICT DO NOTHING 做写侧原子抢占',
      '因为 Go 的泛型函数无法返回错误和结果指针',
      '因为幂等键只能由负载均衡器处理，不能存储在业务数据库中',
    ],
    answer: 1,
    explanation:
      '幂等性是写侧的原子抢占（write-side claim），而不是读侧检查（read-side check）。重试往往发生在原请求变慢仍在执行时，并发重复正是主场景而非边角情况；只有靠数据库唯一索引的受影响行数做仲裁，才能彻底消除竞态双写。',
  },
};

export const GO_DDD_STAGE = {
  stage: 6,
  bookId: 'go-ddd',
  book: 'Go DDD 实战',
  purpose:
    '阅读 sklinkert/go-ddd 全站中文译本，通过一套可运行的 Go + Echo + pgx/sqlc + PostgreSQL 模板掌握生产级 DDD 落地手法。',
  connection:
    '把前五本经典的理念——整洁代码、小步重构、整洁架构、领域建模与数据系统权衡——全部落实为可编译、可测试的 Go 工程代码。',
};

export const GO_DDD_LESSONS = {
  'go-ddd-00': {
    mode: 'translation',
    originalTitle: 'Why Domain-Driven Design makes your life easier',
    sourceUrl: 'https://sklinkert.github.io/go-ddd/',
    sourceMarkdownUrl: 'https://github.com/sklinkert/go-ddd/blob/main/docs/index.md',
    reading: '原文：go-ddd 首页（Why DDD）',
    chapters: [
      {
        number: '00',
        title: 'Why Domain-Driven Design makes your life easier',
        chineseTitle: '为什么领域驱动设计能让你的工作更轻松',
        summary: '剖析传统 Go 后端代码库的三大顽疾，用五个战术核心概念建立务实的 DDD 认知。',
      },
    ],
    intro: [
      {
        type: 'p',
        text: '我写 Go 后端已经超过十年了，几乎在我接手过的每一个代码库里，都会反复出现同样的三个问题：',
      },
      {
        type: 'ol',
        items: [
          '**业务逻辑散落在 HTTP 处理器里。** “商品价格必须大于零”这条规则写在某个 Controller 中，于是数据导入器、管理后台 CLI 和消息队列消费者各自复制了一份略有差异的版本。',
          '**校验逻辑四处分散且不断重复。** 每个接触到结构体的函数都要把相同的字段重新检查一遍，因为谁也拿不准手里这个值到底校验过没有。结果一半校验漏掉了，另一半彼此互相打架。',
          '**模型是贫血的（Anemic）。** 结构体只是装着一堆公开字段的袋子。任何地方的任何代码都可以直接写下 `product.Price = -5`，编译器还觉得完全没问题。所谓的“领域模型”，本质上不过是贴了 JSON 标签的数据库表结构。',
        ],
      },
      {
        type: 'p',
        text: '这些问题在项目第一天看起来都不像紧急事故，但它们会像复利一样滚雪球。一年之后，不全局 `grep` 一遍，没人能回答“卖家必须有名字这条规则写在哪儿？”，而每一次改动都意味着重新排查那五条校验路径里究竟哪一条真正会执行。',
      },
      {
        type: 'p',
        text: '领域驱动设计（Domain-Driven Design，DDD）是我一次又一次回归的模式集合，因为它能从根源上击碎这三个顽疾：**把业务规则放在唯一一个地方，让它们无法被绕过，并用业务本身的语言来命名一切。**',
      },
    ],
    sections: [
      {
        id: 'sec-what-ddd-is',
        title: 'DDD 到底是什么（撕掉术语高墙）',
        blocks: [
          {
            type: 'p',
            text: 'DDD 素来背着“仪式感太重”的名声：厚厚的蓝皮书、事件风暴工作坊，仿佛写代码前还得先考一场术语测验。先把那些忘掉吧。它的战术核心其实非常小巧：',
          },
          {
            type: 'ul',
            items: [
              '**实体（Entities）**是拥有唯一标识和生命周期的对象（例如 `Product`、`Seller`）。它们自己守护自身的不变量：你不可能构造出一个非法实体。',
              '**值对象（Value objects）**是完全由其取值定义的对象（例如 `Money`、电子邮箱地址）。它们不可变、在构造时完成校验，可以安全地四处传递。',
              '**聚合（Aggregates）**是一组必须一起变更的实体簇。每个聚合都是一道一致性边界，其他聚合只能通过 ID 引用它，绝不能直接嵌入它。',
              '**仓储（Repositories）**是领域层定义的接口，用于加载和持久化聚合。数据库只是隐藏在接口背后的实现细节。',
              '**领域事件（Domain events）**是领域向外宣告的事实（例如“商品已创建”），让系统的其他部分能够做出响应，而无需被直接调用。',
            ],
          },
          {
            type: 'p',
            text: '仅此而已。本教程其余的全部内容，都只是把这五个核心想法一以贯之地落到实处。',
          },
        ],
      },
      {
        id: 'sec-how-tutorial-works',
        title: '本教程的组织方式',
        blocks: [
          {
            type: 'p',
            text: '这不是一门纯理论课。每一章都锚定在一个可运行的真实代码库上：[sklinkert/go-ddd](https://github.com/sklinkert/go-ddd)——一个生产级模板项目，对一个由卖家上架商品的小型集市（marketplace）进行建模。它内置了 REST API（Echo）、基于 pgx 和 sqlc 的 PostgreSQL 数据访问、数据库迁移、基于 testcontainers 的集成测试、并发安全的幂等命令，以及面向领域事件的事务发件箱（transactional outbox）。',
          },
          {
            type: 'p',
            text: '每一章都会展示真实代码，解释它为何长成这个样子，并坦诚告诉你我做了哪些权衡，以及在你的场景下我会如何做出不同选择。你可以克隆仓库，用一条命令在本地跑起整套服务：',
          },
          {
            type: 'code',
            lang: 'bash',
            code: `git clone https://github.com/sklinkert/go-ddd.git
cd go-ddd
docker compose up --build`,
          },
          {
            type: 'p',
            text: '教程的编排顺序，正是我向同事介绍这些模式时的顺序：',
          },
          {
            type: 'ol',
            items: [
              '[领域与通用语言](lesson:go-ddd-01) —— 我们在对什么建模，以及为什么措辞至关重要',
              '[自我守护的实体](lesson:go-ddd-02) —— 构造函数、不变量与已校验实体（validated-entity）模式',
              '[值对象，从 Money 说起](lesson:go-ddd-03) —— 为什么用 `float64` 表示金额是个 Bug，以及正确的做法',
              '[聚合及其边界](lesson:go-ddd-04) —— 为什么 `Product` 只存 `SellerId` 而不存 `Seller`',
              '[仓储](lesson:go-ddd-05) —— 接口放进领域层，sqlc 放进基础设施层',
              '[CQRS、命令与查询](lesson:go-ddd-06) —— 在不上全套事件溯源的前提下拆分读写路径',
              '[领域事件与事务 Outbox](lesson:go-ddd-07) —— 如何可靠地通知系统其余部分',
              '[幂等命令](lesson:go-ddd-08) —— 在客户端重试风暴下避免重复写入',
              '[测试 DDD 代码库](lesson:go-ddd-09) —— 极速的领域单元测试，以及诚实的数据库集成测试',
            ],
          },
          {
            type: 'p',
            text: '如果你偏爱速查手册风格，[架构速查参考](lesson:go-ddd-10)一页汇总了分层规则与洋葱架构图，[常见问题解答（FAQ）](lesson:go-ddd-11)则回答了我被问得最多的问题——从“这难道不是过度设计吗？”开始。',
          },
        ],
      },
      {
        id: 'sec-is-it-worth-it',
        title: '这么做值得吗？',
        blocks: [
          {
            type: 'p',
            text: '这是一个很公道的问题，坦率的回答是：**并非总是值得。** 如果你的服务只是数据库之上的一层薄 CRUD，所有业务规则一句话就能说完，那么上 DDD 确实是额外开销。[FAQ](lesson:go-ddd-11) 里详细讨论了哪些时候我根本不会用它。',
          },
          {
            type: 'p',
            text: '但一旦真正的业务规则开始冒头——金钱、库存、权限，或者任何问起“系统该怎么处理”时业务方会回答“那得看情况”的地方——这里的模式就会立刻回本。不是因为它们看起来优雅，而是因为它们为每条规则提供了**唯一一个家**，并且让编译器去强制执行那些原本只能靠代码审查（Code Review）人工盯防的约束。',
          },
          {
            type: 'p',
            text: '从 [第 1 章：领域与通用语言](lesson:go-ddd-01) 开始吧。',
          },
        ],
      },
    ],
  },

  'go-ddd-01': {
    mode: 'translation',
    originalTitle: '1. The domain and its language',
    sourceUrl: 'https://sklinkert.github.io/go-ddd/tutorial/01-the-domain/',
    sourceMarkdownUrl: 'https://github.com/sklinkert/go-ddd/blob/main/docs/tutorial/01-the-domain.md',
    reading: '原文：Tutorial Chapter 1 — The domain and its language',
    chapters: [
      {
        number: '01',
        title: '1. The domain and its language',
        chineseTitle: '领域与通用语言',
        summary: '建立开发者与业务方共享的 Ubiquitous Language，并把核心业务规则隔离在无外部框架依赖的 domain 包中。',
      },
    ],
    intro: [
      {
        type: 'p',
        text: '在写下第一行 Go 代码之前，DDD 只向你提一个要求：**先就每个词的含义达成一致。**',
      },
      {
        type: 'p',
        text: '听起来像是老生常谈，其实从来不是。我参加过这样的会议：同一个词 “order（订单）”，对三个不同团队竟然代表三种完全不同的东西——结账前的购物车、已支付的交易单，以及履约发货任务。而代码库也忠实地把这份混乱映射了进去，长出了 `Order`、`OrderV2` 和 `PurchaseOrder` 三个彼此半重叠的结构体。',
      },
      {
        type: 'p',
        text: 'DDD 把解法称为**通用语言（ubiquitous language）**：一套由开发者与领域专家共享的词汇表，在**所有地方**统一使用——在口头讨论中、在需求工单里，最关键的是在代码里。如果业务方说的是“seller（卖家）”，那结构体就叫 `Seller`，数据库表就叫 `sellers`，接口路径就叫 `/sellers`。绝不要因为两位开发者审美不同，就在 API 里叫 `Vendor`，到了数据库里又改成 `Merchant`。',
      },
    ],
    sections: [
      {
        id: 'sec-marketplace',
        title: '我们要建模的集市领域',
        blocks: [
          {
            type: 'p',
            text: '这个模板挑选了一个既足够小、又能演练所有真实 DDD 模式的领域：一个集市（marketplace）。',
          },
          {
            type: 'ul',
            items: [
              '**Seller（卖家）**：上架商品出售的人。卖家拥有一个名称。',
              '**Product（商品）**：卖家提供的待售物品。商品拥有名称、价格，并且恰好归属于一位卖家。',
              '**Price（价格）**：就是金钱（Money）——既有数值，也有币种。“19.99”不是一个价格，“19.99 EUR”才是。',
            ],
          },
          {
            type: 'p',
            text: '这套模型是刻意设计得平淡无奇的。模板的重点在于模式本身，而不是业务有多炫酷——但即便如此袖珍的领域，也会立刻逼出真正有意思的设计决策：商品能脱离卖家独立存在吗？（不能。）价格可以为零吗？（对商品来说不行。）卖家被删除时，他名下的商品该怎么办？这里面的每一个问题都是**业务**问题，而代码应该在且仅在唯一一个地方给出答案。',
          },
        ],
      },
      {
        id: 'sec-where-language-lives',
        title: '通用语言在代码中的栖身之地',
        blocks: [
          {
            type: 'p',
            text: '先看 [`internal/`](https://github.com/sklinkert/go-ddd/tree/main/internal) 目录下的包结构布局：',
          },
          {
            type: 'code',
            lang: 'text',
            code: `internal/
├── domain/           # 领域模型：实体、值对象、领域事件、仓储接口
│   ├── entities/     # Product, Seller, Money, ...
│   ├── events/       # ProductCreated, ...
│   └── repositories/ # ProductRepository, SellerRepository（仅接口定义）
├── application/      # 用例编排：命令、查询、应用服务
├── infrastructure/   # Postgres、sqlc、outbox 中继器 —— 技术细节
└── interface/        # REST 控制器、DTO —— 外部投递机制`,
          },
          {
            type: 'p',
            text: '`domain` 包是整个系统的心脏，也是 `import` 最少的一层。打开 [`internal/domain/entities/product.go`](https://github.com/sklinkert/go-ddd/blob/main/internal/domain/entities/product.go) 看看它的导入区块：只有标准库、`google/uuid`，以及领域层自己的 `events` 包。没有 Echo，没有 pgx，没有 JSON 标签。领域层压根不知道 HTTP 或 SQL 的存在。',
          },
          {
            type: 'p',
            text: '这绝不是什么代码洁癖，而是让通用语言保持**稳定**的根本保障。HTTP 框架和数据库访问库总会更新换代，但“商品属于某个卖家”这条事实不会变。当模型摆脱了基础设施的缠绕，承载业务知识的代码就能挺过每一次技术迁移——我就亲手把这个模板从 GORM 迁移到了 sqlc，期间一行领域规则都没动过。',
          },
        ],
      },
      {
        id: 'sec-naming-is-design',
        title: '命名即设计',
        blocks: [
          {
            type: 'p',
            text: '模板中有几处命名决策特别值得留意，因为每一个名字背后都编码了一条业务规则：',
          },
          {
            type: 'ul',
            items: [
              '`NewProduct(name string, price Money, seller ValidatedSeller)` —— 构造函数接收的是 `ValidatedSeller`，而不是普通的 `Seller`。这个类型签名直接宣告：**你绝不能把一件商品挂到一个尚未通过校验的卖家名下。** 更多细节见 [第 2 章](lesson:go-ddd-02)。',
              '用 `Money`，而不是 `float64` —— 不带币种的价格就像一颗随时会被汇率引爆的定时炸弹。[第 3 章](lesson:go-ddd-03)专门讲透这件事。',
              '`Product` 上存的是 `SellerId uuid.UUID`，而不是 `Seller Seller` —— 商品只是按身份引用卖家，并不拥有卖家。这就是聚合边界，详见 [第 4 章](lesson:go-ddd-04)。',
            ],
          },
          {
            type: 'p',
            text: '这三者背后共通的哲学是：**让语言替你干活。** 每当你把一条业务规则表达为一种类型而不是一行注释，编译器就成了那个永远不会疲倦的代码审查员。',
          },
        ],
      },
      {
        id: 'sec-try-it',
        title: '动手试试',
        blocks: [
          {
            type: 'p',
            text: '克隆仓库并在代码里找出下面三个问题的答案——每一题都不应该超过一分钟，而“能在一分钟内找到”本身就是这套设计的意义所在：',
          },
          {
            type: 'code',
            lang: 'bash',
            code: `git clone https://github.com/sklinkert/go-ddd.git && cd go-ddd`,
          },
          {
            type: 'ol',
            items: [
              '一件合法商品的**全部**规则有哪些？（一个函数就给出了完整答案：`internal/domain/entities/product.go` 中的 `validate()`。）',
              '有任何外部代码能构造出金额为负数的 `Money` 吗？（试着写一小段导入 `entities` 的代码，看看编译器和构造函数分别允许你做什么。）',
              '如果新增一条规则：“同一卖家名下的商品名称必须唯一”，它应该放在哪里？先自己想一想，[第 4 章](lesson:go-ddd-04)里给出了我的答案。',
            ],
          },
          {
            type: 'p',
            text: '下一章：[自我守护的实体](lesson:go-ddd-02)。',
          },
        ],
      },
    ],
  },

  'go-ddd-02': {
    mode: 'translation',
    originalTitle: '2. Entities that guard themselves',
    sourceUrl: 'https://sklinkert.github.io/go-ddd/tutorial/02-entities/',
    sourceMarkdownUrl: 'https://github.com/sklinkert/go-ddd/blob/main/docs/tutorial/02-entities.md',
    reading: '原文：Tutorial Chapter 2 — Entities that guard themselves',
    chapters: [
      {
        number: '02',
        title: '2. Entities that guard themselves',
        chineseTitle: '自我守护的实体',
        summary: '通过构造函数确立出生即合法，再以 ValidatedEntity 类型包装把校验要求提升为编译期约束。',
      },
    ],
    intro: [
      {
        type: 'p',
        text: '**实体（entity）**是具有唯一标识（identity）和生命周期的领域对象。两件名称和价格完全相同的商品依然是两件不同的商品；决定每一件商品“之所以为它自己”的是它的 `Id`，而不是它的属性。实体会被创建、随时间演变、最终被删除——而在生命周期的每一步，某些条件必须始终成立，这些条件就是它的**不变量（invariants）**。',
      },
      {
        type: 'p',
        text: '大多数代码库里流传的“贫血版”实体长这样：',
      },
      {
        type: 'code',
        lang: 'go',
        code: `// 任何人都能随意破坏的结构体
type Product struct {
    Id    uuid.UUID
    Name  string
    Price float64
}`,
      },
      {
        type: 'p',
        text: '所有字段都是公开的，没有构造函数，没有任何规则。不变量只活在开发者的脑海里，以及散落在各个 Handler、Service 和定时任务中的 `if` 语句里。任何代码都能捏出一个名字为空、价格为负的商品，而且编译器还会一路放行。',
      },
    ],
    sections: [
      {
        id: 'sec-rule-one',
        title: '第一条铁律：用构造函数，不用结构体字面量',
        blocks: [
          {
            type: 'p',
            text: '模板里的 [`Product`](https://github.com/sklinkert/go-ddd/blob/main/internal/domain/entities/product.go) 通过构造函数创建，在“出生”的那一刻就确立好所有不变量：',
          },
          {
            type: 'code',
            lang: 'go',
            code: `func NewProduct(name string, price Money, seller ValidatedSeller) *Product {
    product := &Product{
        Id:        uuid.Must(uuid.NewV7()),
        CreatedAt: time.Now(),
        UpdatedAt: time.Now(),
        Name:      name,
        Price:     price,
        SellerId:  seller.Id,
    }

    product.recordEvent(events.NewProductCreated(
        product.Id, name, price.MinorUnits(), string(price.Currency()), seller.Id))

    return product
}`,
          },
          {
            type: 'p',
            text: '这里为整个系统一次性定下了三件事：',
          },
          {
            type: 'ol',
            items: [
              '**身份标识由领域层分配。** UUIDv7（按时间有序，因此数据库索引表现非常友好）是在构造函数里生成的——既不交给数据库自增，也不依赖外部调用方传入。商品在触碰 Postgres 之前就已经拥有了自己的身份。',
              '**价格是 `Money` 类型**，正如我们将在 [第 3 章](lesson:go-ddd-03)看到的，它根本不可能以非法状态存在。',
              '**卖家参数是 `ValidatedSeller` 类型。** 不是 `Seller`，而是 `ValidatedSeller`。你从字面意义上就无法拿一个未经校验的卖家来调用这个函数——类型压根对不上。',
            ],
          },
          {
            type: 'p',
            text: '这第三点正是本模板最具代表性的设计模式，我们来把它彻底拆开看。',
          },
        ],
      },
      {
        id: 'sec-validated-entity',
        title: '已校验实体模式（The validated-entity pattern）',
        blocks: [
          {
            type: 'p',
            text: '它解决的是一个普遍痛点：在大多数代码库里，“我手里这个结构体校验过了吗？”是一个无解的问题。一个 `*Product` 可能来自构造函数，也可能来自 JSON 反序列化，或者来自更新到一半的缓存——你无从得知，于是防御性代码到处重复校验，久而久之各处校验口径越漂越远。',
          },
          {
            type: 'p',
            text: '这个模板直接把“已校验”变成了一种**类型**：',
          },
          {
            type: 'code',
            lang: 'go',
            code: `type ValidatedProduct struct {
    Product
    isValidated bool
}

func NewValidatedProduct(product *Product) (*ValidatedProduct, error) {
    if err := product.validate(); err != nil {
        return nil, err
    }

    return &ValidatedProduct{
        Product:     *product,
        isValidated: true,
    }, nil
}`,
          },
          {
            type: 'p',
            text: '`isValidated` 是未导出字段，因此在 `entities` 包之外，获得一个有效 `ValidatedProduct` 的唯一途径就是把 `Product` 送进 `NewValidatedProduct`——从而必然经过 `validate()`：',
          },
          {
            type: 'code',
            lang: 'go',
            code: `func (p *Product) validate() error {
    if p.Name == "" {
        return fmt.Errorf("%w: name must not be empty", ErrValidation)
    }
    if p.Price.MinorUnits() == 0 {
        return fmt.Errorf("%w: price must be greater than 0", ErrValidation)
    }
    if p.SellerId == uuid.Nil {
        return fmt.Errorf("%w: seller id must not be empty", ErrValidation)
    }
    if p.CreatedAt.After(p.UpdatedAt) {
        return fmt.Errorf("%w: created_at must be before updated_at", ErrValidation)
    }

    return nil
}`,
          },
          {
            type: 'p',
            text: '现在看看下游代码就能提出怎样强硬的要求。仓储接口直接声明它只接收已校验类型：',
          },
          {
            type: 'code',
            lang: 'go',
            code: `type ProductRepository interface {
    Create(ctx context.Context, product *entities.ValidatedProduct) (*entities.Product, error)
    // ...
}`,
          },
          {
            type: 'p',
            text: '函数签名本身**就是**保证：任何未经校验的数据都到不了数据库，而且由编译器强制把关。不需要人工审查，不需要写“别忘了调 `Validate()`！”的注释。忘了就是编译期类型错误。',
          },
          {
            type: 'p',
            text: '同时注意，每一条检查都用 `%w` 包装了 [`errors.go`](https://github.com/sklinkert/go-ddd/blob/main/internal/domain/entities/errors.go) 中定义的哨兵错误 `ErrValidation`。REST 层只需要判断 `errors.Is(err, ErrValidation)` 就能直接映射成 HTTP 400，完全不用解析错误字符串——领域层用错误类型说话，边界层负责翻译。',
          },
        ],
      },
      {
        id: 'sec-mutation-methods',
        title: '状态变更必须经由方法',
        blocks: [
          {
            type: 'p',
            text: '实体是会变化的，而每一次变化都必须重新确立不变量。因此字段变更通过专门的方法进行，并在结尾调用 `validate()`：',
          },
          {
            type: 'code',
            lang: 'go',
            code: `func (p *Product) UpdatePrice(price Money) error {
    p.Price = price
    p.UpdatedAt = time.Now()

    return p.validate()
}`,
          },
          {
            type: 'p',
            text: '这套做法真的防弹到滴水不漏吗？并非如此——`Product` 的字段依然是导出的（持久化层需要读取它们），所以如果哪位同事铁了心要写 `p.Price = Money{}` 直接篡改，Go 语言在不引入沉重仪式感的前提下确实拦不住。这个模式的主张更克制，但在工程实践中完全够用：让**最顺手的路径**和**代码审查默认期待的路径**就是安全路径，并在仓储边界强硬要求已校验类型。在我把这套模式跑在生产代码里的好几年里，从来没有出过“有人故意绕过构造函数”的 Bug；真正的线上事故，全出在压根没有构造函数可绕过的代码库里。',
          },
        ],
      },
      {
        id: 'sec-edge-validation',
        title: '那 API 边界层的校验怎么办？',
        blocks: [
          {
            type: 'p',
            text: '你可能会反驳：我的 HTTP 层本来就在做请求校验啊。**保留它！** 边界层校验与领域层校验回答的是两个完全不同的问题：',
          },
          {
            type: 'ul',
            items: [
              '**边界层问的是**：*这个请求格式对不对？*（`price_minor_units` 是不是数字？`seller_id` 是不是合法的 UUID？）',
              '**领域层问的是**：*这是不是一件合法的商品？*（价格是不是正数？卖家是否存在且通过了校验？）',
            ],
          },
          {
            type: 'p',
            text: '边界校验关乎通信协议，它能快速返回友好的 400 提示。领域校验关乎业务真相，无论调用来自哪里都会执行——今天是 HTTP，明天是消息消费者，后天可能是凌晨两点的历史数据回填脚本。解决“校验散落各处”的方法，并不是强行只留一个校验点，而是让每条规则都呆在**唯一正确**的那个层次里。',
          },
        ],
      },
      {
        id: 'sec-try-it',
        title: '动手试试',
        blocks: [
          {
            type: 'ol',
            items: [
              '删掉 `validate()` 中的 `Price.MinorUnits() == 0` 检查，然后运行 `go test ./internal/...` —— 观察哪些测试失败了，并读一读它们的断言。测试套件本身就是不变量的活文档。',
              '新增一条规则：商品名称最长不超过 200 个字符。留意你总共只需要修改恰好两个文件——实体文件和它的测试文件。',
              '试着用普通的 `*Product` 去调用 `productRepository.Create`。欣赏一下编译器报出的错误吧，那条报错正是这个模式在发挥作用。',
            ],
          },
          {
            type: 'p',
            text: '下一章：[值对象，从 Money 说起](lesson:go-ddd-03) —— 把同样的“让非法状态无法构造”思想，从拥有身份的对象应用到纯粹的值上。',
          },
        ],
      },
    ],
  },

  'go-ddd-03': {
    mode: 'translation',
    originalTitle: '3. Value objects, starting with Money',
    sourceUrl: 'https://sklinkert.github.io/go-ddd/tutorial/03-value-objects/',
    sourceMarkdownUrl: 'https://github.com/sklinkert/go-ddd/blob/main/docs/tutorial/03-value-objects.md',
    reading: '原文：Tutorial Chapter 3 — Value objects, starting with Money',
    chapters: [
      {
        number: '03',
        title: '3. Value objects, starting with Money',
        chineseTitle: '值对象，从 Money 说起',
        summary: '剖析浮点金额的精度与单位隐患，构建基于 ISO 4217 最小货币单位的不可变 Money 值对象并守住 JSON 边界。',
      },
    ],
    intro: [
      {
        type: 'p',
        text: '实体拥有身份，而**值对象（value objects）**只有值本身。两个 19.99 EUR 的 `Money` 并不是“碰巧相等的两笔钱”——它们就是同一个值，就像两个数字 7 本质上是同一个数一样。这句定义听起来有点玄乎，但一旦落到代码上，它的收益立竿见影：值对象是不可变的、在构造时即完成校验、按值比较，而且可以放心地随意复制和传递。',
      },
      {
        type: 'p',
        text: 'Money 是最具代表性的值对象，因为把它写错的代价从字面意义上就非常昂贵。它也是我在真实项目里见过最泛滥的 Bug：结构体里躺着一个 `Price float64`，而团队还信誓旦旦地说“数字看起来挺正常的呀”。',
      },
    ],
    sections: [
      {
        id: 'sec-float64-broken',
        title: '为什么 float64 存钱是彻底错误的',
        blocks: [
          {
            type: 'p',
            text: '不是“有风险”，而是**彻底错误**。二进制浮点数根本无法精确表示大多数十进制小数。大家耳熟能详的冷笑话是 `0.1 + 0.2 == 0.3` 为 `false`，但真正在生产环境咬人的是累加过程中的精度漂移：',
          },
          {
            type: 'code',
            lang: 'go',
            code: `var total float64
for i := 0; i < 1000; i++ {
    total += 0.10 // 每笔 10 美分手续费，累加一千次
}
fmt.Println(total)        // 99.9999999999986
fmt.Println(total == 100) // false`,
          },
          {
            type: 'p',
            text: '仅仅累加一千笔 10 美分的费用，精确相等比较就已经彻底失灵了。把这个结果送进 `>= threshold` 门槛判断，或者拿去和支付渠道对账，你就会陷入到处补 epsilon 误差比较的打地鼠噩梦。',
          },
          {
            type: 'p',
            text: '而且 `float64` 还有第二个更隐蔽的毛病：**它只是一个裸数字。** `19.99` 到底是什么？欧元？美元？还是已经换算成分了？我排查过一起真实的线上事故：上游服务发送的是欧元，下游服务却把同一个字段当成了欧分来读。类型系统眼睁睁放过了这笔差了 100 倍的定价错误，因为在编译器眼里 `float64 == float64`。',
          },
        ],
      },
      {
        id: 'sec-money-value-object',
        title: 'Money 值对象的设计',
        blocks: [
          {
            type: 'p',
            text: '解法就在 [`internal/domain/entities/money.go`](https://github.com/sklinkert/go-ddd/blob/main/internal/domain/entities/money.go) 里：使用整数最小货币单位，绑定币种，且两个字段全部未导出。',
          },
          {
            type: 'code',
            lang: 'go',
            code: `type Currency string

const (
    EUR Currency = "EUR"
    USD Currency = "USD"
)

// supportedCurrencies 将每个支持的币种映射到其 ISO 4217
// 最小单位小数位数（指数）。并非所有货币都是两位小数：
// JPY、KRW、CLP、ISK 是 0 位；BHD、JOD、KWD、OMR、TND 是 3 位。
var supportedCurrencies = map[Currency]int{
    EUR: 2,
    USD: 2,
}

// Money 是一个不可变值对象，使用 ISO 4217 最小货币单位存储金额
// （EUR/USD 为分，JPY 为日元，BHD 为费尔），从而彻底避免浮点舍入误差。
type Money struct {
    minorUnits int64
    currency   Currency
}

func NewMoney(minorUnits int64, currency Currency) (Money, error) {
    if minorUnits < 0 {
        return Money{}, fmt.Errorf("%w: amount must not be negative", ErrValidation)
    }
    if _, ok := supportedCurrencies[currency]; !ok {
        return Money{}, fmt.Errorf("%w: unsupported currency %q", ErrValidation, currency)
    }

    return Money{minorUnits: minorUnits, currency: currency}, nil
}

func (m Money) MinorUnits() int64  { return m.minorUnits }
func (m Money) Currency() Currency { return m.currency }`,
          },
          {
            type: 'p',
            text: '逐条拆解背后的设计决策：',
          },
          {
            type: 'p',
            text: '**未导出字段，唯一构造函数。** 由于 `minorUnits` 和 `currency` 均未导出，在包外构造 `Money` 的唯一方式就是调用 `NewMoney`。整个系统里的每一个 `Money` 都必然通过了非负校验和币种白名单检查，不存在“先随便构造，以后再校验”而被人遗忘的岔路。这正是 [第 2 章](lesson:go-ddd-02) 思想的彻底延伸：对于值对象，因为没人需要原地修改它，我们完全可以让非法状态在类型层面**彻底不可表示**。',
          },
          {
            type: 'p',
            text: '**叫 “minor units（最小单位）”，而不是 “cents（分）”。** 这个类型的第一版曾经把字段命名为 `cents`，一位眼尖的读者立刻指出了里面的陷阱：“分”只对两位小数的货币成立。ISO 4217 为每种货币定义了各自的*最小单位指数*——日元（JPY）、韩元（KRW）、智利比索（CLP）和冰岛克朗（ISK）的小数位是 0（日元没有“分”），而巴林第纳尔（BHD）、约旦第纳尔（JOD）、科威特第纳尔（KWD）、阿曼里亚尔（OMR）和突尼斯第纳尔（TND）则是 3 位小数。如果字段叫 `cents`，将来有人接入日元时很容易随手除以 100，直接把 ¥5000 变成 ¥50。采用币种中性的命名，再把小数位数维护在白名单映射表里，既诚实又安全，`String()` 格式化时也会按表里的指数计算，而不是硬编码除以 100。',
          },
          {
            type: 'p',
            text: '**用整型最小单位，不用 `big.Rat` 或高精度小数库。** `int64` 最小单位天然支持精确加法和比较，在数据库里排序和建索引也毫无负担，量程覆盖大约 ±9200 万亿美元。对于商品价格和账户余额，最小单位整数就是那种朴实但绝对管用的答案。（如果是外汇汇率或复利计息，再换用 decimal 类型——那是另一个问题。）',
          },
          {
            type: 'p',
            text: '**币种本身参与相等性判断。** `Money` 是一个可比较结构体，因此 `==` 会同时比较金额和币种：`NewMoney(1000, EUR) != NewMoney(1000, USD)`。“把欧元当欧分”这类 Bug 现在会在类型层面暴露，而不是等到财务核对电子表格时才炸雷。',
          },
          {
            type: 'p',
            text: '**币种采用白名单机制。** 列表里只有两项看起来很克制，这正是刻意为之。业务支持哪些币种，应该由**领域层**说了算。新增一种币种只需要改一行代码，但这一行会逼着开发者停下来思考片刻——顺便查清楚它对应的 ISO 4217 小数位——比起稀里糊涂接受客户端传来的 `"BTC"` 或 `"EURO"`，这恰恰是你想要的摩擦感。',
          },
        ],
      },
      {
        id: 'sec-immutability',
        title: '不可变性如何改变算术运算的写法',
        blocks: [
          {
            type: 'p',
            text: '`Money` 上没有 `SetMinorUnits` 方法。如果模板以后需要加法 `Add`，它会返回一个**新值**：',
          },
          {
            type: 'code',
            lang: 'go',
            code: `func (m Money) Add(other Money) (Money, error) {
    if m.currency != other.currency {
        return Money{}, fmt.Errorf("%w: cannot add %s to %s", ErrValidation, other.currency, m.currency)
    }
    return NewMoney(m.minorUnits+other.minorUnits, m.currency)
}`,
          },
          {
            type: 'p',
            text: '注意这个函数签名如何迫使你做出明确决策：`EUR + USD` 究竟意味着什么？我的答案是“直接报错——换汇必须是一次显式的领域操作，必须带上汇率和时间戳，绝不能隐式发生”。你的业务也许有不同答案，但值对象迫使你在唯一一个地方一次性想清楚，而不是在每次做加法的地方各自发挥。',
          },
        ],
      },
      {
        id: 'sec-json-edges',
        title: '守住边界：JSON 序列化与反序列化',
        blocks: [
          {
            type: 'p',
            text: '值对象的防线再坚固，也取决于它最薄弱的边界。金钱数据会频繁穿越进程边界——API、数据库、Outbox 消息——每一次穿越都是非法值偷渡进来的机会。最隐蔽的入口是 JSON：`encoding/json` 默认会通过反射直接往结构体字段里写值，绕过你的构造函数。由于字段未导出，它写不进去，于是模板实现了自定义接口，把反序列化**重新导回** `NewMoney`：',
          },
          {
            type: 'code',
            lang: 'go',
            code: `// UnmarshalJSON 统一经由 NewMoney 构造，确保 Money 绝不会反序列化成非法状态。
func (m *Money) UnmarshalJSON(data []byte) error {
    var raw moneyJSON
    if err := json.Unmarshal(data, &raw); err != nil {
        return err
    }

    money, err := NewMoney(raw.MinorUnits, raw.Currency)
    if err != nil {
        return err
    }

    *m = money
    return nil
}`,
          },
          {
            type: 'p',
            text: '既然序列化出去的时候已经是合法值了，为什么反序列化回来还要多此一举再校验？因为 JSON 并不只来自你自己。它可能来自去年旧版代码写进 Outbox 表的历史记录、来自另一个服务发来的队列消息，或者来自某人手改过的测试夹具。入口处重新校验不过多花两次比较，却把一整类隐患彻底封死了。',
          },
          {
            type: 'p',
            text: '而在 REST 接口边界上，DTO 根本不直接暴露领域类型——它显式携带 `price_minor_units` 和 `currency` 两个基础类型字段。这个直白的字段名发挥了实实在在的作用：没有任何客户端开发者会纠结自己到底该传 `19.99` 还是 `1999`。',
          },
        ],
      },
      {
        id: 'sec-sharp-edges',
        title: '我主动告诉你这些容易割手的坑',
        blocks: [
          {
            type: 'ul',
            items: [
              '**格式化是否正确，完全取决于指数表是否准确。** `String()` 会根据白名单里每种货币的小数位推导除数，所以日元（0 位小数）和科威特第纳尔（3 位小数）在加入的第一天就能正确格式化——前提是添加它的人查对了指数。这张表就是契约，填错一行，所有展示都会跟着错。',
              '**除法依然存在舍入问题。** 整数最小单位让加法绝对精确，但把 100 分成三份依然是 33 + 33 + 34。你需要明确的分摊策略（最大余数法很好用），并且一旦完成分摊，**务必持久化分摊结果**——退款时必须镜像还原当初的拆分结果，绝不能重新算一遍。',
              '**真正高发的金钱 Bug 往往出在数据接入边界的解析环节。** 某家银行 API 传来的 `"5000"` JPY 表示的是 5000 日元，而不是什么 50.00。务必在把外部输入转成系统内部整数之前，就结合币种完成解析。',
            ],
          },
        ],
      },
      {
        id: 'sec-beyond-money',
        title: '不止于 Money',
        blocks: [
          {
            type: 'p',
            text: '这套模式可以推广到一切“由值定义且带有业务约束”的概念：电子邮箱地址、百分比、日期区间、国家代码、带单位的数量。判断“这该不该做成一个值对象”的试金石很简单：**我是不是在好几个地方反复校验同一种数据结构？** 如果是，就给它一个类型和一个构造函数，然后把散落各处的检查统统删掉。',
          },
        ],
      },
      {
        id: 'sec-try-it',
        title: '动手试试',
        blocks: [
          {
            type: 'ol',
            items: [
              '在白名单里添加 `GBP`（小数位 2）并补上测试。改一行代码加一条断言——感受一下扩展值对象有多轻松。接着再想想换成添加 `JPY` 会怎样：指数表已经把格式化逻辑都替你处理好了。',
              '实现一个 `Sub(other Money)` 方法，并决定结果为负时应该怎么办。（没有放之四海而皆准的标准答案：账户余额可能允许透支为负，商品价格则不行。这由你的领域说了算。）',
              '把一个 `Money` 做一次 `json.Marshal` / `json.Unmarshal` 往返，然后手动把 JSON 改成 `"currency": "XXX"` 再反序列化一次，亲眼看看构造函数如何把它拒之门外。',
            ],
          },
          {
            type: 'p',
            text: '下一章：[聚合及其边界](lesson:go-ddd-04) —— 为什么 `Product` 只保存 `SellerId`，而不直接持有 `Seller`。',
          },
        ],
      },
    ],
  },

  'go-ddd-04': {
    mode: 'translation',
    originalTitle: '4. Aggregates and their boundaries',
    sourceUrl: 'https://sklinkert.github.io/go-ddd/tutorial/04-aggregates/',
    sourceMarkdownUrl: 'https://github.com/sklinkert/go-ddd/blob/main/docs/tutorial/04-aggregates.md',
    reading: '原文：Tutorial Chapter 4 — Aggregates and their boundaries',
    chapters: [
      {
        number: '04',
        title: '4. Aggregates and their boundaries',
        chineseTitle: '聚合及其边界',
        summary: '以强一致不变量而非外键划定聚合边界，跨聚合一律按 ID 引用，坚持小聚合设计。',
      },
    ],
    intro: [
      {
        type: 'p',
        text: '从这一章开始，DDD 不再只是“把结构体写得更漂亮”，而是真正进入了架构设计的范畴。**聚合（Aggregates）**回答的是每个不断长大的代码库最终都躲不开的两个问题：',
      },
      {
        type: 'ol',
        items: [
          '当我修改这个对象时，还有哪些东西必须**在同一个事务里**一起改变？',
          '当我加载这个对象时，到底要把多大一片对象图一起拽进内存？',
        ],
      },
      {
        type: 'p',
        text: '这两个问题一旦答错，你就会落入两种失败模式之一：要么万物相连、牵一发而动全身——查一件商品顺手把卖家、卖家名下所有其他商品、全部评论连带 ORM 生成的 14 表 JOIN 一起拖出来；要么一致性规则悄悄横跨了独立保存的多个对象，最终在数据库里留下一堆业务上根本不可能合法的脏状态。',
      },
    ],
    sections: [
      {
        id: 'sec-ref-by-id',
        title: '核心准则：跨聚合一律通过 ID 引用',
        blocks: [
          {
            type: 'p',
            text: '聚合是一组必须协同变更的对象簇，其中有一个实体担任**聚合根（aggregate root）**——也就是唯一的外部入口。边界之内的一切一起加载、一起修改、在同一个事务里一起保存；边界**之外**的一切，一律只通过身份 ID 引用。',
          },
          {
            type: 'p',
            text: '在我们的集市领域里，`Seller` 和 `Product` 是**两个独立的聚合**。看看 `Product` 里面存了什么：',
          },
          {
            type: 'code',
            lang: 'go',
            code: `type Product struct {
    Id        uuid.UUID
    CreatedAt time.Time
    UpdatedAt time.Time
    Name      string
    Price     Money
    SellerId  uuid.UUID   // 通过 Id 引用 —— 而不是：Seller Seller

    domainEvents []events.DomainEvent
}`,
          },
          {
            type: 'p',
            text: '存的是 `SellerId uuid.UUID`，而不是嵌入一个完整的 `Seller`。这个模板更早的版本确实曾把整个卖家对象嵌了进去，结果精准踩中了这条规则所预言的全部坑：',
          },
          {
            type: 'ul',
            items: [
              '**所有权撕裂（Torn ownership）。** 内存里同时存在多份卖家名称——一份在卖家聚合上，另一份嵌在每件商品里——卖家改名之后，谁也说不清哪一份才算数。',
              '**事务悄悄膨胀（Transactional creep）。** 给卖家改个名字，技术上竟然牵连修改了所有嵌入它的商品。这到底该不该更新商品的 `UpdatedAt`？要不要锁商品表行？没人做过决定，全凭 ORM 暗箱操作。',
              '**加载膨胀（Loading bloat）。** 无论当前用例需不需要卖家信息，只要查一件商品就不得不把卖家整坨拖出来。',
            ],
          },
          {
            type: 'p',
            text: '改成 ID 引用之后，每个聚合都拥有清晰唯一的归属、唯一一条事务边界和唯一一种加载方式。如果某个用例确实需要把商品和卖家详情一起展示出来，由**应用层**显式加载这两个聚合——一目了然、意图明确、评审起来也轻松得多。',
          },
        ],
      },
      {
        id: 'sec-invariants-not-fk',
        title: '边界来自业务不变量，而不是数据库外键',
        blocks: [
          {
            type: 'p',
            text: '机械规则（“按 ID 引用”）很容易记，真正考验设计功力的是*边界线该画在哪里*。判断标准只有一条：**哪些规则必须做到即时强一致？**',
          },
          {
            type: 'p',
            text: '任何在每一次事务提交时都必须严格成立的不变量，都属于同一个聚合内部；而允许存在短暂延迟的规则，则可以跨越聚合，通过领域事件或边界检查来协同达成。',
          },
          {
            type: 'p',
            text: '拿集市里的几个具体例子推演一下：',
          },
          {
            type: 'ul',
            items: [
              '**“商品价格必须为正数。”** 只涉及商品本身。归属 `Product` 聚合内部——在 `validate()` 里强制把关。',
              '**“商品必须属于一位通过校验的卖家。”** 跨越了两个聚合。模板选择在**创建时刻**通过类型系统强制保证——`NewProduct` 要求传入 `ValidatedSeller`：',
            ],
          },
          {
            type: 'code',
            lang: 'go',
            code: `// NewProduct 要求传入 ValidatedSeller，因此商品永远只能挂在通过校验的卖家名下。
// 商品本身只保存卖家的 Id：卖家是独立聚合，绝不能直接嵌入。
func NewProduct(name string, price Money, seller ValidatedSeller) *Product {`,
          },
          {
            type: 'p',
            text: '留意这个设计背后的坦诚：它保证的是*创建商品的那一刻*卖家是合法的，但并不保证一周后卖家一定还存在——那是跨聚合的关注点，刻意不作为硬不变量处理。如果业务决定删除卖家时要同步处理其名下商品，那就是一个独立用例（连带删除？标记孤立？还是禁止删除？），应该在应用层编排，或者监听 `SellerDeleted` 领域事件来响应。在聚合之间选择*最终一致性*并不是妥协，而是让设计诚实地反映业务真正的要求。',
          },
          {
            type: 'ul',
            items: [
              '**“同一卖家名下的商品名称必须唯一。”** 目前的集市并没有这条规则，但它是最经典的架构陷阱，所以我们拿它来做一次推演。最诱人的做法是把 `Seller` 做成一个包含名下全部商品的大聚合，好把唯一性放进同一边界内。请务必抵制这种诱惑：这会让每一次商品操作都变成“加载卖家所有商品”，而且两个并发上架操作会同时锁死在同一个卖家聚合上。如果真来了这条需求，我的方案是：**保持小聚合不变，用数据库的联合唯一索引 `(seller_id, name)` 来兜底唯一性**——这是一次深思熟虑、白纸黑字记录下来的例外，让基础设施以原子且低成本的方式强制执行一条领域规则。教条主义在唯一索引面前必须让路。',
            ],
          },
        ],
      },
      {
        id: 'sec-small-aggregates',
        title: '小聚合必胜',
        blocks: [
          {
            type: 'p',
            text: '把聚合越做越大的引力是非常真实的——因为万物看起来似乎都彼此关联。但实战经验给出的结论恰恰相反：**在满足不变量的前提下，聚合越小越好。** 大聚合会让写入串行化（每次修改都要锁住聚合根）、撑爆加载开销，还会把未来的数据迁移变成考古挖掘。这个集市模板里的聚合每个都只包含一个实体，这并不是因为业务太简单；在绝大多数划分得当的生产系统里，聚合本来也就只是一个实体加上几个值对象。',
          },
          {
            type: 'p',
            text: '这是我画聚合边界时真正会照着核对的清单：',
          },
          {
            type: 'ol',
            items: [
              '列出所有不变量。其中哪些必须在**每一次**提交时绝对成立？',
              '只把那些被强一致不变量绑在一起的对象圈进同一边界。其余一切：用 ID 引用。',
              '检查写入竞争。两个用户会不会经常同时修改这个聚合？如果会，边界大概率划大了。',
              '检查加载体积。如果常规读取就会拉出好几兆数据，结论同上。',
            ],
          },
        ],
      },
      {
        id: 'sec-what-repo-sees',
        title: '仓储层眼中的聚合',
        blocks: [
          {
            type: 'p',
            text: '聚合边界直接决定了仓储的形态，这也是为什么 [第 5 章](lesson:go-ddd-05) 紧接其后。**一个聚合根对应一个仓储**——`ProductRepository`、`SellerRepository`——绝不为聚合边界内部的任何子对象单独建仓储。你永远不会去单独加载“某个商品的事件”或“半个卖家”；你总是通过聚合根完整地加载和保存整个聚合。',
          },
          {
            type: 'p',
            text: '对于被 ORM 折磨怕了的工程师来说，回报极其丰厚：没有延迟加载（lazy loading），没有悄无声息的 N+1 查询，没有意外级联保存整片对象图的惊吓。每个仓储只读写一个小小的对象簇，底层的 SQL（在本模板里由 sqlc 生成）朴实无华、清晰可查。',
          },
        ],
      },
      {
        id: 'sec-try-it',
        title: '动手试试',
        blocks: [
          {
            type: 'ol',
            items: [
              '去 [`seller.go`](https://github.com/sklinkert/go-ddd/blob/main/internal/domain/entities/seller.go) 里找出 `Seller` 需要提交前强制守住的不变量。你会发现清单很短——这正是好设计的特征。',
              '试着加入一个新概念 `Review`（买家对商品的评价）：它应该独立成一个聚合，还是放进 `Product` 聚合内部？对照上面的清单过一遍：到底有没有哪条不变量非得把评论塞进商品事务里不可？（我一条都找不出来——评论应该是一个持有 `ProductId` 的独立聚合。）',
              '在纸上对比一下“删除卖家时同步删除其商品”的两种实现：应用层用例编排 vs. 领域事件处理器。当系统新增第二种入口（比如管理后台 CLI 工具）时，哪一种不用写重复逻辑就能自然成立？',
            ],
          },
          {
            type: 'p',
            text: '下一章：[仓储](lesson:go-ddd-05) —— 接口留在领域层，SQL 留在基础设施层，让依赖箭头指向你真正希望的方向。',
          },
        ],
      },
    ],
  },

  'go-ddd-05': {
    mode: 'translation',
    originalTitle: '5. Repositories',
    sourceUrl: 'https://sklinkert.github.io/go-ddd/tutorial/05-repositories/',
    sourceMarkdownUrl: 'https://github.com/sklinkert/go-ddd/blob/main/docs/tutorial/05-repositories.md',
    reading: '原文：Tutorial Chapter 5 — Repositories',
    chapters: [
      {
        number: '05',
        title: '5. Repositories',
        chineseTitle: '仓储',
        summary: '用依赖倒置把持久化接口留在领域层，用 sqlc 做显式映射，并在仓储边界封装聚合级事务与领域哨兵错误。',
      },
    ],
    intro: [
      {
        type: 'p',
        text: '**仓储（repository）**给领域层营造出一种“内存中聚合集合”的错觉：按 ID 取一个、取全部、新增、更新、删除。藏在这层抽象背后的是真实的数据库——但领域层根本看不见它，一切都归功于本章真正要讲的那条结构决策：',
      },
      {
        type: 'p',
        text: '**接口定义在领域层，具体实现放在基础设施层。**',
      },
    ],
    sections: [
      {
        id: 'sec-dependency-inward',
        title: '依赖箭头永远向内指',
        blocks: [
          {
            type: 'p',
            text: '这就是领域层眼中的完整 [`ProductRepository`](https://github.com/sklinkert/go-ddd/blob/main/internal/domain/repositories/product_repository.go)：',
          },
          {
            type: 'code',
            lang: 'go',
            code: `package repositories

type ProductRepository interface {
    Create(ctx context.Context, product *entities.ValidatedProduct) (*entities.Product, error)
    FindById(ctx context.Context, id uuid.UUID) (*entities.Product, error)
    FindAll(ctx context.Context) ([]*entities.Product, error)
    Update(ctx context.Context, product *entities.ValidatedProduct) (*entities.Product, error)
    Delete(ctx context.Context, id uuid.UUID) error
}`,
          },
          {
            type: 'p',
            text: '先看这里**没有**什么：没有 `*sql.DB`，没有 pgx 类型，没有 SQL 字符串，没有 ORM 会话对象。再看这里**有**什么：写方法签名里赫然要求传入 `ValidatedProduct`——也就是 [第 2 章](lesson:go-ddd-02) 建立的类型级保证，确保任何未校验数据都进不了存储。',
          },
          {
            type: 'p',
            text: '按照直觉写代码，领域层通常会去依赖数据库包；而这层接口把箭头彻底反转了：**由基础设施层依赖领域层**，去实现领域层所拥有的接口。Postgres 就此变成了一个可插拔插件。这是真正干活的依赖倒置，绝非形式主义：',
          },
          {
            type: 'ul',
            items: [
              '应用服务可以直接搭配内存假实现（in-memory fake）跑测试——不需要 Docker，不需要套娃式 Mock 框架，单测毫秒级跑完。',
              '存储引擎真的可替换。这不是纸上谈兵：这个模板就是从 GORM 迁到 sqlc/pgx 的，领域层和应用层一行未改。',
              '领域层允许持久化层做的所有操作，全部枚举在这一个小小的接口里。服务层没法“顺手跑一条野 SQL”——如果新用例需要新的访问模式，接口就必须显式扩张，在代码审查时一眼就能看见。',
            ],
          },
        ],
      },
      {
        id: 'sec-one-repo-per-root',
        title: '一个聚合根对应一个仓储',
        blocks: [
          {
            type: 'p',
            text: '[第 4 章](lesson:go-ddd-04) 划定了边界，仓储则严格遵守边界。系统里有 `ProductRepository` 和 `SellerRepository`，但永远不会出现 `ProductEventRepository` 或 `MoneyRepository`——你只通过聚合根整体加载和保存*聚合*。正是这条纪律根除了 N+1 查询与延迟加载问题：没有任何聚合会被只加载一半，也没有任何内部子对象会被绕开聚合根单独存盘。',
          },
        ],
      },
      {
        id: 'sec-sqlc-not-orm',
        title: '底层实现：选择 sqlc，而不是 ORM',
        blocks: [
          {
            type: 'p',
            text: '具体实现 [`SqlcProductRepository`](https://github.com/sklinkert/go-ddd/blob/main/internal/infrastructure/db/postgres/sqlc_product_repository.go) 基于 [sqlc](https://sqlc.dev) 构建：你在 `.sql` 文件里写实打实的 SQL，sqlc 在构建期生成类型安全的 Go 代码。每条查询都直白得一眼就能审查：',
          },
          {
            type: 'code',
            lang: 'sql',
            code: `-- name: GetProductById :one
SELECT p.id, p.name, p.price_minor_units, p.currency, p.seller_id, p.created_at, p.updated_at
FROM products p
JOIN sellers s ON p.seller_id = s.id
WHERE p.id = $1 AND p.deleted_at IS NULL AND s.deleted_at IS NULL;`,
          },
          {
            type: 'p',
            text: '在 DDD 代码库里，我偏爱 sqlc 胜过 ORM，原因非常明确：**数据库行与领域对象之间的映射，正是业务不变量最容易漏水的缝隙**，所以我希望这层映射足够显式、足够“笨”。不要让运行时反射偷偷决定什么时候加载什么关联，也不要让 `save()` 沿着聚合设计本不允许存在的对象图四处级联。SQL 写着什么，它在编译期就老老实实只做什么。',
          },
          {
            type: 'p',
            text: '（这里的软删除条件 `deleted_at IS NULL` 也顺带说明了为什么查询细节属于实现层：“已删除的商品视作不存在”在唯一经过审查的地方统一落到了每一条读查询中。）',
          },
        ],
      },
      {
        id: 'sec-reconstruction',
        title: '从数据库重建对象也要过构造函数',
        blocks: [
          {
            type: 'p',
            text: '从数据库读出一行数据同样是一次边界穿越，[第 3 章](lesson:go-ddd-03) 的规则在这里照样适用——重建实体时必须经由带校验的构造函数：',
          },
          {
            type: 'code',
            lang: 'go',
            code: `func productFromRow(id uuid.UUID, name string, priceMinorUnits int64, currency string, /* ... */) (*entities.Product, error) {
    price, err := entities.NewMoney(priceMinorUnits, entities.Currency(currency))
    if err != nil {
        return nil, err
    }

    return &entities.Product{
        Id:    id,
        Name:  name,
        Price: price,
        // ...
    }, nil
}`,
          },
          {
            type: 'p',
            text: "假如有人手动改库把某行写成了 `currency = 'XXX'`，仓储会直接拒绝把这行数据物化成对象，而不会放任损坏的金额流入领域逻辑。对多数团队来说数据库位于信任边界*之内*；但把它当成“稍微在信任边界之外一点点”不过多花两次判断，却曾真实地救我躲过好几起线上事故。",
          },
        ],
      },
      {
        id: 'sec-sentinel-errors',
        title: '错误处理：用哨兵错误，不用字符串，也不用含糊的 nil',
        blocks: [
          {
            type: 'p',
            text: '读写路径上有两处刻意为之的错误约定：',
          },
          {
            type: 'code',
            lang: 'go',
            code: `if errors.Is(err, pgx.ErrNoRows) {
    return nil, nil   // FindById：没找到并不是系统错误
}`,
          },
          {
            type: 'code',
            lang: 'go',
            code: `if rows == 0 {
    return nil, entities.ErrProductNotFound   // Update：要改的对象不存在，这就是错误
}`,
          },
          {
            type: 'p',
            text: '乍一看似乎不统一，其实逻辑非常自洽。*查询*时没查到记录是调用方主动询问的正常结果之一，返回 `(nil, nil)` 让应用层决定是否转成 404。而*更新*时影响了 0 行，说明调用方试图操作一个根本不存在的聚合——这就是一个**领域**哨兵错误 `ErrProductNotFound`，REST 层只需用 `errors.Is` 映射即可，基础设施层之上的任何代码都永远不会看到 pgx 的错误类型。基础设施错误止步于本层，真正在层间流转的是领域错误。',
          },
        ],
      },
      {
        id: 'sec-transactions',
        title: '事务应该放在哪一层',
        blocks: [
          {
            type: 'p',
            text: '由**仓储**来管理事务，而不是应用服务。`Create` 开启一个事务，把商品记录*连同*它的领域事件（即 Outbox，见 [第 7 章](lesson:go-ddd-07)）一并写入，读回最新行，再提交：',
          },
          {
            type: 'code',
            lang: 'go',
            code: `tx, err := repo.pool.Begin(ctx)
defer func() { _ = tx.Rollback(ctx) }()

qtx := repo.queries.WithTx(tx)
// 写入商品 + 写入 outbox 事件 + 读回记录
return created, tx.Commit(ctx)`,
          },
          {
            type: 'p',
            text: '为什么不让应用服务自己去组合事务呢？因为 [第 4 章](lesson:go-ddd-04) 已经决定了一致性的基本单位：**一个聚合，一个事务。** 仓储恰好对应这个单位，因此事务自然隐藏在接口背后。如果哪天有个用例真的需要原子提交两个聚合，那是提醒你先回头审视聚合边界划得对不对的信号——而不是把数据库事务句柄发给每一个应用服务的理由。',
          },
        ],
      },
      {
        id: 'sec-try-it',
        title: '动手试试',
        blocks: [
          {
            type: 'ol',
            items: [
              '用 `map[uuid.UUID]*entities.Product` 加一把互斥锁，手写一个内存版 `ProductRepository`。注意 `internal/application/services/` 里的服务测试已经这么干了——去看看里面的 Fake 实现，体会一下这个接口只需要多么少的代码。',
              '试着新增一个 `FindBySellerId(ctx, sellerId)` 方法。感受一下改动轨迹：一个接口方法、一条 SQL 查询、一个 sqlc 生成函数、一个仓储实现方法，其余代码纹丝不动。',
              '从某条 SQL 里故意删掉 `deleted_at IS NULL`，然后运行集成测试（`make test`）。软删除测试会立刻抓到它——SQL 文件是被跑在真实 Docker Postgres 容器里的测试所覆盖的，这正是 [第 9 章](lesson:go-ddd-09) 的主题。',
            ],
          },
          {
            type: 'p',
            text: '下一章：[CQRS、命令与查询](lesson:go-ddd-06) —— 为什么写路径和读路径不再共用同一套代码。',
          },
        ],
      },
    ],
  },

  'go-ddd-06': {
    mode: 'translation',
    originalTitle: '6. CQRS, commands and queries',
    sourceUrl: 'https://sklinkert.github.io/go-ddd/tutorial/06-cqrs/',
    sourceMarkdownUrl: 'https://github.com/sklinkert/go-ddd/blob/main/docs/tutorial/06-cqrs.md',
    reading: '原文：Tutorial Chapter 6 — CQRS, commands and queries',
    chapters: [
      {
        number: '06',
        title: '6. CQRS, commands and queries',
        chineseTitle: 'CQRS、命令与查询',
        summary: '在同一数据库上实现代码级读写路径分离，既用写路径守住领域不变量，又为读路径预留性能逃生舱。',
      },
    ],
    intro: [
      {
        type: 'p',
        text: 'CQRS——命令查询职责分离（Command Query Responsibility Segregation）——背负着一个它本不该有的吓人名声。那个令人望而生畏的版本牵扯到独立读写数据库、事件溯源，以及自己维护读写模型之间的最终一致性。而本模板落地的，是我真正推荐给绝大多数团队的版本：**读写走不同的代码路径，共用同一个数据库。**',
      },
      {
        type: 'p',
        text: '用一句话概括这个理念：一个请求要么是在*改变*系统状态，要么是在向系统*询问*信息；硬把这两件事当成同一种操作来处理，只会让两边一起变糟。',
      },
    ],
    sections: [
      {
        id: 'sec-why-split',
        title: '到底为什么要把它们拆开',
        blocks: [
          {
            type: 'p',
            text: '写操作和读操作关心的根本不是同一件事：',
          },
          {
            type: 'ul',
            items: [
              '**写操作**（“创建这件商品”）关心的是不变量、校验、幂等性与领域事件。它必须走完完整的领域模型，因为业务规则就住在那里。',
              '**读操作**（“列出所有商品”）关心的是数据结构形态（shape）与查询速度（speed）。它**没有任何业务规则**——让列表查询去绕一圈实体构造和校验，既徒增开销，又暗示了根本不存在的业务约束。',
            ],
          },
          {
            type: 'p',
            text: '当你用一个 `ProductService.Save()` 风格的大一统模型同时服务读写时，经典纠缠就会出现：读接口白白为写路径的开销买单，而写逻辑则渐渐被 UI 本个迭代临时想要的展示结构反向污染。',
          },
        ],
      },
      {
        id: 'sec-commands',
        title: '命令（Commands）',
        blocks: [
          {
            type: 'p',
            text: '命令是一个朴素的结构体，用通用语言点明操作意图：',
          },
          {
            type: 'code',
            lang: 'go',
            code: `type CreateProductCommand struct {
    IdempotencyKey  string
    Id              uuid.UUID
    Name            string
    PriceMinorUnits int64
    Currency        entities.Currency
    SellerId        uuid.UUID
}`,
          },
          {
            type: 'p',
            text: '它携带的是偏原始的数据（例如 `PriceMinorUnits int64`，而不是构造好的 `Money`），因为命令只是做某件事的*请求*——把里面的原始数据转化为合法领域对象，是应用服务的职责：',
          },
          {
            type: 'code',
            lang: 'go',
            code: `func (s *ProductService) CreateProduct(ctx context.Context, cmd *command.CreateProductCommand) (*command.CreateProductCommandResult, error) {
    return withIdempotency(ctx, s.idempotencyRepo, cmd.IdempotencyKey, cmd, func() (*command.CreateProductCommandResult, error) {
        validatedSeller, err := s.findValidatedSeller(ctx, cmd.SellerId)
        if err != nil {
            return nil, err
        }

        price, err := entities.NewMoney(cmd.PriceMinorUnits, cmd.Currency)
        if err != nil {
            return nil, err
        }

        newProduct := entities.NewProduct(cmd.Name, price, *validatedSeller)

        validatedProduct, err := entities.NewValidatedProduct(newProduct)
        if err != nil {
            return nil, err
        }

        if _, err := s.productRepository.Create(ctx, validatedProduct); err != nil {
            return nil, err
        }

        return &command.CreateProductCommandResult{
            Result: mapper.NewProductResultFromValidatedEntity(validatedProduct),
        }, nil
    })
}`,
          },
          {
            type: 'p',
            text: '你可以把这段代码当成前几章所有模式协同工作的核对清单：幂等包装器（[第 8 章](lesson:go-ddd-08)）让命令天然耐受重试；先加载卖家并*完成校验*再使用；原始整数通过构造函数变成 `Money`（[第 3 章](lesson:go-ddd-03)）；实体被创建并通过校验（[第 2 章](lesson:go-ddd-02)）；仓储强制要求已校验类型，并原子化持久化商品与事件（[第 5 章](lesson:go-ddd-05) / [第 7 章](lesson:go-ddd-07)）。',
          },
          {
            type: 'p',
            text: '服务层只负责*编排（orchestrate）*，不负责做业务决策。表面上看它像是在执行一连串业务规则，但实际上每条规则都牢牢锁在它所调用的领域类型里。检验逻辑有没有放对层次有一个绝佳测试：如果换第二种外部入口（一个 CLI 或一个消息队列消费者），它有没有可能因为调用方式不同而跑出不一样的业务行为？在这里不可能——领域层绝不会放行。',
          },
        ],
      },
      {
        id: 'sec-queries',
        title: '查询（Queries）',
        blocks: [
          {
            type: 'p',
            text: '读侧被刻意设计得非常薄。查询对象命名一个问题，而它的返回值是一个纯粹的“傻瓜数据结构”：',
          },
          {
            type: 'code',
            lang: 'go',
            code: `type GetProductByIdQuery struct {
    Id uuid.UUID
}

type ProductResult struct {
    Id        uuid.UUID
    Name      string
    Price     entities.Money
    SellerId  uuid.UUID
    CreatedAt time.Time
    UpdatedAt time.Time
}`,
          },
          {
            type: 'p',
            text: '`ProductResult` **不是**领域实体。在这个小领域里，它今天看起来和实体非常像，但这个区分是承重结构：Result 是**输出视图**，以后可以自由生长出面向展示的字段（比如联表查出的卖家姓名、计算好的展示标签）而完全不用碰领域模型；同时，拿到查询结果的消费方绝不可能在它上面调用 `UpdatePrice`。实体的方法和事件被稳稳关在写路径内部。',
          },
          {
            type: 'p',
            text: '这种拆分也是你面向未来的性能逃生舱，而且你现在就已经提前付清了成本：因为读操作有自己独立的路径，将来某个热点列表接口慢了，你可以直接换成手写调优的 SQL（配合 sqlc 非常顺手）或者反范式物化视图，**完全不需要改动写路径的任何代码**。带独立读库的完整版 CQRS，只不过是沿着这个方向再往前迈一步而已——只有当真实性能监控证明有必要时，你才需要迈出那一步。',
          },
        ],
      },
      {
        id: 'sec-command-results',
        title: '命令返回值：为什么不直接返回实体？',
        blocks: [
          {
            type: 'p',
            text: '这里的命令返回的是结果类型（`CreateProductCommandResult` 包装着 `ProductResult`），而不是裸露的实体。原因有二。从实用角度看，HTTP 客户端创建完资源后需要直接拿到服务端生成的 `Id` 和时间戳，省得再发一次查询请求。从架构角度看，返回 Result 而不是 Entity 能让 Controller 根本碰不到领域行为——带有 `PullEvents` 和各种状态变更方法的实体，绝不允许跨越边界流进接口层。',
          },
        ],
      },
      {
        id: 'sec-not-doing',
        title: '本模板刻意不做的事',
        blocks: [
          {
            type: 'p',
            text: '说点大实话。教科书招牌式的 CQRS 常常捆绑了一堆东西，本模板是**刻意**跳过的：',
          },
          {
            type: 'ul',
            items: [
              '**不做命令/查询总线（Command/Query Bus）。** 服务直接通过接口调用。总线带来的间接分发只有在超大规模、需要挂载大量横切中间件时才划算；一个模板应该展示模式本身，而不是炫耀框架。',
              '**不拆独立读库。** 只用一台 Postgres。代码层面的读写拆分就已经拿到了 90% 的收益。',
              '**不做事件溯源（Event Sourcing）。** 这里的领域事件只是状态变更后的*通知*（见 [第 7 章](lesson:go-ddd-07)），而不是唯一数据源（source of truth）。事件溯源是另一种完全不同的架构承诺与成本曲线，把 CQRS 和事件溯源混为一谈，正是无数团队最后两样都背上了、却两样都不需要的根源。',
            ],
          },
          {
            type: 'p',
            text: '如果你的系统以后真的成长到需要那些重型武器，接缝（seams）此刻就已经切在了正确的位置上。这正是整套架构的赌注：不是赌你将来一定会用上重型装备，而是赌将来真要加上它们时，不需要砸墙重来。',
          },
        ],
      },
      {
        id: 'sec-try-it',
        title: '动手试试',
        blocks: [
          {
            type: 'ol',
            items: [
              '端到端追踪一次 `POST /api/v1/products`：[`product_controller.go`](https://github.com/sklinkert/go-ddd/blob/main/internal/interface/api/rest/product_controller.go) → command → service → domain → repository。数一数如果把 Echo 换成 chi，总共有几层需要改动。（答案是：只有一层。）',
              '新增一个查询：查找价格低于 X 的商品。感受一下整个改动不过是一条新 SQL 查询加一个很薄的 Service 方法——完全不涉及实体构造，也不用走任何校验流程。',
              '在 `internal/application/mapper/` 中找到 `ProductResult` 的赋值位置。思考一下：如果要给它加上一个 `SellerName` 字段，需要改什么？（在读查询里加一个 JOIN 就够了，根本不用动 `Product` 实体。）',
            ],
          },
          {
            type: 'p',
            text: '下一章：[领域事件与事务 Outbox](lesson:go-ddd-07) —— 状态变化后，如何可靠地把消息告诉系统的其余部分。',
          },
        ],
      },
    ],
  },

  'go-ddd-07': {
    mode: 'translation',
    originalTitle: '7. Domain events and the outbox',
    sourceUrl: 'https://sklinkert.github.io/go-ddd/tutorial/07-domain-events-outbox/',
    sourceMarkdownUrl: 'https://github.com/sklinkert/go-ddd/blob/main/docs/tutorial/07-domain-events-outbox.md',
    reading: '原文：Tutorial Chapter 7 — Domain events and the outbox',
    chapters: [
      {
        number: '07',
        title: '7. Domain events and the outbox',
        chineseTitle: '领域事件与事务 Outbox',
        summary: '以聚合记录事件 + 单事务写入 Outbox 表 + 部分索引 + 轮询中继器，彻底解决数据库与消息中间件的双写难题。',
      },
    ],
    intro: [
      {
        type: 'p',
        text: '下面这段代码，我在三家不同公司里都以某种形式写过：',
      },
      {
        type: 'code',
        lang: 'go',
        code: `if err := s.repo.Create(ctx, product); err != nil {
    return err
}

// 通知系统的其他部分
return s.kafka.Publish(ctx, "product.created", toEvent(product))`,
      },
      {
        type: 'p',
        text: '先写 Postgres，再发 Kafka。它在每次演示、每个测试里都运行完美，在生产环境大约 99.9% 的时候也没事。真正刺激的是剩下的那 0.1%：数据库和消息队列是两个独立系统，**没有任何事务能同时跨越两者**。',
      },
      {
        type: 'ul',
        items: [
          '数据库提交之后、发布消息之前进程崩溃 → 商品已经落库，但搜索索引、定价服务和通知系统永远不会知道这件事。静默的数据漂移就此发生。',
          '调换顺序——先发消息再写库——一旦数据库写入失败，就会产生*幽灵事件（ghost event）*：下游消费者开始处理一件根本从未创建成功的商品。',
        ],
      },
      {
        type: 'p',
        text: '靠“写代码小心一点”是躲不开这个问题的。加个重试循环只能缩小出错的时间窗口，却关不上它。这就是著名的**双写问题（dual-write problem）**，而它的解法古老又无聊——恰恰是你最该信赖的那种解法：**事务发件箱模式（transactional outbox）**。不要直接发布事件，而是把它*存下来*，存在同一个数据库里，跟状态变更共享同一个事务。再由一个独立进程负责真正的投递。',
      },
    ],
    sections: [
      {
        id: 'sec-events-belong-aggregate',
        title: '第一项决策：事件归聚合所有',
        blocks: [
          {
            type: 'p',
            text: '在聊任何基础设施之前，先问一个问题：到底应该由谁来创建事件？很多代码库在 Service 层紧挨着发送消息的地方拼装事件，这把因果关系搞反了。“一件商品被创建了”是领域事实，而聚合本身才是最清楚自己状态发生了变化的对象。因此，聚合在变更状态的同时顺手把事件记录下来：',
          },
          {
            type: 'code',
            lang: 'go',
            code: `func NewProduct(name string, price Money, seller ValidatedSeller) *Product {
    product := &Product{ /* ... */ }

    product.recordEvent(events.NewProductCreated(
        product.Id, name, price.MinorUnits(), string(price.Currency()), seller.Id))

    return product
}

// PullEvents 返回已记录的领域事件并将其清空。
func (p *Product) PullEvents() []events.DomainEvent {
    pulled := p.domainEvents
    p.domainEvents = nil
    return pulled
}`,
          },
          {
            type: 'p',
            text: '事件本身是极简的数据结构体——使用过去式命名、不可变、没有任何行为（见 [`internal/domain/events/`](https://github.com/sklinkert/go-ddd/blob/main/internal/domain/events/product_events.go)）：',
          },
          {
            type: 'code',
            lang: 'go',
            code: `type DomainEvent interface {
    EventId() uuid.UUID
    EventName() string
    OccurredAt() time.Time
    AggregateId() uuid.UUID
}

func (e ProductCreated) EventName() string { return "product.created" }`,
          },
          {
            type: 'p',
            text: '有两个细节值得注意。第一，事件 ID 采用 UUIDv7——按时间有序，既方便排序，又能顺理成章地充当下游消费者的去重键。第二，`PullEvents` 会在取出后**清空**切片，确保仓储每次保存只拉取一次，即便保存发生重试也不会把同一批事件重复插入两遍。',
          },
        ],
      },
      {
        id: 'sec-one-tx',
        title: '要么同事务提交，要么从未发生',
        blocks: [
          {
            type: 'p',
            text: 'Outbox 表结构（[`migrations/000003_outbox.up.sql`](https://github.com/sklinkert/go-ddd/blob/main/migrations/000003_outbox.up.sql)）故意保持极简：',
          },
          {
            type: 'code',
            lang: 'sql',
            code: `CREATE TABLE outbox_events (
    id UUID PRIMARY KEY,
    aggregate_id UUID NOT NULL,
    event_name TEXT NOT NULL,
    payload JSONB NOT NULL,
    occurred_at TIMESTAMP WITH TIME ZONE NOT NULL,
    published_at TIMESTAMP WITH TIME ZONE
);

CREATE INDEX idx_outbox_events_unpublished
    ON outbox_events(occurred_at) WHERE published_at IS NULL;`,
          },
          {
            type: 'p',
            text: '特别留意这条**部分索引（partial index）**。中继器永远只会问一个问题——“找出尚未发布的事件，按发生时间从旧到新排”——而整张表的数据却会不断增长。建在 `WHERE published_at IS NULL` 上的部分索引，无论表里累积了多少百万条已发布的历史记录，索引本身都始终保持极小，因为每一行一旦被标记为已发布，就会立刻从索引中移除。',
          },
          {
            type: 'p',
            text: '真正收割红利的地方在仓储层（[第 5 章](lesson:go-ddd-05)展示过这个事务）：聚合写入与 Outbox 写入共享同一个 `pgx` 事务。',
          },
          {
            type: 'code',
            lang: 'go',
            code: `qtx := repo.queries.WithTx(tx)

if _, err := qtx.CreateProduct(ctx, /* ... */); err != nil {
    return nil, err
}

if err := insertOutboxEvents(ctx, qtx, product.PullEvents()); err != nil {
    return nil, err
}
// ... 读回记录，然后 tx.Commit(ctx)`,
          },
          {
            type: 'p',
            text: '要么商品记录和它的事件一起提交成功，要么统统回滚。不会再有孤立的商品，也不会再有幽灵事件。而且服务层对这一切一无所知——它只管调用 `repo.Create`，事件自然搭便车一起落盘。**你不可能忘记发布事件，因为压根就没有一个“发布步骤”可供你忘记。**',
          },
        ],
      },
      {
        id: 'sec-relay',
        title: '中继器（Relay）：故意写得很笨',
        blocks: [
          {
            type: 'p',
            text: '总归还是得有东西把事件从 Postgres 搬运到消息队列。这就是[中继器（relay）](https://github.com/sklinkert/go-ddd/blob/main/internal/infrastructure/outbox/relay.go)——一个不断轮询未发布记录并交给 `Publisher` 投递的循环：',
          },
          {
            type: 'code',
            lang: 'go',
            code: `type Publisher interface {
    Publish(ctx context.Context, eventName string, payload []byte) error
}

func (r *Relay) relayBatch(ctx context.Context) error {
    events, err := r.queries.GetUnpublishedOutboxEvents(ctx, r.batchSize)
    if err != nil {
        return err
    }

    for _, event := range events {
        if err := r.publisher.Publish(ctx, event.EventName, event.Payload); err != nil {
            // 中止本批处理；未发布的事件会在下一个周期自动重试。
            return err
        }
        if err := r.queries.MarkOutboxEventPublished(ctx, event.ID); err != nil {
            return err
        }
    }
    return nil
}`,
          },
          {
            type: 'p',
            text: '模板里的默认 Publisher 只是用 `slog` 打日志；到了生产环境你可以直接替换成 Kafka、NATS 或 SQS。真正值得玩味的是它的失败模式：假设 `Publish` 已经成功发出消息，但紧接着 `MarkOutboxEventPublished` 失败了——进程崩溃、网络抖动或发版重启。下一个轮询周期醒来时，那一行依旧处于未发布状态，于是它会被**再发一次**。',
          },
          {
            type: 'p',
            text: '这不是 Bug，而是契约：Outbox 提供的是**至少一次（at-least-once）**投递保证，绝不是恰好一次（exactly-once）。每个消费者都必须做到幂等——处理两次 `product.created` 的结果必须等同于处理一次，而事件 ID 就是现成的去重键。如果这听起来像额外负担，别忘了：你本来就需要幂等消费者。哪怕不用 Outbox，Kafka 光是在消费组 Rebalance 时自己就会重复投递消息。至少一次投递本来就是分布式消息系统的诚实默认值，Outbox 只是不再自欺欺人罢了。',
          },
        ],
      },
      {
        id: 'sec-caveats',
        title: '架构图里没人会画出来的那些前提与坑',
        blocks: [
          {
            type: 'p',
            text: '**顺序性（Ordering）。** 轮询按 `occurred_at` 排序；在单实例中继器下，同一个聚合的事件会按记录顺序吐出。这只是单中继器视角下的顺序，并非全局顺序。如果投递到带分区的 Topic，请按 `aggregate_id` 做分区键。跨聚合的全局顺序是你永远不该许下的承诺。',
          },
          {
            type: 'p',
            text: '**中继器水平扩容（Scaling the relay）。** 如果直接起两个朴素的中继器实例，它们会捞到同一批记录并把每条事件双发一遍。标准解法是在轮询 SQL 里加上 `FOR UPDATE SKIP LOCKED`——每个中继器锁住自己正在处理的行，竞争者自动跳过它们。本模板刻意只内置了单实例版本：等到监控指标证明单实例扛不住时再加 `SKIP LOCKED`，别提前过度设计。',
          },
          {
            type: 'p',
            text: '**轮询 vs. CDC。** 每隔几秒轮询一次足以应对绝大多数业务负载，而且零额外基础设施。用 Debezium 监听数据库 WAL 日志虽然延迟更低，但运维复杂度高出一大截。先从轮询起步吧。',
          },
          {
            type: 'p',
            text: "**历史数据清理（Cleanup）。** 已发布的行会越积越多；每晚跑一条 `DELETE ... WHERE published_at < now() - interval '30 days'` 就能让表体量保持健康。至于那条部分索引，它压根不在乎表里留了多少已发布数据。",
          },
        ],
      },
      {
        id: 'sec-when-to-skip',
        title: '什么时候可以彻底跳过这套机制',
        blocks: [
          {
            type: 'p',
            text: '老实说，很多时候都可以跳过。如果“事件处理器”就在同一个进程里——比如创建商品后顺便预热本地缓存——直接调函数就行，同进程、同事务、完事。如果偶尔丢一两条事件无伤大雅（比如埋点统计上报），发后即忘配合简单重试就完全够用了。',
          },
          {
            type: 'p',
            text: 'Outbox 真正物超所值的场景非常明确：**当*你*数据库里的一次状态变更，必须可靠地传达到*另一个*系统时。** 一旦有人说出“这边发生 X 的时候，那边必须跟着发生 Y”，就请立刻拿出 Outbox。连带建表迁移总共也就 200 行左右代码，却能把一道棘手的分布式系统难题，降维成一张数据库表加一个 `for` 循环。',
          },
          {
            type: 'callout',
            title: '独立开源库版本',
            text: '如果你只想复用这套不绑定具体消息中间件的 Outbox 实现，而不需要整套 DDD 模板，我把它单独抽成了 [go-outbox](https://github.com/sklinkert/go-outbox)。',
          },
        ],
      },
      {
        id: 'sec-try-it',
        title: '动手试试',
        blocks: [
          {
            type: 'ol',
            items: [
              '跑起整套服务（`make docker-up`），创建一件商品，观察中继器打出的日志 `publishing domain event` 以及 `event_name=product.created`。然后查一下数据库：`SELECT event_name, published_at FROM outbox_events;`',
              '把轮询间隔调长，在商品入库之后、中继器触发之前直接杀掉应用进程，再重启它，确认事件依然被可靠发出去了。这一个实验就演示了整个 Outbox 模式的全部威力。',
              '试着新增一个 `ProductPriceChanged` 事件：在 `UpdatePrice` 中记录它，然后检查仓储里的 `Update` 方法——它现在有写入 Outbox 事件吗？（去代码里看一眼，这是一个非常真实的扩展练习点。）',
            ],
          },
          {
            type: 'p',
            text: '下一章：[幂等命令](lesson:go-ddd-08) —— 抵御重试风暴的另一半拼图，这一次守在请求*进来*的入口处。',
          },
        ],
      },
    ],
  },

  'go-ddd-08': {
    mode: 'translation',
    originalTitle: '8. Idempotent commands',
    sourceUrl: 'https://sklinkert.github.io/go-ddd/tutorial/08-idempotency/',
    sourceMarkdownUrl: 'https://github.com/sklinkert/go-ddd/blob/main/docs/tutorial/08-idempotency.md',
    reading: '原文：Tutorial Chapter 8 — Idempotent commands',
    chapters: [
      {
        number: '08',
        title: '8. Idempotent commands',
        chineseTitle: '幂等命令',
        summary: '拆解先查后写的并发竞态陷阱，用唯一索引原子抢占、TTL 接管与 context.WithoutCancel 构建生产级幂等中间件。',
      },
    ],
    intro: [
      {
        type: 'p',
        text: '客户端发来一个 `POST /products`。服务端把商品创建好了，可就在响应发出去之前，负载均衡器把连接掐断了。客户端看到的是超时。每个头脑清醒的 HTTP 客户端遇到超时都会干嘛？重试。于是现在你数据库里躺着两件一模一样的商品。',
      },
      {
        type: 'p',
        text: '这不是什么罕见的极端故障——这只是普通的周二日常。弱网环境下的手机客户端、滚动发版、代理超时：只要任何环节把“服务端干完活了”和“客户端知道干完活了”切开，早晚都会制造出重复写入。标准解法是**幂等键（idempotency key）**：客户端为每一次逻辑操作生成一个唯一键并随请求带上，服务端保证同一个键绝不会把操作执行两遍。',
      },
      {
        type: 'p',
        text: '概念很简单，真正让我栽过跟头的是**实现细节**。所以这一章会带你完整走一遍模板里真正交付的版本——顺便把我自己第一次写错的坑也一并摊开来讲。',
      },
    ],
    sections: [
      {
        id: 'sec-naive-version',
        title: '天真版本（我自己真上线过）',
        blocks: [
          {
            type: 'code',
            lang: 'go',
            code: `existing, _ := s.idempotencyRepo.FindByKey(ctx, cmd.IdempotencyKey)
if existing != nil {
    return unmarshalCachedResponse(existing)
}

result, err := s.doCreateProduct(ctx, cmd)
if err != nil {
    return nil, err
}

s.idempotencyRepo.Store(ctx, cmd.IdempotencyKey, result)
return result, nil`,
          },
          {
            type: 'p',
            text: '先查、再执行、最后存。读起来顺理成章，而且能通过你随手写的每一个单元测试——因为串行测试根本看不见里面的 Bug。',
          },
          {
            type: 'p',
            text: '真正的 Bug 在于：两个携带相同幂等键的请求**同时到达**。两者都调用 `FindByKey`，两者都拿到 `nil`（因为写入记录要等执行完才发生），于是两者双双执行业务。一个幂等键，两件商品——整套机制偏偏在最该起作用的时候彻底哑火。更要命的是，并发重复恰恰是**主场景**，根本不是边角情况：客户端之所以会重试，往往是因为服务端处理变慢了；而既然变慢了，前一次请求通常就还在跑着呢。',
          },
        ],
      },
      {
        id: 'sec-fix-one',
        title: '修复一：原子抢占幂等键',
        blocks: [
          {
            type: 'p',
            text: '检查与占坑必须合并成一次原子操作。在 Postgres 里，这靠唯一约束加上 `ON CONFLICT DO NOTHING` 就能搞定（[`sql/queries/idempotency.sql`](https://github.com/sklinkert/go-ddd/blob/main/sql/queries/idempotency.sql)）：',
          },
          {
            type: 'code',
            lang: 'sql',
            code: `-- name: ReserveIdempotencyKey :execrows
-- 原子抢占幂等键。受影响行数为 0 表示已有其他请求持有该键。
INSERT INTO idempotency_records (id, key, request, response, status_code, created_at)
VALUES ($1, $2, $3, '', 0, $4)
ON CONFLICT (key) DO NOTHING;`,
          },
          {
            type: 'p',
            text: "`:execrows` 让 sqlc 返回受影响的行数，而这个数字就是全部机关所在：**返回 1 表示你赢下了竞态，有权执行；返回 0 表示别人已经占了坑，你绝不能执行。** 这条记录是在执行*之前*作为占位（reservation，`response = ''`、`status_code = 0` 代表“处理中”）插进去的，而不是执行完后才当成缓存写进去的。由 Postgres 的唯一索引来充当最终仲裁者——不需要 Advisory Lock，不需要 Redis，不需要分布式锁库。这份强保证直接来自数据库，而数据库恰恰是我最希望承载这份保证的地方。",
          },
        ],
      },
      {
        id: 'sec-losers',
        title: '抢占失败的请求也得给个交代',
        blocks: [
          {
            type: 'p',
            text: '如果你在竞态中落败了，该怎么回复客户端？这取决于赢家的当前状态（[`internal/application/services/idempotency.go`](https://github.com/sklinkert/go-ddd/blob/main/internal/application/services/idempotency.go)）：',
          },
          {
            type: 'code',
            lang: 'go',
            code: `reserved := false
for attempt := 0; attempt < 3 && !reserved; attempt++ {
    reserved, err = repo.Reserve(ctx, record)
    if err != nil {
        return nil, err
    }
    if reserved {
        break
    }

    existing, err := repo.FindByKey(ctx, key)
    if err != nil {
        return nil, err
    }
    if existing == nil {
        continue // 在 Reserve 与 FindByKey 之间被释放了；重试抢占
    }

    if existing.Request != string(requestJSON) {
        return nil, ErrIdempotencyKeyReuse
    }

    if existing.IsCompleted() {
        var result T
        if err := json.Unmarshal([]byte(existing.Response), &result); err != nil {
            return nil, fmt.Errorf("unmarshal cached idempotency response: %w", err)
        }
        return &result, nil
    }

    if time.Since(existing.CreatedAt) < reservationTTL {
        return nil, ErrRequestInFlight
    }

    // 过期占位：前一个持有者在完成前已经崩溃。
    if err := repo.Delete(ctx, key); err != nil {
        return nil, err
    }
}`,
          },
          {
            type: 'p',
            text: '四种分支结果，每一种都经过深思熟虑：',
          },
          {
            type: 'ul',
            items: [
              '**赢家已经执行完毕** → 直接返回存下来的响应。重试请求拿到和原请求一字节不差的 `201` 响应体。',
              '**赢家仍在执行中** → 返回 `ErrRequestInFlight`，映射为 **409 Conflict**。客户端退避一下再重试，就能命中缓存响应。',
              '**同一个键，却带了不同的请求载荷** → 返回 `ErrIdempotencyKeyReuse`，映射为 **422**。这一步很容易被人偷懒跳过，但跳过极其危险：如果客户端出 Bug 把同一个幂等键复用到两笔不同请求上，服务端要是默默把请求 A 的缓存结果回给请求 B，调用方就会以为自己创建了 B，手里拿着的却是 A。这里必须大声报错。',
              '**占位超过 TTL 仍无响应** → 说明持有者已经挂了，可以接管（见下一节）。',
            ],
          },
          {
            type: 'p',
            text: 'Go 泛型让这套机制能以一个通用装饰器的形式复用在所有命令上——`withIdempotency[T any]` 可以用完全一致的方式包住 `CreateProduct`、`UpdateSeller` 等所有写命令，这也是为什么你在 [第 6 章](lesson:go-ddd-06) 看到的服务方法体第一行就是它。',
          },
        ],
      },
      {
        id: 'sec-fix-two',
        title: '修复二：进程崩溃绝不能把一个幂等键彻底锁死',
        blocks: [
          {
            type: 'p',
            text: '“先占坑再执行”会引入一种新的故障模式：占完坑还没来得及写入响应，进程就死了——比如 OOM Kill 或突然发版。那一行记录就会永远停留在“处理中”状态，以后每次重试都吃 409，直到人工进库删数据。你等于拿“重复写入”换了一个“操作永久卡死”。',
          },
          {
            type: 'p',
            text: '上面代码里的 `reservationTTL` 分支就是为此而设的。一条超过 TTL 依然没有结果的占位记录意味着原持有者已经阵亡，下一次重试会删掉这条过期占位并重新抢占。因为重新抢占走的还是同一条原子 `INSERT ... ON CONFLICT`，即便两个重试请求同时来接管，最终依然只会决出一个赢家。',
          },
          {
            type: 'p',
            text: 'TTL 设多大需要工程判断：它必须明显长于你最慢的一次*正常*执行耗时，否则你就会误把仅仅是跑得慢的正常请求当成死掉的占位给接管了——从而重新退回重复写入。对普通 CRUD 而言，一分钟已经绰绰有余；但如果是耗时的批处理任务，就需要换一套机制。',
          },
        ],
      },
      {
        id: 'sec-fix-three',
        title: '修复三：失败时释放占位——但必须用剥离取消信号的 Context',
        blocks: [
          {
            type: 'p',
            text: '如果业务执行失败了，就应该释放掉占位，让客户端下次重试能够真正执行。听起来再简单不过。但问题来了：业务*为什么*会失败？很多时候恰恰是因为客户端主动断开了连接，导致请求的 `ctx` 被取消了！如果你拿这个已经取消的 `ctx` 去调 `repo.Delete(ctx, key)`，这条 `DELETE` 语句根本到不了 Postgres——占位泄漏了，而那个刚刚断开（并且最有可能马上重试！）的客户端会被白白锁死整整一个 TTL。清理逻辑偏偏在它最该生效的场景里失效了。',
          },
          {
            type: 'p',
            text: '`context.WithoutCancel`（Go 1.21+）能保留原有 Context 里的链路追踪 ID 和日志字段，同时剥离取消信号：',
          },
          {
            type: 'code',
            lang: 'go',
            code: `result, err := execute()
if err != nil {
    if deleteErr := repo.Delete(context.WithoutCancel(ctx), key); deleteErr != nil {
        slog.WarnContext(ctx, "failed to release idempotency key",
            slog.String("idempotency_key", key), slog.Any("error", deleteErr))
    }
    return nil, err
}

storeResponse(context.WithoutCancel(ctx), repo, key, result)`,
          },
          {
            type: 'p',
            text: '`storeResponse` 同理——此时核心业务操作已经提交成功了，把结果写进幂等缓存绝不能受制于随时可能被取消的请求 Context。而且缓存写入采用尽力而为（best-effort）策略：如果业务明明成功了，却因为*写缓存*失败而给整个请求报错，那就等于对客户端撒了谎。记录一条日志即可，真出现卡住的行还有 TTL 接管兜底。',
          },
        ],
      },
      {
        id: 'sec-concurrency-proof',
        title: '在真实并发下证明它有效',
        blocks: [
          {
            type: 'p',
            text: '串行测试抓不住最初的那个竞态 Bug，因此[测试套件](https://github.com/sklinkert/go-ddd/blob/main/internal/application/services/idempotency_test.go)直接拉起多个并发 goroutine 猛砸同一个幂等键，并断言唯一真正要紧的事实：',
          },
          {
            type: 'code',
            lang: 'go',
            code: `assert.Equal(t, 1, executions, "只允许恰好一个调用方真正执行")
assert.Equal(t, callers, successes+inFlight)`,
          },
          {
            type: 'p',
            text: '`successes` 可以大于 1——因为晚一步到达、赶上赢家已经跑完的落败者本就应该合法地拿到缓存响应——但核心业务逻辑永远只能执行**恰好一次**。记得带上 `-race` 跑这个测试。',
          },
          {
            type: 'p',
            text: '对着本地运行的服务栈，四行命令就能亲眼看到效果：',
          },
          {
            type: 'code',
            lang: 'bash',
            code: `for i in $(seq 5); do
  curl -s -o /dev/null -w "%{http_code}\n" -X POST localhost:8080/api/v1/products \\
    -H 'Content-Type: application/json' \\
    -d '{"idempotency_key":"k-42","name":"Widget","price_minor_units":999,"currency":"EUR","seller_id":"..."}' &
done; wait`,
          },
          {
            type: 'p',
            text: '你会看到一个 `201`、四个 `409`，数据库里只多了一行。过一会儿再重试一次：立刻返回赢家那份一字不差的 `201` 响应体。用同一个键但把商品改名成 `"name":"Gadget"`：立刻吃一个 `422`。',
          },
        ],
      },
      {
        id: 'sec-one-sentence',
        title: '一句话总结',
        blocks: [
          {
            type: 'p',
            text: '幂等性本质上是**写侧的原子抢占（write-side claim），而不是读侧的事先检查（read-side check）**。只要你的实现是“先读后写”，它就铁定存在并发竞态，没有例外——让数据库的唯一约束来做仲裁，再根据受影响行数走分支。本章其余所有机制（TTL 接管、请求载荷比对、剥离取消信号的清理），全都是认真对待这句话后的自然推演。',
          },
        ],
      },
      {
        id: 'sec-try-it',
        title: '动手试试',
        blocks: [
          {
            type: 'ol',
            items: [
              '亲手复现天真版的 Bug：注释掉 `Reserve` 调用，把包装器改回“先查再存”，然后运行并发测试，眼睁睁看着 `executions` 飙破 1。',
              '把 `reservationTTL` 改成 1 毫秒再重跑测试。观察哪些用例挂了，它们演示了怎样的重复执行现象？（这就是为什么 TTL 必须大于合法执行的耗时。）',
              '在 [`errors.go`](https://github.com/sklinkert/go-ddd/blob/main/internal/interface/api/rest/errors.go) 里追踪 `409` 和 `422` 如何从哨兵错误一路映射成 HTTP 状态码——和 [第 5 章](lesson:go-ddd-05) 如出一辙的哨兵错误模式，如今也覆盖了并发语义。',
            ],
          },
          {
            type: 'p',
            text: '下一章：[测试 DDD 代码库](lesson:go-ddd-09) —— 为什么这套分层能让该快的测试飞快，让该实的测试无比诚实。',
          },
        ],
      },
    ],
  },

  'go-ddd-09': {
    mode: 'translation',
    originalTitle: '9. Testing a DDD codebase',
    sourceUrl: 'https://sklinkert.github.io/go-ddd/tutorial/09-testing/',
    sourceMarkdownUrl: 'https://github.com/sklinkert/go-ddd/blob/main/docs/tutorial/09-testing.md',
    reading: '原文：Tutorial Chapter 9 — Testing a DDD codebase',
    chapters: [
      {
        number: '09',
        title: '9. Testing a DDD codebase',
        chineseTitle: '测试 DDD 代码库',
        summary: '按架构分层匹配测试手段：纯 Go 微秒级领域测试、手写 Fake 毫秒级应用测试、真实 Postgres 容器基础设施测试。',
      },
    ],
    intro: [
      {
        type: 'p',
        text: '我不相信自己写的代码——所以我测试它。但**在哪个层次测什么**，恰恰是很多团队白白烧掉大量时间的地方，也是这套架构悄悄兑现最大红利的地方：**分层本身就已经替你定好了测试策略。**',
      },
      {
        type: 'p',
        text: '模板遵循的经验法则如下：',
      },
      {
        type: 'table',
        headers: ['层次', '测试内容', '依赖对象', '运行速度'],
        rows: [
          ['领域层（Domain）', '业务规则、不变量、领域事件', '零外部依赖 —— 纯 Go', '微秒级'],
          ['应用层（Application）', '用例编排、幂等性、错误流转', '内存假实现（In-memory fakes）', '毫秒级'],
          ['基础设施层（Infrastructure）', 'SQL 查询、行映射、数据库事务', '**真实 Postgres**（testcontainers）', '秒级'],
        ],
      },
      {
        type: 'p',
        text: '每一层的测试只回答属于自己的问题，绝不替更底层重复作答。',
      },
    ],
    sections: [
      {
        id: 'sec-domain-tests',
        title: '领域层测试：披着外衣的纯函数测试',
        blocks: [
          {
            type: 'p',
            text: '领域层没有任何外部依赖——没有数据库，没有 Web 框架，也不需要折腾时钟注入仪式。因此它的测试就是最朴素的 Go 单测，读起来活脱脱就像一份业务规则说明书（[`internal/domain/entities/`](https://github.com/sklinkert/go-ddd/tree/main/internal/domain/entities)）：',
          },
          {
            type: 'code',
            lang: 'go',
            code: `func TestNewMoney_RejectsNegativeAmount(t *testing.T) {
    _, err := entities.NewMoney(-1, entities.EUR)

    assert.ErrorIs(t, err, entities.ErrValidation)
}

func TestProduct_PullEventsClearsEvents(t *testing.T) {
    product := entities.NewProduct("Widget", price, validatedSeller)

    first := product.PullEvents()
    second := product.PullEvents()

    assert.Len(t, first, 1)
    assert.Empty(t, second)
}`,
          },
          {
            type: 'p',
            text: '注意两点。第一，断言针对的是**哨兵错误**（`assert.ErrorIs(t, err, ErrValidation)`），而不是具体的错误文案——文案只是给人类看的说明，随时可能改措辞；哨兵错误才是稳定的契约。第二，一个实体的*全部不变量*都可以在不启动任何外部服务的情况下完整验证：这正是 [第 2 章](lesson:go-ddd-02) 坚持把规则收拢在实体里的回报。每当同事问“商品都有哪些规则？”时，实体测试文件就是一份既可读又可执行的答案。',
          },
          {
            type: 'p',
            text: '这些测试在微秒内就能跑完，所以你能随时随地跑它们——保存时跑、pre-commit 跑、想跑就跑。当测试一条业务规则的成本低到这种程度时，没人再有借口不写测试，而这恰恰是你想要的工程激励结构。',
          },
        ],
      },
      {
        id: 'sec-application-tests',
        title: '应用层测试：手写 Fake，而不是 Mock 框架',
        blocks: [
          {
            type: 'p',
            text: '应用服务负责编排；它的测试验证的也是编排——命令流转、错误透传、幂等保障。因为仓储接口归领域层所有（[第 5 章](lesson:go-ddd-05)），测试只需塞给服务一个简单的内存 Fake：',
          },
          {
            type: 'code',
            lang: 'go',
            code: `type MockProductRepository struct {
    products []*entities.ValidatedProduct
}

func (m *MockProductRepository) Create(ctx context.Context, product *entities.ValidatedProduct) (*entities.Product, error) {
    m.products = append(m.products, product)
    return &product.Product, nil
}`,
          },
          {
            type: 'p',
            text: '一个切片加几行循环——没有 Mock 生成框架，没有 `EXPECT().Times(1)` 那一套编排体操。我在这一层偏爱手写 Fake，理由非常具体：基于调用期望的 Mock 测的是服务*如何*与依赖对话，会把测试死死焊在具体实现上；而 Fake 测的是*最终结果是否成立*，重构之后照样坚挺。当我把模板的持久化层从 GORM 换成 sqlc 时，应用层测试一行都没改——这就是值得誓死守护的特性。',
          },
          {
            type: 'p',
            text: '这一层的重头戏是幂等测试套件（[第 8 章](lesson:go-ddd-08)）：8 个 goroutine 并发猛敲同一个幂等键，断言 `executions == 1`。并发测试就该放在这一层，对着极速的 Fake 来跑，这样你才负担得起带上 `-race` 反复跑上几千次——而不是对着每次启动都要耗费好几秒的数据库容器去碰运气。',
          },
        ],
      },
      {
        id: 'sec-infra-tests',
        title: '基础设施层测试：不用真实数据库就不算数',
        blocks: [
          {
            type: 'p',
            text: '这里亮明一个鲜明观点：**在仓储测试里 Mock 数据库毫无价值。** 仓储的全部职责就是 SQL、事务和行映射。把 SQL 全部 Mock 掉的测试，只证明了你的代码调用了 Mock——其余什么也没证明。我见过的所有真实仓储 Bug，全躲在 Mock 跳过的那部分里：漏写 `deleted_at` 条件的查询、把两列映射颠倒的代码、压根没把 Outbox 写入包进同一个事务的提交。',
          },
          {
            type: 'p',
            text: '因此，模板的仓储测试通过 [testcontainers](https://testcontainers.com) 跑在真正的 Postgres 上（[`internal/testhelpers/postgres_test_container.go`](https://github.com/sklinkert/go-ddd/blob/main/internal/testhelpers/postgres_test_container.go)）：',
          },
          {
            type: 'code',
            lang: 'go',
            code: `func SetupTestDB(t *testing.T) *PostgresTestContainer {
    postgresContainer, err := postgres.Run(ctx,
        "postgres:17-alpine",
        postgres.WithDatabase(dbName),
        postgres.WithUsername(dbUser),
        postgres.WithPassword(dbPassword),
        testcontainers.WithWaitStrategy(
            wait.ForLog("database system is ready to accept connections").
                WithOccurrence(2),
        ),
    )
    require.NoError(t, err, "Failed to start postgres container")
    // 建立连接、执行表结构迁移、返回连接池与 queries
}`,
          },
          {
            type: 'p',
            text: '每个测试包都会分到一台用完即毁的 Docker Postgres 17：真实的唯一约束（幂等抢占正是*依赖*它）、真实的事务语义（Outbox 原子性是*实测*出来的，不是嘴上声称的）、真实的 `ON CONFLICT` 行为。当这些测试亮绿灯时，它就是货真价实的绿灯。',
          },
          {
            type: 'p',
            text: '代价是每个包启动要花几秒钟，但这笔账付得明明白白：每次推送代码都会在 CI 里跑（GitHub Actions Runner 自带 Docker），本地则通过 `make test` 运行。这几秒钟换来的，是 Mock 永远卖给不了你的底气——例如 [`outbox_test.go`](https://github.com/sklinkert/go-ddd/blob/main/internal/infrastructure/db/postgres/outbox_test.go) 真实证明了：商品插入失败时，Outbox 里的事件行也会跟着一起回滚。换个 Mock 你试试怎么证明它。',
          },
        ],
      },
      {
        id: 'sec-not-tested',
        title: '刻意不测的东西',
        blocks: [
          {
            type: 'p',
            text: '为了对称，再列一份刻意不写的测试清单：',
          },
          {
            type: 'ul',
            items: [
              '**不测“Fake 有没有乖乖返回我刚才塞给它的值”。** 如果一个测试只有在改动它自己的前置桩代码时才会失败，直接删掉它。',
              '**不为每个功能都堆砌端到端（E2E）金字塔尖测试。** 模板在 `main.go` 里把所有组件装配在一起；跑一条冒烟路径（拉起整套服务、创建卖家和商品、看到事件中继器触发）就足以覆盖装配本身。具体业务行为在下面各层已经测得又全又快了。',
              '**不搞覆盖率崇拜。** 生成代码（sqlc 的输出）明确排除在覆盖率统计之外。盯着生成文件刷覆盖率数字，只会造出一张好看的仪表盘和一堆无人看管的业务不变量。',
            ],
          },
        ],
      },
      {
        id: 'sec-feedback-loop',
        title: '反馈循环本身就是核心特性',
        blocks: [
          {
            type: 'p',
            text: '在乎这套测试金字塔，绝不是出于什么意识形态，而是为了**迭代速度**。改了一条业务规则？领域测试，微秒级反馈。加了一段用例编排？Fake 驱动测试，毫秒级反馈。写了一条新 SQL？容器集成测试，秒级反馈。每一种改动都落在能抓到它 Bug 的最便宜那一层——而正是这套 DDD 架构，从一开始就把这些层次干干净净地切分开了。',
          },
          {
            type: 'p',
            text: '如果让我去说服一个对 DDD 满腹怀疑的团队，这就是我最朴素也最有力的论据：忘掉那些高大上的术语吧——**一个不需要启动 Docker、能在微秒内测完所有业务规则的代码库，才是业务规则真正会被持续测试的代码库。**',
          },
        ],
      },
      {
        id: 'sec-try-it',
        title: '动手试试',
        blocks: [
          {
            type: 'ol',
            items: [
              '运行 `make test` —— 注意看，在第一个 Postgres 容器还没启动起来之前，领域层和应用层的测试包就已经全部跑完了。',
              '故意弄坏一条查询（删掉 `GetProductById` 里的 `deleted_at IS NULL`），看看哪一层测试抓到了它；再故意弄坏一条业务规则（允许 0 元商品），看看又是哪一层抓到了它。不同层次各司其职，这正是设计的意图。',
              '为 [第 7 章](lesson:go-ddd-07) 的练习 3 补上测试：`Update` 方法有没有为 `ProductPriceChanged` 写入 Outbox 事件？现在你手里已经集齐了三层测试工具——决定这个测试该放在哪一层，并想清楚为什么。（我的答案：基础设施层——因为这是一个关于数据库事务的断言。）',
            ],
          },
          { type: 'hr' },
          {
            type: 'p',
            text: '教程主体到此完结。想一页速览全部架构规则，请看 [架构速查参考](lesson:go-ddd-10)；想看大家接下来最常问的问题，请看 [常见问题解答（FAQ）](lesson:go-ddd-11)。如果这种以代码为锚点的学习方式合你胃口，欢迎给原仓库点个 [Star](https://github.com/sklinkert/go-ddd) —— 这真的能帮更多人找到它。',
          },
        ],
      },
    ],
  },

  'go-ddd-10': {
    mode: 'translation',
    originalTitle: 'Architecture reference',
    sourceUrl: 'https://sklinkert.github.io/go-ddd/reference/architecture/',
    sourceMarkdownUrl: 'https://github.com/sklinkert/go-ddd/blob/main/docs/reference/architecture.md',
    reading: '原文：Reference — Architecture',
    chapters: [
      {
        number: '10',
        title: 'Architecture reference',
        chineseTitle: '架构速查参考',
        summary: '洋葱架构依赖规则表、四层职责边界、读写与事件请求流、团队约定及完整工具链映射。',
      },
    ],
    intro: [
      {
        type: 'p',
        text: '这是整套教程循序渐进搭建出的规则一页速查版。如果你正在评估这个模板，或在代码审查中统一团队约定，可以把这一页常开在手边。',
      },
    ],
    sections: [
      {
        id: 'sec-onion',
        title: '洋葱架构（The onion）',
        blocks: [
          { type: 'diagram', kind: 'onion' },
          {
            type: 'p',
            text: '依赖方向**只允许向内**。领域层居于最核心，不导入外围任何一层的代码。',
          },
          {
            type: 'code',
            lang: 'text',
            code: `internal/
├── domain/           # 实体、值对象、领域事件、仓储接口（INTERFACES）
├── application/      # 命令、查询、应用服务（编排）
├── infrastructure/   # Postgres/sqlc 仓储实现、Outbox 中继器、配置
└── interface/        # REST 控制器、DTO`,
          },
          {
            type: 'table',
            headers: ['层级', '允许导入', '严禁导入'],
            rows: [
              ['`domain`', '标准库、`google/uuid`', '`application`、`infrastructure`、`interface`、任何框架或数据库驱动'],
              ['`application`', '`domain`', '`infrastructure`、`interface`、Echo、pgx'],
              ['`infrastructure`', '`domain`、`application`', '`interface`'],
              ['`interface`', '`application`、`domain`（仅类型）', '`infrastructure`'],
            ],
          },
          {
            type: 'p',
            text: '所有层级最终交汇的装配点只有一处：[`cmd/marketplace/main.go`](https://github.com/sklinkert/go-ddd/blob/main/cmd/marketplace/main.go)。它负责构造具体仓储、注入到应用服务，再把服务交给控制器。除此之外，没有任何文件同时知晓所有层级。',
          },
        ],
      },
      {
        id: 'sec-layer-responsibilities',
        title: '各层职责',
        blocks: [
          {
            type: 'p',
            text: '**领域层 Domain**（[第 1 章](lesson:go-ddd-01)–[第 4 章](lesson:go-ddd-04)）—— 核心业务模型。实体通过构造函数与 `validate()` 守护自身不变量；像 `Money` 这样的值对象在类型层面无法被构造出非法状态；聚合之间只通过 ID 互相引用；仓储*接口*声明模型所需的持久化能力。错误以哨兵错误（`ErrValidation`、`ErrProductNotFound`）形式表达，留待外层翻译。',
          },
          {
            type: 'p',
            text: '**应用层 Application**（[第 6 章](lesson:go-ddd-06)、[第 8 章](lesson:go-ddd-08)）—— 业务用例。命令与查询都定义为显式类型；服务负责编排（加载聚合、调用领域行为、持久化），但绝不自行决定业务规则；`withIdempotency` 装饰器让每条写命令都具备重试安全性。返回的是面向输出的结果类型，而非领域实体。',
          },
          {
            type: 'p',
            text: '**基础设施层 Infrastructure**（[第 5 章](lesson:go-ddd-05)、[第 7 章](lesson:go-ddd-07)）—— 技术细节。在领域仓储接口背后用 sqlc 生成类型安全的 SQL；行到实体的映射必须经过带校验的构造函数；聚合写入与其 Outbox 事件共享同一事务；中继器轮询并以至少一次语义发布事件。',
          },
          {
            type: 'p',
            text: '**接口层 Interface** —— 外部边界。Echo 控制器负责解析 DTO、调用应用服务，并在 [`errors.go`](https://github.com/sklinkert/go-ddd/blob/main/internal/interface/api/rest/errors.go) 中把哨兵错误映射为 HTTP 状态码：`ErrProductNotFound` → 404、`ErrValidation` → 400、`ErrRequestInFlight` → 409、`ErrIdempotencyKeyReuse` → 422。DTO 使用语义明确的基础类型字段（`price_minor_units` 而非含糊的 `price`），确保报文格式绝无歧义。',
          },
        ],
      },
      {
        id: 'sec-request-flows',
        title: '请求流转路径',
        blocks: [
          {
            type: 'p',
            text: '**写路径（Write path）：**',
          },
          { type: 'diagram', kind: 'write-sequence' },
          {
            type: 'p',
            text: '**读路径（Read path）：** 控制器 → 查询对象 → 应用服务 → 仓储 → 结果映射。没有实体构造仪式，没有幂等抢占，没有领域事件——读操作不存在业务规则。',
          },
          {
            type: 'p',
            text: '**事件路径（Event path）：** Outbox 中继器利用部分索引轮询 `outbox_events WHERE published_at IS NULL`，逐条交给 `Publisher` 投递后标记已发布。保证至少一次投递，由消费者依据 UUIDv7 事件 ID 自行去重。',
          },
        ],
      },
      {
        id: 'sec-conventions',
        title: '让代码库保持一致的工程约定',
        blocks: [
          {
            type: 'ul',
            items: [
              '**全面使用构造函数。** 每个实体和值对象都提供 `NewX`；在 `entities` 包及其测试之外直接用结构体字面量构造领域类型，属于代码审查的红旗信号。',
              '**在信任边界使用 `ValidatedX` 类型。** 仓储写方法只接收已校验类型——由编译器强制兜底校验契约。',
              '**哨兵错误配合 `%w` 包装。** 统一使用 `errors.Is` 匹配，绝不基于错误字符串做分支判断。',
              '**统一写 `Id`，而不是 `ID`。** 刻意选定的仓库内统一风格（`.golangci.yml` 中也有意关闭了对应的 staticcheck 命名检查）。',
              '**软删除（Soft deletes）。** 使用 `deleted_at` 字段；所有读查询统一过滤 `deleted_at IS NULL`。已删除的数据对外不可见，但不会物理抹除。',
              '**数据库迁移只追加不修改。** 表结构通过按序号排列的 `migrations/` 成对文件（`up` / `down`）演进；通过 `make sqlc` 从 `sql/queries/` 重新生成查询层代码。',
              '**默认值归属于不变量所在之地。** 业务默认值写在领域代码里，不要拆散在代码和数据库里各放一半，以免日后漂移。',
            ],
          },
        ],
      },
      {
        id: 'sec-tooling',
        title: '工具链地图',
        blocks: [
          {
            type: 'table',
            headers: ['关注点', '选用工具', '代码位置'],
            rows: [
              ['HTTP 服务', 'Echo v4', '`internal/interface/api/rest/`'],
              ['数据库访问', 'pgx/v5 + sqlc', '`internal/infrastructure/db/`'],
              ['表结构迁移', 'golang-migrate', '`migrations/`、`migrate.go`'],
              ['结构化日志', 'slog', '贯穿全项目'],
              ['自动化测试', 'testify + testcontainers', '`*_test.go`、`internal/testhelpers/`'],
              ['静态检查', 'golangci-lint v2', '`.golangci.yml`'],
              ['API 契约', 'OpenAPI 3', '`api/openapi.yaml`'],
              ['运维探针', '`/healthz`、`/readyz`', '`internal/interface/api/rest/health_controller.go`'],
            ],
          },
          {
            type: 'p',
            text: '想了解每一条决策背后的推演过程，请按顺序阅读[实战教程](lesson:go-ddd-01)；想了解各种工程取舍，请看 [FAQ](lesson:go-ddd-11)。',
          },
        ],
      },
    ],
  },

  'go-ddd-11': {
    mode: 'translation',
    originalTitle: 'FAQ',
    sourceUrl: 'https://sklinkert.github.io/go-ddd/reference/faq/',
    sourceMarkdownUrl: 'https://github.com/sklinkert/go-ddd/blob/main/docs/reference/faq.md',
    reading: '原文：Reference — FAQ',
    chapters: [
      {
        number: '11',
        title: 'FAQ',
        chineseTitle: '常见问题解答',
        summary: '逐一坦诚回应过度设计质疑、架构流派对比、sqlc 选型、实体字段可见性、新增聚合步骤与微服务演进。',
      },
    ],
    intro: [
      {
        type: 'p',
        text: '这里汇总了我被问得最多的问题，就像喝着咖啡聊天一样坦诚作答。',
      },
    ],
    sections: [
      {
        id: 'sec-overkill',
        title: 'DDD 对我的项目来说是不是过度设计了？',
        blocks: [
          {
            type: 'p',
            text: '有时候，确实是。如果你的服务只是一层很薄的 CRUD——表单进来、数据库行出去，除了“必填字段”之外几乎没有业务规则——那么实体、值对象和仓储抽象就是没有回报的仪式感。直接用朴素的 Handler + 数据库结构，写得开心就好。',
          },
          {
            type: 'p',
            text: '真正的转折点出现在*业务规则*开始降临之时：金钱、库存、状态机、权限，任何当你问业务方“这里该怎么处理”而对方回答“嗯，那得看情况”的领域。到了那一刻，问题不再是“要不要把规则写进代码”——规则迟早会被写进去——而是它们究竟集中在唯一一个受保护的地方，还是像涂黄油一样被抹得满屏幕 Handler 和后台任务到处都是。我的经验阈值是：**如果你已经在两个地方写过同一个 `if`，或者你没法在十秒钟内回答“关于 X 的规则写在哪里”，那你就已经跨过门槛了。**',
          },
          {
            type: 'p',
            text: '而且 DDD 并不是全有或全无的选择题。哪怕你完全不采纳这个模板里的其他任何东西，只要代码库碰到了价格，单单引入一个 `Money` 值对象就足以回本。',
          },
        ],
      },
      {
        id: 'sec-vs-clean-hex',
        title: 'DDD、整洁架构（Clean Architecture）与六边形架构——这到底算哪一种？',
        blocks: [
          {
            type: 'p',
            text: '在真正重要的抽象粒度上，它们画的其实是同一张图：依赖永远向内指，领域层不了解基础设施，而它们之间的边界由内层拥有的接口来定义。六边形架构把接口与实现叫做端口和适配器（ports & adapters），整洁架构叫做用例和网关（use cases & gateways），而 DDD 补充了另外两者基本没有细说的*建模词汇表*——实体、值对象、聚合。',
          },
          {
            type: 'p',
            text: '本模板在结构上是洋葱分层，在建模上是 DDD。如果你本来就很熟悉六边形架构：`internal/domain/repositories` 就是端口（ports），`internal/infrastructure/db/postgres` 就是适配器（adapters），而端口里流转的一切对象就是 DDD 的内容。',
          },
        ],
      },
      {
        id: 'sec-so-much-code',
        title: '一个只有两个实体的集市，为什么代码量这么大？',
        blocks: [
          {
            type: 'p',
            text: '因为这个模板优化的目标是**方便你照着骨架复制落地**，而不是追求最少行数。集市业务被刻意选得很简单，好让模式本身一览无余；它真正的价值在于，每一个模式都做到了生产级标准——无法绕过的校验、经得起并发考验的幂等性、真正事务化的 Outbox、跑在真实数据库上的测试。',
          },
          {
            type: 'p',
            text: '只讲 20% 细节的教程，最后只会教会你交付 20% 的半成品。演示级代码与生产级代码之间那道鸿沟（幂等性里的 TTL 接管、Outbox 上的部分索引、清理路径里的 `context.WithoutCancel`），恰恰是线上出事故时你临时 Google 搜不出来的硬骨头。',
          },
        ],
      },
      {
        id: 'sec-why-sqlc',
        title: '为什么选 sqlc，而不是 GORM 或 ent？',
        blocks: [
          {
            type: 'p',
            text: '这个模板最初用的就是 GORM，后来迁到 sqlc 是一次刻意为之的“去黑魔法”降级。在 DDD 代码库里，数据库行与聚合之间的映射是一道极易漏掉不变量的*边界*，所以我希望它显式、笨拙且一眼就能看穿。sqlc 带来的是编译期受检的 SQL，零运行时反射决定何时加载何物——没有延迟加载，没有隐式级联，也没有莫名其妙的额外查询。ORM 解决的是“我不想写 SQL”；而 DDD 的仓储要的恰恰相反：**老老实实只执行聚合设计所要求的 SQL，不多也不少。**',
          },
          {
            type: 'p',
            text: '不过，这套架构里没有任何地方*强依赖* sqlc。仓储接口压根不知道它的存在——把它换掉只需要改动 `internal/infrastructure/` 这一层。这本来就是分层的意义所在。',
          },
        ],
      },
      {
        id: 'sec-exported-fields',
        title: '为什么实体的字段是导出的？这不算“贫血”吗？',
        blocks: [
          {
            type: 'p',
            text: '字段之所以导出，是因为基础设施层做持久化时需要读取它们，而 Go 语言没有 `friend` 友元访问控制。决定模型是不是贫血的从来不是字段是否私有，而是**行为是否长在实体身上**（`UpdatePrice`、`AssignSeller`、事件记录），以及每条变更路径是否都会重新校验。再配合 `ValidatedProduct` 包装类型，就把“已经通过校验”变成了仓储边界上的编译期事实。',
          },
          {
            type: 'p',
            text: '会不会有同事直接给字段赋值、跳过校验？有可能，而代码审查应该把它拦下来——就像代码审查会拦下忽略 `err` 的代码一样。这套模式追求的是让安全路径成为最顺手的路径，而不是硬把 Go 拧成另一门语言。',
          },
        ],
      },
      {
        id: 'sec-missing-patterns',
        title: '领域服务、工厂、规约模式（Specifications）……怎么都不见踪影？',
        blocks: [
          {
            type: 'p',
            text: '并非每一个 DDD 模式都有资格出现在一个小领域里。本模板的原则是：只有当集市业务真正用得上时才引入对应模式，如果只是为了凑数摆设就干脆省略。比如领域服务（跨越多个聚合、又不单独归属于其中任何一个的逻辑），等到哪天真的来了类似“单个卖家上架商品总价值不得超过 X”的规则时自然会出现——而且它也只是 `domain` 包里的一个普通函数，不是什么沉重框架。',
          },
          {
            type: 'p',
            text: '同样的克制也体现在 CQRS 上：没有总线、没有独立读库、没有事件溯源。参见 [第 6 章](lesson:go-ddd-06)，了解哪些东西被刻意跳过，以及为什么将来要加时的接缝早已经留好。',
          },
        ],
      },
      {
        id: 'sec-add-aggregate',
        title: '怎样按这套模板新增我自己的聚合？',
        blocks: [
          {
            type: 'p',
            text: '下面是一份机械化核对清单，按这个顺序写，编译器会一路领着你走：',
          },
          {
            type: 'ol',
            items: [
              '**领域层**：在 `internal/domain/entities/` 中编写实体、构造函数、`validate()` 和 `ValidatedX` 包装类型；如果其他系统需要感知变化则定义事件；在 `internal/domain/repositories/` 定义仓储接口。',
              '**数据库模式**：在 `migrations/` 新增成对迁移文件，在 `sql/queries/` 编写查询，运行 `make sqlc`。',
              '**基础设施层**：实现 `SqlcXRepository`，行映射统一经由带校验的构造函数。',
              '**应用层**：编写命令、查询与应用服务，写命令用 `withIdempotency` 包装。',
              '**接口层**：编写 DTO、控制器、错误映射项，并在 `main.go` 中装配路由。',
              '**边写边测，逐层补齐测试** —— 先写领域测试；它们成本最低，能在任何胶水代码出现之前就把业务规则钉死。',
            ],
          },
          {
            type: 'p',
            text: '一章对照一步，这其实就是把整套[实战教程](lesson:go-ddd-01)倒着走一遍。',
          },
        ],
      },
      {
        id: 'sec-microservices',
        title: '这套架构能扩展到微服务或多限界上下文吗？',
        blocks: [
          {
            type: 'p',
            text: '这个模板展示的是单一可部署单元里的单个限界上下文（bounded context），对绝大多数团队来说这都是最诚实的起点。决定何时拆分的 DDD 概念——**限界上下文**——本质上关乎语言：当 “product” 对公司的不同部门开始代表截然不同的含义时，你就已经拥有两个上下文了，不管它们是否部署在同一个进程里。',
          },
          {
            type: 'p',
            text: '为了迎接那一天，本模板已经提前帮你备好了全部底座：按 ID 互相引用的聚合（没有盘根错节的对象图要拆）、带事务 Outbox 的领域事件（上下文之间现成的集成机制），以及不与基础设施纠缠的领域层（真正要抽离出来的核心）。从这里拆出一个独立上下文，只是移动目录，而不是重写模型。',
          },
        ],
      },
      {
        id: 'sec-id-style',
        title: '为什么写成 `Id` 而不是 `ID`？',
        blocks: [
          {
            type: 'p',
            text: '这是刻意选定并在全仓库强制统一的风格（为此在 `.golangci.yml` 中显式关闭了会报警告的 lint 规则）。在一个充满生成代码和 JSON 标签的仓库里，`SellerId` 比 `SellerID` 组合起来更顺眼，而且全项目的一致性胜过风格指南的偏好。采纳这个模板时，你可以沿用也可以改成 `ID`——只要全仓统一就行。',
          },
        ],
      },
      {
        id: 'sec-feedback',
        title: '发现错误、遗漏或有改进建议？',
        blocks: [
          {
            type: 'p',
            text: '欢迎在原仓库提交 [Issue](https://github.com/sklinkert/go-ddd/issues) 或发起 [Discussion](https://github.com/sklinkert/go-ddd/discussions) —— 关于设计模式的探讨和 Bug 反馈一样受欢迎，仓库里甚至专门准备了模式讨论的 Issue 模板。如果这个模板或这套教程帮到了你，点一颗 [Star](https://github.com/sklinkert/go-ddd) 就能让下一位读者更容易发现它。',
          },
        ],
      },
    ],
  },
};

export function collectGoDddSearchText() {
  return Object.values(GO_DDD_LESSONS).flatMap((lesson) => {
    const out = [lesson.originalTitle, lesson.reading];
    const walk = (blocks = []) => {
      for (const b of blocks) {
        if (b.text) out.push(b.text);
        if (b.title) out.push(b.title);
        if (b.items) out.push(...b.items);
        if (b.headers) out.push(...b.headers);
        if (b.rows) out.push(...b.rows.flat());
      }
    };
    walk(lesson.intro);
    for (const s of lesson.sections || []) {
      out.push(s.title);
      walk(s.blocks);
    }
    walk(lesson.outro);
    return out;
  });
}
