import { videoHomeCard, renderVideo, videoPath, videoAlternates, videoCopy } from './lib/video.mjs';
import { layqHomeCard, layqPath, layqAlternates, layqCopy, renderLayq } from './lib/layq.mjs';
import { promoStyleHomeCard, promoStylePath } from './lib/promo-style.mjs';
import { worksPage, worksMeta } from './lib/works.mjs';
import { aboutPath, aboutAlternates, aboutCopy, renderAbout } from './lib/about.mjs';
import { renderHeroProfileAuthor } from './lib/holo-toys.mjs';
import { fingerprintStylesheets } from './lib/stylesheets.mjs';
import { councilLocales, localizedCouncil, councilPath, councilAlternates } from './lib/council-i18n.mjs';
import { createHash } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import { councilMethods, renderMethodCard } from "./lib/council-cards.mjs";
import { renderCouncil, councilHomeCard } from "./lib/council.mjs";
import { createMarkdownRenderer } from "./lib/markdown.mjs";
import { renderLlms, renderLlmsFull } from "./lib/llms.mjs";
import { renderShareBar } from "./lib/social-share.mjs";
import { PERSON_LD, LAYQ_LD, personRef, isoDateTime } from "./lib/entity.mjs";
import { optimizeImages, ensurePersonGraph } from "./lib/images.mjs";
import { iconArrowRight, iconArrowLeft, iconArrowUpRight, iconSearch, iconRss } from "./lib/icons.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.resolve(process.env.OUT_DIR || path.join(ROOT, "_site"));
const CONTENT_ROOT = path.resolve(process.env.CONTENT_ROOT || path.join(ROOT, "content"));
const BLOG_CONTENT = path.join(CONTENT_ROOT, "blog");
const TUTORIAL_CONTENT = path.join(CONTENT_ROOT, "tutorials");
const HOME_CONTENT = path.resolve(process.env.HOME_CONTENT_ROOT || path.join(ROOT, "content", "home"));
const SITE_URL = "https://luffyliu.com";
const PAGE_SIZE = 20;
const RSS_SIZE = 50;
const SITEMAP_SIZE = 5_000;
const WARN_SITE_BYTES = 750 * 1024 * 1024;
const MAX_SITE_BYTES = 850 * 1024 * 1024;
const WARN_IMAGE_BYTES = 1.5 * 1024 * 1024;
const REQUIRED_FIELDS = ["title", "slug", "contentKey", "locale", "description", "published", "updated", "tags", "draft"];
const LOCALES = {
  "zh-CN": { prefix: "", html: "zh-CN", og: "zh_CN", label: "简体中文", short: "中", blog: "博客", works: "作品", search: "搜索", tutorials: "教程", home: "首页", archive: "归档", allTags: "全部标签", contentNav: "主要内容" },
  "zh-TW": { prefix: "/zh-tw", html: "zh-TW", og: "zh_TW", label: "繁體中文", short: "繁", blog: "網誌", works: "作品", search: "搜尋", tutorials: "教學", home: "首頁", archive: "封存", allTags: "全部標籤", contentNav: "主要內容" },
  en: { prefix: "/en", html: "en", og: "en_US", label: "English", short: "EN", blog: "Blog", works: "Works", search: "Search", tutorials: "Tutorials", home: "Home", archive: "Archive", allTags: "All tags", contentNav: "Primary content" },
  ja: { prefix: "/ja", html: "ja", og: "ja_JP", label: "日本語", short: "日", blog: "ブログ", works: "作品", search: "検索", tutorials: "チュートリアル", home: "ホーム", archive: "アーカイブ", allTags: "すべてのタグ", contentNav: "メインコンテンツ" },
  ko: { prefix: "/ko", html: "ko", og: "ko_KR", label: "한국어", short: "한", blog: "블로그", works: "작품", search: "검색", tutorials: "튜토리얼", home: "홈", archive: "아카이브", allTags: "모든 태그", contentNav: "주요 콘텐츠" },
  es: { prefix: "/es", html: "es", og: "es_ES", label: "Español", short: "ES", blog: "Blog", works: "Proyectos", search: "Buscar", tutorials: "Tutoriales", home: "Inicio", archive: "Archivo", allTags: "Todas las etiquetas", contentNav: "Contenido principal" }
};
const GITHUB_LABELS = {
  "zh-CN": "在 GitHub 查看 Luffy Liu",
  "zh-TW": "在 GitHub 查看 Luffy Liu",
  en: "View Luffy Liu on GitHub",
  ja: "GitHub で Luffy Liu を見る",
  ko: "GitHub에서 Luffy Liu 보기",
  es: "Ver a Luffy Liu en GitHub"
};
const THEME_LABELS = {
  "zh-CN": "切换暗黑 / 浅色主题",
  "zh-TW": "切換暗黑 / 淺色主題",
  en: "Toggle dark / light theme",
  ja: "ダーク / ライトテーマを切り替え",
  ko: "다크 / 라이트 테마 전환",
  es: "Cambiar tema oscuro / claro"
};
const THEME_BOOT_SCRIPT = `<script>(()=>{const d=document.documentElement.dataset;d.theme ||= "light";try{const s=localStorage.getItem("luffy-theme");if(s==="dark"||s==="light")d.theme=s;}catch(_){}})();</script>`;
const COPY = {
  "zh-CN": { blogTitle: "博客：AI、Agent 与独立产品实践", blogLede: "关于企业 AI、Agent、独立产品与真实工作流的长期记录。", searchTitle: "搜索博客", searchLede: "按关键词、标签和年份搜索文章；索引按需分片加载。", keyword: "关键词", placeholder: "例如：Agent、数据治理、Copilot", submit: "搜索", tag: "标签", year: "年份", all: "全部", prompt: "输入关键词，或选择标签和年份。", none: "没有找到匹配文章。" },
  "zh-TW": { blogTitle: "網誌：AI、Agent 與獨立產品實踐", blogLede: "關於企業 AI、Agent、獨立產品與真實工作流程的長期記錄。", searchTitle: "搜尋網誌", searchLede: "依關鍵字、標籤與年份搜尋文章；索引會按需分片載入。", keyword: "關鍵字", placeholder: "例如：Agent、資料治理、Copilot", submit: "搜尋", tag: "標籤", year: "年份", all: "全部", prompt: "輸入關鍵字，或選擇標籤與年份。", none: "找不到相符文章。" },
  en: { blogTitle: "Blog: AI, Agents & Independent Products", blogLede: "Long-form notes on enterprise AI, agents, independent products, and real workflows.", searchTitle: "Search the blog", searchLede: "Search by keyword, tag, and year. The index loads in small chunks on demand.", keyword: "Keyword", placeholder: "e.g. agents, governance, Copilot", submit: "Search", tag: "Tag", year: "Year", all: "All", prompt: "Enter a keyword or choose a tag and year.", none: "No matching posts." },
  ja: { blogTitle: "ブログ：AI・エージェント・個人開発", blogLede: "企業 AI、エージェント、個人開発、実際のワークフローについての記録。", searchTitle: "ブログを検索", searchLede: "キーワード、タグ、年で検索できます。インデックスは必要な分だけ読み込みます。", keyword: "キーワード", placeholder: "例：Agent、ガバナンス、Copilot", submit: "検索", tag: "タグ", year: "年", all: "すべて", prompt: "キーワードを入力するか、タグと年を選択してください。", none: "該当する記事はありません。" },
  ko: { blogTitle: "블로그: AI, 에이전트와 인디 제품", blogLede: "기업 AI, 에이전트, 인디 제품과 실제 워크플로에 대한 기록입니다.", searchTitle: "블로그 검색", searchLede: "키워드, 태그, 연도로 검색합니다. 인덱스는 필요한 조각만 불러옵니다.", keyword: "키워드", placeholder: "예: Agent, 거버넌스, Copilot", submit: "검색", tag: "태그", year: "연도", all: "전체", prompt: "키워드를 입력하거나 태그와 연도를 선택하세요.", none: "일치하는 글이 없습니다." },
  es: { blogTitle: "Blog: IA, agentes y productos independientes", blogLede: "Notas sobre IA empresarial, agentes, productos independientes y flujos de trabajo reales.", searchTitle: "Buscar en el blog", searchLede: "Busca por palabra clave, etiqueta y año. El índice carga fragmentos bajo demanda.", keyword: "Palabra clave", placeholder: "p. ej., agentes, gobernanza, Copilot", submit: "Buscar", tag: "Etiqueta", year: "Año", all: "Todo", prompt: "Escribe una palabra clave o elige etiqueta y año.", none: "No hay artículos coincidentes." }
};
const SEARCH_COPY = {
  "zh-CN": {
    title: "搜索博客与教程", lede: "在本站的博客与教程中按关键词搜索，并可用标签或年份缩小范围。索引会按需分片加载。", eyebrow: "站内搜索 · Pagefind", skip: "跳到搜索", sectionLabel: "站内搜索", formLabel: "搜索博客与教程", keyword: "关键词", placeholder: "例如：AI、企业、提示工程", submit: "搜索", filters: "筛选条件", tag: "标签", year: "年份", all: "全部", clear: "清除", prompt: "输入关键词，或选择标签和年份开始搜索。", loading: "正在搜索…", none: "没有找到匹配内容。试试更短的关键词或清除筛选条件。", error: "搜索索引暂时无法加载，请稍后重试。", summary: "找到 {total} 项，显示前 {shown} 项。", resultsLabel: "搜索结果", read: "查看内容", blogType: "博客", tutorialType: "教程", untitled: "未命名内容"
  },
  "zh-TW": {
    title: "搜尋網誌與教學", lede: "在本站的網誌與教學中依關鍵字搜尋，並可用標籤或年份縮小範圍。索引會按需分片載入。", eyebrow: "站內搜尋 · Pagefind", skip: "跳到搜尋", sectionLabel: "站內搜尋", formLabel: "搜尋網誌與教學", keyword: "關鍵字", placeholder: "例如：AI、企業、提示工程", submit: "搜尋", filters: "篩選條件", tag: "標籤", year: "年份", all: "全部", clear: "清除", prompt: "輸入關鍵字，或選擇標籤和年份開始搜尋。", loading: "正在搜尋…", none: "找不到相符內容。請嘗試較短的關鍵字或清除篩選條件。", error: "搜尋索引暫時無法載入，請稍後再試。", summary: "找到 {total} 項，顯示前 {shown} 項。", resultsLabel: "搜尋結果", read: "查看內容", blogType: "網誌", tutorialType: "教學", untitled: "未命名內容"
  },
  en: {
    title: "Search blogs & tutorials", lede: "Search across the site's blogs and tutorials, then narrow results by tag or year. The index loads in small chunks on demand.", eyebrow: "Site search · Pagefind", skip: "Skip to search", sectionLabel: "Site search", formLabel: "Search blogs and tutorials", keyword: "Keyword", placeholder: "Try AI, enterprise, or prompt engineering", submit: "Search", filters: "Refine results", tag: "Tag", year: "Year", all: "All", clear: "Clear", prompt: "Enter a keyword, or choose a tag and year to begin.", loading: "Searching…", none: "No matching content. Try a shorter keyword or clear the filters.", error: "The search index could not be loaded. Please try again.", summary: "Found {total} results; showing the first {shown}.", resultsLabel: "Search results", read: "View content", blogType: "Blog", tutorialType: "Tutorial", untitled: "Untitled content"
  },
  ja: {
    title: "ブログとチュートリアルを検索", lede: "サイト内のブログとチュートリアルをキーワードで検索し、タグや年で絞り込めます。インデックスは必要な分だけ読み込みます。", eyebrow: "サイト内検索 · Pagefind", skip: "検索へ移動", sectionLabel: "サイト内検索", formLabel: "ブログとチュートリアルを検索", keyword: "キーワード", placeholder: "例：AI、企業、プロンプト", submit: "検索", filters: "絞り込み", tag: "タグ", year: "年", all: "すべて", clear: "クリア", prompt: "キーワードを入力するか、タグと年を選択してください。", loading: "検索しています…", none: "一致する内容がありません。短いキーワードを試すか、絞り込みを解除してください。", error: "検索インデックスを読み込めませんでした。もう一度お試しください。", summary: "{total} 件中、先頭の {shown} 件を表示しています。", resultsLabel: "検索結果", read: "内容を見る", blogType: "ブログ", tutorialType: "チュートリアル", untitled: "無題のコンテンツ"
  },
  ko: {
    title: "블로그와 튜토리얼 검색", lede: "사이트의 블로그와 튜토리얼을 키워드로 검색하고 태그나 연도로 범위를 좁힐 수 있습니다. 인덱스는 필요한 조각만 불러옵니다.", eyebrow: "사이트 검색 · Pagefind", skip: "검색으로 이동", sectionLabel: "사이트 검색", formLabel: "블로그와 튜토리얼 검색", keyword: "키워드", placeholder: "예: AI, 기업, 프롬프트", submit: "검색", filters: "결과 필터", tag: "태그", year: "연도", all: "전체", clear: "초기화", prompt: "키워드를 입력하거나 태그와 연도를 선택하세요.", loading: "검색 중…", none: "일치하는 콘텐츠가 없습니다. 더 짧은 키워드를 사용하거나 필터를 초기화해 보세요.", error: "검색 인덱스를 불러오지 못했습니다. 다시 시도해 주세요.", summary: "{total}개 결과 중 앞의 {shown}개를 표시합니다.", resultsLabel: "검색 결과", read: "내용 보기", blogType: "블로그", tutorialType: "튜토리얼", untitled: "제목 없는 콘텐츠"
  },
  es: {
    title: "Buscar en el blog y los tutoriales", lede: "Busca por palabra clave en el blog y los tutoriales, y acota los resultados por etiqueta o año. El índice carga fragmentos bajo demanda.", eyebrow: "Búsqueda del sitio · Pagefind", skip: "Ir a la búsqueda", sectionLabel: "Búsqueda del sitio", formLabel: "Buscar en el blog y los tutoriales", keyword: "Palabra clave", placeholder: "Prueba IA, empresa o prompts", submit: "Buscar", filters: "Filtrar resultados", tag: "Etiqueta", year: "Año", all: "Todo", clear: "Limpiar", prompt: "Escribe una palabra clave o elige una etiqueta y un año.", loading: "Buscando…", none: "No hay contenido coincidente. Prueba una palabra más corta o limpia los filtros.", error: "No se pudo cargar el índice de búsqueda. Inténtalo de nuevo.", summary: "Se encontraron {total} resultados; se muestran los primeros {shown}.", resultsLabel: "Resultados de búsqueda", read: "Ver contenido", blogType: "Blog", tutorialType: "Tutorial", untitled: "Contenido sin título"
  }
};
const SEARCH_EXTRA_COPY = {
  "zh-CN": { type: "内容类型", allTypes: "博客与教程", sort: "排序", relevance: "相关度", newest: "最新发布", oldest: "最早发布", loadMore: "再加载 20 项", loadingMore: "正在加载更多结果…", noScript: "全文搜索需要 JavaScript。你仍可浏览以下静态栏目：", browseBlog: "浏览博客", browseTutorials: "浏览教程", browseTags: "博客标签", browseArchive: "博客归档" },
  "zh-TW": { type: "內容類型", allTypes: "網誌與教學", sort: "排序", relevance: "相關度", newest: "最新發布", oldest: "最早發布", loadMore: "再載入 20 項", loadingMore: "正在載入更多結果…", noScript: "全文搜尋需要 JavaScript。你仍可瀏覽以下靜態欄目：", browseBlog: "瀏覽網誌", browseTutorials: "瀏覽教學", browseTags: "網誌標籤", browseArchive: "網誌封存" },
  en: { type: "Content type", allTypes: "Blogs & tutorials", sort: "Sort", relevance: "Relevance", newest: "Newest first", oldest: "Oldest first", loadMore: "Load 20 more", loadingMore: "Loading more results…", noScript: "Full-text search requires JavaScript. You can still browse these static sections:", browseBlog: "Browse the blog", browseTutorials: "Browse tutorials", browseTags: "Blog tags", browseArchive: "Blog archive" },
  ja: { type: "コンテンツ種別", allTypes: "ブログとチュートリアル", sort: "並び順", relevance: "関連度", newest: "新しい順", oldest: "古い順", loadMore: "さらに 20 件読み込む", loadingMore: "結果をさらに読み込んでいます…", noScript: "全文検索には JavaScript が必要です。次の静的ページはそのまま閲覧できます：", browseBlog: "ブログを見る", browseTutorials: "チュートリアルを見る", browseTags: "ブログのタグ", browseArchive: "ブログのアーカイブ" },
  ko: { type: "콘텐츠 유형", allTypes: "블로그와 튜토리얼", sort: "정렬", relevance: "관련도", newest: "최신순", oldest: "오래된순", loadMore: "20개 더 불러오기", loadingMore: "결과를 더 불러오는 중…", noScript: "전체 텍스트 검색에는 JavaScript가 필요합니다. 다음 정적 페이지는 계속 탐색할 수 있습니다:", browseBlog: "블로그 보기", browseTutorials: "튜토리얼 보기", browseTags: "블로그 태그", browseArchive: "블로그 아카이브" },
  es: { type: "Tipo de contenido", allTypes: "Blog y tutoriales", sort: "Ordenar", relevance: "Relevancia", newest: "Más recientes", oldest: "Más antiguos", loadMore: "Cargar 20 más", loadingMore: "Cargando más resultados…", noScript: "La búsqueda de texto completo requiere JavaScript. Aún puedes consultar estas secciones estáticas:", browseBlog: "Ver el blog", browseTutorials: "Ver tutoriales", browseTags: "Etiquetas del blog", browseArchive: "Archivo del blog" }
};
const TUTORIAL_TITLES = {
  "zh-CN": "教程：AI 与提示工程实用指南 | Luffy Liu",
  "zh-TW": "教學：AI 與提示工程實用指南 | Luffy Liu",
  en: "Tutorials: Practical AI & Prompt Engineering | Luffy Liu",
  ja: "チュートリアル：AI とプロンプトエンジニアリング | Luffy Liu",
  ko: "튜토리얼: 실용 AI와 프롬프트 엔지니어링 | Luffy Liu",
  es: "Tutoriales prácticos de IA e ingeniería de prompts | Luffy Liu"
};
const TUTORIAL_COPY = {
  "zh-CN": { guide: "提示工程指南", series: "系列教程", chapters: "共 {count} 章 · 按顺序学习", directory: "系列目录", previous: "上一章", next: "下一章", all: "全部教程", start: "从导读开始", standalone: "其他教程", toc: "文章目录", skip: "跳到正文" },
  "zh-TW": { guide: "提示工程指南", series: "系列教學", chapters: "共 {count} 章 · 依序學習", directory: "系列目錄", previous: "上一章", next: "下一章", all: "全部教學", start: "從導讀開始", standalone: "其他教學", toc: "文章目錄", skip: "跳到正文" },
  en: { guide: "Prompt Engineering Guide", series: "Tutorial series", chapters: "{count} chapters · Learn in order", directory: "Series contents", previous: "Previous chapter", next: "Next chapter", all: "All tutorials", start: "Start with the introduction", standalone: "Other tutorials", toc: "On this page", skip: "Skip to content" },
  ja: { guide: "プロンプトエンジニアリングガイド", series: "連載チュートリアル", chapters: "全{count}章 · 順番に学ぶ", directory: "シリーズ目次", previous: "前の章", next: "次の章", all: "すべてのチュートリアル", start: "導入から始める", standalone: "その他のチュートリアル", toc: "記事の目次", skip: "本文へ移動" },
  ko: { guide: "프롬프트 엔지니어링 가이드", series: "튜토리얼 시리즈", chapters: "총 {count}장 · 순서대로 학습", directory: "시리즈 목차", previous: "이전 장", next: "다음 장", all: "모든 튜토리얼", start: "소개부터 시작", standalone: "다른 튜토리얼", toc: "글 목차", skip: "본문으로 이동" },
  es: { guide: "Guía de ingeniería de prompts", series: "Serie de tutoriales", chapters: "{count} capítulos · Aprende en orden", directory: "Índice de la serie", previous: "Capítulo anterior", next: "Capítulo siguiente", all: "Todos los tutoriales", start: "Empezar por la introducción", standalone: "Otros tutoriales", toc: "En esta página", skip: "Ir al contenido" }
};
const EDITORIAL_COPY = {
  "zh-CN": {
    readingTime: "约 {min} 分钟阅读", readEssay: "阅读全文", leadBadge: "最新深度长文",
    sisterKicker: "AI 型组织架构 · 上下篇", sisterPart1: "上篇 · 组织四阶框架", sisterPart2: "下篇 · 底层 Agent 平台",
    eyebrowPart1: "上篇 · AI 型组织架构", eyebrowPart2: "下篇 · AI 型组织架构", prevEssay: "上一篇", nextEssay: "下一篇", allEssays: "浏览全部文章", allWorks: "查看全部作品",
    moreEssays: "更多文章与译注", tutorialsEyebrow: "实战教程 · 结构化课程",
    founderRole: "学习者 · 探索者 · 构建者",
    footerBio: "记录独立产品、企业级 Agent 平台架构与可落地的 AI 工作流。",
    sitemap: "Sitemap", pageOf: "第 {current} / {total} 页", prevPage: "上一页", nextPage: "下一页",
    followX: "在 X 关注 Luffy Liu", sendEmail: "发送邮件给 Luffy Liu",
    inquiryLabel: "合作与咨询", copyEmail: "复制邮箱地址", emailCopied: "已复制",
    footerInquiry: "合作咨询", contactLead: "AI 组织转型、Agent 架构咨询或产品合作，欢迎直接来信。", contactEmailLabel: "合作咨询 · Email"
  },
  "zh-TW": {
    readingTime: "約 {min} 分鐘閱讀", readEssay: "閱讀全文", leadBadge: "最新深度長文",
    sisterKicker: "AI 型組織架構 · 上下篇", sisterPart1: "上篇 · 組織四階框架", sisterPart2: "下篇 · 底層 Agent 平台",
    eyebrowPart1: "上篇 · AI 型組織架構", eyebrowPart2: "下篇 · AI 型組織架構", prevEssay: "上一篇", nextEssay: "下一篇", allEssays: "瀏覽全部網誌", allWorks: "查看全部作品",
    moreEssays: "更多文章與譯註", tutorialsEyebrow: "實戰教學 · 結構化課程",
    founderRole: "學習者 · 探索者 · 構建者",
    footerBio: "記錄獨立產品、企業級 Agent 平台架構與可落地的 AI 工作流程。",
    sitemap: "Sitemap", pageOf: "第 {current} / {total} 頁", prevPage: "上一頁", nextPage: "下一頁",
    followX: "在 X 追蹤 Luffy Liu", sendEmail: "寄送郵件給 Luffy Liu",
    inquiryLabel: "合作與諮詢", copyEmail: "複製電子郵件地址", emailCopied: "已複製",
    footerInquiry: "合作諮詢", contactLead: "AI 組織轉型、Agent 架構諮詢或產品合作，歡迎直接來信。", contactEmailLabel: "合作諮詢 · Email"
  },
  en: {
    readingTime: "{min} min read", readEssay: "Read essay", leadBadge: "Featured Essay",
    sisterKicker: "AI-Native Organization · Two-Part Series", sisterPart1: "Part I · Organizational Framework", sisterPart2: "Part II · Agent Platform Architecture",
    eyebrowPart1: "Part I · AI-Native Organization", eyebrowPart2: "Part II · AI-Native Organization", prevEssay: "Previous essay", nextEssay: "Next essay", allEssays: "Browse all essays", allWorks: "View all works",
    moreEssays: "More essays & notes", tutorialsEyebrow: "Tutorials · Structured Curriculum",
    founderRole: "Learner · Explorer · Builder",
    footerBio: "Long-form notes on independent products, enterprise agent architecture, and practical AI workflows.",
    sitemap: "Sitemap", pageOf: "Page {current} of {total}", prevPage: "Previous", nextPage: "Next",
    followX: "Follow Luffy Liu on X", sendEmail: "Email Luffy Liu",
    inquiryLabel: "Collaborations & Inquiries", copyEmail: "Copy email address", emailCopied: "Copied",
    footerInquiry: "Inquiries", contactLead: "For AI-native organization design, Agent architecture consulting, or product collaborations—feel free to reach out directly.", contactEmailLabel: "Collaborations · Email"
  },
  ja: {
    readingTime: "約 {min} 分で読了", readEssay: "記事を読む", leadBadge: "最新特集論考",
    sisterKicker: "AI型組織アーキテクチャ · 前後編", sisterPart1: "前編 · 組織進化フレームワーク", sisterPart2: "後編 · 基盤 Agent プラットフォーム",
    eyebrowPart1: "前編 · AI型組織アーキテクチャ", eyebrowPart2: "後編 · AI型組織アーキテクチャ", prevEssay: "前の記事", nextEssay: "次の記事", allEssays: "すべての記事を見る", allWorks: "すべての作品を見る",
    moreEssays: "その他の論考・翻訳", tutorialsEyebrow: "チュートリアル · 体系的ガイド",
    founderRole: "学習者 · 探索者 · 構築者",
    footerBio: "独立プロダクト、企業向け Agent 基盤、実践的な AI ワークフローの記録。",
    sitemap: "Sitemap", pageOf: "{current} / {total} ページ", prevPage: "前へ", nextPage: "次へ",
    followX: "X で Luffy Liu をフォロー", sendEmail: "Luffy Liu にメールを送る",
    inquiryLabel: "お仕事・ご相談", copyEmail: "メールアドレスをコピー", emailCopied: "コピーしました",
    footerInquiry: "ご相談", contactLead: "AI組織変革、Agentアーキテクチャ設計のご相談やプロダクト連携など、お気軽にご連絡ください。", contactEmailLabel: "お仕事・ご相談 · Email"
  },
  ko: {
    readingTime: "약 {min}분 분량", readEssay: "글 읽기", leadBadge: "최신 심층 아티클",
    sisterKicker: "AI형 조직 아키텍처 · 2부작 시리즈", sisterPart1: "1부 · 조직 역량 프레임워크", sisterPart2: "2부 · 기반 Agent 플랫폼",
    eyebrowPart1: "1부 · AI형 조직 아키텍처", eyebrowPart2: "2부 · AI형 조직 아키텍처", prevEssay: "이전 글", nextEssay: "다음 글", allEssays: "모든 글 보기", allWorks: "모든 작품 보기",
    moreEssays: "더 많은 글과 번역", tutorialsEyebrow: "튜토리얼 · 체계적 커리큘럼",
    founderRole: "학습자 · 탐색자 · 빌더",
    footerBio: "독립 제품, 엔터프라이즈 Agent 플랫폼 아키텍처, 실용적인 AI 워크플로를 기록합니다.",
    sitemap: "Sitemap", pageOf: "{current} / {total} 페이지", prevPage: "이전", nextPage: "다음",
    followX: "X에서 Luffy Liu 팔로우", sendEmail: "Luffy Liu에게 이메일 보내기",
    inquiryLabel: "협업 및 문의", copyEmail: "이메일 주소 복사", emailCopied: "복사됨",
    footerInquiry: "협업 문의", contactLead: "AI 조직 전환, Agent 아키텍처 자문 또는 제품 협업 문의는 언제든 편하게 메일 주세요.", contactEmailLabel: "협업 및 문의 · Email"
  },
  es: {
    readingTime: "{min} min de lectura", readEssay: "Leer ensayo", leadBadge: "Ensayo destacado",
    sisterKicker: "Organización impulsada por IA · Serie en dos partes", sisterPart1: "Parte I · Marco organizativo", sisterPart2: "Parte II · Plataforma base de agentes",
    eyebrowPart1: "Parte I · Organización impulsada por IA", eyebrowPart2: "Parte II · Organización impulsada por IA", prevEssay: "Ensayo anterior", nextEssay: "Siguiente ensayo", allEssays: "Ver todos los ensayos", allWorks: "Ver todos los proyectos",
    moreEssays: "Más ensayos y notas", tutorialsEyebrow: "Tutoriales · Guía estructurada",
    founderRole: "Aprendiz · Explorador · Constructor",
    footerBio: "Ensayos sobre productos independientes, plataformas de agentes empresariales y flujos de trabajo con IA.",
    sitemap: "Sitemap", pageOf: "Página {current} de {total}", prevPage: "Anterior", nextPage: "Siguiente",
    followX: "Seguir a Luffy Liu en X", sendEmail: "Enviar correo a Luffy Liu",
    inquiryLabel: "Colaboraciones y consultas", copyEmail: "Copiar dirección de correo", emailCopied: "Copiado",
    footerInquiry: "Consultas", contactLead: "Para transformación hacia organizaciones IA, consultoría de arquitectura Agent o colaboraciones de producto, escríbeme directamente.", contactEmailLabel: "Colaboraciones · Email"
  }
};
function estimateReadingMinutes(markdown = "") {
  const plain = String(markdown)
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]+\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[#>*_`~|-]/g, " ");
  const cjk = (plain.match(/[\u3400-\u9fff\u3040-\u30ff\uac00-\ud7af]/g) || []).length;
  const words = (plain.replace(/[\u3400-\u9fff\u3040-\u30ff\uac00-\ud7af]/g, " ").match(/[A-Za-z0-9]+/g) || []).length;
  return Math.max(2, Math.round(cjk / 420 + words / 220));
}
function formatReadingTime(locale, minutes) {
  return EDITORIAL_COPY[locale].readingTime.replace("{min}", String(minutes));
}
const STATIC_ENTRIES = [
  "404.html", "CNAME", "apple-touch-icon.png", "assets", "categories", "en",
  "fanfan-cards", "favicon-16x16.png", "favicon-32x32.png", "favicon-48x48.png",
  "icon-192.png", "icon-512.png", "index.html", "page", "robots.txt", "site.webmanifest",
  "tags", "f12ccf366cb74427b4136826edc61235.txt",
  "baidu_verify_codeva-6mj6cMYHtH.html"
];

// Same-language full-text republications duplicate the original article: keep them readable on the
// site (language switch, RSS, search) but out of search indexes, sitemaps and hreflang clusters.
const NOINDEX_REPUBLICATIONS = new Set(["en:blog.hunger-beats-tenure"]);
const isNoindexRepublication = (article) => NOINDEX_REPUBLICATIONS.has(`${article.locale}:${article.contentKey}`);
const indexableAlternates = (article) => isNoindexRepublication(article)
  ? {}
  : Object.fromEntries([...article.translations].filter(([, translation]) => !isNoindexRepublication(translation)).map(([locale, translation]) => [locale, translation.absoluteUrl]));

const escapeHtml = (value = "") => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#39;");
const escapeXml = escapeHtml;
const json = (value) => JSON.stringify(value).replaceAll("<", "\\u003c");
const dateOnly = (value, field) => {
  const candidate = value instanceof Date ? value.toISOString().slice(0, 10) : String(value ?? "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(candidate) || Number.isNaN(Date.parse(`${candidate}T00:00:00Z`))) {
    throw new Error(`Invalid ${field} date: ${value}`);
  }
  return candidate;
};
const slugify = (value) => String(value).normalize("NFKC").trim().toLowerCase()
  .replace(/[^\p{Letter}\p{Number}]+/gu, "-")
  .replace(/^-+|-+$/g, "");
const fallbackSlug = (value, prefix) => `${prefix}-${createHash("sha1").update(String(value)).digest("hex").slice(0, 10)}`;
const pageUrl = (base, number) => number === 1 ? base : `${base}page/${number}/`;
const chunks = (items, size) => Array.from({ length: Math.ceil(items.length / size) || 1 }, (_, index) => items.slice(index * size, (index + 1) * size));
const localePath = (locale, relative = "/") => `${LOCALES[locale].prefix}${relative}` || "/";
const localeUrl = (locale, relative = "/") => `${SITE_URL}${localePath(locale, relative)}`;
const feedPath = (locale) => locale === "zh-CN" ? "/index.xml" : `${LOCALES[locale].prefix}/index.xml`;
const hreflangLinks = (alternates = {}) => {
  const links = Object.entries(alternates).map(([locale, url]) => `<link rel="alternate" hreflang="${locale}" href="${url}">`);
  if (alternates["zh-CN"]) links.push(`<link rel="alternate" hreflang="x-default" href="${alternates["zh-CN"]}">`);
  return links.join("\n  ");
};
const ogLocaleTags = (locale, alternateLocales = []) => `<meta property="og:locale" content="${LOCALES[locale].og}">
  ${alternateLocales.filter((item) => item !== locale).map((item) => `<meta property="og:locale:alternate" content="${LOCALES[item].og}">`).join("\n  ")}`;

async function exists(target) {
  try { await fs.access(target); return true; } catch { return false; }
}

async function write(relative, content) {
  const target = path.join(OUT, relative);
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, content);
}

async function findMarkdown(directory) {
  const results = [];
  if (!await exists(directory)) return results;
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) results.push(...await findMarkdown(target));
    else if (entry.isFile() && entry.name === "index.md") results.push(target);
  }
  return results.sort();
}

async function loadHomeContent() {
  const homes = new Map();
  for (const locale of Object.keys(LOCALES)) {
    const source = path.join(HOME_CONTENT, `${locale}.json`);
    const content = JSON.parse(await fs.readFile(source, "utf8"));
    for (const field of ["seo", "navigation", "hero", "recent", "content", "work", "about", "contact"]) {
      if (!content[field]) throw new Error(`${path.relative(ROOT, source)} is missing ${field}`);
    }
    if (content.locale !== locale) throw new Error(`${path.relative(ROOT, source)} has locale ${content.locale}`);
    homes.set(locale, content);
  }
  return homes;
}

async function loadCollection(section, directory) {
  const files = await findMarkdown(directory);
  const articles = [];
  const routes = new Set();

  for (const sourcePath of files) {
    const parsed = matter(await fs.readFile(sourcePath, "utf8"));
    for (const field of REQUIRED_FIELDS) {
      if (parsed.data[field] === undefined || parsed.data[field] === null || parsed.data[field] === "") {
        throw new Error(`${path.relative(ROOT, sourcePath)} is missing front matter field: ${field}`);
      }
    }
    const slug = String(parsed.data.slug);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error(`Invalid stable slug: ${slug}`);
    if (!LOCALES[parsed.data.locale]) throw new Error(`${slug}: unsupported locale ${parsed.data.locale}`);
    if (!Array.isArray(parsed.data.tags) || !parsed.data.tags.length) throw new Error(`${slug}: tags must be a non-empty array`);
    const tags = parsed.data.tags.map((tag) => {
      if (!tag || typeof tag !== "object" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(String(tag.id)) || !tag.label) {
        throw new Error(`${slug}: every tag must have a stable ASCII id and localized label`);
      }
      return { id: String(tag.id), label: String(tag.label) };
    });

    const published = dateOnly(parsed.data.published, "published");
    const updated = dateOnly(parsed.data.updated, "updated");
    const locale = String(parsed.data.locale);
    if (parsed.data.original_author !== undefined) {
      const author = parsed.data.original_author;
      if (!author || typeof author !== "object" || typeof author.name !== "string" || !author.name.trim()) throw new Error(`${slug}: original_author requires a name`);
      if (author.url !== undefined && (typeof author.url !== "string" || !/^https?:\/\//.test(author.url))) throw new Error(`${slug}: original_author.url must be an HTTP(S) URL`);
      if (typeof parsed.data.source_url !== "string" || !/^https?:\/\//.test(parsed.data.source_url)) throw new Error(`${slug}: original_author requires an HTTP(S) source_url`);
    }
    const contentKey = String(parsed.data.contentKey);
    if (!/^[a-z]+(?:\.[a-z0-9]+(?:-[a-z0-9]+)*)+$/.test(contentKey)) throw new Error(`${slug}: invalid contentKey`);
    const sourceDir = path.dirname(sourcePath);
    const sourceParts = path.relative(directory, sourceDir).split(path.sep);
    const localizedParts = locale === "zh-CN" ? sourceParts : sourceParts.slice(1);
    if (locale !== "zh-CN" && sourceParts[0] !== locale) throw new Error(`${path.relative(ROOT, sourcePath)}: source path does not match locale ${locale}`);
    if (locale === "zh-CN" && LOCALES[sourceParts[0]]) throw new Error(`${path.relative(ROOT, sourcePath)}: zh-CN content must not live below a locale directory`);
    if (localizedParts.at(-1) !== slug) throw new Error(`${path.relative(ROOT, sourcePath)}: source directory must end with slug ${slug}`);
    if (section === "tutorials") {
      if (parsed.data.series) {
        if (localizedParts[0] !== parsed.data.series || (localizedParts.length === 1 && slug !== parsed.data.series) || localizedParts.length > 2) throw new Error(`${path.relative(ROOT, sourcePath)}: tutorial series path must be <series>/<slug> with its landing at <series>`);
      } else if (localizedParts.length !== 1) {
        throw new Error(`${path.relative(ROOT, sourcePath)}: a non-series tutorial must live directly below its locale root`);
      }
    }
    const routePath = section === "tutorials" ? localizedParts.join("/") : slug;
    const url = localePath(locale, `/${section}/${routePath}/`);
    const localeRoute = `${locale}:${url}`;
    if (routes.has(localeRoute)) throw new Error(`Duplicate ${section} route: ${localeRoute}`);
    routes.add(localeRoute);
    const coverRelative = parsed.data.cover ? String(parsed.data.cover).replace(/^\.\//, "") : "";
    if (section === "blog" && !coverRelative) throw new Error(`${slug}: blog cover is required`);
    const configuredMediaBase = parsed.data.media_base ? String(parsed.data.media_base) : "local";
    const localMedia = configuredMediaBase === "local";
    const sharedMedia = configuredMediaBase.startsWith("shared:");
    if (coverRelative && localMedia && !await exists(path.join(sourceDir, coverRelative))) throw new Error(`${slug}: cover not found: ${coverRelative}`);
    const mediaKey = contentKey.slice(contentKey.indexOf(".") + 1);
    const mediaBase = localMedia ? `/assets/${section}/${mediaKey}` : sharedMedia ? `/assets/${section}/${configuredMediaBase.slice(7)}` : configuredMediaBase.replace(/\/$/, "");

    const cleanBody = parsed.content.trim().replace(/^# .+\n+/, "");
    articles.push({
      ...parsed.data,
      section,
      slug,
      locale,
      contentKey,
      published,
      updated,
      tags,
      draft: Boolean(parsed.data.draft),
      body: cleanBody,
      readingMinutes: estimateReadingMinutes(cleanBody),
      sourcePath,
      sourceDir,
      routePath,
      year: published.slice(0, 4),
      url,
      absoluteUrl: `${SITE_URL}${url}`,
      mediaBase,
      localMedia,
      sharedMedia,
      coverUrl: coverRelative ? `${mediaBase}/${path.basename(coverRelative)}` : null
    });
  }
  const publishedArticles = articles.filter((article) => !article.draft).sort((a, b) => b.published.localeCompare(a.published) || a.slug.localeCompare(b.slug));
  const clusters = new Map();
  for (const article of publishedArticles) {
    if (!clusters.has(article.contentKey)) clusters.set(article.contentKey, new Map());
    if (clusters.get(article.contentKey).has(article.locale)) throw new Error(`${article.contentKey}: duplicate ${article.locale} translation`);
    clusters.get(article.contentKey).set(article.locale, article);
  }
  for (const article of publishedArticles) article.translations = clusters.get(article.contentKey);
  return publishedArticles;
}

function attachTutorialSeries(tutorials) {
  const groups = new Map();
  for (const tutorial of tutorials) {
    if (!tutorial.series) continue;
    const key = `${tutorial.locale}:${tutorial.series}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(tutorial);
  }
  for (const group of groups.values()) {
    group.sort((a, b) => Number(a.order) - Number(b.order) || a.slug.localeCompare(b.slug));
    const orders = new Set();
    for (const [index, tutorial] of group.entries()) {
      if (!Number.isInteger(tutorial.order) || tutorial.order < 1) throw new Error(`${tutorial.contentKey}: series order must be a positive integer`);
      if (orders.has(tutorial.order)) throw new Error(`${tutorial.locale}:${tutorial.series}: duplicate series order ${tutorial.order}`);
      orders.add(tutorial.order);
      tutorial.seriesArticles = group;
      tutorial.seriesLead = group[0];
      tutorial.previousArticle = group[index - 1] || null;
      tutorial.nextArticle = group[index + 1] || null;
    }
  }
}

function languageSwitcher(locale, alternates = {}) {
  return `<div class="language-switch language-switch-six" role="group" aria-label="Language">${Object.entries(LOCALES).map(([code, config]) => {
    const href = alternates[code] || localeUrl(code, "/");
    return `<a href="${href}" data-language="${code}" lang="${config.html}" hreflang="${code}"${code === locale ? ' aria-current="page"' : ""} title="${config.label}">${config.short}</a>`;
  }).join('<span aria-hidden="true">/</span>')}</div>`;
}

function sectionLinks(locale, active) {
  return ["tutorials", "blog", "works"].map((section) =>
    `<a href="${localePath(locale, `/${section}/`)}"${active === section ? ' aria-current="page"' : ""}>${LOCALES[locale][section]}</a>`
  ).join("");
}

function mobileContentNav(locale, active = "") {
  const text = LOCALES[locale];
  return `<nav class="mobile-content-nav" aria-label="${text.contentNav}" data-pagefind-ignore>${sectionLinks(locale, active)}<a href="${localePath(locale, "/blog/search/")}"${active === "search" ? ' aria-current="page"' : ""}>${text.search}</a></nav>`;
}

function githubButton(locale) {
  const label = GITHUB_LABELS[locale];
  return `<a class="nav-github" href="https://github.com/CarGod" target="_blank" rel="noreferrer" aria-label="${label}" title="${label}"><img src="/assets/icons/github-mark.svg" width="20" height="20" alt=""></a>`;
}

function themeToggleButton(locale) {
  const label = THEME_LABELS[locale] || THEME_LABELS.en;
  return `<button class="theme-toggle" type="button" data-theme-toggle aria-label="${label}" title="${label}"><svg class="theme-icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"/><path d="M18 4v3M16.5 5.5h3"/></svg><svg class="theme-icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/></svg></button>`;
}

function hudGlyph(index) {
  if (index === 0) {
    return `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="6.5" stroke-dasharray="2.5 2.5"/><circle cx="10" cy="10" r="2.2"/><path d="M10 3.5v2M16.5 10h-2M4.8 14.2l1.6-1.2"/></svg>`;
  }
  if (index === 1) {
    return `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 10h2.5l2-4.5 3 9 2.5-6.5 1.8 2h3.2"/></svg>`;
  }
  return `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2.8" y="4" width="5" height="5" rx="1.2"/><rect x="12.2" y="11" width="5" height="5" rx="1.2"/><path d="M7.8 6.5h3.2a1.5 1.5 0 0 1 1.5 1.5v3"/><path d="m10.5 9.5 2 2 2-2"/></svg>`;
}

function siteHeader(locale, active = "", alternates = {}) {
  const text = LOCALES[locale];
  return `<div class="scroll-progress-track" aria-hidden="true" data-pagefind-ignore><div class="scroll-progress-beam"></div></div><header class="site-header" data-pagefind-ignore>
    <a class="wordmark" href="${localePath(locale, "/")}" aria-label="Luffy Liu ${text.home}"><img class="wordmark-avatar" src="/assets/luffy-avatar.png" width="38" height="38" alt="Luffy Liu"><span>Luffy Liu</span></a>
    <nav class="nav content-nav" aria-label="${text.contentNav}"><a href="${localePath(locale, "/")}"${active === "home" ? ' aria-current="page"' : ""}>${text.home}</a>${sectionLinks(locale, active)}<a class="nav-cmdk-trigger" href="${localePath(locale, "/blog/search/")}"${active === "search" ? ' aria-current="page"' : ""}>${iconSearch("ui-icon cmdk-trigger-icon")}<span>${text.search}</span><kbd class="cmdk-keycap" aria-hidden="true">⌘K</kbd></a>${githubButton(locale)}${languageSwitcher(locale, alternates)}${themeToggleButton(locale)}</nav>
  </header>${mobileContentNav(locale, active)}`;
}

const CONTACT_EMAIL = "luffyliux@gmail.com";

// Third column of the author card on original articles.
function authorInquiry(locale) {
  const ed = EDITORIAL_COPY[locale];
  const icon = (name, body) => `<svg class="${name}" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
  const envelope = icon("author-inquiry-mail", '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4.5 7 7.5 5.5L19.5 7"/>');
  const copy = icon("share-icon-link", '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>');
  const check = icon("share-icon-check", '<path d="M20 6 9 17l-5-5"/>');
  return `<div class="author-inquiry"><a class="author-inquiry-link" href="mailto:${CONTACT_EMAIL}">${envelope}<span><small>${escapeHtml(ed.inquiryLabel)}</small><span class="author-inquiry-address">${CONTACT_EMAIL}</span></span></a><button type="button" class="email-copy" data-copy-email="${CONTACT_EMAIL}" data-copied="false" data-copied-label="${escapeHtml(ed.emailCopied)}" aria-label="${escapeHtml(ed.copyEmail)}" title="${escapeHtml(ed.copyEmail)}"><span class="share-swap">${copy}${check}</span></button><span class="email-copy-status" role="status"></span></div>`;
}

// Orbital Thruster back-to-top launchpad, article and tutorial reading pages only.
// HUD templates: "{pct}" is the live reading percentage; " · " splits the accent head from the label.
const ORBITAL_COPY = {
  "zh-CN": { label: "回到页面顶部", idle: "{pct}% · 发射回顶", charge: "超载蓄力 · 松开升空", done: "100% ✓ · 完读升空" },
  "zh-TW": { label: "回到頁面頂部", idle: "{pct}% · 發射回頂", charge: "超載蓄力 · 鬆開升空", done: "100% ✓ · 完讀升空" },
  en: { label: "Back to top", idle: "{pct}% · Lift off", charge: "Overdrive · Release!", done: "100% ✓ · Mission complete" },
  ja: { label: "ページの先頭へ戻る", idle: "{pct}% · トップへ発射", charge: "フルチャージ · 発射！", done: "100% ✓ · 読了リフトオフ" },
  ko: { label: "맨 위로 이동", idle: "{pct}% · 맨 위로 발사", charge: "풀차지 · 발사!", done: "100% ✓ · 완독 리프트오프" },
  es: { label: "Volver arriba", idle: "{pct}% · Despegar arriba", charge: "Sobrecarga · ¡Soltar!", done: "100% ✓ · Lectura completa" }
};

function orbitalLaunchpad(locale) {
  const copy = ORBITAL_COPY[locale] || ORBITAL_COPY.en;
  const [head, tail] = copy.idle.replace("{pct}", "0").split(" · ");
  const stop = (offset, name) => `<stop offset="${offset}" class="orb-stop orb-${name}"/>`;
  const ring = `<svg class="orbital-ring" viewBox="0 0 54 54" aria-hidden="true" focusable="false"><defs>`
    + `<linearGradient id="orbital-arc-flow" gradientUnits="userSpaceOnUse" x1="27" y1="2" x2="27" y2="52">${stop(0, "g1")}${stop(0.5, "g2")}${stop(1, "g3")}</linearGradient>`
    + `<linearGradient id="orbital-arc-done" gradientUnits="userSpaceOnUse" x1="27" y1="2" x2="27" y2="52">${stop(0, "c1")}${stop(0.55, "c2")}${stop(1, "c3")}</linearGradient>`
    + `<linearGradient id="orbital-arc-flare" gradientUnits="userSpaceOnUse" x1="27" y1="2" x2="27" y2="52">${stop(0, "f1")}${stop(0.5, "f2")}${stop(1, "f3")}</linearGradient>`
    + `</defs><circle class="orbital-track" cx="27" cy="27" r="24"/><circle class="orbital-ticks" cx="27" cy="27" r="20.5" pathLength="72"/>`
    + `<g class="orbital-compass"><circle cx="27" cy="6.5" r="1.15"/><circle cx="47.5" cy="27" r="0.9"/><circle cx="27" cy="47.5" r="0.9"/><circle cx="6.5" cy="27" r="0.9"/></g>`
    + `<circle class="orbital-arc" cx="27" cy="27" r="24" pathLength="100" transform="rotate(-90 27 27)"/>`
    + `<path class="orbital-star" d="M27 -1.4C27.4 1.5 28.5 2.6 31.4 3C28.5 3.4 27.4 4.5 27 7.4C26.6 4.5 25.5 3.4 22.6 3C25.5 2.6 26.6 1.5 27 -1.4Z"/></svg>`;
  const ship = `<svg class="orbital-ship-svg" viewBox="0 0 32 40" aria-hidden="true" focusable="false"><defs>`
    + `<linearGradient id="orbital-wing" x1="0" y1="0" x2="0" y2="1">${stop(0, "w1")}${stop(1, "w2")}</linearGradient>`
    + `<radialGradient id="orbital-window" cx="0.38" cy="0.34" r="0.8">${stop(0, "p1")}${stop(1, "p2")}</radialGradient>`
    + `<linearGradient id="orbital-flame-hot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbeb"/><stop offset="0.38" stop-color="#fde047"/><stop offset="1" stop-color="#38bdf8"/></linearGradient>`
    + `<linearGradient id="orbital-flame-glow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdba74"/><stop offset="0.55" stop-color="#f97316"/><stop offset="1" stop-color="#f97316" stop-opacity="0"/></linearGradient>`
    + `</defs><g class="orbital-flame"><path class="orbital-flame-outer" d="M12.9 29.2C12.6 32.6 14.4 36.6 16 39.6C17.6 36.6 19.4 32.6 19.1 29.2Z"/><path class="orbital-flame-inner" d="M14.3 29.2C14.2 31.6 15.1 34 16 35.8C16.9 34 17.8 31.6 17.7 29.2Z"/></g>`
    + `<path class="orbital-wing" d="M10.4 16.4L4.3 25.2C3.8 26 4.3 27 5.3 27H10.4Z"/><path class="orbital-wing" d="M21.6 16.4L27.7 25.2C28.2 26 27.7 27 26.7 27H21.6Z"/>`
    + `<path class="orbital-nozzle" d="M12.4 26.6H19.6L18.7 29.4H13.3Z"/>`
    + `<path class="orbital-hull" d="M16 1.6C20.6 5.4 22.2 11.6 22.2 18.6V25C22.2 26.2 21.4 27 20.2 27H11.8C10.6 27 9.8 26.2 9.8 25V18.6C9.8 11.6 11.4 5.4 16 1.6Z"/>`
    + `<path class="orbital-nose" d="M16 1.6C18.4 3.6 20 6.3 20.9 9.2H11.1C12 6.3 13.6 3.6 16 1.6Z"/>`
    + `<rect class="orbital-band" x="9.8" y="21.4" width="12.4" height="1.3" rx="0.4"/>`
    + `<path class="orbital-fin" d="M16 23.6V28.6"/>`
    + `<circle class="orbital-window" cx="16" cy="14.4" r="3.3"/><ellipse class="orbital-glint" cx="14.9" cy="13.3" rx="1.15" ry="0.8" transform="rotate(-28 14.9 13.3)"/></svg>`;
  return `<div class="orbital-launchpad" data-orbital-launchpad data-pagefind-ignore data-visible="false" data-state="idle" data-hud="closed" data-armed="false" data-complete="false" data-overcharge="false" data-label-idle="${escapeHtml(copy.idle)}" data-label-charge="${escapeHtml(copy.charge)}" data-label-done="${escapeHtml(copy.done)}" inert>`
    + `<span class="orbital-hud" aria-hidden="true"><span class="orbital-hud-head">${escapeHtml(head)}</span><i class="orbital-hud-dot"></i><span class="orbital-hud-text">${escapeHtml(tail)}</span></span>`
    + `<span class="orbital-shockwave" aria-hidden="true"></span><span class="orbital-shockwave" aria-hidden="true"></span>`
    + `<button type="button" class="orbital-pad" aria-label="${escapeHtml(copy.label)}">${ring}<span class="orbital-ship-mag" aria-hidden="true"><span class="orbital-ship"><span class="orbital-plume"></span>${ship}</span></span></button>`
    + `<span class="orbital-sparks" aria-hidden="true"></span></div>`;
}

function siteFooter(locale) {
  const text = LOCALES[locale];
  const ed = EDITORIAL_COPY[locale];
  return `<footer class="footer shell" data-pagefind-ignore>
    <div class="footer-brand">
      <strong class="footer-name">© 2026 Luffy Liu</strong>
      <p class="footer-bio">${escapeHtml(ed.footerBio)}</p>
    </div>
    <nav class="footer-links" aria-label="Footer">
      <a href="${localePath(locale, "/")}">${text.home}</a>
      <a href="${localePath(locale, "/blog/")}">${text.blog}</a>
      <a href="${localePath(locale, "/tutorials/")}">${text.tutorials}</a>
      <a href="${aboutPath(locale)}">${escapeHtml(aboutCopy[locale].label)}</a>
      <a href="${localePath(locale, "/blog/search/")}">${text.search}</a>
      <a href="${feedPath(locale)}">RSS</a>
      <a href="/sitemap.xml">${escapeHtml(ed.sitemap)}</a>
      <a href="https://github.com/CarGod" target="_blank" rel="noreferrer">GitHub</a>
      <a class="footer-email" href="mailto:${CONTACT_EMAIL}">${escapeHtml(ed.footerInquiry)} · ${CONTACT_EMAIL}</a>
    </nav>
  </footer>`;
}

function baseHead({ title, description, canonical, locale = "zh-CN", alternates = {}, robots = "index, follow, max-image-preview:large", image = `${SITE_URL}/assets/og.png`, type = "website", author = "Luffy Liu", extra = "" }) {
  return `<meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#faf9f6">
  ${THEME_BOOT_SCRIPT}
  <meta name="robots" content="${robots}">
  <meta name="author" content="${escapeHtml(author)}">
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="canonical" href="${canonical}">
  ${hreflangLinks(alternates)}
  <link rel="alternate" type="application/rss+xml" title="Luffy Liu Blog RSS" href="${SITE_URL}${feedPath(locale)}">
  <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
  <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
  <meta property="og:type" content="${type}">
  <meta property="og:site_name" content="Luffy Liu">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${canonical}">
  ${ogLocaleTags(locale, Object.keys(alternates))}
  <meta property="og:image" content="${image}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:creator" content="@luffyliux">
  <meta name="twitter:title" content="${escapeHtml(title)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${image}">
  ${extra}
  <link rel="stylesheet" href="/assets/css/site.css?v=20261208-2">
  <link rel="stylesheet" href="/assets/css/content.css?v=20261208-2">
  <script type="module" src="/assets/js/motion.js"></script>
  <title>${escapeHtml(title)}</title>`.replace(/^ +$/gm, "");
}

function pagination(base, current, total, locale) {
  if (total <= 1) return "";
  const ed = EDITORIAL_COPY[locale];
  const links = [];
  if (current > 1) links.push(`<a class="inline-icon-link" rel="prev" href="${pageUrl(base, current - 1)}">${iconArrowLeft()}<span>${escapeHtml(ed.prevPage)}</span></a>`);
  links.push(`<span class="tnum">${escapeHtml(ed.pageOf.replace("{current}", String(current)).replace("{total}", String(total)))}</span>`);
  if (current < total) links.push(`<a class="inline-icon-link" rel="next" href="${pageUrl(base, current + 1)}"><span>${escapeHtml(ed.nextPage)}</span>${iconArrowRight()}</a>`);
  return `<nav class="pagination" aria-label="Pagination">${links.join("")}</nav>`;
}

function postCard(post, { featured = false } = {}) {
  const ed = EDITORIAL_COPY[post.locale];
  const readTime = formatReadingTime(post.locale, post.readingMinutes || 5);
  const badge = featured ? `<span class="card-badge">${escapeHtml(ed.leadBadge)}</span>` : "";
  const cover = post.coverUrl
    ? `<a class="card-cover-frame" href="${post.url}" tabindex="-1" aria-hidden="true"><img src="${post.coverUrl}" alt="" ${featured ? 'loading="eager" fetchpriority="high"' : 'loading="lazy" decoding="async"'}></a>`
    : "";
  return `<article class="content-card${featured ? " content-card-featured" : ""}${post.coverUrl ? " has-cover" : ""}">
    ${cover}
    <div class="content-card-body">
      <div class="card-meta-row">
        ${badge}
        <time class="tnum" datetime="${isoDateTime(post.published)}">${post.published}</time>
        <span class="meta-sep" aria-hidden="true">·</span>
        <span>${escapeHtml(post.tags[0].label)}</span>
        <span class="meta-sep" aria-hidden="true">·</span>
        <span class="tnum">${escapeHtml(readTime)}</span>
      </div>
      <h2><a href="${post.url}">${escapeHtml(post.title)}</a></h2>
      <p class="card-summary" title="${escapeHtml(post.description)}">${escapeHtml(post.description)}</p>
      <a class="card-link inline-icon-link" href="${post.url}"><span>${escapeHtml(ed.readEssay)}</span>${iconArrowRight()}</a>
    </div>
  </article>`;
}

function collectionJsonLd({ canonical, name, posts, locale }) {
  return `<script type="application/ld+json">${json({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${canonical}#page`,
        url: canonical,
        name,
        inLanguage: LOCALES[locale].html,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        author: { ...personRef },
        publisher: { ...personRef },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: posts.map((post, index) => ({ "@type": "ListItem", position: index + 1, url: post.absoluteUrl, name: post.title }))
        }
      },
      PERSON_LD
    ]
  })}</script>`;
}

function listPage({ title, heading, lede, canonical, posts, base, current, total, locale, alternates, eyebrow = "Blog · Notes from practice", section = "blog", robots }) {
  const pageTitle = current === 1 ? title : `${title} · ${current}`;
  const showFeaturedLead = section === "blog" && current === 1 && posts.length > 1 && Boolean(posts[0]?.coverUrl);
  const leadHtml = showFeaturedLead ? `<div class="listing-lead">${postCard(posts[0], { featured: true })}</div>` : "";
  const restPosts = showFeaturedLead ? posts.slice(1) : posts;
  const gridHtml = restPosts.length ? `<div class="content-grid">${restPosts.map((item) => postCard(item)).join("\n")}</div>` : "";
  const isSectionRoot = heading === LOCALES[locale][section];
  const crumbsHtml = isSectionRoot
    ? `<a href="${localePath(locale, "/")}">${LOCALES[locale].home}</a><span>/</span><span aria-current="page">${escapeHtml(heading)}</span>`
    : `<a href="${localePath(locale, "/")}">${LOCALES[locale].home}</a><span>/</span><a href="${localePath(locale, `/${section}/`)}">${LOCALES[locale][section]}</a><span>/</span><span aria-current="page">${escapeHtml(heading)}</span>`;
  return `<!doctype html>
<html lang="${LOCALES[locale].html}" data-theme="light"><head>
  ${baseHead({ title: pageTitle, description: lede, canonical, locale, alternates, ...(robots ? { robots } : {}) })}
  ${collectionJsonLd({ canonical, name: pageTitle, posts, locale })}
</head><body>
  <a class="skip-link" href="#main">${escapeHtml(TUTORIAL_COPY[locale].skip)}</a>
  ${siteHeader(locale, section, alternates)}
  <main id="main">
    <header class="content-header content-shell"><nav class="crumbs" aria-label="Breadcrumb">${crumbsHtml}</nav><p class="eyebrow">${escapeHtml(eyebrow)}</p><h1>${escapeHtml(heading)}</h1><p class="content-lede">${escapeHtml(lede)}</p><div class="content-actions"><a class="button button-quiet inline-icon-link" href="${localePath(locale, "/blog/search/")}">${iconSearch()}<span>${LOCALES[locale].search}</span></a><a class="button button-quiet inline-icon-link" href="${feedPath(locale)}">${iconRss()}<span>RSS</span></a></div></header>
    <section class="listing content-shell" aria-label="Posts">${leadHtml}${gridHtml}${pagination(base, current, total, locale)}</section>
  </main>
  ${siteFooter(locale)}
</body></html>\n`;
}

function tutorialGroups(tutorials) {
  const series = new Map();
  const standalone = [];
  for (const tutorial of tutorials) {
    if (!tutorial.series) standalone.push(tutorial);
    else if (!series.has(tutorial.series)) series.set(tutorial.series, tutorial.seriesArticles);
  }
  return [
    ...[...series].map(([key, articles]) => ({ type: "series", key, articles, lead: articles[0] })),
    ...standalone.map((tutorial) => ({ type: "standalone", key: tutorial.contentKey, articles: [tutorial], lead: tutorial }))
  ].sort((a, b) => b.lead.published.localeCompare(a.lead.published) || a.lead.title.localeCompare(b.lead.title));
}

function tutorialSeriesBlock(group, locale) {
  const copy = TUTORIAL_COPY[locale];
  const title = group.key === "prompt-engineering" ? copy.guide : group.lead.title;
  return `<article class="tutorial-series" data-series="${escapeHtml(group.key)}">
    <header class="tutorial-series-intro"><p class="card-label">${escapeHtml(copy.series)}</p><h2><a href="${group.lead.url}">${escapeHtml(title)}</a></h2><p>${escapeHtml(group.lead.description)}</p><a class="button button-primary inline-icon-link tutorial-start-btn" href="${group.lead.url}"><span>${escapeHtml(copy.start)}</span>${iconArrowRight()}</a></header>
    <div class="tutorial-series-chapters"><p class="series-count tnum">${escapeHtml(copy.chapters.replace("{count}", String(group.articles.length)))}</p><ol class="chapter-list">${group.articles.map((tutorial) => `<li><a href="${tutorial.url}"><span class="chapter-title">${escapeHtml(tutorial.title)}</span><span class="chapter-time tnum">${escapeHtml(formatReadingTime(locale, tutorial.readingMinutes || 4))}</span><span class="chapter-arrow" aria-hidden="true">${iconArrowRight()}</span></a></li>`).join("")}</ol></div>
  </article>`;
}

function tutorialListPage({ title, heading, lede, canonical, groups, base, current, total, locale, alternates }) {
  const pageTitle = current === 1 ? title : `${title} · ${current}`;
  const series = groups.filter((group) => group.type === "series");
  const standalone = groups.filter((group) => group.type === "standalone").map((group) => group.lead);
  const listed = groups.flatMap((group) => group.articles);
  return `<!doctype html>
<html lang="${LOCALES[locale].html}" data-theme="light"><head>
  ${baseHead({ title: pageTitle, description: lede, canonical, locale, alternates })}
  ${collectionJsonLd({ canonical, name: pageTitle, posts: listed, locale })}
</head><body>
  <a class="skip-link" href="#main">${escapeHtml(TUTORIAL_COPY[locale].skip)}</a>
  ${siteHeader(locale, "tutorials", alternates)}
  <main id="main">
    <header class="content-header content-shell"><nav class="crumbs" aria-label="Breadcrumb"><a href="${localePath(locale, "/")}">${LOCALES[locale].home}</a><span>/</span><span aria-current="page">${escapeHtml(heading)}</span></nav><p class="eyebrow">Tutorials · Learn by making</p><h1>${escapeHtml(heading)}</h1><p class="content-lede">${escapeHtml(lede)}</p></header>
    <section class="listing content-shell" aria-label="${escapeHtml(LOCALES[locale].tutorials)}">${series.map((group) => tutorialSeriesBlock(group, locale)).join("\n")}${standalone.length ? `<section class="standalone-tutorials"><h2>${escapeHtml(TUTORIAL_COPY[locale].standalone)}</h2><div class="content-grid">${standalone.map(postCard).join("\n")}</div></section>` : ""}${pagination(base, current, total, locale)}</section>
  </main>
  ${siteFooter(locale)}
</body></html>\n`;
}

function seriesNavigation(post) {
  if (!post.seriesArticles?.length) return { sidebar: "", footer: "" };
  const copy = TUTORIAL_COPY[post.locale];
  const seriesTitle = post.series === "prompt-engineering" ? copy.guide : post.seriesLead.title;
  const sidebar = `<nav class="series-toc" aria-label="${escapeHtml(copy.directory)}" data-pagefind-ignore><strong>${escapeHtml(seriesTitle)}</strong><ol>${post.seriesArticles.map((tutorial) => `<li${tutorial === post ? ' aria-current="page"' : ""}><a href="${tutorial.url}">${escapeHtml(tutorial.title)}</a></li>`).join("")}</ol></nav>`;
  const footer = `<nav class="series-pagination" aria-label="${escapeHtml(copy.directory)}" data-pagefind-ignore>${post.previousArticle ? `<a rel="prev" href="${post.previousArticle.url}"><span class="dossier-kicker">${iconArrowLeft()}<span>${escapeHtml(copy.previous)}</span></span><strong>${escapeHtml(post.previousArticle.title)}</strong></a>` : `<a href="${localePath(post.locale, "/tutorials/")}"><span class="dossier-kicker">${iconArrowLeft()}<span>${escapeHtml(copy.all)}</span></span><strong>${escapeHtml(LOCALES[post.locale].tutorials)}</strong></a>`}${post.nextArticle ? `<a rel="next" href="${post.nextArticle.url}"><span class="dossier-kicker"><span>${escapeHtml(copy.next)}</span>${iconArrowRight()}</span><strong>${escapeHtml(post.nextArticle.title)}</strong></a>` : `<a href="${post.seriesLead.url}"><span class="dossier-kicker"><span>${escapeHtml(copy.directory)}</span>${iconArrowRight()}</span><strong>${escapeHtml(seriesTitle)}</strong></a>`}</nav>`;
  return { sidebar, footer, seriesTitle };
}

function blogPostNavigation(post, siblingPosts = []) {
  if (post.section !== "blog" || siblingPosts.length < 2) return "";
  const ed = EDITORIAL_COPY[post.locale];
  const sisterSlug = post.slug === "ai-org-agent-platform"
    ? "enterprise-ai-four-stages"
    : post.slug === "enterprise-ai-four-stages"
      ? "ai-org-agent-platform"
      : null;
  const companion = sisterSlug ? siblingPosts.find((item) => item.slug === sisterSlug) : null;
  const idx = siblingPosts.indexOf(post);
  const newer = idx > 0 ? siblingPosts[idx - 1] : null;
  const older = idx >= 0 && idx < siblingPosts.length - 1 ? siblingPosts[idx + 1] : null;

  const companionHtml = companion
    ? `<a class="companion-dossier-card${companion.coverUrl ? " has-companion-cover" : ""}" href="${companion.url}">
        ${companion.coverUrl ? `<span class="companion-cover-preview" aria-hidden="true"><img src="${companion.coverUrl}" alt="" loading="lazy" decoding="async"></span>` : ""}
        <span class="companion-dossier-copy">
          <span class="companion-dossier-eyebrow">${escapeHtml(companion.slug === "enterprise-ai-four-stages" ? ed.eyebrowPart1 : ed.eyebrowPart2)}</span>
          <strong class="companion-dossier-title">${escapeHtml(companion.title)}</strong>
          <span class="companion-dossier-desc">${escapeHtml(companion.description)}</span>
          <span class="companion-dossier-cta inline-icon-link"><span>${escapeHtml(ed.readEssay)}</span>${iconArrowRight()}</span>
        </span>
      </a>`
    : "";

  const adjacentLinks = [];
  if (newer && newer !== companion) {
    adjacentLinks.push(`<a rel="prev" href="${newer.url}"><span class="dossier-kicker">${iconArrowLeft()}<span>${escapeHtml(ed.prevEssay)}</span></span><strong>${escapeHtml(newer.title)}</strong></a>`);
  }
  if (older && older !== companion) {
    adjacentLinks.push(`<a rel="next" href="${older.url}"><span class="dossier-kicker"><span>${escapeHtml(ed.nextEssay)}</span>${iconArrowRight()}</span><strong>${escapeHtml(older.title)}</strong></a>`);
  }
  const adjacentHtml = adjacentLinks.length ? `<div class="series-pagination">${adjacentLinks.join("")}</div>` : "";
  if (!companionHtml && !adjacentHtml) return "";
  return `<div class="post-dossier-wrap" data-pagefind-ignore>${companionHtml}${adjacentHtml}</div>`;
}

function enhanceProseHtml(rawHtml) {
  return rawHtml
    .replace(/<p><img src="([^"]+)" alt="([^"]*)"(?:\s+title="([^"]*)")?><\/p>/g, (_, src, alt, title) => {
      // A blank title (`![alt](src " ")`) keeps the alt text without printing a caption.
      const caption = title === undefined ? alt : title.trim();
      const titleAttr = caption && title ? ` title="${title}"` : "";
      return `<figure class="prose-figure"><div class="prose-figure-frame"><img src="${src}" alt="${alt}"${titleAttr} loading="lazy" decoding="async"><span class="figure-zoom-badge" aria-hidden="true" data-pagefind-ignore><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2h4v4M6 14H2v-4M14 2 9.5 6.5M2 14l4.5-4.5"/></svg></span></div>${caption ? `<figcaption data-pagefind-ignore>${caption}</figcaption>` : ""}</figure>`;
    })
    .replace(/<pre><code(?:\s+class="language-([a-zA-Z0-9_-]+)")?>([\s\S]*?)<\/code><\/pre>/g, (full, lang) => {
      const label = (lang || "code").toUpperCase();
      return `<div class="code-terminal"><div class="code-terminal-bar" data-pagefind-ignore><span class="code-terminal-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="code-terminal-lang">${escapeHtml(label)}</span><button class="code-copy-btn" type="button">Copy</button></div>${full}</div>`;
    })
    .replace(/<table>[\s\S]*?<\/table>/g, (table) => `<div class="prose-table-wrap">${table}</div>`);
}

function renderArticle(post, siblingPosts = []) {
  const headingIds = new Map();
  const slugger = (title) => {
    const base = slugify(title) || fallbackSlug(title, "section");
    const count = headingIds.get(base) || 0;
    headingIds.set(base, count + 1);
    return count ? `${base}-${count + 1}` : base;
  };
  const md = createMarkdownRenderer({ slugify: slugger });
  const markdown = post.body
    .replace(/(!\[[^\]]*\]\()assets\//g, `$1${post.mediaBase}/`)
    .replace(/\]\(\/(blog|tutorials)\//g, `](${LOCALES[post.locale].prefix}/$1/`);
  const tokens = md.parse(markdown, {});
  headingIds.clear();
  const headings = [];
  for (let index = 0; index < tokens.length; index++) {
    if (tokens[index].type === "heading_open" && tokens[index].tag === "h2") {
      const title = tokens[index + 1]?.content || "章节";
      headings.push({ title, id: slugger(title) });
    }
  }
  headingIds.clear();
  const body = enhanceProseHtml(md.render(markdown), post.locale);
  const coverAbsolute = post.coverUrl ? (post.coverUrl.startsWith("http") ? post.coverUrl : `${SITE_URL}${post.coverUrl}`) : null;
  const originalAuthor = post.original_author;
  const authorName = originalAuthor?.name || "Luffy Liu";
  const authorLd = originalAuthor ? { "@type": "Person", name: authorName, ...(originalAuthor.url ? { url: originalAuthor.url } : {}) } : { ...personRef };
  const sourceLabels = { "zh-CN": "原作者 · 原文", "zh-TW": "原作者 · 原文", en: "Original author · Original article", ja: "原著者 · 原文", ko: "원저자 · 원문", es: "Autor original · Artículo original" };
  const authorCard = originalAuthor
    ? `<div class="author-card" data-pagefind-ignore><div style="grid-column: 1 / -1"><strong>${originalAuthor.url ? `<a href="${escapeHtml(originalAuthor.url)}">${escapeHtml(authorName)}</a>` : escapeHtml(authorName)}</strong><p><a class="inline-icon-link" href="${escapeHtml(post.source_url)}"><span>${sourceLabels[post.locale]}</span>${iconArrowUpRight()}</a></p></div></div>`
    : `<div class="author-card" data-pagefind-ignore><img src="/assets/luffy-avatar.png" width="52" height="52" alt="Luffy Liu"><div><strong>Luffy Liu</strong><p>${escapeHtml(EDITORIAL_COPY[post.locale].founderRole)}</p></div>${authorInquiry(post.locale)}</div>`;
  const tags = post.tags.map((tag) => post.section === "blog" ? `<a href="${localePath(post.locale, `/blog/tags/${tag.id}/`)}" data-pagefind-filter="tag:${tag.id}" data-pagefind-meta="tag">${escapeHtml(tag.label)}</a>` : `<span data-pagefind-filter="tag:${tag.id}" data-pagefind-meta="tag">${escapeHtml(tag.label)}</span>`).join(" · ");
  const toc = headings.map((heading) => `<a href="#${escapeHtml(heading.id)}">${escapeHtml(heading.title)}</a>`).join("\n");
  const mobileToc = headings.length
    ? `<details class="mobile-toc-drawer" data-pagefind-ignore><summary><span>${escapeHtml(TUTORIAL_COPY[post.locale].toc)}</span></summary><nav aria-label="${escapeHtml(TUTORIAL_COPY[post.locale].toc)}">${toc}</nav></details>`
    : "";
  const switchAlternates = Object.fromEntries([...post.translations].map(([locale, translation]) => [locale, translation.absoluteUrl]));
  const alternates = indexableAlternates(post);
  const noindex = isNoindexRepublication(post);
  const seriesNav = seriesNavigation(post);
  const blogDossier = blogPostNavigation(post, siblingPosts);
  const readTime = formatReadingTime(post.locale, post.readingMinutes || 5);
  const shareBar = renderShareBar(post, { coverAbsolute });
  const breadcrumbItems = [
    { "@type": "ListItem", position: 1, name: LOCALES[post.locale].home, item: localeUrl(post.locale, "/") },
    { "@type": "ListItem", position: 2, name: LOCALES[post.locale][post.section], item: localeUrl(post.locale, `/${post.section}/`) }
  ];
  if (post.seriesLead && post !== post.seriesLead) breadcrumbItems.push({ "@type": "ListItem", position: 3, name: seriesNav.seriesTitle, item: post.seriesLead.absoluteUrl });
  breadcrumbItems.push({ "@type": "ListItem", position: breadcrumbItems.length + 1, name: post.title, item: post.absoluteUrl });
  const articleLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": post.section === "blog" ? "BlogPosting" : "TechArticle", "@id": `${post.absoluteUrl}#article`, url: post.absoluteUrl, mainEntityOfPage: post.absoluteUrl, headline: post.title, description: post.description, ...(coverAbsolute ? { image: coverAbsolute } : {}), datePublished: isoDateTime(post.published), dateModified: isoDateTime(post.updated), inLanguage: LOCALES[post.locale].html, author: authorLd, publisher: { ...personRef }, ...(post.source_url ? { isBasedOn: post.source_url } : {}), articleSection: post.tags[0].label, keywords: post.tags.map((tag) => tag.label) },
      { "@type": "BreadcrumbList", itemListElement: breadcrumbItems },
      PERSON_LD
    ]
  };
  const extra = `<meta property="article:published_time" content="${isoDateTime(post.published)}">
  <meta property="article:modified_time" content="${isoDateTime(post.updated)}">
  <meta property="article:author" content="${escapeHtml(authorName)}">
  ${post.tags.map((tag) => `<meta property="article:tag" content="${escapeHtml(tag.label)}">`).join("\n  ")}`;

  return `<!doctype html>
<html lang="${LOCALES[post.locale].html}" data-theme="light"><head>
  ${baseHead({ title: post.seoTitle || `${post.title} | Luffy Liu`, description: post.description, canonical: post.absoluteUrl, locale: post.locale, alternates, ...(noindex ? { robots: "noindex, follow" } : {}), ...(coverAbsolute ? { image: coverAbsolute } : {}), type: "article", author: authorName, extra })}
  <script type="application/ld+json">${json(articleLd)}</script>
</head><body>
  <a class="skip-link" href="#main">${escapeHtml(TUTORIAL_COPY[post.locale].skip)}</a>
  ${siteHeader(post.locale, post.section, switchAlternates)}
  <main id="main">
    <header class="content-header article-masthead content-shell">
      <div class="masthead-copy">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="${localePath(post.locale, "/")}">${LOCALES[post.locale].home}</a><span>/</span><a href="${localePath(post.locale, `/${post.section}/`)}">${LOCALES[post.locale][post.section]}</a>${post.seriesLead && post !== post.seriesLead ? `<span>/</span><a href="${post.seriesLead.url}">${escapeHtml(seriesNav.seriesTitle)}</a>` : ""}<span>/</span><span aria-current="page">${escapeHtml(post.title)}</span></nav>
        <p class="eyebrow">${escapeHtml(post.series ? seriesNav.seriesTitle : `${LOCALES[post.locale][post.section]} · ${post.tags[0].label}`)}</p>
        <h1 data-pagefind-meta="title">${escapeHtml(post.title)}</h1>
        <p class="content-lede" data-pagefind-meta="description">${escapeHtml(post.description)}</p>
        <div class="content-meta"><span>${escapeHtml(authorName)}</span><time class="tnum" datetime="${isoDateTime(post.published)}" data-pagefind-meta="date" data-pagefind-sort="date">${post.published}</time><span class="tnum">${escapeHtml(readTime)}</span>${post.section === "blog" ? `<a class="meta-year-filter" href="${localePath(post.locale, `/blog/archive/${post.year}/`)}" data-pagefind-filter="year:${post.year}">${post.year}</a>` : `<span class="meta-year-filter" data-pagefind-filter="year:${post.year}">${post.year}</span>`}<span>${tags}</span>${post.series ? `<span class="meta-year-filter" data-pagefind-filter="series:${escapeHtml(post.series)}" data-pagefind-meta="series">${escapeHtml(seriesNav.seriesTitle)}</span>` : ""}</div>
      </div>
      ${post.coverUrl ? `<figure class="article-cover"><img src="${post.coverUrl}" alt="${escapeHtml(post.cover_alt || post.title)}" fetchpriority="high"></figure>` : ""}
    </header>
    <div class="content-layout content-shell${!toc && !seriesNav.sidebar ? " content-layout-single" : ""}">
      <div class="content-main">
        ${mobileToc}
        <article class="prose" data-pagefind-body data-pagefind-filter="section:${post.section}">${body}${shareBar}${seriesNav.footer}${blogDossier}${authorCard}</article>
      </div>
      ${toc || seriesNav.sidebar ? `<aside class="content-sidebar" data-pagefind-ignore>${seriesNav.sidebar}${toc ? `<nav class="content-toc" aria-label="${escapeHtml(TUTORIAL_COPY[post.locale].toc)}"><strong>${escapeHtml(TUTORIAL_COPY[post.locale].toc)}</strong>${toc}</nav>` : ""}</aside>` : ""}
    </div>
  </main>
  ${orbitalLaunchpad(post.locale)}
  ${siteFooter(post.locale)}
  ${toc ? '<script type="module" src="/assets/js/toc.js"></script>' : ""}
</body></html>\n`;
}

function searchPage(locale, tags, years, alternates, fallbackTags, fallbackYears) {
  const copy = { ...SEARCH_COPY[locale], ...SEARCH_EXTRA_COPY[locale] };
  const canonical = localeUrl(locale, "/blog/search/");
  const searchConfig = { prompt: copy.prompt, loading: copy.loading, loadingMore: copy.loadingMore, none: copy.none, error: copy.error, summary: copy.summary, read: copy.read, blogType: copy.blogType, tutorialType: copy.tutorialType, untitled: copy.untitled, loadMore: copy.loadMore };
  return `<!doctype html>
<html lang="${LOCALES[locale].html}" data-theme="light"><head>
  ${baseHead({ title: `${copy.title} | Luffy Liu`, description: copy.lede, canonical, locale, alternates, robots: "noindex, follow" })}
</head><body>
  <a class="skip-link" href="#blog-search-input">${copy.skip}</a>${siteHeader(locale, "search", alternates)}
  <main id="main"><header class="content-header content-shell search-header"><nav class="crumbs" aria-label="Breadcrumb"><a href="${localePath(locale, "/")}">${LOCALES[locale].home}</a><span>/</span><span aria-current="page">${copy.title}</span></nav><p class="eyebrow">${copy.eyebrow}</p><h1>${copy.title}</h1><p class="content-lede">${copy.lede}</p></header>
    <section class="search-shell content-shell" aria-label="${copy.sectionLabel}">
      <div class="search-panel"><form id="blog-search-form" class="search-form" role="search" method="get" action="${localePath(locale, "/blog/search/")}" aria-label="${copy.formLabel}" aria-describedby="blog-search-status">
        <div class="search-primary"><label class="search-label" for="blog-search-input">${copy.keyword}</label><div class="search-row"><input id="blog-search-input" name="q" type="search" autocomplete="off" spellcheck="false" enterkeyhint="search" aria-controls="blog-search-results" placeholder="${copy.placeholder}"><button class="button button-primary search-submit" type="submit">${copy.submit}</button></div></div>
        <fieldset class="search-filters"><legend>${copy.filters}</legend><div class="search-filter-grid"><label for="blog-search-type"><span>${copy.type}</span><select id="blog-search-type" name="type"><option value="">${copy.allTypes}</option><option value="blog">${copy.blogType}</option><option value="tutorials">${copy.tutorialType}</option></select></label><label for="blog-search-tag"><span>${copy.tag}</span><select id="blog-search-tag" name="tag"><option value="">${copy.all}</option>${tags.map((tag) => `<option value="${tag.id}">${escapeHtml(tag.label)}</option>`).join("")}</select></label><label for="blog-search-year"><span>${copy.year}</span><select id="blog-search-year" name="year"><option value="">${copy.all}</option>${years.map((year) => `<option value="${year}">${year}</option>`).join("")}</select></label><label for="blog-search-sort"><span>${copy.sort}</span><select id="blog-search-sort" name="sort"><option value="relevance">${copy.relevance}</option><option value="newest">${copy.newest}</option><option value="oldest">${copy.oldest}</option></select></label><button class="search-reset" type="reset">${copy.clear}</button></div></fieldset>
      </form></div>
      <div class="search-output"><p id="blog-search-status" class="search-status" data-state="initial" aria-live="polite" aria-atomic="true" tabindex="-1">${copy.prompt}</p><div id="blog-search-results" class="search-results" aria-label="${copy.resultsLabel}"></div><div class="search-more-row"><button id="blog-search-more" class="button button-quiet search-more" type="button" hidden>${copy.loadMore}</button></div></div>
      <noscript><div class="search-noscript"><p>${copy.noScript}</p><ul><li><a href="${localePath(locale, "/blog/")}">${copy.browseBlog}</a></li><li><a href="${localePath(locale, "/tutorials/")}">${copy.browseTutorials}</a></li>${fallbackTags.map((tag) => `<li><a href="${localePath(locale, `/blog/tags/${tag.id}/`)}">${copy.browseTags} · ${escapeHtml(tag.label)}</a></li>`).join("")}${fallbackYears.map((year) => `<li><a href="${localePath(locale, `/blog/archive/${year}/`)}">${copy.browseArchive} · ${year}</a></li>`).join("")}</ul></div></noscript>
    </section>
  </main>${siteFooter(locale)}
  <script type="application/json" id="blog-search-config">${json(searchConfig)}</script>
  <script type="module" src="/assets/js/search.js"></script>
</body></html>\n`;
}

function fanfanPath(locale) {
  return ["zh-CN", "zh-TW"].includes(locale) ? "/fanfan-cards/" : "/en/fanfan-cards/";
}

function fanfanHomeCard(locale, content, number = "02") {
  const productPath = fanfanPath(locale);
  return `<article class="work-bento-card work-bento-featured fanfan-home">
  <div class="work-bento-body">
    <div class="work-bento-head">
      <img class="work-bento-icon" src="/assets/fanfan/icon-128.png" width="48" height="48" alt="${escapeHtml(content.work.productName)}">
      <div class="work-bento-title-wrap">
        <span class="work-bento-type"><span class="tnum">${number}</span> · ${escapeHtml(content.work.productType)}</span>
        <h3><a class="work-card-primary-hit" href="${productPath}">${escapeHtml(content.work.productName)}</a></h3>
      </div>
    </div>
    <p class="work-bento-summary work-bento-summary-featured" title="${escapeHtml(content.work.summary)}">${escapeHtml(content.work.summary)}</p>
    <div class="work-meta">${content.work.features.map((feature) => `<span>${escapeHtml(feature)}</span>`).join("")}</div>
    <p class="work-data-note">${escapeHtml(content.work.dataNote)}</p>
    <div class="work-bento-links">
      <a class="work-link-primary" href="${productPath}"><span>${escapeHtml(content.work.primaryCta)}</span>${iconArrowRight()}</a>
      <a class="work-link-secondary" href="https://chromewebstore.google.com/detail/ejhmidlnfffkpolnaiflfaojgfbngjba" target="_blank" rel="noreferrer"><span>${escapeHtml(content.work.storeCta)}</span>${iconArrowUpRight()}</a>
      <a class="work-link-secondary" href="https://github.com/CarGod/fanfan-cards" target="_blank" rel="noreferrer"><span>${escapeHtml(content.work.sourceCta)}</span>${iconArrowUpRight()}</a>
    </div>
  </div>
  <div class="work-bento-stage fanfan-bento-stage">
    <img src="/assets/fanfan/fanfan-mode.png" width="1280" height="800" loading="lazy" decoding="async" alt="${escapeHtml(content.work.productName)}">
  </div>
</article>`;
}

function entryHome(locale, content, alternates, localizedPosts = [], localizedTutorials = []) {
  const text = LOCALES[locale];
  const ed = EDITORIAL_COPY[locale];
  const tcopy = TUTORIAL_COPY[locale];
  const canonical = localeUrl(locale, "/");
  const localizedPrefix = LOCALES[locale].prefix;
  const homeGraph = [
    ...(locale === "zh-CN" ? [{ "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: "Luffy Liu", inLanguage: Object.values(LOCALES).map((item) => item.html) }] : []),
    { "@type": "WebPage", "@id": `${canonical}#webpage`, url: canonical, name: content.seo.title, description: content.seo.description, inLanguage: text.html, isPartOf: { "@id": `${SITE_URL}/#website` }, about: { "@id": `${SITE_URL}/#person` } },
    PERSON_LD,
    LAYQ_LD
  ];
  const homeLd = { "@context": "https://schema.org", "@graph": homeGraph };
  const homeHeader = siteHeader(locale, "home", alternates);

  const part2 = localizedPosts.find((p) => p.slug === "ai-org-agent-platform");
  const part1 = localizedPosts.find((p) => p.slug === "enterprise-ai-four-stages");
  const featuredEssays = part2 && part1 ? [part2, part1] : localizedPosts.slice(0, 2);
  const moreEssays = localizedPosts.filter((p) => !featuredEssays.includes(p)).slice(0, 3);

  const featuredEssaysHtml = featuredEssays.map((post) => {
    const sisterLabel = post.slug === "ai-org-agent-platform"
      ? ed.sisterPart2
      : post.slug === "enterprise-ai-four-stages"
        ? ed.sisterPart1
        : post.tags[0]?.label || text.blog;
    const readTime = formatReadingTime(locale, post.readingMinutes || 8);
    return `<article class="essay-feature-card">
      ${post.coverUrl ? `<a class="card-cover-frame" href="${post.url}" tabindex="-1" aria-hidden="true"><img src="${post.coverUrl}" width="1410" height="600" alt="${escapeHtml(post.cover_alt || post.title)}" loading="lazy" decoding="async"></a>` : ""}
      <div class="essay-feature-body">
        <div class="card-meta-row">
          <span class="card-badge">${escapeHtml(sisterLabel)}</span>
          <time class="tnum" datetime="${isoDateTime(post.published)}">${post.published}</time>
          <span class="meta-sep" aria-hidden="true">·</span>
          <span class="tnum">${escapeHtml(readTime)}</span>
        </div>
        <h3><a href="${post.url}">${escapeHtml(post.title)}</a></h3>
        <p class="card-summary" title="${escapeHtml(post.description)}">${escapeHtml(post.description)}</p>
        <a class="card-link inline-icon-link" href="${post.url}"><span>${escapeHtml(ed.readEssay)}</span>${iconArrowRight()}</a>
      </div>
    </article>`;
  }).join("");

  const moreEssaysHtml = moreEssays.length
    ? `<div class="more-essays-strip" aria-label="${escapeHtml(ed.moreEssays)}">
        ${moreEssays.map((post) => `<a class="more-essay-item" href="${post.url}">
          <div class="more-essay-meta"><time class="tnum" datetime="${isoDateTime(post.published)}">${post.published}</time><span class="meta-sep" aria-hidden="true">·</span><span class="tnum">${escapeHtml(formatReadingTime(locale, post.readingMinutes || 6))}</span></div>
          <strong>${escapeHtml(post.title)}</strong>
          <span class="more-essay-cta inline-icon-link"><span>${escapeHtml(ed.readEssay)}</span>${iconArrowRight()}</span>
        </a>`).join("")}
      </div>`
    : "";

  const promptChapters = localizedTutorials
    .filter((t) => t.series === "prompt-engineering")
    .sort((a, b) => Number(a.order || 99) - Number(b.order || 99) || a.slug.localeCompare(b.slug));
  const tutorialLeadUrl = promptChapters[0]?.url || `${localizedPrefix}/tutorials/prompt-engineering/`;
  const tutorialsIndexHtml = promptChapters.length
    ? `<ol class="home-chapter-grid">${promptChapters.map((chapter, idx) => `<li><a href="${chapter.url}"><span class="home-chapter-num tnum">${String(idx + 1).padStart(2, "0")}</span><span class="home-chapter-title">${escapeHtml(chapter.title)}</span>${iconArrowRight("ui-icon home-chapter-icon")}</a></li>`).join("")}</ol>`
    : "";

  const mailSvg = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4.5 7 7.5 5.5L19.5 7"/></svg>`;

  return `<!doctype html>
<html lang="${text.html}" data-theme="light"><head>
  ${baseHead({ title: content.seo.title, description: content.seo.description, canonical, locale, alternates })}
  <link rel="stylesheet" href="/assets/css/homepage.css?v=20261208-2">
  <script type="application/ld+json">${json(homeLd)}</script>
</head><body>
  <a class="skip-link" href="#main">${escapeHtml(tcopy.skip)}</a>${homeHeader}
  <main id="main">
    <div id="top" class="hero-shell">
      <div class="hero-stage-bg" aria-hidden="true"><div class="hero-aurora"></div><canvas class="hero-constellation"></canvas></div>
      <section class="home-hero shell" aria-labelledby="home-title">
        <div class="home-hero-copy">
          <p class="eyebrow"><span class="status-dot"></span><span>${escapeHtml(content.hero.eyebrow)}</span></p>
          <h1 id="home-title"><span class="hero-shimmer-text">${escapeHtml(content.hero.quote)}</span></h1>
          <p class="quote-author">— ${escapeHtml(content.hero.quoteAuthor)}</p>
          <p class="home-hero-lede">${escapeHtml(content.hero.lede)}</p>
          <div class="hero-actions">
            <a class="button button-primary inline-icon-link" href="${localizedPrefix}/blog/"><span>${escapeHtml(content.hero.secondaryCta)}</span>${iconArrowRight()}</a>
            <a class="button button-quiet inline-icon-link" href="#work"><span>${escapeHtml(content.hero.primaryCta)}</span>${iconArrowRight()}</a>
          </div>
        </div>
        <div class="hero-ledger-stage">
          <aside class="hero-ledger holo-card" data-holo-card data-stub="bottom" aria-label="${escapeHtml(content.recent.title)}">
            <div class="holo-layers" aria-hidden="true">
              <div class="holo-foil"><div class="holo-rainbow"></div></div>
              <div class="holo-glint"><div class="holo-band"></div></div>
            </div>
            <div class="holo-stamp" data-holo-stamp aria-hidden="true"></div>
            <div class="hud-topbar">
              <span class="hud-status"><span class="hud-led" aria-hidden="true"></span><span>ONLINE · COLLECTIBLE PASS</span></span>
              <span class="hud-clock tnum" data-hud-clock>UTC+8 · LIVE</span>
            </div>
            ${renderHeroProfileAuthor(locale)}
            <div class="ledger-head">
              <span class="section-kicker">${escapeHtml(content.recent.eyebrow)}</span>
              <h2>${escapeHtml(content.recent.title)}</h2>
            </div>
            <ol class="ledger-list">
              ${content.recent.items.map((item, idx) => `<li><span class="ledger-idx tnum">${String(idx + 1).padStart(2, "0")}</span><div><strong>${escapeHtml(item.title)}</strong><p>${escapeHtml(item.description)}</p></div><span class="hud-glyph" aria-hidden="true">${hudGlyph(idx)}</span></li>`).join("")}
            </ol>
            <div class="holo-perf" aria-hidden="true"></div>
            <div class="holo-stub">
              <a class="ledger-colophon inline-icon-link" href="https://github.com/CarGod?achievement=mars-2020-contributor&amp;tab=achievements" target="_blank" rel="noreferrer"><span>${escapeHtml(content.recent.openSourceLink)}</span>${iconArrowUpRight()}</a>
            </div>
          </aside>
        </div>
      </section>
    </div>

    <section class="section shell home-essays" id="essays">
      <div class="section-split-head">
        <div>
          <p class="section-kicker">${escapeHtml(ed.sisterKicker)}</p>
          <h2>${escapeHtml(content.content.title)}</h2>
        </div>
        <a class="section-head-link inline-icon-link" href="${localizedPrefix}/blog/"><span>${escapeHtml(ed.allEssays)}</span>${iconArrowRight()}</a>
      </div>
      ${featuredEssaysHtml ? `<div class="featured-essays-grid">${featuredEssaysHtml}</div>` : ""}
      ${moreEssaysHtml}
    </section>

    <section class="section shell selected-work" id="work">
      <div class="section-split-head">
        <div>
          <p class="section-kicker">${escapeHtml(content.work.eyebrow)}</p>
          <h2>${escapeHtml(content.work.title)}</h2>
        </div>
        <a class="section-head-link inline-icon-link" href="${localePath(locale, "/works/")}"><span>${escapeHtml(ed.allWorks)}</span>${iconArrowRight()}</a>
      </div>
      <div class="work-bento-grid">
        ${layqHomeCard(locale)}
        ${fanfanHomeCard(locale, content)}
        ${promoStyleHomeCard(locale)}
        <div class="work-bento-pair">
          ${councilHomeCard(locale)}
          ${videoHomeCard(locale)}
        </div>
      </div>
    </section>

    <section class="section shell home-tutorials" id="tutorials">
      <div class="home-tutorial-volume">
        <div class="home-tutorial-intro">
          <p class="section-kicker">${escapeHtml(ed.tutorialsEyebrow)}</p>
          <h2><a href="${tutorialLeadUrl}">${escapeHtml(content.content.tutorialTitle)}</a></h2>
          <p>${escapeHtml(content.content.tutorialDescription)}</p>
          <div class="home-tutorial-actions">
            <a class="work-link-primary" href="${tutorialLeadUrl}"><span>${escapeHtml(tcopy.start)}</span>${iconArrowRight()}</a>
            <a class="work-link-secondary" href="${localizedPrefix}/tutorials/"><span>${escapeHtml(content.content.tutorialsCta)}</span>${iconArrowRight()}</a>
          </div>
        </div>
        <div class="home-tutorial-chapters">
          ${tutorialsIndexHtml}
        </div>
      </div>
    </section>

    <section class="section shell about" id="about">
      <div class="about-index">/ ${escapeHtml(content.about.label).toUpperCase()}</div>
      <div class="about-copy">
        <h2>${escapeHtml(content.about.headline)}</h2>
        <div class="practice-lines">${content.about.items.map((item, index) => `<div><span class="tnum">${String(index + 1).padStart(2, "0")}</span><strong>${escapeHtml(item.title)}</strong><p>${escapeHtml(item.description)}</p></div>`).join("")}</div>
      </div>
    </section>

    <section class="contact shell" id="contact">
      <div class="contact-copy">
        <p class="section-kicker">${escapeHtml(content.contact.eyebrow)}</p>
        <h2>${escapeHtml(content.contact.headline)}</h2>
        <p class="contact-sub">${escapeHtml(ed.contactLead)}</p>
      </div>
      <div class="contact-row">
        <a class="contact-link" href="mailto:luffyliux@gmail.com" aria-label="${escapeHtml(ed.sendEmail)}">
          ${mailSvg}
          <span><small>${escapeHtml(ed.contactEmailLabel)}</small>luffyliux@gmail.com</span>
          ${iconArrowUpRight("ui-icon contact-arrow")}
        </a>
        <a class="contact-link" href="https://x.com/luffyliux" target="_blank" rel="noreferrer" aria-label="${escapeHtml(ed.followX)}">
          <img class="brand-icon" src="/assets/icons/x-mark.svg" width="18" height="18" alt="">
          <span><small>X</small>@luffyliux</span>
          ${iconArrowUpRight("ui-icon contact-arrow")}
        </a>
        <a class="contact-link" href="https://github.com/CarGod" target="_blank" rel="noreferrer" aria-label="${escapeHtml(GITHUB_LABELS[locale])}">
          <img class="brand-icon" src="/assets/icons/github-mark.svg" width="18" height="18" alt="">
          <span><small>GitHub</small>CarGod</span>
          ${iconArrowUpRight("ui-icon contact-arrow")}
        </a>
      </div>
    </section>
  </main>${siteFooter(locale)}
</body></html>\n`;
}

function renderWorks(locale, content, alternates) {
  const canonical = alternates[locale];
  const text = LOCALES[locale];
  const { title, description, names } = worksMeta(locale);
  const guidePath = localePath(locale, "/tutorials/prompt-engineering/");
  const cards = [
    layqHomeCard(locale), promoStyleHomeCard(locale, "02"), fanfanHomeCard(locale, content, "03"),
    videoHomeCard(locale, "04"), councilHomeCard(locale, "05")
  ];
  const links = [
    layqPath(locale), promoStylePath(locale), fanfanPath(locale),
    videoPath(locale), councilPath(locale), guidePath
  ];
  const listId = `${canonical}#list`;
  const graph = [
    {
      "@type": "CollectionPage", "@id": `${canonical}#page`, url: canonical,
      name: title, description, inLanguage: text.html,
      isPartOf: { "@id": `${SITE_URL}/#website` }, author: personRef, publisher: personRef,
      mainEntity: { "@id": listId }, breadcrumb: { "@id": `${canonical}#breadcrumb` }
    },
    {
      "@type": "ItemList", "@id": listId, numberOfItems: links.length,
      itemListElement: links.map((link, index) => ({
        "@type": "ListItem", position: index + 1, name: names[index], url: new URL(link, SITE_URL).href
      }))
    },
    {
      "@type": "BreadcrumbList", "@id": `${canonical}#breadcrumb`, itemListElement: [
        { "@type": "ListItem", position: 1, name: text.home, item: localeUrl(locale) },
        { "@type": "ListItem", position: 2, name: text.works, item: canonical }
      ]
    },
    PERSON_LD
  ];
  return `<!doctype html>
<html lang="${text.html}" data-theme="light"><head>
  ${baseHead({ title, description, canonical, locale, alternates })}
  <link rel="stylesheet" href="/assets/css/homepage.css">
  <link rel="stylesheet" href="/assets/css/works.css">
  <script type="module" src="/assets/js/works.js"></script>
  <script type="application/ld+json">${json({ "@context": "https://schema.org", "@graph": graph })}</script>
</head><body>
  <a class="skip-link" href="#main">${escapeHtml(TUTORIAL_COPY[locale].skip)}</a>
  ${siteHeader(locale, "works", alternates)}
  ${worksPage(locale, cards, guidePath)}
  ${siteFooter(locale)}
</body></html>\n`;
}

function tutorialEntryDescription(locale) {
  const descriptions = {
    "zh-CN": "面向真实工作场景的 AI 与提示工程教程。",
    "zh-TW": "面向真實工作情境的 AI 與提示工程教學。",
    en: "Practical AI and prompt engineering tutorials for real workflows.",
    ja: "実際のワークフローに役立つ AI とプロンプトエンジニアリングのチュートリアル。",
    ko: "실제 워크플로를 위한 AI 및 프롬프트 엔지니어링 튜토리얼입니다.",
    es: "Tutoriales prácticos de IA e ingeniería de prompts para flujos de trabajo reales."
  };
  return descriptions[locale];
}

function tutorialEntry(locale, alternates) {
  const text = LOCALES[locale];
  const canonical = localeUrl(locale, "/tutorials/");
  const description = tutorialEntryDescription(locale);
  return `<!doctype html>
<html lang="${text.html}"><head>${baseHead({ title: `${text.tutorials} | Luffy Liu`, description, canonical, locale, alternates })}</head><body><a class="skip-link" href="#main">Skip</a>${siteHeader(locale, "tutorials", alternates)}<main id="main"><header class="content-header content-shell"><p class="eyebrow">Tutorials · Learn by making</p><h1>${text.tutorials}</h1><p class="content-lede">${description}</p></header><section class="listing content-shell"><p class="listing-intro">Localized tutorials are published only after their translation has been reviewed. The language switch always remains available.</p></section></main>${siteFooter(locale)}</body></html>\n`;
}

function renderSupport() {
  const head = baseHead({
    title: "应用技术支持 | Luffy Liu",
    description: "Luffy Liu 独立应用的中英文技术支持、常见问题与联系方式。",
    canonical: `${SITE_URL}/support/`,
    robots: "noindex, follow"
  });
  return `<!doctype html>
<html lang="zh-CN" data-theme="light"><head>
  ${head}
</head><body id="top">
  <a class="skip-link" href="#main">跳至正文</a>
  ${siteHeader("zh-CN", "", { "zh-CN": "/support/" })}
  <main id="main" class="support-shell">
    <h1>应用技术支持 <span lang="en">App Support</span></h1>
    <p>遇到问题或想提建议，欢迎直接给我写信。</p>
    <p lang="en">Email me for help with an app or to share feedback.</p>
    <a class="support-email" href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}${iconArrowUpRight()}</a>
    <section>
      <h2>常见问题 <span lang="en">FAQ</span></h2>
      <h3>遇到应用闪退怎么办？</h3>
      <p>请先更新到最新版本。如果问题仍然存在，请通过邮件发送设备型号、系统版本和问题发生前的操作步骤。</p>
      <p lang="en">If the app crashes, update it to the latest version. If it still crashes, email me your device model, operating system version, and the steps that led to the crash.</p>
      <h3>如何申请退款？</h3>
      <p>iOS 应用退款由 Apple 管理，请在 App Store 购买记录中申请。</p>
      <p lang="en">Apple manages iOS app refunds. Please request a refund through your App Store purchase history.</p>
    </section>
  </main>
  ${siteFooter("zh-CN")}
</body></html>\n`;
}

async function copyStatic() {
  for (const entry of STATIC_ENTRIES) {
    const source = path.join(ROOT, entry);
    if (!await exists(source)) continue;
    await fs.cp(source, path.join(OUT, entry), { recursive: true, force: true });
  }
}

async function copyContentAssets(articles) {
  const copied = new Set();
  for (const article of articles) {
    const key = `${article.section}:${article.contentKey}`;
    if (!article.localMedia || copied.has(key)) continue;
    const assets = path.join(article.sourceDir, "assets");
    const mediaKey = article.contentKey.slice(article.contentKey.indexOf(".") + 1);
    if (await exists(assets)) await fs.cp(assets, path.join(OUT, "assets", article.section, mediaKey), { recursive: true, force: true });
    copied.add(key);
  }
}

function sitemapUrl(loc, lastmod, image) {
  return `<url><loc>${escapeXml(loc)}</loc><lastmod>${lastmod}</lastmod>${image ? `<image:image><image:loc>${escapeXml(image)}</image:loc></image:image>` : ""}</url>`;
}

async function writeSitemaps(articles, generatedPages) {
  const records = [
    ...generatedPages,
    ...articles.map((article) => ({
      url: article.url,
      lastmod: article.updated,
      locale: article.locale,
      section: article.section,
      indexable: !isNoindexRepublication(article),
      image: article.coverUrl ? (article.coverUrl.startsWith("http") ? article.coverUrl : `${SITE_URL}${article.coverUrl}`) : null
    }))
  ].filter((record) => record.indexable !== false);
  const unique = new Map();
  for (const record of records) unique.set(record.url, record);
  const grouped = new Map();
  for (const record of [...unique.values()].sort((a, b) => a.url.localeCompare(b.url))) {
    const key = `${record.locale}:${record.section}`;
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(record);
  }
  const refs = [];
  for (const [key, recordsForShard] of [...grouped].sort(([a], [b]) => a.localeCompare(b))) {
    const [locale, section] = key.split(":");
    const localeSlug = locale.toLowerCase();
    for (const [index, shard] of chunks(recordsForShard, SITEMAP_SIZE).entries()) {
      const filename = `sitemaps/sitemap-${localeSlug}-${section}-${index + 1}.xml`;
      const urls = shard.map((record) => sitemapUrl(`${SITE_URL}${record.url}`, record.lastmod, record.image));
      await write(filename, `<?xml version="1.0" encoding="utf-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join("\n")}\n</urlset>\n`);
      refs.push(`<sitemap><loc>${SITE_URL}/${filename}</loc><lastmod>${shard.map((record) => record.lastmod).sort().at(-1)}</lastmod></sitemap>`);
    }
  }
  await write("sitemap.xml", `<?xml version="1.0" encoding="utf-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${refs.join("\n")}\n</sitemapindex>\n`);
}

async function writeRss(locale, posts) {
  const items = posts.slice(0, RSS_SIZE).map((post) => `<item><title>${escapeXml(post.title)}</title><link>${post.absoluteUrl}</link><guid isPermaLink="true">${post.absoluteUrl}</guid><pubDate>${new Date(`${post.published}T00:00:00+08:00`).toUTCString()}</pubDate>${post.original_author ? `<dc:creator>${escapeXml(post.original_author.name)}</dc:creator>` : `<author>luffyliux@gmail.com (Luffy Liu)</author>`}${post.tags.map((tag) => `<category>${escapeXml(tag.label)}</category>`).join("")}<description>${escapeXml(post.description)}</description></item>`).join("\n");
  const last = posts[0]?.updated || "2026-08-30";
  const relative = feedPath(locale).slice(1);
  await write(relative, `<?xml version="1.0" encoding="utf-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/"><channel><title>${escapeXml(COPY[locale].blogTitle)} | Luffy Liu</title><link>${localeUrl(locale, "/blog/")}</link><description>${escapeXml(COPY[locale].blogLede)}</description><language>${LOCALES[locale].html}</language><lastBuildDate>${new Date(`${last}T00:00:00+08:00`).toUTCString()}</lastBuildDate><atom:link href="${SITE_URL}${feedPath(locale)}" rel="self" type="application/rss+xml"/>${items}</channel></rss>\n`);
}

async function enforceSizeBudget() {
  let total = 0;
  const walk = async (directory) => {
    for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
      const target = path.join(directory, entry.name);
      if (entry.isDirectory()) await walk(target);
      else if (entry.isFile()) {
        const size = (await fs.stat(target)).size;
        total += size;
        if (/\.(?:avif|gif|jpe?g|png|webp)$/i.test(entry.name) && size > WARN_IMAGE_BYTES) {
          console.warn(`WARN: large image ${(size / 1024 / 1024).toFixed(2)} MiB: ${path.relative(OUT, target)}`);
        }
      }
    }
  };
  await walk(OUT);
  const mib = total / 1024 / 1024;
  if (total > MAX_SITE_BYTES) throw new Error(`Generated site is ${mib.toFixed(2)} MiB; hard limit is 850 MiB.`);
  if (total > WARN_SITE_BYTES) console.warn(`WARN: generated site is ${mib.toFixed(2)} MiB; warning threshold is 750 MiB.`);
  else console.log(`Generated site size before Pagefind: ${mib.toFixed(2)} MiB.`);
}

async function build() {
  await fs.rm(OUT, { recursive: true, force: true });
  if (process.argv.includes("--clean-only")) return;
  await fs.mkdir(OUT, { recursive: true });
  if (process.env.SKIP_STATIC !== "1") await copyStatic();
  const posts = await loadCollection("blog", BLOG_CONTENT);
  const tutorials = await loadCollection("tutorials", TUTORIAL_CONTENT);
  attachTutorialSeries(tutorials);
  const homes = await loadHomeContent();
  const articles = [...posts, ...tutorials];
  await copyContentAssets(articles);
  const syncRootStatic = process.env.SKIP_STATIC !== "1" && OUT === path.join(ROOT, "_site");
  const support = renderSupport();
  await write("support/index.html", support);
  if (syncRootStatic) await fs.writeFile(path.join(ROOT, "support/index.html"), support);

  const localeCodes = Object.keys(LOCALES);
  const generatedPages = [];
  const worksAlternates = Object.fromEntries(localeCodes.map(code => [code, localeUrl(code, "/works/")]));
  for (const locale of localeCodes) {
    const url = localePath(locale, "/works/");
    await write(`${url.slice(1)}index.html`, renderWorks(locale, homes.get(locale), worksAlternates));
    generatedPages.push({ url, lastmod: "2026-12-18", locale, section: "products" });
  }
  const aboutAlts = aboutAlternates();
  for (const locale of localeCodes) {
    const url = aboutPath(locale);
    const { title, description } = aboutCopy[locale];
    const head = baseHead({ title, description, canonical: aboutAlts[locale], locale, alternates: aboutAlts });
    await write(`${url.slice(1)}index.html`, renderAbout({
      locale, homeContent: homes.get(locale), head, header: siteHeader(locale, "about", aboutAlts), footer: siteFooter(locale)
    }));
    generatedPages.push({ url, lastmod: "2026-12-25", locale, section: "about" });
  }
  const alternates = layqAlternates();
  for (const locale of localeCodes) {
    const url = layqPath(locale);
    const { title, description } = layqCopy[locale];
    const head = baseHead({ title, description, canonical: alternates[locale], locale, alternates });
    await write(`${url.slice(1)}index.html`, renderLayq({
      locale, head, header: siteHeader(locale, "works", alternates), footer: siteFooter(locale)
    }));
    generatedPages.push({ url, lastmod: "2026-12-25", locale, section: "products" });
  }
  for (const locale of ["zh-CN", "en"]) {
    for (const slug of ["/fanfan-cards/", "/fanfan-cards/privacy/"]) {
      generatedPages.push({ url: localePath(locale, slug), lastmod: "2026-12-18", locale, section: "products" });
    }
    const url = videoPath(locale);
    const { title, description } = videoCopy[locale];
    const head = baseHead({ title, description, canonical: `${SITE_URL}${url}`, locale, alternates: videoAlternates });
    await write(`${url.slice(1)}index.html`, renderVideo({
      locale, head, header: siteHeader(locale, "works", { ...worksAlternates, ...videoAlternates }), footer: siteFooter(locale)
    }));
    generatedPages.push({ url, lastmod: "2026-12-18", locale, section: "products" });
  }
  for (const locale of Object.keys(councilLocales)) {
    const url = councilPath(locale);
    await write(`${url.slice(1)}index.html`, renderCouncil({ locale, header: siteHeader(locale, "works", councilAlternates()), footer: siteFooter(locale) }));
    generatedPages.push({ url, lastmod: "2026-12-18", locale, section: "products" });
    for (const method of localizedCouncil(locale).methods) {
      const url = councilPath(locale, method.id);
      await write(`${url.slice(1)}index.html`, renderMethodCard(method, { locale, header: siteHeader(locale, "works", councilAlternates(method.id)), footer: siteFooter(locale) }));
      generatedPages.push({ url, lastmod: "2026-09-22", locale, section: "products" });
    }
  }

  const byLocale = new Map(localeCodes.map((locale) => [locale, posts.filter((post) => post.locale === locale)]));
  const tutorialsByLocale = new Map(localeCodes.map((locale) => [locale, tutorials.filter((article) => article.locale === locale)]));
  const homeAlternates = Object.fromEntries(localeCodes.map((locale) => [locale, localeUrl(locale, "/")]));
  // Every home showcases all products, including products with only two translations.
  const productDates = generatedPages.filter(page => page.section === "products").map(page => page.lastmod);
  for (const locale of localeCodes) {
    const url = localePath(locale, "/");
    const homeHtml = entryHome(locale, homes.get(locale), homeAlternates, byLocale.get(locale) || [], tutorialsByLocale.get(locale) || []);
    const outRel = url === "/" ? "index.html" : path.join(url.slice(1), "index.html");
    await write(outRel, homeHtml);
    if (syncRootStatic && (locale === "zh-CN" || locale === "en")) {
      await fs.writeFile(path.join(ROOT, outRel), homeHtml);
    }
    const articleDates = articles.filter(article => article.locale === locale).map(article => article.updated);
    const lastmod = [...articleDates, ...productDates].sort().at(-1);
    generatedPages.push({ url, lastmod, locale, section: "home" });
  }
  for (const article of articles) {
    await write(path.join(article.url.slice(1), "index.html"), renderArticle(article, byLocale.get(article.locale) || []));
  }

  const tutorialPageSets = new Map([...tutorialsByLocale].map(([locale, localized]) => [locale, chunks(tutorialGroups(localized), PAGE_SIZE)]));
  for (const locale of localeCodes) {
    const pages = tutorialPageSets.get(locale);
    for (let index = 0; index < pages.length; index++) {
      const number = index + 1;
      const base = localePath(locale, "/tutorials/");
      const url = pageUrl(base, number);
      const alternates = Object.fromEntries(localeCodes.filter((code) => tutorialPageSets.get(code).length >= number).map((code) => [code, `${SITE_URL}${pageUrl(localePath(code, "/tutorials/"), number)}`]));
      await write(path.join(url.slice(1), "index.html"), tutorialListPage({ title: TUTORIAL_TITLES[locale], heading: LOCALES[locale].tutorials, lede: tutorialEntryDescription(locale), canonical: `${SITE_URL}${url}`, groups: pages[index], base, current: number, total: pages.length, locale, alternates }));
      generatedPages.push({ url, lastmod: tutorialsByLocale.get(locale)[0]?.updated || "2026-08-30", locale, section: "tutorials" });
    }
  }

  const mainPageSets = new Map([...byLocale].map(([locale, localized]) => [locale, chunks(localized, PAGE_SIZE)]));
  for (const locale of localeCodes) {
    const pages = mainPageSets.get(locale);
    for (let index = 0; index < pages.length; index++) {
      const number = index + 1;
      const base = localePath(locale, "/blog/");
      const url = pageUrl(base, number);
      const alternates = Object.fromEntries(localeCodes.filter((code) => mainPageSets.get(code).length >= number).map((code) => [code, `${SITE_URL}${pageUrl(localePath(code, "/blog/"), number)}`]));
      await write(path.join(url.slice(1), "index.html"), listPage({ title: `${COPY[locale].blogTitle} | Luffy Liu`, heading: number === 1 ? LOCALES[locale].blog : `${LOCALES[locale].blog} · ${number}`, lede: COPY[locale].blogLede, canonical: `${SITE_URL}${url}`, posts: pages[index], base, current: number, total: pages.length, locale, alternates }));
      generatedPages.push({ url, lastmod: byLocale.get(locale)[0]?.updated || "2026-08-30", locale, section: "blog" });
    }
  }

  const tagSets = new Map();
  for (const locale of localeCodes) {
    for (const post of byLocale.get(locale)) for (const tag of post.tags) {
      const key = `${locale}:${tag.id}`;
      if (!tagSets.has(key)) tagSets.set(key, { locale, tag, posts: [] });
      tagSets.get(key).posts.push(post);
    }
  }
  for (const { locale, tag, posts: tagged } of [...tagSets.values()].sort((a, b) => `${a.locale}:${a.tag.id}`.localeCompare(`${b.locale}:${b.tag.id}`))) {
    const pages = chunks(tagged, PAGE_SIZE);
    for (let index = 0; index < pages.length; index++) {
      const number = index + 1; const base = localePath(locale, `/blog/tags/${tag.id}/`); const url = pageUrl(base, number);
      const alternates = {};
      for (const code of localeCodes) {
        const peer = tagSets.get(`${code}:${tag.id}`); if (peer && chunks(peer.posts, PAGE_SIZE).length >= number) alternates[code] = `${SITE_URL}${pageUrl(localePath(code, `/blog/tags/${tag.id}/`), number)}`;
      }
      const indexable = tagged.length >= 3;
      await write(path.join(url.slice(1), "index.html"), listPage({ title: `${COPY[locale].tag}: ${tag.label} | Luffy Liu`, heading: `${COPY[locale].tag} · ${tag.label}`, lede: `${tag.label} · ${COPY[locale].blogLede}`, canonical: `${SITE_URL}${url}`, posts: pages[index], base, current: number, total: pages.length, locale, alternates, eyebrow: "Blog tag", robots: indexable ? undefined : "noindex, follow" }));
      generatedPages.push({ url, lastmod: tagged[0].updated, locale, section: "blog-tags", indexable });
    }
  }

  const archiveSets = new Map();
  for (const locale of localeCodes) for (const post of byLocale.get(locale)) {
    const key = `${locale}:${post.year}`; if (!archiveSets.has(key)) archiveSets.set(key, { locale, year: post.year, posts: [] }); archiveSets.get(key).posts.push(post);
  }
  for (const { locale, year, posts: archived } of [...archiveSets.values()].sort((a, b) => `${a.locale}:${b.year}`.localeCompare(`${b.locale}:${a.year}`))) {
    const pages = chunks(archived, PAGE_SIZE);
    for (let index = 0; index < pages.length; index++) {
      const number = index + 1; const base = localePath(locale, `/blog/archive/${year}/`); const url = pageUrl(base, number);
      const alternates = {};
      for (const code of localeCodes) { const peer = archiveSets.get(`${code}:${year}`); if (peer && chunks(peer.posts, PAGE_SIZE).length >= number) alternates[code] = `${SITE_URL}${pageUrl(localePath(code, `/blog/archive/${year}/`), number)}`; }
      await write(path.join(url.slice(1), "index.html"), listPage({ title: `${year} · ${LOCALES[locale].archive} | Luffy Liu`, heading: `${year} · ${LOCALES[locale].archive}`, lede: COPY[locale].blogLede, canonical: `${SITE_URL}${url}`, posts: pages[index], base, current: number, total: pages.length, locale, alternates, eyebrow: "Blog archive" }));
      generatedPages.push({ url, lastmod: archived[0].updated, locale, section: "blog-archive" });
    }
  }

  const searchAlternates = Object.fromEntries(localeCodes.map((locale) => [locale, localeUrl(locale, "/blog/search/")]));
  for (const locale of localeCodes) {
    const localized = byLocale.get(locale);
    const searchable = articles.filter((article) => article.locale === locale);
    const tagMap = new Map(); for (const article of searchable) for (const tag of article.tags) tagMap.set(tag.id, tag);
    const tags = [...tagMap.values()].sort((a, b) => a.label.localeCompare(b.label, locale));
    const years = [...new Set(searchable.map((article) => article.year))].sort().reverse();
    const fallbackTagMap = new Map(); for (const article of localized) for (const tag of article.tags) fallbackTagMap.set(tag.id, tag);
    const fallbackTags = [...fallbackTagMap.values()].sort((a, b) => a.label.localeCompare(b.label, locale));
    const fallbackYears = [...new Set(localized.map((article) => article.year))].sort().reverse();
    const url = localePath(locale, "/blog/search/");
    await write(path.join(url.slice(1), "index.html"), searchPage(locale, tags, years, searchAlternates, fallbackTags, fallbackYears));
    generatedPages.push({ url, lastmod: searchable[0]?.updated || "2026-08-30", locale, section: "blog-search", indexable: false });
    await writeRss(locale, localized);
  }
  const llmsArticles = articles.filter((article) => !isNoindexRepublication(article));
  await write("llms.txt", renderLlms("en", llmsArticles));
  await write("llms-zh.txt", renderLlms("zh-CN", llmsArticles));
  await write("llms-full.txt", renderLlmsFull(llmsArticles));
  await writeSitemaps(articles, generatedPages);
  await ensurePersonGraph(OUT);
  await fingerprintStylesheets(OUT);
  await optimizeImages(OUT);
  await enforceSizeBudget();
  console.log(`Built ${posts.length} blog post(s), ${tutorials.length} tutorial(s), ${generatedPages.length} collection/search page(s) into ${path.relative(ROOT, OUT)}.`);
}

await build();
