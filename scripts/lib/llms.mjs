// Generates /llms.txt (English), /llms-zh.txt (简体中文), and /llms-full.txt following https://llmstxt.org/
const SITE = 'https://luffyliu.com';
const COPY = {
  en: {
    title: 'Luffy Liu',
    summary: 'Personal site of Luffy Liu, an independent product builder. Independent products, developer tools, and hands-on notes on AI agents, Vibe Coding, prompt engineering and AI workflows. Available in Simplified Chinese (default), Traditional Chinese, English, Japanese, Korean and Spanish.',
    note: 'A Simplified Chinese version of this file is at https://luffyliu.com/llms-zh.txt. The full-text digest is at https://luffyliu.com/llms-full.txt. Product source code is on GitHub: https://github.com/CarGod.',
    products: 'Products',
    items: [
      ['About Luffy Liu', '/en/about/', 'Author profile, focus areas, public works and contact information.'],
      ['Works', '/en/works/', 'All six public projects, including Agent Skills, browser extensions and the GPTPMT prompt engineering guide.'],
      ['FanFan Cards', '/en/fanfan-cards/', 'Open-source, local-first Chrome extension for reading English: saved-word highlighting, AI explanations in context, page translation, bilingual YouTube subtitles and spaced review. Chrome Web Store: https://chromewebstore.google.com/detail/ejhmidlnfffkpolnaiflfaojgfbngjba · Source: https://github.com/CarGod/fanfan-cards'],
      ['FanFan Cards privacy policy', '/en/fanfan-cards/privacy/', 'What data FanFan Cards stores locally and what is sent to your chosen AI provider.'],
      ['Product Advisory Council', '/en/product-advisory-council/', 'Open-source AI Skill with 18 product and AI analysis perspectives and 255 method cards for product decisions. Source: https://github.com/CarGod/product-advisory-council'],
      ['LayQ', '/en/layq/', 'A design system for coding agents with design tokens, spec files, 230 React UI components, 58 blocks and 10 Next.js templates. Free: everything on the website is free without an account, and MCP agent installs are free after signing in once. Product: https://layq.dev/en/ · Skill: https://github.com/CarGod/layq-skill'],
      ['Promo Style Library', '/promo-style-library/en/', '26 style recipes across 8 categories and a HyperFrames 60fps Agent Skill. The v2.1.0 director’s blueprint guides a four-layer workflow combining live footage, AI cutouts, web animation and audio. Source: https://github.com/CarGod/promo-style-library'],
      ['Luffy Video Downloader', '/en/luffy-video-download-helper/', 'Open-source Chrome / Edge extension (v0.5.1) to discover, preview and download videos, M4A audio and SRT/VTT subtitles (MP4, HLS, Bilibili DASH, YouTube, X), usable by local Agents via MCP; manual ZIP install. Source: https://github.com/CarGod/luffy-video-download-helper']
    ],
    tutorials: 'Tutorials', blog: 'Blog', optional: 'Optional',
    extra: [['Full-text LLM index', '/llms-full.txt', 'Complete text of English and Simplified Chinese tutorials and blog posts.'], ['Tutorials index', '/en/tutorials/', 'All tutorials.'], ['Blog index', '/en/blog/', 'All blog posts.'], ['RSS feed', '/en/index.xml', 'Latest English posts.'], ['Sitemap', '/sitemap.xml', 'All pages in every language.']]
  },
  'zh-CN': {
    title: 'Luffy Liu',
    summary: 'Luffy Liu 的个人网站，独立产品构建者。这里有独立产品、开发者工具，以及正在实践的 Agent、Vibe Coding、提示工程与 AI 工作流。默认语言为简体中文，另有繁體中文、English、日本語、한국어、Español 版本。',
    note: '英文版见 https://luffyliu.com/llms.txt ，全文汇总见 https://luffyliu.com/llms-full.txt 。产品源码在 GitHub：https://github.com/CarGod 。',
    products: '产品',
    items: [
      ['关于 Luffy Liu（刘路飞）', '/about/', '作者简介、关注方向、公开作品与联系方式。'],
      ['作品总览', '/works/', '六款公开作品，包括 Agent Skills、浏览器扩展和 GPTPMT 提示工程指南。'],
      ['翻翻词卡（FanFan Cards）', '/fanfan-cards/', '开源、本地优先的 Chrome 英语阅读扩展：收藏词自动高亮、AI 语境解释、整页翻译、YouTube 双语字幕和间隔复习。Chrome 商店：https://chromewebstore.google.com/detail/ejhmidlnfffkpolnaiflfaojgfbngjba · 源码：https://github.com/CarGod/fanfan-cards'],
      ['翻翻词卡隐私政策', '/fanfan-cards/privacy/', '翻翻词卡在本机保存哪些数据，以及哪些内容会发往你选择的模型服务商。'],
      ['产品顾问团（Product Advisory Council）', '/product-advisory-council/', '帮你思考产品决策的开源 AI Skill：18 个产品与 AI 分析视角，完整技能含 255 张方法卡。源码：https://github.com/CarGod/product-advisory-council'],
      ['LayQ', '/layq/', '面向编程 Agent 的设计系统，含设计令牌、规范文件、230 个 React UI 组件、58 个区块与 10 套 Next.js 模板。全面免费：网页端免登录即可复制全部组件、区块和方案，MCP 接入只需登录一次即可免费安装。官网：https://layq.dev/ · Skill：https://github.com/CarGod/layq-skill'],
      ['宣传片风格灵感库（Promo Style Library）', '/promo-style-library/', '8 大类 26 套风格配方与 HyperFrames 60fps Agent Skill。v2.1.0 导演蓝图逐幕规划素材与声音，四层混合流同步实拍、AI 透明素材、网页动效与音轨。源码：https://github.com/CarGod/promo-style-library'],
      ['Luffy 视频下载', '/luffy-video-download-helper/', '开源 Chrome / Edge 插件（v0.5.1），在网页里发现、预览和下载视频、M4A 音频与 SRT/VTT 字幕（MP4、HLS、B 站 DASH、YouTube、X），也能让本地 Agent 通过 MCP 调用；下载压缩包后手动安装。源码：https://github.com/CarGod/luffy-video-download-helper']
    ],
    tutorials: '教程', blog: '博客', optional: '可选',
    extra: [['全文汇总（llms-full.txt）', '/llms-full.txt', '包含英文与简体中文全部已发布教程和博客正文。'], ['全部教程', '/tutorials/', '教程目录。'], ['全部博客', '/blog/', '博客目录。'], ['RSS', '/index.xml', '最新中文文章。'], ['站点地图', '/sitemap.xml', '全部语言的页面。']]
  }
};
const line = ([name, url, desc]) => `- [${name}](${url.startsWith('http') ? url : SITE + url}): ${desc}`;
const absolutizeMarkdown = (body, mediaBase) =>
  String(body || '')
    .trim()
    .replace(/!\[([^\]]*)\]\((?!https?:\/\/|\/|data:)(?:\.\/)?assets\/([^)]+)\)/g, (_, alt, file) => `![${alt}](${SITE}${mediaBase}/${file})`)
    .replace(/\]\(\/(?!\/)([^)]+)\)/g, `](${SITE}/$1)`);

export function renderLlms(locale, articles) {
  const c = COPY[locale];
  const mine = articles.filter((a) => a.locale === locale && !a.draft);
  const list = (section) => mine.filter((a) => a.section === section).map((a) => line([a.title, a.url, String(a.description).replace(/\s+/g, ' ').trim()])).join('\n');
  return `# ${c.title}\n\n> ${c.summary}\n\n${c.note}\n\n## ${c.products}\n\n${c.items.map(line).join('\n')}\n\n## ${c.tutorials}\n\n${list('tutorials')}\n\n## ${c.blog}\n\n${list('blog')}\n\n## ${c.optional}\n\n${c.extra.map(line).join('\n')}\n`;
}

export function renderLlmsFull(articles) {
  const en = COPY.en;
  const zh = COPY['zh-CN'];
  const renderSection = (heading, items) => {
    const blocks = items.map((article) => {
      const desc = String(article.description || '').replace(/\s+/g, ' ').trim();
      const body = absolutizeMarkdown(article.body, article.mediaBase);
      return [
        `### ${article.title}`,
        `- URL: ${SITE}${article.url}`,
        `- Section: ${article.section}`,
        `- Locale: ${article.locale}`,
        `- Published: ${article.published}`,
        `- Updated: ${article.updated}`,
        desc ? `- Summary: ${desc}` : null,
        '',
        body
      ].filter((part) => part !== null).join('\n');
    });
    return `## ${heading}\n\n${blocks.join('\n\n---\n\n')}`;
  };
  const pick = (locale) =>
    articles
      .filter((a) => a.locale === locale && !a.draft)
      .sort((a, b) => a.section.localeCompare(b.section) || (a.order ?? 999) - (b.order ?? 999) || b.published.localeCompare(a.published));

  return [
    `# ${en.title} — Full Content Index`,
    '',
    `> ${en.summary}`,
    '',
    `Author: Luffy Liu (刘路飞 / 劉路飛) · Email: luffyliux@gmail.com · GitHub: https://github.com/CarGod · X: https://x.com/luffyliux`,
    `Compact indexes: ${SITE}/llms.txt (English) · ${SITE}/llms-zh.txt (简体中文) · About: ${SITE}/about/ · English About: ${SITE}/en/about/ · Sitemap: ${SITE}/sitemap.xml`,
    '',
    `## ${en.products}`,
    '',
    en.items.map(line).join('\n'),
    '',
    `## ${zh.products}（中文）`,
    '',
    zh.items.map(line).join('\n'),
    '',
    renderSection('English Tutorials & Blog (Full Text)', pick('en')),
    '',
    renderSection('简体中文教程与博客（全文）', pick('zh-CN')),
    ''
  ].join('\n');
}
