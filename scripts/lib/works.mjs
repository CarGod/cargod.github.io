import { iconArrowRight, iconArrowUpRight } from './icons.mjs';

const copy = {
  'zh-CN': {
    title: '作品集｜AI Skill、浏览器扩展与开源指南 | 刘路飞',
    description: '刘路飞的六款公开作品，涵盖 LayQ 交互动效、宣传片风格灵感库、翻翻词卡、Luffy 视频下载、产品顾问团和 GPTPMT 提示工程指南。',
    heading: '把想法做成作品，让工具进入日常。',
    intro: '这里收录了我为界面设计、视频创作、英语阅读和产品决策做的工具与指南。',
    stats: ['公开作品', 'Agent Skills', '浏览器扩展'],
    filter: '按作品类型筛选',
    categories: ['全部', 'AI Skill 与设计系统', '浏览器扩展', '开源指南'],
    compact: ['全部', 'AI Skill', '扩展', '指南'],
    names: ['LayQ', '宣传片风格灵感库', '翻翻词卡', 'Luffy 视频下载', '产品顾问团', 'GPTPMT 提示工程指南'],
    summary: '同一个问题，换一种问法会怎样？跟着示例逐步补齐角色、上下文和输出格式，练习让模型给出可检验的答案。',
    chapters: '9 章', read: '阅读指南', source: '查看源码'
  },
  'zh-TW': {
    title: '作品集｜AI Skill、瀏覽器擴充功能與開源指南 | 劉路飛',
    description: '劉路飛的六款公開作品，涵蓋 LayQ 互動效果、宣傳片風格靈感庫、翻翻詞卡、Luffy 影片下載、產品顧問團和 GPTPMT 提示工程指南。',
    heading: '把想法做成作品，讓工具走進日常。',
    intro: '這裡收錄了我為介面設計、影片創作、英文閱讀和產品決策製作的工具與指南。',
    stats: ['公開作品', 'Agent Skills', '瀏覽器擴充功能'],
    filter: '依作品類型篩選',
    categories: ['全部', 'AI Skill 與設計系統', '瀏覽器擴充功能', '開源指南'],
    compact: ['全部', 'AI Skill', '擴充功能', '指南'],
    names: ['LayQ', '宣傳片風格靈感庫', '翻翻詞卡', 'Luffy 影片下載', '產品顧問團', 'GPTPMT 提示工程指南'],
    summary: '同一個問題，換種問法會怎樣？跟著範例逐步補上角色、情境與輸出格式，練習讓模型給出可驗證的答案。',
    chapters: '9 章', read: '閱讀指南', source: '查看原始碼'
  },
  en: {
    title: 'Works | Agent Skills, Extensions and Guides | Luffy Liu',
    description: 'See Luffy Liu’s projects, from LayQ and Promo Style Library to browser extensions, Product Advisory Council and the GPTPMT prompt engineering guide.',
    heading: 'Products, Agent Skills & Open-Source Tools.',
    intro: 'Tools I built for designing interfaces, making videos, reading in English and weighing product decisions.',
    stats: ['Public works', 'Agent Skills', 'Browser extensions'],
    filter: 'Filter works by category',
    categories: ['All', 'AI Skills & design systems', 'Browser extensions', 'Open-source guides'],
    compact: ['All', 'AI Skills', 'Extensions', 'Guides'],
    names: ['LayQ', 'Promo Style Library', 'FanFan Cards', 'Luffy Video Downloader', 'Product Advisory Council', 'GPTPMT Prompt Engineering Guide'],
    summary: 'What changes when you rephrase a prompt? Work through examples that add a role, context and an output format, then check the results.',
    chapters: '9 chapters', read: 'Read the guide', source: 'Source code'
  },
  ja: {
    title: '作品集 | AI スキル、ブラウザー拡張機能と公開ガイド | Luffy Liu',
    description: 'Luffy Liu が公開する 6 つの作品。LayQ や映像制作のスタイル集、ブラウザー拡張機能、プロダクト顧問団、GPTPMT のプロンプトエンジニアリングガイドを紹介します。',
    heading: 'アイデアを、日々使える道具に。',
    intro: '画面設計、映像制作、英語の読解、プロダクトの意思決定に役立つツールとガイドをまとめました。',
    stats: ['公開作品', 'Agent Skills', 'ブラウザー拡張'],
    filter: '作品の種類で絞り込む',
    categories: ['すべて', 'AI スキルとデザインシステム', 'ブラウザー拡張機能', 'オープンソースガイド'],
    compact: ['すべて', 'AI スキル', '拡張機能', 'ガイド'],
    names: ['LayQ', 'プロモ映像スタイルライブラリ', 'FanFan Cards', 'Luffy 動画ダウンローダー', 'プロダクト顧問団', 'GPTPMT プロンプトエンジニアリングガイド'],
    summary: '質問の仕方で答えはどう変わるのか。役割、背景情報、出力形式を一つずつ指定し、実例で回答の違いを確かめます。',
    chapters: '全 9 章', read: 'ガイドを読む', source: 'ソースコード'
  },
  ko: {
    title: '작품 | AI 스킬, 브라우저 확장 프로그램과 오픈 소스 가이드 | Luffy Liu',
    description: 'LayQ, 프로모 영상 스타일 라이브러리, 브라우저 확장 프로그램, 제품 자문단, GPTPMT 프롬프트 엔지니어링 가이드 등 Luffy Liu의 공개 작품 6개를 소개합니다.',
    heading: '아이디어를 매일 쓰는 도구로.',
    intro: '화면 설계, 영상 제작, 영어 읽기와 제품 관련 의사 결정을 위해 만든 도구와 가이드를 모았습니다.',
    stats: ['공개 작품', 'Agent Skills', '브라우저 확장'],
    filter: '작품 유형별 필터',
    categories: ['전체', 'AI 스킬과 디자인 시스템', '브라우저 확장 프로그램', '오픈 소스 가이드'],
    compact: ['전체', 'AI 스킬', '확장', '가이드'],
    names: ['LayQ', '프로모 영상 스타일 라이브러리', 'FanFan Cards', 'Luffy 동영상 다운로더', '제품 자문단', 'GPTPMT 프롬프트 엔지니어링 가이드'],
    summary: '질문을 바꾸면 답변이 어떻게 달라질까요? 예제에 역할과 배경 정보, 출력 형식을 하나씩 추가하며 결과를 확인해 보세요.',
    chapters: '총 9장', read: '가이드 읽기', source: '소스 코드'
  },
  es: {
    title: 'Proyectos | Agentes de IA, extensiones y guías | Luffy Liu',
    description: 'Explora los seis proyectos de Luffy Liu, desde LayQ y Promo Style Library hasta las extensiones de navegador y la guía de prompts de GPTPMT.',
    heading: 'De las ideas a las herramientas de uso diario.',
    intro: 'Creé estos recursos para diseñar interfaces, producir vídeos, leer en inglés y tomar decisiones de producto.',
    stats: ['Proyectos públicos', 'Agent Skills', 'Extensiones'],
    filter: 'Filtrar proyectos por categoría',
    categories: ['Todos', 'Skills de IA y sistemas de diseño', 'Extensiones de navegador', 'Guías de código abierto'],
    compact: ['Todos', 'IA', 'Extensiones', 'Guías'],
    names: ['LayQ', 'Promo Style Library', 'FanFan Cards', 'Luffy Video Downloader', 'Consejo de producto', 'GPTPMT · Guía de ingeniería de prompts'],
    summary: '¿Qué cambia si reformulas una pregunta? Sigue los ejemplos, añade un rol, contexto y un formato de salida y comprueba las respuestas.',
    chapters: '9 capítulos', read: 'Leer la guía', source: 'Código fuente'
  }
};

const categories = ['ai', 'ai', 'extension', 'extension', 'ai', 'guide'];
const filters = ['all', 'ai', 'extension', 'guide'];
const counts = filters.map(key => categories.filter(item => key === 'all' || item === key).length);
const html = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

export function worksMeta(locale) {
  const { title, description, names } = copy[locale];
  return { title, description, names };
}

// Three inputs merge into a structured response. All artwork is inline and decorative.
const diagram = `<svg viewBox="0 0 460 222" fill="none" aria-hidden="true" focusable="false">
  <g stroke="#5eead4" stroke-width="1.5">
    <path d="M161 47H190C224 47 198 111 232 111H283M161 111H283M161 175H190C224 175 198 111 232 111" opacity=".68"/>
    <path d="m275 104 7 7-7 7" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  ${['role', 'context', 'thinking'].map((key, i) => `<g transform="translate(12 ${25 + i * 64})">
    <rect width="149" height="44" rx="10" fill="#122b3b" stroke="#325063"/>
    <text x="74.5" y="28" fill="#c1f7ee" text-anchor="middle" font-size="17">&lt;${key}&gt;</text>
    <circle cx="149" cy="22" r="3.5" fill="#5eead4"/>
  </g>`).join('')}
  <rect x="298" y="20" width="150" height="182" rx="15" fill="#0b1928" stroke="#365569"/>
  <text x="318" y="51" font-size="17" fill="#5eead4">JSON</text>
  <path d="M298 67H448" stroke="#284157"/>
  <g stroke-linecap="round" stroke-width="5">
    <path d="M322 88h9m-9 88h9m10-66h20m-20 22h32m-32 22h15" stroke="#91b1cd"/>
    <path d="M375 110h42m-30 22h17m-35 22h55" stroke="#5eead4"/>
  </g>
</svg>`;

function guideCard(c, path) {
  return `<article class="work-bento-card work-bento-half guide-home">
    <div class="work-bento-stage guide-stage" aria-hidden="true">${diagram}</div>
    <div class="work-bento-body">
      <div class="work-bento-head">
        <svg class="work-bento-icon" viewBox="0 0 44 44" aria-hidden="true">
          <rect width="44" height="44" rx="11" fill="#0f2c3a"/>
          <path d="M14 15l-7 7 7 7m16-14 7 7-7 7M25 11l-6 22" fill="none" stroke="#5eead4" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
        </svg>
        <div class="work-bento-title-wrap">
          <span class="work-bento-type"><span class="tnum">06</span> · ${c.categories[3]}</span>
          <h3><a class="work-card-primary-hit" href="${path}">${c.names[5]}</a></h3>
        </div>
      </div>
      <p class="work-bento-summary">${c.summary}</p>
      <div class="work-meta"><span>${c.chapters}</span><span>XML</span><span>JSON</span></div>
      <div class="work-bento-links">
        <a class="work-link-primary" href="${path}"><span>${c.read}</span>${iconArrowRight()}</a>
        <a class="work-link-secondary" href="https://gptpmt.com/" target="_blank" rel="noreferrer"><span>gptpmt.com</span>${iconArrowUpRight()}</a>
        <a class="work-link-secondary" href="https://github.com/CarGod/gptpmt" target="_blank" rel="noreferrer"><span>${c.source}</span>${iconArrowUpRight()}</a>
      </div>
    </div>
  </article>`;
}

export function worksPage(locale, cards, guidePath) {
  const c = copy[locale];
  const entries = [...cards, guideCard(c, guidePath)];
  return `<main id="main" class="shell works-shell">
    <header class="works-intro">
      <div>
        <p class="section-kicker" lang="en">SELECTED WORKS</p>
        <h1>${html(c.heading)}</h1>
        <p class="works-lede">${c.intro}</p>
      </div>
      <dl class="works-stats tnum">${c.stats.map((label, i) =>
        `<div><dt>${label}</dt><dd>${String(counts[i]).padStart(2, '0')}</dd></div>`).join('')}
      </dl>
    </header>
    <section aria-labelledby="works-title">
      <h2 id="works-title" class="works-sr">${c.stats[0]}</h2>
      <div class="works-filters" role="group" aria-label="${c.filter}">
        ${filters.map((key, i) => `<button type="button" data-work-filter="${key}" aria-pressed="${i === 0}" aria-controls="works-grid" aria-label="${html(c.categories[i])} ${counts[i]}">
          <span class="works-label">${html(c.categories[i])}</span><span class="works-compact">${c.compact[i]}</span><span class="tnum">${counts[i]}</span>
        </button>`).join('')}
      </div>
      <ul id="works-grid" class="works-grid" data-filter="all" role="list">
        ${entries.map((card, i) => `<li data-work-category="${categories[i]}">${card}</li>`).join('\n')}
      </ul>
    </section>
  </main>`;
}
