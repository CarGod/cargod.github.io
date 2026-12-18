import { iconArrowRight, iconArrowUpRight } from './icons.mjs';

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
    type: 'Promo Style Library · Agent Skill',
    name: '宣传片风格灵感库',
    summary: '先在画廊挑一套宣传片风格，再让 Agent 按导演蓝图为每一幕选择画面、转场和声音。',
    note: '四层混合流将实拍、AI 透明素材、网页动效和音轨对齐到同一条时间轴。',
    tags: ['26 套风格配方', '8 大类', 'v2.1.0', 'HyperFrames 60fps'],
    primaryCta: '打开在线画廊',
    secondaryCta: 'GitHub 仓库',
    playback: '自动播放预览',
    stageLabel: 'Promo Style Library 电影监视器与时间轴演示舞台',
    tabs: ['Apple Keynote', 'Duolingo', 'Ghibli 混合流'],
    hudBadge: '16:9 · PREVIEW',
    acts: ['01 开场', '02 铺垫', '03 爆发', '04 实证', '05 收尾'],
    copyLabel: 'Copy',
    readyLabel: 'Ready'
  },
  'zh-TW': {
    type: 'Promo Style Library · Agent Skill',
    name: '宣傳片風格靈感庫',
    summary: '先在畫廊挑一套宣傳片風格，再讓 Agent 依導演藍圖為每一幕選擇畫面、轉場和聲音。',
    note: '四層混合流程將實拍、AI 去背素材、網頁動效和音軌對齊到同一條時間軸。',
    tags: ['26 套風格配方', '8 大類', 'v2.1.0', 'HyperFrames 60fps'],
    primaryCta: '開啟線上畫廊',
    secondaryCta: 'GitHub 儲存庫',
    playback: '自動播放預覽',
    stageLabel: 'Promo Style Library 電影監視器與時間軸展示舞台',
    tabs: ['Apple Keynote', 'Duolingo', 'Ghibli 混合流'],
    hudBadge: '16:9 · PREVIEW',
    acts: ['01 開場', '02 鋪墊', '03 爆發', '04 實證', '05 收尾'],
    copyLabel: 'Copy',
    readyLabel: 'Ready'
  },
  en: {
    type: 'Promo Gallery · Agent Skill',
    name: 'Promo Style Library',
    summary: 'Pick a style in the gallery. The Agent Skill uses a director’s blueprint to plan footage, transitions and sound for each scene.',
    note: 'A four-layer workflow syncs live footage, AI cutouts, web animation and audio on one timeline.',
    tags: ['26 style recipes', '8 categories', 'v2.1.0', 'HyperFrames 60fps'],
    primaryCta: 'Open Live Gallery',
    secondaryCta: 'GitHub Repo',
    playback: 'Play preview automatically',
    stageLabel: 'Promo Style Library cinema monitor and timeline stage',
    tabs: ['Apple Keynote', 'Duolingo', 'Ghibli Hybrid'],
    hudBadge: '16:9 · PREVIEW',
    acts: ['01 HOOK', '02 BUILD', '03 REVEAL', '04 PROOF', '05 CTA'],
    copyLabel: 'Copy',
    readyLabel: 'Ready'
  },
  ja: {
    type: 'Promo Style Library · Agent Skill',
    name: 'プロモ映像スタイルライブラリ',
    summary: 'ギャラリーで映像スタイルを選ぶと、Agent が演出設計図に沿って各シーンの映像、場面転換、音を計画します。',
    note: '実写、AI 生成の切り抜き素材、Web アニメーション、音声の 4 層を同じタイムラインで同期します。',
    tags: ['26 種のレシピ', '8 カテゴリ', 'v2.1.0', 'HyperFrames 60fps'],
    primaryCta: 'オンライン画廊を開く',
    secondaryCta: 'GitHub リポジトリ',
    playback: 'プレビューの自動再生',
    stageLabel: 'Promo Style Library シネマモニター＆タイムラインステージ',
    tabs: ['Apple Keynote', 'Duolingo', 'Ghibli ミックス'],
    hudBadge: '16:9 · PREVIEW',
    acts: ['01 HOOK', '02 BUILD', '03 REVEAL', '04 PROOF', '05 CTA'],
    copyLabel: 'Copy',
    readyLabel: 'Ready'
  },
  ko: {
    type: 'Promo Style Library · Agent Skill',
    name: '프로모 영상 스타일 라이브러리',
    summary: '갤러리에서 스타일을 고르면 Agent가 연출 설계도에 따라 장면별 영상과 전환 효과, 소리를 계획합니다.',
    note: '실사 영상, AI로 배경을 제거한 이미지, 웹 애니메이션, 오디오를 하나의 타임라인에서 4개 레이어로 동기화합니다.',
    tags: ['스타일 레시피 26종', '8개 카테고리', 'v2.1.0', 'HyperFrames 60fps'],
    primaryCta: '온라인 갤러리 열기',
    secondaryCta: 'GitHub 저장소',
    playback: '미리보기 자동 재생',
    stageLabel: 'Promo Style Library 시네마 모니터 및 타임라인 스테이지',
    tabs: ['Apple Keynote', 'Duolingo', 'Ghibli 믹스'],
    hudBadge: '16:9 · PREVIEW',
    acts: ['01 HOOK', '02 BUILD', '03 REVEAL', '04 PROOF', '05 CTA'],
    copyLabel: 'Copy',
    readyLabel: 'Ready'
  },
  es: {
    type: 'Galería Promo · Agent Skill',
    name: 'Promo Style Library',
    summary: 'Elige un estilo en la galería. El agente sigue un plan de dirección para definir imágenes, transiciones y sonido en cada escena.',
    note: 'El flujo de cuatro capas sincroniza vídeo real, recortes de IA, animación web y audio en una sola línea de tiempo.',
    tags: ['26 recetas', '8 categorías', 'v2.1.0', 'HyperFrames 60fps'],
    primaryCta: 'Abrir galería',
    secondaryCta: 'Repositorio GitHub',
    playback: 'Reproducción automática',
    stageLabel: 'Monitor de cine y línea de tiempo de Promo Style Library',
    tabs: ['Apple Keynote', 'Duolingo', 'Ghibli Híbrido'],
    hudBadge: '16:9 · PREVIEW',
    acts: ['01 HOOK', '02 BUILD', '03 REVEAL', '04 PROOF', '05 CTA'],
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

export function promoStylePath(locale) {
  return ['zh-CN', 'zh-TW'].includes(locale) ? promoStyleUrl : promoStyleUrl + 'en/';
}

export function promoStyleHomeCard(locale = 'zh-CN', number = '03') {
  const gallery = promoStylePath(locale);
  const c = promoCopy[locale] || promoCopy['zh-CN'];
  return `<article class="work-bento-card work-bento-featured promo-home">
  <div class="work-bento-body">
    <div class="work-bento-head">
      ${promoBrandSvg}
      <div class="work-bento-title-wrap">
        <span class="work-bento-type"><span class="tnum">${number}</span> · ${esc(c.type)}</span>
        <h3><a class="work-card-primary-hit" href="${gallery}">${esc(c.name)}</a></h3>
      </div>
    </div>
    <p class="work-bento-summary work-bento-summary-featured" title="${esc(c.summary)}">${esc(c.summary)}</p>
    <div class="work-meta">${c.tags.map((tag) => `<span>${esc(tag)}</span>`).join('')}</div>
    <p class="work-data-note">${esc(c.note)}</p>
    <div class="work-bento-links">
      <a class="work-link-primary" href="${gallery}"><span>${esc(c.primaryCta)}</span>${iconArrowRight()}</a>
      <a class="work-link-secondary" href="${promoStyleRepo}" target="_blank" rel="noreferrer"><span>${esc(c.secondaryCta)}</span>${iconArrowUpRight()}</a>
    </div>
  </div>
  <div class="work-bento-stage promo-bento-stage" data-promo-stage data-promo-mode="apple" role="region" aria-label="${esc(c.stageLabel)}">
    <div class="promo-stage-backdrop" aria-hidden="true"></div>

    <div class="promo-seg-wrap">
      <div class="promo-seg-control" role="tablist" aria-label="Promo video style presets">
        <span class="promo-seg-thumb" aria-hidden="true"></span>
        <button class="promo-seg-btn" type="button" role="tab" aria-selected="true" data-promo-tab="apple">
          <span class="promo-tab-dot promo-tab-dot--apple" aria-hidden="true"></span>
          <span>${esc(c.tabs[0])}</span>
        </button>
        <button class="promo-seg-btn" type="button" role="tab" aria-selected="false" data-promo-tab="duolingo">
          <span class="promo-tab-dot promo-tab-dot--duolingo" aria-hidden="true"></span>
          <span>${esc(c.tabs[1])}</span>
        </button>
        <button class="promo-seg-btn" type="button" role="tab" aria-selected="false" data-promo-tab="ghibli">
          <span class="promo-tab-dot promo-tab-dot--ghibli" aria-hidden="true"></span>
          <span>${esc(c.tabs[2])}</span>
        </button>
      </div>
    </div>

    <div class="promo-director-deck">
      <div class="promo-monitor">
        <div class="promo-screen">
          <div class="promo-scene promo-scene--apple" aria-hidden="true">
            <div class="promo-apple-glow"></div>
            <div class="promo-apple-sweep"></div>
            <svg class="promo-scene-svg" viewBox="0 0 384 216" fill="none">
              <defs>
                <linearGradient id="promoTitaniumRing" x1="96" y1="36" x2="288" y2="180" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#f8fafc" stop-opacity="0.95"/>
                  <stop offset="45%" stop-color="#94a3b8" stop-opacity="0.5"/>
                  <stop offset="100%" stop-color="#f59e0b" stop-opacity="0.88"/>
                </linearGradient>
                <linearGradient id="promoMonolith" x1="146" y1="48" x2="238" y2="168" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#27272a"/>
                  <stop offset="50%" stop-color="#141418"/>
                  <stop offset="100%" stop-color="#09090b"/>
                </linearGradient>
              </defs>
              <circle cx="192" cy="108" r="78" stroke="url(#promoTitaniumRing)" stroke-width="1.2" stroke-opacity="0.45"/>
              <circle cx="192" cy="108" r="56" stroke="#38bdf8" stroke-width="0.9" stroke-opacity="0.28" stroke-dasharray="4 6"/>
              <rect x="132" y="54" width="120" height="108" rx="18" fill="url(#promoMonolith)" stroke="url(#promoTitaniumRing)" stroke-width="1.5"/>
              <rect x="142" y="64" width="100" height="88" rx="12" fill="#09090d" stroke="rgba(255,255,255,0.08)"/>
              <circle cx="192" cy="108" r="22" fill="rgba(245,158,11,0.12)" stroke="#fbbf24" stroke-width="1.3"/>
              <circle cx="192" cy="108" r="15" fill="#0b101d" stroke="url(#promoTitaniumRing)"/>
              <circle cx="192" cy="108" r="9" fill="#152133" stroke="#486887"/>
              <circle cx="188" cy="104" r="3" fill="#e0f2fe" fill-opacity=".8"/>
            </svg>
            <div class="promo-scene-caption">
              <span class="promo-scene-kicker">TECH HARDWARE · KEYNOTE</span>
              <strong class="promo-scene-title">Obsidian Titanium</strong>
            </div>
          </div>

          <div class="promo-scene promo-scene--duolingo" aria-hidden="true">
            <div class="promo-duo-glow"></div>
            <svg class="promo-scene-svg" viewBox="0 0 384 216" fill="none">
              <circle cx="88" cy="64" r="18" fill="rgba(255,255,255,0.14)"/>
              <circle cx="304" cy="56" r="10" fill="#fde047" fill-opacity="0.9"/>
              <path d="M294 148l6-12 6 12 12 6-12 6-6 12-6-12-12-6 12-6Z" fill="#fde047"/>
              <path d="M52 104l4-8 4 8 8 4-8 4-4 8-4-8-8-4 8-4Z" fill="#a7f3d0"/>
              <rect x="108" y="68" width="168" height="74" rx="22" fill="#15803d"/>
              <rect x="108" y="61" width="168" height="74" rx="22" fill="#58cc02" stroke="#bbf7d0" stroke-width="2"/>
              <circle cx="144" cy="98" r="15" fill="#ffffff" fill-opacity="0.22"/>
              <path d="M140 90.5 153 98l-13 7.5v-15Z" fill="#ffffff"/>
              <rect x="172" y="84" width="76" height="10" rx="5" fill="#ffffff"/>
              <rect x="172" y="102" width="52" height="8" rx="4" fill="#dcfce7" fill-opacity="0.85"/>
            </svg>
            <div class="promo-scene-caption promo-scene-caption--duo">
              <span class="promo-scene-kicker">CONSUMER · 3D TACTILE</span>
              <strong class="promo-scene-title">Duo Bounce</strong>
            </div>
          </div>

          <div class="promo-scene promo-scene--ghibli" aria-hidden="true">
            <svg class="promo-scene-svg" viewBox="0 0 384 216" fill="none" preserveAspectRatio="xMidYMid slice">
              <defs>
                <linearGradient id="ghibliSky" x1="192" y1="0" x2="192" y2="216" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#0284c7"/>
                  <stop offset="52%" stop-color="#7dd3fc"/>
                  <stop offset="88%" stop-color="#fef3c7"/>
                </linearGradient>
                <linearGradient id="ghibliHillBack" x1="192" y1="118" x2="192" y2="216" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#34d399"/>
                  <stop offset="100%" stop-color="#059669"/>
                </linearGradient>
                <linearGradient id="ghibliHillFront" x1="192" y1="142" x2="192" y2="216" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#4ade80"/>
                  <stop offset="100%" stop-color="#15803d"/>
                </linearGradient>
              </defs>
              <rect width="384" height="216" fill="url(#ghibliSky)"/>
              <circle cx="304" cy="54" r="24" fill="#fef08a" fill-opacity="0.92"/>
              <circle cx="304" cy="54" r="40" fill="#fef08a" fill-opacity="0.22"/>
              <path d="M46 82c0-11 9-20 20-20 3 0 6 .7 9 2 4-10 14-17 26-17 15 0 28 12 28 27 8 2 14 9 14 17H36c0-5 4-9 10-9Z" fill="#ffffff" fill-opacity="0.88"/>
              <path d="M222 96c0-7 6-13 13-13 2 0 4 .5 6 1.5 3-7 10-11.5 18-11.5 10 0 18 8 18 18 5 1 9 5.5 9 11h-64v-6Z" fill="#ffffff" fill-opacity="0.72"/>
              <path d="M0 154c74-30 144-24 222-6 64 15 112 8 162-12v80H0v-62Z" fill="url(#ghibliHillBack)"/>
              <path d="M0 174c90-22 184 6 272-10 46-8 82-4 112 10v42H0v-42Z" fill="url(#ghibliHillFront)"/>
              <circle cx="136" cy="112" r="2.2" fill="#fef9c3"/>
              <circle cx="238" cy="128" r="1.8" fill="#fef9c3"/>
              <circle cx="176" cy="136" r="2.5" fill="#ffffff" fill-opacity="0.85"/>
            </svg>
            <div class="promo-scene-caption promo-scene-caption--ghibli">
              <span class="promo-scene-kicker">CINEMA · FOUR-LAYER MIX</span>
              <strong class="promo-scene-title">Pastoral × Keynote</strong>
            </div>
          </div>

          <div class="promo-reticle" aria-hidden="true">
            <i></i><i></i><i></i><i></i>
          </div>

          <div class="promo-hud-top">
            <span class="promo-hud-live"><i aria-hidden="true"></i><span class="promo-hud-mode-label" data-promo-hud-mode>APPLE KEYNOTE</span></span>
            <span class="promo-hud-meta tnum">${esc(c.hudBadge)}</span>
          </div>

          <div class="promo-hud-bottom">
            <span class="promo-hud-spec tnum">16:9 · 60 FPS</span>
            <button type="button" class="promo-play" data-promo-play aria-label="${esc(c.playback)}" aria-pressed="true">
              <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
                <path class="promo-pause-icon" d="M4 3h3v10H4zM9 3h3v10H9z"/>
                <path class="promo-play-icon" d="M4 2.5 13 8l-9 5.5z"/>
              </svg>
            </button>
            <span class="promo-hud-tc tnum" data-promo-timecode>00:08:14:24</span>
          </div>
        </div>
      </div>

      <div class="promo-timeline-dock" aria-hidden="true">
        <div class="promo-timeline-head">
          <span class="promo-timeline-label">5-ACT TIMELINE · BEAT MARKERS</span>
          <span class="promo-bpm-pill tnum" data-promo-bpm>116 BPM · BEAT-LOCK</span>
        </div>

        <div class="promo-timeline-lanes">
          <div class="promo-playhead">
            <span class="promo-playhead-cap"></span>
            <span class="promo-playhead-line"></span>
          </div>

          <div class="promo-acts-track">
            <span class="promo-act-clip promo-act-clip--1"><em>${esc(c.acts[0])}</em></span>
            <span class="promo-act-clip promo-act-clip--2"><em>${esc(c.acts[1])}</em></span>
            <span class="promo-act-clip promo-act-clip--3"><em>${esc(c.acts[2])}</em></span>
            <span class="promo-act-clip promo-act-clip--4"><em>${esc(c.acts[3])}</em></span>
            <span class="promo-act-clip promo-act-clip--5"><em>${esc(c.acts[4])}</em></span>
          </div>

          <div class="promo-beat-track">
            <span class="promo-beat-bar" style="--bh:42%;--bd:0s"></span>
            <span class="promo-beat-bar is-accent" style="--bh:88%;--bd:0.1s"></span>
            <span class="promo-beat-bar" style="--bh:54%;--bd:0.2s"></span>
            <span class="promo-beat-bar" style="--bh:70%;--bd:0.3s"></span>
            <span class="promo-beat-bar is-accent" style="--bh:96%;--bd:0.4s"></span>
            <span class="promo-beat-bar" style="--bh:48%;--bd:0.5s"></span>
            <span class="promo-beat-bar" style="--bh:78%;--bd:0.6s"></span>
            <span class="promo-beat-bar is-accent" style="--bh:92%;--bd:0.7s"></span>
            <span class="promo-beat-bar" style="--bh:58%;--bd:0.8s"></span>
            <span class="promo-beat-bar" style="--bh:66%;--bd:0.9s"></span>
            <span class="promo-beat-bar is-accent" style="--bh:94%;--bd:1.0s"></span>
            <span class="promo-beat-bar" style="--bh:50%;--bd:1.1s"></span>
            <span class="promo-beat-bar" style="--bh:74%;--bd:1.2s"></span>
            <span class="promo-beat-bar is-accent" style="--bh:86%;--bd:1.3s"></span>
            <span class="promo-beat-bar" style="--bh:44%;--bd:1.4s"></span>
            <span class="promo-beat-bar" style="--bh:62%;--bd:1.5s"></span>
            <span class="promo-beat-bar is-accent" style="--bh:90%;--bd:1.6s"></span>
            <span class="promo-beat-bar" style="--bh:52%;--bd:1.7s"></span>
          </div>
        </div>
      </div>
    </div>

    <div class="promo-skill-dock">
      <button class="promo-skill-pill" type="button" data-promo-copy data-copy-text="${promoStyleInstallCmd}">
        <span class="promo-skill-pulse" aria-hidden="true"></span>
        <code class="promo-skill-cmd">${promoStyleInstallCmd}</code>
        <span class="promo-skill-state" data-state="idle">
          <span class="promo-skill-idle">
            <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.6"/><path d="M3.5 10.5h-1a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v1"/></svg>
            <span>${esc(c.copyLabel)}</span>
          </span>
          <span class="promo-skill-ready">
            <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 8.4 6.4 11.6 12.8 4.8"/></svg>
            <span>${esc(c.readyLabel)}</span>
          </span>
        </span>
      </button>
    </div>
  </div>
</article>`;
}
