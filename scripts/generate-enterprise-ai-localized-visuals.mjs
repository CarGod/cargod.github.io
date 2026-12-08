import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ASSET_ROOT = path.join(
  REPO_ROOT,
  "content/blog/2026/08/enterprise-ai-four-stages/assets"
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
  cover: { output: "cover-enterprise-ai", version: "v1", width: 1410, height: 600 },
  diagram01: { output: "diagram-01-four-stages", version: "v2", width: 1080, height: 720 },
  diagram02: { output: "diagram-02-intent-tree", version: "v2", width: 1080, height: 780 },
  diagram03: { output: "diagram-03-governance", version: "v2", width: 1080, height: 790 },
  diagram04: { output: "diagram-04-upgrade-checklist", version: "v2", width: 1080, height: 860 }
};

export const localeData = {
  "zh-CN": {
    fileLocale: "zh-cn",
    cover: {
      brand: "刘路飞 · ESSAY",
      title: "如何构建AI型组织？",
      description: "现代编辑风几何封面：左侧为文章标题，右侧以四层递进架构模块与轨道护栏徽章展现 AI 型组织的能力跃迁。",
      lines: ["如何构建", "AI型组织？"],
      subtitle: "数据治理 · 工具边界 · 任务闭环 · 系统监管",
      meta: "2026.08 · AI ORGANIZATION",
      titleSize: 64,
      titleY: 238,
      lineHeight: 88,
      subY: 396,
      subSize: 22
    },
    diagram01: {
      indexTag: "01 / FOUR STAGES",
      titleMeta: "构建 AI 型组织的四个阶段与四层能力",
      title: "四个阶段，四层能力",
      subtitle: "每向前一步，组织和系统都要多回答一个核心问题",
      stages: [
        { badge: "01", name: "Chatbot", question: ["知道多少？"], desc: ["依据有效企业知识", "回答通用问题"], tag: "数据治理" },
        { badge: "02", name: "AI + Tools", question: ["能做多少？"], desc: ["通过清晰接口入口", "操作真实业务"], tag: "工具治理" },
        { badge: "03", name: "Copilot", question: ["能否自己推进？"], desc: ["围绕目标串联步骤", "遇风险交给人"], tag: "意图与状态" },
        { badge: "04", name: "Agent", question: ["谁为结果负责？"], desc: ["在约定运行边界内", "自主执行担责"], tag: "系统化监管" }
      ],
      footer: "可以跳过中间版本上线，不能跳过底层能力建设和验证"
    },
    diagram02: {
      indexTag: "02 / INTENT ROUTING",
      titleMeta: "用户表达逐层收敛为可执行的订单任务",
      title: "从一句话，到可执行任务",
      subtitle: "先定业务域，再拆具体意图，最后按依赖排定执行顺序",
      steps: [
        { num: "01", label: "用户表达", value: ["“快递三天没动了，我要投诉并退款”"], chip: "原始输入" },
        { num: "02", label: "业务域", value: ["订单售后"], chip: "一级路由" },
        { num: "03", label: "具体意图", value: ["物流异常  +  投诉  +  退款申请"], chip: "意图拆解" },
        { num: "04", label: "执行顺序", value: ["先查物流，再判断退款，最后进入投诉流程"], chip: "依赖编排" }
      ],
      footer: "走错工作流，后面执行得再顺也没有意义"
    },
    diagram03: {
      indexTag: "03 / GOVERNANCE",
      titleMeta: "Copilot 的人工确认与 Agent 的系统护栏对比",
      title: "人工检查，变成系统护栏",
      subtitle: "无人值守不等于无人监管，只是把经验变成可执行规则",
      left: {
        heading: "Copilot",
        badge: "人工逐笔把关",
        flow: ["目标", "执行", "人"],
        points: [
          ["关键节点暂停，由业务人员逐笔确认"],
          ["靠员工经验发现异常，随时驳回或接管"],
          ["风险最终仍由审核的人兜底承担"]
        ],
        pill: "AI 负责推进，人坐在旁边踩刹车"
      },
      right: {
        heading: "Agent",
        badge: "系统护栏常驻",
        flow: ["目标", "执行", "结果"],
        points: [
          ["权限 · 预算 · 监控：划定清晰运行范围"],
          ["风控 · 熔断 · 回滚：异常时自动止损恢复"],
          ["审计 · 评测 · 责任主体：边界内结果可追责"]
        ],
        pill: "约定边界内自主完成，超界即拒或转人工"
      },
      footer: "Agent 不是更流行的名字，而是边界内的责任承诺"
    },
    diagram04: {
      indexTag: "04 / DIAGNOSTIC",
      titleMeta: "从知识、工具、工作流与治理四层诊断组织缺口",
      title: "先补自己缺的那一层",
      subtitle: "别急着问“怎样做一个 Agent”，先看组织当前卡在哪里",
      layers: [
        { level: "第 4 层", name: "治理", question: "边界内出了问题，谁响应、谁修复、谁承担结果？", chip: "系统监管" },
        { level: "第 3 层", name: "工作流", question: "任务能否持续推进，被打断或变化后能否接着走？", chip: "意图与状态" },
        { level: "第 2 层", name: "工具", question: "业务入口是否清楚、安全、幂等，并且全程可追踪？", chip: "接口收敛" },
        { level: "第 1 层", name: "知识", question: "回答有没有权威依据？找不到依据时会不会承认不知道？", chip: "数据治理" }
      ],
      footer: "找到当前最薄弱的一层，选一个真实场景把它做实"
    }
  },
  "zh-TW": {
    fileLocale: "zh-tw",
    cover: {
      brand: "劉路飛 · ESSAY",
      title: "如何構建AI型組織？",
      description: "現代編輯風幾何封面：左側為文章標題，右側以四層遞進架構模組與軌道護欄徽章展現 AI 型組織的能力躍遷。",
      lines: ["如何構建", "AI型組織？"],
      subtitle: "資料治理 · 工具邊界 · 任務閉環 · 系統監管",
      meta: "2026.08 · AI ORGANIZATION",
      titleSize: 64,
      titleY: 238,
      lineHeight: 88,
      subY: 396,
      subSize: 22
    },
    diagram01: {
      indexTag: "01 / FOUR STAGES",
      titleMeta: "構建 AI 型組織的四個階段與四層能力",
      title: "四個階段，四層能力",
      subtitle: "每向前一步，組織和系統都要多回答一個核心問題",
      stages: [
        { badge: "01", name: "Chatbot", question: ["知道多少？"], desc: ["依據有效企業知識", "回答通用問題"], tag: "資料治理" },
        { badge: "02", name: "AI + Tools", question: ["能做多少？"], desc: ["透過清楚介面入口", "操作真實業務"], tag: "工具治理" },
        { badge: "03", name: "Copilot", question: ["能否自行推進？"], desc: ["圍繞目標串接步驟", "遇風險交給人"], tag: "意圖與狀態" },
        { badge: "04", name: "Agent", question: ["誰為結果負責？"], desc: ["在約定運行邊界內", "自主執行擔責"], tag: "系統化監管" }
      ],
      footer: "可以跳過中間版本上線，不能跳過底層能力建設與驗證"
    },
    diagram02: {
      indexTag: "02 / INTENT ROUTING",
      titleMeta: "使用者表達逐層收斂為可執行的訂單任務",
      title: "從一句話，到可執行任務",
      subtitle: "先定業務領域，再拆具體意圖，最後依相依關係排定順序",
      steps: [
        { num: "01", label: "使用者表達", value: ["「物流三天沒更新，我要投訴並退款」"], chip: "原始輸入" },
        { num: "02", label: "業務領域", value: ["訂單售後"], chip: "一級路由" },
        { num: "03", label: "具體意圖", value: ["物流異常  +  投訴  +  退款申請"], chip: "意圖拆解" },
        { num: "04", label: "執行順序", value: ["先查物流，再判斷退款，最後進入投訴流程"], chip: "相依編排" }
      ],
      footer: "走錯工作流程，後面執行得再順也沒有意義"
    },
    diagram03: {
      indexTag: "03 / GOVERNANCE",
      titleMeta: "Copilot 的人工確認與 Agent 的系統護欄對比",
      title: "人工檢查，轉為系統護欄",
      subtitle: "無人值守不等於無人監管，而是把經驗寫成可執行規則",
      left: {
        heading: "Copilot",
        badge: "人工逐筆把關",
        flow: ["目標", "執行", "人"],
        points: [
          ["關鍵節點暫停，由業務人員逐筆確認"],
          ["靠員工經驗察覺異常，隨時駁回或接管"],
          ["風險最終仍由審核的人逐筆接住"]
        ],
        pill: "AI 負責推進，人坐在旁邊踩煞車"
      },
      right: {
        heading: "Agent",
        badge: "系統護欄常駐",
        flow: ["目標", "執行", "結果"],
        points: [
          ["權限 · 預算 · 監控：劃定清楚運行範圍"],
          ["風控 · 熔斷 · 回復：異常時自動止損恢復"],
          ["稽核 · 評測 · 責任主體：邊界內結果可追責"]
        ],
        pill: "約定邊界內自主完成，超界即拒或轉人工"
      },
      footer: "Agent 不是更流行的名稱，而是邊界內的責任承諾"
    },
    diagram04: {
      indexTag: "04 / DIAGNOSTIC",
      titleMeta: "從知識、工具、工作流程與治理四層診斷組織缺口",
      title: "先補自己缺的那一層",
      subtitle: "別急著問「如何做一個 Agent」，先看組織目前卡在哪裡",
      layers: [
        { level: "第 4 層", name: "治理", question: "邊界內出了問題，誰回應、誰修復、誰承擔結果？", chip: "系統監管" },
        { level: "第 3 層", name: "工作流程", question: "任務能否持續推進，被打斷或變化後能否接著走？", chip: "意圖與狀態" },
        { level: "第 2 層", name: "工具", question: "業務入口是否清楚、安全、冪等，並且全程可追蹤？", chip: "介面收斂" },
        { level: "第 1 層", name: "知識", question: "回答有沒有權威依據？找不到時會不會承認不知道？", chip: "資料治理" }
      ],
      footer: "找出目前最薄弱的一層，選一個真實情境把它做實"
    }
  },
  en: {
    fileLocale: "en",
    cover: {
      brand: "LUFFY LIU · ESSAY",
      title: "How to Build an AI-Native Organization?",
      description: "Modern editorial geometric cover with the title on the left and four ascending architectural capability tiers and an orbital governance emblem on the right.",
      lines: ["How to Build", "an AI-Native", "Organization?"],
      subtitle: "Data · Tools · Workflows · Systematic Oversight",
      meta: "2026.08 · AI ORGANIZATION",
      titleSize: 54,
      titleY: 204,
      lineHeight: 68,
      subY: 410,
      subSize: 21
    },
    diagram01: {
      indexTag: "01 / FOUR STAGES",
      titleMeta: "Four stages and four capability layers for building an AI-native organization",
      title: "Four Stages, Four Capability Layers",
      subtitle: "Each step forward asks one harder question of the organization and system",
      stages: [
        { badge: "01", name: "Chatbot", question: ["How much", "does it know?"], desc: ["Answers general", "questions from docs"], tag: "Data Governance" },
        { badge: "02", name: "AI + Tools", question: ["How much", "can it do?"], desc: ["Acts on real systems", "via clean APIs"], tag: "Tool Governance" },
        { badge: "03", name: "Copilot", question: ["Can it keep", "moving alone?"], desc: ["Chains steps to a goal;", "escalates uncertainty"], tag: "Intent & State" },
        { badge: "04", name: "Agent", question: ["Who owns", "the outcome?"], desc: ["Runs autonomously", "inside clear bounds"], tag: "Oversight" }
      ],
      footer: "You can skip launching a middle version—never skip building and testing its capability"
    },
    diagram02: {
      indexTag: "02 / INTENT ROUTING",
      titleMeta: "A user request narrows into an executable order task",
      title: "From One Sentence to an Executable Task",
      subtitle: "Route by business domain first, split intents, then order execution by dependency",
      steps: [
        { num: "01", label: "User Request", value: ["“Tracking stalled for 3 days. I want to complain and get a refund.”"], chip: "Raw Input" },
        { num: "02", label: "Domain", value: ["Order After-Sales"], chip: "Top Routing" },
        { num: "03", label: "Intents", value: ["Logistics Exception  +  Complaint  +  Refund Request"], chip: "Decompose" },
        { num: "04", label: "Sequence", value: ["Check logistics first → assess refund → open complaint flow"], chip: "Orchestrate" }
      ],
      footer: "Entering the wrong workflow makes flawless downstream execution meaningless"
    },
    diagram03: {
      indexTag: "03 / GOVERNANCE",
      titleMeta: "Human confirmation for Copilot versus system guardrails for Agent",
      title: "Human Checks Become System Guardrails",
      subtitle: "Unattended operation does not mean ungoverned—human judgment becomes executable rules",
      left: {
        heading: "Copilot",
        badge: "Human Gatekeeper",
        flow: ["Goal", "Execute", "Human"],
        points: [
          ["Pauses at key points for case-by-case", "staff confirmation"],
          ["Relies on human intuition to review,", "reject, or take over"],
          ["Accountability still falls back on the", "person who approved it"]
        ],
        pill: "AI moves the task; humans keep a foot on the brake"
      },
      right: {
        heading: "Agent",
        badge: "Active Guardrails",
        flow: ["Goal", "Execute", "Outcome"],
        points: [
          ["Permissions, budgets, and live monitoring", "define the operating scope"],
          ["Risk rules, circuit breakers, and rollback", "contain failures automatically"],
          ["Audit trails, evaluations, and clear owners", "back outcomes inside bounds"]
        ],
        pill: "Autonomous inside scope; refuses or hands off outside"
      },
      footer: "An Agent is not a trendier label—it is a commitment to own outcomes within boundaries"
    },
    diagram04: {
      indexTag: "04 / DIAGNOSTIC",
      titleMeta: "Diagnosing the missing capability across knowledge, tools, workflows, and governance",
      title: "Build the Layer You Are Missing First",
      subtitle: "Do not start with “How do we build an Agent?”—diagnose where the organization stalls",
      layers: [
        { level: "Layer 4", name: "Governance", question: "When failures occur inside scope, who responds and owns the outcome?", chip: "Oversight" },
        { level: "Layer 3", name: "Workflow", question: "Can tasks keep advancing and resume cleanly after interruptions?", chip: "Intent & State" },
        { level: "Layer 2", name: "Tools", question: "Are entry points clear, safe, idempotent, and fully traceable?", chip: "Clean APIs" },
        { level: "Layer 1", name: "Knowledge", question: "Are answers evidence-based, and does it admit when it does not know?", chip: "Data Quality" }
      ],
      footer: "Find your weakest layer and prove it on one real workflow before scaling"
    }
  },
  ja: {
    fileLocale: "ja",
    cover: {
      brand: "LUFFY LIU · ESSAY",
      title: "AI型組織をどう構築するか？",
      description: "モダンな幾何学エディトリアルカバー。左側にタイトル、右側に四層の能力ブロックとガバナンス軌道徽章を配置。",
      lines: ["AI型組織を", "どう構築するか？"],
      subtitle: "データ整備 · ツール境界 · タスク循環 · 体系的監督",
      meta: "2026.08 · AI ORGANIZATION",
      titleSize: 58,
      titleY: 240,
      lineHeight: 84,
      subY: 396,
      subSize: 21
    },
    diagram01: {
      indexTag: "01 / FOUR STAGES",
      titleMeta: "AI型組織を構築する四つの段階と四つの能力層",
      title: "四つの段階、四つの能力層",
      subtitle: "一段進むたびに、組織とシステムが答える問いが一つ増える",
      stages: [
        { badge: "01", name: "Chatbot", question: ["どこまで", "知っている？"], desc: ["有効な社内知識で", "一般質問に回答"], tag: "データ整備" },
        { badge: "02", name: "AI + Tools", question: ["どこまで", "できる？"], desc: ["明確なAPI入口で", "実業務を操作"], tag: "ツール整備" },
        { badge: "03", name: "Copilot", question: ["自力で", "進められる？"], desc: ["目標へ手順を連結", "高リスクは人へ"], tag: "意図と状態" },
        { badge: "04", name: "Agent", question: ["結果の責任は", "誰が負う？"], desc: ["合意した境界内で", "自律実行し担責"], tag: "体系的監督" }
      ],
      footer: "中間版の公開は飛ばせても、土台の能力構築と検証は飛ばせない"
    },
    diagram02: {
      indexTag: "02 / INTENT ROUTING",
      titleMeta: "ユーザーの発話を実行可能な注文タスクへ絞り込む",
      title: "一つの発話から、実行可能なタスクへ",
      subtitle: "業務領域を特定し、具体的な意図に分け、依存関係で順序を決める",
      steps: [
        { num: "01", label: "発話入力", value: ["「配送が3日動いていません。苦情と返金をお願いします」"], chip: "生データ" },
        { num: "02", label: "業務領域", value: ["注文のアフターサービス"], chip: "一次ルーティング" },
        { num: "03", label: "具体的意図", value: ["配送異常  +  苦情  +  返金申請"], chip: "意図分解" },
        { num: "04", label: "実行順序", value: ["まず配送確認 → 次に返金判断 → 最後に苦情フローへ"], chip: "順序制御" }
      ],
      footer: "ワークフローを誤れば、その後が順調でも意味はない"
    },
    diagram03: {
      indexTag: "03 / GOVERNANCE",
      titleMeta: "Copilot の人による確認と Agent のシステムガードレール比較",
      title: "人による確認を、システムのガードレールへ",
      subtitle: "無人運用は無監督ではない。人の経験を実行可能な規則へ落とす",
      left: {
        heading: "Copilot",
        badge: "人が一件ずつ確認",
        flow: ["目標", "実行", "人"],
        points: [
          ["重要な節目で止まり、担当者が都度確認する"],
          ["人の経験で異常に気づき、却下や引き継ぎを行う"],
          ["最終的なリスクは確認した人が受け止める"]
        ],
        pill: "AI が進め、人が隣でブレーキを踏む"
      },
      right: {
        heading: "Agent",
        badge: "ガードレール常時作動",
        flow: ["目標", "実行", "結果"],
        points: [
          ["権限・予算・監視で運用範囲を明確に区切る"],
          ["リスク規則・自動停止・復旧で異常を即遮断"],
          ["監査・評価・責任体制で境界内の結果に責任を持つ"]
        ],
        pill: "範囲内は自律完了、範囲外は即拒否・引き継ぎ"
      },
      footer: "Agent は流行名ではなく、境界内の結果を引き受ける責任の約束"
    },
    diagram04: {
      indexTag: "04 / DIAGNOSTIC",
      titleMeta: "知識、ツール、ワークフロー、ガバナンスの四層診断",
      title: "足りない層から先に整える",
      subtitle: "最初から「Agent をどう作るか」と問わず、組織の詰まりを見る",
      layers: [
        { level: "第 4 層", name: "ガバナンス", question: "境界内で問題が起きたとき、誰が対応・修復し責任を負うか？", chip: "体系的監督" },
        { level: "第 3 層", name: "ワークフロー", question: "タスクを進め続け、中断や変更の後も正しく再開できるか？", chip: "意図と状態" },
        { level: "第 2 層", name: "ツール", question: "業務入口は明確・安全・冪等で、すべて追跡できるか？", chip: "API 集約" },
        { level: "第 1 層", name: "知識", question: "回答に確かな根拠はあるか？分からないと認められるか？", chip: "データ整備" }
      ],
      footer: "最も弱い層を見つけ、一つの実業務で確実に仕上げる"
    }
  },
  ko: {
    fileLocale: "ko",
    cover: {
      brand: "LUFFY LIU · ESSAY",
      title: "AI형 조직은 어떻게 구축할까?",
      description: "모던 에디토리얼 기하학 커버. 왼쪽에 제목, 오른쪽에 네 단계 조직 역량 블록과 거버넌스 궤도 엠블럼을 배치했습니다.",
      lines: ["AI형 조직은", "어떻게 구축할까?"],
      subtitle: "데이터 거버넌스 · 도구 경계 · 작업 루프 · 체계적 감독",
      meta: "2026.08 · AI ORGANIZATION",
      titleSize: 58,
      titleY: 240,
      lineHeight: 84,
      subY: 396,
      subSize: 20.5
    },
    diagram01: {
      indexTag: "01 / FOUR STAGES",
      titleMeta: "AI형 조직 구축을 위한 네 단계와 네 겹의 역량",
      title: "네 단계, 네 겹의 역량",
      subtitle: "한 단계 나아갈 때마다 조직과 시스템이 답할 질문이 늘어난다",
      stages: [
        { badge: "01", name: "Chatbot", question: ["얼마나", "알고 있는가?"], desc: ["유효한 사내 지식으로", "일반 질문에 응답"], tag: "데이터 거버넌스" },
        { badge: "02", name: "AI + Tools", question: ["얼마나", "할 수 있는가?"], desc: ["명확한 도구 입구로", "실제 업무 수행"], tag: "도구 거버넌스" },
        { badge: "03", name: "Copilot", question: ["스스로 계속", "진행하는가?"], desc: ["목표로 단계를 연결", "고위험은 사람에게"], tag: "의도와 상태" },
        { badge: "04", name: "Agent", question: ["결과는 누가", "책임지는가?"], desc: ["합의된 경계 안에서", "자율 실행과 책임"], tag: "체계적 감독" }
      ],
      footer: "중간 버전 출시는 건너뛰어도 기반 역량 구축과 검증은 건너뛸 수 없다"
    },
    diagram02: {
      indexTag: "02 / INTENT ROUTING",
      titleMeta: "사용자 표현을 실행 가능한 주문 작업으로 좁히는 과정",
      title: "한 문장에서 실행 가능한 작업으로",
      subtitle: "업무 영역을 먼저 정하고, 구체적 의도로 나눈 뒤, 의존성에 따라 실행한다",
      steps: [
        { num: "01", label: "사용자 표현", value: ["“배송이 사흘째 멈췄어요. 민원을 넣고 환불받고 싶어요.”"], chip: "원본 입력" },
        { num: "02", label: "업무 영역", value: ["주문 사후 지원"], chip: "1차 라우팅" },
        { num: "03", label: "구체적 의도", value: ["배송 이상  +  민원  +  환불 신청"], chip: "의도 분해" },
        { num: "04", label: "실행 순서", value: ["먼저 배송 조회 → 다음 환불 판단 → 마지막 민원 처리"], chip: "순서 조율" }
      ],
      footer: "잘못된 워크플로에 들어가면 뒤의 실행이 순조로워도 의미가 없다"
    },
    diagram03: {
      indexTag: "03 / GOVERNANCE",
      titleMeta: "Copilot의 사람 확인과 Agent의 시스템 가드레일 비교",
      title: "사람의 확인을 시스템 가드레일로",
      subtitle: "무인 운영은 무감독이 아니다. 사람의 경험을 실행 규칙으로 바꾼다",
      left: {
        heading: "Copilot",
        badge: "사람이 건별 확인",
        flow: ["목표", "실행", "사람"],
        points: [
          ["핵심 단계마다 멈춰 담당자가 건별로 확인"],
          ["직원 경험으로 이상을 감지해 거절하거나 인수"],
          ["최종 위험은 검토한 사람이 그대로 떠안는다"]
        ],
        pill: "AI가 진행하고, 사람이 옆에서 브레이크를 밟는다"
      },
      right: {
        heading: "Agent",
        badge: "가드레일 상시 작동",
        flow: ["목표", "실행", "결과"],
        points: [
          ["권한 · 예산 · 모니터링으로 운영 범위를 한정"],
          ["위험 통제 · 서킷 브레이커 · 롤백으로 즉시 차단"],
          ["감사 · 평가 · 책임 주체로 경계 안 결과를 보증"]
        ],
        pill: "범위 안은 자율 완결, 벗어나면 즉시 거부·이관"
      },
      footer: "Agent는 유행하는 이름이 아니라 경계 안의 결과를 책임지겠다는 약속이다"
    },
    diagram04: {
      indexTag: "04 / DIAGNOSTIC",
      titleMeta: "지식, 도구, 워크플로, 거버넌스 네 층 역량 진단",
      title: "부족한 층부터 먼저 채운다",
      subtitle: "‘Agent를 어떻게 만들까?’보다 조직이 지금 어디서 막히는지 본다",
      layers: [
        { level: "4층", name: "거버넌스", question: "경계 안에서 문제가 생기면 누가 대응·복구하고 책임지는가?", chip: "체계적 감독" },
        { level: "3층", name: "워크플로", question: "작업을 계속 이어가고 중단이나 변화 뒤에도 복구할 수 있는가?", chip: "의도와 상태" },
        { level: "2층", name: "도구", question: "업무 진입점이 명확하고 안전하며 멱등성과 추적이 보장되는가?", chip: "API 정리" },
        { level: "1층", name: "지식", question: "답변에 신뢰할 근거가 있는가? 모르면 모른다고 인정하는가?", chip: "데이터 품질" }
      ],
      footer: "가장 약한 층을 찾아 실제 업무 하나에서 단단히 검증한다"
    }
  },
  es: {
    fileLocale: "es",
    cover: {
      brand: "LUFFY LIU · ESSAY",
      title: "¿Cómo construir una organización impulsada por IA?",
      description: "Portada editorial geométrica con el título a la izquierda y cuatro niveles ascendentes de capacidad y emblema de gobernanza a la derecha.",
      lines: ["¿Cómo construir", "una organización", "impulsada por IA?"],
      subtitle: "Datos · Herramientas · Flujos · Supervisión",
      meta: "2026.08 · AI ORGANIZATION",
      titleSize: 48,
      titleY: 206,
      lineHeight: 64,
      subY: 408,
      subSize: 21
    },
    diagram01: {
      indexTag: "01 / FOUR STAGES",
      titleMeta: "Cuatro etapas y cuatro capas de capacidad para construir una organización impulsada por IA",
      title: "Cuatro Etapas, Cuatro Capas",
      subtitle: "Cada avance plantea una pregunta más exigente a la organización",
      stages: [
        { badge: "01", name: "Chatbot", question: ["¿Cuánto", "sabe?"], desc: ["Responde con", "conocimiento válido"], tag: "Datos" },
        { badge: "02", name: "AI + Tools", question: ["¿Cuánto", "puede hacer?"], desc: ["Opera sistemas", "con APIs claras"], tag: "Herramientas" },
        { badge: "03", name: "Copilot", question: ["¿Avanza", "por sí solo?"], desc: ["Enlaza pasos y", "escala dudas"], tag: "Intención" },
        { badge: "04", name: "Agent", question: ["¿Quién asume", "el resultado?"], desc: ["Opera autónomo", "en límites claros"], tag: "Supervisión" }
      ],
      footer: "Puedes omitir un lanzamiento intermedio, nunca las capacidades ni su validación"
    },
    diagram02: {
      indexTag: "02 / INTENT ROUTING",
      titleMeta: "Una petición se concreta hasta convertirse en una tarea ejecutable",
      title: "De una Frase a una Tarea Ejecutable",
      subtitle: "Identifica primero el dominio, separa intenciones y ordena por dependencia",
      steps: [
        { num: "01", label: "Petición", value: ["«El envío lleva 3 días sin cambios. Quiero reclamar y pedir reembolso»"], chip: "Entrada" },
        { num: "02", label: "Dominio", value: ["Posventa de pedidos"], chip: "Ruta nivel 1" },
        { num: "03", label: "Intenciones", value: ["Anomalía logística  +  Reclamación  +  Reembolso"], chip: "División" },
        { num: "04", label: "Secuencia", value: ["Revisar logística → evaluar reembolso → abrir reclamación"], chip: "Orden" }
      ],
      footer: "Si el flujo es incorrecto, ejecutarlo bien no sirve de nada"
    },
    diagram03: {
      indexTag: "03 / GOVERNANCE",
      titleMeta: "Confirmación humana de Copilot frente a barreras del sistema de Agent",
      title: "Revisión Humana vs. Barreras del Sistema",
      subtitle: "Operación desatendida no es falta de control: la experiencia se vuelve regla",
      left: {
        heading: "Copilot",
        badge: "Control Humano",
        flow: ["Objetivo", "Ejecutar", "Persona"],
        points: [
          ["Se detiene en hitos clave para confirmar", "caso por caso"],
          ["Depende del criterio humano para revisar,", "rechazar o tomar el control"],
          ["El riesgo sigue recayendo en quien revisa", "cada operación"]
        ],
        pill: "La IA avanza; la persona mantiene el pie en el freno"
      },
      right: {
        heading: "Agent",
        badge: "Barreras Activas",
        flow: ["Objetivo", "Ejecutar", "Resultado"],
        points: [
          ["Permisos, presupuesto y monitorización", "fijan el alcance operativo"],
          ["Riesgos, interrupción y reversión contienen", "fallos automáticamente"],
          ["Auditoría, pruebas y responsables cubren", "los resultados en alcance"]
        ],
        pill: "Autónomo dentro del límite; deriva fuera de alcance"
      },
      footer: "Un Agent no es un nombre de moda: es un compromiso de responsabilidad en alcance"
    },
    diagram04: {
      indexTag: "04 / DIAGNOSTIC",
      titleMeta: "Diagnóstico de capacidades en conocimiento, herramientas, flujo y gobernanza",
      title: "Completa Primero la Capa que Falta",
      subtitle: "No empieces por «¿cómo hacemos un Agent?»: diagnostica tu cuello de botella",
      layers: [
        { level: "Capa 4", name: "Gobernanza", question: "Si algo falla dentro del límite, ¿quién responde y asume el resultado?", chip: "Supervisión" },
        { level: "Capa 3", name: "Flujo", question: "¿La tarea avanza y se reanuda bien tras interrupciones o cambios?", chip: "Intención" },
        { level: "Capa 2", name: "Herramientas", question: "¿Los accesos son claros, seguros, idempotentes y trazables?", chip: "APIs limpias" },
        { level: "Capa 1", name: "Conocimiento", question: "¿Las respuestas tienen base y el sistema admite cuando no sabe?", chip: "Datos" }
      ],
      footer: "Encuentra la capa más débil y valídala en un caso real antes de escalar"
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
    <radialGradient id="glowBlue" cx="0.80" cy="0.50" r="0.42">
      <stop offset="0" stop-color="#38BDF8" stop-opacity="0.26"/>
      <stop offset="0.55" stop-color="#2563EB" stop-opacity="0.12"/>
      <stop offset="1" stop-color="#0A1529" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowCoral" cx="0.88" cy="0.24" r="0.24">
      <stop offset="0" stop-color="#F97316" stop-opacity="0.20"/>
      <stop offset="1" stop-color="#0A1529" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="tierBlock1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#60A5FA" stop-opacity="0.28"/>
      <stop offset="1" stop-color="#1E3A8A" stop-opacity="0.10"/>
    </linearGradient>
    <linearGradient id="tierBlock2" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#38BDF8" stop-opacity="0.34"/>
      <stop offset="1" stop-color="#0284C7" stop-opacity="0.14"/>
    </linearGradient>
    <linearGradient id="tierBlock3" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#2DD4BF" stop-opacity="0.38"/>
      <stop offset="1" stop-color="#0F766E" stop-opacity="0.16"/>
    </linearGradient>
    <linearGradient id="arcLine" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0" stop-color="#60A5FA" stop-opacity="0.5"/>
      <stop offset="0.55" stop-color="#14B8A6" stop-opacity="0.9"/>
      <stop offset="1" stop-color="#F97316" stop-opacity="0.98"/>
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

  <!-- RIGHT SIDE: Four Ascending Architectural Capability Tiers -> Governance Shield Crest -->
  <g>
    <!-- Precision baseline axis -->
    <line x1="792" y1="454" x2="1328" y2="454" stroke="#93C5FD" stroke-opacity="0.22" stroke-width="1.2"/>

    <!-- Tier 1: Knowledge / Data Foundation -->
    <g transform="translate(804, 372)">
      <polygon points="0,42 54,16 108,42 54,68" fill="url(#tierBlock1)" stroke="#60A5FA" stroke-opacity="0.55" stroke-width="1.6"/>
      <polygon points="0,42 54,68 54,82 0,56" fill="#1E3A8A" fill-opacity="0.55" stroke="#60A5FA" stroke-opacity="0.35" stroke-width="1.2"/>
      <polygon points="108,42 54,68 54,82 108,56" fill="#0F2344" fill-opacity="0.65" stroke="#60A5FA" stroke-opacity="0.35" stroke-width="1.2"/>
      <circle cx="54" cy="42" r="4.5" fill="#60A5FA"/>
    </g>

    <!-- Tier 2: Tools / Capability Interfaces -->
    <g transform="translate(906, 304)">
      <polygon points="0,42 54,16 108,42 54,68" fill="url(#tierBlock2)" stroke="#38BDF8" stroke-opacity="0.68" stroke-width="1.7"/>
      <polygon points="0,42 54,68 54,104 0,78" fill="#1D4ED8" fill-opacity="0.45" stroke="#38BDF8" stroke-opacity="0.35" stroke-width="1.2"/>
      <polygon points="108,42 54,68 54,104 108,78" fill="#10294E" fill-opacity="0.68" stroke="#38BDF8" stroke-opacity="0.35" stroke-width="1.2"/>
      <circle cx="54" cy="42" r="4.5" fill="#38BDF8"/>
    </g>

    <!-- Tier 3: Copilot / Closed-Loop Workflows -->
    <g transform="translate(1008, 236)">
      <polygon points="0,42 54,16 108,42 54,68" fill="url(#tierBlock3)" stroke="#2DD4BF" stroke-opacity="0.78" stroke-width="1.8"/>
      <polygon points="0,42 54,68 54,126 0,100" fill="#0F766E" fill-opacity="0.45" stroke="#2DD4BF" stroke-opacity="0.38" stroke-width="1.2"/>
      <polygon points="108,42 54,68 54,126 108,100" fill="#0C2D48" fill-opacity="0.70" stroke="#2DD4BF" stroke-opacity="0.38" stroke-width="1.2"/>
      <circle cx="54" cy="42" r="4.5" fill="#14B8A6"/>
    </g>

    <!-- Ascending progression curve connecting the 4 tiers -->
    <path d="M858 414 C912 390, 916 364, 960 346 C1004 328, 1018 298, 1062 278 C1110 256, 1134 236, 1212 224" fill="none" stroke="url(#arcLine)" stroke-width="2.6" stroke-linecap="round"/>

    <!-- Tier 4 Focal Emblem: Orbital Governance Compass & Bounded Autonomy Ring -->
    <g transform="translate(1216, 224)">
      <circle cx="0" cy="0" r="118" fill="none" stroke="#93C5FD" stroke-opacity="0.18" stroke-width="1.2"/>
      <line x1="0" y1="-128" x2="0" y2="-112" stroke="#93C5FD" stroke-opacity="0.55" stroke-width="1.5"/>
      <line x1="0" y1="112" x2="0" y2="128" stroke="#93C5FD" stroke-opacity="0.55" stroke-width="1.5"/>
      <line x1="-128" y1="0" x2="-112" y2="0" stroke="#93C5FD" stroke-opacity="0.55" stroke-width="1.5"/>
      <line x1="112" y1="0" x2="128" y2="0" stroke="#93C5FD" stroke-opacity="0.55" stroke-width="1.5"/>
      <circle cx="0" cy="0" r="92" fill="none" stroke="#38BDF8" stroke-opacity="0.45" stroke-width="1.8" stroke-dasharray="7 7"/>
      <circle cx="0" cy="0" r="68" fill="#132B54" stroke="#60A5FA" stroke-opacity="0.6" stroke-width="1.8"/>
      <!-- Precision Octagon / Bounded Scope Shield -->
      <polygon points="0,-46 38,-22 38,22 0,46 -38,22 -38,-22" fill="#2563EB" fill-opacity="0.22" stroke="#E0F2FE" stroke-width="2.6" stroke-linejoin="round"/>
      <polygon points="0,-24 20,-12 20,12 0,24 -20,12 -20,-12" fill="none" stroke="#14B8A6" stroke-width="1.8" stroke-linejoin="round"/>
      <circle cx="0" cy="-46" r="6.5" fill="#F97316" stroke="#FFFFFF" stroke-width="2"/>
      <circle cx="0" cy="0" r="5" fill="#38BDF8"/>
      <circle cx="68" cy="-62" r="4.5" fill="#F97316" opacity="0.88"/>
      <circle cx="-74" cy="54" r="3.5" fill="#14B8A6" opacity="0.85"/>
    </g>

    <!-- Vertical calibration guide below Tier 4 -->
    <line x1="1216" y1="354" x2="1216" y2="454" stroke="#93C5FD" stroke-opacity="0.28" stroke-width="1.4" stroke-dasharray="4 5"/>
    <circle cx="1216" cy="454" r="4" fill="#F97316"/>
  </g>

  <!-- LEFT SIDE: Crisp Editorial Typography -->
  <g font-family="${font}" text-rendering="geometricPrecision">
    <rect x="84" y="102" width="38" height="5" rx="2.5" fill="#F97316"/>
    <text x="136" y="111" fill="#93C5FD" font-size="18" font-weight="700" letter-spacing="2.6">${esc(c.brand)}</text>
    ${titleMarkup}
    <text x="84" y="${c.subY}" fill="#94B4D8" font-size="${c.subSize}" font-weight="500">${esc(c.subtitle)}</text>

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
  const cardH = 356;
  const cardY = 200;
  const accents = ["#2563EB", "#0284C7", "#0D9488", "#EA580C"];
  const softTints = ["#EFF6FF", "#F0F9FF", "#F0FDFA", "#FFF7ED"];

  const stageCards = d.stages
    .map((stage, idx) => {
      const x = cardX[idx];
      const cx = x + cardW / 2;
      const qSize = isLatin ? 17 : locale === "ko" || locale === "ja" ? 17.5 : 19;
      const descSize = isLatin ? 15 : 16.5;
      const tagSize = isLatin ? 14 : 15.5;
      const qStartY = stage.question.length > 1 ? cardY + 178 : cardY + 190;
      const qMarkup = stage.question
        .map(
          (line, lIdx) =>
            `<text x="${cx}" y="${qStartY + lIdx * 22}" text-anchor="middle" fill="#0F1E36" font-size="${qSize}" font-weight="700">${esc(line)}</text>`
        )
        .join("\n    ");
      const descMarkup = stage.desc
        .map(
          (line, lIdx) =>
            `<text x="${cx}" y="${cardY + 244 + lIdx * 22}" text-anchor="middle" fill="#475569" font-size="${descSize}">${esc(line)}</text>`
        )
        .join("\n    ");

      return `
    <!-- Stage Card ${idx + 1} -->
    <rect x="${x}" y="${cardY + 6}" width="${cardW}" height="${cardH}" rx="22" fill="#0F1E36" fill-opacity="0.045"/>
    <rect x="${x}" y="${cardY}" width="${cardW}" height="${cardH}" rx="22" fill="#FFFFFF" stroke="#DCE6F4" stroke-width="1.8"/>
    <rect x="${x + 24}" y="${cardY + 18}" width="44" height="5" rx="2.5" fill="${accents[idx]}"/>
    <rect x="${cx - 28}" y="${cardY + 38}" width="56" height="56" rx="18" fill="${softTints[idx]}" stroke="${accents[idx]}" stroke-opacity="0.38" stroke-width="1.8"/>
    <text x="${cx}" y="${cardY + 74}" text-anchor="middle" fill="${accents[idx]}" font-family="Inter, Arial, sans-serif" font-size="23" font-weight="800">${esc(stage.badge)}</text>
    <text x="${cx}" y="${cardY + 132}" text-anchor="middle" fill="#0F1E36" font-family="Inter, Arial, sans-serif" font-size="24" font-weight="800">${esc(stage.name)}</text>
    <line x1="${x + 28}" y1="${cardY + 150}" x2="${x + cardW - 28}" y2="${cardY + 150}" stroke="#E2E8F0" stroke-width="1.2"/>
    ${qMarkup}
    ${descMarkup}
    <rect x="${x + 22}" y="${cardY + 298}" width="${cardW - 44}" height="36" rx="18" fill="${softTints[idx]}" stroke="${accents[idx]}" stroke-opacity="0.28" stroke-width="1.2"/>
    <text x="${cx}" y="${cardY + 321}" text-anchor="middle" fill="${accents[idx]}" font-size="${tagSize}" font-weight="700">${esc(stage.tag)}</text>`;
    })
    .join("");

  const arrowXs = [282, 530, 778];
  const arrowsMarkup = arrowXs
    .map(
      (ax) => `
    <line x1="${ax}" y1="378" x2="${ax + 20}" y2="378" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M${ax + 12} 371 L${ax + 21} 378 L${ax + 12} 385" fill="none" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`
    )
    .join("");

  const footerSize = isLatin ? 17.5 : locale === "ko" || locale === "ja" ? 19 : 21;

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
    <text x="56" y="144" fill="#475569" font-size="${isLatin ? 18 : 19.5}">${esc(d.subtitle)}</text>

    ${arrowsMarkup}
    ${stageCards}

    <rect x="56" y="604" width="968" height="66" rx="18" fill="#0F1E36"/>
    <rect x="74" y="623" width="5" height="28" rx="2.5" fill="#38BDF8"/>
    <text x="96" y="644" fill="#FFFFFF" font-size="${footerSize}" font-weight="600">${esc(d.footer)}</text>
  </g>
</svg>
`;
}

function renderDiagram02(locale, data) {
  const font = FONTS[locale];
  const d = data.diagram02;
  const isLatin = locale === "en" || locale === "es";

  const rowY = [194, 308, 422, 536];
  const accents = ["#2563EB", "#0284C7", "#0D9488", "#EA580C"];
  const softTints = ["#EFF6FF", "#F0F9FF", "#F0FDFA", "#FFF7ED"];
  const strokes = ["#BFDBFE", "#BAE6FD", "#99F6E4", "#FED7AA"];

  const rowsMarkup = d.steps
    .map((step, idx) => {
      const y = rowY[idx];
      const connector =
        idx < 3
          ? `<line x1="164" y1="${y + 88}" x2="164" y2="${y + 112}" stroke="#94A3B8" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M157 ${y + 104} L164 ${y + 113} L171 ${y + 104}" fill="none" stroke="#94A3B8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`
          : "";
      const valSize = isLatin ? 18 : locale === "ko" || locale === "ja" ? 19.5 : 21;
      const valText = step.value.join(" ");
      return `
    ${connector}
    <rect x="56" y="${y + 5}" width="968" height="86" rx="20" fill="#0F1E36" fill-opacity="0.045"/>
    <rect x="56" y="${y}" width="968" height="86" rx="20" fill="#FFFFFF" stroke="#DCE6F4" stroke-width="1.8"/>
    <rect x="70" y="${y + 14}" width="188" height="58" rx="14" fill="${softTints[idx]}" stroke="${strokes[idx]}" stroke-width="1.4"/>
    <text x="92" y="${y + 49}" fill="${accents[idx]}" font-family="Inter, Arial, sans-serif" font-size="15" font-weight="800">${esc(step.num)}</text>
    <text x="122" y="${y + 49}" fill="#0F1E36" font-size="${isLatin ? 16 : 17.5}" font-weight="700">${esc(step.label)}</text>
    <text x="284" y="${y + 50}" fill="#0F1E36" font-size="${valSize}" font-weight="${idx === 1 ? "800" : "600"}">${esc(valText)}</text>
    <rect x="866" y="${y + 26}" width="138" height="34" rx="17" fill="${softTints[idx]}" stroke="${strokes[idx]}" stroke-width="1.3"/>
    <text x="935" y="${y + 48}" text-anchor="middle" fill="${accents[idx]}" font-size="${isLatin ? 13 : 14}" font-weight="700">${esc(step.chip)}</text>`;
    })
    .join("");

  const footerSize = isLatin ? 18.5 : locale === "ko" || locale === "ja" ? 19.5 : 21;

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
    <text x="56" y="106" fill="#0F1E36" font-size="${isLatin ? 35 : 37}" font-weight="800">${esc(d.title)}</text>
    <text x="56" y="144" fill="#475569" font-size="${isLatin ? 18 : 19.5}">${esc(d.subtitle)}</text>

    ${rowsMarkup}

    <rect x="56" y="664" width="968" height="66" rx="18" fill="#0F1E36"/>
    <rect x="74" y="683" width="5" height="28" rx="2.5" fill="#14B8A6"/>
    <text x="96" y="704" fill="#FFFFFF" font-size="${footerSize}" font-weight="600">${esc(d.footer)}</text>
  </g>
</svg>
`;
}

function renderDiagram03(locale, data) {
  const font = FONTS[locale];
  const d = data.diagram03;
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
    <rect x="56" y="48" width="42" height="5" rx="2.5" fill="#2563EB"/>
    <rect x="104" y="48" width="14" height="5" rx="2.5" fill="#F97316"/>
    <text x="1024" y="57" text-anchor="end" fill="#64748B" font-family="Inter, Arial, sans-serif" font-size="13.5" font-weight="700" letter-spacing="1.6">${esc(d.indexTag)}</text>
    <text x="56" y="106" fill="#0F1E36" font-size="${isLatin ? 34 : 37}" font-weight="800">${esc(d.title)}</text>
    <text x="56" y="144" fill="#475569" font-size="${isLatin ? 17.5 : 19.5}">${esc(d.subtitle)}</text>

    <!-- LEFT PANEL: Copilot -->
    <rect x="56" y="196" width="466" height="466" rx="24" fill="#0F1E36" fill-opacity="0.045"/>
    <rect x="56" y="190" width="466" height="466" rx="24" fill="#FFFFFF" stroke="#FED7AA" stroke-width="1.8"/>
    <path d="M57 214 Q57 191 80 191 H498 Q521 191 521 214 V276 H57 Z" fill="#FFF7ED"/>
    <line x1="57" y1="276" x2="521" y2="276" stroke="#FFEDD5" stroke-width="1.2"/>
    <text x="84" y="242" fill="#0F1E36" font-family="Inter, Arial, sans-serif" font-size="27" font-weight="800">${esc(d.left.heading)}</text>
    <rect x="336" y="216" width="160" height="32" rx="16" fill="#FFEDD5"/>
    <text x="416" y="237" text-anchor="middle" fill="#C2410C" font-size="${isLatin ? 13 : 14}" font-weight="700">${esc(d.left.badge)}</text>

    <line x1="200" y1="336" x2="226" y2="336" stroke="#FB923C" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M219 330 L227 336 L219 342" fill="none" stroke="#FB923C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="347" y1="336" x2="373" y2="336" stroke="#FB923C" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M366 330 L374 336 L366 342" fill="none" stroke="#FB923C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>

    <rect x="${flowLeftX[0] - 58}" y="312" width="116" height="48" rx="14" fill="#FFF7ED" stroke="#FDBA74" stroke-width="1.6"/>
    <text x="${flowLeftX[0]}" y="341" text-anchor="middle" fill="#1E293B" font-size="${flowFontSize}" font-weight="600">${esc(d.left.flow[0])}</text>
    <rect x="${flowLeftX[1] - 58}" y="312" width="116" height="48" rx="14" fill="#FFEDD5" stroke="#FB923C" stroke-width="1.6"/>
    <text x="${flowLeftX[1]}" y="341" text-anchor="middle" fill="#1E293B" font-size="${flowFontSize}" font-weight="600">${esc(d.left.flow[1])}</text>
    <rect x="${flowLeftX[2] - 58}" y="312" width="116" height="48" rx="14" fill="#EA580C"/>
    <text x="${flowLeftX[2]}" y="341" text-anchor="middle" fill="#FFFFFF" font-size="${flowFontSize}" font-weight="700">${esc(d.left.flow[2])}</text>

    ${renderPoints(d.left.points, 84, "#EA580C")}

    <rect x="84" y="602" width="410" height="38" rx="12" fill="#FFF7ED" stroke="#FED7AA" stroke-width="1.4"/>
    <text x="289" y="627" text-anchor="middle" fill="#9A3412" font-size="${isLatin ? 13.5 : 15.5}" font-weight="700">${esc(d.left.pill)}</text>

    <!-- CENTER VS BADGE -->
    <circle cx="540" cy="422" r="22" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.8"/>
    <text x="540" y="427" text-anchor="middle" fill="#64748B" font-family="Inter, Arial, sans-serif" font-size="13" font-weight="800" letter-spacing="0.8">VS</text>

    <!-- RIGHT PANEL: Agent -->
    <rect x="558" y="196" width="466" height="466" rx="24" fill="#0F1E36" fill-opacity="0.045"/>
    <rect x="558" y="190" width="466" height="466" rx="24" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="1.8"/>
    <path d="M559 214 Q559 191 582 191 H1000 Q1023 191 1023 214 V276 H559 Z" fill="#F2F8FF"/>
    <line x1="559" y1="276" x2="1023" y2="276" stroke="#DBEAFE" stroke-width="1.2"/>
    <text x="586" y="242" fill="#0F1E36" font-family="Inter, Arial, sans-serif" font-size="27" font-weight="800">${esc(d.right.heading)}</text>
    <rect x="838" y="216" width="160" height="32" rx="16" fill="#DBEAFE"/>
    <text x="918" y="237" text-anchor="middle" fill="#1D4ED8" font-size="${isLatin ? 13 : 14}" font-weight="700">${esc(d.right.badge)}</text>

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
    <text x="791" y="627" text-anchor="middle" fill="#0F4C81" font-size="${isLatin ? 13.5 : 15.5}" font-weight="700">${esc(d.right.pill)}</text>

    <!-- Bottom Takeaway Bar -->
    <rect x="56" y="688" width="968" height="66" rx="18" fill="#0F1E36"/>
    <rect x="74" y="707" width="5" height="28" rx="2.5" fill="#F97316"/>
    <text x="96" y="728" fill="#FFFFFF" font-size="${footerSize}" font-weight="600">${esc(d.footer)}</text>
  </g>
</svg>
`;
}

function renderDiagram04(locale, data) {
  const font = FONTS[locale];
  const d = data.diagram04;
  const isLatin = locale === "en" || locale === "es";

  const cardY = [194, 326, 458, 590];
  const badgeGradIds = ["tierGrad4", "tierGrad3", "tierGrad2", "tierGrad1"];
  const accentColors = ["#EA580C", "#0D9488", "#0284C7", "#2563EB"];
  const chipBgs = ["#FFF7ED", "#F0FDFA", "#F0F9FF", "#EFF6FF"];
  const chipStrokes = ["#FED7AA", "#99F6E4", "#BAE6FD", "#BFDBFE"];

  const layerMarkup = d.layers
    .map((layer, idx) => {
      const y = cardY[idx];
      const cy = y + 56;
      const qSize = isLatin ? 16.5 : locale === "ko" || locale === "ja" ? 17.5 : 19.5;
      return `
    <!-- Rail Node ${idx + 1} -->
    <circle cx="62" cy="${cy}" r="7.5" fill="#FFFFFF" stroke="${accentColors[idx]}" stroke-width="3.5"/>

    <!-- Layer Card ${idx + 1} -->
    <rect x="92" y="${y + 5}" width="932" height="112" rx="20" fill="#0F1E36" fill-opacity="0.045"/>
    <rect x="92" y="${y}" width="932" height="112" rx="20" fill="#FFFFFF" stroke="#DCE6F4" stroke-width="1.8"/>
    <rect x="108" y="${y + 14}" width="174" height="84" rx="16" fill="url(#${badgeGradIds[idx]})"/>
    <text x="195" y="${y + 46}" text-anchor="middle" fill="#E0F2FE" font-size="${isLatin ? 13.5 : 14.5}" font-weight="600" letter-spacing="0.8">${esc(layer.level)}</text>
    <text x="195" y="${y + 78}" text-anchor="middle" fill="#FFFFFF" font-size="${isLatin ? 18 : 21}" font-weight="800">${esc(layer.name)}</text>
    <text x="306" y="${y + 63}" fill="#0F1E36" font-size="${qSize}" font-weight="600">${esc(layer.question)}</text>
    <rect x="866" y="${y + 39}" width="138" height="34" rx="17" fill="${chipBgs[idx]}" stroke="${chipStrokes[idx]}" stroke-width="1.3"/>
    <text x="935" y="${y + 61}" text-anchor="middle" fill="${accentColors[idx]}" font-size="${isLatin ? 13 : 14}" font-weight="700">${esc(layer.chip)}</text>`;
    })
    .join("");

  const footerSize = isLatin ? 18 : locale === "ko" || locale === "ja" ? 19.5 : 21;

  return `<svg lang="${locale}" data-locale="${locale}" xmlns="http://www.w3.org/2000/svg" width="1080" height="860" viewBox="0 0 1080 860">
  <title>${esc(d.titleMeta)}</title>
  <defs>
    <linearGradient id="canvasBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F8FBFF"/>
      <stop offset="1" stop-color="#EEF4FC"/>
    </linearGradient>
    <linearGradient id="tierGrad4" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#C2410C"/>
      <stop offset="1" stop-color="#F97316"/>
    </linearGradient>
    <linearGradient id="tierGrad3" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0F766E"/>
      <stop offset="1" stop-color="#14B8A6"/>
    </linearGradient>
    <linearGradient id="tierGrad2" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0369A1"/>
      <stop offset="1" stop-color="#0EA5E9"/>
    </linearGradient>
    <linearGradient id="tierGrad1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1D4ED8"/>
      <stop offset="1" stop-color="#3B82F6"/>
    </linearGradient>
    <linearGradient id="railGrad" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0" stop-color="#2563EB"/>
      <stop offset="0.35" stop-color="#0EA5E9"/>
      <stop offset="0.7" stop-color="#14B8A6"/>
      <stop offset="1" stop-color="#F97316"/>
    </linearGradient>
    <pattern id="dotMatrix" width="28" height="28" patternUnits="userSpaceOnUse">
      <circle cx="4" cy="4" r="1.1" fill="#0F1E36" opacity="0.06"/>
    </pattern>
  </defs>

  <rect width="1080" height="860" fill="url(#canvasBg)"/>
  <rect width="1080" height="860" fill="url(#dotMatrix)"/>

  <g font-family="${font}" text-rendering="geometricPrecision">
    <rect x="56" y="48" width="42" height="5" rx="2.5" fill="#2563EB"/>
    <rect x="104" y="48" width="14" height="5" rx="2.5" fill="#F97316"/>
    <text x="1024" y="57" text-anchor="end" fill="#64748B" font-family="Inter, Arial, sans-serif" font-size="13.5" font-weight="700" letter-spacing="1.6">${esc(d.indexTag)}</text>
    <text x="56" y="106" fill="#0F1E36" font-size="${isLatin ? 35 : 37}" font-weight="800">${esc(d.title)}</text>
    <text x="56" y="144" fill="#475569" font-size="${isLatin ? 18 : 19.5}">${esc(d.subtitle)}</text>

    <!-- Ascending Progression Rail -->
    <line x1="62" y1="670" x2="62" y2="210" stroke="url(#railGrad)" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M53 222 L62 206 L71 222" fill="none" stroke="#EA580C" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>

    ${layerMarkup}

    <!-- Bottom Takeaway Bar -->
    <rect x="56" y="742" width="968" height="66" rx="18" fill="#0F1E36"/>
    <rect x="74" y="761" width="5" height="28" rx="2.5" fill="#38BDF8"/>
    <text x="96" y="782" fill="#FFFFFF" font-size="${footerSize}" font-weight="600">${esc(d.footer)}</text>
  </g>
</svg>
`;
}

const renderers = {
  cover: renderCover,
  diagram01: renderDiagram01,
  diagram02: renderDiagram02,
  diagram03: renderDiagram03,
  diagram04: renderDiagram04
};

export function generateEnterpriseAiVisuals({ svgOnly = false } = {}) {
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
    const tempRoot = mkdtempSync(path.join(tmpdir(), "luffy-enterprise-ai-render-"));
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
  const generated = generateEnterpriseAiVisuals({ svgOnly });
  console.log(`Generated ${generated.length} localized SVG${svgOnly ? "" : "/PNG"} pairs for enterprise-ai-four-stages.`);
}
