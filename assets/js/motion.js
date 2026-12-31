(() => {
  const docEl = document.documentElement;
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const prefersReducedMotion = () => reducedMotionQuery.matches;

  // Reference-counted zero-jitter scroll lock (Δx === 0.00px under persistent scrollbars)
  let scrollLockDepth = 0;
  const lockPageScroll = () => {
    const root = document.documentElement;
    if (scrollLockDepth++ > 0) return;
    const beforeBodyW = document.body.getBoundingClientRect().width;
    const fixedBarW = Math.max(0, window.innerWidth - beforeBodyW);
    root.dataset.scrollLocked = "true";
    const afterBodyW = document.body.getBoundingClientRect().width;
    const layoutDelta = Math.max(0, afterBodyW - beforeBodyW);
    root.style.setProperty("--scrollbar-comp", `${layoutDelta.toFixed(2)}px`);
    root.style.setProperty("--fixed-scrollbar-comp", `${fixedBarW.toFixed(2)}px`);
  };
  const unlockPageScroll = () => {
    if (scrollLockDepth <= 0 || --scrollLockDepth > 0) return;
    const root = document.documentElement;
    delete root.dataset.scrollLocked;
    root.style.removeProperty("--scrollbar-comp");
    root.style.removeProperty("--fixed-scrollbar-comp");
  };

  const rawLang = (docEl.getAttribute("lang") || "zh-CN").trim();
  const detectLocale = () => {
    const lower = rawLang.toLowerCase();
    if (lower.startsWith("zh-tw") || lower.startsWith("zh-hant")) return "zh-TW";
    if (lower.startsWith("zh")) return "zh-CN";
    if (lower.startsWith("ja")) return "ja";
    if (lower.startsWith("ko")) return "ko";
    if (lower.startsWith("es")) return "es";
    return "en";
  };
  const locale = detectLocale();
  const LOCALE_PREFIX = {
    "zh-CN": "",
    "zh-TW": "/zh-tw",
    en: "/en",
    ja: "/ja",
    ko: "/ko",
    es: "/es"
  }[locale] || "";

  const UI_STRINGS = {
    "zh-CN": {
      cmdkPlaceholder: "输入关键词实时检索全站文章，或选择快捷指令…",
      groupQuick: "快捷指令 · Quick Actions",
      groupEssays: "深度专题 · AI 型组织上下篇",
      groupWork: "代表作品 · Selected Work",
      groupResults: "实时检索结果 · Pagefind",
      toggleTheme: "切换曜石暗黑 / 温润纸白主题",
      toggleThemeSub: "触发圆形水波纹 View Transition 全屏光学换肤",
      badgeAction: "THEME",
      badgeEssay: "ESSAY",
      badgeWork: "WORK",
      badgeTutorial: "GUIDE",
      badgeBlog: "BLOG",
      part2Title: "如何构建AI型组织的底层Agent平台？",
      part2Sub: "AI 型组织上下篇（下）· 四层平台架构与治理边界",
      part1Title: "如何构建AI型组织？",
      part1Sub: "AI 型组织上下篇（上）· 组织演进路线图",
      work0Title: "01 · LayQ",
      work0Sub: "230 个精选 UI 微交互与动效组件 · 源码一键复制与 AI Agent Skill",
      work1Title: "02 · 翻翻词卡 (FanFan Cards)",
      work1Sub: "Chrome 英语阅读扩展 · 收藏词高亮、语境解释与双语字幕",
      work2Title: "03 · 宣传片风格灵感库",
      work2Sub: "8 大类、26 套风格配方与 HyperFrames Agent Skill",
      work3Title: "04 · 产品顾问团 (Product Advisory Council)",
      work3Sub: "18 位产品与 AI 顾问视角 · 255 张可翻转思维方法卡",
      work4Title: "05 · Luffy 视频下载 (Video Downloader)",
      work4Sub: "Chrome / Edge 视频嗅探下载与本地 Agent MCP 调用",
      guideTitle: "提示工程系统指南 (Prompt Engineering)",
      guideSub: "9 章实战方法论 · 从第一轮对话到复杂任务拆解",
      fullSearchTitle: "打开完整高级搜索与标签筛选页",
      fullSearchSub: "按类型、标签、年份与排序方式精细检索",
      searching: "正在检索光学索引…",
      noResults: "未找到匹配内容，试试 Agent、Copilot、Prompt 或治理。",
      hintMove: "移动",
      hintOpen: "执行",
      hintClose: "关闭",
      copied: "✓ 已复制",
      copyFailed: "没能自动复制，请长按下面的内容手动复制",
      copy: "Copy",
      zoomHint: "滚轮或点击切换放大 · ESC 关闭",
      zoomIn: "放大 1.8×",
      zoomReset: "适应屏幕",
      close: "关闭"
    },
    "zh-TW": {
      cmdkPlaceholder: "輸入關鍵字即時檢索全站文章，或選擇快捷指令…",
      groupQuick: "快捷指令 · Quick Actions",
      groupEssays: "深度專題 · AI 型組織上下篇",
      groupWork: "代表作品 · Selected Work",
      groupResults: "即時檢索結果 · Pagefind",
      toggleTheme: "切換曜石暗黑 / 溫潤紙白主題",
      toggleThemeSub: "觸發圓形水波紋 View Transition 全螢幕換膚",
      badgeAction: "THEME",
      badgeEssay: "ESSAY",
      badgeWork: "WORK",
      badgeTutorial: "GUIDE",
      badgeBlog: "BLOG",
      part2Title: "如何構建AI型組織的底層Agent平台？",
      part2Sub: "AI 型組織上下篇（下）· 四層平台架構與治理邊界",
      part1Title: "如何構建AI型組織？",
      part1Sub: "AI 型組織上下篇（上）· 組織演進路線圖",
      work0Title: "01 · LayQ",
      work0Sub: "230 個精選 UI 微互動與動效元件 · 原始碼一鍵複製與 AI Agent Skill",
      work1Title: "02 · 翻翻詞卡 (FanFan Cards)",
      work1Sub: "Chrome 英語閱讀擴充功能 · 收藏詞高亮與雙語字幕",
      work2Title: "03 · 宣傳片風格靈感庫",
      work2Sub: "8 大類、26 套風格配方與 HyperFrames Agent Skill",
      work3Title: "04 · 產品顧問團 (Product Advisory Council)",
      work3Sub: "18 位產品與 AI 顧問視角 · 255 張方法卡",
      work4Title: "05 · Luffy 影片下載 (Video Downloader)",
      work4Sub: "Chrome / Edge 影片探索下載與本機 MCP 呼叫",
      guideTitle: "提示工程系統指南 (Prompt Engineering)",
      guideSub: "9 章實戰方法論 · 建立可落地的 AI 工作流",
      fullSearchTitle: "開啟完整進階搜尋與標籤篩選頁",
      fullSearchSub: "依類型、標籤、年份與排序方式檢索",
      searching: "正在檢索索引…",
      noResults: "找不到相符內容，試試 Agent、Copilot 或 Prompt。",
      hintMove: "移動",
      hintOpen: "執行",
      hintClose: "關閉",
      copied: "✓ 已複製",
      copyFailed: "無法自動複製，請長按下方內容手動複製",
      copy: "Copy",
      zoomHint: "滾輪或點擊切換放大 · ESC 關閉",
      zoomIn: "放大 1.8×",
      zoomReset: "適應畫面",
      close: "關閉"
    },
    en: {
      cmdkPlaceholder: "Search essays & tutorials in real time, or run a command…",
      groupQuick: "Quick Commands",
      groupEssays: "Featured Series · AI-Native Organization",
      groupWork: "Selected Work",
      groupResults: "Live Search Results · Pagefind",
      toggleTheme: "Toggle Obsidian Dark / Archival Light Theme",
      toggleThemeSub: "Circular water-ripple View Transition across viewport",
      badgeAction: "THEME",
      badgeEssay: "ESSAY",
      badgeWork: "WORK",
      badgeTutorial: "GUIDE",
      badgeBlog: "BLOG",
      part2Title: "How to Build the Agent Platform Behind an AI-Native Organization?",
      part2Sub: "Part II · Four-layer Agent architecture & governance boundaries",
      part1Title: "How to Build an AI-Native Organization?",
      part1Sub: "Part I · From Chatbot and Copilot to autonomous Agents",
      work0Title: "01 · LayQ",
      work0Sub: "230 curated UI micro-interactions & motion components · One-click copy & AI Skill",
      work1Title: "02 · FanFan Cards",
      work1Sub: "Local-first Chrome English reading companion & bilingual captions",
      work2Title: "03 · Promo Style Library",
      work2Sub: "26 recipes in 8 categories and a HyperFrames Agent Skill",
      work3Title: "04 · Product Advisory Council",
      work3Sub: "18 product & AI perspectives with 255 mental-model cards",
      work4Title: "05 · Luffy Video Downloader",
      work4Sub: "Browser video discovery, HLS merge & local Agent MCP bridge",
      guideTitle: "Prompt Engineering Practical Guide",
      guideSub: "9-chapter curriculum for reliable AI workflows",
      fullSearchTitle: "Open Full Search & Tag Filter Console",
      fullSearchSub: "Filter by content type, tag, year, and sort order",
      searching: "Querying optical index…",
      noResults: "No matching documents. Try Agent, Copilot, governance, or prompt.",
      hintMove: "Navigate",
      hintOpen: "Select",
      hintClose: "Close",
      copied: "✓ Copied",
      copyFailed: "Couldn't copy automatically. Press and hold the text below to copy it.",
      copy: "Copy",
      zoomHint: "Click or scroll to zoom · ESC to close",
      zoomIn: "Zoom 1.8×",
      zoomReset: "Fit view",
      close: "Close"
    },
    ja: {
      cmdkPlaceholder: "記事・チュートリアルをリアルタイム検索、またはコマンドを選択…",
      groupQuick: "クイックコマンド",
      groupEssays: "特集・AI型組織 前後編",
      groupWork: "代表プロダクト · Selected Work",
      groupResults: "リアルタイム検索結果 · Pagefind",
      toggleTheme: "ダーク（黒曜石）/ ライト（和紙）テーマ切替",
      toggleThemeSub: "クリック位置から広がる円形リップル View Transition",
      badgeAction: "THEME",
      badgeEssay: "ESSAY",
      badgeWork: "WORK",
      badgeTutorial: "GUIDE",
      badgeBlog: "BLOG",
      part2Title: "AI型組織を支える基盤Agentプラットフォームをどう構築するか？",
      part2Sub: "後編 · 4層アーキテクチャとガバナンス境界",
      part1Title: "AI型組織をどう構築するか？",
      part1Sub: "前編 · 企業AI導入の進化ロードマップ",
      work0Title: "01 · LayQ",
      work0Sub: "230 厳選UIマイクロインタラクション＆モーション集 · AI Agent Skill 連携",
      work1Title: "02 · FanFan Cards（翻翻詞卡）",
      work1Sub: "Chrome 英語リーディング拡張・AI文脈解説と二言語字幕",
      work2Title: "03 · Promo Style Library",
      work2Sub: "8 カテゴリ・26 種のスタイルと HyperFrames Agent Skill",
      work3Title: "04 · プロダクト顧問団 (Product Advisory Council)",
      work3Sub: "18の視点と255の思考メソッドカード",
      work4Title: "05 · Luffy 動画ダウンローダー",
      work4Sub: "MP4 / HLS 保存とローカル Agent MCP 連携",
      guideTitle: "プロンプトエンジニアリング実践ガイド",
      guideSub: "全9章の体系的チュートリアル",
      fullSearchTitle: "詳細検索・タグ絞り込みページを開く",
      fullSearchSub: "種別・タグ・年・並び順で検索",
      searching: "インデックスを検索中…",
      noResults: "一致する記事が見つかりません。Agent や Prompt をお試しください。",
      hintMove: "移動",
      hintOpen: "決定",
      hintClose: "閉じる",
      copied: "✓ コピー済",
      copyFailed: "自動コピーできませんでした。下の文字を長押ししてコピーしてください",
      copy: "Copy",
      zoomHint: "クリックで拡大切替 · ESC で閉じる",
      zoomIn: "1.8× 拡大",
      zoomReset: "全体表示",
      close: "閉じる"
    },
    ko: {
      cmdkPlaceholder: "블로그 및 튜토리얼 실시간 검색 또는 빠른 명령 실행…",
      groupQuick: "빠른 명령 · Quick Actions",
      groupEssays: "특집 · AI 조직 2부작",
      groupWork: "대표 작업물 · Selected Work",
      groupResults: "실시간 검색 결과 · Pagefind",
      toggleTheme: "옵시디언 다크 / 아카이브 라이트 테마 전환",
      toggleThemeSub: "원형 물결 View Transition 테마 애니메이션",
      badgeAction: "THEME",
      badgeEssay: "ESSAY",
      badgeWork: "WORK",
      badgeTutorial: "GUIDE",
      badgeBlog: "BLOG",
      part2Title: "AI형 조직의 기반 Agent 플랫폼은 어떻게 구축할까?",
      part2Sub: "2부 · 4계층 플랫폼 아키텍처와 거버넌스",
      part1Title: "AI형 조직은 어떻게 구축할까?",
      part1Sub: "1부 · 기업 AI 역량 진화 로드맵",
      work0Title: "01 · LayQ",
      work0Sub: "230 엄선된 UI 마이크로 인터랙션·모션 컴포넌트 · 원클릭 복사 및 AI Skill",
      work1Title: "02 · FanFan Cards",
      work1Sub: "Chrome 영어 읽기 확장 · 문맥 해설 및 이중 자막",
      work2Title: "03 · Promo Style Library",
      work2Sub: "8개 카테고리의 스타일 레시피 26개와 HyperFrames Agent Skill",
      work3Title: "04 · 제품 자문단 (Product Advisory Council)",
      work3Sub: "18가지 제품·AI 관점과 255장의 방법론 카드",
      work4Title: "05 · Luffy 동영상 다운로더",
      work4Sub: "브라우저 비디오 저장 및 로컬 Agent MCP 연동",
      guideTitle: "프롬프트 엔지니어링 실전 가이드",
      guideSub: "9장 구성의 실무 AI 워크플로 커리큘럼",
      fullSearchTitle: "전체 검색 및 태그 필터 페이지 열기",
      fullSearchSub: "유형, 태그, 연도별 상세 검색",
      searching: "인덱스 검색 중…",
      noResults: "일치하는 결과가 없습니다. Agent 또는 Prompt로 검색해 보세요.",
      hintMove: "이동",
      hintOpen: "선택",
      hintClose: "닫기",
      copied: "✓ 복사됨",
      copyFailed: "자동 복사에 실패했습니다. 아래 내용을 길게 눌러 복사하세요",
      copy: "Copy",
      zoomHint: "클릭하여 확대/축소 · ESC 닫기",
      zoomIn: "1.8× 확대",
      zoomReset: "화면 맞춤",
      close: "닫기"
    },
    es: {
      cmdkPlaceholder: "Busca artículos y tutoriales en tiempo real o ejecuta un comando…",
      groupQuick: "Comandos rápidos",
      groupEssays: "Serie destacada · Organización IA",
      groupWork: "Proyectos seleccionados",
      groupResults: "Resultados en vivo · Pagefind",
      toggleTheme: "Cambiar tema Oscuro Obsidiana / Claro Papel",
      toggleThemeSub: "Transición circular View Transition en pantalla completa",
      badgeAction: "THEME",
      badgeEssay: "ESSAY",
      badgeWork: "WORK",
      badgeTutorial: "GUIDE",
      badgeBlog: "BLOG",
      part2Title: "¿Cómo construir la plataforma de Agents de una organización impulsada por IA?",
      part2Sub: "Parte II · Arquitectura de cuatro capas y gobernanza",
      part1Title: "¿Cómo construir una organización impulsada por IA?",
      part1Sub: "Parte I · Del Chatbot y Copilot a los Agentes",
      work0Title: "01 · LayQ",
      work0Sub: "230 componentes UI animados · Copia en un clic e integración AI Skill",
      work1Title: "02 · FanFan Cards",
      work1Sub: "Extensión Chrome de lectura en inglés y subtítulos bilingües",
      work2Title: "03 · Promo Style Library",
      work2Sub: "26 recetas en 8 categorías y una Skill para HyperFrames",
      work3Title: "04 · Consejo de Producto (Product Advisory Council)",
      work3Sub: "18 perspectivas de producto e IA con 255 tarjetas",
      work4Title: "05 · Luffy Video Downloader",
      work4Sub: "Descarga MP4 / HLS y puente local MCP para Agentes",
      guideTitle: "Guía práctica de ingeniería de prompts",
      guideSub: "Curso de 9 capítulos para flujos reales con IA",
      fullSearchTitle: "Abrir página completa de búsqueda y filtros",
      fullSearchSub: "Filtrar por tipo, etiqueta, año y orden",
      searching: "Buscando en el índice…",
      noResults: "Sin resultados. Prueba con Agent, Copilot o Prompt.",
      hintMove: "Mover",
      hintOpen: "Abrir",
      hintClose: "Cerrar",
      copied: "✓ Copiado",
      copyFailed: "No se pudo copiar. Mantén pulsado el texto de abajo para copiarlo.",
      copy: "Copy",
      zoomHint: "Clic para ampliar · ESC para cerrar",
      zoomIn: "Zoom 1.8×",
      zoomReset: "Ajustar",
      close: "Cerrar"
    }
  };
  const t = UI_STRINGS[locale] || UI_STRINGS.en;

  /* ========================================================================
     1. Top 2px Laser Reading & Scroll Progress Beam
     ======================================================================== */
  let progressTrack = document.querySelector(".scroll-progress-track");
  if (!progressTrack) {
    progressTrack = document.createElement("div");
    progressTrack.className = "scroll-progress-track";
    progressTrack.setAttribute("aria-hidden", "true");
    progressTrack.innerHTML = '<div class="scroll-progress-beam"></div>';
    document.body.prepend(progressTrack);
  }
  const progressBeam = progressTrack.querySelector(".scroll-progress-beam");
  let scrollTicking = false;
  const updateScrollProgress = () => {
    scrollTicking = false;
    if (!progressBeam) return;
    const max = Math.max(1, docEl.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0.035, window.scrollY / max));
    progressBeam.style.setProperty("--scroll-progress", ratio.toFixed(4));
  };
  updateScrollProgress();
  window.addEventListener("scroll", () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateScrollProgress);
    }
  }, { passive: true });
  window.addEventListener("resize", updateScrollProgress, { passive: true });

  /* ========================================================================
     2. Circular Water-Ripple View Transition Theme Toggle
     ======================================================================== */
  const syncThemeMeta = (theme) => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) return;
    const canvas = getComputedStyle(document.body).getPropertyValue("--theme-canvas").trim();
    meta.setAttribute("content", canvas || (theme === "dark" ? "#141412" : "#ffffff"));
  };

  const setThemeImmediate = (next) => {
    docEl.dataset.theme = next;
    syncThemeMeta(next);
    try {
      localStorage.setItem("luffy-theme", next);
    } catch (_) {}
  };

  syncThemeMeta(docEl.dataset.theme || "light");

  const toggleThemeWithRipple = (originEvent) => {
    const current = docEl.dataset.theme === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";

    const btn = document.querySelector("[data-theme-toggle]");
    let x = window.innerWidth - 64;
    let y = 44;
    if (originEvent && typeof originEvent.clientX === "number" && (originEvent.clientX || originEvent.clientY)) {
      x = originEvent.clientX;
      y = originEvent.clientY;
    } else if (btn) {
      const rect = btn.getBoundingClientRect();
      if (rect.width > 0) {
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      }
    }

    if (!document.startViewTransition || prefersReducedMotion()) {
      setThemeImmediate(next);
      return;
    }

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    ) * 1.05;

    const transition = document.startViewTransition(() => {
      setThemeImmediate(next);
    });

    transition.ready.then(() => {
      docEl.animate(
        {
          clipPath: [
            `circle(0px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`,
            `circle(${endRadius.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`
          ]
        },
        {
          duration: 540,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)"
        }
      );
    }).catch(() => {});
  };

  window.__luffyToggleTheme = toggleThemeWithRipple;

  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      toggleThemeWithRipple(event);
    });
  });

  /* ========================================================================
     3. Floating Optical Glass Dock — Sliding Magnetic Indicator Pill
     ======================================================================== */
  const contentNav = document.querySelector(".site-header .content-nav");
  if (contentNav) {
    const navLinks = [...contentNav.querySelectorAll(':scope > a:not(.nav-github):not(.nav-cmdk-trigger)')];
    if (navLinks.length) {
      const pill = document.createElement("span");
      pill.className = "nav-magnetic-pill";
      pill.setAttribute("aria-hidden", "true");
      contentNav.prepend(pill);

      const activeLink = navLinks.find((a) => a.getAttribute("aria-current") === "page") || null;

      const movePillTo = (target) => {
        if (!target || window.innerWidth <= 860) {
          pill.style.setProperty("--pill-opacity", "0");
          return;
        }
        const x = target.offsetLeft;
        const w = target.offsetWidth;
        pill.style.setProperty("--pill-x", `${x}px`);
        pill.style.setProperty("--pill-w", `${w}px`);
        pill.style.setProperty("--pill-opacity", "1");
      };

      navLinks.forEach((link) => {
        link.addEventListener("pointerenter", () => movePillTo(link));
        link.addEventListener("focus", () => movePillTo(link));
      });

      contentNav.addEventListener("pointerleave", () => {
        if (activeLink) movePillTo(activeLink);
        else pill.style.setProperty("--pill-opacity", "0");
      });

      requestAnimationFrame(() => {
        if (activeLink) movePillTo(activeLink);
      });
      window.addEventListener("resize", () => {
        if (activeLink) movePillTo(activeLink);
      }, { passive: true });
    }
  }

  /* ========================================================================
     4. V2 Serene Mode: Constellation Canvas, Shimmer Split & 3D Tilt Disabled
     ======================================================================== */
  // V2「素白流韵」intentionally removes starry particles, aurora gradients,
  // metallic title shimmer, and 3D hover tilt to preserve calm editorial clarity.
  const portraitsContainer = document.querySelector(".council-home-portraits");
  const councilCard = portraitsContainer?.closest(".work-bento-card");
  const advisorImgs = portraitsContainer ? [...portraitsContainer.querySelectorAll("img")] : [];
  advisorImgs.forEach((img, idx) => img.style.setProperty("--adv-i", String(idx)));
  if (councilCard && advisorImgs.length && !prefersReducedMotion()) {
    councilCard.addEventListener("pointermove", (event) => {
      advisorImgs.forEach((img) => {
        const r = img.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const d = Math.hypot(event.clientX - cx, event.clientY - cy);
        if (d < 115) {
          const w = Math.pow(1 - d / 115, 1.5);
          img.style.setProperty("--wave-y", `${(-6 * w).toFixed(2)}px`);
          img.style.setProperty("--wave-scale", (1 + 0.12 * w).toFixed(3));
        } else {
          img.style.setProperty("--wave-y", "0px");
          img.style.setProperty("--wave-scale", "1");
        }
      });
    });
    councilCard.addEventListener("pointerleave", () => {
      advisorImgs.forEach((img) => {
        img.style.setProperty("--wave-y", "0px");
        img.style.setProperty("--wave-scale", "1");
      });
    });
  }

  /* ========================================================================
     8. Article Interactive Tooling: Terminal Code Copy + Spring HD Lightbox
     ======================================================================== */
  // Upgrade any unwrapped .prose pre into .code-terminal if not wrapped at build time
  document.querySelectorAll(".prose pre").forEach((pre) => {
    if (pre.closest(".code-terminal")) return;
    const code = pre.querySelector("code");
    const langMatch = code?.className.match(/language-([a-z0-9_-]+)/i);
    const lang = langMatch ? langMatch[1].toUpperCase() : "CODE";
    const wrapper = document.createElement("div");
    wrapper.className = "code-terminal";
    const bar = document.createElement("div");
    bar.className = "code-terminal-bar";
    bar.setAttribute("data-pagefind-ignore", "");
    bar.innerHTML = `<span class="code-terminal-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="code-terminal-lang">${lang}</span><button class="code-copy-btn" type="button">${t.copy}</button>`;
    pre.replaceWith(wrapper);
    wrapper.append(bar, pre);
  });

  document.querySelectorAll(".code-copy-btn").forEach((btn) => {
    if (!btn.dataset.labelReady) {
      btn.textContent = t.copy;
      btn.dataset.labelReady = "1";
    }
    btn.addEventListener("click", async () => {
      const terminal = btn.closest(".code-terminal");
      const codeEl = terminal?.querySelector("pre code, pre");
      if (!codeEl) return;
      try {
        await navigator.clipboard.writeText(codeEl.textContent || "");
      } catch (_) {
        const area = document.createElement("textarea");
        area.value = codeEl.textContent || "";
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.append(area);
        area.select();
        document.execCommand("copy");
        area.remove();
      }
      btn.dataset.copied = "true";
      btn.textContent = t.copied;
      clearTimeout(Number(btn.dataset.timer || 0));
      const timer = window.setTimeout(() => {
        btn.dataset.copied = "false";
        btn.textContent = t.copy;
      }, 1800);
      btn.dataset.timer = String(timer);
    });
  });

  // Spring HD Lightbox Zoom for Prose Architecture Diagrams & Article Covers
  const zoomables = [...document.querySelectorAll(".prose-figure, .article-cover")];
  let lightboxEl = null;
  let lightboxOpen = false;

  const ensureLightbox = () => {
    if (lightboxEl) return lightboxEl;
    lightboxEl = document.createElement("div");
    lightboxEl.className = "lightbox-backdrop";
    lightboxEl.setAttribute("role", "dialog");
    lightboxEl.setAttribute("aria-modal", "true");
    lightboxEl.setAttribute("aria-label", "Image preview");
    lightboxEl.innerHTML = `
      <div class="lightbox-topbar">
        <span class="lightbox-hint">${t.zoomHint}</span>
        <div class="lightbox-controls">
          <button type="button" class="lightbox-btn" data-lb-zoom>${t.zoomIn}</button>
          <button type="button" class="lightbox-btn" data-lb-close>${t.close} · ESC</button>
        </div>
      </div>
      <div class="lightbox-stage" data-lb-stage>
        <img class="lightbox-img" src="" alt="">
      </div>
      <div class="lightbox-caption"></div>
    `;
    document.body.append(lightboxEl);

    const stage = lightboxEl.querySelector("[data-lb-stage]");
    const img = lightboxEl.querySelector(".lightbox-img");
    const zoomBtn = lightboxEl.querySelector("[data-lb-zoom]");
    let zoomed = false;

    const setZoom = (nextZoom) => {
      zoomed = nextZoom;
      stage.dataset.zoomed = String(zoomed);
      img.style.setProperty("--lb-scale", zoomed ? "1.75" : "1");
      zoomBtn.textContent = zoomed ? t.zoomReset : t.zoomIn;
    };

    zoomBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setZoom(!zoomed);
    });

    stage.addEventListener("click", (e) => {
      if (e.target === img) {
        setZoom(!zoomed);
      } else {
        closeLightbox();
      }
    });

    stage.addEventListener("wheel", (e) => {
      if (Math.abs(e.deltaY) > 8) {
        e.preventDefault();
        setZoom(e.deltaY < 0);
      }
    }, { passive: false });

    lightboxEl.querySelector("[data-lb-close]").addEventListener("click", () => closeLightbox());
    lightboxEl._resetZoom = () => setZoom(false);
    return lightboxEl;
  };

  const openLightbox = (src, alt, caption) => {
    const lb = ensureLightbox();
    const img = lb.querySelector(".lightbox-img");
    const cap = lb.querySelector(".lightbox-caption");
    lb._resetZoom();
    img.src = src;
    img.alt = alt || "";
    cap.textContent = caption || alt || "";
    lb.dataset.open = "true";
    if (!lightboxOpen) lockPageScroll();
    lightboxOpen = true;
  };

  const closeLightbox = () => {
    if (!lightboxEl || !lightboxOpen) return;
    lightboxEl.dataset.open = "false";
    lightboxOpen = false;
    unlockPageScroll();
  };

  zoomables.forEach((figure) => {
    const img = figure.querySelector("img");
    if (!img) return;
    const caption = figure.querySelector("figcaption")?.textContent || img.getAttribute("alt") || "";
    const trigger = () => openLightbox(img.currentSrc || img.src, img.alt, caption);
    const frame = figure.querySelector(".prose-figure-frame") || figure;
    frame.addEventListener("click", trigger);
    const pill = figure.querySelector(".figure-zoom-pill");
    if (pill) {
      pill.addEventListener("click", (e) => {
        e.stopPropagation();
        trigger();
      });
    }
  });

  window.__luffyOpenLightbox = openLightbox;
  window.__luffyCloseLightbox = closeLightbox;

  /* ========================================================================
     9. Raycast-Grade ⌘K / Ctrl+K Global Command Palette + Live Pagefind
     ======================================================================== */
  let cmdkBackdrop = null;
  let cmdkInput = null;
  let cmdkBody = null;
  let cmdkOpen = false;
  let cmdkItems = [];
  let cmdkActiveIndex = 0;
  let pagefindModulePromise = null;
  let searchSeq = 0;

  const loadPagefindOnce = () => {
    pagefindModulePromise ||= import("/pagefind/pagefind.js").then(async (pf) => {
      await pf.options({ excerptLength: 24 });
      return pf;
    }).catch((err) => {
      pagefindModulePromise = null;
      throw err;
    });
    return pagefindModulePromise;
  };

  const belongsToCurrentLocale = (rawUrl) => {
    const pathname = new URL(rawUrl, location.origin).pathname;
    if (LOCALE_PREFIX) return pathname.startsWith(`${LOCALE_PREFIX}/`);
    return !/^\/(?:zh-tw|en|ja|ko|es)\//.test(pathname);
  };

  const fanfanUrl = ["zh-CN", "zh-TW"].includes(locale) ? "/fanfan-cards/" : "/en/fanfan-cards/";
  const councilUrl = `${LOCALE_PREFIX}/product-advisory-council/`;
  const videoUrl = ["zh-CN", "zh-TW"].includes(locale)
    ? "/luffy-video-download-helper/"
    : "/en/luffy-video-download-helper/";

  const buildDefaultGroups = () => [
    {
      title: t.groupQuick,
      items: [
        {
          icon: "◐",
          title: t.toggleTheme,
          sub: t.toggleThemeSub,
          badge: t.badgeAction,
          action: () => {
            closeCmdk();
            requestAnimationFrame(() => toggleThemeWithRipple());
          }
        },
        {
          icon: "⌕",
          title: t.fullSearchTitle,
          sub: t.fullSearchSub,
          badge: "⌘F",
          url: `${LOCALE_PREFIX}/blog/search/`
        }
      ]
    },
    {
      title: t.groupEssays,
      items: [
        {
          icon: "02",
          title: t.part2Title,
          sub: t.part2Sub,
          badge: t.badgeEssay,
          url: `${LOCALE_PREFIX}/blog/ai-org-agent-platform/`
        },
        {
          icon: "01",
          title: t.part1Title,
          sub: t.part1Sub,
          badge: t.badgeEssay,
          url: `${LOCALE_PREFIX}/blog/enterprise-ai-four-stages/`
        },
        {
          icon: "✦",
          title: t.guideTitle,
          sub: t.guideSub,
          badge: t.badgeTutorial,
          url: `${LOCALE_PREFIX}/tutorials/prompt-engineering/`
        }
      ]
    },
    {
      title: t.groupWork,
      items: [
        {
          icon: "01",
          title: t.work0Title,
          sub: t.work0Sub,
          badge: t.badgeWork,
          url: `${LOCALE_PREFIX}/layq/`
        },
        {
          icon: "02",
          title: t.work1Title,
          sub: t.work1Sub,
          badge: t.badgeWork,
          url: fanfanUrl
        },
        {
          icon: "03",
          title: t.work2Title,
          sub: t.work2Sub,
          badge: t.badgeWork,
          url: ["zh-CN", "zh-TW"].includes(locale) ? "/promo-style-library/" : "/promo-style-library/en/"
        },
        {
          icon: "04",
          title: t.work3Title,
          sub: t.work3Sub,
          badge: t.badgeWork,
          url: councilUrl
        },
        {
          icon: "05",
          title: t.work4Title,
          sub: t.work4Sub,
          badge: t.badgeWork,
          url: videoUrl
        }
      ]
    }
  ];

  const sanitizeExcerptFragment = (html) => {
    const tpl = document.createElement("template");
    tpl.innerHTML = html;
    for (const el of [...tpl.content.querySelectorAll("*")]) {
      if (el.tagName !== "MARK") el.replaceWith(...el.childNodes);
    }
    return tpl.content;
  };

  const syncCmdkSelection = () => {
    cmdkItems.forEach((entry, idx) => {
      const selected = idx === cmdkActiveIndex;
      entry.node.setAttribute("aria-selected", String(selected));
      if (selected) {
        entry.node.scrollIntoView({ block: "nearest" });
      }
    });
  };

  const executeCmdkItem = (index) => {
    const item = cmdkItems[index];
    if (!item) return;
    if (typeof item.action === "function") {
      item.action();
    } else if (item.url) {
      closeCmdk();
      if (item.external || /^https?:\/\//i.test(item.url)) {
        window.open(item.url, "_blank", "noopener,noreferrer");
      } else {
        window.location.href = item.url;
      }
    }
  };

  const cmdkFallbackIconSvg = '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8h9"/><path d="m8.75 4.25 3.75 3.75-3.75 3.75"/></svg>';

  const renderCmdkGroups = (groups) => {
    if (!cmdkBody) return;
    cmdkItems = [];
    cmdkActiveIndex = 0;
    const frag = document.createDocumentFragment();

    for (const group of groups) {
      if (!group.items.length) continue;
      const heading = document.createElement("p");
      heading.className = "cmdk-group-title";
      heading.textContent = group.title;
      frag.append(heading);

      const list = document.createElement("div");
      list.className = "cmdk-list";
      list.setAttribute("role", "listbox");

      for (const item of group.items) {
        const idx = cmdkItems.length;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cmdk-item";
        btn.setAttribute("role", "option");
        btn.setAttribute("aria-selected", idx === 0 ? "true" : "false");

        const icon = document.createElement("span");
        icon.className = "cmdk-item-icon tnum";
        if (item.icon) {
          icon.textContent = item.icon;
        } else {
          icon.innerHTML = cmdkFallbackIconSvg;
        }

        const main = document.createElement("span");
        main.className = "cmdk-item-main";

        const titleEl = document.createElement("span");
        titleEl.className = "cmdk-item-title";
        titleEl.textContent = item.title;

        const subEl = document.createElement("span");
        subEl.className = "cmdk-item-sub";
        if (item.excerptHtml) {
          subEl.append(sanitizeExcerptFragment(item.excerptHtml));
        } else {
          subEl.textContent = item.sub || "";
        }

        main.append(titleEl, subEl);

        const badge = document.createElement("span");
        badge.className = "cmdk-item-badge";
        badge.textContent = item.badge || "OPEN";

        btn.append(icon, main, badge);
        btn.addEventListener("pointerenter", () => {
          cmdkActiveIndex = idx;
          syncCmdkSelection();
        });
        btn.addEventListener("click", () => executeCmdkItem(idx));

        list.append(btn);
        cmdkItems.push({ ...item, node: btn });
      }
      frag.append(list);
    }

    if (!cmdkItems.length) {
      const empty = document.createElement("div");
      empty.className = "cmdk-empty";
      empty.textContent = t.noResults;
      frag.append(empty);
    }

    cmdkBody.replaceChildren(frag);
  };

  const runCmdkQuery = async (rawQuery) => {
    const query = rawQuery.trim();
    const seq = ++searchSeq;
    if (!query) {
      renderCmdkGroups(buildDefaultGroups());
      return;
    }

    if (cmdkBody && !cmdkItems.length) {
      cmdkBody.innerHTML = `<div class="cmdk-empty">${t.searching}</div>`;
    }

    try {
      const pf = await loadPagefindOnce();
      const res = await pf.search(query);
      if (seq !== searchSeq) return;

      const stubs = res?.results || [];
      const loaded = await Promise.all(stubs.slice(0, 18).map((s) => s.data()));
      if (seq !== searchSeq) return;

      const localized = loaded.filter((item) => belongsToCurrentLocale(item.url));
      const chosen = (localized.length ? localized : loaded).slice(0, 8);

      const mapped = chosen.map((item) => {
        const pathname = new URL(item.url, location.origin).pathname;
        const isTutorial = pathname.includes("/tutorials/");
        return {
          icon: isTutorial ? "⌘" : "✦",
          title: item.meta?.title || pathname,
          excerptHtml: item.excerpt || "",
          sub: item.meta?.description || "",
          badge: isTutorial ? t.badgeTutorial : t.badgeBlog,
          url: item.url
        };
      });

      renderCmdkGroups([
        {
          title: `${t.groupResults} (${mapped.length})`,
          items: mapped
        }
      ]);
    } catch (_) {
      if (seq !== searchSeq) return;
      // Graceful local filter fallback across default commands if Pagefind unavailable
      const qLower = query.toLowerCase();
      const filtered = buildDefaultGroups()
        .map((g) => ({
          title: g.title,
          items: g.items.filter(
            (i) => i.title.toLowerCase().includes(qLower) || (i.sub || "").toLowerCase().includes(qLower)
          )
        }))
        .filter((g) => g.items.length);
      renderCmdkGroups(filtered);
    }
  };

  const ensureCmdk = () => {
    if (cmdkBackdrop) return;
    cmdkBackdrop = document.createElement("div");
    cmdkBackdrop.className = "cmdk-backdrop";
    cmdkBackdrop.setAttribute("role", "dialog");
    cmdkBackdrop.setAttribute("aria-modal", "true");
    cmdkBackdrop.setAttribute("aria-label", "Command Palette");
    cmdkBackdrop.innerHTML = `
      <div class="cmdk-dialog">
        <div class="cmdk-header">
          <svg class="cmdk-search-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="4.6"/><path d="m10.5 10.5 3.25 3.25"/></svg>
          <input class="cmdk-input" type="search" autocomplete="off" spellcheck="false" placeholder="${t.cmdkPlaceholder}" aria-label="${t.cmdkPlaceholder}">
          <button class="cmdk-esc-btn" type="button" data-cmdk-close>ESC</button>
        </div>
        <div class="cmdk-body"></div>
        <div class="cmdk-footer">
          <div class="cmdk-hints">
            <span>
              <kbd aria-label="Up"><svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9.5v-7"/><path d="M3 5.2 6 2.2l3 3"/></svg></kbd>
              <kbd aria-label="Down"><svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2.5v7"/><path d="M3 6.8 6 9.8l3-3"/></svg></kbd>
              ${t.hintMove}
            </span>
            <span>
              <kbd aria-label="Enter"><svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 2.5v4a1.5 1.5 0 0 1-1.5 1.5H2.8"/><path d="M5 5.8 2.6 8 5 10.2"/></svg></kbd>
              ${t.hintOpen}
            </span>
            <span><kbd>ESC</kbd> ${t.hintClose}</span>
          </div>
          <span class="cmdk-brand-tag">LUFFY · COMMAND</span>
        </div>
      </div>
    `;
    document.body.append(cmdkBackdrop);

    cmdkInput = cmdkBackdrop.querySelector(".cmdk-input");
    cmdkBody = cmdkBackdrop.querySelector(".cmdk-body");

    cmdkBackdrop.addEventListener("click", (event) => {
      if (event.target === cmdkBackdrop) closeCmdk();
    });

    cmdkBackdrop.querySelector("[data-cmdk-close]").addEventListener("click", () => closeCmdk());

    cmdkInput.addEventListener("input", () => {
      runCmdkQuery(cmdkInput.value);
    });

    cmdkInput.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        if (cmdkItems.length) {
          cmdkActiveIndex = (cmdkActiveIndex + 1) % cmdkItems.length;
          syncCmdkSelection();
        }
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        if (cmdkItems.length) {
          cmdkActiveIndex = (cmdkActiveIndex - 1 + cmdkItems.length) % cmdkItems.length;
          syncCmdkSelection();
        }
      } else if (event.key === "Enter") {
        event.preventDefault();
        executeCmdkItem(cmdkActiveIndex);
      }
    });
  };

  const openCmdk = (initialQuery = "") => {
    ensureCmdk();
    if (!cmdkOpen) lockPageScroll();
    cmdkOpen = true;
    cmdkBackdrop.dataset.open = "true";
    cmdkInput.value = initialQuery;
    runCmdkQuery(initialQuery);
    requestAnimationFrame(() => cmdkInput.focus());
  };

  const closeCmdk = () => {
    if (!cmdkBackdrop || !cmdkOpen) return;
    cmdkOpen = false;
    cmdkBackdrop.dataset.open = "false";
    unlockPageScroll();
  };

  window.__luffyOpenCmdk = openCmdk;
  window.__luffyCloseCmdk = closeCmdk;

  // Intercept header ⌘K search trigger clicks (preserving modifier-clicks & /blog/search/ href!)
  document.querySelectorAll(".nav-cmdk-trigger").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      // If user is already on /blog/search/, focus input or open cmdk smoothly
      event.preventDefault();
      openCmdk();
    });
  });

  /* ========================================================================
     9b. Article Share Bar: Copy Link + WeChat / Xiaohongshu Dialogs
     ======================================================================== */
  const inWeChat = /MicroMessenger/i.test(navigator.userAgent);
  // iPadOS reports a Mac user agent, so touch points identify it.
  const needsGestureCopy = inWeChat || /iPad|iPhone|iPod/i.test(navigator.userAgent)
    || (/Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

  // Must run inside the click's own call stack: iOS rejects execCommand("copy") after an await.
  const execCopyWithTextarea = (text) => {
    const previous = document.activeElement;
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.readOnly = true; // no soft keyboard
    ta.setAttribute("readonly", "");
    // 16px stops iOS zooming the viewport on focus
    ta.style.cssText = "position:fixed;top:0;left:0;width:2em;height:2em;padding:0;border:0;outline:none;box-shadow:none;background:transparent;opacity:0;font-size:16px;pointer-events:none;z-index:-1";
    document.body.append(ta);
    let ok = false;
    try {
      ta.focus({ preventScroll: true });
      ta.select();
      ta.setSelectionRange(0, ta.value.length);
      ok = document.execCommand("copy");
    } catch (_) {
      ok = false;
    }
    ta.remove();
    previous?.focus?.({ preventScroll: true });
    return ok;
  };

  const writeClipboard = async (text) => {
    if (needsGestureCopy && execCopyWithTextarea(text)) return true;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {
      // fall through
    }
    return !needsGestureCopy && execCopyWithTextarea(text);
  };

  // Both clipboard routes blocked: show the text, selected, so it can be copied by hand.
  const toggleCopyFallback = (btn, text) => {
    const host = btn.closest(".share-dialog, .article-share-bar, .author-card, .layq-skill-dock, .promo-skill-dock");
    if (!host) return;
    let box = host.querySelector(":scope > .copy-fallback");
    if (text === null) {
      box?.remove();
      return;
    }
    if (!box) {
      box = document.createElement("div");
      box.className = "copy-fallback";
      box.setAttribute("data-pagefind-ignore", "");
      box.innerHTML = '<p role="alert"></p><textarea readonly rows="2"></textarea>';
      host.append(box);
    }
    box.querySelector("p").textContent = t.copyFailed;
    const area = box.querySelector("textarea");
    area.value = text;
    area.focus({ preventScroll: true });
    area.select();
    area.setSelectionRange(0, text.length);
  };

  const bindShareCopy = (btn, getText, onCopied) => {
    let timer = 0;
    btn.addEventListener("click", async () => {
      const text = getText();
      if (!await writeClipboard(text)) {
        toggleCopyFallback(btn, text);
        return;
      }
      toggleCopyFallback(btn, null);
      btn.dataset.copied = "true";
      onCopied?.();
      clearTimeout(timer);
      timer = window.setTimeout(() => { btn.dataset.copied = "false"; }, 2200);
    });
  };

  document.querySelectorAll("[data-share-copy]").forEach((btn) => bindShareCopy(btn, () => btn.dataset.shareUrl));

  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    const status = btn.parentElement.querySelector(".email-copy-status");
    let timer = 0;
    bindShareCopy(btn, () => btn.dataset.copyEmail, () => {
      status.textContent = btn.dataset.copiedLabel;
      clearTimeout(timer);
      timer = window.setTimeout(() => { status.textContent = ""; }, 2200);
    });
  });

  const wechatTriggers = [...document.querySelectorAll("[data-share-wechat]")];
  const xhsTriggers = [...document.querySelectorAll("[data-share-xhs]")];
  // Loaded on first use; a failed load is forgotten so the next attempt can succeed. Some engines also
  // remember the failure per URL, so a retry asks for a new one.
  let qrModulePromise = null;
  let qrFailures = 0;
  const loadQrModule = () => {
    qrModulePromise ||= (qrFailures ? import(`./qr.js?retry=${qrFailures}`) : import("./qr.js")).catch((err) => {
      qrModulePromise = null;
      qrFailures += 1;
      throw err;
    });
    return qrModulePromise;
  };

  // The dialog opens at once; the code fills in when the encoder arrives.
  const renderQr = async (box, url, label) => {
    if (box.dataset.state === "ready" || box.dataset.state === "loading") return;
    box.dataset.state = "loading";
    box.innerHTML = '<span class="share-qr-note">二维码生成中…</span>';
    try {
      const encoder = await loadQrModule();
      if (inWeChat) {
        // WeChat only offers long-press recognition on bitmap images, not on inline SVG.
        const { modules } = encoder.createQrMatrix(url);
        const quiet = 4;
        const cell = 12;
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = (modules.length + quiet * 2) * cell;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#000000";
        modules.forEach((row, y) => row.forEach((dark, x) => {
          if (dark) ctx.fillRect((x + quiet) * cell, (y + quiet) * cell, cell, cell);
        }));
        const img = new Image();
        img.src = canvas.toDataURL("image/png");
        img.alt = label;
        box.replaceChildren(img);
      } else {
        box.innerHTML = encoder.createQrSvg(url, { label });
      }
      box.dataset.state = "ready";
    } catch (_) {
      box.dataset.state = "error";
      box.innerHTML = '<button type="button" class="share-qr-retry">二维码没加载出来<br>点这里重试</button>';
      box.firstChild.addEventListener("click", () => renderQr(box, url, label));
    }
  };

  const shareDialogs = new Map();
  let shareDialog = null; // the one currently open
  let shareReturnFocus = null;

  const shareGlyph = (body, size = 15) => `<svg class="share-icon" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

  // Dialog copy buttons reuse the build-time icons and labels of the share bar's copy button.
  const fillCopyButton = (btn, idleText) => {
    const barCopy = document.querySelector("[data-share-copy]");
    if (!barCopy) return;
    btn.append(...[...barCopy.children].map((node) => node.cloneNode(true)));
    btn.querySelector(".share-copy-idle").textContent = idleText;
  };

  const closeShareDialog = () => {
    if (!shareDialog) return;
    shareDialog.dataset.open = "false";
    shareDialog = null;
    unlockPageScroll();
    shareReturnFocus?.focus({ preventScroll: true });
  };

  const createShareDialog = (name, heading, trigger, bodyHtml) => {
    const el = document.createElement("div");
    el.className = `share-backdrop ${name}-backdrop`;
    el.dataset.open = "false";
    el.setAttribute("data-pagefind-ignore", "");
    el.innerHTML = `
      <div class="share-dialog ${name}-dialog" role="dialog" aria-modal="true" aria-labelledby="${name}-heading" tabindex="-1">
        <div class="share-dialog-head">
          <span class="share-dialog-heading" id="${name}-heading"><span>${heading}</span></span>
          <button type="button" class="share-dialog-close" aria-label="关闭">${shareGlyph('<path d="M6 6l12 12M18 6 6 18"/>', 14)}</button>
        </div>
        ${bodyHtml}
      </div>
    `;
    el.querySelector(".share-dialog-heading").prepend(trigger.querySelector(".share-icon").cloneNode(true));
    el.addEventListener("click", (event) => {
      if (event.target === el) closeShareDialog();
    });
    el.querySelector(".share-dialog-close").addEventListener("click", closeShareDialog);
    el.addEventListener("keydown", (event) => {
      if (event.key !== "Tab") return;
      const stops = [...el.querySelectorAll("button, a[href]")];
      const index = stops.indexOf(document.activeElement);
      const next = event.shiftKey ? (index <= 0 ? stops.length - 1 : index - 1) : (index + 1) % stops.length;
      event.preventDefault();
      stops[next].focus();
    });
    document.body.append(el);
    shareDialogs.set(name, el);
    return el;
  };

  const showShareDialog = (el, trigger) => {
    shareReturnFocus = trigger;
    shareDialog = el;
    lockPageScroll();
    // Browsers that honour scrollbar-gutter already keep fixed boxes out of the gutter, so the
    // page-wide value would pad twice and push the card 7.5px off the page axis.
    const bodyContentWidth = document.body.getBoundingClientRect().width - parseFloat(getComputedStyle(document.body).paddingRight);
    const overhang = Math.max(0, el.getBoundingClientRect().width - bodyContentWidth);
    el.style.setProperty("--fixed-scrollbar-comp", `${overhang.toFixed(2)}px`);
    void el.offsetWidth; // commit the closed state so the first open animates too
    el.dataset.open = "true";
    el.querySelector(".share-dialog").focus({ preventScroll: true });
  };

  const openWechat = (trigger) => {
    if (shareDialog) return;
    const { shareUrl, shareTitle } = trigger.dataset;
    let el = shareDialogs.get("wechat-qr");
    if (!el) {
      const hint = inWeChat
        ? "当前已在微信内：点右上角「···」可直接转发好友或朋友圈，也可长按二维码或复制下方链接"
        : "打开微信「扫一扫」，分享至好友或朋友圈";
      el = createShareDialog("wechat-qr", "微信扫码分享", trigger, `
        <div class="share-qr wechat-qr-canvas"></div>
        <p class="share-dialog-title"></p>
        <p class="share-dialog-hint">${hint}</p>
        <button type="button" class="share-btn wechat-qr-copy" data-share="copy" data-copied="false"></button>`);
      const copyBtn = el.querySelector(".wechat-qr-copy");
      fillCopyButton(copyBtn, "复制文章链接");
      bindShareCopy(copyBtn, () => trigger.dataset.shareUrl);
      el.querySelector(".share-dialog-title").textContent = shareTitle;
    }
    renderQr(el.querySelector(".share-qr"), shareUrl, `${shareTitle} 的微信分享二维码`);
    el.querySelector(".wechat-qr-copy").dataset.copied = "false";
    toggleCopyFallback(el.querySelector(".wechat-qr-copy"), null);
    showShareDialog(el, trigger);
  };

  // Xiaohongshu has no web share URL: copy a ready-to-paste note, then offer the cover and a QR.
  const setXhsStatus = (el, copied) => {
    const status = el.querySelector(".xhs-status");
    status.dataset.state = copied ? "ok" : "error";
    status.querySelector("span").textContent = copied ? "已复制推荐文案与链接，打开小红书粘贴即可" : "没能自动复制，请点「重新复制文案」";
  };

  const openXhs = async (trigger) => {
    const { shareUrl, shareTitle, shareDesc, shareCover } = trigger.dataset;
    const note = `📌 ${shareTitle}\n\n${shareDesc}\n\n🔗 全文链接：${shareUrl}`;
    const copying = writeClipboard(note); // started first, while the click still grants clipboard access
    const copied = await copying;
    if (shareDialog) return;
    let el = shareDialogs.get("xhs");
    if (!el) {
      const recopy = '<button type="button" class="share-btn xhs-recopy" data-share="copy" data-copied="false"></button>';
      const status = `<p class="xhs-status" role="status">${shareGlyph('<path d="M20 6 9 17l-5-5"/>', 14)}<span></span></p>`;
      el = createShareDialog("xhs", "分享到小红书", trigger, shareCover ? `
        ${status}
        <img class="xhs-cover" width="1410" height="600" alt="">
        <div class="xhs-actions">
          <a class="share-btn xhs-download" data-share="download">${shareGlyph('<path d="M12 4v11m-5-4 5 5 5-5M5 20h14"/>')}<span>下载高清封面图</span></a>
          ${recopy}
        </div>
        <div class="xhs-scan"><div class="share-qr"></div><p>手机扫码打开本文<br>在手机上配图发布</p></div>` : `
        ${status}
        <div class="share-qr"></div>
        <p class="share-dialog-hint">手机扫码打开本文，在手机上发布</p>
        <p class="xhs-preview"></p>
        ${recopy}`);
      const recopyBtn = el.querySelector(".xhs-recopy");
      fillCopyButton(recopyBtn, "重新复制文案");
      bindShareCopy(recopyBtn, () => note, () => setXhsStatus(el, true));
      if (shareCover) {
        const img = el.querySelector(".xhs-cover");
        img.src = shareCover;
        img.alt = `${shareTitle} 封面图`;
        const download = el.querySelector(".xhs-download");
        download.href = shareCover;
        const slug = new URL(shareUrl).pathname.split("/").filter(Boolean).pop();
        download.download = `${slug}-cover.${shareCover.split(".").pop()}`;
      } else {
        el.querySelector(".xhs-preview").textContent = note;
      }
    }
    renderQr(el.querySelector(".share-qr"), shareUrl, `${shareTitle} 的文章二维码`);
    el.querySelector(".xhs-recopy").dataset.copied = "false";
    toggleCopyFallback(el.querySelector(".xhs-recopy"), null);
    setXhsStatus(el, copied);
    showShareDialog(el, trigger);
  };

  wechatTriggers.forEach((trigger) => trigger.addEventListener("click", () => openWechat(trigger)));
  xhsTriggers.forEach((trigger) => trigger.addEventListener("click", () => openXhs(trigger)));

  // Global keyboard shortcut: ⌘K / Ctrl+K & ESC
  window.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (cmdkOpen) closeCmdk();
      else openCmdk();
      return;
    }
    if (event.key === "Escape") {
      if (lightboxOpen) {
        event.preventDefault();
        closeLightbox();
      } else if (cmdkOpen) {
        event.preventDefault();
        closeCmdk();
      } else if (shareDialog) {
        event.preventDefault();
        closeShareDialog();
      }
    }
  });

  /* ========================================================================
     10. LayQ Live 60fps Micro-Interaction Theater (Spring Segmented + Fan Deck)
     ======================================================================== */
  document.querySelectorAll("[data-layq-copy], [data-promo-copy]").forEach((button) => {
    const state = button.querySelector("[data-state]");
    let timer = 0;
    button.addEventListener("click", async (event) => {
      event.stopPropagation();
      const command = button.dataset.copyText;
      if (!await writeClipboard(command)) {
        toggleCopyFallback(button, command);
        return;
      }
      toggleCopyFallback(button, null);
      state.dataset.state = "ready";
      clearTimeout(timer);
      timer = window.setTimeout(() => { state.dataset.state = "idle"; }, 1800);
    });
  });

  document.querySelectorAll("[data-layq-stage]").forEach((stage) => {
    const segControl = stage.querySelector(".layq-seg-control");
    const segThumb = stage.querySelector(".layq-seg-thumb");
    const tabs = [...stage.querySelectorAll("[data-layq-tab]")];
    const toggleBtn = stage.querySelector("[data-layq-toggle]");
    const modes = ["motion", "components", "skill"];

    let currentIdx = 0;
    const card = stage.closest(".work-bento-card");
    let autoTimer = 0;

    const positionThumb = (btn) => {
      if (!segControl || !segThumb || !btn) return;
      const cRect = segControl.getBoundingClientRect();
      const bRect = btn.getBoundingClientRect();
      if (!bRect.width) return;
      segThumb.style.setProperty("--seg-x", `${(bRect.left - cRect.left).toFixed(1)}px`);
      segThumb.style.setProperty("--seg-w", `${bRect.width.toFixed(1)}px`);
    };

    const setMode = (mode, fromAuto = false) => {
      const idx = Math.max(0, modes.indexOf(mode));
      currentIdx = idx;
      stage.dataset.layqMode = modes[idx];
      tabs.forEach((tab) => {
        const active = tab.dataset.layqTab === modes[idx];
        tab.setAttribute("aria-selected", active ? "true" : "false");
        if (active) positionThumb(tab);
      });
      if (toggleBtn && fromAuto) {
        toggleBtn.setAttribute("aria-checked", idx !== 2 ? "true" : "false");
      }
    };

    tabs.forEach((tab) => {
      tab.addEventListener("click", (e) => {
        e.stopPropagation();
        setMode(tab.dataset.layqTab, false);
      });
    });

    if (toggleBtn) {
      toggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const checked = toggleBtn.getAttribute("aria-checked") === "true";
        toggleBtn.setAttribute("aria-checked", checked ? "false" : "true");
      });
    }

    const syncActiveThumb = () => {
      const active = tabs.find((t) => t.getAttribute("aria-selected") === "true") || tabs[0];
      positionThumb(active);
    };

    requestAnimationFrame(() => {
      setMode("motion", false);
      syncActiveThumb();
    });

    if (document.fonts?.ready) {
      document.fonts.ready.then(syncActiveThumb);
    }
    if ("ResizeObserver" in window && segControl) {
      new ResizeObserver(syncActiveThumb).observe(segControl);
    } else {
      window.addEventListener("resize", syncActiveThumb, { passive: true });
    }

    if (!prefersReducedMotion()) {
      autoTimer = window.setInterval(() => {
        if (document.hidden || card?.matches(":hover, :focus-within")) return;
        const rect = stage.getBoundingClientRect();
        if (!rect.width || rect.bottom < -120 || rect.top > window.innerHeight + 120) return;
        setMode(modes[(currentIdx + 1) % modes.length], true);
      }, 2200);
    }

    window.addEventListener("pagehide", () => clearInterval(autoTimer), { once: true });
  });

  /* ========================================================================
     10b. Promo Style Library Cinema Monitor + NLE Timeline Stage
     ======================================================================== */
  document.querySelectorAll("[data-promo-stage]").forEach((stage) => {
    const segControl = stage.querySelector(".promo-seg-control");
    const segThumb = stage.querySelector(".promo-seg-thumb");
    const tabs = [...stage.querySelectorAll("[data-promo-tab]")];
    const hudModeEl = stage.querySelector("[data-promo-hud-mode]");
    const timecodeEl = stage.querySelector("[data-promo-timecode]");
    const bpmEl = stage.querySelector("[data-promo-bpm]");
    const modes = ["apple", "duolingo", "ghibli"];
    const modeMeta = {
      apple: { label: "APPLE KEYNOTE", tc: "00:08:14:24", bpm: "116 BPM · BEAT-LOCK" },
      duolingo: { label: "DUOLINGO LAUNCH", tc: "00:12:06:18", bpm: "124 BPM · BEAT-LOCK" },
      ghibli: { label: "GHIBLI HYBRID", tc: "00:16:22:09", bpm: "84 BPM · HYBRID" }
    };

    let currentIdx = 0;
    const play = stage.querySelector("[data-promo-play]");

    const positionThumb = (btn) => {
      if (!segControl || !segThumb || !btn) return;
      const cRect = segControl.getBoundingClientRect();
      const bRect = btn.getBoundingClientRect();
      if (!bRect.width) return;
      segThumb.style.setProperty("--seg-x", `${(bRect.left - cRect.left).toFixed(1)}px`);
      segThumb.style.setProperty("--seg-w", `${bRect.width.toFixed(1)}px`);
    };

    const setMode = (mode) => {
      const idx = Math.max(0, modes.indexOf(mode));
      const activeMode = modes[idx];
      currentIdx = idx;
      stage.dataset.promoMode = activeMode;
      const meta = modeMeta[activeMode];
      if (hudModeEl && meta) hudModeEl.textContent = meta.label;
      if (timecodeEl && meta) timecodeEl.textContent = meta.tc;
      if (bpmEl && meta) bpmEl.textContent = meta.bpm;
      tabs.forEach((tab) => {
        const active = tab.dataset.promoTab === activeMode;
        tab.setAttribute("aria-selected", active ? "true" : "false");
        if (active) positionThumb(tab);
      });
    };

    tabs.forEach((tab) => {
      tab.addEventListener("click", (e) => {
        e.stopPropagation();
        play.setAttribute("aria-pressed", "false");
        setMode(tab.dataset.promoTab);
      });
    });

    play.setAttribute("aria-pressed", String(!prefersReducedMotion()));
    play.addEventListener("click", (event) => {
      event.stopPropagation();
      const resume = play.getAttribute("aria-pressed") !== "true";
      play.setAttribute("aria-pressed", String(resume));
      if (resume) setMode(modes[(currentIdx + 1) % modes.length]);
    });

    const syncActiveThumb = () => {
      const active = tabs.find((t) => t.getAttribute("aria-selected") === "true") || tabs[0];
      positionThumb(active);
    };

    requestAnimationFrame(() => {
      setMode("apple");
      syncActiveThumb();
    });

    if (document.fonts?.ready) {
      document.fonts.ready.then(syncActiveThumb);
    }
    if ("ResizeObserver" in window && segControl) {
      new ResizeObserver(syncActiveThumb).observe(segControl);
    } else {
      window.addEventListener("resize", syncActiveThumb, { passive: true });
    }

    window.setInterval(() => {
      if (document.hidden || play.getAttribute("aria-pressed") !== "true") return;
      const rect = stage.getBoundingClientRect();
      if (!rect.width || rect.bottom < -120 || rect.top > window.innerHeight + 120) return;
      setMode(modes[(currentIdx + 1) % modes.length]);
    }, 3000);
  });

  /* ========================================================================
     11. LayQ HoloFoilCard 3D Refraction + 3 Google-Style Playable Toys + Avatar Egg
     ======================================================================== */
  document.querySelectorAll("[data-holo-card]").forEach((card) => {
    const MAX_TILT = 3.75;
    let holoRaf = 0;
    let lastEv = null;

    const updateHolo = () => {
      holoRaf = 0;
      if (!lastEv) return;
      const r = card.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const mx = Math.max(-1, Math.min(1, ((lastEv.clientX - r.left) / r.width) * 2 - 1));
      const my = Math.max(-1, Math.min(1, ((lastEv.clientY - r.top) / r.height) * 2 - 1));
      card.style.setProperty("--_mx", mx.toFixed(3));
      card.style.setProperty("--_my", my.toFixed(3));
      if (!prefersReducedMotion() && window.innerWidth > 768) {
        card.style.setProperty("--_rx", `${(-my * MAX_TILT).toFixed(2)}deg`);
        card.style.setProperty("--_ry", `${(mx * MAX_TILT).toFixed(2)}deg`);
      }
    };

    card.addEventListener("pointerenter", (ev) => {
      card.dataset.holoActive = "true";
      lastEv = ev;
      if (!holoRaf) holoRaf = requestAnimationFrame(updateHolo);
    });

    card.addEventListener("pointermove", (ev) => {
      card.dataset.holoActive = "true";
      lastEv = ev;
      if (!holoRaf) holoRaf = requestAnimationFrame(updateHolo);
    }, { passive: true });

    card.addEventListener("pointerleave", () => {
      delete card.dataset.holoActive;
      lastEv = null;
      card.style.setProperty("--_rx", "0deg");
      card.style.setProperty("--_ry", "0deg");
      card.style.setProperty("--_mx", "0");
      card.style.setProperty("--_my", "0");
    });

    // One-shot entrance specular shine ("shine=once")
    if (!prefersReducedMotion()) {
      setTimeout(() => {
        card.classList.add("holo-shine-once");
        setTimeout(() => card.classList.remove("holo-shine-once"), 1400);
      }, 420);
    }

    // Helper: spawn colorful geometric micro-sparks / confetti (out-of-flow, zero card resize)
    const SPARK_COLORS = ["#38bdf8", "#2563eb", "#2dd4bf", "#f59e0b", "#f97316", "#10b981"];
    const burstSparks = (originEl, count = 12, radius = 44) => {
      if (prefersReducedMotion() || !originEl) return;
      const oRect = originEl.getBoundingClientRect();
      const cRect = card.getBoundingClientRect();
      const cx = oRect.left - cRect.left + oRect.width / 2;
      const cy = oRect.top - cRect.top + oRect.height / 2;
      for (let i = 0; i < count; i++) {
        const spark = document.createElement("span");
        spark.className = "toy-spark-particle";
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const dist = radius * (0.65 + Math.random() * 0.65);
        spark.style.left = `${cx.toFixed(1)}px`;
        spark.style.top = `${cy.toFixed(1)}px`;
        spark.style.background = SPARK_COLORS[i % SPARK_COLORS.length];
        spark.style.borderRadius = i % 2 === 0 ? "50%" : "2px";
        spark.style.setProperty("--tx", `${(Math.cos(angle) * dist).toFixed(1)}px`);
        spark.style.setProperty("--ty", `${(Math.sin(angle) * dist - 8).toFixed(1)}px`);
        spark.style.setProperty("--rot", `${Math.round((Math.random() - 0.5) * 320)}deg`);
        card.appendChild(spark);
        setTimeout(() => spark.remove(), 760);
      }
    };

    // 3 Playable Micro-Toys (Book / 60fps Magnetic Compass / Snapping Isometric Cube)
    const dock = card.querySelector(".toy-dock");
    const bubble = card.querySelector("[data-toy-bubble]");
    const toyBtns = [...card.querySelectorAll("[data-toy]")];
    const lineIdxMap = new WeakMap();
    let bubbleHideTimer = 0;

    const showBubble = (btn, advance = false) => {
      if (!dock || !bubble || !btn) return;
      let lines = [];
      try { lines = JSON.parse(btn.dataset.lines || "[]"); } catch (_) {}
      if (!lines.length) return;
      let idx = lineIdxMap.get(btn) || 0;
      if (advance) {
        idx = (idx + 1) % lines.length;
        lineIdxMap.set(btn, idx);
      }
      const dRect = dock.getBoundingClientRect();
      const bRect = btn.getBoundingClientRect();
      const distFromRight = Math.max(14, dRect.right - (bRect.left + bRect.width / 2));
      bubble.style.setProperty("--bubble-caret-right", `${distFromRight.toFixed(1)}px`);
      bubble.textContent = lines[idx];
      bubble.dataset.open = "true";
      clearTimeout(bubbleHideTimer);
    };

    const scheduleHideBubble = (delay = 180) => {
      clearTimeout(bubbleHideTimer);
      bubbleHideTimer = window.setTimeout(() => {
        if (bubble) bubble.dataset.open = "false";
        toyBtns.forEach((b) => b.classList.remove("is-active"));
      }, delay);
    };

    // Toy 2: 60fps Live Cursor-Tracking Magnetic Compass with Spring Angular Inertia
    const compassBtn = card.querySelector('[data-toy="compass"]');
    const compassNeedle = card.querySelector("[data-compass-needle]");
    let compassCurrentDeg = 32;
    let compassTargetDeg = 32;
    let compassVel = 0;
    let compassSpinBonus = 0;
    let compassRaf = 0;

    const stepCompass = () => {
      const target = compassTargetDeg + compassSpinBonus;
      const diff = target - compassCurrentDeg;
      compassVel = (compassVel + diff * 0.16) * 0.76;
      compassCurrentDeg += compassVel;
      if (compassNeedle) {
        compassNeedle.style.setProperty("--compass-deg", `${compassCurrentDeg.toFixed(2)}deg`);
      }
      if (Math.abs(diff) > 0.12 || Math.abs(compassVel) > 0.12) {
        compassRaf = requestAnimationFrame(stepCompass);
      } else {
        compassRaf = 0;
      }
    };

    if (compassBtn && compassNeedle && !prefersReducedMotion()) {
      window.addEventListener("pointermove", (ev) => {
        const r = compassBtn.getBoundingClientRect();
        if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const rawDeg = (Math.atan2(ev.clientY - cy, ev.clientX - cx) * 180) / Math.PI + 90;
        // Shortest angular path relative to current target
        let delta = ((rawDeg - compassTargetDeg + 540) % 360) - 180;
        compassTargetDeg += delta;
        if (!compassRaf) compassRaf = requestAnimationFrame(stepCompass);
      }, { passive: true });
    }

    toyBtns.forEach((btn) => {
      const kind = btn.dataset.toy;
      btn.addEventListener("pointerenter", () => {
        toyBtns.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        showBubble(btn, false);
      });
      btn.addEventListener("focus", () => {
        toyBtns.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        showBubble(btn, false);
      });
      btn.addEventListener("pointerleave", () => scheduleHideBubble(220));
      btn.addEventListener("blur", () => scheduleHideBubble(150));

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        toyBtns.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        showBubble(btn, true);
        scheduleHideBubble(2400);

        if (kind === "book") {
          btn.classList.remove("is-flipping");
          void btn.offsetWidth;
          btn.classList.add("is-flipping");
          burstSparks(btn, 7, 32);
          setTimeout(() => btn.classList.remove("is-flipping"), 1300);
        } else if (kind === "compass") {
          compassSpinBonus += 720;
          if (!compassRaf) compassRaf = requestAnimationFrame(stepCompass);
          btn.classList.remove("is-pinging");
          void btn.offsetWidth;
          btn.classList.add("is-pinging");
          burstSparks(btn, 6, 30);
          setTimeout(() => btn.classList.remove("is-pinging"), 760);
        } else if (kind === "cube") {
          btn.classList.remove("is-snapped");
          void btn.offsetWidth;
          btn.classList.add("is-snapped");
          burstSparks(btn, 8, 34);
          setTimeout(() => btn.classList.remove("is-snapped"), 720);
        }
      });
    });

    // Hidden 3-Click Black-Cap Avatar Easter Egg!
    const avatarBtn = card.querySelector("[data-avatar-egg]");
    const stamp = card.querySelector("[data-holo-stamp]");
    let avatarClicks = 0;
    let avatarClickTimer = 0;
    let stampTimer = 0;

    if (avatarBtn) {
      avatarBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        avatarBtn.classList.remove("is-bouncing");
        void avatarBtn.offsetWidth;
        avatarBtn.classList.add("is-bouncing");
        setTimeout(() => avatarBtn.classList.remove("is-bouncing"), 240);

        avatarClicks += 1;
        clearTimeout(avatarClickTimer);
        avatarClickTimer = window.setTimeout(() => { avatarClicks = 0; }, 1400);

        if (avatarClicks >= 3) {
          avatarClicks = 0;
          burstSparks(avatarBtn, 16, 62);
          card.dataset.eggBurst = "true";
          card.classList.remove("holo-shine-once");
          void card.offsetWidth;
          card.classList.add("holo-shine-once");
          if (stamp) {
            stamp.textContent = avatarBtn.dataset.stamp || "★ EASTER EGG · SHIP IT!";
            stamp.dataset.visible = "true";
          }
          clearTimeout(stampTimer);
          stampTimer = window.setTimeout(() => {
            delete card.dataset.eggBurst;
            card.classList.remove("holo-shine-once");
            if (stamp) stamp.dataset.visible = "false";
          }, 3000);
        }
      });
    }
  });

  /* ========================================================================
     Orbital Thruster · Back-to-Top Launchpad (article & tutorial pages)
     States: idle | pressed | overcharge | launch | returning. Every visual beat
     is a CSS animation; JS only flips data attributes, drives the reading ring
     and the rAF scroll, and resets on animationend (no timers in the flight path).
     ======================================================================== */
  (() => {
    const pad = document.querySelector("[data-orbital-launchpad]");
    if (!pad) return;
    const btn = pad.querySelector(".orbital-pad");
    const ship = pad.querySelector(".orbital-ship");
    const arc = pad.querySelector(".orbital-arc");
    const hud = pad.querySelector(".orbital-hud");
    const hudHead = pad.querySelector(".orbital-hud-head");
    const hudText = pad.querySelector(".orbital-hud-text");
    const sparkLayer = pad.querySelector(".orbital-sparks");
    const shocks = [...pad.querySelectorAll(".orbital-shockwave")];
    if (!btn || !ship || !arc) return;
    const article = document.querySelector("article.prose");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const SHOW_AT = 260;
    const COMPLETE_AT = 0.985;
    const HOLD_MS = 280;
    const SQUAT_MS = 90;
    const MAG_RADIUS = 92;
    const labels = { idle: pad.dataset.labelIdle || "{pct}%", charge: pad.dataset.labelCharge || "", done: pad.dataset.labelDone || "100%" };
    const SPARK_COLORS = ["#38bdf8", "#f97316", "#2dd4bf", "#fde047", "#0ea5e9", "#14b8a6", "#fb923c"];

    let state = "idle";
    let visible = false;
    let progress = 0;
    let complete = false;
    let completeFlashed = false;
    let hover = false;
    let focused = false;
    let flashTimer = 0;
    let holdTimer = 0;
    let suppressClick = false;
    let ticking = false;
    let flight = 0;
    let articleTop = 0;
    let articleSpan = 1;
    let lastY = window.scrollY;
    let scrollingUp = false;
    const phoneLayout = window.matchMedia("(max-width: 767.98px)");

    const setState = (next) => {
      state = next;
      pad.dataset.state = next;
    };

    const measure = () => {
      if (!article) return;
      const rect = article.getBoundingClientRect();
      articleTop = rect.top + window.scrollY;
      articleSpan = Math.max(1, rect.height);
    };

    const renderHud = () => {
      const template = state === "overcharge" ? labels.charge : complete ? labels.done : labels.idle;
      const text = template.replace("{pct}", String(Math.round(progress * 100)));
      const cut = text.indexOf(" · ");
      const head = cut < 0 ? text : text.slice(0, cut);
      const tail = cut < 0 ? "" : text.slice(cut + 3);
      if (hudHead.textContent !== head) hudHead.textContent = head;
      if (hudText.textContent !== tail) hudText.textContent = tail;
      hud.dataset.split = String(cut >= 0);
    };

    const syncHud = () => {
      const armed = visible && (hover || focused);
      pad.dataset.armed = String(armed);
      const open = visible && (armed || state === "overcharge" || flashTimer !== 0);
      pad.dataset.hud = open ? "open" : "closed";
      if (open) renderHud();
    };

    const flashComplete = () => {
      clearTimeout(flashTimer);
      flashTimer = window.setTimeout(() => {
        flashTimer = 0;
        syncHud();
      }, 2200);
      syncHud();
    };

    /* -- Magnetic parallax: base ±6px, ship ±9px + ±7deg tilt, spring back on exit -- */
    const mag = { x: 0, y: 0, sx: 0, sy: 0, tilt: 0, tx: 0, ty: 0, tsx: 0, tsy: 0, ttilt: 0 };
    let magRaf = 0;
    const writeMagnet = () => {
      pad.style.setProperty("--mag-x", `${mag.x.toFixed(2)}px`);
      pad.style.setProperty("--mag-y", `${mag.y.toFixed(2)}px`);
      pad.style.setProperty("--ship-x", `${mag.sx.toFixed(2)}px`);
      pad.style.setProperty("--ship-y", `${mag.sy.toFixed(2)}px`);
      pad.style.setProperty("--ship-tilt", `${mag.tilt.toFixed(2)}deg`);
    };
    const stepMagnet = () => {
      const keys = [["x", "tx", 0.18], ["y", "ty", 0.18], ["sx", "tsx", 0.24], ["sy", "tsy", 0.24], ["tilt", "ttilt", 0.22]];
      let moving = false;
      for (const [key, target, k] of keys) {
        const diff = mag[target] - mag[key];
        if (Math.abs(diff) > 0.02) {
          mag[key] += diff * k;
          moving = true;
        } else {
          mag[key] = mag[target];
        }
      }
      writeMagnet();
      magRaf = moving ? requestAnimationFrame(stepMagnet) : 0;
    };
    const aimMagnet = (nx, ny) => {
      const len = Math.hypot(nx, ny);
      const scale = len > 1 ? 1 / len : 1;
      mag.tx = nx * scale * 6;
      mag.ty = ny * scale * 6;
      mag.tsx = nx * scale * 9;
      mag.tsy = ny * scale * 9;
      mag.ttilt = Math.max(-1, Math.min(1, nx)) * 7;
      if (!magRaf) magRaf = requestAnimationFrame(stepMagnet);
    };
    const releaseMagnet = () => aimMagnet(0, 0);

    window.addEventListener("pointermove", (event) => {
      if (!visible || event.pointerType !== "mouse" || !finePointer.matches || prefersReducedMotion()) return;
      if (state === "launch" || state === "returning") return;
      const rect = pad.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      if (Math.hypot(dx, dy) > MAG_RADIUS) {
        if (mag.tx || mag.ty || mag.ttilt) releaseMagnet();
        return;
      }
      // 1.6x gain so the pull reaches its cap well inside the field.
      aimMagnet((dx / MAG_RADIUS) * 1.6, (dy / MAG_RADIUS) * 1.6);
    }, { passive: true });
    document.documentElement.addEventListener("pointerleave", releaseMagnet);

    /* -- Reading progress, visibility and the 100% resonance -- */
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const raw = article
        ? (y + window.innerHeight - articleTop) / articleSpan
        : y / Math.max(1, docEl.scrollHeight - window.innerHeight);
      progress = Math.min(1, Math.max(0, raw));
      arc.style.strokeDashoffset = (100 - progress * 100).toFixed(2);

      // Phones: the disc sits over full-width text, so it steps aside while reading down
      // and docks back on any scroll up, at 100% or mid-flight.
      if (y < lastY - 6) scrollingUp = true;
      else if (y > lastY + 6) scrollingUp = false;
      if (Math.abs(y - lastY) > 6) lastY = y;
      const dodging = phoneLayout.matches && !scrollingUp && progress < COMPLETE_AT && state !== "launch";
      const nowVisible = y >= SHOW_AT && !dodging;
      if (nowVisible !== visible) {
        visible = nowVisible;
        pad.dataset.visible = String(visible);
        pad.inert = !visible;
        if (!visible) {
          hover = false;
          clearTimeout(holdTimer);
          releaseMagnet();
          if (state === "pressed" || state === "overcharge" || state === "returning") resetIdle();
        }
      }

      const nowComplete = progress >= COMPLETE_AT;
      if (nowComplete !== complete) {
        complete = nowComplete;
        pad.dataset.complete = String(complete);
        if (complete && visible && !completeFlashed && state !== "launch") {
          completeFlashed = true;
          flashComplete();
        }
      }
      syncHud();
    };
    const requestUpdate = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    /* -- Custom rAF flight: 1 - (1 - t)^3.4, handed back on wheel / touch / keys -- */
    const cancelFlight = () => {
      if (!flight) return;
      cancelAnimationFrame(flight);
      flight = 0;
    };
    const startFlight = (duration, delay) => {
      cancelFlight();
      const from = window.scrollY;
      const t0 = performance.now() + delay;
      const step = (now) => {
        const t = Math.min(1, Math.max(0, (now - t0) / duration));
        const eased = 1 - Math.pow(1 - t, 3.4);
        window.scrollTo({ top: from * (1 - eased), behavior: "instant" });
        flight = t < 1 ? requestAnimationFrame(step) : 0;
      };
      flight = requestAnimationFrame(step);
    };
    const NAV_KEYS = new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "]);
    window.addEventListener("wheel", cancelFlight, { passive: true });
    window.addEventListener("touchstart", cancelFlight, { passive: true });
    window.addEventListener("touchmove", cancelFlight, { passive: true });
    window.addEventListener("keydown", (event) => {
      if (flight && NAV_KEYS.has(event.key) && event.target !== btn) cancelFlight();
    });

    const spawnSparks = (count, overcharged, delay) => {
      if (!sparkLayer) return;
      const frag = document.createDocumentFragment();
      const spread = overcharged ? 1.32 : 1.08;
      for (let i = 0; i < count; i++) {
        const spark = document.createElement("span");
        spark.className = "orbital-spark";
        if (i % 3 === 2) spark.dataset.shape = "shard";
        // Fan centred straight down from the nozzle (screen y grows downward).
        const angle = Math.PI / 2 + ((i / Math.max(1, count - 1)) * 2 - 1) * spread + (Math.random() - 0.5) * 0.28;
        const dist = (overcharged ? 38 : 30) + Math.random() * (overcharged ? 42 : 30);
        const size = 2 + Math.random() * (overcharged ? 2.6 : 2);
        spark.style.setProperty("--tx", `${(Math.cos(angle) * dist).toFixed(1)}px`);
        spark.style.setProperty("--ty", `${(Math.sin(angle) * dist * 0.78).toFixed(1)}px`);
        spark.style.setProperty("--s", `${size.toFixed(1)}px`);
        spark.style.setProperty("--c", SPARK_COLORS[i % SPARK_COLORS.length]);
        spark.style.setProperty("--d", `${Math.round(delay + Math.random() * 60)}ms`);
        spark.style.setProperty("--life", `${Math.round(560 + Math.random() * 260)}ms`);
        spark.addEventListener("animationend", () => spark.remove(), { once: true });
        frag.appendChild(spark);
      }
      sparkLayer.appendChild(frag);
    };

    const fireShockwaves = (overcharged) => {
      shocks.forEach((ring, index) => {
        ring.classList.remove("is-firing");
        if (index > 0 && !overcharged) return;
        void ring.offsetWidth;
        ring.classList.add("is-firing");
      });
    };
    shocks.forEach((ring) => ring.addEventListener("animationend", () => ring.classList.remove("is-firing")));

    const resetIdle = () => {
      clearTimeout(holdTimer);
      pad.dataset.overcharge = "false";
      setState("idle");
      syncHud();
    };

    const launch = (overcharged) => {
      clearTimeout(holdTimer);
      if (prefersReducedMotion()) {
        resetIdle();
        window.scrollTo({ top: 0, behavior: "instant" });
        return;
      }
      if (state === "launch") return;
      const squat = overcharged ? 0 : SQUAT_MS;
      const flightMs = overcharged ? 420 : 560;
      releaseMagnet();
      pad.dataset.overcharge = String(overcharged);
      pad.style.setProperty("--flight-ms", `${flightMs + squat}ms`);
      pad.style.setProperty("--shock-delay", `${squat}ms`);
      setState("launch");
      syncHud();
      fireShockwaves(overcharged);
      spawnSparks(overcharged ? 18 : 12, overcharged, squat);
      startFlight(flightMs, squat);
    };

    ship.addEventListener("animationend", (event) => {
      if (event.target !== ship) return;
      if (event.animationName === "orbital-liftoff") {
        pad.dataset.overcharge = "false";
        // Arrived (hidden): park silently in the hangar. Interrupted: glide back in.
        if (visible) setState("returning");
        else setState("idle");
        syncHud();
      } else if (event.animationName === "orbital-return") {
        setState("idle");
        syncHud();
      }
    });

    /* -- Press, hold-to-overcharge, release -- */
    btn.addEventListener("pointerdown", (event) => {
      suppressClick = false;
      if (event.button !== 0 || prefersReducedMotion()) return;
      if (state !== "idle" && state !== "returning") return;
      setState("pressed");
      syncHud();
      clearTimeout(holdTimer);
      holdTimer = window.setTimeout(() => {
        if (state !== "pressed") return;
        pad.dataset.overcharge = "true";
        setState("overcharge");
        syncHud();
      }, HOLD_MS);
    });
    btn.addEventListener("pointerup", (event) => {
      if (event.button !== 0 || (state !== "pressed" && state !== "overcharge")) return;
      suppressClick = true;
      launch(state === "overcharge");
    });
    btn.addEventListener("pointercancel", () => {
      if (state === "pressed" || state === "overcharge") resetIdle();
    });
    btn.addEventListener("click", () => {
      // Pointer presses already launched on pointerup; this path serves Enter / Space.
      if (suppressClick) {
        suppressClick = false;
        return;
      }
      launch(false);
    });
    btn.addEventListener("contextmenu", (event) => event.preventDefault());

    btn.addEventListener("pointerenter", (event) => {
      if (event.pointerType !== "mouse" || !finePointer.matches) return;
      hover = true;
      syncHud();
    });
    btn.addEventListener("pointerleave", (event) => {
      if (event.pointerType === "mouse") {
        hover = false;
        if ((event.buttons & 1) && (state === "pressed" || state === "overcharge")) resetIdle();
        syncHud();
      }
    });
    btn.addEventListener("focus", () => {
      focused = btn.matches(":focus-visible");
      syncHud();
    });
    btn.addEventListener("blur", () => {
      focused = false;
      syncHud();
    });

    measure();
    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", () => {
      measure();
      requestUpdate();
    }, { passive: true });
    window.addEventListener("load", () => {
      measure();
      requestUpdate();
    }, { once: true });
    if (article && "ResizeObserver" in window) {
      new ResizeObserver(() => {
        measure();
        requestUpdate();
      }).observe(article);
    }
  })();
})();
