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
  diagram01: { output: "diagram-01-delta-loop", width: 1080, height: 760 },
  diagram02: { output: "diagram-02-outsourcing-vs-driving", width: 1080, height: 860 },
  diagram03: { output: "diagram-03-ai-literacy-layers", width: 1080, height: 880 }
};

export const localeData = {
  "zh-CN": {
    fileLocale: "zh-cn",
    mascotLabel: "原创云舟人物主持人",
    cover: {
      brand: "刘路飞",
      title: "AI 一秒就能给出答案，为什么反而更要读书和思考？",
      description: "刘路飞文章封面，原创科技探索者云舟出现在蓝白天空中，左侧为文章标题。",
      lines: ["AI 一秒就能给出答案，", "为什么反而更要读书和思考？"],
      titleSize: 46,
      titleY: 256,
      lineHeight: 72
    },
    diagram01: {
      titleMeta: "人机协同的 Δ 增量闭环",
      title: "人机协同的 Δ 增量闭环",
      subtitle: "AI 掌握公开存量，人的框架与判断决定能多走出那一截",
      nodes: [
        { badge: "1", title: "认知框架", sub: ["读经典，胸中有货"], tag: "建立坐标系" },
        { badge: "2", title: "提出好问题", sub: ["激发深度推理链"], tag: "定义真问题" },
        { badge: "3", title: "价值判断", sub: ["核验事实与边界"], tag: "守住判断权" },
        { badge: "Δ", title: "形成 Δ 增量", sub: ["迭代超越平均解"], tag: "属于人的创造" }
      ],
      loopPill: "发现偏差 → 收紧约束 → 持续追问迭代",
      footer: ["真正有价值的产出，往往藏在第三轮、第五轮的追问里"]
    },
    diagram02: {
      titleMeta: "外包思考与驾驭 AI 的两种路径对比",
      title: "外包思考 vs 驾驭 AI",
      subtitle: "同一套大模型，为什么拉开了两种完全不同的结果",
      left: {
        heading: "外包思考",
        sub: "图省力，由直觉“系统 1”接管",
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
        sub: "带框架，用清醒“系统 2”把关",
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
    mascotLabel: "原創雲舟人物主持人",
    cover: {
      brand: "劉路飛",
      title: "AI 一秒就能給出答案，為什麼反而更要讀書和思考？",
      description: "劉路飛文章封面，原創科技探索者雲舟出現在藍白天空中，左側為文章標題。",
      lines: ["AI 一秒就能給出答案，", "為什麼反而更要讀書和思考？"],
      titleSize: 46,
      titleY: 256,
      lineHeight: 72
    },
    diagram01: {
      titleMeta: "人機協同的 Δ 增量閉環",
      title: "人機協同的 Δ 增量閉環",
      subtitle: "AI 掌握公開存量，人的框架與判斷決定能多走出那一截",
      nodes: [
        { badge: "1", title: "認知框架", sub: ["讀經典，胸中有貨"], tag: "建立座標系" },
        { badge: "2", title: "提出好問題", sub: ["激發深度推理鏈"], tag: "定義真問題" },
        { badge: "3", title: "價值判斷", sub: ["核驗事實與邊界"], tag: "守住判斷權" },
        { badge: "Δ", title: "形成 Δ 增量", sub: ["迭代超越平均解"], tag: "屬於人的創造" }
      ],
      loopPill: "發現偏差 → 收緊約束 → 持續追問迭代",
      footer: ["真正有價值的產出，往往藏在第三輪、第五輪的追問裡"]
    },
    diagram02: {
      titleMeta: "外包思考與駕馭 AI 的兩種路徑對比",
      title: "外包思考 vs 駕馭 AI",
      subtitle: "同一套大模型，為什麼拉開了兩種完全不同的結果",
      left: {
        heading: "外包思考",
        sub: "圖省力，由直覺「系統 1」接管",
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
        sub: "帶框架，用清醒「系統 2」把關",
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
    mascotLabel: "Original Yunzhou mascot host",
    cover: {
      brand: "Luffy Liu",
      title: "When AI Answers in a Second, Why Read and Think Harder?",
      description: "Luffy Liu article cover featuring the original Yunzhou mascot on the right and the article title on the left.",
      lines: ["When AI Answers in a Second,", "Why Read and Think", "Even Harder?"],
      titleSize: 40,
      titleY: 222,
      lineHeight: 56
    },
    diagram01: {
      titleMeta: "The Human-AI Delta Loop: framework, questioning, judgment, and iteration",
      title: "The Human–AI Δ (Delta) Loop",
      subtitle: "AI holds the public baseline; human frameworks and judgment create the delta",
      nodes: [
        { badge: "1", title: "Mental Model", sub: ["Read classics to", "build a frame"], tag: "Set coordinates" },
        { badge: "2", title: "Sharp Question", sub: ["Trigger deeper", "reasoning chains"], tag: "Frame the ask" },
        { badge: "3", title: "Value Judgment", sub: ["Verify facts and", "spot boundaries"], tag: "Own the call" },
        { badge: "Δ", title: "Create the Δ", sub: ["Iterate past the", "average answer"], tag: "Human edge" }
      ],
      loopPill: "Spot gaps → Tighten constraints → Follow up & iterate",
      footer: ["Real value rarely arrives on prompt one—it emerges", "in rounds three to five"]
    },
    diagram02: {
      titleMeta: "Comparing outsourcing thinking versus driving AI",
      title: "Outsourcing Thinking vs. Driving AI",
      subtitle: "Why the same model produces two completely different outcomes",
      left: {
        heading: "Outsourcing Thinking",
        sub: "Passive habit; System 1 takes over",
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
        sub: "Frame-first; System 2 stays in charge",
        flow: ["Framed Ask", "Verify", "Δ Output"],
        points: [
          ["Read with real work problems to build", "clear coordinates"],
          ["Check output against domain criteria", "and map the frontier"],
          ["Iterate across turns to turn judgment", "into durable craft"]
        ],
        pill: "AI scales throughput; humans hold direction"
      },
      footer: ["Model access is nearly equal—the difference is", "the person behind the screen"]
    },
    diagram03: {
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
      footer: ["Answers keep getting cheaper; good questions and", "judgment keep getting rarer"]
    }
  },
  ja: {
    fileLocale: "ja",
    mascotLabel: "オリジナルキャラクター雲舟",
    cover: {
      brand: "Luffy Liu",
      title: "AI が1秒で答えを出す時代、なぜ読書と思考がいっそう重要になるのか？",
      description: "Luffy Liu の記事カバー。右側にオリジナルキャラクター雲舟、左側に記事タイトルを配置。",
      lines: ["AI が1秒で答えを出す時代、", "なぜ読書と思考が", "いっそう重要になるのか？"],
      titleSize: 38,
      titleY: 222,
      lineHeight: 58
    },
    diagram01: {
      titleMeta: "人機協調による Δ 増分ループ",
      title: "人機協調の Δ（デルタ）増分ループ",
      subtitle: "AI が持つ公開知識のストックに、人の枠組みと判断で差分を重ねる",
      nodes: [
        { badge: "1", title: "認知の枠組み", sub: ["古典を読み", "土台を築く"], tag: "座標軸を持つ" },
        { badge: "2", title: "鋭い問い", sub: ["深い推論連鎖を", "引き出す"], tag: "本質を問う" },
        { badge: "3", title: "価値判断", sub: ["事実と境界を", "自分の目で検証"], tag: "判断を手放さない" },
        { badge: "Δ", title: "Δ 増分を生む", sub: ["反復で平均解を", "突き抜ける"], tag: "人ならではの創造" }
      ],
      loopPill: "ズレを見抜く → 制約を締める → 問い直して反復する",
      footer: ["本当に価値ある成果は、1回目ではなく3〜5回目の問い直しから生まれる"]
    },
    diagram02: {
      titleMeta: "思考の外注と AI を操る使い方の比較",
      title: "思考の外注 vs AI を操る",
      subtitle: "同じ大規模モデルでも、使い方で結果は大きく分かれる",
      left: {
        heading: "思考の外注",
        sub: "楽を選び、直感の「システム1」に委ねる",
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
        sub: "枠組みを持ち、熟慮の「システム2」で吟味",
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
    mascotLabel: "오리지널 캐릭터 윈저우",
    cover: {
      brand: "Luffy Liu",
      title: "AI가 1초 만에 답을 주는 시대, 왜 독서와 사고가 더 중요할까?",
      description: "Luffy Liu 아티클 커버. 오른쪽에 오리지널 캐릭터 윈저우, 왼쪽에 제목을 배치했습니다.",
      lines: ["AI가 1초 만에 답을 주는 시대,", "왜 독서와 사고가", "더 중요해졌을까?"],
      titleSize: 40,
      titleY: 224,
      lineHeight: 58
    },
    diagram01: {
      titleMeta: "인간-AI 협업의 Δ 증분 루프",
      title: "인간–AI 협업의 Δ(델타) 증분 루프",
      subtitle: "AI가 공개 지식의 축적을 맡는다면, 사람의 틀과 판단이 차이를 만든다",
      nodes: [
        { badge: "1", title: "인지 프레임", sub: ["고전을 읽어", "기준을 세운다"], tag: "좌표계 구축" },
        { badge: "2", title: "날카로운 질문", sub: ["깊은 추론의", "흐름을 연다"], tag: "본질 질문" },
        { badge: "3", title: "가치 판단", sub: ["사실과 경계를", "직접 검증한다"], tag: "판단력 유지" },
        { badge: "Δ", title: "Δ 증분 창출", sub: ["반복으로 평균을", "넘어선다"], tag: "인간의 창조" }
      ],
      loopPill: "오차 발견 → 제약 정교화 → 추가 질문과 반복",
      footer: ["진짜 가치 있는 결과는 첫 질문이 아니라 3~5번째 검증과 재질문에서 나온다"]
    },
    diagram02: {
      titleMeta: "사고 외주화와 AI 주도 활용의 비교",
      title: "사고 외주화 vs AI 주도 활용",
      subtitle: "같은 AI 모델이 두 가지 전혀 다른 결과로 갈리는 이유",
      left: {
        heading: "사고 외주화",
        sub: "편의에 기대어 직관적 '시스템 1'에 맡김",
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
        sub: "프레임을 갖고 숙고하는 '시스템 2'로 검증",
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
    mascotLabel: "Mascota original Yunzhou",
    cover: {
      brand: "Luffy Liu",
      title: "Si la IA responde en un segundo, ¿por qué leer y pensar aún más?",
      description: "Portada del artículo de Luffy Liu con la mascota original Yunzhou a la derecha y el título a la izquierda.",
      lines: ["Si la IA responde en un segundo,", "¿por qué leer y pensar", "importa aún más?"],
      titleSize: 38,
      titleY: 222,
      lineHeight: 56
    },
    diagram01: {
      titleMeta: "El ciclo Delta de colaboración humano-IA",
      title: "El ciclo Δ (Delta) humano–IA",
      subtitle: "La IA domina el archivo público; el criterio humano crea el valor diferencial",
      nodes: [
        { badge: "1", title: "Marco mental", sub: ["Leer clásicos y", "armar criterio"], tag: "Fijar ejes" },
        { badge: "2", title: "Buena pregunta", sub: ["Activar cadenas", "de razonamiento"], tag: "Definir bien" },
        { badge: "3", title: "Juicio de valor", sub: ["Verificar hechos", "y límites"], tag: "Decidir tú" },
        { badge: "Δ", title: "Crear el Δ", sub: ["Iterar más allá", "del promedio"], tag: "Aporte humano" }
      ],
      loopPill: "Detectar fallos → Ajustar reglas → Seguir iterando",
      footer: ["El resultado valioso rara vez sale al primer intento:", "aparece en la tercera o quinta ronda"]
    },
    diagram02: {
      titleMeta: "Comparación entre delegar el pensamiento y dirigir la IA",
      title: "Delegar el pensamiento vs. Dirigir la IA",
      subtitle: "Por qué el mismo modelo produce dos resultados opuestos",
      left: {
        heading: "Delegar el pensamiento",
        sub: "Comodidad pasiva; domina el Sistema 1",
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
        sub: "Con marco propio; el Sistema 2 supervisa",
        flow: ["Pregunta clara", "Verificar", "Resultado Δ"],
        points: [
          ["Leer con problemas reales para crear", "coordenadas propias"],
          ["Contrastar salidas y mapear límites", "del modelo"],
          ["Iterar en varias rondas para convertir", "criterio en obra"]
        ],
        pill: "La IA escala el ritmo; la persona fija el rumbo"
      },
      footer: ["El acceso al modelo es casi igual; la diferencia", "está en quien se sienta frente a la pantalla"]
    },
    diagram03: {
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
      footer: ["Las respuestas son cada vez más baratas; las buenas", "preguntas y el criterio valen cada vez más"]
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

function renderLines(lines, x, startY, lineHeight, attrs = "") {
  return lines
    .map((line, idx) => `<text x="${x}" y="${startY + idx * lineHeight}"${attrs ? ` ${attrs}` : ""}>${esc(line)}</text>`)
    .join("\n    ");
}

function renderCover(locale, data) {
  const font = FONTS[locale];
  const c = data.cover;
  const titleMarkup = c.lines
    .map(
      (line, idx) =>
        `<text x="72" y="${c.titleY + idx * c.lineHeight}" fill="#103B70" font-size="${c.titleSize}" font-weight="800" letter-spacing="0.2">${esc(line)}</text>`
    )
    .join("\n    ");

  return `<svg lang="${locale}" data-locale="${locale}" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1410" height="600" viewBox="0 0 1410 600" role="img" aria-labelledby="cover-title cover-desc">
  <title id="cover-title">${esc(c.title)}</title>
  <desc id="cover-desc">${esc(c.description)}</desc>
  <defs>
    <pattern id="paper" width="30" height="30" patternUnits="userSpaceOnUse">
      <circle cx="4" cy="5" r="1" fill="#FFFFFF" opacity="0.22"/>
      <circle cx="22" cy="20" r="0.8" fill="#103B70" opacity="0.035"/>
    </pattern>
    <linearGradient id="avatarSeamBlend" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#54A6E8"/>
      <stop offset="1" stop-color="#54A6E8" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <rect width="1410" height="600" fill="#54A6E8"/>

  <g fill="#B8E7DA" opacity="0.92">
    <ellipse cx="95" cy="165" rx="150" ry="94"/>
    <ellipse cx="300" cy="112" rx="170" ry="92"/>
    <ellipse cx="518" cy="166" rx="176" ry="112"/>
    <ellipse cx="1195" cy="80" rx="220" ry="105"/>
    <ellipse cx="1325" cy="490" rx="210" ry="126"/>
  </g>

  <g fill="#FFF2DA">
    <ellipse cx="20" cy="335" rx="170" ry="138"/>
    <ellipse cx="185" cy="286" rx="188" ry="150"/>
    <ellipse cx="385" cy="284" rx="196" ry="155"/>
    <ellipse cx="580" cy="348" rx="190" ry="150"/>
    <rect x="0" y="300" width="720" height="244"/>
    <ellipse cx="1055" cy="36" rx="170" ry="94"/>
    <ellipse cx="1250" cy="48" rx="190" ry="110"/>
    <ellipse cx="1400" cy="110" rx="138" ry="130"/>
    <ellipse cx="1060" cy="575" rx="190" ry="92"/>
    <ellipse cx="1260" cy="558" rx="205" ry="110"/>
  </g>

  <g fill="#7897D9" opacity="0.76">
    <path d="M0 552 C72 510 142 522 205 575 C130 550 64 570 0 600 Z"/>
    <path d="M1174 16 C1240 50 1292 50 1348 15 C1302 82 1220 86 1174 16 Z"/>
  </g>

  <g fill="none" stroke="#103B70" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity="0.74">
    <path d="M732 94 C775 150 714 210 755 268 C796 322 722 374 768 446"/>
  </g>
  <g stroke="#103B70" stroke-width="5">
    <circle cx="732" cy="94" r="18" fill="#FFF2DA"/>
    <circle cx="755" cy="212" r="18" fill="#F07B67"/>
    <circle cx="744" cy="326" r="18" fill="#B8E7DA"/>
    <circle cx="768" cy="446" r="24" fill="#7897D9"/>
  </g>
  <text x="768" y="455" text-anchor="middle" fill="#FFFFFF" font-family="Arial, sans-serif" font-size="24" font-weight="800">Δ</text>

  <g font-family="${font}" text-rendering="geometricPrecision">
    <line x1="76" y1="106" x2="126" y2="106" stroke="#F07B67" stroke-width="6" stroke-linecap="round"/>
    <text x="148" y="117" fill="#103B70" font-size="27" font-weight="700" letter-spacing="3">${esc(c.brand)}</text>
    ${titleMarkup}
  </g>

  <image x="810" y="0" width="600" height="600" preserveAspectRatio="xMidYMid meet" href="mascot-yunzhou-avatar-v4.png" xlink:href="mascot-yunzhou-avatar-v4.png"/>
  <rect x="810" y="0" width="90" height="600" fill="url(#avatarSeamBlend)"/>
  <rect width="1410" height="600" fill="url(#paper)" pointer-events="none"/>
</svg>
`;
}

function renderDiagram01(locale, data) {
  const font = FONTS[locale];
  const d = data.diagram01;
  const isLatin = locale === "en" || locale === "es";
  const centers = [154, 411, 668, 925];
  const fills = ["#3E97E8", "#FFDCC2", "#BDE9DC", "#929FE5"];
  const textFills = ["#FFFFFF", "#292A5A", "#292A5A", "#FFFFFF"];

  const nodeCards = d.nodes
    .map((node, idx) => {
      const cx = centers[idx];
      const titleSize = isLatin ? 23 : locale === "ko" ? 24 : 26;
      const subSize = isLatin ? 17 : 19;
      const tagSize = isLatin ? 16 : 18;
      const subMarkup = node.sub
        .map(
          (line, lIdx) =>
            `<text x="${cx}" y="${(node.sub.length > 1 ? 404 : 412) + lIdx * 24}" text-anchor="middle" fill="#4B527C" font-size="${subSize}">${esc(line)}</text>`
        )
        .join("\n    ");
      return `
    <circle cx="${cx}" cy="284" r="42" fill="${fills[idx]}" stroke="#292A5A" stroke-width="3"/>
    <text x="${cx}" y="297" text-anchor="middle" fill="${textFills[idx]}" font-family="Arial, sans-serif" font-size="34" font-weight="700">${esc(node.badge)}</text>
    <text x="${cx}" y="366" text-anchor="middle" fill="#292A5A" font-size="${titleSize}" font-weight="700">${esc(node.title)}</text>
    ${subMarkup}
    <rect x="${cx - 82}" y="446" width="164" height="34" rx="17" fill="#FFFFFF" stroke="#C5D8F2" stroke-width="2"/>
    <text x="${cx}" y="469" text-anchor="middle" fill="#3E97E8" font-size="${tagSize}" font-weight="600">${esc(node.tag)}</text>`;
    })
    .join("");

  const footerY = d.footer.length > 1 ? 632 : 648;
  const footerSize = isLatin ? 22 : locale === "ja" || locale === "ko" ? 22 : 25;
  const footerMarkup = renderLines(d.footer, 64, footerY, 32, `fill="#292A5A" font-size="${footerSize}" font-weight="600"`);

  return `<svg lang="${locale}" data-locale="${locale}" xmlns="http://www.w3.org/2000/svg" width="1080" height="760" viewBox="0 0 1080 760">
  <title>${esc(d.titleMeta)}</title>
  <defs>
    <pattern id="paper" width="28" height="28" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="5" r="1" fill="#FFFFFF" opacity="0.20"/>
      <circle cx="20" cy="18" r="0.8" fill="#29305F" opacity="0.035"/>
    </pattern>
    <clipPath id="mascotBubble"><circle cx="940" cy="653" r="89"/></clipPath>
    <marker id="arrowRight" viewBox="0 0 12 12" refX="8" refY="6" markerWidth="8" markerHeight="8" orient="auto">
      <path d="M2 2 L10 6 L2 10" fill="none" stroke="#7E8FD5" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
    <marker id="arrowLoop" viewBox="0 0 12 12" refX="8" refY="6" markerWidth="8" markerHeight="8" orient="auto">
      <path d="M2 2 L10 6 L2 10" fill="none" stroke="#F47F70" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>

  <rect width="1080" height="760" fill="#EAF6FF"/>
  <g fill="#FFF8EC">
    <circle cx="905" cy="34" r="66"/><circle cx="970" cy="32" r="92"/><circle cx="1054" cy="61" r="70"/>
    <circle cx="-14" cy="728" r="74"/><circle cx="58" cy="752" r="94"/><circle cx="150" cy="770" r="64"/>
  </g>
  <g fill="#BDE9DC" opacity="0.78">
    <circle cx="950" cy="76" r="35"/><circle cx="1002" cy="80" r="45"/><circle cx="1064" cy="94" r="38"/>
  </g>

  <path d="M64 58 H118" stroke="#F47F70" stroke-width="7" stroke-linecap="round"/>
  <g font-family="${font}" text-rendering="geometricPrecision">
    <text x="64" y="116" fill="#292A5A" font-size="${isLatin ? 36 : 38}" font-weight="700">${esc(d.title)}</text>
    <text x="64" y="156" fill="#4B527C" font-size="${isLatin ? 19 : 20}">${esc(d.subtitle)}</text>

    <line x1="202" y1="284" x2="354" y2="284" stroke="#7E8FD5" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M342 275 L356 284 L342 293" fill="none" stroke="#7E8FD5" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="459" y1="284" x2="611" y2="284" stroke="#7E8FD5" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M599 275 L613 284 L599 293" fill="none" stroke="#7E8FD5" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="716" y1="284" x2="868" y2="284" stroke="#7E8FD5" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M856 275 L870 284 L856 293" fill="none" stroke="#7E8FD5" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>

    <path d="M668 486 V526 Q668 544 650 544 H429 Q411 544 411 526 V494" fill="none" stroke="#F47F70" stroke-width="3.5" stroke-dasharray="9 7" stroke-linecap="round"/>
    <path d="M402 504 L411 490 L420 504" fill="none" stroke="#F47F70" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="278" y="518" width="524" height="44" rx="22" fill="#FFF8EC" stroke="#F47F70" stroke-width="2.5"/>
    <text x="540" y="546" text-anchor="middle" fill="#292A5A" font-size="${isLatin ? 17 : 18}" font-weight="600">${esc(d.loopPill)}</text>

    ${nodeCards}

    <line x1="64" y1="588" x2="836" y2="588" stroke="#7E8FD5" stroke-width="3" stroke-linecap="round"/>
    ${footerMarkup}
  </g>

  <g aria-label="${esc(data.mascotLabel)}">
    <circle cx="940" cy="653" r="92" fill="#FFF8EC" stroke="#292A5A" stroke-width="3"/>
    <image href="mascot-yunzhou-avatar-v4.png" x="851" y="564" width="178" height="178" preserveAspectRatio="xMidYMid slice" clip-path="url(#mascotBubble)"/>
  </g>
  <rect width="1080" height="760" fill="url(#paper)" pointer-events="none"/>
</svg>
`;
}

function renderDiagram02(locale, data) {
  const font = FONTS[locale];
  const d = data.diagram02;
  const isLatin = locale === "en" || locale === "es";

  const renderPoints = (points, startX, dotColor) => {
    const rowY = [436, 500, 564];
    const pSize = isLatin ? 17 : locale === "ja" || locale === "ko" ? 18 : 19;
    return points
      .map((lines, idx) => {
        const y = rowY[idx];
        const textStartY = lines.length > 1 ? y - 6 : y + 5;
        const linesMarkup = lines
          .map(
            (line, lIdx) =>
              `<text x="${startX + 24}" y="${textStartY + lIdx * 22}" fill="#292A5A" font-size="${pSize}">${esc(line)}</text>`
          )
          .join("\n    ");
        return `
    <circle cx="${startX + 8}" cy="${y}" r="6" fill="${dotColor}"/>
    ${linesMarkup}`;
      })
      .join("");
  };

  const flowLeftX = [140, 286, 432];
  const flowRightX = [648, 794, 940];
  const flowFontSize = isLatin ? 14 : 16;

  const footerY = d.footer.length > 1 ? 746 : 766;
  const footerSize = isLatin ? 22 : locale === "ja" || locale === "ko" ? 22 : 25;
  const footerMarkup = renderLines(d.footer, 64, footerY, 32, `fill="#292A5A" font-size="${footerSize}" font-weight="600"`);

  return `<svg lang="${locale}" data-locale="${locale}" xmlns="http://www.w3.org/2000/svg" width="1080" height="860" viewBox="0 0 1080 860">
  <title>${esc(d.titleMeta)}</title>
  <defs>
    <pattern id="paper" width="28" height="28" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="5" r="1" fill="#FFFFFF" opacity="0.20"/>
      <circle cx="20" cy="18" r="0.8" fill="#29305F" opacity="0.035"/>
    </pattern>
    <clipPath id="mascotBubble"><circle cx="942" cy="760" r="82"/></clipPath>
  </defs>

  <rect width="1080" height="860" fill="#EAF6FF"/>
  <g fill="#FFF8EC">
    <circle cx="906" cy="34" r="66"/><circle cx="972" cy="30" r="94"/><circle cx="1056" cy="66" r="70"/>
    <circle cx="-14" cy="828" r="74"/><circle cx="58" cy="852" r="94"/><circle cx="150" cy="870" r="64"/>
  </g>
  <g fill="#BDE9DC" opacity="0.78">
    <circle cx="958" cy="77" r="36"/><circle cx="1010" cy="80" r="45"/><circle cx="1068" cy="92" r="36"/>
  </g>

  <path d="M64 58 H118" stroke="#F47F70" stroke-width="7" stroke-linecap="round"/>
  <g font-family="${font}" text-rendering="geometricPrecision">
    <text x="64" y="116" fill="#292A5A" font-size="${isLatin ? 36 : 38}" font-weight="700">${esc(d.title)}</text>
    <text x="64" y="156" fill="#4B527C" font-size="${isLatin ? 19 : 20}">${esc(d.subtitle)}</text>

    <!-- Left Panel -->
    <rect x="64" y="196" width="446" height="456" rx="26" fill="#FFFFFF" fill-opacity="0.72" stroke="#F47F70" stroke-width="2.5"/>
    <text x="92" y="242" fill="#292A5A" font-size="${isLatin ? 26 : 29}" font-weight="700">${esc(d.left.heading)}</text>
    <text x="92" y="274" fill="#B84A3E" font-size="${isLatin ? 16 : 18}" font-weight="600">${esc(d.left.sub)}</text>

    <line x1="196" y1="342" x2="230" y2="342" stroke="#E5A299" stroke-width="4" stroke-linecap="round"/>
    <line x1="342" y1="342" x2="376" y2="342" stroke="#E5A299" stroke-width="4" stroke-linecap="round"/>
    <rect x="${flowLeftX[0] - 54}" y="316" width="108" height="52" rx="26" fill="#FFF8EC" stroke="#292A5A" stroke-width="2.5"/>
    <text x="${flowLeftX[0]}" y="348" text-anchor="middle" fill="#292A5A" font-size="${flowFontSize}" font-weight="600">${esc(d.left.flow[0])}</text>
    <rect x="${flowLeftX[1] - 54}" y="316" width="108" height="52" rx="26" fill="#FFDCC2" stroke="#292A5A" stroke-width="2.5"/>
    <text x="${flowLeftX[1]}" y="348" text-anchor="middle" fill="#292A5A" font-size="${flowFontSize}" font-weight="600">${esc(d.left.flow[1])}</text>
    <rect x="${flowLeftX[2] - 54}" y="316" width="108" height="52" rx="26" fill="#F47F70" stroke="#292A5A" stroke-width="2.5"/>
    <text x="${flowLeftX[2]}" y="348" text-anchor="middle" fill="#FFFFFF" font-size="${flowFontSize}" font-weight="700">${esc(d.left.flow[2])}</text>

    ${renderPoints(d.left.points, 92, "#F47F70")}

    <rect x="92" y="592" width="390" height="42" rx="21" fill="#FDE8E4" stroke="#F47F70" stroke-width="2"/>
    <text x="287" y="619" text-anchor="middle" fill="#8C2F24" font-size="${isLatin ? 15 : 17}" font-weight="700">${esc(d.left.pill)}</text>

    <!-- Center Divider -->
    <line x1="540" y1="208" x2="540" y2="642" stroke="#7E8FD5" stroke-width="2.5" stroke-dasharray="6 6" stroke-linecap="round"/>

    <!-- Right Panel -->
    <rect x="570" y="196" width="446" height="456" rx="26" fill="#FFFFFF" fill-opacity="0.88" stroke="#3E97E8" stroke-width="2.5"/>
    <text x="598" y="242" fill="#292A5A" font-size="${isLatin ? 26 : 29}" font-weight="700">${esc(d.right.heading)}</text>
    <text x="598" y="274" fill="#2172BA" font-size="${isLatin ? 16 : 18}" font-weight="600">${esc(d.right.sub)}</text>

    <line x1="704" y1="342" x2="738" y2="342" stroke="#7E8FD5" stroke-width="4" stroke-linecap="round"/>
    <line x1="850" y1="342" x2="884" y2="342" stroke="#7E8FD5" stroke-width="4" stroke-linecap="round"/>
    <rect x="${flowRightX[0] - 54}" y="316" width="108" height="52" rx="26" fill="#EAF6FF" stroke="#292A5A" stroke-width="2.5"/>
    <text x="${flowRightX[0]}" y="348" text-anchor="middle" fill="#292A5A" font-size="${flowFontSize}" font-weight="600">${esc(d.right.flow[0])}</text>
    <rect x="${flowRightX[1] - 54}" y="316" width="108" height="52" rx="26" fill="#BDE9DC" stroke="#292A5A" stroke-width="2.5"/>
    <text x="${flowRightX[1]}" y="348" text-anchor="middle" fill="#292A5A" font-size="${flowFontSize}" font-weight="600">${esc(d.right.flow[1])}</text>
    <rect x="${flowRightX[2] - 54}" y="316" width="108" height="52" rx="26" fill="#929FE5" stroke="#292A5A" stroke-width="2.5"/>
    <text x="${flowRightX[2]}" y="348" text-anchor="middle" fill="#FFFFFF" font-size="${flowFontSize}" font-weight="700">${esc(d.right.flow[2])}</text>

    ${renderPoints(d.right.points, 598, "#3E97E8")}

    <rect x="598" y="592" width="390" height="42" rx="21" fill="#E1F4EC" stroke="#3E97E8" stroke-width="2"/>
    <text x="793" y="619" text-anchor="middle" fill="#103B70" font-size="${isLatin ? 15 : 17}" font-weight="700">${esc(d.right.pill)}</text>

    <line x1="64" y1="692" x2="836" y2="692" stroke="#7E8FD5" stroke-width="3" stroke-linecap="round"/>
    ${footerMarkup}
  </g>

  <g aria-label="${esc(data.mascotLabel)}">
    <circle cx="942" cy="760" r="85" fill="#FFF8EC" stroke="#292A5A" stroke-width="3"/>
    <image href="mascot-yunzhou-avatar-v4.png" x="860" y="678" width="164" height="164" preserveAspectRatio="xMidYMid slice" clip-path="url(#mascotBubble)"/>
  </g>
  <rect width="1080" height="860" fill="url(#paper)" pointer-events="none"/>
</svg>
`;
}

function renderDiagram03(locale, data) {
  const font = FONTS[locale];
  const d = data.diagram03;
  const isLatin = locale === "en" || locale === "es";

  const cardY = [196, 352, 508];
  const badgeFills = ["#929FE5", "#BDE9DC", "#3E97E8"];
  const badgeTextFills = ["#FFFFFF", "#292A5A", "#FFFFFF"];
  const chipFills = ["#ECEFFF", "#E3F6EF", "#E1F1FD"];

  const layerMarkup = d.layers
    .map((layer, idx) => {
      const y = cardY[idx];
      const headlineSize = isLatin ? 20.5 : locale === "ko" ? 21 : 23;
      const descSize = isLatin ? 15.5 : 18;
      const descStartY = layer.desc.length > 1 ? y + 83 : y + 95;
      const descLines = layer.desc
        .map(
          (line, lIdx) =>
            `<text x="292" y="${descStartY + lIdx * 23}" fill="#4B527C" font-size="${descSize}">${esc(line)}</text>`
        )
        .join("\n    ");
      return `
    <rect x="64" y="${y}" width="952" height="134" rx="26" fill="#FFFFFF" fill-opacity="0.88" stroke="#C5D8F2" stroke-width="2.5"/>
    <rect x="82" y="${y + 17}" width="184" height="100" rx="20" fill="${badgeFills[idx]}" stroke="#292A5A" stroke-width="2.5"/>
    <text x="174" y="${y + 55}" text-anchor="middle" fill="${badgeTextFills[idx]}" font-size="${isLatin ? 15.5 : 17}" font-weight="600" opacity="0.92">${esc(layer.level)}</text>
    <text x="174" y="${y + 90}" text-anchor="middle" fill="${badgeTextFills[idx]}" font-size="${isLatin ? 18.5 : 23}" font-weight="700">${esc(layer.tag)}</text>
    <text x="292" y="${y + 53}" fill="#292A5A" font-size="${headlineSize}" font-weight="700">${esc(layer.headline)}</text>
    ${descLines}
    <rect x="854" y="${y + 21}" width="140" height="34" rx="17" fill="${chipFills[idx]}" stroke="#929FE5" stroke-width="1.5"/>
    <text x="924" y="${y + 44}" text-anchor="middle" fill="#292A5A" font-size="${isLatin ? 14 : 15}" font-weight="600">${esc(layer.chip)}</text>`;
    })
    .join("");

  const footerY = d.footer.length > 1 ? 764 : 784;
  const footerSize = isLatin ? 22 : locale === "ja" || locale === "ko" ? 22 : 25;
  const footerMarkup = renderLines(d.footer, 64, footerY, 32, `fill="#292A5A" font-size="${footerSize}" font-weight="600"`);

  return `<svg lang="${locale}" data-locale="${locale}" xmlns="http://www.w3.org/2000/svg" width="1080" height="880" viewBox="0 0 1080 880">
  <title>${esc(d.titleMeta)}</title>
  <defs>
    <pattern id="paper" width="28" height="28" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="5" r="1" fill="#FFFFFF" opacity="0.20"/>
      <circle cx="20" cy="18" r="0.8" fill="#29305F" opacity="0.035"/>
    </pattern>
    <clipPath id="mascotBubble"><circle cx="942" cy="778" r="82"/></clipPath>
  </defs>

  <rect width="1080" height="880" fill="#EAF6FF"/>
  <g fill="#FFF8EC">
    <circle cx="905" cy="34" r="66"/><circle cx="970" cy="32" r="92"/><circle cx="1054" cy="61" r="70"/>
    <circle cx="-14" cy="846" r="74"/><circle cx="58" cy="870" r="94"/><circle cx="150" cy="888" r="64"/>
  </g>
  <g fill="#BDE9DC" opacity="0.78">
    <circle cx="950" cy="76" r="35"/><circle cx="1002" cy="80" r="45"/><circle cx="1064" cy="94" r="38"/>
  </g>

  <path d="M64 58 H118" stroke="#F47F70" stroke-width="7" stroke-linecap="round"/>
  <g font-family="${font}" text-rendering="geometricPrecision">
    <text x="64" y="116" fill="#292A5A" font-size="${isLatin ? 36 : 38}" font-weight="700">${esc(d.title)}</text>
    <text x="64" y="156" fill="#4B527C" font-size="${isLatin ? 18 : 20}">${esc(d.subtitle)}</text>

    ${layerMarkup}

    <!-- Subtle upward progression ticks on left edge -->
    <path d="M40 580 V260" stroke="#7E8FD5" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M32 272 L40 258 L48 272" fill="none" stroke="#7E8FD5" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>

    <line x1="64" y1="704" x2="836" y2="704" stroke="#7E8FD5" stroke-width="3" stroke-linecap="round"/>
    ${footerMarkup}
  </g>

  <g aria-label="${esc(data.mascotLabel)}">
    <circle cx="942" cy="778" r="85" fill="#FFF8EC" stroke="#292A5A" stroke-width="3"/>
    <image href="mascot-yunzhou-avatar-v4.png" x="860" y="696" width="164" height="164" preserveAspectRatio="xMidYMid slice" clip-path="url(#mascotBubble)"/>
  </g>
  <rect width="1080" height="880" fill="url(#paper)" pointer-events="none"/>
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
