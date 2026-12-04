import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ASSET_ROOT = path.join(
  REPO_ROOT,
  "content/blog/2026/12/ai-era-reading-thinking-delta/assets"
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
  cover: { output: "cover-ai-reading", width: 1410, height: 600 },
  diagram01: { output: "diagram-01-delta-loop", width: 1080, height: 700 },
  diagram02: { output: "diagram-02-outsourcing-vs-driving", width: 1080, height: 790 },
  diagram03: { output: "diagram-03-ai-literacy-layers", width: 1080, height: 810 }
};

export const localeData = {
  "zh-CN": {
    fileLocale: "zh-cn",
    cover: {
      brand: "刘路飞 · ESSAY",
      title: "AI 一秒就能给出答案，为什么反而更要读书和思考？",
      description: "现代编辑风几何封面：左侧为文章标题，右侧以层叠书页、推理路径与核心 Δ 增量几何徽章展现人机协同。",
      lines: ["AI 一秒就能给出答案，", "为什么反而更要读书和思考？"],
      subtitle: "认知框架 · 价值判断 · 属于人的 Δ 增量",
      meta: "2026.12 · READING & AI LITERACY",
      titleSize: 48,
      titleY: 244,
      lineHeight: 74,
      subY: 382
    },
    diagram01: {
      indexTag: "01 / DELTA LOOP",
      titleMeta: "人机协同的 Δ 增量闭环",
      title: "人机协同的 Δ 增量闭环",
      subtitle: "AI 掌握公开存量，人的框架与判断决定能多走出那一截",
      nodes: [
        { badge: "01", title: "认知框架", sub: ["读经典，胸中有货"], tag: "建立坐标系" },
        { badge: "02", title: "提出好问题", sub: ["激发深度推理链"], tag: "定义真问题" },
        { badge: "03", title: "价值判断", sub: ["核验事实与边界"], tag: "守住判断权" },
        { badge: "Δ", title: "形成 Δ 增量", sub: ["迭代超越平均解"], tag: "属于人的创造" }
      ],
      loopPill: "发现偏差 → 收紧约束 → 持续追问迭代",
      footer: ["真正有价值的产出，往往藏在第三轮、第五轮的追问里"]
    },
    diagram02: {
      indexTag: "02 / CONTRAST",
      titleMeta: "外包思考与驾驭 AI 的两种路径对比",
      title: "外包思考 vs 驾驭 AI",
      subtitle: "同一套大模型，为什么拉开了两种完全不同的结果",
      left: {
        heading: "外包思考",
        badge: "系统 1 接管",
        flow: ["模糊提问", "照单全收", "隐性风险"],
        points: [
          ["只问表面问题，拿到大众平均解"],
          ["缺乏领域框架，看不出前沿外报错"],
          ["长期跳过核验，累积「认知负债」"]
        ],
        pill: "省了今天力气，丢了明天判断力"
      },
      right: {
        heading: "驾驭 AI",
        badge: "系统 2 把关",
        flow: ["框架提问", "核验取舍", "Δ 增量"],
        points: [
          ["带着真问题读书，建立清晰坐标系"],
          ["用专业标尺核验，识别技术前沿边界"],
          ["多轮追问收敛，把判断沉淀为成果"]
        ],
        pill: "AI 放大吞吐量，人守住方向与上限"
      },
      footer: ["工具能力几乎拉平，决定差距的是屏幕前的人"]
    },
    diagram03: {
      indexTag: "03 / AI LITERACY",
      titleMeta: "个人 AI 素养三层模型：心态、工具与思维",
      title: "个人 AI 素养的三层功课",
      subtitle: "从放下恐惧动手用，到测清边界，再到把 AI 放进思考中心",
      layers: [
        {
          level: "第三层",
          tag: "思维中心",
          headline: "把 AI 放进问题拆解的默认前提",
          desc: ["明确分工：AI 放大探索与执行，人定目标、约束和验收标准"],
          chip: "框架与判断"
        },
        {
          level: "第二层",
          tag: "务实选型",
          headline: "拥抱自己领域真正有用的工具，绝不盲从",
          desc: ["拿真实任务测边界：吸收方法论精髓，亲手补齐工程短板"],
          chip: "实测与取舍"
        },
        {
          level: "第一层",
          tag: "心态底盘",
          headline: "放下恐惧，先在日常任务里动手用起来",
          desc: ["像记者用 Word、摄影师用 Photoshop，焦虑只能靠实践化解"],
          chip: "行动与手感"
        }
      ],
      footer: ["答案越来越便宜，好问题和好判断反而越来越贵"]
    }
  },
  "zh-TW": {
    fileLocale: "zh-tw",
    cover: {
      brand: "劉路飛 · ESSAY",
      title: "AI 一秒就能給出答案，為什麼反而更要讀書和思考？",
      description: "現代編輯風幾何封面：左側為文章標題，右側以層疊書頁、推理路徑與核心 Δ 增量幾何徽章展現人機協同。",
      lines: ["AI 一秒就能給出答案，", "為什麼反而更要讀書和思考？"],
      subtitle: "認知框架 · 價值判斷 · 屬於人的 Δ 增量",
      meta: "2026.12 · READING & AI LITERACY",
      titleSize: 48,
      titleY: 244,
      lineHeight: 74,
      subY: 382
    },
    diagram01: {
      indexTag: "01 / DELTA LOOP",
      titleMeta: "人機協同的 Δ 增量閉環",
      title: "人機協同的 Δ 增量閉環",
      subtitle: "AI 掌握公開存量，人的框架與判斷決定能多走出那一截",
      nodes: [
        { badge: "01", title: "認知框架", sub: ["讀經典，胸中有貨"], tag: "建立座標系" },
        { badge: "02", title: "提出好問題", sub: ["激發深度推理鏈"], tag: "定義真問題" },
        { badge: "03", title: "價值判斷", sub: ["核驗事實與邊界"], tag: "守住判斷權" },
        { badge: "Δ", title: "形成 Δ 增量", sub: ["迭代超越平均解"], tag: "屬於人的創造" }
      ],
      loopPill: "發現偏差 → 收緊約束 → 持續追問迭代",
      footer: ["真正有價值的產出，往往藏在第三輪、第五輪的追問裡"]
    },
    diagram02: {
      indexTag: "02 / CONTRAST",
      titleMeta: "外包思考與駕馭 AI 的兩種路徑對比",
      title: "外包思考 vs 駕馭 AI",
      subtitle: "同一套大模型，為什麼拉開了兩種完全不同的結果",
      left: {
        heading: "外包思考",
        badge: "系統 1 接管",
        flow: ["模糊提問", "照單全收", "隱性風險"],
        points: [
          ["只問表面問題，拿到大眾平均解"],
          ["缺乏領域框架，看不出前沿外報錯"],
          ["長期跳過核驗，累積「認知負債」"]
        ],
        pill: "省了今天力氣，丟了明天判斷力"
      },
      right: {
        heading: "駕馭 AI",
        badge: "系統 2 把關",
        flow: ["框架提問", "核驗取捨", "Δ 增量"],
        points: [
          ["帶著真問題讀書，建立清晰座標系"],
          ["用專業標尺核驗，識別技術前沿邊界"],
          ["多輪追問收斂，把判斷沉澱為成果"]
        ],
        pill: "AI 放大吞吐量，人守住方向與上限"
      },
      footer: ["工具能力幾乎拉平，決定差距的是螢幕前的人"]
    },
    diagram03: {
      indexTag: "03 / AI LITERACY",
      titleMeta: "個人 AI 素養三層模型：心態、工具與思維",
      title: "個人 AI 素養的三層功課",
      subtitle: "從放下恐懼動手用，到測清邊界，再到把 AI 放進思考中心",
      layers: [
        {
          level: "第三層",
          tag: "思維中心",
          headline: "把 AI 放進問題拆解的預設前提",
          desc: ["明確分工：AI 放大探索與執行，人定目標、約束與驗收標準"],
          chip: "框架與判斷"
        },
        {
          level: "第二層",
          tag: "務實選型",
          headline: "擁抱自己領域真正有用的工具，絕不盲從",
          desc: ["拿真實任務測邊界：吸收方法論精髓，親手補齊工程短板"],
          chip: "實測與取捨"
        },
        {
          level: "第一層",
          tag: "心態底盤",
          headline: "放下恐懼，先在日常任務裡動手用起來",
          desc: ["像記者用 Word、攝影師用 Photoshop，焦慮只能靠實踐化解"],
          chip: "行動與手感"
        }
      ],
      footer: ["答案越來越便宜，好問題和好判斷反而越來越貴"]
    }
  },
  en: {
    fileLocale: "en",
    cover: {
      brand: "LUFFY LIU · ESSAY",
      title: "When AI Answers in a Second, Why Read and Think Even Harder?",
      description: "Modern editorial geometric cover with the title on the left and layered pages, reasoning curves, and a focal Delta emblem on the right.",
      lines: ["When AI Answers in a Second,", "Why Read and Think", "Even Harder?"],
      subtitle: "Mental Models · Value Judgment · The Human Δ",
      meta: "2026.12 · READING & AI LITERACY",
      titleSize: 42,
      titleY: 214,
      lineHeight: 58,
      subY: 400
    },
    diagram01: {
      indexTag: "01 / DELTA LOOP",
      titleMeta: "The Human-AI Delta Loop: framework, questioning, judgment, and iteration",
      title: "The Human–AI Δ (Delta) Loop",
      subtitle: "AI holds the public baseline; human frameworks and judgment create the delta",
      nodes: [
        { badge: "01", title: "Mental Model", sub: ["Read classics to", "build a frame"], tag: "Set coordinates" },
        { badge: "02", title: "Sharp Question", sub: ["Trigger deeper", "reasoning chains"], tag: "Frame the ask" },
        { badge: "03", title: "Value Judgment", sub: ["Verify facts and", "spot boundaries"], tag: "Own the call" },
        { badge: "Δ", title: "Create the Δ", sub: ["Iterate past the", "average answer"], tag: "Human edge" }
      ],
      loopPill: "Spot gaps → Tighten constraints → Follow up & iterate",
      footer: ["Real value rarely arrives on prompt one—it emerges in rounds three to five"]
    },
    diagram02: {
      indexTag: "02 / CONTRAST",
      titleMeta: "Comparing outsourcing thinking versus driving AI",
      title: "Outsourcing Thinking vs. Driving AI",
      subtitle: "Why the same model produces two completely different outcomes",
      left: {
        heading: "Outsourcing Thinking",
        badge: "System 1 Autopilot",
        flow: ["Vague Ask", "Accept All", "Hidden Risk"],
        points: [
          ["Surface prompts return generic", "statistical averages"],
          ["Without domain models, errors outside", "the frontier go unnoticed"],
          ["Skipping verification steadily builds", "cognitive debt"]
        ],
        pill: "Saves effort today; erodes judgment tomorrow"
      },
      right: {
        heading: "Driving AI",
        badge: "System 2 In Charge",
        flow: ["Framed Ask", "Verify", "Δ Output"],
        points: [
          ["Read with real work problems to build", "clear coordinates"],
          ["Check output against domain criteria", "and map the frontier"],
          ["Iterate across turns to turn judgment", "into durable craft"]
        ],
        pill: "AI scales throughput; humans hold direction"
      },
      footer: ["Model access is nearly equal—the difference is the person behind the screen"]
    },
    diagram03: {
      indexTag: "03 / AI LITERACY",
      titleMeta: "Three-layer model of practical AI literacy",
      title: "Three Layers of Practical AI Literacy",
      subtitle: "Move from hands-on habits to testing boundaries and AI-centered problem framing",
      layers: [
        {
          level: "Layer 3",
          tag: "Mindset Core",
          headline: "Place AI at the center of problem decomposition",
          desc: ["Split work clearly: AI widens exploration and speed; humans set", "goals, constraints, and acceptance criteria"],
          chip: "Frame & Judge"
        },
        {
          level: "Layer 2",
          tag: "Pragmatic Tools",
          headline: "Adopt useful domain tools—never copy blindly",
          desc: ["Test hot tools on real tasks: keep sound principles, fix engineering", "flaws on your own terms"],
          chip: "Test & Choose"
        },
        {
          level: "Layer 1",
          tag: "Calm Foundation",
          headline: "Drop the fear and practice on daily tasks",
          desc: ["Like Word for reporters or Photoshop for photographers, anxiety fades", "only through hands-on use"],
          chip: "Practice First"
        }
      ],
      footer: ["Answers keep getting cheaper; good questions and judgment keep getting rarer"]
    }
  },
  ja: {
    fileLocale: "ja",
    cover: {
      brand: "LUFFY LIU · ESSAY",
      title: "AI が1秒で答えを出す時代、なぜ読書と思考がいっそう重要になるのか？",
      description: "モダンな幾何学エディトリアルカバー。左側にタイトル、右側に重なるページと推論経路、Δ 増分の象徴を配置。",
      lines: ["AI が1秒で答えを出す時代、", "なぜ読書と思考が", "いっそう重要になるのか？"],
      subtitle: "認知の枠組み · 価値判断 · 人ならではの Δ 増分",
      meta: "2026.12 · READING & AI LITERACY",
      titleSize: 40,
      titleY: 214,
      lineHeight: 60,
      subY: 404
    },
    diagram01: {
      indexTag: "01 / DELTA LOOP",
      titleMeta: "人機協調による Δ 増分ループ",
      title: "人機協調の Δ（デルタ）増分ループ",
      subtitle: "AI が持つ公開知識のストックに、人の枠組みと判断で差分を重ねる",
      nodes: [
        { badge: "01", title: "認知の枠組み", sub: ["古典を読み", "土台を築く"], tag: "座標軸を持つ" },
        { badge: "02", title: "鋭い問い", sub: ["深い推論連鎖を", "引き出す"], tag: "本質を問う" },
        { badge: "03", title: "価値判断", sub: ["事実と境界を", "自分の目で検証"], tag: "判断を手放さない" },
        { badge: "Δ", title: "Δ 増分を生む", sub: ["反復で平均解を", "突き抜ける"], tag: "人ならではの創造" }
      ],
      loopPill: "ズレを見抜く → 制約を締める → 問い直して反復する",
      footer: ["本当に価値ある成果は、1回目ではなく3〜5回目の問い直しから生まれる"]
    },
    diagram02: {
      indexTag: "02 / CONTRAST",
      titleMeta: "思考の外注と AI を操る使い方の比較",
      title: "思考の外注 vs AI を操る",
      subtitle: "同じ大規模モデルでも、使い方で結果は大きく分かれる",
      left: {
        heading: "思考の外注",
        badge: "システム1 任せ",
        flow: ["曖昧な質問", "そのまま採用", "潜在リスク"],
        points: [
          ["表面的な問いでは、無難な平均解しか", "返らない"],
          ["専門の枠組みがないと、境界外の誤りを", "見落とす"],
          ["検証を省き続けると「認知負債」が", "溜まる"]
        ],
        pill: "今日の労力を省き、明日の判断力を失う"
      },
      right: {
        heading: "AI を操る",
        badge: "システム2 で吟味",
        flow: ["枠組み質問", "検証と取捨", "Δ 増分"],
        points: [
          ["現場の課題を持って読書し、明確な", "判断軸を作る"],
          ["専門基準で検証し、AI の得意・不得意を", "見極める"],
          ["対話を重ねて精度を高め、自分の成果に", "定着させる"]
        ],
        pill: "AI が処理量を広げ、人が方向と上限を守る"
      },
      footer: ["ツールの性能差は縮まった。差を生むのは画面の前の人だ"]
    },
    diagram03: {
      indexTag: "03 / AI LITERACY",
      titleMeta: "実践的な AI リテラシーの三層モデル",
      title: "実践的な AI リテラシーの三層",
      subtitle: "恐れず触る土台から、境界の実測、AI 前提の課題分解へ",
      layers: [
        {
          level: "第3層",
          tag: "思考の中心",
          headline: "問題分解の前提に AI を組み込む",
          desc: ["役割を分ける：AI は探索と実行を広げ、人は目的・制約・合格基準を決める"],
          chip: "枠組みと判断"
        },
        {
          level: "第2層",
          tag: "実務の選定",
          headline: "自分の領域で効くツールを試し、盲従しない",
          desc: ["実案件で限界を測る：設計思想は活かし、工程上の弱点は自分で補う"],
          chip: "実測と取捨"
        },
        {
          level: "第1層",
          tag: "姿勢の土台",
          headline: "恐れを手放し、日々の仕事でまず使う",
          desc: ["記者の Word や写真家の Photoshop と同じ。不安は手を動かしてこそ薄れる"],
          chip: "実践と手触り"
        }
      ],
      footer: ["答えは安くなる一方、良い問いと確かな判断はいっそう高価になる"]
    }
  },
  ko: {
    fileLocale: "ko",
    cover: {
      brand: "LUFFY LIU · ESSAY",
      title: "AI가 1초 만에 답을 주는 시대, 왜 독서와 사고가 더 중요해졌을까?",
      description: "모던 에디토리얼 기하학 커버. 왼쪽에 제목, 오른쪽에 책 레이어와 추론 곡선, Δ 증분 엠블럼을 배치했습니다.",
      lines: ["AI가 1초 만에 답을 주는 시대,", "왜 독서와 사고가", "더 중요해졌을까?"],
      subtitle: "인지 프레임 · 가치 판단 · 인간만의 Δ 증분",
      meta: "2026.12 · READING & AI LITERACY",
      titleSize: 42,
      titleY: 214,
      lineHeight: 60,
      subY: 404
    },
    diagram01: {
      indexTag: "01 / DELTA LOOP",
      titleMeta: "인간-AI 협업의 Δ 증분 루프",
      title: "인간–AI 협업의 Δ(델타) 증분 루프",
      subtitle: "AI가 공개 지식의 축적을 맡는다면, 사람의 틀과 판단이 차이를 만든다",
      nodes: [
        { badge: "01", title: "인지 프레임", sub: ["고전을 읽어", "기준을 세운다"], tag: "좌표계 구축" },
        { badge: "02", title: "날카로운 질문", sub: ["깊은 추론의", "흐름을 연다"], tag: "본질 질문" },
        { badge: "03", title: "가치 판단", sub: ["사실과 경계를", "직접 검증한다"], tag: "판단력 유지" },
        { badge: "Δ", title: "Δ 증분 창출", sub: ["반복으로 평균을", "넘어선다"], tag: "인간의 창조" }
      ],
      loopPill: "오차 발견 → 제약 정교화 → 추가 질문과 반복",
      footer: ["진짜 가치 있는 결과는 첫 질문이 아니라 3~5번째 검증과 재질문에서 나온다"]
    },
    diagram02: {
      indexTag: "02 / CONTRAST",
      titleMeta: "사고 외주화와 AI 주도 활용의 비교",
      title: "사고 외주화 vs AI 주도 활용",
      subtitle: "같은 AI 모델이 두 가지 전혀 다른 결과로 갈리는 이유",
      left: {
        heading: "사고 외주화",
        badge: "시스템 1 위임",
        flow: ["모호한 질문", "무비판 수용", "잠재 위험"],
        points: [
          ["표면적 질문에는 평범한 평균 답만 돌아온다"],
          ["도메인 틀이 없어 기술 경계 밖 오류를 놓친다"],
          ["검증을 계속 건너뛰면 '인지 부채'가 쌓인다"]
        ],
        pill: "오늘의 수고를 덜고, 내일의 판단력을 잃는다"
      },
      right: {
        heading: "AI 주도 활용",
        badge: "시스템 2 검증",
        flow: ["프레임 질문", "검증·취사", "Δ 증분"],
        points: [
          ["현장의 문제를 안고 독서해 명확한 기준을 세운다"],
          ["전문 기준으로 검증하며 AI 한계선을 파악한다"],
          ["여러 차례 반복해 판단을 실제 결과로 축적한다"]
        ],
        pill: "AI가 속도를 넓히고, 사람이 방향과 상한을 지킨다"
      },
      footer: ["도구 성능은 거의 평준화됐다. 격차를 만드는 건 화면 앞의 사람이다"]
    },
    diagram03: {
      indexTag: "03 / AI LITERACY",
      titleMeta: "실용적 AI 리터러시의 3단계 모델",
      title: "실용적 AI 리터러시의 3단계",
      subtitle: "두려움을 내려놓고 써보는 것부터, 한계 검증과 AI 중심 문제 분해까지",
      layers: [
        {
          level: "3단계",
          tag: "사고의 중심",
          headline: "문제 분해의 출발점에 AI를 둔다",
          desc: ["역할 분담: AI는 탐색과 실행을 넓히고, 사람은 목표·제약·검수 기준을 정한다"],
          chip: "프레임과 판단"
        },
        {
          level: "2단계",
          tag: "실용적 선택",
          headline: "내 분야에 실제로 쓸모 있는 도구를 쓰되 맹신하지 않는다",
          desc: ["실제 과제로 한계 검증: 좋은 설계 사상은 취하고, 약점은 직접 보완한다"],
          chip: "실측과 취사"
        },
        {
          level: "1단계",
          tag: "태도의 기반",
          headline: "두려움을 내려놓고 일상 업무에 먼저 써본다",
          desc: ["기자의 Word, 사진가의 Photoshop처럼 불안은 직접 다뤄봐야 사라진다"],
          chip: "실행과 감각"
        }
      ],
      footer: ["답은 갈수록 싸지지만, 좋은 질문과 정확한 판단은 갈수록 비싸진다"]
    }
  },
  es: {
    fileLocale: "es",
    cover: {
      brand: "LUFFY LIU · ESSAY",
      title: "Si la IA responde en un segundo, ¿por qué leer y pensar importa aún más?",
      description: "Portada editorial geométrica con el título a la izquierda y capas de lectura, curvas de razonamiento y emblema Delta a la derecha.",
      lines: ["Si la IA responde en un segundo,", "¿por qué leer y pensar", "importa aún más?"],
      subtitle: "Marcos mentales · Criterio · El Δ humano",
      meta: "2026.12 · READING & AI LITERACY",
      titleSize: 40,
      titleY: 214,
      lineHeight: 58,
      subY: 400
    },
    diagram01: {
      indexTag: "01 / DELTA LOOP",
      titleMeta: "El ciclo Delta de colaboración humano-IA",
      title: "El ciclo Δ (Delta) humano–IA",
      subtitle: "La IA domina el archivo público; el criterio humano crea el valor diferencial",
      nodes: [
        { badge: "01", title: "Marco mental", sub: ["Leer clásicos y", "armar criterio"], tag: "Fijar ejes" },
        { badge: "02", title: "Buena pregunta", sub: ["Activar cadenas", "de razonamiento"], tag: "Definir bien" },
        { badge: "03", title: "Juicio de valor", sub: ["Verificar hechos", "y límites"], tag: "Decidir tú" },
        { badge: "Δ", title: "Crear el Δ", sub: ["Iterar más allá", "del promedio"], tag: "Aporte humano" }
      ],
      loopPill: "Detectar fallos → Ajustar reglas → Seguir iterando",
      footer: ["El resultado valioso rara vez sale al primer intento: aparece en la tercera o quinta ronda"]
    },
    diagram02: {
      indexTag: "02 / CONTRAST",
      titleMeta: "Comparación entre delegar el pensamiento y dirigir la IA",
      title: "Delegar el pensamiento vs. Dirigir la IA",
      subtitle: "Por qué el mismo modelo produce dos resultados opuestos",
      left: {
        heading: "Delegar el pensamiento",
        badge: "Sistema 1 pasivo",
        flow: ["Duda vaga", "Aceptar", "Riesgo oculto"],
        points: [
          ["Preguntas vagas solo devuelven", "respuestas promedio"],
          ["Sin marco propio no se ven errores", "fuera de la frontera"],
          ["Omitir la verificación acumula", "deuda cognitiva"]
        ],
        pill: "Ahorra esfuerzo hoy; debilita el juicio mañana"
      },
      right: {
        heading: "Dirigir la IA",
        badge: "Sistema 2 activo",
        flow: ["Pregunta clara", "Verificar", "Resultado Δ"],
        points: [
          ["Leer con problemas reales para crear", "coordenadas propias"],
          ["Contrastar salidas y mapear límites", "del modelo"],
          ["Iterar en varias rondas para convertir", "criterio en obra"]
        ],
        pill: "La IA escala el ritmo; la persona fija el rumbo"
      },
      footer: ["El acceso al modelo es casi igual; la diferencia está en quien se sienta frente a la pantalla"]
    },
    diagram03: {
      indexTag: "03 / AI LITERACY",
      titleMeta: "Modelo de tres capas de alfabetización práctica en IA",
      title: "Tres capas de alfabetización en IA",
      subtitle: "De perder el miedo practicando a medir límites y diseñar desde la IA",
      layers: [
        {
          level: "Capa 3",
          tag: "Centro mental",
          headline: "Poner la IA en el centro al descomponer problemas",
          desc: ["Reparto claro: la IA amplía exploración y ritmo; la persona define", "objetivos, restricciones y verificación"],
          chip: "Marco y juicio"
        },
        {
          level: "Capa 2",
          tag: "Uso pragmático",
          headline: "Adoptar herramientas útiles sin copiar a ciegas",
          desc: ["Probar en casos reales: conservar el buen método y corregir por", "cuenta propia los puntos débiles"],
          chip: "Probar y elegir"
        },
        {
          level: "Capa 1",
          tag: "Base serena",
          headline: "Dejar atrás el miedo y practicar a diario",
          desc: ["Como Word para periodistas o Photoshop para fotógrafos, la ansiedad", "cede cuando empiezas a usarlo"],
          chip: "Práctica real"
        }
      ],
      footer: ["Las respuestas son cada vez más baratas; las buenas preguntas y el criterio valen cada vez más"]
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
    <radialGradient id="glowBlue" cx="0.82" cy="0.48" r="0.42">
      <stop offset="0" stop-color="#38BDF8" stop-opacity="0.28"/>
      <stop offset="0.55" stop-color="#2563EB" stop-opacity="0.12"/>
      <stop offset="1" stop-color="#0A1529" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowCoral" cx="0.86" cy="0.26" r="0.24">
      <stop offset="0" stop-color="#F97316" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#0A1529" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="sheetGrad1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#60A5FA" stop-opacity="0.26"/>
      <stop offset="1" stop-color="#1E3A8A" stop-opacity="0.08"/>
    </linearGradient>
    <linearGradient id="sheetGrad2" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#93C5FD" stop-opacity="0.34"/>
      <stop offset="1" stop-color="#2563EB" stop-opacity="0.12"/>
    </linearGradient>
    <linearGradient id="deltaPrism" x1="0" y1="0" x2="0.8" y2="1">
      <stop offset="0" stop-color="#38BDF8"/>
      <stop offset="0.5" stop-color="#3B82F6"/>
      <stop offset="1" stop-color="#6366F1"/>
    </linearGradient>
    <linearGradient id="curveGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#60A5FA" stop-opacity="0.35"/>
      <stop offset="0.55" stop-color="#38BDF8" stop-opacity="0.85"/>
      <stop offset="1" stop-color="#F97316" stop-opacity="0.95"/>
    </linearGradient>
    <pattern id="coordGrid" width="36" height="36" patternUnits="userSpaceOnUse">
      <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#93C5FD" stroke-width="0.7" opacity="0.09"/>
    </pattern>
  </defs>

  <rect width="1410" height="600" fill="url(#bgNavy)"/>
  <rect x="690" y="0" width="720" height="600" fill="url(#coordGrid)"/>
  <rect width="1410" height="600" fill="url(#glowBlue)"/>
  <rect width="1410" height="600" fill="url(#glowCoral)"/>

  <!-- Subtle vertical architectural separator -->
  <line x1="742" y1="56" x2="742" y2="544" stroke="#93C5FD" stroke-width="1" opacity="0.16"/>

  <!-- RIGHT SIDE: Editorial Geometric Composition (Reading Planes -> Verification Gate -> Delta Emblem) -->
  <g>
    <!-- 1. Stacked Isometric Reading Planes (Mental Models / Classics) -->
    <g transform="translate(790, 176)">
      <!-- Bottom plane -->
      <polygon points="0,192 92,146 178,192 86,238" fill="url(#sheetGrad1)" stroke="#60A5FA" stroke-opacity="0.32" stroke-width="1.5"/>
      <!-- Middle plane -->
      <polygon points="0,144 92,98 178,144 86,190" fill="url(#sheetGrad1)" stroke="#93C5FD" stroke-opacity="0.48" stroke-width="1.5"/>
      <!-- Top plane -->
      <polygon points="0,96 92,50 178,96 86,142" fill="url(#sheetGrad2)" stroke="#E0F2FE" stroke-opacity="0.72" stroke-width="1.8"/>
      <!-- Page fold crease lines on top plane -->
      <line x1="46" y1="73" x2="132" y2="119" stroke="#E0F2FE" stroke-opacity="0.35" stroke-width="1.2"/>
      <line x1="60" y1="95" x2="104" y2="73" stroke="#93C5FD" stroke-opacity="0.45" stroke-width="1.2"/>
      <line x1="74" y1="103" x2="118" y2="81" stroke="#93C5FD" stroke-opacity="0.32" stroke-width="1.2"/>
      <!-- Vertical alignment axis through planes -->
      <line x1="89" y1="18" x2="89" y2="262" stroke="#60A5FA" stroke-opacity="0.28" stroke-width="1.2" stroke-dasharray="4 5"/>
      <circle cx="89" cy="96" r="4.5" fill="#38BDF8"/>
    </g>

    <!-- 2. Converging Reasoning Paths + Verification Prism -->
    <g fill="none" stroke-linecap="round">
      <path d="M962 272 C1018 272, 1020 226, 1094 246" stroke="url(#curveGrad)" stroke-width="2.2" opacity="0.88"/>
      <path d="M962 320 C1022 320, 1028 300, 1084 300" stroke="#38BDF8" stroke-width="2.6" opacity="0.95"/>
      <path d="M962 368 C1018 368, 1020 374, 1094 354" stroke="#60A5FA" stroke-width="2" opacity="0.65" stroke-dasharray="6 6"/>
    </g>

    <!-- Verification Gate vertical coordinate bar -->
    <g>
      <line x1="1034" y1="168" x2="1034" y2="432" stroke="#93C5FD" stroke-opacity="0.28" stroke-width="1.5"/>
      <rect x="1024" y="228" width="20" height="144" rx="10" fill="#0F2344" stroke="#38BDF8" stroke-opacity="0.65" stroke-width="1.5"/>
      <circle cx="1034" cy="256" r="5" fill="#F97316"/>
      <circle cx="1034" cy="300" r="5.5" fill="#14B8A6"/>
      <circle cx="1034" cy="344" r="5" fill="#60A5FA"/>
    </g>

    <!-- 3. Focal Precision Orbital Compass & Delta (Δ) Emblem -->
    <g transform="translate(1206, 300)">
      <!-- Outer precision coordinate ring -->
      <circle cx="0" cy="0" r="142" fill="none" stroke="#93C5FD" stroke-opacity="0.18" stroke-width="1.2"/>
      <!-- Cardinal tick marks -->
      <line x1="0" y1="-152" x2="0" y2="-134" stroke="#93C5FD" stroke-opacity="0.55" stroke-width="1.5"/>
      <line x1="0" y1="134" x2="0" y2="152" stroke="#93C5FD" stroke-opacity="0.55" stroke-width="1.5"/>
      <line x1="-152" y1="0" x2="-134" y2="0" stroke="#93C5FD" stroke-opacity="0.55" stroke-width="1.5"/>
      <line x1="134" y1="0" x2="152" y2="0" stroke="#93C5FD" stroke-opacity="0.55" stroke-width="1.5"/>
      <!-- Dashed orbital ring -->
      <circle cx="0" cy="0" r="112" fill="none" stroke="#38BDF8" stroke-opacity="0.42" stroke-width="1.8" stroke-dasharray="7 7"/>
      <!-- Soft illuminated core disc -->
      <circle cx="0" cy="0" r="88" fill="#132B54" stroke="#60A5FA" stroke-opacity="0.55" stroke-width="1.8"/>
      <!-- Precision geometric triangle prism -->
      <polygon points="0,-58 54,40 -54,40" fill="url(#deltaPrism)" fill-opacity="0.24" stroke="#E0F2FE" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="0,-32 30,22 -30,22" fill="none" stroke="#38BDF8" stroke-opacity="0.75" stroke-width="1.8" stroke-linejoin="round"/>
      <!-- Luminous Apex Coral Beacon -->
      <circle cx="0" cy="-58" r="7" fill="#F97316" stroke="#FFFFFF" stroke-width="2"/>
      <!-- Base vertices -->
      <circle cx="-54" cy="40" r="4.5" fill="#14B8A6"/>
      <circle cx="54" cy="40" r="4.5" fill="#38BDF8"/>
      <!-- Subtle orbital satellite dot -->
      <circle cx="80" cy="-78" r="5" fill="#F97316" opacity="0.88"/>
      <circle cx="-94" cy="60" r="3.5" fill="#14B8A6" opacity="0.85"/>
    </g>
  </g>

  <!-- LEFT SIDE: Crisp Editorial Typography -->
  <g font-family="${font}" text-rendering="geometricPrecision">
    <rect x="84" y="102" width="38" height="5" rx="2.5" fill="#F97316"/>
    <text x="136" y="111" fill="#93C5FD" font-size="18" font-weight="700" letter-spacing="2.6">${esc(c.brand)}</text>
    ${titleMarkup}
    <text x="84" y="${c.subY}" fill="#94B4D8" font-size="22" font-weight="500">${esc(c.subtitle)}</text>

    <!-- Minimal editorial bottom metadata strip -->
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

  const cardX = [56, 304, 552, 800];
  const cardW = 224;
  const cardH = 266;
  const cardY = 196;
  const accents = ["#2563EB", "#F97316", "#0D9488", "#4F46E5"];
  const softTints = ["#EFF6FF", "#FFF7ED", "#F0FDFA", "#EEF2FF"];

  const nodeCards = d.nodes
    .map((node, idx) => {
      const x = cardX[idx];
      const cx = x + cardW / 2;
      const titleSize = isLatin ? 21 : locale === "ko" ? 21 : 23;
      const subSize = isLatin ? 16 : 18;
      const tagSize = isLatin ? 14.5 : 16;
      const subMarkup = node.sub
        .map(
          (line, lIdx) =>
            `<text x="${cx}" y="${(node.sub.length > 1 ? 356 : 366) + lIdx * 23}" text-anchor="middle" fill="#475569" font-size="${subSize}">${esc(line)}</text>`
        )
        .join("\n    ");
      return `
    <!-- Card ${idx + 1} -->
    <rect x="${x}" y="${cardY + 6}" width="${cardW}" height="${cardH}" rx="22" fill="#0F1E36" fill-opacity="0.045"/>
    <rect x="${x}" y="${cardY}" width="${cardW}" height="${cardH}" rx="22" fill="#FFFFFF" stroke="#DCE6F4" stroke-width="1.8"/>
    <rect x="${x + 24}" y="${cardY + 18}" width="44" height="5" rx="2.5" fill="${accents[idx]}"/>
    <rect x="${cx - 28}" y="${cardY + 38}" width="56" height="56" rx="18" fill="${softTints[idx]}" stroke="${accents[idx]}" stroke-opacity="0.35" stroke-width="1.8"/>
    <text x="${cx}" y="${cardY + 75}" text-anchor="middle" fill="${accents[idx]}" font-family="Inter, Arial, sans-serif" font-size="${node.badge === "Δ" ? 28 : 23}" font-weight="800">${esc(node.badge)}</text>
    <text x="${cx}" y="${cardY + 132}" text-anchor="middle" fill="#0F1E36" font-size="${titleSize}" font-weight="700">${esc(node.title)}</text>
    ${subMarkup}
    <rect x="${x + 26}" y="${cardY + 212}" width="${cardW - 52}" height="34" rx="17" fill="${softTints[idx]}"/>
    <text x="${cx}" y="${cardY + 234}" text-anchor="middle" fill="${accents[idx]}" font-size="${tagSize}" font-weight="600">${esc(node.tag)}</text>`;
    })
    .join("");

  const arrowXs = [282, 530, 778];
  const arrowsMarkup = arrowXs
    .map(
      (ax) => `
    <line x1="${ax}" y1="329" x2="${ax + 20}" y2="329" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M${ax + 12} 322 L${ax + 21} 329 L${ax + 12} 336" fill="none" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`
    )
    .join("");

  const footerText = d.footer.join(" ");
  const footerSize = isLatin ? 18.5 : locale === "ja" || locale === "ko" ? 19.5 : 21;

  return `<svg lang="${locale}" data-locale="${locale}" xmlns="http://www.w3.org/2000/svg" width="1080" height="700" viewBox="0 0 1080 700">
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

  <rect width="1080" height="700" fill="url(#canvasBg)"/>
  <rect width="1080" height="700" fill="url(#dotMatrix)"/>

  <g font-family="${font}" text-rendering="geometricPrecision">
    <!-- Top Editorial Header -->
    <rect x="56" y="48" width="42" height="5" rx="2.5" fill="#2563EB"/>
    <rect x="104" y="48" width="14" height="5" rx="2.5" fill="#F97316"/>
    <text x="1024" y="57" text-anchor="end" fill="#64748B" font-family="Inter, Arial, sans-serif" font-size="13.5" font-weight="700" letter-spacing="1.6">${esc(d.indexTag)}</text>
    <text x="56" y="106" fill="#0F1E36" font-size="${isLatin ? 35 : 37}" font-weight="800">${esc(d.title)}</text>
    <text x="56" y="144" fill="#475569" font-size="${isLatin ? 18.5 : 19.5}">${esc(d.subtitle)}</text>

    <!-- Cards & Forward Connectors -->
    ${arrowsMarkup}
    ${nodeCards}

    <!-- Feedback Iteration Loop Arc (Card 3 -> Card 2) -->
    <path d="M664 466 V514 Q664 532 646 532 H434 Q416 532 416 514 V474" fill="none" stroke="#E85D4A" stroke-width="2.6" stroke-dasharray="7 6" stroke-linecap="round"/>
    <path d="M408 484 L416 471 L424 484" fill="none" stroke="#E85D4A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="278" y="510" width="524" height="42" rx="21" fill="#FFF7F5" stroke="#E85D4A" stroke-opacity="0.55" stroke-width="1.8"/>
    <text x="540" y="537" text-anchor="middle" fill="#B43425" font-size="${isLatin ? 16 : 17.5}" font-weight="700">${esc(d.loopPill)}</text>

    <!-- Full-Width Balanced Editorial Takeaway Bar -->
    <rect x="56" y="586" width="968" height="66" rx="18" fill="#0F1E36"/>
    <rect x="74" y="605" width="5" height="28" rx="2.5" fill="#38BDF8"/>
    <text x="96" y="626" fill="#FFFFFF" font-size="${footerSize}" font-weight="600">${esc(footerText)}</text>
  </g>
</svg>
`;
}

function renderDiagram02(locale, data) {
  const font = FONTS[locale];
  const d = data.diagram02;
  const isLatin = locale === "en" || locale === "es";

  const renderPoints = (points, startX, dotColor) => {
    const rowY = [434, 502, 570];
    const pSize = isLatin ? 16.5 : locale === "ja" || locale === "ko" ? 17.5 : 18.5;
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
  const flowFontSize = isLatin ? 13.5 : 15;
  const footerText = d.footer.join(" ");
  const footerSize = isLatin ? 18.5 : locale === "ja" || locale === "ko" ? 19.5 : 21;

  return `<svg lang="${locale}" data-locale="${locale}" xmlns="http://www.w3.org/2000/svg" width="1080" height="790" viewBox="0 0 1080 790">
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

  <rect width="1080" height="790" fill="url(#canvasBg)"/>
  <rect width="1080" height="790" fill="url(#dotMatrix)"/>

  <g font-family="${font}" text-rendering="geometricPrecision">
    <!-- Top Editorial Header -->
    <rect x="56" y="48" width="42" height="5" rx="2.5" fill="#2563EB"/>
    <rect x="104" y="48" width="14" height="5" rx="2.5" fill="#F97316"/>
    <text x="1024" y="57" text-anchor="end" fill="#64748B" font-family="Inter, Arial, sans-serif" font-size="13.5" font-weight="700" letter-spacing="1.6">${esc(d.indexTag)}</text>
    <text x="56" y="106" fill="#0F1E36" font-size="${isLatin ? 35 : 37}" font-weight="800">${esc(d.title)}</text>
    <text x="56" y="144" fill="#475569" font-size="${isLatin ? 18.5 : 19.5}">${esc(d.subtitle)}</text>

    <!-- LEFT PANEL: Outsourcing Thinking -->
    <rect x="56" y="196" width="466" height="466" rx="24" fill="#0F1E36" fill-opacity="0.045"/>
    <rect x="56" y="190" width="466" height="466" rx="24" fill="#FFFFFF" stroke="#F4C7BF" stroke-width="1.8"/>
    <path d="M57 214 Q57 191 80 191 H498 Q521 191 521 214 V276 H57 Z" fill="#FFF6F4"/>
    <line x1="57" y1="276" x2="521" y2="276" stroke="#F9DBD5" stroke-width="1.2"/>
    <text x="84" y="242" fill="#0F1E36" font-size="${isLatin ? 24 : 27}" font-weight="800">${esc(d.left.heading)}</text>
    <rect x="358" y="216" width="138" height="32" rx="16" fill="#FDE4DF"/>
    <text x="427" y="237" text-anchor="middle" fill="#B43425" font-size="${isLatin ? 13 : 14.5}" font-weight="700">${esc(d.left.badge)}</text>

    <!-- Left 3-Node Flow -->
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
    <text x="289" y="627" text-anchor="middle" fill="#9F2B1E" font-size="${isLatin ? 14.5 : 16}" font-weight="700">${esc(d.left.pill)}</text>

    <!-- CENTER VS BADGE -->
    <circle cx="540" cy="422" r="22" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.8"/>
    <text x="540" y="427" text-anchor="middle" fill="#64748B" font-family="Inter, Arial, sans-serif" font-size="13" font-weight="800" letter-spacing="0.8">VS</text>

    <!-- RIGHT PANEL: Driving AI -->
    <rect x="558" y="196" width="466" height="466" rx="24" fill="#0F1E36" fill-opacity="0.045"/>
    <rect x="558" y="190" width="466" height="466" rx="24" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="1.8"/>
    <path d="M559 214 Q559 191 582 191 H1000 Q1023 191 1023 214 V276 H559 Z" fill="#F2F8FF"/>
    <line x1="559" y1="276" x2="1023" y2="276" stroke="#DBEAFE" stroke-width="1.2"/>
    <text x="586" y="242" fill="#0F1E36" font-size="${isLatin ? 24 : 27}" font-weight="800">${esc(d.right.heading)}</text>
    <rect x="860" y="216" width="138" height="32" rx="16" fill="#DBEAFE"/>
    <text x="929" y="237" text-anchor="middle" fill="#1D4ED8" font-size="${isLatin ? 13 : 14.5}" font-weight="700">${esc(d.right.badge)}</text>

    <!-- Right 3-Node Flow -->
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
    <text x="791" y="627" text-anchor="middle" fill="#0F4C81" font-size="${isLatin ? 14.5 : 16}" font-weight="700">${esc(d.right.pill)}</text>

    <!-- Full-Width Balanced Editorial Takeaway Bar -->
    <rect x="56" y="688" width="968" height="66" rx="18" fill="#0F1E36"/>
    <rect x="74" y="707" width="5" height="28" rx="2.5" fill="#14B8A6"/>
    <text x="96" y="728" fill="#FFFFFF" font-size="${footerSize}" font-weight="600">${esc(footerText)}</text>
  </g>
</svg>
`;
}

function renderDiagram03(locale, data) {
  const font = FONTS[locale];
  const d = data.diagram03;
  const isLatin = locale === "en" || locale === "es";

  const cardY = [194, 354, 514];
  const badgeGradIds = ["tierGrad3", "tierGrad2", "tierGrad1"];
  const accentColors = ["#4F46E5", "#0D9488", "#2563EB"];
  const chipBgs = ["#EEF2FF", "#F0FDFA", "#EFF6FF"];
  const chipStrokes = ["#C7D2FE", "#99F6E4", "#BFDBFE"];

  const layerMarkup = d.layers
    .map((layer, idx) => {
      const y = cardY[idx];
      const cy = y + 68;
      const headlineSize = isLatin ? 20.5 : locale === "ko" ? 21 : 23;
      const descSize = isLatin ? 15.5 : 17.5;
      const descStartY = layer.desc.length > 1 ? y + 83 : y + 95;
      const descLines = layer.desc
        .map(
          (line, lIdx) =>
            `<text x="314" y="${descStartY + lIdx * 23}" fill="#475569" font-size="${descSize}">${esc(line)}</text>`
        )
        .join("\n    ");
      return `
    <!-- Rail Node ${idx + 1} -->
    <circle cx="62" cy="${cy}" r="7.5" fill="#FFFFFF" stroke="${accentColors[idx]}" stroke-width="3.5"/>

    <!-- Layer Card ${idx + 1} -->
    <rect x="92" y="${y + 6}" width="932" height="136" rx="22" fill="#0F1E36" fill-opacity="0.045"/>
    <rect x="92" y="${y}" width="932" height="136" rx="22" fill="#FFFFFF" stroke="#DCE6F4" stroke-width="1.8"/>
    <rect x="108" y="${y + 16}" width="184" height="104" rx="18" fill="url(#${badgeGradIds[idx]})"/>
    <text x="200" y="${y + 54}" text-anchor="middle" fill="#E0F2FE" font-size="${isLatin ? 14.5 : 15.5}" font-weight="600" letter-spacing="0.8">${esc(layer.level)}</text>
    <text x="200" y="${y + 90}" text-anchor="middle" fill="#FFFFFF" font-size="${isLatin ? 18.5 : 22}" font-weight="800">${esc(layer.tag)}</text>
    <text x="314" y="${y + 53}" fill="#0F1E36" font-size="${headlineSize}" font-weight="700">${esc(layer.headline)}</text>
    ${descLines}
    <rect x="862" y="${y + 20}" width="142" height="34" rx="17" fill="${chipBgs[idx]}" stroke="${chipStrokes[idx]}" stroke-width="1.4"/>
    <text x="933" y="${y + 42}" text-anchor="middle" fill="${accentColors[idx]}" font-size="${isLatin ? 13.5 : 14.5}" font-weight="700">${esc(layer.chip)}</text>`;
    })
    .join("");

  const footerText = d.footer.join(" ");
  const footerSize = isLatin ? 18.5 : locale === "ja" || locale === "ko" ? 19.5 : 21;

  return `<svg lang="${locale}" data-locale="${locale}" xmlns="http://www.w3.org/2000/svg" width="1080" height="810" viewBox="0 0 1080 810">
  <title>${esc(d.titleMeta)}</title>
  <defs>
    <linearGradient id="canvasBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F8FBFF"/>
      <stop offset="1" stop-color="#EEF4FC"/>
    </linearGradient>
    <linearGradient id="tierGrad3" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#4338CA"/>
      <stop offset="1" stop-color="#6366F1"/>
    </linearGradient>
    <linearGradient id="tierGrad2" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0F766E"/>
      <stop offset="1" stop-color="#14B8A6"/>
    </linearGradient>
    <linearGradient id="tierGrad1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1D4ED8"/>
      <stop offset="1" stop-color="#3B82F6"/>
    </linearGradient>
    <linearGradient id="railGrad" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0" stop-color="#3B82F6"/>
      <stop offset="0.5" stop-color="#14B8A6"/>
      <stop offset="1" stop-color="#6366F1"/>
    </linearGradient>
    <pattern id="dotMatrix" width="28" height="28" patternUnits="userSpaceOnUse">
      <circle cx="4" cy="4" r="1.1" fill="#0F1E36" opacity="0.06"/>
    </pattern>
  </defs>

  <rect width="1080" height="810" fill="url(#canvasBg)"/>
  <rect width="1080" height="810" fill="url(#dotMatrix)"/>

  <g font-family="${font}" text-rendering="geometricPrecision">
    <!-- Top Editorial Header -->
    <rect x="56" y="48" width="42" height="5" rx="2.5" fill="#2563EB"/>
    <rect x="104" y="48" width="14" height="5" rx="2.5" fill="#F97316"/>
    <text x="1024" y="57" text-anchor="end" fill="#64748B" font-family="Inter, Arial, sans-serif" font-size="13.5" font-weight="700" letter-spacing="1.6">${esc(d.indexTag)}</text>
    <text x="56" y="106" fill="#0F1E36" font-size="${isLatin ? 35 : 37}" font-weight="800">${esc(d.title)}</text>
    <text x="56" y="144" fill="#475569" font-size="${isLatin ? 18 : 19.5}">${esc(d.subtitle)}</text>

    <!-- Ascending Progression Rail -->
    <line x1="62" y1="600" x2="62" y2="210" stroke="url(#railGrad)" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M53 222 L62 206 L71 222" fill="none" stroke="#4F46E5" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>

    ${layerMarkup}

    <!-- Full-Width Balanced Editorial Takeaway Bar -->
    <rect x="56" y="692" width="968" height="66" rx="18" fill="#0F1E36"/>
    <rect x="74" y="711" width="5" height="28" rx="2.5" fill="#F97316"/>
    <text x="96" y="732" fill="#FFFFFF" font-size="${footerSize}" font-weight="600">${esc(footerText)}</text>
  </g>
</svg>
`;
}

const renderers = {
  cover: renderCover,
  diagram01: renderDiagram01,
  diagram02: renderDiagram02,
  diagram03: renderDiagram03
};

export function generateAiReadingVisuals({ svgOnly = false } = {}) {
  const generated = [];
  for (const [locale, data] of Object.entries(localeData)) {
    for (const [assetKey, spec] of Object.entries(assets)) {
      const stem = `${spec.output}-${data.fileLocale}-v1`;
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
    const tempRoot = mkdtempSync(path.join(tmpdir(), "luffy-ai-reading-render-"));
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
  const generated = generateAiReadingVisuals({ svgOnly });
  console.log(`Generated ${generated.length} localized SVG${svgOnly ? "" : "/PNG"} pairs.`);
}
