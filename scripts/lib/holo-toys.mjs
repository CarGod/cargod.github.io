const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

const TOY_COPY = {
  'zh-CN': {
    dockLabel: '互动徽章：学习者、探索者、构建者',
    avatarTitle: '点点看？',
    easterStamp: '★ EASTER EGG · SHIP IT!',
    bookLabel: '学习者（点击翻页）',
    bookLines: [
      '学习者 · 永远对新知上头 ✨',
      '翻开一页 · 把未知变成手艺 📖',
      '好奇心 +1 · 保持空杯心态 💡'
    ],
    compassLabel: '探索者（跟随鼠标的磁力罗盘）',
    compassLines: [
      '探索者 · 正在向未知校准航向 🧭',
      '罗盘锁定 · 跟着好奇心走 ✦',
      '期待下一次意外发现 🌊'
    ],
    cubeLabel: '构建者（点击磁吸拼合积木）',
    cubeLines: [
      '构建者 · 把想法敲成真家伙 🛠️',
      '咔哒拼合 · 0→1 交付完成 🧊',
      '少空谈 · 先做一个能跑的原型 ⚡'
    ]
  },
  'zh-TW': {
    dockLabel: '互動徽章：學習者、探索者、構建者',
    avatarTitle: '點點看？',
    easterStamp: '★ EASTER EGG · SHIP IT!',
    bookLabel: '學習者（點擊翻頁）',
    bookLines: [
      '學習者 · 永遠對新知上頭 ✨',
      '翻開一頁 · 把未知變成手藝 📖',
      '好奇心 +1 · 保持空杯心態 💡'
    ],
    compassLabel: '探索者（跟隨滑鼠的磁力羅盤）',
    compassLines: [
      '探索者 · 正在向未知校準航向 🧭',
      '羅盤鎖定 · 跟著好奇心走 ✦',
      '期待下一次意外發現 🌊'
    ],
    cubeLabel: '構建者（點擊磁吸拼合積木）',
    cubeLines: [
      '構建者 · 把想法敲成真傢伙 🛠️',
      '喀噠拼合 · 0→1 交付完成 🧊',
      '少空談 · 先做一個能跑的原型 ⚡'
    ]
  },
  en: {
    dockLabel: 'Interactive badges: Learner, Explorer, Builder',
    avatarTitle: 'Click for a surprise',
    easterStamp: '★ EASTER EGG · SHIP IT!',
    bookLabel: 'Learner (click to flip)',
    bookLines: [
      'Learner · Always curious ✨',
      'Page turned · Turning curiosity into craft 📖',
      'Curiosity +1 · Stay a beginner 💡'
    ],
    compassLabel: 'Explorer (live magnetic compass)',
    compassLines: [
      'Explorer · Calibrating toward the unknown 🧭',
      'Bearing locked · Following curiosity ✦',
      'Expect the unexpected 🌊'
    ],
    cubeLabel: 'Builder (click to snap cube)',
    cubeLines: [
      'Builder · Turning ideas into real things 🛠️',
      'Snapped tight · Ready to ship 🧊',
      'Less talk · Build a working prototype ⚡'
    ]
  },
  ja: {
    dockLabel: 'インタラクティブバッジ：学習者・探索者・構築者',
    avatarTitle: 'クリックしてみて？',
    easterStamp: '★ EASTER EGG · SHIP IT!',
    bookLabel: '学習者（クリックでページをめくる）',
    bookLines: [
      '学習者 · いつでも新しい知に夢中 ✨',
      'ページをめくる · 好奇心を技へ 📖',
      '好奇心 +1 · 初心を忘れない 💡'
    ],
    compassLabel: '探索者（カーソルを追う磁力コンパス）',
    compassLines: [
      '探索者 · 未知へ針を合わせる 🧭',
      '方位ロック · 面白そうな方角へ ✦',
      '予期せぬ発見を期待する 🌊'
    ],
    cubeLabel: '構築者（クリックでブロック結合）',
    cubeLines: [
      '構築者 · アイデアを動く形に 🛠️',
      'カチッと結合 · 0→1 を届ける 🧊',
      'まず動くプロトタイプを作る ⚡'
    ]
  },
  ko: {
    dockLabel: '인터랙티브 배지: 학습자, 탐험가, 빌더',
    avatarTitle: '눌러볼까요?',
    easterStamp: '★ EASTER EGG · SHIP IT!',
    bookLabel: '학습자 (클릭하여 펼치기)',
    bookLines: [
      '학습자 · 언제나 새로운 배움에 몰입 ✨',
      '책장 넘김 · 호기심을 실력으로 📖',
      '호기심 +1 · 초심을 유지하기 💡'
    ],
    compassLabel: '탐험가 (커서를 따라가는 자석 나침반)',
    compassLines: [
      '탐험가 · 미지를 향해 나침반 정렬 🧭',
      '방위 고정 · 호기심이 이끄는 곳으로 ✦',
      '뜻밖의 발견을 기대하며 🌊'
    ],
    cubeLabel: '빌더 (클릭하여 큐브 조립)',
    cubeLines: [
      '빌더 · 아이디어를 실제 제품으로 🛠️',
      '찰칵 결합 · 0→1 바로 출항 🧊',
      '말보다 먼저 동작하는 프로토타입 ⚡'
    ]
  },
  es: {
    dockLabel: 'Insignias interactivas: Aprendiz, Explorador, Constructor',
    avatarTitle: '¿Haz clic?',
    easterStamp: '★ EASTER EGG · SHIP IT!',
    bookLabel: 'Aprendiz (clic para pasar página)',
    bookLines: [
      'Aprendiz · Curiosidad sin pausa ✨',
      'Página abierta · De curiosidad a oficio 📖',
      'Curiosidad +1 · Mente de principiante 💡'
    ],
    compassLabel: 'Explorador (brújula magnética en vivo)',
    compassLines: [
      'Explorador · Rumbo hacia lo desconocido 🧭',
      'Rumbo fijado · Siguiendo la chispa ✦',
      'Espera lo inesperado 🌊'
    ],
    cubeLabel: 'Constructor (clic para ensamblar cubo)',
    cubeLines: [
      'Constructor · Ideas hechas realidad 🛠️',
      'Encaje perfecto · Listo para lanzar 🧊',
      'Menos teoría · Un prototipo real ⚡'
    ]
  }
};

export function renderHeroProfileAuthor(locale = 'zh-CN') {
  const c = TOY_COPY[locale] || TOY_COPY['zh-CN'];
  return `<div class="ledger-author">
  <button class="ledger-avatar-btn" type="button" data-avatar-egg data-stamp="${esc(c.easterStamp)}" aria-label="Luffy Liu · ${esc(c.avatarTitle)}" title="${esc(c.avatarTitle)}">
    <img class="ledger-avatar" src="/assets/luffy-avatar.png" width="46" height="46" alt="Luffy Liu">
  </button>
  <div class="ledger-author-meta">
    <strong>Luffy Liu</strong>
    <div class="toy-dock" role="group" aria-label="${esc(c.dockLabel)}">
      <button class="toy-btn toy-btn--book" type="button" data-toy="book" data-lines="${esc(JSON.stringify(c.bookLines))}" aria-label="${esc(c.bookLabel)}">
        <svg class="toy-svg toy-book-svg" viewBox="0 0 28 28" width="22" height="22" fill="none" aria-hidden="true">
          <path class="book-spark book-spark-a" d="M14 2.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" fill="#f59e0b"/>
          <circle class="book-spark book-spark-b" cx="21.5" cy="5.5" r="1.2" fill="#38bdf8"/>
          <path class="book-page-left" d="M14 11.2C11.5 9.6 8.2 9.4 5 10.4v11.2c3.2-1 6.5-.8 9 .8V11.2Z" fill="#e0f2fe" stroke="#2563eb" stroke-width="1.5" stroke-linejoin="round"/>
          <path class="book-page-right" d="M14 11.2c2.5-1.6 5.8-1.8 9-.8v11.2c-3.2-1-6.5-.8-9 .8V11.2Z" fill="#fef3c7" stroke="#2563eb" stroke-width="1.5" stroke-linejoin="round"/>
          <path class="book-flip-leaf" d="M14 11.2c2.2-1.4 5.1-1.6 7.8-.7v10.6c-2.7-.9-5.6-.7-7.8.7V11.2Z" fill="#ffffff" stroke="#0ea5e9" stroke-width="1.2" stroke-linejoin="round"/>
          <path d="M7.6 13.8h3.6M7.6 16.6h3.2" stroke="#2563eb" stroke-width="1.15" stroke-linecap="round" opacity="0.65"/>
          <path d="M16.8 13.8h3.6M16.8 16.6h3.2" stroke="#d97706" stroke-width="1.15" stroke-linecap="round" opacity="0.65"/>
        </svg>
      </button>
      <button class="toy-btn toy-btn--compass" type="button" data-toy="compass" data-lines="${esc(JSON.stringify(c.compassLines))}" aria-label="${esc(c.compassLabel)}">
        <span class="compass-sonar" aria-hidden="true"></span>
        <svg class="toy-svg toy-compass-svg" viewBox="0 0 28 28" width="22" height="22" fill="none" aria-hidden="true">
          <circle cx="14" cy="14" r="10.2" fill="var(--toy-dial-bg)" stroke="var(--toy-dial-ring)" stroke-width="1.5"/>
          <path d="M14 5.4v1.8M14 20.8v1.8M5.4 14h1.8M20.8 14h1.8" stroke="var(--toy-tick)" stroke-width="1.25" stroke-linecap="round"/>
          <g class="compass-needle" data-compass-needle>
            <polygon points="14,6.4 16.3,14 11.7,14" fill="#f97316"/>
            <polygon points="14,21.6 16.3,14 11.7,14" fill="#2563eb"/>
            <circle cx="14" cy="14" r="1.7" fill="#ffffff" stroke="#0f172a" stroke-width="0.9"/>
          </g>
        </svg>
      </button>
      <button class="toy-btn toy-btn--cube" type="button" data-toy="cube" data-lines="${esc(JSON.stringify(c.cubeLines))}" aria-label="${esc(c.cubeLabel)}">
        <svg class="toy-svg toy-cube-svg" viewBox="0 0 28 28" width="22" height="22" fill="none" aria-hidden="true">
          <g class="cube-piece cube-piece--top">
            <polygon points="14,4.8 22,9.2 14,13.6 6,9.2" fill="#f59e0b" stroke="#b45309" stroke-width="1.1" stroke-linejoin="round"/>
          </g>
          <g class="cube-piece cube-piece--left">
            <polygon points="6,10.2 13.5,14.3 13.5,22.8 6,18.7" fill="#2563eb" stroke="#1e40af" stroke-width="1.1" stroke-linejoin="round"/>
          </g>
          <g class="cube-piece cube-piece--right">
            <polygon points="22,10.2 14.5,14.3 14.5,22.8 22,18.7" fill="#14b8a6" stroke="#0f766e" stroke-width="1.1" stroke-linejoin="round"/>
          </g>
        </svg>
      </button>
      <div class="toy-bubble" data-toy-bubble role="status" aria-live="polite"></div>
    </div>
  </div>
</div>`;
}
