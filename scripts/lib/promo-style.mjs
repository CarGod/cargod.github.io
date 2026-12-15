import { iconArrowUpRight } from './icons.mjs';

export const promoStyleUrl = 'https://luffyliu.com/promo-style-library/';
export const promoStyleRepo = 'https://github.com/CarGod/promo-style-library';
export const promoStyleInstallCmd = 'npx skills add CarGod/promo-style-library';

const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

const promoCopy = {
  'zh-CN': {
    type: 'Promo Style Library · AI Skill',
    name: '宣传片风格灵感库',
    summary:
      '18 套跨行业大品牌与奢品高定宣传片风格配方，配备可视化微动效画廊与 HyperFrames 60fps 零卡顿 Agent Skill（含 Apple Keynote / Duolingo / Hermès / Chanel / Bottega Veneta 等）。',
    note: '覆盖科技硬件、SaaS、消费游戏与奢品高定风格配方，内置配乐 Prompt、BPM 节拍锁帧与 60fps 渲染红线。',
    tags: ['18 套风格配方', '可视化画廊', 'HyperFrames 60fps', 'AI Agent Skill'],
    primaryCta: '打开在线画廊',
    secondaryCta: 'GitHub 仓库',
    stageLabel: 'Promo Style Library 宣传片风格配方演示舞台',
    tabs: ['Tech · Apple', 'Playful · Duolingo', 'Haute · Hermès'],
    metricLabel: 'Brand Recipes',
    copyLabel: 'Copy',
    readyLabel: 'Ready'
  },
  'zh-TW': {
    type: 'Promo Style Library · AI Skill',
    name: '宣傳片風格靈感庫',
    summary:
      '18 套跨產業大品牌與奢品高訂宣傳片風格配方，配備視覺化微動效畫廊與 HyperFrames 60fps 零卡頓 Agent Skill（含 Apple Keynote / Duolingo / Hermès / Chanel / Bottega Veneta 等）。',
    note: '涵蓋科技硬體、SaaS、消費遊戲與奢品高訂風格配方，內建配樂 Prompt、BPM 節拍鎖幀與 60fps 渲染紅線。',
    tags: ['18 套風格配方', '視覺化畫廊', 'HyperFrames 60fps', 'AI Agent Skill'],
    primaryCta: '開啟線上畫廊',
    secondaryCta: 'GitHub 儲存庫',
    stageLabel: 'Promo Style Library 宣傳片風格配方展示舞台',
    tabs: ['Tech · Apple', 'Playful · Duolingo', 'Haute · Hermès'],
    metricLabel: 'Brand Recipes',
    copyLabel: 'Copy',
    readyLabel: 'Ready'
  },
  en: {
    type: 'Promo Gallery · AI Skill',
    name: 'Promo Style Library',
    summary:
      '18 cross-industry flagship and haute-luxury promo video style recipes, paired with an interactive micro-motion gallery and a 60fps HyperFrames Agent Skill (featuring Apple Keynote, Duolingo, Hermès, Chanel, Bottega Veneta, and more).',
    note: 'Includes color & typography tokens, 5-act storyboards, music prompts, BPM beat-locking, and strict 60fps GPU-safe rendering redlines.',
    tags: ['18 Style Recipes', 'Live Gallery', 'HyperFrames 60fps', 'AI Agent Skill'],
    primaryCta: 'Open Live Gallery',
    secondaryCta: 'GitHub Repo',
    stageLabel: 'Promo Style Library interactive brand recipe stage',
    tabs: ['Tech · Apple', 'Playful · Duolingo', 'Haute · Hermès'],
    metricLabel: 'Brand Recipes',
    copyLabel: 'Copy',
    readyLabel: 'Ready'
  },
  ja: {
    type: 'Promo Style Library · AI Skill',
    name: 'プロモ映像スタイルライブラリ',
    summary:
      'Apple Keynote、Duolingo、Hermès、Chanel、Bottega Veneta など業界横断・ラグジュアリー 18 種のプロモ映像スタイルレシピ、インタラクティブ画廊、60fps HyperFrames Agent Skill を収録。',
    note: '配色・タイポグラフィ、5幕構成、音楽プロンプト、BPM ビート同期、60fps GPU セーフ描画ルールまで一式を構造化。',
    tags: ['18 スタイルレシピ', 'ビジュアル画廊', 'HyperFrames 60fps', 'AI Agent Skill'],
    primaryCta: 'オンライン画廊を開く',
    secondaryCta: 'GitHub リポジトリ',
    stageLabel: 'Promo Style Library スタイルレシピ実演ステージ',
    tabs: ['Tech · Apple', 'Playful · Duolingo', 'Haute · Hermès'],
    metricLabel: 'Brand Recipes',
    copyLabel: 'Copy',
    readyLabel: 'Ready'
  },
  ko: {
    type: 'Promo Style Library · AI Skill',
    name: '프로모 영상 스타일 라이브러리',
    summary:
      'Apple Keynote, Duolingo, Hermès, Chanel, Bottega Veneta 등 글로벌 브랜드와 하이엔드 럭셔리 18종 프로모 영상 스타일 레시피, 인터랙티브 갤러리 및 60fps HyperFrames Agent Skill을 제공합니다.',
    note: '컬러·타이포그래피, 5막 스토리보드, 음악 프롬프트, BPM 비트 동기화 및 60fps GPU 세이프 렌더링 규칙을 내장했습니다.',
    tags: ['18종 스타일 레시피', '비주얼 갤러리', 'HyperFrames 60fps', 'AI Agent Skill'],
    primaryCta: '온라인 갤러리 열기',
    secondaryCta: 'GitHub 저장소',
    stageLabel: 'Promo Style Library 브랜드 스타일 레시피 데모 스테이지',
    tabs: ['Tech · Apple', 'Playful · Duolingo', 'Haute · Hermès'],
    metricLabel: 'Brand Recipes',
    copyLabel: 'Copy',
    readyLabel: 'Ready'
  },
  es: {
    type: 'Galería Promo · AI Skill',
    name: 'Promo Style Library',
    summary:
      '18 recetas de estilo para vídeos promocionales de grandes marcas y alta costura, con galería interactiva y Agent Skill HyperFrames a 60fps (incluye Apple Keynote, Duolingo, Hermès, Chanel, Bottega Veneta y más).',
    note: 'Incluye paletas, tipografía, guiones en 5 actos, prompts musicales, sincronización BPM y reglas estrictas de renderizado GPU a 60fps.',
    tags: ['18 Recetas', 'Galería en vivo', 'HyperFrames 60fps', 'AI Agent Skill'],
    primaryCta: 'Abrir galería',
    secondaryCta: 'Repositorio GitHub',
    stageLabel: 'Escenario interactivo de estilos Promo Style Library',
    tabs: ['Tech · Apple', 'Playful · Duolingo', 'Haute · Hermès'],
    metricLabel: 'Brand Recipes',
    copyLabel: 'Copy',
    readyLabel: 'Ready'
  }
};

const promoBrandSvg = `<span class="work-bento-icon promo-brand-icon" aria-hidden="true">
  <svg viewBox="0 0 48 48" width="48" height="48" fill="none">
    <defs>
      <linearGradient id="promoBg" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#18181b"/>
        <stop offset="100%" stop-color="#09090b"/>
      </linearGradient>
      <linearGradient id="promoGold" x1="11" y1="13" x2="37" y2="35" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#f59e0b"/>
        <stop offset="52%" stop-color="#fbbf24"/>
        <stop offset="100%" stop-color="#38bdf8"/>
      </linearGradient>
    </defs>
    <rect width="48" height="48" rx="11" fill="url(#promoBg)"/>
    <rect x="8.5" y="12.5" width="31" height="23" rx="5" fill="rgba(255,255,255,0.03)" stroke="url(#promoGold)" stroke-width="1.6"/>
    <path d="M13 17.5h4M22 17.5h4M31 17.5h4M13 30.5h4M22 30.5h4M31 30.5h4" stroke="rgba(248,250,252,0.45)" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M21.5 20.5 29 24l-7.5 3.5v-7Z" fill="#f8fafc"/>
  </svg>
</span>`;

export function promoStyleHomeCard(locale = 'zh-CN') {
  const c = promoCopy[locale] || promoCopy['zh-CN'];
  return `<article class="work-bento-card work-bento-featured promo-home">
  <div class="work-bento-body">
    <div class="work-bento-head">
      ${promoBrandSvg}
      <div class="work-bento-title-wrap">
        <span class="work-bento-type"><span class="tnum">03</span> · ${esc(c.type)}</span>
        <h3><a href="${promoStyleUrl}" target="_blank" rel="noreferrer">${esc(c.name)}</a></h3>
      </div>
    </div>
    <p class="work-bento-summary work-bento-summary-featured" title="${esc(c.summary)}">${esc(c.summary)}</p>
    <div class="work-meta">${c.tags.map((tag) => `<span>${esc(tag)}</span>`).join('')}</div>
    <p class="work-data-note">${esc(c.note)}</p>
    <div class="work-bento-links">
      <a class="work-link-primary" href="${promoStyleUrl}" target="_blank" rel="noreferrer"><span>${esc(c.primaryCta)}</span>${iconArrowUpRight()}</a>
      <a class="work-link-secondary" href="${promoStyleRepo}" target="_blank" rel="noreferrer"><span>${esc(c.secondaryCta)}</span>${iconArrowUpRight()}</a>
    </div>
  </div>
  <div class="work-bento-stage layq-bento-stage promo-bento-stage" data-promo-stage data-promo-mode="playful" role="region" aria-label="${esc(c.stageLabel)}">
    <div class="layq-stage-grid" aria-hidden="true"></div>

    <div class="layq-seg-wrap">
      <div class="layq-seg-control" role="tablist" aria-label="Promo style categories">
        <span class="layq-seg-thumb" aria-hidden="true"></span>
        <button class="layq-seg-btn" type="button" role="tab" aria-selected="false" data-promo-tab="tech">${esc(c.tabs[0])}</button>
        <button class="layq-seg-btn" type="button" role="tab" aria-selected="true" data-promo-tab="playful">${esc(c.tabs[1])}</button>
        <button class="layq-seg-btn" type="button" role="tab" aria-selected="false" data-promo-tab="haute">${esc(c.tabs[2])}</button>
      </div>
    </div>

    <div class="layq-fan-deck promo-fan-deck">
      <div class="layq-deck-card layq-deck-card--left promo-deck-card promo-deck-card--tech" data-promo-card="left">
        <div class="layq-card-top">
          <span class="layq-dot promo-dot--titanium"></span>
          <span class="layq-card-label">KEYNOTE</span>
        </div>
        <div class="promo-mini-title">Apple · Linear</div>
        <div class="promo-act-bars" aria-hidden="true">
          <span style="width:76%"></span>
          <span style="width:94%"></span>
          <span style="width:62%"></span>
          <span style="width:88%"></span>
        </div>
        <div class="layq-card-foot"><span class="tnum">116 BPM</span><span>60 fps</span></div>
      </div>

      <div class="layq-deck-card layq-deck-card--center promo-deck-card promo-deck-card--center" data-promo-card="center">
        <div class="layq-card-sheen" aria-hidden="true"></div>
        <div class="layq-card-top">
          <span class="layq-live-badge promo-live-badge"><i aria-hidden="true"></i>HYPERFRAMES</span>
          <span class="layq-tier-pill promo-fps-pill">60 FPS</span>
        </div>
        <div class="layq-metric-row">
          <strong class="layq-metric-num tnum">18</strong>
          <span class="layq-metric-sub">${esc(c.metricLabel)}</span>
        </div>
        <div class="layq-eq-bars promo-beat-bars" aria-hidden="true">
          <span style="--bar-h:48%;--bar-d:0s"></span>
          <span style="--bar-h:92%;--bar-d:0.12s"></span>
          <span style="--bar-h:64%;--bar-d:0.24s"></span>
          <span style="--bar-h:98%;--bar-d:0.36s"></span>
          <span style="--bar-h:72%;--bar-d:0.48s"></span>
          <span style="--bar-h:54%;--bar-d:0.60s"></span>
          <span style="--bar-h:86%;--bar-d:0.72s"></span>
        </div>
        <div class="layq-center-cta promo-center-cta">
          <span class="layq-cta-dot promo-cta-dot" aria-hidden="true"></span>
          <span>Apple · Duolingo · Hermès</span>
        </div>
      </div>

      <div class="layq-deck-card layq-deck-card--right promo-deck-card promo-deck-card--haute" data-promo-card="right">
        <div class="layq-card-top">
          <span class="layq-dot promo-dot--gold"></span>
          <span class="layq-card-label">HAUTE</span>
        </div>
        <div class="promo-mini-title">Chanel · BV</div>
        <div class="layq-swatches" aria-hidden="true">
          <span style="--sw:#f5efe6"></span>
          <span style="--sw:#d97706"></span>
          <span style="--sw:#14532d"></span>
          <span style="--sw:#171717"></span>
        </div>
        <div class="layq-slider-track promo-timeline-track" aria-hidden="true">
          <span class="layq-slider-fill promo-timeline-fill"></span>
          <span class="layq-slider-thumb promo-timeline-thumb"></span>
        </div>
        <div class="layq-card-foot"><span>5-Act</span><span class="tnum">Beat-Lock</span></div>
      </div>
    </div>

    <div class="layq-skill-dock">
      <button class="layq-skill-pill" type="button" data-promo-copy data-copy-text="${promoStyleInstallCmd}">
        <span class="layq-skill-pulse promo-skill-pulse" aria-hidden="true"></span>
        <code class="layq-skill-cmd">${promoStyleInstallCmd}</code>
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
