import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ASSET_ROOT = path.join(
  REPO_ROOT,
  "content/blog/2026/02/escaping-ai-anxiety/assets"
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
  cover: { output: "cover-escaping-ai-anxiety", version: "v1", width: 1410, height: 600 },
  diagram01: { output: "diagram-01-work-transformation", version: "v1", width: 1080, height: 780 },
  diagram02: { output: "diagram-02-human-spark", version: "v1", width: 1080, height: 720 },
  diagram03: { output: "diagram-03-three-human-powers", version: "v1", width: 1080, height: 820 }
};

export const localeData = {
  "zh-CN": {
    fileLocale: "zh-cn",
    cover: {
      brand: "刘路飞 · ESSAY",
      title: "走出AI焦虑：去发现，去思考，去创造",
      description: "现代编辑风几何封面：左侧为文章标题，右侧以规整机械网格跃迁至三重灵感星轨几何徽章，象征从焦虑走向发现、思考与创造。",
      lines: ["走出AI焦虑：", "去发现，去思考，", "去创造"],
      subtitle: "放下对比机器的焦虑 · 放大人的创造力、想象力与表达力",
      meta: "2026.10 · CREATIVITY & AI",
      titleSize: 54,
      titleY: 204,
      lineHeight: 72,
      subY: 422,
      subSize: 20.5
    },
    diagram01: {
      indexTag: "01 / SHIFT",
      titleMeta: "和机器比拼体力脑力与驾驭 AI 工具的范式对比",
      title: "别和机器比臂力，学会驾驭新工具",
      subtitle: "就像出租车替代黄包车、盾构机替代徒手挖隧道，工作模式在升级",
      left: {
        heading: "陷入替代焦虑",
        badge: "和机器硬拼",
        flow: ["担忧替代", "拼重复力", "陷入内耗"],
        points: [
          ["把过去做“好机器”的经验当唯一护城河"],
          ["拿有限体力与精力去跟永不疲倦的算力对抗"],
          ["越害怕失去旧套路，越不敢动手接触新工具"]
        ],
        pill: "像和挖掘机比拼臂力，越努力越焦虑"
      },
      right: {
        heading: "驾驭 AI 提效",
        badge: "升级生产力",
        flow: ["摸清边界", "交出重复", "放大创造"],
        points: [
          ["把重复、机械、检索类任务放心交给机器"],
          ["像车夫学开汽车一样，摸清 AI 的擅长与边界"],
          ["腾出精力去寻找真正属于人的不可替代性"]
        ],
        pill: "学会开汽车，才能走到过去到不了的远方"
      },
      footer: "不要一直想着 AI 会如何取代我，而是思考我如何驾驭 AI 提升生产力"
    },
    diagram02: {
      indexTag: "02 / HUMAN SPARK",
      titleMeta: "从牛顿看见苹果落地到发现万有引力的二十一年跨越",
      title: "从一次灵光乍现，到改写规律",
      subtitle: "AI 擅长在既有知识内高效运算，而人类能跳出常识提出第一性追问",
      nodes: [
        { badge: "01", title: "打破习以为常", sub: ["苹果为何落地，", "而非飞向天空？"], tag: "人的好奇心" },
        { badge: "02", title: "第一性猜想", sub: ["提出地球引力与", "平方反比假说"], tag: "灵光乍现" },
        { badge: "03", title: "跨越时间验证", sub: ["历时21年借新数据", "修正当年偏差"], tag: "长期求索" },
        { badge: "04", title: "建立新坐标系", sub: ["《原理》奠定", "经典物理学根基"], tag: "真正创造" }
      ],
      loopPill: "AI 只能基于人类已有认知加工运算 · 跨越常识的提问源于人",
      footer: "可以被替代的是做「机器」工作的人，而不可替代的是人本身"
    },
    diagram03: {
      indexTag: "03 / CORE POWERS",
      titleMeta: "AI 时代人的三大核心护城河：创造力、想象力与表达力",
      title: "刻在基因里的三种核心竞争力",
      subtitle: "AI 的能力对所有人都是固定的，真正拉开差距的是驱动它的人",
      layers: [
        {
          level: "能力 03",
          tag: "表达力",
          headline: "把脑海里的好想法，准确描述并驱动 AI 实现",
          desc: ["好设计师描述清楚画面、好程序员定好架构规范，AI 才能成为杠杆"],
          chip: "精准驱动"
        },
        {
          level: "能力 02",
          tag: "想象力",
          headline: "在空白纸上先看见未曾存在过的画面与结构",
          desc: ["一万个人画外星人各具锋芒，而盲目丢给 AI 只会得到趋同平均解"],
          chip: "先于生成"
        },
        {
          level: "能力 01",
          tag: "创造力",
          headline: "保护并放大那一次灵光乍现的独特改动与发现",
          desc: ["思考本质 → 告诉 AI → 基于结论再思考，在反复对话中打磨突破"],
          chip: "打破平均"
        }
      ],
      footer: "去发现，去思考，去创造——用耐心和独特视角驾驭 AI"
    }
  },
  "zh-TW": {
    fileLocale: "zh-tw",
    cover: {
      brand: "劉路飛 · ESSAY",
      title: "走出AI焦慮：去發現，去思考，去創造",
      description: "現代編輯風幾何封面：左側為文章標題，右側以規整機械網格躍遷至三重靈感星軌幾何徽章，象徵從焦慮走向發現、思考與創造。",
      lines: ["走出AI焦慮：", "去發現，去思考，", "去創造"],
      subtitle: "放下對比機器的焦慮 · 放大人的創造力、想像力與表達力",
      meta: "2026.10 · CREATIVITY & AI",
      titleSize: 54,
      titleY: 204,
      lineHeight: 72,
      subY: 422,
      subSize: 20.5
    },
    diagram01: {
      indexTag: "01 / SHIFT",
      titleMeta: "和機器比拼體力腦力與駕馭 AI 工具的範式對比",
      title: "別和機器比臂力，學會駕馭新工具",
      subtitle: "就像計程車替代黃包車、潛盾機替代徒手挖隧道，工作模式在升級",
      left: {
        heading: "陷入替代焦慮",
        badge: "和機器硬拼",
        flow: ["擔憂替代", "拼重複力", "陷入內耗"],
        points: [
          ["把過去做「好機器」的經驗當唯一護城河"],
          ["拿有限體力與精力去跟永不疲倦的算力對抗"],
          ["愈害怕失去舊套路，愈不敢動手接觸新工具"]
        ],
        pill: "像和挖掘機比拼臂力，愈努力愈焦慮"
      },
      right: {
        heading: "駕馭 AI 提效",
        badge: "升級生產力",
        flow: ["摸清邊界", "交出重複", "放大創造"],
        points: [
          ["把重複、機械、檢索類任務放心交給機器"],
          ["像車夫學開汽車一樣，摸清 AI 的擅長與邊界"],
          ["騰出精力去尋找真正屬於人的不可替代性"]
        ],
        pill: "學會開汽車，才能走到過去到不了的遠方"
      },
      footer: "不要一直想著 AI 會如何取代我，而是思考我如何駕馭 AI 提升生產力"
    },
    diagram02: {
      indexTag: "02 / HUMAN SPARK",
      titleMeta: "從牛頓看見蘋果落地到發現萬有引力的二十一年跨越",
      title: "從一次靈光乍現，到改寫規律",
      subtitle: "AI 擅長在既有知識內高效運算，而人類能跳出常識提出第一性追問",
      nodes: [
        { badge: "01", title: "打破習以為常", sub: ["蘋果為何落地，", "而非飛向天空？"], tag: "人的好奇心" },
        { badge: "02", title: "第一性猜想", sub: ["提出地球引力與", "平方反比假說"], tag: "靈光乍現" },
        { badge: "03", title: "跨越時間驗證", sub: ["歷時21年借新數據", "修正當年偏差"], tag: "長期求索" },
        { badge: "04", title: "建立新座標系", sub: ["《原理》奠定", "經典物理學根基"], tag: "真正創造" }
      ],
      loopPill: "AI 只能基於人類已有認知加工運算 · 跨越常識的提問源於人",
      footer: "可以被替代的是做「機器」工作的人，而不可替代的是人本身"
    },
    diagram03: {
      indexTag: "03 / CORE POWERS",
      titleMeta: "AI 時代人的三大核心護城河：創造力、想像力與表達力",
      title: "刻在基因裡的三種核心競爭力",
      subtitle: "AI 的能力對所有人都是固定的，真正拉開差距的是驅動它的人",
      layers: [
        {
          level: "能力 03",
          tag: "表達力",
          headline: "把腦海裡的好想法，準確描述並驅動 AI 實現",
          desc: ["好設計師描述清楚畫面、好工程師定好架構規範，AI 才能成為槓桿"],
          chip: "精準驅動"
        },
        {
          level: "能力 02",
          tag: "想像力",
          headline: "在空白紙上先看見未曾存在過的畫面與結構",
          desc: ["一萬個人畫外星人各具鋒芒，而盲目丟給 AI 只會得到趨同平均解"],
          chip: "先於生成"
        },
        {
          level: "能力 01",
          tag: "創造力",
          headline: "保護並放大那一次靈光乍現的獨特改動與發現",
          desc: ["思考本質 → 告訴 AI → 基於結論再思考，在反覆對話中打磨突破"],
          chip: "打破平均"
        }
      ],
      footer: "去發現，去思考，去創造——用耐心和獨特視角駕馭 AI"
    }
  },
  en: {
    fileLocale: "en",
    cover: {
      brand: "LUFFY LIU · ESSAY",
      title: "Moving Beyond AI Anxiety: Discover, Think, Create",
      description: "Modern editorial geometric cover with the title on the left and a geometric transition from rigid mechanical grid to a radiant three-orbit human spark emblem on the right.",
      lines: ["Moving Beyond", "AI Anxiety:", "Discover, Think, Create"],
      subtitle: "Creativity · Imagination · Expression in the Age of AI",
      meta: "2026.10 · CREATIVITY & AI",
      titleSize: 48,
      titleY: 204,
      lineHeight: 66,
      subY: 410,
      subSize: 20.5
    },
    diagram01: {
      indexTag: "01 / SHIFT",
      titleMeta: "Competing with machines versus driving AI tools for leverage",
      title: "Stop Competing with Machines—Drive Them",
      subtitle: "Just as taxis replaced rickshaws and boring machines replaced shovels, work evolves",
      left: {
        heading: "Stuck in Anxiety",
        badge: "Fighting Machines",
        flow: ["Fear Loss", "Repeat Work", "Burnout"],
        points: [
          ["Treating old “human-machine” habits", "as your only moat"],
          ["Competing on memory and stamina", "against tireless compute"],
          ["Clinging to familiar routines instead", "of testing new tools"]
        ],
        pill: "Like arm-wrestling an excavator—harder effort, more fear"
      },
      right: {
        heading: "Driving AI",
        badge: "New Leverage",
        flow: ["Map Limits", "Hand Off", "Create"],
        points: [
          ["Delegate repetitive, mechanical tasks", "to machines cleanly"],
          ["Learn what AI excels at and where", "its limits begin"],
          ["Invest your energy into what stays", "uniquely human"]
        ],
        pill: "Learn to drive the car—and reach places unreachable on foot"
      },
      footer: "Ask less how AI might replace you—ask how you can drive AI to multiply your work"
    },
    diagram02: {
      indexTag: "02 / HUMAN SPARK",
      titleMeta: "From Newton noticing a falling apple to proving universal gravitation 21 years later",
      title: "From One Spark to Rewriting the Rules",
      subtitle: "AI computes swiftly inside known knowledge; humans question what everyone takes for granted",
      nodes: [
        { badge: "01", title: "Question Habit", sub: ["Why fall down", "instead of up?"], tag: "Curiosity" },
        { badge: "02", title: "First-Principle", sub: ["Hypothesize gravity", "and inverse-square"], tag: "Human Spark" },
        { badge: "03", title: "Verify Over Time", sub: ["21 years later,", "fix faulty radius"], tag: "Persistence" },
        { badge: "04", title: "New Foundation", sub: ["Principia reshaped", "modern physics"], tag: "True Creation" }
      ],
      loopPill: "AI recombines existing knowledge · Questioning the obvious belongs to humans",
      footer: "What gets replaced is doing machine work—not being a thinking, curious human"
    },
    diagram03: {
      indexTag: "03 / CORE POWERS",
      titleMeta: "Three enduring human advantages: creativity, imagination, and expression",
      title: "Three Human Capabilities AI Cannot Copy",
      subtitle: "AI gives everyone the same baseline—the gap comes from the person directing it",
      layers: [
        {
          level: "Power 03",
          tag: "Expression",
          headline: "Describe the vision clearly so AI executes your intent",
          desc: ["Designers articulate aesthetics; engineers define architecture before", "asking AI to build step by step"],
          chip: "Direct AI"
        },
        {
          level: "Power 02",
          tag: "Imagination",
          headline: "Picture what does not exist yet before touching the prompt",
          desc: ["10,000 prompts for an alien converge on averages; 10,000 human", "minds produce genuine surprises"],
          chip: "Envision First"
        },
        {
          level: "Power 01",
          tag: "Creativity",
          headline: "Protect the sudden spark that breaks past generic output",
          desc: ["Think to the essence → tell AI → examine its output → refine again", "through patient iteration"],
          chip: "Beat Average"
        }
      ],
      footer: "Discover, think, and create—use patience and a clear eye to turn AI into your lever"
    }
  },
  ja: {
    fileLocale: "ja",
    cover: {
      brand: "LUFFY LIU · ESSAY",
      title: "AIへの不安から抜け出す：発見し、考え、創造しよう",
      description: "モダンな幾何学エディトリアルカバー。左側にタイトル、右側に機械グリッドから三つの軌道と創造の閃きへ移行する幾何学図形を配置。",
      lines: ["AIへの不安から抜け出す：", "発見し、考え、", "創造しよう"],
      subtitle: "機械と競う不安を手放し、創造力・想像力・表現力を磨く",
      meta: "2026.10 · CREATIVITY & AI",
      titleSize: 46,
      titleY: 206,
      lineHeight: 68,
      subY: 422,
      subSize: 19.5
    },
    diagram01: {
      indexTag: "01 / SHIFT",
      titleMeta: "機械と力比べをする不安とAIを乗りこなす働き方の比較",
      title: "機械と力比べせず、新しい道具を操る",
      subtitle: "人力車からタクシーへ、手掘りからシールドマシンへ——働き方が変わる",
      left: {
        heading: "代替への不安",
        badge: "機械と正面衝突",
        flow: ["代替を恐れる", "反復で競う", "消耗する"],
        points: [
          ["「良い機械」として磨いた技能だけに頼り続ける"],
          ["疲れない計算力と限られた体力・記憶力で争う"],
          ["古い手順を失う怖さから、新ツールに触れられない"]
        ],
        pill: "ショベルカーと腕力を競うほど、不安は膨らむ"
      },
      right: {
        heading: "AI を乗りこなす",
        badge: "生産性を拡張",
        flow: ["境界を知る", "反復を任せる", "創造に集中"],
        points: [
          ["反復・機械的処理・検索は迷わず機械へ委ねる"],
          ["車の運転を学ぶように、AI の得意と不得意を知る"],
          ["人間にしかできない価値と創造に時間を使う"]
        ],
        pill: "運転を覚えれば、これまで届かなかった場所へ行ける"
      },
      footer: "AI に奪われることではなく、AI をどう操って生産性を高めるかを考える"
    },
    diagram02: {
      indexTag: "02 / HUMAN SPARK",
      titleMeta: "ニュートンの林檎の閃きから万有引力証明までの21年",
      title: "一瞬の閃きから、法則を書き換えるまで",
      subtitle: "AI は既存知識の演算に強く、人間は当たり前を疑う問いから始める",
      nodes: [
        { badge: "01", title: "常識を疑う", sub: ["なぜ林檎は空へ", "飛ばず落ちる？"], tag: "人の好奇心" },
        { badge: "02", title: "第一原理の仮説", sub: ["地球の引力と", "逆二乗則を着想"], tag: "閃きの瞬間" },
        { badge: "03", title: "時を超えた検証", sub: ["21年後に新測地で", "過去の誤りを修正"], tag: "粘り強い探求" },
        { badge: "04", title: "新しい土台", sub: ["『プリンキピア』が", "物理学の基礎に"], tag: "真の創造" }
      ],
      loopPill: "AI は既存の知を再構成する · 常識の外から問う力は人間に宿る",
      footer: "代替されるのは「機械の仕事」をする人であり、人間そのものではない"
    },
    diagram03: {
      indexTag: "03 / CORE POWERS",
      titleMeta: "AI時代における人間の三つの核：創造力・想像力・表現力",
      title: "AI には模倣できない三つの人間力",
      subtitle: "AI の性能は誰にとっても同じ。差を生むのは画面の前にいる人だ",
      layers: [
        {
          level: "力 03",
          tag: "表現力",
          headline: "頭の中の構想を正確に言語化し、AI を動かす",
          desc: ["美しい構図を描くデザイナー、設計を先に組む開発者ほど AI を活かせる"],
          chip: "的確に伝える"
        },
        {
          level: "力 02",
          tag: "想像力",
          headline: "まだ世にない姿や構造を、まず自分の頭で描く",
          desc: ["1万人が AI に丸投げすれば似た結果になるが、人の想像力は唯一無二"],
          chip: "生成の前に描く"
        },
        {
          level: "力 01",
          tag: "創造力",
          headline: "平均解を突き抜ける一瞬の閃きと気づきを育てる",
          desc: ["本質を考える → AI に伝える → 結果を見てまた考える、その往復が鍵"],
          chip: "平均を超える"
        }
      ],
      footer: "発見し、考え、創造しよう——忍耐と独自の視点で AI を味方にする"
    }
  },
  ko: {
    fileLocale: "ko",
    cover: {
      brand: "LUFFY LIU · ESSAY",
      title: "AI 불안에서 벗어나기: 발견하고, 생각하고, 창조하자",
      description: "모던 에디토리얼 기하학 커버. 왼쪽에 제목, 오른쪽에 기계 그리드에서 세 궤도와 인간의 영감 스파크로 전환되는 기하학 구성을 배치했습니다.",
      lines: ["AI 불안에서 벗어나기:", "발견하고, 생각하고,", "창조하자"],
      subtitle: "기계와의 경쟁을 내려놓고 창조력 · 상상력 · 표현력을 키우기",
      meta: "2026.10 · CREATIVITY & AI",
      titleSize: 48,
      titleY: 204,
      lineHeight: 68,
      subY: 422,
      subSize: 19.5
    },
    diagram01: {
      indexTag: "01 / SHIFT",
      titleMeta: "기계와 힘겨루기하는 불안과 AI 도구를 다루는 전환 비교",
      title: "기계와 힘겨루지 말고, 새 도구를 다루자",
      subtitle: "인력거가 택시로, 수작업이 굴착기로 바뀌듯 일의 방식이 진화한다",
      left: {
        heading: "대체 불안에 갇힘",
        badge: "기계와 정면승부",
        flow: ["대체 걱정", "반복 경쟁", "소진"],
        points: [
          ["과거 '좋은 기계'로 익힌 기술만 유일한 무기로 여김"],
          ["지치지 않는 연산력과 제한된 체력·기억력으로 대결"],
          ["익숙한 방식을 잃을까 두려워 새 도구에 손대지 못함"]
        ],
        pill: "굴착기와 팔씨름할수록 불안과 피로만 커진다"
      },
      right: {
        heading: "AI를 주도해 활용",
        badge: "생산성 도약",
        flow: ["한계 파악", "반복 위임", "창조 집중"],
        points: [
          ["반복적이고 기계적인 일은 과감히 기계에 맡김"],
          ["운전을 배우듯 AI가 잘하는 일과 한계를 정확히 파악"],
          ["오직 사람만이 할 수 있는 대체 불가한 영역에 집중"]
        ],
        pill: "운전을 배우면 예전엔 못 가던 곳까지 나아간다"
      },
      footer: "AI가 나를 어떻게 대체할지가 아니라, 내가 AI를 어떻게 다룰지 고민하자"
    },
    diagram02: {
      indexTag: "02 / HUMAN SPARK",
      titleMeta: "뉴턴의 사과 영감에서 만유인력 증명까지 21년의 여정",
      title: "한 번의 번뜩임이 법칙을 바꾸기까지",
      subtitle: "AI는 기존 지식 안의 연산에 강하지만, 사람은 당연함에 질문을 던진다",
      nodes: [
        { badge: "01", title: "당연함에 질문", sub: ["사과는 왜 하늘이", "아닌 땅으로?"], tag: "인간의 호기심" },
        { badge: "02", title: "제1원리 가설", sub: ["지구 인력과 거리", "제곱 반비례 착상"], tag: "번뜩이는 영감" },
        { badge: "03", title: "시간을 넘은 검증", sub: ["21년 뒤 정밀 측정", "데이터로 오차 수정"], tag: "끈기 있는 탐구" },
        { badge: "04", title: "새 좌표계 구축", sub: ["《프린키피아》로", "물리학 토대 확립"], tag: "진짜 창조" }
      ],
      loopPill: "AI는 기존 인류 지식을 재조합할 뿐 · 상식 밖 질문은 사람에서 시작된다",
      footer: "대체되는 것은 '기계 일'을 하는 사람이지, 생각하고 창조하는 사람이 아니다"
    },
    diagram03: {
      indexTag: "03 / CORE POWERS",
      titleMeta: "AI 시대 사람의 세 가지 핵심 경쟁력: 창조력, 상상력, 표현력",
      title: "인간 유전자에 새겨진 세 가지 핵심 역량",
      subtitle: "AI의 능력은 모두에게 같다. 격차를 만드는 건 화면 앞의 사람이다",
      layers: [
        {
          level: "역량 03",
          tag: "표현력",
          headline: "머릿속 구상을 정확히 언어화해 AI를 이끈다",
          desc: ["그림을 명확히 설명하는 디자이너, 구조를 먼저 잡는 개발자가 결과를 바꾼다"],
          chip: "정확한 지시"
        },
        {
          level: "역량 02",
          tag: "상상력",
          headline: "아직 존재하지 않는 장면과 구조를 먼저 그려낸다",
          desc: ["만 명이 AI에 그대로 맡기면 비슷한 답이 나오지만, 사람의 상상은 다르다"],
          chip: "생성 전 구상"
        },
        {
          level: "역량 01",
          tag: "창조력",
          headline: "평균을 뛰어넘는 단 한 번의 번뜩임과 발견을 키운다",
          desc: ["본질을 생각 → AI에 전달 → 결과를 보고 다시 생각하며 반복해 다듬는다"],
          chip: "평균 돌파"
        }
      ],
      footer: "발견하고, 생각하고, 창조하자 — 인내와 고유한 시선으로 AI를 지렛대로"
    }
  },
  es: {
    fileLocale: "es",
    cover: {
      brand: "LUFFY LIU · ESSAY",
      title: "Salir de la ansiedad por la IA: descubrir, pensar, crear",
      description: "Portada editorial geométrica con el título a la izquierda y una transición geométrica de cuadrícula mecánica a una chispa orbital de creatividad a la derecha.",
      lines: ["Salir de la ansiedad", "por la IA:", "descubrir, pensar, crear"],
      subtitle: "Creatividad · Imaginación · Expresión en la era de la IA",
      meta: "2026.10 · CREATIVITY & AI",
      titleSize: 44,
      titleY: 206,
      lineHeight: 64,
      subY: 412,
      subSize: 20
    },
    diagram01: {
      indexTag: "01 / SHIFT",
      titleMeta: "Competir contra máquinas frente a dirigir la IA para multiplicar el trabajo",
      title: "No Compitas con Máquinas: Aprende a Dirigirlas",
      subtitle: "Igual que el taxi sustituyó al carro y la tuneladora a la pala, el trabajo evoluciona",
      left: {
        heading: "Atrapado en Ansiedad",
        badge: "Competir con IA",
        flow: ["Miedo", "Repetir", "Desgaste"],
        points: [
          ["Defender rutinas de «buena máquina»", "como único valor propio"],
          ["Medir fuerza mental contra un cómputo", "que nunca se cansa"],
          ["Temer perder lo conocido e impedirte", "aprender herramientas nuevas"]
        ],
        pill: "Como echar un pulso a una excavadora: más esfuerzo, más miedo"
      },
      right: {
        heading: "Dirigir la IA",
        badge: "Nueva Palanca",
        flow: ["Ver Límites", "Delegar", "Crear"],
        points: [
          ["Entregar a la máquina el trabajo", "repetitivo y mecánico"],
          ["Aprender qué domina la IA y dónde", "están sus límites reales"],
          ["Dedicar tu energía a lo que sigue", "siendo irreemplazable"]
        ],
        pill: "Aprender a conducir te lleva a destinos antes imposibles"
      },
      footer: "Deja de preguntarte cómo te reemplazará la IA: pregúntate cómo dirigirla mejor"
    },
    diagram02: {
      indexTag: "02 / HUMAN SPARK",
      titleMeta: "De la chispa de Newton con la manzana a demostrar la gravitación 21 años después",
      title: "De una Chispa a Reescribir las Leyes",
      subtitle: "La IA calcula rápido sobre lo conocido; las personas cuestionan lo que parece obvio",
      nodes: [
        { badge: "01", title: "Cuestionar", sub: ["¿Por qué cae y", "no vuela?"], tag: "Curiosidad" },
        { badge: "02", title: "Hipótesis", sub: ["Imaginar gravedad", "e inverso cuadrado"], tag: "Chispa" },
        { badge: "03", title: "Verificar", sub: ["21 años después,", "corregir el dato"], tag: "Persistencia" },
        { badge: "04", title: "Nueva Base", sub: ["Los Principia", "fundan la física"], tag: "Creación" }
      ],
      loopPill: "La IA recombina conocimiento previo · Preguntar fuera de lo obvio nace en las personas",
      footer: "Se reemplaza el trabajo de máquina, no a la persona que piensa y crea"
    },
    diagram03: {
      indexTag: "03 / CORE POWERS",
      titleMeta: "Tres fortalezas humanas en la era de la IA: creatividad, imaginación y expresión",
      title: "Tres Capacidades Humanas Insustituibles",
      subtitle: "El potencial de la IA es el mismo para todos; la diferencia la marca quien la guía",
      layers: [
        {
          level: "Clave 03",
          tag: "Expresión",
          headline: "Describe tu intención con claridad para que la IA construya",
          desc: ["Diseñadores definen la estética y programadores la arquitectura", "antes de pedir a la IA que genere paso a paso"],
          chip: "Guiar bien"
        },
        {
          level: "Clave 02",
          tag: "Imaginación",
          headline: "Visualiza lo inédito antes de escribir el primer prompt",
          desc: ["Diez mil prompts genéricos convergen en lo mismo; diez mil mentes", "humanas producen hallazgos genuinos"],
          chip: "Ver antes"
        },
        {
          level: "Clave 01",
          tag: "Creatividad",
          headline: "Protege la chispa que supera cualquier respuesta promedio",
          desc: ["Pensar la esencia → explicarlo a la IA → revisar y volver a pensar", "en ciclos pacientes de iteración"],
          chip: "Romper media"
        }
      ],
      footer: "Descubre, piensa y crea: usa paciencia y criterio propio para dirigir la IA"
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
    <radialGradient id="glowTeal" cx="0.78" cy="0.52" r="0.40">
      <stop offset="0" stop-color="#14B8A6" stop-opacity="0.24"/>
      <stop offset="0.55" stop-color="#2563EB" stop-opacity="0.12"/>
      <stop offset="1" stop-color="#0A1529" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowAmber" cx="0.86" cy="0.34" r="0.26">
      <stop offset="0" stop-color="#F97316" stop-opacity="0.24"/>
      <stop offset="1" stop-color="#0A1529" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="sparkFlow" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#60A5FA" stop-opacity="0.35"/>
      <stop offset="0.5" stop-color="#14B8A6" stop-opacity="0.9"/>
      <stop offset="1" stop-color="#F97316" stop-opacity="0.98"/>
    </linearGradient>
    <pattern id="coordGrid" width="36" height="36" patternUnits="userSpaceOnUse">
      <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#93C5FD" stroke-width="0.7" opacity="0.09"/>
    </pattern>
  </defs>

  <rect width="1410" height="600" fill="url(#bgNavy)"/>
  <rect x="690" y="0" width="720" height="600" fill="url(#coordGrid)"/>
  <rect width="1410" height="600" fill="url(#glowTeal)"/>
  <rect width="1410" height="600" fill="url(#glowAmber)"/>

  <!-- Subtle vertical architectural separator -->
  <line x1="742" y1="56" x2="742" y2="544" stroke="#93C5FD" stroke-width="1" opacity="0.16"/>

  <!-- RIGHT SIDE: Mechanical Grid Matrix -> Prism Horizon -> Human Spark Triad -->
  <g>
    <!-- 1. Left-half Structured Mechanical Matrix (Repetitive Computation) -->
    <g transform="translate(792, 186)" opacity="0.9">
      <rect x="0" y="0" width="132" height="228" rx="16" fill="#0F2344" fill-opacity="0.55" stroke="#60A5FA" stroke-opacity="0.32" stroke-width="1.4"/>
      <rect x="20" y="24" width="36" height="36" rx="8" fill="#1E3A8A" fill-opacity="0.55" stroke="#60A5FA" stroke-opacity="0.45"/>
      <rect x="76" y="24" width="36" height="36" rx="8" fill="#1E3A8A" fill-opacity="0.35" stroke="#60A5FA" stroke-opacity="0.32"/>
      <rect x="20" y="78" width="36" height="36" rx="8" fill="#1E3A8A" fill-opacity="0.35" stroke="#60A5FA" stroke-opacity="0.32"/>
      <rect x="76" y="78" width="36" height="36" rx="8" fill="#0284C7" fill-opacity="0.45" stroke="#38BDF8" stroke-opacity="0.65"/>
      <rect x="20" y="132" width="36" height="36" rx="8" fill="#1E3A8A" fill-opacity="0.35" stroke="#60A5FA" stroke-opacity="0.32"/>
      <rect x="76" y="132" width="36" height="36" rx="8" fill="#1E3A8A" fill-opacity="0.55" stroke="#60A5FA" stroke-opacity="0.45"/>
      <line x1="20" y1="196" x2="112" y2="196" stroke="#60A5FA" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="6 5"/>
    </g>

    <!-- 2. Flowing Transition Wave (Handing Off Repetition -> Igniting Creativity) -->
    <g fill="none" stroke-linecap="round">
      <path d="M924 236 C996 236, 1002 276, 1072 288" stroke="#60A5FA" stroke-opacity="0.55" stroke-width="2" stroke-dasharray="6 6"/>
      <path d="M924 300 C992 300, 1010 300, 1068 300" stroke="url(#sparkFlow)" stroke-width="3"/>
      <path d="M924 364 C996 364, 1002 324, 1072 312" stroke="#14B8A6" stroke-opacity="0.65" stroke-width="2"/>
    </g>

    <!-- 3. Focal Radiant Three-Orbit Human Spark Emblem (Discover · Think · Create) -->
    <g transform="translate(1188, 300)">
      <circle cx="0" cy="0" r="144" fill="none" stroke="#93C5FD" stroke-opacity="0.16" stroke-width="1.2"/>
      <line x1="0" y1="-156" x2="0" y2="-136" stroke="#93C5FD" stroke-opacity="0.5" stroke-width="1.5"/>
      <line x1="0" y1="136" x2="0" y2="156" stroke="#93C5FD" stroke-opacity="0.5" stroke-width="1.5"/>
      <line x1="-156" y1="0" x2="-136" y2="0" stroke="#93C5FD" stroke-opacity="0.5" stroke-width="1.5"/>
      <line x1="136" y1="0" x2="156" y2="0" stroke="#93C5FD" stroke-opacity="0.5" stroke-width="1.5"/>

      <!-- Three intersecting orbital ellipses (Creativity / Imagination / Expression) -->
      <ellipse cx="0" cy="0" rx="116" ry="52" fill="none" stroke="#38BDF8" stroke-opacity="0.48" stroke-width="1.8" transform="rotate(-30)"/>
      <ellipse cx="0" cy="0" rx="116" ry="52" fill="none" stroke="#14B8A6" stroke-opacity="0.55" stroke-width="1.8" transform="rotate(30)"/>
      <ellipse cx="0" cy="0" rx="116" ry="52" fill="none" stroke="#F97316" stroke-opacity="0.52" stroke-width="1.8" transform="rotate(90)"/>

      <!-- Illuminated core disc -->
      <circle cx="0" cy="0" r="56" fill="#132B54" stroke="#93C5FD" stroke-opacity="0.55" stroke-width="1.8"/>

      <!-- Precision 4-point Geometric Spark Star -->
      <path d="M0 -42 C6 -12, 12 -6, 42 0 C12 6, 6 12, 0 42 C-6 12, -12 6, -42 0 C-12 -6, -6 -12, 0 -42 Z" fill="#F97316" fill-opacity="0.28" stroke="#FFF7ED" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="0" cy="0" r="7" fill="#F97316" stroke="#FFFFFF" stroke-width="2"/>

      <!-- Three orbiting satellite beacons -->
      <circle cx="0" cy="-116" r="5.5" fill="#F97316" stroke="#FFFFFF" stroke-width="1.6"/>
      <circle cx="100" cy="58" r="5" fill="#14B8A6"/>
      <circle cx="-100" cy="58" r="5" fill="#38BDF8"/>
    </g>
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
  const flowFontSize = isLatin ? 13.5 : 15;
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
    <text x="56" y="106" fill="#0F1E36" font-size="${isLatin ? 33 : 37}" font-weight="800">${esc(d.title)}</text>
    <text x="56" y="144" fill="#475569" font-size="${isLatin ? 17.5 : 19.5}">${esc(d.subtitle)}</text>

    <!-- LEFT PANEL -->
    <rect x="56" y="196" width="466" height="466" rx="24" fill="#0F1E36" fill-opacity="0.045"/>
    <rect x="56" y="190" width="466" height="466" rx="24" fill="#FFFFFF" stroke="#F4C7BF" stroke-width="1.8"/>
    <path d="M57 214 Q57 191 80 191 H498 Q521 191 521 214 V276 H57 Z" fill="#FFF6F4"/>
    <line x1="57" y1="276" x2="521" y2="276" stroke="#F9DBD5" stroke-width="1.2"/>
    <text x="84" y="242" fill="#0F1E36" font-size="${isLatin ? 23 : 26}" font-weight="800">${esc(d.left.heading)}</text>
    <rect x="352" y="216" width="144" height="32" rx="16" fill="#FDE4DF"/>
    <text x="424" y="237" text-anchor="middle" fill="#B43425" font-size="${isLatin ? 13 : 14}" font-weight="700">${esc(d.left.badge)}</text>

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
    <text x="926" y="237" text-anchor="middle" fill="#1D4ED8" font-size="${isLatin ? 13 : 14}" font-weight="700">${esc(d.right.badge)}</text>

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

  const cardX = [56, 304, 552, 800];
  const cardW = 224;
  const cardH = 278;
  const cardY = 196;
  const accents = ["#2563EB", "#F97316", "#0D9488", "#0284C7"];
  const softTints = ["#EFF6FF", "#FFF7ED", "#F0FDFA", "#F0F9FF"];

  const nodeCards = d.nodes
    .map((node, idx) => {
      const x = cardX[idx];
      const cx = x + cardW / 2;
      const titleSize = isLatin ? 20 : locale === "ko" || locale === "ja" ? 20 : 22;
      const subSize = isLatin ? 15.5 : 17.5;
      const tagSize = isLatin ? 14 : 15.5;
      const subMarkup = node.sub
        .map(
          (line, lIdx) =>
            `<text x="${cx}" y="${cardY + 164 + lIdx * 23}" text-anchor="middle" fill="#475569" font-size="${subSize}">${esc(line)}</text>`
        )
        .join("\n    ");
      return `
    <rect x="${x}" y="${cardY + 6}" width="${cardW}" height="${cardH}" rx="22" fill="#0F1E36" fill-opacity="0.045"/>
    <rect x="${x}" y="${cardY}" width="${cardW}" height="${cardH}" rx="22" fill="#FFFFFF" stroke="#DCE6F4" stroke-width="1.8"/>
    <rect x="${x + 24}" y="${cardY + 18}" width="44" height="5" rx="2.5" fill="${accents[idx]}"/>
    <rect x="${cx - 28}" y="${cardY + 38}" width="56" height="56" rx="18" fill="${softTints[idx]}" stroke="${accents[idx]}" stroke-opacity="0.35" stroke-width="1.8"/>
    <text x="${cx}" y="${cardY + 75}" text-anchor="middle" fill="${accents[idx]}" font-family="Inter, Arial, sans-serif" font-size="23" font-weight="800">${esc(node.badge)}</text>
    <text x="${cx}" y="${cardY + 132}" text-anchor="middle" fill="#0F1E36" font-size="${titleSize}" font-weight="700">${esc(node.title)}</text>
    ${subMarkup}
    <rect x="${x + 26}" y="${cardY + 222}" width="${cardW - 52}" height="34" rx="17" fill="${softTints[idx]}"/>
    <text x="${cx}" y="${cardY + 244}" text-anchor="middle" fill="${accents[idx]}" font-size="${tagSize}" font-weight="600">${esc(node.tag)}</text>`;
    })
    .join("");

  const arrowXs = [282, 530, 778];
  const arrowsMarkup = arrowXs
    .map(
      (ax) => `
    <line x1="${ax}" y1="335" x2="${ax + 20}" y2="335" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M${ax + 12} 328 L${ax + 21} 335 L${ax + 12} 342" fill="none" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`
    )
    .join("");

  const footerSize = isLatin ? 18 : locale === "ja" || locale === "ko" ? 19.5 : 21;

  return `<svg lang="${locale}" data-locale="${locale}" xmlns="http://www.w3.org/2000/svg" width="1080" height="720" viewBox="0 0 1080 720">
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

  <rect width="1080" height="720" fill="url(#canvasBg)"/>
  <rect width="1080" height="720" fill="url(#dotMatrix)"/>

  <g font-family="${font}" text-rendering="geometricPrecision">
    <rect x="56" y="48" width="42" height="5" rx="2.5" fill="#2563EB"/>
    <rect x="104" y="48" width="14" height="5" rx="2.5" fill="#F97316"/>
    <text x="1024" y="57" text-anchor="end" fill="#64748B" font-family="Inter, Arial, sans-serif" font-size="13.5" font-weight="700" letter-spacing="1.6">${esc(d.indexTag)}</text>
    <text x="56" y="106" fill="#0F1E36" font-size="${isLatin ? 35 : 37}" font-weight="800">${esc(d.title)}</text>
    <text x="56" y="144" fill="#475569" font-size="${isLatin ? 17.5 : 19.5}">${esc(d.subtitle)}</text>

    ${arrowsMarkup}
    ${nodeCards}

    <!-- Contrast Callout Pill -->
    <rect x="116" y="514" width="848" height="44" rx="22" fill="#FFF7ED" stroke="#FDBA74" stroke-width="1.6"/>
    <text x="540" y="542" text-anchor="middle" fill="#9A3412" font-size="${isLatin ? 15 : 16.5}" font-weight="700">${esc(d.loopPill)}</text>

    <rect x="56" y="602" width="968" height="66" rx="18" fill="#0F1E36"/>
    <rect x="74" y="621" width="5" height="28" rx="2.5" fill="#F97316"/>
    <text x="96" y="642" fill="#FFFFFF" font-size="${footerSize}" font-weight="600">${esc(d.footer)}</text>
  </g>
</svg>
`;
}

function renderDiagram03(locale, data) {
  const font = FONTS[locale];
  const d = data.diagram03;
  const isLatin = locale === "en" || locale === "es";

  const cardY = [194, 356, 518];
  const badgeGradIds = ["tierGrad3", "tierGrad2", "tierGrad1"];
  const accentColors = ["#EA580C", "#0D9488", "#2563EB"];
  const chipBgs = ["#FFF7ED", "#F0FDFA", "#EFF6FF"];
  const chipStrokes = ["#FED7AA", "#99F6E4", "#BFDBFE"];

  const layerMarkup = d.layers
    .map((layer, idx) => {
      const y = cardY[idx];
      const cy = y + 68;
      const headlineSize = isLatin ? 19.5 : locale === "ko" || locale === "ja" ? 20.5 : 22.5;
      const descSize = isLatin ? 15 : 17;
      const descStartY = layer.desc.length > 1 ? y + 83 : y + 95;
      const descLines = layer.desc
        .map(
          (line, lIdx) =>
            `<text x="314" y="${descStartY + lIdx * 23}" fill="#475569" font-size="${descSize}">${esc(line)}</text>`
        )
        .join("\n    ");
      return `
    <circle cx="62" cy="${cy}" r="7.5" fill="#FFFFFF" stroke="${accentColors[idx]}" stroke-width="3.5"/>

    <rect x="92" y="${y + 6}" width="932" height="136" rx="22" fill="#0F1E36" fill-opacity="0.045"/>
    <rect x="92" y="${y}" width="932" height="136" rx="22" fill="#FFFFFF" stroke="#DCE6F4" stroke-width="1.8"/>
    <rect x="108" y="${y + 16}" width="184" height="104" rx="18" fill="url(#${badgeGradIds[idx]})"/>
    <text x="200" y="${y + 54}" text-anchor="middle" fill="#E0F2FE" font-size="${isLatin ? 14 : 15}" font-weight="600" letter-spacing="0.8">${esc(layer.level)}</text>
    <text x="200" y="${y + 90}" text-anchor="middle" fill="#FFFFFF" font-size="${isLatin ? 19 : 22}" font-weight="800">${esc(layer.tag)}</text>
    <text x="314" y="${y + 53}" fill="#0F1E36" font-size="${headlineSize}" font-weight="700">${esc(layer.headline)}</text>
    ${descLines}
    <rect x="862" y="${y + 20}" width="142" height="34" rx="17" fill="${chipBgs[idx]}" stroke="${chipStrokes[idx]}" stroke-width="1.4"/>
    <text x="933" y="${y + 42}" text-anchor="middle" fill="${accentColors[idx]}" font-size="${isLatin ? 13 : 14.5}" font-weight="700">${esc(layer.chip)}</text>`;
    })
    .join("");

  const footerSize = isLatin ? 17.5 : locale === "ja" || locale === "ko" ? 19 : 21;

  return `<svg lang="${locale}" data-locale="${locale}" xmlns="http://www.w3.org/2000/svg" width="1080" height="820" viewBox="0 0 1080 820">
  <title>${esc(d.titleMeta)}</title>
  <defs>
    <linearGradient id="canvasBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F8FBFF"/>
      <stop offset="1" stop-color="#EEF4FC"/>
    </linearGradient>
    <linearGradient id="tierGrad3" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#C2410C"/>
      <stop offset="1" stop-color="#F97316"/>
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
      <stop offset="1" stop-color="#F97316"/>
    </linearGradient>
    <pattern id="dotMatrix" width="28" height="28" patternUnits="userSpaceOnUse">
      <circle cx="4" cy="4" r="1.1" fill="#0F1E36" opacity="0.06"/>
    </pattern>
  </defs>

  <rect width="1080" height="820" fill="url(#canvasBg)"/>
  <rect width="1080" height="820" fill="url(#dotMatrix)"/>

  <g font-family="${font}" text-rendering="geometricPrecision">
    <rect x="56" y="48" width="42" height="5" rx="2.5" fill="#2563EB"/>
    <rect x="104" y="48" width="14" height="5" rx="2.5" fill="#F97316"/>
    <text x="1024" y="57" text-anchor="end" fill="#64748B" font-family="Inter, Arial, sans-serif" font-size="13.5" font-weight="700" letter-spacing="1.6">${esc(d.indexTag)}</text>
    <text x="56" y="106" fill="#0F1E36" font-size="${isLatin ? 35 : 37}" font-weight="800">${esc(d.title)}</text>
    <text x="56" y="144" fill="#475569" font-size="${isLatin ? 18 : 19.5}">${esc(d.subtitle)}</text>

    <line x1="62" y1="600" x2="62" y2="210" stroke="url(#railGrad)" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M53 222 L62 206 L71 222" fill="none" stroke="#EA580C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>

    ${layerMarkup}

    <rect x="56" y="698" width="968" height="66" rx="18" fill="#0F1E36"/>
    <rect x="74" y="717" width="5" height="28" rx="2.5" fill="#38BDF8"/>
    <text x="96" y="738" fill="#FFFFFF" font-size="${footerSize}" font-weight="600">${esc(d.footer)}</text>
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

export function generateEscapingAiAnxietyVisuals({ svgOnly = false } = {}) {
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
    const tempRoot = mkdtempSync(path.join(tmpdir(), "luffy-anxiety-render-"));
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
  const generated = generateEscapingAiAnxietyVisuals({ svgOnly });
  console.log(`Generated ${generated.length} localized SVG${svgOnly ? "" : "/PNG"} pairs for escaping-ai-anxiety.`);
}
