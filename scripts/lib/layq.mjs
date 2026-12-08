import { iconArrowUpRight } from './icons.mjs';

export const layqUrl = 'https://layq.dev';
export const layqSkillRepo = 'https://github.com/CarGod/layq-skill';

const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

const layqCopy = {
  'zh-CN': {
    type: 'UI 动效组件库 · AI Skill',
    name: 'LayQ',
    summary:
      '面向 AI 编程与独立开发者的精品 UI 微交互与动效组件库。内置 230+ 精选交互组件，支持源码一键复制与 Claude Code / AI Agent Skill 直连调用，彻底告别千篇一律的 AI 模板感。',
    note: '覆盖 Free 免费精选与 Pro 完整组件库，可一键复制源码或直接接入 AI Agent Skill。',
    tags: ['230+ 交互组件', 'AI Agent Skill', 'Free & Pro', '源码一键复制'],
    primaryCta: '访问 layq.dev',
    secondaryCta: 'GitHub Skill',
    stageLabel: 'LayQ 交互组件动态演示舞台',
    tabs: ['Motion', 'Components · 230+', 'AI Skill'],
    copyLabel: 'Copy',
    readyLabel: 'Ready'
  },
  'zh-TW': {
    type: 'UI 動效元件庫 · AI Skill',
    name: 'LayQ',
    summary:
      '面向 AI 開發與獨立開發者的精品 UI 微互動與動效元件庫。內建 230+ 精選互動元件，支援原始碼一鍵複製與 Claude Code / AI Agent Skill 直連呼叫，徹底告別千篇一律的 AI 模板感。',
    note: '涵蓋 Free 免費精選與 Pro 完整元件庫，可一鍵複製原始碼或透過 Skill 直接接入。',
    tags: ['230+ 互動元件', 'AI Agent Skill', 'Free & Pro', '一鍵複製原始碼'],
    primaryCta: '造訪 layq.dev',
    secondaryCta: 'GitHub Skill',
    stageLabel: 'LayQ 互動元件動態展示舞台',
    tabs: ['Motion', 'Components · 230+', 'AI Skill'],
    copyLabel: 'Copy',
    readyLabel: 'Ready'
  },
  en: {
    type: 'UI Motion Library · AI Skill',
    name: 'LayQ',
    summary:
      'A curated UI micro-interaction and motion component library for AI coding and indie builders. Includes 230+ refined components with one-click source copy and Claude Code / AI Agent Skill integration—goodbye generic AI templates.',
    note: 'Includes both Free essentials and Pro collections—copy clean source directly or call via Agent Skill.',
    tags: ['230+ Components', 'AI Agent Skill', 'Free & Pro', 'One-Click Copy'],
    primaryCta: 'Visit layq.dev',
    secondaryCta: 'GitHub Skill',
    stageLabel: 'LayQ live micro-interaction showcase stage',
    tabs: ['Motion', 'Components · 230+', 'AI Skill'],
    copyLabel: 'Copy',
    readyLabel: 'Ready'
  },
  ja: {
    type: 'UI モーション集 · AI Skill',
    name: 'LayQ',
    summary:
      'AI コーディングと個人開発者のための洗練された UI マイクロインタラクション＆モーション集。230 以上の厳選コンポーネントを収録し、ワンクリックコピーと Claude Code / AI Agent Skill 連携で画一的な AI テンプレート感から脱却します。',
    note: 'Free と Pro の両コレクションに対応。ソースの直接コピーや Skill 経由の組み込みが可能です。',
    tags: ['230+ コンポーネント', 'AI Agent Skill', 'Free & Pro', 'ワンクリックコピー'],
    primaryCta: 'layq.dev を開く',
    secondaryCta: 'GitHub Skill',
    stageLabel: 'LayQ マイクロインタラクション実演ステージ',
    tabs: ['Motion', 'Components · 230+', 'AI Skill'],
    copyLabel: 'Copy',
    readyLabel: 'Ready'
  },
  ko: {
    type: 'UI 모션 라이브러리 · AI Skill',
    name: 'LayQ',
    summary:
      'AI 코딩과 인디 빌더를 위한 정교한 UI 마이크로 인터랙션·모션 컴포넌트 라이브러리. 230개 이상의 엄선된 컴포넌트와 원클릭 소스 복사, Claude Code / AI Agent Skill 직접 연동으로 천편일률적인 AI 템플릿 느낌을 벗어납니다.',
    note: 'Free 및 Pro 컬렉션을 모두 제공하며 소스 직접 복사 또는 Skill 연동으로 바로 활용할 수 있습니다.',
    tags: ['230+ 컴포넌트', 'AI Agent Skill', 'Free & Pro', '원클릭 복사'],
    primaryCta: 'layq.dev 방문',
    secondaryCta: 'GitHub Skill',
    stageLabel: 'LayQ 실시간 마이크로 인터랙션 데모 스테이지',
    tabs: ['Motion', 'Components · 230+', 'AI Skill'],
    copyLabel: 'Copy',
    readyLabel: 'Ready'
  },
  es: {
    type: 'Librería Motion UI · AI Skill',
    name: 'LayQ',
    summary:
      'Librería curada de microinteracciones y componentes UI animados para programación con IA y creadores independientes. Incluye más de 230 componentes con copia en un clic e integración directa con Claude Code / AI Agent Skill.',
    note: 'Cubre colecciones Free y Pro: copia el código fuente limpio o conéctalo directamente mediante Skill.',
    tags: ['230+ Componentes', 'AI Agent Skill', 'Free & Pro', 'Copia en un clic'],
    primaryCta: 'Visitar layq.dev',
    secondaryCta: 'GitHub Skill',
    stageLabel: 'Escenario interactivo en vivo de LayQ',
    tabs: ['Motion', 'Components · 230+', 'AI Skill'],
    copyLabel: 'Copy',
    readyLabel: 'Ready'
  }
};

const layqBrandSvg = `<span class="work-bento-icon layq-brand-icon" aria-hidden="true">
  <svg viewBox="0 0 48 48" width="48" height="48" fill="none">
    <defs>
      <linearGradient id="layqBg" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#0e2246"/>
        <stop offset="100%" stop-color="#071022"/>
      </linearGradient>
      <linearGradient id="layqArc" x1="12" y1="12" x2="38" y2="36" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#38bdf8"/>
        <stop offset="55%" stop-color="#2dd4bf"/>
        <stop offset="100%" stop-color="#f97316"/>
      </linearGradient>
    </defs>
    <rect width="48" height="48" rx="11" fill="url(#layqBg)"/>
    <rect x="11" y="13" width="14" height="19" rx="4" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.6"/>
    <rect x="17" y="16" width="14" height="19" rx="4" fill="rgba(45,212,191,0.18)" stroke="#2dd4bf" stroke-width="1.6"/>
    <path d="M23 19h9a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4h-9a4 4 0 0 1-4-4v-9a4 4 0 0 1 4-4Z" fill="#0b1830" stroke="url(#layqArc)" stroke-width="2"/>
    <path d="M25.5 24v6.5H31" stroke="#f8fafc" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="32.5" cy="24.5" r="2" fill="#38bdf8"/>
  </svg>
</span>`;

export function layqHomeCard(locale = 'zh-CN') {
  const c = layqCopy[locale] || layqCopy['zh-CN'];
  return `<article class="work-bento-card work-bento-featured layq-home">
  <div class="work-bento-body">
    <div class="work-bento-head">
      ${layqBrandSvg}
      <div class="work-bento-title-wrap">
        <span class="work-bento-type"><span class="tnum">01</span> · ${esc(c.type)}</span>
        <h3><a href="${layqUrl}" target="_blank" rel="noreferrer">${esc(c.name)}</a></h3>
      </div>
    </div>
    <p class="work-bento-summary work-bento-summary-featured" title="${esc(c.summary)}">${esc(c.summary)}</p>
    <div class="work-meta">${c.tags.map((tag) => `<span>${esc(tag)}</span>`).join('')}</div>
    <p class="work-data-note">${esc(c.note)}</p>
    <div class="work-bento-links">
      <a class="work-link-primary" href="${layqUrl}" target="_blank" rel="noreferrer"><span>${esc(c.primaryCta)}</span>${iconArrowUpRight()}</a>
      <a class="work-link-secondary" href="${layqSkillRepo}" target="_blank" rel="noreferrer"><span>${esc(c.secondaryCta)}</span>${iconArrowUpRight()}</a>
    </div>
  </div>
  <div class="work-bento-stage layq-bento-stage" data-layq-stage data-layq-mode="motion" role="region" aria-label="${esc(c.stageLabel)}">
    <div class="layq-stage-grid" aria-hidden="true"></div>

    <div class="layq-seg-wrap">
      <div class="layq-seg-control" role="tablist" aria-label="LayQ preview modes">
        <span class="layq-seg-thumb" aria-hidden="true"></span>
        <button class="layq-seg-btn" type="button" role="tab" aria-selected="true" data-layq-tab="motion">${esc(c.tabs[0])}</button>
        <button class="layq-seg-btn" type="button" role="tab" aria-selected="false" data-layq-tab="components">${esc(c.tabs[1])}</button>
        <button class="layq-seg-btn" type="button" role="tab" aria-selected="false" data-layq-tab="skill">${esc(c.tabs[2])}</button>
      </div>
    </div>

    <div class="layq-fan-deck">
      <div class="layq-deck-card layq-deck-card--left" data-layq-card="left">
        <div class="layq-card-top">
          <span class="layq-dot layq-dot--teal"></span>
          <span class="layq-card-label">SPRING</span>
        </div>
        <button class="layq-mini-toggle" type="button" role="switch" aria-checked="true" aria-label="Toggle spring motion" data-layq-toggle>
          <span class="layq-mini-toggle-knob"></span>
        </button>
        <svg class="layq-spring-wave" viewBox="0 0 112 34" width="112" height="34" fill="none" aria-hidden="true">
          <path d="M2 27 C 14 27, 18 5, 31 5 C 42 5, 46 21, 58 17 C 69 13, 75 18, 86 16 C 95 15, 102 16, 110 16" stroke="url(#layqWaveGrad)" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="31" cy="5" r="3.2" fill="#38bdf8"/>
          <circle cx="86" cy="16" r="2.6" fill="#2dd4bf"/>
          <defs>
            <linearGradient id="layqWaveGrad" x1="2" y1="16" x2="110" y2="16" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#2563eb"/>
              <stop offset="50%" stop-color="#38bdf8"/>
              <stop offset="100%" stop-color="#2dd4bf"/>
            </linearGradient>
          </defs>
        </svg>
        <div class="layq-card-foot"><span class="tnum">60 fps</span><span>k=320</span></div>
      </div>

      <div class="layq-deck-card layq-deck-card--center" data-layq-card="center">
        <div class="layq-card-sheen" aria-hidden="true"></div>
        <div class="layq-card-top">
          <span class="layq-live-badge"><i aria-hidden="true"></i>LAYQ · UI</span>
          <span class="layq-tier-pill">Free &amp; Pro</span>
        </div>
        <div class="layq-metric-row">
          <strong class="layq-metric-num tnum">230+</strong>
          <span class="layq-metric-sub">UI Components</span>
        </div>
        <div class="layq-eq-bars" aria-hidden="true">
          <span style="--bar-h:52%;--bar-d:0s"></span>
          <span style="--bar-h:88%;--bar-d:0.14s"></span>
          <span style="--bar-h:66%;--bar-d:0.28s"></span>
          <span style="--bar-h:96%;--bar-d:0.42s"></span>
          <span style="--bar-h:74%;--bar-d:0.56s"></span>
          <span style="--bar-h:58%;--bar-d:0.70s"></span>
          <span style="--bar-h:84%;--bar-d:0.84s"></span>
        </div>
        <div class="layq-center-cta">
          <span class="layq-cta-dot" aria-hidden="true"></span>
          <span>Spring · Hover · Gesture</span>
        </div>
      </div>

      <div class="layq-deck-card layq-deck-card--right" data-layq-card="right">
        <div class="layq-card-top">
          <span class="layq-dot layq-dot--blue"></span>
          <span class="layq-card-label">TOKENS</span>
        </div>
        <div class="layq-swatches" aria-hidden="true">
          <span style="--sw:#1d4ed8"></span>
          <span style="--sw:#38bdf8"></span>
          <span style="--sw:#2dd4bf"></span>
          <span style="--sw:#f97316"></span>
        </div>
        <div class="layq-slider-track" aria-hidden="true">
          <span class="layq-slider-fill"></span>
          <span class="layq-slider-thumb"></span>
        </div>
        <div class="layq-card-foot"><span>Zero AI Cliché</span><span class="tnum">TSX</span></div>
      </div>
    </div>

    <div class="layq-skill-dock">
      <button class="layq-skill-pill" type="button" data-layq-copy data-copy-text="claude skill add layq">
        <span class="layq-skill-pulse" aria-hidden="true"></span>
        <code class="layq-skill-cmd">claude skill add layq</code>
        <span class="layq-skill-state" data-state="idle">
          <span class="layq-skill-idle">
            <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.6"/><path d="M3.5 10.5h-1a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v1"/></svg>
            <span>${esc(c.copyLabel)}</span>
          </span>
          <span class="layq-skill-ready">
            <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 8.4 6.4 11.6 12.8 4.8"/></svg>
            <span>${esc(c.readyLabel)}</span>
          </span>
        </span>
      </button>
    </div>
  </div>
</article>`;
}
