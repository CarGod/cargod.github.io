import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ASSET_ROOT = path.join(
  REPO_ROOT,
  "content/blog/2026/10/hunger-beats-tenure/assets"
);

const FONTS = {
  "zh-CN": "PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, sans-serif",
  "zh-TW": "PingFang TC, Noto Sans CJK TC, Microsoft JhengHei, sans-serif",
  en: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Arial, sans-serif",
  ja: "Hiragino Sans, Yu Gothic, Noto Sans CJK JP, sans-serif",
  ko: "Apple SD Gothic Neo, Noto Sans CJK KR, Malgun Gothic, sans-serif",
  es: "Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Arial, sans-serif"
};

export const assets = {
  cover: { output: "cover-hunger-beats-tenure", version: "v1", width: 1410, height: 600 },
  diagram01: { output: "diagram-01-fresh-perspective", version: "v1", width: 1080, height: 780 },
  diagram02: { output: "diagram-02-five-step-playbook", version: "v1", width: 1080, height: 880 }
};

export const localeData = {
  "zh-CN": {
    fileLocale: "zh-cn",
    cover: {
      brand: "FELIX RIESEBERG · ESSAY",
      title: "进取心胜过资历：给初级工程师的建议",
      description: "现代编辑风几何封面：左侧为文章标题，右侧以突破层级栅栏的上升轨迹与原型拱门几何徽章展现新视角与执行力。",
      lines: ["进取心胜过资历：", "给初级工程师的建议"],
      subtitle: "新鲜视角 · 周末原型 · 直接创造业务价值",
      meta: "2026.10 · SOFTWARE ENGINEERING",
      titleSize: 52,
      titleY: 244,
      lineHeight: 80,
      subY: 392,
      subSize: 22
    },
    diagram01: {
      indexTag: "01 / PERSPECTIVE",
      titleMeta: "资深惯性盲区与新人视角的对比",
      title: "资深惯性 vs 新人视角",
      subtitle: "为什么缺乏话语权的新人，反而更容易看见被习以为常的阻力与机会",
      left: {
        heading: "资深惯性",
        badge: "习以为常",
        flow: ["过往经验", "默认不可行", "不再核实"],
        points: [
          ["把早年的约束当成常识，默认“肯定不行”"],
          ["对产品里的摩擦早已麻木，难以体会新用户感受"],
          ["依赖层层审批与漫长 PRD，才敢启动一次尝试"]
        ],
        pill: "懂的越多，有时反而越谨慎、越容易止步"
      },
      right: {
        heading: "新人视角",
        badge: "低成本验证",
        flow: ["保持好奇", "直接求证", "原型说话"],
        points: [
          ["没背过“为什么不可能”的包袱，敢直接去问"],
          ["自带外部用户同理心，一眼看到体验痛点"],
          ["借助 AI 降低执行成本，用可运行成果赢得信任"]
        ],
        pill: "组织变化很慢，但好消息是：执行不再昂贵"
      },
      footer: "你的影响力，越来越不受你在旧框架上积累了多少年资历的限制"
    },
    diagram02: {
      indexTag: "02 / PLAYBOOK",
      titleMeta: "给初级工程师的五步行动路线图",
      title: "跨越资历限制的五步行动",
      subtitle: "不必等地位与头衔，用一个聚焦的周末原型直接证明业务价值",
      steps: [
        { num: "01", title: "瞄准业务影响，而非待办清单", desc: "靠近公司赚钱与核心目标的部分，理解你上级的上级真正关心什么。", chip: "业务对齐" },
        { num: "02", title: "选一个足够大胆的想法", desc: "提出几个一旦成功就能大幅拉升核心目标的方案，敢于有雄心。", chip: "放大格局" },
        { num: "03", title: "用一个周末直接做出来", desc: "借 AI 做出可运行原型，直接越过冗长的 PRD 撰写与游说排队。", chip: "周末原型" },
        { num: "04", title: "只聚焦一个好点子", desc: "别把三个好点子埋在二十个坏点子里，让领导一眼看懂机会所在。", chip: "克制聚焦" },
        { num: "05", title: "放大你的新人视角优势", desc: "做产品发挥用户同理心，做基础设施敢于挑战“从来如此”的假设。", chip: "新人红利" }
      ],
      footer: "像 Claude Code 图形界面原型一样：用可运行作品证明品味与执行力"
    }
  },
  "zh-TW": {
    fileLocale: "zh-tw",
    cover: {
      brand: "FELIX RIESEBERG · ESSAY",
      title: "進取心勝過資歷：給初級工程師的建議",
      description: "現代編輯風幾何封面：左側為文章標題，右側以突破層級柵欄的上升軌跡與原型拱門幾何徽章展現新視角與執行力。",
      lines: ["進取心勝過資歷：", "給初級工程師的建議"],
      subtitle: "新鮮視角 · 週末原型 · 直接創造業務價值",
      meta: "2026.10 · SOFTWARE ENGINEERING",
      titleSize: 52,
      titleY: 244,
      lineHeight: 80,
      subY: 392,
      subSize: 22
    },
    diagram01: {
      indexTag: "01 / PERSPECTIVE",
      titleMeta: "資深慣性盲區與新人視角的對比",
      title: "資深慣性 vs 新人視角",
      subtitle: "為什麼缺乏話語權的新人，反而更容易看見被習以為常的阻力與機會",
      left: {
        heading: "資深慣性",
        badge: "習以為常",
        flow: ["過往經驗", "預設不可行", "不再核實"],
        points: [
          ["把早年的限制當成常識，預設「肯定不行」"],
          ["對產品裡的摩擦早已麻木，難體會新使用者感受"],
          ["依賴層層審批與漫長 PRD，才敢啟動一次嘗試"]
        ],
        pill: "懂的愈多，有時反而愈謹慎、愈容易止步"
      },
      right: {
        heading: "新人視角",
        badge: "低成本驗證",
        flow: ["保持好奇", "直接求證", "原型說話"],
        points: [
          ["沒背過「為什麼不可能」的包袱，敢直接去問"],
          ["自帶外部使用者同理心，一眼看見體驗痛點"],
          ["藉助 AI 降低執行成本，用可運行成果贏得信任"]
        ],
        pill: "組織變化很慢，但好消息是：執行不再昂貴"
      },
      footer: "你的影響力，愈來愈不受你在舊框架上累積了多少年資歷的限制"
    },
    diagram02: {
      indexTag: "02 / PLAYBOOK",
      titleMeta: "給初級工程師的五步行動路線圖",
      title: "跨越資歷限制的五步行動",
      subtitle: "不必等地位與頭銜，用一個聚焦的週末原型直接證明業務價值",
      steps: [
        { num: "01", title: "瞄準業務影響，而非待辦清單", desc: "靠近公司賺錢與核心目標的部分，理解你上級的上級真正關心什麼。", chip: "業務對齊" },
        { num: "02", title: "選一個足夠大膽的想法", desc: "提出幾個一旦成功就能大幅拉升核心目標的方案，敢於有雄心。", chip: "放大格局" },
        { num: "03", title: "用一個週末直接做出來", desc: "借 AI 做出可運行原型，直接越過冗長的 PRD 撰寫與遊說排隊。", chip: "週末原型" },
        { num: "04", title: "只聚焦一個好點子", desc: "別把三個好點子埋在二十個壞點子裡，讓主管一眼看懂機會所在。", chip: "克制聚焦" },
        { num: "05", title: "放大你的新人視角優勢", desc: "做產品發揮使用者同理心，做基礎設施敢於挑戰「從來如此」的假設。", chip: "新人紅利" }
      ],
      footer: "像 Claude Code 圖形介面原型一樣：用可運行作品證明品味與執行力"
    }
  },
  en: {
    fileLocale: "en",
    cover: {
      brand: "FELIX RIESEBERG · ESSAY",
      title: "Hunger beats tenure: Advice for junior engineers",
      description: "Modern editorial geometric cover with the title on the left and a bold ascending vector breaking past tenure bars toward a prototype arch emblem on the right.",
      lines: ["Hunger Beats Tenure:", "Advice for Junior", "Engineers"],
      subtitle: "Fresh Eyes · Weekend Prototypes · Business Impact",
      meta: "2026.10 · SOFTWARE ENGINEERING",
      titleSize: 48,
      titleY: 208,
      lineHeight: 66,
      subY: 412,
      subSize: 21
    },
    diagram01: {
      indexTag: "01 / PERSPECTIVE",
      titleMeta: "Comparing tenure blind spots versus a newcomer's fresh perspective",
      title: "Tenure Inertia vs. Fresh Perspective",
      subtitle: "Why newcomers with little status often spot opportunities veterans stopped seeing",
      left: {
        heading: "Tenure Inertia",
        badge: "Learned Limits",
        flow: ["Old Rules", "Assume No", "Stop Asking"],
        points: [
          ["Old constraints turn into unverified", "“common knowledge”"],
          ["Daily familiarity numbs empathy for", "external user friction"],
          ["Waiting on layers of PRDs and sign-offs", "before building anything"]
        ],
        pill: "The more you know an industry, the more timid you grow"
      },
      right: {
        heading: "Fresh Perspective",
        badge: "Cheap Execution",
        flow: ["Stay Curious", "Just Ask", "Show Prototype"],
        points: [
          ["Unburdened by reasons why something", "is “impossible”—simply checks"],
          ["Natural empathy for how outsiders", "actually experience the product"],
          ["AI drops build cost so working demos", "speak louder than rank"]
        ],
        pill: "Org charts move slowly, but execution is no longer expensive"
      },
      footer: "Your impact is less constrained than ever by how many years you spent on frameworks"
    },
    diagram02: {
      indexTag: "02 / PLAYBOOK",
      titleMeta: "Five-step playbook for junior engineers to create outsized impact",
      title: "Five Steps to Outrun Tenure",
      subtitle: "Skip waiting for permission—build one focused weekend prototype that proves value",
      steps: [
        { num: "01", title: "Prioritize business impact over tickets", desc: "Move close to how the company wins and understand your skip-level goals.", chip: "Impact First" },
        { num: "02", title: "Pick a bold, high-leverage idea", desc: "Propose bets that materially lift the team's odds of hitting core goals.", chip: "Be Ambitious" },
        { num: "03", title: "Build it over a weekend", desc: "Use AI to ship a working prototype—leapfrog long PRDs and lobbying loops.", chip: "Ship Fast" },
        { num: "04", title: "Focus ruthlessly on one good idea", desc: "Never bury three good ideas inside twenty bad ones; keep the message crisp.", chip: "One Bet" },
        { num: "05", title: "Exploit your newcomer perspective", desc: "Bring fresh user empathy on product, or question “impossible” infra myths.", chip: "Fresh Eyes" }
      ],
      footer: "Like the weekend Claude Code GUI prototype: let taste, empathy, and working software speak"
    }
  },
  ja: {
    fileLocale: "ja",
    cover: {
      brand: "FELIX RIESEBERG · ESSAY",
      title: "意欲は年功に勝る：若手エンジニアへの助言",
      description: "モダンな幾何学エディトリアルカバー。左側にタイトル、右側に年功の層を突き抜けてプロトタイプへ到達する軌跡図形を配置。",
      lines: ["意欲は年功に勝る：", "若手エンジニアへの助言"],
      subtitle: "新鮮な視点 · 週末プロトタイプ · 事業への貢献",
      meta: "2026.10 · SOFTWARE ENGINEERING",
      titleSize: 48,
      titleY: 246,
      lineHeight: 78,
      subY: 394,
      subSize: 21
    },
    diagram01: {
      indexTag: "01 / PERSPECTIVE",
      titleMeta: "ベテランの慣性と新人の新鮮な視点の比較",
      title: "古参の慣性 vs 新鮮な視点",
      subtitle: "発言権の少ない若手こそ、見過ごされた障害と好機に気づける理由",
      left: {
        heading: "古参の慣性",
        badge: "思い込み",
        flow: ["過去の制約", "無理と決めつけ", "確かめない"],
        points: [
          ["以前の制約を常識とみなし「不可能」と思い込む"],
          ["製品に慣れすぎて外部ユーザーの不便を感じにくい"],
          ["PRD や多段承認を待つうちに挑戦の熱が冷める"]
        ],
        pill: "業界を知るほど慎重になり、挑む前に引き返しやすい"
      },
      right: {
        heading: "新鮮な視点",
        badge: "実行コスト低下",
        flow: ["違和感を拾う", "直接確かめる", "動く試作"],
        points: [
          ["「できない理由」を学んでいないから素直に試せる"],
          ["外部ユーザーに近い目線で製品の良し悪しが分かる"],
          ["AI で試作コストが激減し、動く成果物で信頼を得る"]
        ],
        pill: "組織の変化は遅くても、実行はもはや高価ではない"
      },
      footer: "生み出せる影響力は、フレームワークの経験年数に縛られなくなっている"
    },
    diagram02: {
      indexTag: "02 / PLAYBOOK",
      titleMeta: "若手エンジニアのための5ステップ実践ガイド",
      title: "年功を超えるための5ステップ",
      subtitle: "肩書きを待たず、一つの週末プロトタイプで事業価値を直接示す",
      steps: [
        { num: "01", title: "作業消化より事業インパクトを優先", desc: "会社が価値を生む現場に近づき、上司の上司が追う目標を理解する。", chip: "事業目線" },
        { num: "02", title: "大胆なアイデアを選ぶ", desc: "うまくいけば組織の目標達成を大きく押し上げる野心的な案を出す。", chip: "大胆な挑戦" },
        { num: "03", title: "週末ひとつで動く試作を作る", desc: "AI を活かして試作を完成させ、長い PRD や根回しの工程を飛び越える。", chip: "週末試作" },
        { num: "04", title: "良いアイデア一つに絞る", desc: "3つの良案を20の凡案に埋めない。好機を一目で伝える明快さを保つ。", chip: "一点集中" },
        { num: "05", title: "新人ならではの視点を活かす", desc: "製品ではユーザー共感、基盤では「不可能」の前提を疑う強みを使う。", chip: "新鮮な目" }
      ],
      footer: "週末の Claude Code GUI 試作のように、動くプロトタイプでセンスと実行力を示す"
    }
  },
  ko: {
    fileLocale: "ko",
    cover: {
      brand: "FELIX RIESEBERG · ESSAY",
      title: "열의는 연차를 이긴다: 주니어 엔지니어에게 전하는 조언",
      description: "모던 에디토리얼 기하학 커버. 왼쪽에 제목, 오른쪽에 연차의 벽을 뚫고 프로토타입으로 도약하는 상승 궤적 기하학 도형을 배치했습니다.",
      lines: ["열의는 연차를 이긴다:", "주니어 엔지니어에게", "전하는 조언"],
      subtitle: "새로운 시각 · 주말 프로토타입 · 사업 임팩트",
      meta: "2026.10 · SOFTWARE ENGINEERING",
      titleSize: 48,
      titleY: 208,
      lineHeight: 68,
      subY: 416,
      subSize: 21
    },
    diagram01: {
      indexTag: "01 / PERSPECTIVE",
      titleMeta: "연차의 관성과 신입의 새로운 시각 비교",
      title: "연차의 관성 vs 새로운 시각",
      subtitle: "발언권이 적은 주니어가 오히려 익숙해진 장애물과 기회를 발견하는 이유",
      left: {
        heading: "연차의 관성",
        badge: "익숙한 한계",
        flow: ["옛 제약", "불가능 단정", "확인 생략"],
        points: [
          ["예전 제약을 상식으로 굳혀 '원래 안 된다'고 단정"],
          ["제품에 너무 익숙해져 외부 사용자 불편에 무뎌짐"],
          ["긴 PRD와 단계별 승인을 기다리느라 시도가 늦어짐"]
        ],
        pill: "업계를 많이 알수록 조심스러워지고 먼저 포기하기 쉽다"
      },
      right: {
        heading: "새로운 시각",
        badge: "실행 비용 급감",
        flow: ["이상함 포착", "직접 확인", "프로토타입"],
        points: [
          ["'안 되는 이유'를 배우지 않아 편견 없이 직접 묻는다"],
          ["외부 사용자에 가까운 공감력으로 제품 결함을 본다"],
          ["AI로 실행 비용이 낮아져 작동하는 결과물로 설득한다"]
        ],
        pill: "조직은 천천히 변하지만, 실행은 더 이상 비싸지 않다"
      },
      footer: "당신이 낼 수 있는 영향력은 프레임워크 연차에 점점 덜 묶이고 있다"
    },
    diagram02: {
      indexTag: "02 / PLAYBOOK",
      titleMeta: "주니어 엔지니어를 위한 5단계 실행 전략",
      title: "연차를 뛰어넘는 5단계 실행법",
      subtitle: "직급을 기다리지 말고, 하나로 좁힌 주말 프로토타입으로 가치를 증명하라",
      steps: [
        { num: "01", title: "할 일 목록보다 사업 임팩트를 우선", desc: "회사가 돈을 버는 핵심에 가까이 가고, 상사의 상사가 쫓는 목표를 파악한다.", chip: "임팩트 우선" },
        { num: "02", title: "과감한 아이디어 하나를 고른다", desc: "성공하면 조직 목표 달성 확률을 크게 높일 야심 찬 아이디어를 낸다.", chip: "과감한 베팅" },
        { num: "03", title: "주말 하나를 써서 직접 만든다", desc: "AI로 작동하는 프로토타입을 만들어 긴 PRD와 설득 절차를 단숨에 넘는다.", chip: "주말 시제품" },
        { num: "04", title: "좋은 아이디어 하나에 집중한다", desc: "좋은 아이디어 셋을 나쁜 스무 개 속에 묻지 말고 기회를 선명히 보여 준다.", chip: "핵심 집중" },
        { num: "05", title: "신입의 새로운 시각을 극대화한다", desc: "제품에선 사용자 공감을, 인프라에선 '불가능' 통념을 깨는 힘으로 쓴다.", chip: "신선한 눈" }
      ],
      footer: "주말에 만든 Claude Code GUI처럼, 작동하는 프로토타입으로 안목과 실행력을 증명하라"
    }
  },
  es: {
    fileLocale: "es",
    cover: {
      brand: "FELIX RIESEBERG · ESSAY",
      title: "Las ganas de avanzar pesan más que la antigüedad: consejos para ingenieros júnior",
      description: "Portada editorial geométrica con el título a la izquierda y un vector ascendente que atraviesa barras de antigüedad hacia un emblema de prototipo a la derecha.",
      lines: ["Las ganas pesan más", "que la antigüedad:", "guía para júnior"],
      subtitle: "Mirada nueva · Prototipos de fin de semana · Impacto",
      meta: "2026.10 · SOFTWARE ENGINEERING",
      titleSize: 48,
      titleY: 208,
      lineHeight: 66,
      subY: 412,
      subSize: 20
    },
    diagram01: {
      indexTag: "01 / PERSPECTIVE",
      titleMeta: "Comparación entre la inercia de la antigüedad y la mirada nueva",
      title: "Inercia de Antigüedad vs. Mirada Nueva",
      subtitle: "Por qué quienes acaban de llegar detectan oportunidades que los veteranos dejaron de ver",
      left: {
        heading: "Inercia Veterana",
        badge: "Límites Asumidos",
        flow: ["Viejas Reglas", "Asumir «No»", "No Verificar"],
        points: [
          ["Antiguas trabas se vuelven «sentido", "común» que ya nadie comprueba"],
          ["La costumbre borra la empatía hacia", "la fricción del usuario real"],
          ["Esperar largos PRD y aprobaciones", "antes de probar una idea"]
        ],
        pill: "Cuanto más conoces un sector, más tímido te vuelves"
      },
      right: {
        heading: "Mirada Nueva",
        badge: "Ejecución Barata",
        flow: ["Curiosidad", "Preguntar", "Prototipar"],
        points: [
          ["Sin prejuicios sobre lo «imposible»,", "pregunta y comprueba directo"],
          ["Conserva empatía genuina con quien", "usa el producto desde fuera"],
          ["La IA abarata ejecutar: un prototipo", "convence más que el cargo"]
        ],
        pill: "La jerarquía cambia lento, pero ejecutar ya no es caro"
      },
      footer: "Tu impacto depende cada vez menos de los años acumulados en frameworks"
    },
    diagram02: {
      indexTag: "02 / PLAYBOOK",
      titleMeta: "Hoja de ruta en cinco pasos para ingenieros júnior",
      title: "Cinco Pasos para Superar la Antigüedad",
      subtitle: "No esperes permiso: construye un prototipo enfocado en un fin de semana",
      steps: [
        { num: "01", title: "Prioriza impacto de negocio sobre tareas", desc: "Acércate a donde gana valor la empresa y entiende las metas de dos niveles arriba.", chip: "Impacto" },
        { num: "02", title: "Elige una idea ambiciosa", desc: "Plantea apuestas capaces de elevar de verdad las probabilidades de éxito.", chip: "Ambición" },
        { num: "03", title: "Constrúyela en un fin de semana", desc: "Usa IA para crear un prototipo funcional y saltar meses de PRD y reuniones.", chip: "Prototipo" },
        { num: "04", title: "Enfócate en una sola buena idea", desc: "No escondas tres buenas ideas entre veinte malas: deja la oportunidad nítida.", chip: "Foco total" },
        { num: "05", title: "Aprovecha tu perspectiva recién llegada", desc: "Aporta empatía de usuario en producto o cuestiona mitos en infraestructura.", chip: "Ojos nuevos" }
      ],
      footer: "Como el prototipo de interfaz de Claude Code: deja que el software funcional hable"
    }
  }
};

function esc(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderCover(locale, data) {
  const font = FONTS[locale];
  const c = data.cover;
  const titleMarkup = c.lines
    .map(
      (line, idx) =>
        `<text x="84" y="${c.titleY + idx * c.lineHeight}" fill="#FFFFFF" font-size="${c.titleSize}" font-weight="800" letter-spacing="0.2">${esc(line)}</text>`
    )
    .join("\n    ");

  return `<svg lang="${locale}" data-locale="${locale}" xmlns="http://www.w3.org/2000/svg" width="1410" height="600" viewBox="0 0 1410 600" role="img" aria-labelledby="cover-title cover-desc">
  <title id="cover-title">${esc(c.title)}</title>
  <desc id="cover-desc">${esc(c.description)}</desc>
  <defs>
    <linearGradient id="bgNavy" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0A1529"/>
      <stop offset="0.52" stop-color="#112445"/>
      <stop offset="1" stop-color="#173361"/>
    </linearGradient>
    <radialGradient id="glowCyan" cx="0.84" cy="0.34" r="0.38">
      <stop offset="0" stop-color="#38BDF8" stop-opacity="0.26"/>
      <stop offset="0.55" stop-color="#2563EB" stop-opacity="0.12"/>
      <stop offset="1" stop-color="#0A1529" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowCoral" cx="0.86" cy="0.30" r="0.22">
      <stop offset="0" stop-color="#F97316" stop-opacity="0.26"/>
      <stop offset="1" stop-color="#0A1529" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="vectorGrad" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0" stop-color="#38BDF8"/>
      <stop offset="0.52" stop-color="#14B8A6"/>
      <stop offset="1" stop-color="#F97316"/>
    </linearGradient>
    <pattern id="coordGrid" width="36" height="36" patternUnits="userSpaceOnUse">
      <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#93C5FD" stroke-width="0.7" opacity="0.09"/>
    </pattern>
  </defs>

  <rect width="1410" height="600" fill="url(#bgNavy)"/>
  <rect x="690" y="0" width="720" height="600" fill="url(#coordGrid)"/>
  <rect width="1410" height="600" fill="url(#glowCyan)"/>
  <rect width="1410" height="600" fill="url(#glowCoral)"/>

  <!-- Subtle vertical architectural separator -->
  <line x1="742" y1="56" x2="742" y2="544" stroke="#93C5FD" stroke-width="1" opacity="0.16"/>

  <!-- RIGHT SIDE: Horizontal Tenure Bars Pierced by Ascending Momentum Vector & Prototype Arch -->
  <g>
    <!-- Stacked Horizontal Tenure Layers (Muted Structural Bars with Open Sightline) -->
    <g>
      <rect x="796" y="422" width="234" height="34" rx="10" fill="#132B54" stroke="#60A5FA" stroke-opacity="0.28" stroke-width="1.4"/>
      <rect x="796" y="366" width="204" height="34" rx="10" fill="#132B54" stroke="#60A5FA" stroke-opacity="0.34" stroke-width="1.4"/>
      <rect x="796" y="310" width="174" height="34" rx="10" fill="#132B54" stroke="#60A5FA" stroke-opacity="0.40" stroke-width="1.4"/>
      <rect x="796" y="254" width="144" height="34" rx="10" fill="#132B54" stroke="#60A5FA" stroke-opacity="0.48" stroke-width="1.4"/>
      <!-- Precision ticks along left edge of bars -->
      <circle cx="816" cy="439" r="3.5" fill="#60A5FA" opacity="0.55"/>
      <circle cx="816" cy="383" r="3.5" fill="#60A5FA" opacity="0.65"/>
      <circle cx="816" cy="327" r="3.5" fill="#38BDF8" opacity="0.75"/>
      <circle cx="816" cy="271" r="3.5" fill="#14B8A6" opacity="0.85"/>
    </g>

    <!-- Bold Ascending Momentum Trajectory (Cutting cleanly past tenure bars) -->
    <path d="M824 472 C912 458, 974 396, 1054 316 C1104 266, 1132 238, 1190 218" fill="none" stroke="url(#vectorGrad)" stroke-width="4" stroke-linecap="round"/>
    <path d="M838 486 C936 474, 1004 416, 1084 336" fill="none" stroke="#38BDF8" stroke-opacity="0.38" stroke-width="1.8" stroke-dasharray="6 6"/>
    <!-- Trajectory milestone beacons -->
    <circle cx="824" cy="472" r="5.5" fill="#38BDF8"/>
    <circle cx="964" cy="398" r="5" fill="#14B8A6"/>
    <circle cx="1054" cy="316" r="5.5" fill="#38BDF8" stroke="#FFFFFF" stroke-width="1.5"/>

    <!-- Focal Illuminated Prototype Arch Emblem (Referencing turning a sketch arch into working form) -->
    <g transform="translate(1206, 232)">
      <circle cx="0" cy="0" r="126" fill="none" stroke="#93C5FD" stroke-opacity="0.18" stroke-width="1.2"/>
      <line x1="0" y1="-138" x2="0" y2="-118" stroke="#93C5FD" stroke-opacity="0.55" stroke-width="1.5"/>
      <line x1="0" y1="118" x2="0" y2="138" stroke="#93C5FD" stroke-opacity="0.55" stroke-width="1.5"/>
      <line x1="-138" y1="0" x2="-118" y2="0" stroke="#93C5FD" stroke-opacity="0.55" stroke-width="1.5"/>
      <line x1="118" y1="0" x2="138" y2="0" stroke="#93C5FD" stroke-opacity="0.55" stroke-width="1.5"/>

      <circle cx="0" cy="0" r="96" fill="none" stroke="#38BDF8" stroke-opacity="0.44" stroke-width="1.8" stroke-dasharray="7 7"/>
      <circle cx="0" cy="0" r="72" fill="#132B54" stroke="#60A5FA" stroke-opacity="0.6" stroke-width="1.8"/>

      <!-- Precision Geometric Arch (Blueprint -> Solid Shipped Prototype) -->
      <path d="M-38 38 V-4 A38 38 0 0 1 38 -4 V38 H18 V-4 A18 18 0 0 0 -18 -4 V38 Z" fill="#38BDF8" fill-opacity="0.28" stroke="#E0F2FE" stroke-width="2.6" stroke-linejoin="round"/>
      <line x1="-46" y1="38" x2="46" y2="38" stroke="#14B8A6" stroke-width="2.4" stroke-linecap="round"/>

      <!-- Apex Coral Beacon -->
      <circle cx="0" cy="-42" r="7" fill="#F97316" stroke="#FFFFFF" stroke-width="2"/>
      <circle cx="72" cy="-64" r="4.5" fill="#F97316" opacity="0.88"/>
      <circle cx="-78" cy="54" r="3.5" fill="#14B8A6" opacity="0.85"/>
    </g>

    <!-- Baseline coordinate rule -->
    <line x1="796" y1="490" x2="1320" y2="490" stroke="#93C5FD" stroke-opacity="0.22" stroke-width="1.2"/>
    <line x1="1206" y1="370" x2="1206" y2="490" stroke="#93C5FD" stroke-opacity="0.25" stroke-width="1.2" stroke-dasharray="4 5"/>
    <circle cx="1206" cy="490" r="4" fill="#F97316"/>
  </g>

  <!-- LEFT SIDE: Crisp Editorial Typography -->
  <g font-family="${font}" text-rendering="geometricPrecision">
    <rect x="84" y="102" width="38" height="5" rx="2.5" fill="#F97316"/>
    <text x="136" y="111" fill="#93C5FD" font-size="18" font-weight="700" letter-spacing="2.6">${esc(c.brand)}</text>
    ${titleMarkup}
    <text x="84" y="${c.subY}" fill="#94B4D8" font-size="${c.subSize}" font-weight="500">${esc(c.subtitle)}</text>

    <line x1="84" y1="496" x2="660" y2="496" stroke="#93C5FD" stroke-opacity="0.22" stroke-width="1.2"/>
    <circle cx="90" cy="528" r="4" fill="#38BDF8"/>
    <circle cx="106" cy="528" r="4" fill="#14B8A6"/>
    <circle cx="122" cy="528" r="4" fill="#F97316"/>
    <text x="142" y="534" fill="#7D9CC2" font-size="15" font-weight="600" letter-spacing="1.8">${esc(c.meta)}</text>
  </g>
</svg>
`;
}

function renderDiagram01(locale, data) {
  const font = FONTS[locale];
  const d = data.diagram01;
  const isLatin = locale === "en" || locale === "es";

  const renderPoints = (points, startX, dotColor) => {
    const rowY = [434, 502, 570];
    const pSize = isLatin ? 16 : locale === "ja" || locale === "ko" ? 17 : 18.5;
    return points
      .map((lines, idx) => {
        const y = rowY[idx];
        const textStartY = lines.length > 1 ? y - 6 : y + 5;
        const divider =
          idx < 2
            ? `<line x1="${startX}" y1="${y + 34}" x2="${startX + 410}" y2="${y + 34}" stroke="#E2E8F0" stroke-width="1"/>`
            : "";
        const linesMarkup = lines
          .map(
            (line, lIdx) =>
              `<text x="${startX + 22}" y="${textStartY + lIdx * 22}" fill="#1E293B" font-size="${pSize}">${esc(line)}</text>`
          )
          .join("\n    ");
        return `
    <circle cx="${startX + 7}" cy="${y}" r="4.5" fill="${dotColor}"/>
    ${linesMarkup}
    ${divider}`;
      })
      .join("");
  };

  const flowLeftX = [142, 289, 436];
  const flowRightX = [644, 791, 938];
  const flowFontSize = isLatin ? 13 : 15;
  const footerSize = isLatin ? 17.5 : locale === "ja" || locale === "ko" ? 19 : 21;

  return `<svg lang="${locale}" data-locale="${locale}" xmlns="http://www.w3.org/2000/svg" width="1080" height="780" viewBox="0 0 1080 780">
  <title>${esc(d.titleMeta)}</title>
  <defs>
    <linearGradient id="canvasBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F8FBFF"/>
      <stop offset="1" stop-color="#EEF4FC"/>
    </linearGradient>
    <pattern id="dotMatrix" width="28" height="28" patternUnits="userSpaceOnUse">
      <circle cx="4" cy="4" r="1.1" fill="#0F1E36" opacity="0.06"/>
    </pattern>
  </defs>

  <rect width="1080" height="780" fill="url(#canvasBg)"/>
  <rect width="1080" height="780" fill="url(#dotMatrix)"/>

  <g font-family="${font}" text-rendering="geometricPrecision">
    <rect x="56" y="48" width="42" height="5" rx="2.5" fill="#2563EB"/>
    <rect x="104" y="48" width="14" height="5" rx="2.5" fill="#F97316"/>
    <text x="1024" y="57" text-anchor="end" fill="#64748B" font-family="Inter, Arial, sans-serif" font-size="13.5" font-weight="700" letter-spacing="1.6">${esc(d.indexTag)}</text>
    <text x="56" y="106" fill="#0F1E36" font-size="${isLatin ? 34 : 37}" font-weight="800">${esc(d.title)}</text>
    <text x="56" y="144" fill="#475569" font-size="${isLatin ? 17.5 : 19.5}">${esc(d.subtitle)}</text>

    <!-- LEFT PANEL -->
    <rect x="56" y="196" width="466" height="466" rx="24" fill="#0F1E36" fill-opacity="0.045"/>
    <rect x="56" y="190" width="466" height="466" rx="24" fill="#FFFFFF" stroke="#F4C7BF" stroke-width="1.8"/>
    <path d="M57 214 Q57 191 80 191 H498 Q521 191 521 214 V276 H57 Z" fill="#FFF6F4"/>
    <line x1="57" y1="276" x2="521" y2="276" stroke="#F9DBD5" stroke-width="1.2"/>
    <text x="84" y="242" fill="#0F1E36" font-size="${isLatin ? 23 : 26}" font-weight="800">${esc(d.left.heading)}</text>
    <rect x="352" y="216" width="144" height="32" rx="16" fill="#FDE4DF"/>
    <text x="424" y="237" text-anchor="middle" fill="#B43425" font-size="${isLatin ? 12.5 : 14}" font-weight="700">${esc(d.left.badge)}</text>

    <line x1="200" y1="336" x2="226" y2="336" stroke="#E89A8E" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M219 330 L227 336 L219 342" fill="none" stroke="#E89A8E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="347" y1="336" x2="373" y2="336" stroke="#E89A8E" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M366 330 L374 336 L366 342" fill="none" stroke="#E89A8E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>

    <rect x="${flowLeftX[0] - 58}" y="312" width="116" height="48" rx="14" fill="#FFF7F5" stroke="#E89A8E" stroke-width="1.6"/>
    <text x="${flowLeftX[0]}" y="341" text-anchor="middle" fill="#1E293B" font-size="${flowFontSize}" font-weight="600">${esc(d.left.flow[0])}</text>
    <rect x="${flowLeftX[1] - 58}" y="312" width="116" height="48" rx="14" fill="#FEE4DC" stroke="#E89A8E" stroke-width="1.6"/>
    <text x="${flowLeftX[1]}" y="341" text-anchor="middle" fill="#1E293B" font-size="${flowFontSize}" font-weight="600">${esc(d.left.flow[1])}</text>
    <rect x="${flowLeftX[2] - 58}" y="312" width="116" height="48" rx="14" fill="#DC4C3E"/>
    <text x="${flowLeftX[2]}" y="341" text-anchor="middle" fill="#FFFFFF" font-size="${flowFontSize}" font-weight="700">${esc(d.left.flow[2])}</text>

    ${renderPoints(d.left.points, 84, "#DC4C3E")}

    <rect x="84" y="602" width="410" height="38" rx="12" fill="#FFF1EE" stroke="#F4C7BF" stroke-width="1.4"/>
    <text x="289" y="627" text-anchor="middle" fill="#9F2B1E" font-size="${isLatin ? 13 : 15.5}" font-weight="700">${esc(d.left.pill)}</text>

    <!-- VS -->
    <circle cx="540" cy="422" r="22" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.8"/>
    <text x="540" y="427" text-anchor="middle" fill="#64748B" font-family="Inter, Arial, sans-serif" font-size="13" font-weight="800" letter-spacing="0.8">VS</text>

    <!-- RIGHT PANEL -->
    <rect x="558" y="196" width="466" height="466" rx="24" fill="#0F1E36" fill-opacity="0.045"/>
    <rect x="558" y="190" width="466" height="466" rx="24" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="1.8"/>
    <path d="M559 214 Q559 191 582 191 H1000 Q1023 191 1023 214 V276 H559 Z" fill="#F2F8FF"/>
    <line x1="559" y1="276" x2="1023" y2="276" stroke="#DBEAFE" stroke-width="1.2"/>
    <text x="586" y="242" fill="#0F1E36" font-size="${isLatin ? 23 : 26}" font-weight="800">${esc(d.right.heading)}</text>
    <rect x="854" y="216" width="144" height="32" rx="16" fill="#DBEAFE"/>
    <text x="926" y="237" text-anchor="middle" fill="#1D4ED8" font-size="${isLatin ? 12.5 : 14}" font-weight="700">${esc(d.right.badge)}</text>

    <line x1="702" y1="336" x2="728" y2="336" stroke="#60A5FA" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M721 330 L729 336 L721 342" fill="none" stroke="#60A5FA" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="849" y1="336" x2="875" y2="336" stroke="#60A5FA" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M868 330 L876 336 L868 342" fill="none" stroke="#60A5FA" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>

    <rect x="${flowRightX[0] - 58}" y="312" width="116" height="48" rx="14" fill="#EFF6FF" stroke="#93C5FD" stroke-width="1.6"/>
    <text x="${flowRightX[0]}" y="341" text-anchor="middle" fill="#0F1E36" font-size="${flowFontSize}" font-weight="600">${esc(d.right.flow[0])}</text>
    <rect x="${flowRightX[1] - 58}" y="312" width="116" height="48" rx="14" fill="#CCFBF1" stroke="#5EEAD4" stroke-width="1.6"/>
    <text x="${flowRightX[1]}" y="341" text-anchor="middle" fill="#0F1E36" font-size="${flowFontSize}" font-weight="600">${esc(d.right.flow[1])}</text>
    <rect x="${flowRightX[2] - 58}" y="312" width="116" height="48" rx="14" fill="#2563EB"/>
    <text x="${flowRightX[2]}" y="341" text-anchor="middle" fill="#FFFFFF" font-size="${flowFontSize}" font-weight="700">${esc(d.right.flow[2])}</text>

    ${renderPoints(d.right.points, 586, "#2563EB")}

    <rect x="586" y="602" width="410" height="38" rx="12" fill="#ECFEFF" stroke="#A5F3FC" stroke-width="1.4"/>
    <text x="791" y="627" text-anchor="middle" fill="#0F4C81" font-size="${isLatin ? 13 : 15.5}" font-weight="700">${esc(d.right.pill)}</text>

    <rect x="56" y="684" width="968" height="66" rx="18" fill="#0F1E36"/>
    <rect x="74" y="703" width="5" height="28" rx="2.5" fill="#14B8A6"/>
    <text x="96" y="724" fill="#FFFFFF" font-size="${footerSize}" font-weight="600">${esc(d.footer)}</text>
  </g>
</svg>
`;
}

function renderDiagram02(locale, data) {
  const font = FONTS[locale];
  const d = data.diagram02;
  const isLatin = locale === "en" || locale === "es";

  const rowY = [190, 300, 410, 520, 630];
  const accents = ["#2563EB", "#0284C7", "#0D9488", "#F97316", "#EA580C"];
  const softTints = ["#EFF6FF", "#F0F9FF", "#F0FDFA", "#FFF7ED", "#FFF7ED"];
  const strokes = ["#BFDBFE", "#BAE6FD", "#99F6E4", "#FED7AA", "#FDBA74"];

  const stepMarkup = d.steps
    .map((step, idx) => {
      const y = rowY[idx];
      const cy = y + 46;
      const titleSize = isLatin ? 19 : locale === "ko" || locale === "ja" ? 19.5 : 21;
      const descSize = isLatin ? 15 : locale === "ko" || locale === "ja" ? 15.5 : 16.5;
      return `
    <circle cx="62" cy="${cy}" r="7" fill="#FFFFFF" stroke="${accents[idx]}" stroke-width="3.2"/>

    <rect x="92" y="${y + 5}" width="932" height="92" rx="18" fill="#0F1E36" fill-opacity="0.045"/>
    <rect x="92" y="${y}" width="932" height="92" rx="18" fill="#FFFFFF" stroke="#DCE6F4" stroke-width="1.7"/>
    <rect x="108" y="${y + 18}" width="56" height="56" rx="15" fill="${softTints[idx]}" stroke="${strokes[idx]}" stroke-width="1.6"/>
    <text x="136" y="${y + 53}" text-anchor="middle" fill="${accents[idx]}" font-family="Inter, Arial, sans-serif" font-size="21" font-weight="800">${esc(step.num)}</text>
    <text x="184" y="${y + 40}" fill="#0F1E36" font-size="${titleSize}" font-weight="700">${esc(step.title)}</text>
    <text x="184" y="${y + 70}" fill="#475569" font-size="${descSize}">${esc(step.desc)}</text>
    <rect x="866" y="${y + 29}" width="138" height="34" rx="17" fill="${softTints[idx]}" stroke="${strokes[idx]}" stroke-width="1.3"/>
    <text x="935" y="${y + 51}" text-anchor="middle" fill="${accents[idx]}" font-size="${isLatin ? 13 : 14}" font-weight="700">${esc(step.chip)}</text>`;
    })
    .join("");

  const footerSize = isLatin ? 17 : locale === "ko" || locale === "ja" ? 18.5 : 20.5;

  return `<svg lang="${locale}" data-locale="${locale}" xmlns="http://www.w3.org/2000/svg" width="1080" height="880" viewBox="0 0 1080 880">
  <title>${esc(d.titleMeta)}</title>
  <defs>
    <linearGradient id="canvasBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F8FBFF"/>
      <stop offset="1" stop-color="#EEF4FC"/>
    </linearGradient>
    <linearGradient id="railGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2563EB"/>
      <stop offset="0.5" stop-color="#0D9488"/>
      <stop offset="1" stop-color="#EA580C"/>
    </linearGradient>
    <pattern id="dotMatrix" width="28" height="28" patternUnits="userSpaceOnUse">
      <circle cx="4" cy="4" r="1.1" fill="#0F1E36" opacity="0.06"/>
    </pattern>
  </defs>

  <rect width="1080" height="880" fill="url(#canvasBg)"/>
  <rect width="1080" height="880" fill="url(#dotMatrix)"/>

  <g font-family="${font}" text-rendering="geometricPrecision">
    <rect x="56" y="48" width="42" height="5" rx="2.5" fill="#2563EB"/>
    <rect x="104" y="48" width="14" height="5" rx="2.5" fill="#F97316"/>
    <text x="1024" y="57" text-anchor="end" fill="#64748B" font-family="Inter, Arial, sans-serif" font-size="13.5" font-weight="700" letter-spacing="1.6">${esc(d.indexTag)}</text>
    <text x="56" y="106" fill="#0F1E36" font-size="${isLatin ? 35 : 37}" font-weight="800">${esc(d.title)}</text>
    <text x="56" y="144" fill="#475569" font-size="${isLatin ? 18 : 19.5}">${esc(d.subtitle)}</text>

    <!-- Descending Action Rail -->
    <line x1="62" y1="226" x2="62" y2="718" stroke="url(#railGrad)" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M53 706 L62 720 L71 706" fill="none" stroke="#EA580C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>

    ${stepMarkup}

    <rect x="56" y="762" width="968" height="66" rx="18" fill="#0F1E36"/>
    <rect x="74" y="781" width="5" height="28" rx="2.5" fill="#F97316"/>
    <text x="96" y="802" fill="#FFFFFF" font-size="${footerSize}" font-weight="600">${esc(d.footer)}</text>
  </g>
</svg>
`;
}

const renderers = {
  cover: renderCover,
  diagram01: renderDiagram01,
  diagram02: renderDiagram02
};

export function generateHungerBeatsTenureVisuals({ svgOnly = false } = {}) {
  const generated = [];
  for (const [locale, data] of Object.entries(localeData)) {
    for (const [assetKey, spec] of Object.entries(assets)) {
      const stem = `${spec.output}-${data.fileLocale}-${spec.version}`;
      const svgPath = path.join(ASSET_ROOT, `${stem}.svg`);
      const pngPath = path.join(ASSET_ROOT, `${stem}.png`);
      const svg = renderers[assetKey](locale, data);
      writeFileSync(svgPath, svg, "utf8");
      generated.push({ svgPath, pngPath, width: spec.width, height: spec.height });
    }
  }

  if (!svgOnly) {
    if (process.platform !== "darwin") {
      throw new Error("PNG rendering currently requires macOS. Run with --svg-only on other platforms.");
    }
    const tempRoot = mkdtempSync(path.join(tmpdir(), "luffy-hunger-render-"));
    const renderer = path.join(tempRoot, "render-svg");
    try {
      const compile = spawnSync(
        "swiftc",
        ["-module-cache-path", path.join(tempRoot, "swift-cache"), path.join(REPO_ROOT, "scripts/render-svg.swift"), "-o", renderer],
        { encoding: "utf8" }
      );
      if (compile.status !== 0) {
        throw new Error(`Swift renderer compilation failed:\n${compile.stderr || compile.stdout}`);
      }
      for (const item of generated) {
        const render = spawnSync(renderer, [item.svgPath, item.pngPath, String(item.width), String(item.height)], {
          encoding: "utf8"
        });
        if (render.status !== 0) {
          throw new Error(`PNG rendering failed for ${item.svgPath}:\n${render.stderr || render.stdout}`);
        }
      }
    } finally {
      rmSync(tempRoot, { recursive: true, force: true });
    }
  }

  return generated;
}

if (path.resolve(process.argv[1] ?? "") === fileURLToPath(import.meta.url)) {
  const svgOnly = process.argv.includes("--svg-only");
  const generated = generateHungerBeatsTenureVisuals({ svgOnly });
  console.log(`Generated ${generated.length} localized SVG${svgOnly ? "" : "/PNG"} pairs for hunger-beats-tenure.`);
}
