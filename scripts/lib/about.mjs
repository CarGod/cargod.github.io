import { SITE_URL, PERSON_LD, personRef, layqUrl, layqSkillRepo, GPTPMT_URL, FANFAN_STORE_URL } from './entity.mjs';
import { iconArrowRight, iconArrowUpRight, iconArrowLeft } from './icons.mjs';
import { layqPath } from './layq.mjs';
import { videoPath } from './video.mjs';
import { councilPath } from './council-i18n.mjs';
import { promoStylePath } from './promo-style.mjs';

const prefix = (locale) => (locale === 'zh-CN' ? '' : `/${locale.toLowerCase()}`);
export const aboutPath = (locale) => `${prefix(locale)}/about/`;
export const aboutAlternates = () =>
  Object.fromEntries(Object.keys(aboutCopy).map((locale) => [locale, SITE_URL + aboutPath(locale)]));

const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

export const aboutCopy = {
  'zh-CN': {
    label: '关于',
    title: '关于 Luffy Liu（刘路飞）｜独立产品构建者',
    description: '了解 Luffy Liu（刘路飞）：独立产品构建者，专注 AI Agent、Vibe Coding、提示工程与实用工作流，以及开源项目与写作。',
    role: '独立产品构建者 · 开源作者',
    intro: '长期记录并构建与 AI Agent、Vibe Coding、提示工程及日常工作流相关的产品、开源工具与实践文章。',
    worksTitle: '公开作品与开源项目',
    writingTitle: '写作与教程',
    contactTitle: '联系方式',
    home: '首页',
    allWorks: '全部作品',
    blog: '博客',
    tutorials: '教程',
    contactEmailLabel: '邮箱',
    sendEmail: '发送邮件给 Luffy Liu',
    followX: '在 X 上关注 @luffyliux',
    githubLabel: '查看 GitHub 主页',
    worksNote: '所有产品源码、扩展与技能均在 GitHub 公开维护。'
  },
  'zh-TW': {
    label: '關於',
    title: '關於 Luffy Liu（劉路飛）｜獨立產品構建者',
    description: '認識 Luffy Liu（劉路飛）：獨立產品構建者，專注 AI Agent、Vibe Coding、提示工程與實用工作流程，以及開源專案與寫作。',
    role: '獨立產品構建者 · 開源作者',
    intro: '長期記錄並構建與 AI Agent、Vibe Coding、提示工程及日常工作流程相關的產品、開源工具與實踐文章。',
    worksTitle: '公開作品與開源專案',
    writingTitle: '寫作與教學',
    contactTitle: '聯絡方式',
    home: '首頁',
    allWorks: '全部作品',
    blog: '網誌',
    tutorials: '教學',
    contactEmailLabel: '信箱',
    sendEmail: '寫信給 Luffy Liu',
    followX: '在 X 上追蹤 @luffyliux',
    githubLabel: '查看 GitHub 主頁',
    worksNote: '所有產品原始碼、擴充功能與技能皆於 GitHub 公開維護。'
  },
  en: {
    label: 'About',
    title: 'About Luffy Liu | Independent Product Builder',
    description: 'About Luffy Liu: independent product builder working on AI agents, Vibe Coding, prompt engineering, open-source tools, and practical workflows.',
    role: 'Independent Product Builder · Open-Source Author',
    intro: 'Building and writing about AI agents, Vibe Coding, prompt engineering, and practical workflows that fit into everyday work.',
    worksTitle: 'Public Works & Open Source',
    writingTitle: 'Writing & Tutorials',
    contactTitle: 'Contact',
    home: 'Home',
    allWorks: 'All works',
    blog: 'Blog',
    tutorials: 'Tutorials',
    contactEmailLabel: 'Email',
    sendEmail: 'Email Luffy Liu',
    followX: 'Follow @luffyliux on X',
    githubLabel: 'View GitHub profile',
    worksNote: 'All open-source extensions, Agent Skills, and guides are maintained publicly on GitHub.'
  },
  ja: {
    label: 'プロフィール',
    title: 'Luffy Liu について | インディープロダクトビルダー',
    description: 'Luffy Liu のプロフィール。AI Agent、Vibe Coding、プロンプトエンジニアリング、オープンソースツール、実践ワークフローに取り組んでいます。',
    role: 'インディープロダクトビルダー · オープンソース作者',
    intro: 'AI Agent、Vibe Coding、プロンプトエンジニアリング、日常で使えるワークフローに関する製品やオープンソースツールを開発・執筆しています。',
    worksTitle: '公開作品・オープンソース',
    writingTitle: '記事とチュートリアル',
    contactTitle: '連絡先',
    home: 'ホーム',
    allWorks: 'すべての作品',
    blog: 'ブログ',
    tutorials: 'チュートリアル',
    contactEmailLabel: 'メール',
    sendEmail: 'Luffy Liu にメールを送る',
    followX: 'X で @luffyliux をフォロー',
    githubLabel: 'GitHub プロフィールを見る',
    worksNote: '公開プロジェクトのソースコード、拡張機能、Skill は GitHub で管理しています。'
  },
  ko: {
    label: '소개',
    title: 'Luffy Liu 소개 | 독립 제품 빌더',
    description: 'Luffy Liu 소개: AI 에이전트, Vibe Coding, 프롬프트 엔지니어링, 오픈 소스 도구와 실용적인 워크플로를 만들고 기록합니다.',
    role: '독립 제품 빌더 · 오픈 소스 저자',
    intro: 'AI 에이전트, Vibe Coding, 프롬프트 엔지니어링과 일상 업무에 맞는 실용적인 워크플로를 위한 제품과 오픈 소스 도구를 만들고 기록합니다.',
    worksTitle: '공개 작품 및 오픈 소스',
    writingTitle: '글과 튜토리얼',
    contactTitle: '연락처',
    home: '홈',
    allWorks: '전체 작품',
    blog: '블로그',
    tutorials: '튜토리얼',
    contactEmailLabel: '이메일',
    sendEmail: 'Luffy Liu에게 이메일 보내기',
    followX: 'X에서 @luffyliux 팔로우',
    githubLabel: 'GitHub 프로필 보기',
    worksNote: '모든 오픈 소스 확장 프로그램, Agent Skill 및 가이드는 GitHub에서 공개 관리됩니다.'
  },
  es: {
    label: 'Acerca de',
    title: 'Acerca de Luffy Liu | Creador independiente de productos',
    description: 'Acerca de Luffy Liu: creador independiente enfocado en agentes de IA, Vibe Coding, ingeniería de prompts, herramientas open source y flujos reales.',
    role: 'Creador independiente de productos · Autor open source',
    intro: 'Creo productos, herramientas de código abierto y artículos prácticos sobre agentes de IA, Vibe Coding e ingeniería de prompts.',
    worksTitle: 'Proyectos y código abierto',
    writingTitle: 'Artículos y tutoriales',
    contactTitle: 'Contacto',
    home: 'Inicio',
    allWorks: 'Todos los proyectos',
    blog: 'Blog',
    tutorials: 'Tutoriales',
    contactEmailLabel: 'Correo',
    sendEmail: 'Enviar correo a Luffy Liu',
    followX: 'Seguir a @luffyliux en X',
    githubLabel: 'Ver perfil en GitHub',
    worksNote: 'El código fuente de extensiones, Agent Skills y guías se mantiene públicamente en GitHub.'
  }
};

function workItems(locale) {
  const p = prefix(locale);
  const fanfanBase = locale === 'zh-CN' || locale === 'zh-TW' ? '/fanfan-cards/' : '/en/fanfan-cards/';
  const videoLocale = locale === 'zh-CN' || locale === 'zh-TW' ? 'zh-CN' : 'en';
  const promoLocale = locale === 'zh-CN' || locale === 'zh-TW' ? 'zh-CN' : 'en';
  const isZh = locale === 'zh-CN' || locale === 'zh-TW';
  return [
    {
      name: 'LayQ',
      url: layqPath(locale),
      external: layqUrl,
      note: isZh
        ? '面向编程 Agent 的设计系统（230 组件 / 58 区块 / 10 模板），网页端与 MCP 均免费。'
        : 'Design system for coding agents (230 components, 58 blocks, 10 templates); free on web and via MCP.'
    },
    {
      name: isZh ? '翻翻词卡（FanFan Cards）' : 'FanFan Cards',
      url: fanfanBase,
      external: FANFAN_STORE_URL,
      note: isZh
        ? '开源、本地优先的 Chrome 英语阅读扩展。'
        : 'Open-source, local-first Chrome extension for reading English.'
    },
    {
      name: isZh ? '宣传片风格灵感库（Promo Style Library）' : 'Promo Style Library',
      url: promoStylePath(promoLocale),
      external: 'https://github.com/CarGod/promo-style-library',
      note: isZh
        ? '8 大类 26 套风格配方与 HyperFrames 60fps Agent Skill。'
        : '26 style recipes across 8 categories with a HyperFrames 60fps Agent Skill.'
    },
    {
      name: isZh ? '产品顾问团（Product Advisory Council）' : 'Product Advisory Council',
      url: councilPath(locale),
      external: 'https://github.com/CarGod/product-advisory-council',
      note: isZh
        ? '18 个产品与 AI 分析视角、255 张方法卡的开源 AI Skill。'
        : 'Open-source AI Skill with 18 product perspectives and 255 method cards.'
    },
    {
      name: isZh ? 'Luffy 视频下载' : 'Luffy Video Downloader',
      url: videoPath(videoLocale),
      external: 'https://github.com/CarGod/luffy-video-download-helper',
      note: isZh
        ? '开源 Chrome / Edge 插件，支持发现、预览和下载音视频与字幕，可经 MCP 调用。'
        : 'Open-source Chrome/Edge extension for discovering and downloading media and subtitles via MCP.'
    },
    {
      name: 'GPTPMT',
      url: `${p}/tutorials/prompt-engineering/`,
      external: GPTPMT_URL,
      note: isZh
        ? '从零到实战的 9 章提示工程开源指南。'
        : 'Nine-chapter open-source guide to prompt engineering.'
    }
  ];
}

function aboutGraph(locale, c, url) {
  const crumbId = `${url}#breadcrumb`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${url}#page`,
        url,
        name: c.title,
        description: c.description,
        inLanguage: locale,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: personRef,
        about: personRef,
        author: personRef,
        publisher: personRef,
        breadcrumb: { '@id': crumbId }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': crumbId,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: c.home, item: `${SITE_URL}${prefix(locale)}/` },
          { '@type': 'ListItem', position: 2, name: c.label, item: url }
        ]
      },
      PERSON_LD
    ]
  };
}

export function renderAbout({ locale, homeContent, head, header, footer }) {
  const c = aboutCopy[locale];
  const p = prefix(locale);
  const url = SITE_URL + aboutPath(locale);
  const mailSvg = `<svg class="ui-icon brand-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4.5 7 7.5 5.5L19.5 7"/></svg>`;
  const items = workItems(locale);
  return `<!doctype html>
<html lang="${locale}" data-theme="light">
<head>
  ${head}
  <link rel="stylesheet" href="/assets/css/homepage.css">
  <link rel="stylesheet" href="/assets/css/about.css">
  <script type="application/ld+json">${JSON.stringify(aboutGraph(locale, c, url))}</script>
</head>
<body class="about-body">
  ${header}
  <main id="main" class="shell about-page" data-pagefind-body>
    <nav class="about-crumb" aria-label="Breadcrumb"><a href="${p}/">${iconArrowLeft()}<span>${esc(c.home)}</span></a><span aria-hidden="true">/</span><span>${esc(c.label)}</span></nav>

    <section class="about-hero">
      <div class="about-identity">
        <img class="about-avatar" src="/assets/luffy-avatar.png" width="88" height="88" alt="Luffy Liu">
        <div>
          <p class="section-kicker">${esc(c.role)}</p>
          <h1>Luffy Liu</h1>
          <p class="about-intro">${esc(c.intro)}</p>
        </div>
      </div>
    </section>

    <section class="section about">
      <div class="about-index">/ ${esc(homeContent.about.label).toUpperCase()}</div>
      <div class="about-copy">
        <h2>${esc(homeContent.about.headline)}</h2>
        <div class="practice-lines">${homeContent.about.items
          .map((item, index) => `<div><span class="tnum">${String(index + 1).padStart(2, '0')}</span><strong>${esc(item.title)}</strong><p>${esc(item.description)}</p></div>`)
          .join('')}</div>
      </div>
    </section>

    <section class="section about-section" id="works">
      <div class="about-section-head">
        <h2>${esc(c.worksTitle)}</h2>
        <a class="section-head-link inline-icon-link" href="${p}/works/"><span>${esc(c.allWorks)}</span>${iconArrowRight()}</a>
      </div>
      <p class="about-section-note">${esc(c.worksNote)}</p>
      <ul class="about-works-list" role="list">
        ${items
          .map(
            (item) => `<li>
          <a class="about-work-primary" href="${item.url}"><strong>${esc(item.name)}</strong>${iconArrowRight()}</a>
          <p>${esc(item.note)}</p>
          <a class="about-work-ext" href="${item.external}" target="_blank" rel="noreferrer"><span>${esc(new URL(item.external).hostname)}</span>${iconArrowUpRight()}</a>
        </li>`
          )
          .join('\n')}
      </ul>
      <div class="about-writing-links">
        <span>${esc(c.writingTitle)}</span>
        <a class="inline-icon-link" href="${p}/blog/"><span>${esc(c.blog)}</span>${iconArrowRight()}</a>
        <a class="inline-icon-link" href="${p}/tutorials/"><span>${esc(c.tutorials)}</span>${iconArrowRight()}</a>
        <a class="inline-icon-link" href="${layqSkillRepo}" target="_blank" rel="noreferrer"><span>layq-skill</span>${iconArrowUpRight()}</a>
      </div>
    </section>

    <section class="contact" id="contact">
      <div class="contact-copy">
        <p class="section-kicker">${esc(homeContent.contact.eyebrow)}</p>
        <h2>${esc(homeContent.contact.headline)}</h2>
      </div>
      <div class="contact-row">
        <a class="contact-link" href="mailto:luffyliux@gmail.com" aria-label="${esc(c.sendEmail)}">
          ${mailSvg}
          <span><small>${esc(c.contactEmailLabel)}</small>luffyliux@gmail.com</span>
          ${iconArrowUpRight('ui-icon contact-arrow')}
        </a>
        <a class="contact-link" href="https://x.com/luffyliux" target="_blank" rel="noreferrer" aria-label="${esc(c.followX)}">
          <img class="brand-icon" src="/assets/icons/x-mark.svg" width="18" height="18" alt="">
          <span><small>X</small>@luffyliux</span>
          ${iconArrowUpRight('ui-icon contact-arrow')}
        </a>
        <a class="contact-link" href="https://github.com/CarGod" target="_blank" rel="noreferrer" aria-label="${esc(c.githubLabel)}">
          <img class="brand-icon" src="/assets/icons/github-mark.svg" width="18" height="18" alt="">
          <span><small>GitHub</small>CarGod</span>
          ${iconArrowUpRight('ui-icon contact-arrow')}
        </a>
      </div>
    </section>
  </main>
  ${footer}
</body>
</html>
`;
}
