// Clean renderer for full Chinese translated chapters (go-ddd) inside Stacked

const TOKEN_PATTERN =
  '(`[^`]+`|\\*\\*[^*]+\\*\\*|\\*[^*\\n]+\\*|\\[[^\\]]+\\]\\((?:https?:\\/\\/[^)]+|lesson:[a-z0-9-]+)\\))';

function renderInline(Q, text, onNavigate, keyPrefix = 'in') {
  if (!text) return null;
  const h = Q.createElement;
  const re = new RegExp(TOKEN_PATTERN, 'g');
  const parts = [];
  let lastIndex = 0;
  let match;
  let idx = 0;

  while ((match = re.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    const key = `${keyPrefix}-${idx++}`;

    if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(h('code', { key, className: 'gdd-inline-code' }, token.slice(1, -1)));
    } else if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        h('strong', { key }, renderInline(Q, token.slice(2, -2), onNavigate, `${key}-b`))
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(
        h('em', { key }, renderInline(Q, token.slice(1, -1), onNavigate, `${key}-i`))
      );
    } else if (token.startsWith('[')) {
      const m = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (m) {
        const [, label, target] = m;
        if (target.startsWith('lesson:')) {
          const targetLessonId = target.slice('lesson:'.length);
          parts.push(
            h(
              'button',
              {
                key,
                type: 'button',
                className: 'gdd-internal-link',
                onClick: () => onNavigate(targetLessonId),
              },
              renderInline(Q, label, onNavigate, `${key}-l`)
            )
          );
        } else {
          parts.push(
            h(
              'a',
              {
                key,
                className: 'gdd-ext-link',
                href: target,
                target: '_blank',
                rel: 'noopener noreferrer',
              },
              renderInline(Q, label, onNavigate, `${key}-a`)
            )
          );
        }
      } else {
        parts.push(token);
      }
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

function createCodeBlockComponent(Q) {
  const h = Q.createElement;
  return function CodeBlock({ lang, code }) {
    const [copied, setCopied] = Q.useState(false);

    const handleCopy = () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(
          () => {
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
          },
          () => {}
        );
      }
    };

    const label =
      lang === 'go'
        ? 'Go'
        : lang === 'sql'
          ? 'SQL'
          : lang === 'bash'
            ? 'Shell'
            : lang === 'text'
              ? '目录结构'
              : (lang || 'Code').toUpperCase();

    return h(
      'div',
      { className: 'gdd-codeblock' },
      h(
        'div',
        { className: 'gdd-codeblock__bar' },
        h('span', { className: 'gdd-codeblock__lang' }, label),
        h(
          'button',
          {
            type: 'button',
            className: `gdd-codeblock__copy${copied ? ' is-copied' : ''}`,
            onClick: handleCopy,
          },
          copied ? '已复制' : '复制代码'
        )
      ),
      h('pre', { className: 'gdd-codeblock__pre' }, h('code', null, code))
    );
  };
}

function renderOnionDiagram(Q) {
  const h = Q.createElement;
  return h(
    'figure',
    { className: 'gdd-diagram' },
    h(
      'svg',
      {
        viewBox: '0 0 720 420',
        role: 'img',
        'aria-label': 'Go DDD 洋葱架构依赖关系图：依赖只允许向内指向领域层',
        className: 'gdd-svg',
      },
      h(
        'defs',
        null,
        h(
          'marker',
          {
            id: 'gdd-arrow',
            viewBox: '0 0 10 10',
            refX: '8',
            refY: '5',
            markerWidth: '7',
            markerHeight: '7',
            orient: 'auto-start-reverse',
          },
          h('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: '#00add8' })
        )
      ),
      // Ring 1: Interface
      h('rect', {
        x: 24,
        y: 16,
        width: 672,
        height: 388,
        rx: 28,
        className: 'gdd-svg__ring gdd-svg__ring--outer',
      }),
      h('text', { x: 48, y: 48, className: 'gdd-svg__ring-title' }, 'INTERFACE 接口层'),
      h(
        'text',
        { x: 48, y: 69, className: 'gdd-svg__ring-sub' },
        'Echo REST Controllers · DTOs · 错误码映射 (400 / 404 / 409 / 422)'
      ),
      // Ring 2: Infrastructure
      h('rect', {
        x: 68,
        y: 88,
        width: 584,
        height: 294,
        rx: 24,
        className: 'gdd-svg__ring gdd-svg__ring--infra',
      }),
      h('text', { x: 92, y: 120, className: 'gdd-svg__ring-title' }, 'INFRASTRUCTURE 基础设施层'),
      h(
        'text',
        { x: 92, y: 141, className: 'gdd-svg__ring-sub' },
        'PostgreSQL · pgx/v5 + sqlc 仓储实现 · Outbox Relay · Migrations'
      ),
      // Ring 3: Application
      h('rect', {
        x: 120,
        y: 160,
        width: 480,
        height: 202,
        rx: 20,
        className: 'gdd-svg__ring gdd-svg__ring--app',
      }),
      h('text', { x: 144, y: 192, className: 'gdd-svg__ring-title' }, 'APPLICATION 应用层'),
      h(
        'text',
        { x: 144, y: 213, className: 'gdd-svg__ring-sub' },
        'Commands & Queries (CQRS) · Services 编排 · withIdempotency · Results'
      ),
      // Ring 4: Domain (core)
      h('rect', {
        x: 184,
        y: 234,
        width: 352,
        height: 108,
        rx: 16,
        className: 'gdd-svg__ring gdd-svg__ring--domain',
      }),
      h('text', { x: 360, y: 268, textAnchor: 'middle', className: 'gdd-svg__core-title' }, 'DOMAIN 领域核心层'),
      h(
        'text',
        { x: 360, y: 292, textAnchor: 'middle', className: 'gdd-svg__core-sub' },
        'Entities · ValidatedX · Money · Aggregates'
      ),
      h(
        'text',
        { x: 360, y: 314, textAnchor: 'middle', className: 'gdd-svg__core-sub' },
        'Domain Events · Repository Interfaces · 零框架依赖'
      ),
      // Inward arrows on right side
      h('line', {
        x1: 668,
        y1: 288,
        x2: 544,
        y2: 288,
        stroke: '#00add8',
        strokeWidth: 2.5,
        markerEnd: 'url(#gdd-arrow)',
      }),
      h(
        'text',
        { x: 606, y: 277, textAnchor: 'middle', className: 'gdd-svg__arrow-label' },
        '依赖只向内'
      )
    ),
    h('figcaption', null, '洋葱架构：外层依赖内层，Domain 位于最中心且不导入任何外围层或第三方框架。')
  );
}

function renderWriteSequenceDiagram(Q) {
  const h = Q.createElement;
  const cols = [
    { x: 74, label: 'Client' },
    { x: 218, label: 'REST Controller' },
    { x: 364, label: 'ProductService' },
    { x: 510, label: 'Domain' },
    { x: 650, label: 'Postgres' },
  ];
  const steps = [
    { y: 92, from: 0, to: 1, text: 'POST /api/v1/products' },
    { y: 128, from: 1, to: 2, text: 'CreateProductCommand' },
    { y: 164, from: 2, to: 4, text: '原子抢占幂等键 (INSERT ON CONFLICT)' },
    { y: 200, from: 2, to: 3, text: 'NewMoney · NewProduct · NewValidatedProduct' },
    { y: 236, from: 3, to: 2, text: 'ValidatedProduct + 已记录领域事件', dashed: true },
    { y: 272, from: 2, to: 4, text: '单事务：写入商品行 + Outbox 事件' },
    { y: 308, from: 2, to: 4, text: '持久化幂等缓存响应 (WithoutCancel)' },
    { y: 344, from: 2, to: 1, text: 'CreateProductCommandResult', dashed: true },
    { y: 380, from: 1, to: 0, text: '201 Created', dashed: true },
  ];

  return h(
    'figure',
    { className: 'gdd-diagram' },
    h(
      'svg',
      {
        viewBox: '0 0 728 424',
        role: 'img',
        'aria-label': '写路径时序图：POST /api/v1/products 从客户端到数据库提交的完整流转',
        className: 'gdd-svg',
      },
      h(
        'defs',
        null,
        h(
          'marker',
          {
            id: 'gdd-seq-arrow',
            viewBox: '0 0 10 10',
            refX: '8',
            refY: '5',
            markerWidth: '6.5',
            markerHeight: '6.5',
            orient: 'auto-start-reverse',
          },
          h('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: '#00add8' })
        )
      ),
      // Lifelines & headers
      ...cols.flatMap((c, idx) => [
        h('line', {
          key: `ll-${idx}`,
          x1: c.x,
          y1: 56,
          x2: c.x,
          y2: 404,
          className: 'gdd-svg__lifeline',
        }),
        h('rect', {
          key: `box-${idx}`,
          x: c.x - 58,
          y: 16,
          width: 116,
          height: 36,
          rx: 9,
          className: 'gdd-svg__actor',
        }),
        h(
          'text',
          {
            key: `lbl-${idx}`,
            x: c.x,
            y: 38,
            textAnchor: 'middle',
            className: 'gdd-svg__actor-text',
          },
          c.label
        ),
      ]),
      // Messages
      ...steps.flatMap((s, idx) => {
        const x1 = cols[s.from].x;
        const x2 = cols[s.to].x;
        const dir = x2 > x1 ? 1 : -1;
        const mid = (x1 + x2) / 2;
        return [
          h('line', {
            key: `ml-${idx}`,
            x1: x1 + dir * 4,
            y1: s.y,
            x2: x2 - dir * 8,
            y2: s.y,
            stroke: '#00add8',
            strokeWidth: 1.8,
            strokeDasharray: s.dashed ? '5 4' : undefined,
            markerEnd: 'url(#gdd-seq-arrow)',
          }),
          h(
            'text',
            {
              key: `mt-${idx}`,
              x: mid,
              y: s.y - 7,
              textAnchor: 'middle',
              className: 'gdd-svg__msg-text',
            },
            s.text
          ),
        ];
      })
    ),
    h('figcaption', null, '写路径完整流转：幂等抢占 → 领域校验与事件记录 → 单事务原子落库 → 缓存响应。')
  );
}

let CachedCodeBlock = null;

function renderBlocks(Q, blocks, onNavigate, prefix) {
  if (!blocks || !blocks.length) return null;
  const h = Q.createElement;
  if (!CachedCodeBlock) CachedCodeBlock = createCodeBlockComponent(Q);

  return blocks.map((b, idx) => {
    const key = `${prefix}-${idx}`;
    switch (b.type) {
      case 'p':
        return h('p', { key, className: 'gdd-p' }, renderInline(Q, b.text, onNavigate, key));
      case 'ul':
        return h(
          'ul',
          { key, className: 'gdd-list gdd-list--ul' },
          b.items.map((item, j) =>
            h('li', { key: `${key}-${j}` }, renderInline(Q, item, onNavigate, `${key}-${j}`))
          )
        );
      case 'ol':
        return h(
          'ol',
          { key, className: 'gdd-list gdd-list--ol' },
          b.items.map((item, j) =>
            h('li', { key: `${key}-${j}` }, renderInline(Q, item, onNavigate, `${key}-${j}`))
          )
        );
      case 'code':
        return h(CachedCodeBlock, { key, lang: b.lang, code: b.code });
      case 'table':
        return h(
          'div',
          { key, className: 'gdd-table-wrap' },
          h(
            'table',
            { className: 'gdd-table' },
            h(
              'thead',
              null,
              h(
                'tr',
                null,
                b.headers.map((head, j) =>
                  h('th', { key: `${key}-h-${j}` }, renderInline(Q, head, onNavigate, `${key}-h-${j}`))
                )
              )
            ),
            h(
              'tbody',
              null,
              b.rows.map((row, rIdx) =>
                h(
                  'tr',
                  { key: `${key}-r-${rIdx}` },
                  row.map((cell, cIdx) =>
                    h(
                      'td',
                      { key: `${key}-c-${rIdx}-${cIdx}` },
                      renderInline(Q, cell, onNavigate, `${key}-c-${rIdx}-${cIdx}`)
                    )
                  )
                )
              )
            )
          )
        );
      case 'callout':
        return h(
          'aside',
          { key, className: 'gdd-callout' },
          b.title ? h('strong', { className: 'gdd-callout__title' }, b.title) : null,
          h('p', { className: 'gdd-p' }, renderInline(Q, b.text, onNavigate, `${key}-co`))
        );
      case 'diagram':
        if (b.kind === 'onion') return h('div', { key }, renderOnionDiagram(Q));
        if (b.kind === 'write-sequence') return h('div', { key }, renderWriteSequenceDiagram(Q));
        return null;
      case 'hr':
        return h('hr', { key, className: 'gdd-hr' });
      default:
        return null;
    }
  });
}

function countChars(guide) {
  const buf = [];
  const walk = (bs = []) => {
    for (const b of bs) {
      if (b.text) buf.push(b.text);
      if (b.items) buf.push(...b.items);
      if (b.rows) buf.push(...b.rows.flat());
    }
  };
  walk(guide.intro);
  for (const s of guide.sections || []) {
    buf.push(s.title);
    walk(s.blocks);
  }
  walk(guide.outro);
  return buf.join('').replace(/\s/g, '').length;
}

export function renderTranslationLesson(deps, props) {
  const { Q, icons } = deps;
  const { Cp, Vl, Hl, ci, Pp, oc, Ep, Zu, Xn, sc } = icons;
  const {
    courseIndex,
    courseTotal,
    activeLesson,
    previousLesson,
    nextLesson,
    completed,
    bookCompletedLessonIds,
    bookCompletedCount,
    personalNote,
    onBack,
    onNavigate,
    onToggleComplete,
    onPersonalNoteChange,
  } = props;

  const h = Q.createElement;
  const { book, lesson, guide } = activeLesson;
  const charCount = countChars(guide);
  const pos = Math.min(Math.max(courseIndex + 1, 1), courseTotal);
  const coursePct = courseTotal > 0 ? Math.round((pos / courseTotal) * 100) : 0;
  const totalBookLessons = book.lessons.length;
  const doneCount = Math.min(Math.max(bookCompletedCount, 0), totalBookLessons);
  const bookPct = totalBookLessons > 0 ? Math.round((doneCount / totalBookLessons) * 100) : 0;

  const styleVars = {
    '--lesson-accent': book.accent,
    '--lesson-soft': book.accentSoft,
    '--course-progress': `${coursePct}%`,
    '--book-progress': `${bookPct}%`,
  };

  const tocItems = [
    ...(guide.sections || []).map((s, idx) => ({
      id: s.id,
      number: String(idx + 1).padStart(2, '0'),
      label: s.title,
    })),
    {
      id: 'lesson-personal-note',
      number: String((guide.sections || []).length + 1).padStart(2, '0'),
      label: '我的读书笔记',
    },
  ];

  return h(
    'article',
    {
      className: 'lesson-page lesson-page--translation',
      'aria-labelledby': 'lesson-page-title',
      'data-lesson-page': true,
      'data-lesson-id': lesson.id,
      'data-book-id': book.id,
      style: styleVars,
    },
    // Top breadcrumb bar
    h(
      'div',
      { className: 'lesson-page__topline' },
      h(
        'nav',
        { className: 'lesson-page__breadcrumb', 'aria-label': '课程路径' },
        h(
          'button',
          { type: 'button', onClick: onBack, 'aria-label': '返回学习台', 'data-lesson-back': true },
          h(Cp, { size: 16, 'aria-hidden': 'true' }),
          '返回学习台'
        ),
        h(Vl, { size: 14, 'aria-hidden': 'true' }),
        h('span', null, book.shortTitle),
        h(Vl, { size: 14, 'aria-hidden': 'true' }),
        h('span', { 'aria-current': 'page' }, `第 ${lesson.number} 篇`)
      ),
      h(
        'div',
        { className: 'lesson-page__course-progress', 'aria-label': `课程位置 ${pos} / ${courseTotal}` },
        h('span', null, '课程位置'),
        h('strong', null, `${pos} / ${courseTotal}`),
        h('span', { className: 'lesson-page__progress-track', 'aria-hidden': 'true' }, h('i', null))
      )
    ),

    // Hero
    h(
      'header',
      { className: 'lesson-page__hero' },
      h(
        'div',
        { className: 'lesson-page__eyebrow' },
        h('span', null, book.shortTitle),
        h('span', null, `CHINESE TRANSLATION · CHAPTER ${lesson.number}`)
      ),
      h('h1', { id: 'lesson-page-title', tabIndex: -1 }, lesson.title),
      h('p', { className: 'gdd-original-title' }, `Original: ${guide.originalTitle}`),
      h('p', null, lesson.description),
      h(
        'div',
        { className: 'lesson-page__meta' },
        h('span', null, h(Hl, { size: 15, 'aria-hidden': 'true' }), `建议 ${lesson.duration} 分钟`),
        h('span', null, h(ci, { size: 15, 'aria-hidden': 'true' }), book.chineseTitle),
        h('span', null, h(Pp, { size: 15, 'aria-hidden': 'true' }), `正文约 ${charCount.toLocaleString('zh-CN')} 字`),
        h(
          'a',
          {
            className: 'gdd-meta-source',
            href: guide.sourceUrl,
            target: '_blank',
            rel: 'noopener noreferrer',
          },
          '阅读英文原文 ↗'
        ),
        ...lesson.topics.map((t) => h('span', { key: t, className: 'lesson-page__topic' }, t))
      )
    ),

    // Body layout
    h(
      'div',
      { className: 'lesson-page__layout' },
      h(
        'div',
        { className: 'lesson-page__content gdd-prose' },
        // Intro card
        guide.intro && guide.intro.length
          ? h(
              'section',
              { className: 'lesson-page__section gdd-intro-card' },
              renderBlocks(Q, guide.intro, onNavigate, `${lesson.id}-intro`)
            )
          : null,

        // Translated sections
        ...(guide.sections || []).map((sec, sIdx) =>
          h(
            'section',
            {
              key: sec.id,
              id: sec.id,
              className: `lesson-page__section gdd-section${sec.id === 'sec-try-it' ? ' gdd-section--try' : ''}`,
              'aria-labelledby': `${sec.id}-title`,
            },
            h(
              'div',
              { className: 'gdd-section__heading' },
              h('span', { className: 'gdd-section__num' }, String(sIdx + 1).padStart(2, '0')),
              h('h2', { id: `${sec.id}-title` }, sec.title)
            ),
            h('div', { className: 'gdd-section__body' }, renderBlocks(Q, sec.blocks, onNavigate, sec.id))
          )
        ),

        // Personal notes
        h(
          'section',
          { className: 'lesson-page__section lesson-page__notes', id: 'lesson-notes' },
          h(
            'div',
            { className: 'lesson-page__section-heading' },
            h('span', { className: 'lesson-page__section-icon' }, h(oc, { size: 19, 'aria-hidden': 'true' })),
            h('div', null, h('span', null, 'PERSONAL NOTES'), h('h2', null, '我的读书笔记'))
          ),
          h(
            'div',
            { className: 'lesson-page__personal-note', id: 'lesson-personal-note' },
            h(
              'div',
              null,
              h('label', { htmlFor: `personal-note-${lesson.id}` }, '记录思考与落地笔记'),
              h('span', null, '写下你在 Go 项目中的对应实践或待验证问题；内容仅保存在当前浏览器。')
            ),
            h('textarea', {
              id: `personal-note-${lesson.id}`,
              value: personalNote,
              maxLength: 2000,
              rows: 5,
              placeholder: '例如：我们现有的项目里，哪块逻辑最适合先用 Money 值对象或原子幂等键改造？',
              onChange: (e) => onPersonalNoteChange(e.target.value),
              'data-personal-note': true,
            }),
            h('small', { 'aria-live': 'polite' }, `${personalNote.length} / 2000 · 自动保存`)
          )
        ),

        // Attribution note
        h(
          'p',
          { className: 'lesson-page__source-note' },
          '本页为 ',
          h(
            'a',
            { className: 'gdd-ext-link', href: guide.sourceUrl, target: '_blank', rel: 'noopener noreferrer' },
            'sklinkert/go-ddd'
          ),
          ' 对应章节的完整中文译本（原作者 Stefan Klinkert），代码与设计模式归原项目所有。欢迎对照 ',
          h(
            'a',
            {
              className: 'gdd-ext-link',
              href: 'https://github.com/sklinkert/go-ddd',
              target: '_blank',
              rel: 'noopener noreferrer',
            },
            'GitHub 源码仓库'
          ),
          ' 一起阅读与实验。'
        ),

        // Footer navigation
        h(
          'footer',
          { className: 'lesson-page__footer', 'aria-label': '章节导航' },
          h(
            'button',
            {
              type: 'button',
              className: 'lesson-page__nav-button',
              disabled: !previousLesson,
              onClick: () => previousLesson && onNavigate(previousLesson.lesson.id),
              'data-lesson-previous': true,
            },
            h(Ep, { size: 18, 'aria-hidden': 'true' }),
            h(
              'span',
              null,
              h('small', null, '上一篇'),
              (previousLesson && previousLesson.lesson.title) || '已到课程起点'
            )
          ),
          h(
            'button',
            {
              type: 'button',
              className: `lesson-page__complete-button${completed ? ' is-completed' : ''}`,
              onClick: onToggleComplete,
              'aria-pressed': completed,
              'data-lesson-complete': true,
            },
            completed ? h(Zu, { size: 18, 'aria-hidden': 'true' }) : h(Xn, { size: 18, 'aria-hidden': 'true' }),
            completed ? '本篇已读完' : '标记本篇已读'
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'lesson-page__nav-button lesson-page__nav-button--next',
              disabled: !nextLesson,
              onClick: () => nextLesson && onNavigate(nextLesson.lesson.id),
              'data-lesson-next': true,
            },
            h(
              'span',
              null,
              h('small', null, '下一篇'),
              (nextLesson && nextLesson.lesson.title) || '课程已完成'
            ),
            h(Vl, { size: 18, 'aria-hidden': 'true' })
          )
        )
      ),

      // Right sidebar
      h(
        'aside',
        { className: 'lesson-page__aside', 'aria-label': '本篇辅助导航' },
        // TOC
        h(
          'nav',
          { className: 'lesson-page__aside-card lesson-page__toc', 'aria-label': '本篇目录' },
          h('span', { className: 'lesson-page__aside-label' }, '本篇目录'),
          h(
            'ol',
            null,
            tocItems.map((item) =>
              h(
                'li',
                { key: item.id },
                h('a', { href: `#${item.id}` }, h('span', null, item.number), item.label)
              )
            )
          )
        ),

        // Book chapters progress
        h(
          'section',
          { className: 'lesson-page__aside-card', 'aria-labelledby': 'lesson-book-progress-title' },
          h(
            'div',
            { className: 'lesson-page__aside-heading' },
            h(
              'div',
              null,
              h('span', { className: 'lesson-page__aside-label' }, '全系列进度'),
              h('h2', { id: 'lesson-book-progress-title' }, book.shortTitle)
            ),
            h('strong', null, `${doneCount}/${totalBookLessons}`)
          ),
          h('span', { className: 'lesson-page__book-progress', 'aria-hidden': 'true' }, h('i', null)),
          h(
            'ol',
            { className: 'lesson-page__book-lessons' },
            book.lessons.map((item) => {
              const isCurrent = item.id === lesson.id;
              const isDone = bookCompletedLessonIds.has(item.id);
              return h(
                'li',
                { key: item.id },
                h(
                  'button',
                  {
                    type: 'button',
                    className: isCurrent ? 'is-current' : undefined,
                    'aria-current': isCurrent ? 'step' : undefined,
                    onClick: () => onNavigate(item.id),
                  },
                  isDone
                    ? h(Zu, { className: 'is-complete', size: 15, 'aria-label': '已完成' })
                    : h(sc, { className: 'is-pending', size: 15, 'aria-hidden': 'true' }),
                  h('span', null, h('small', null, `第 ${item.number} 篇`), item.title)
                )
              );
            })
          )
        ),

        // Source links card
        h(
          'section',
          { className: 'lesson-page__aside-card lesson-page__reading', 'aria-labelledby': 'lesson-reading-title' },
          h('span', { className: 'lesson-page__reading-icon' }, h(ci, { size: 18, 'aria-hidden': 'true' })),
          h(
            'div',
            null,
            h('span', { className: 'lesson-page__aside-label' }, '原文与源码'),
            h('h2', { id: 'lesson-reading-title' }, '对照阅读')
          ),
          h('p', null, guide.reading),
          h(
            'div',
            { className: 'gdd-aside-links' },
            h(
              'a',
              {
                className: 'gdd-aside-link',
                href: guide.sourceUrl,
                target: '_blank',
                rel: 'noopener noreferrer',
              },
              '打开英文原网页 ↗'
            ),
            h(
              'a',
              {
                className: 'gdd-aside-link',
                href: 'https://github.com/sklinkert/go-ddd',
                target: '_blank',
                rel: 'noopener noreferrer',
              },
              '查看 GitHub 代码库 ↗'
            )
          )
        )
      )
    )
  );
}
