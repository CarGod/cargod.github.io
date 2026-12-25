import { iconArrowUpRight, iconArrowDown, iconArrowRight, iconArrowLeft } from './icons.mjs';
import { SITE_URL, PERSON_LD, personRef, LAYQ_LD, layqUrl, layqSkillRepo } from './entity.mjs';
import { faqPageLd, ldScript } from './product-faq.mjs';

export { layqUrl, layqSkillRepo };
const skillInstall = 'npx skills add CarGod/layq-skill';
const prefix = locale => locale === 'zh-CN' ? '' : '/' + locale.toLowerCase();
export const layqPath = locale => prefix(locale) + '/layq/';
export const layqAlternates = () => Object.fromEntries(
  Object.keys(layqCopy).map(locale => [locale, SITE_URL + layqPath(locale)])
);

const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

export const layqCopy = {
  'zh-CN': {
    title: 'LayQ | 面向编程智能体的设计系统与 React 组件库 | 刘路飞',
    type: '设计系统 · Agent Skill',
    headline: '让 AI 按你的规范\n写出一致的界面',
    description: '在 LayQ 选定布局、配色与动效，把决定写成项目规范。Claude Code、Codex 和 Cursor 就能沿用同一套规则搭建页面，再对照规范检查成品。',
    note: '可直接复制组件源码，或通过远程 MCP 让编程智能体调用。',
    explore: '了解产品', visit: '访问 layq.dev', all: '全部作品', guide: '接入指南',
    motion: '切换缓动曲线', stage: 'LayQ 微交互演示',
    architecture: '从设计决策到界面验收',
    features: [
      ['设计规范与 Design Tokens', '布局、交互和动效写入 specs/，颜色、间距等变量保存在 design-tokens.css。'],
      ['组件、区块与模板', '从 10 套 Next.js 模板起步，用 58 个页面区块组合内容，再从 230 个 React 组件中挑选控件。'],
      ['远程 MCP 与三阶段审计', '先检查规范和配色，再验证浏览器中的布局与交互，最后结合截图审看视觉和文案。']
    ],
    rules: '用 71 条交互式设计规则比对修改前后的界面。另有 29 条文字规则收录于开源项目',
    setup: '按开发工具选择接入方式',
    intro: '公开的 LayQ Skill 用 12 个文件把请求转给 LayQ 服务。通用安装和专用插件任选一种。',
    generic: '通用 Skill', cursor: '将 layq 条目合并到 ~/.cursor/mcp.json 的 mcpServers 中。', copilot: '接入后调用 account 检查连接。', headless: '无浏览器环境', key: '在账户页获取密钥，通过环境变量 LAYQ_KEY 注入，勿写入仓库。',
    compare: '同一套界面，三种开发方式',
    rows: [
      ['环节', '仅用提示词', '静态组件库', 'LayQ + MCP'],
      ['设计依据', '当前对话里的描述', '组件默认样式', '项目规范和共享变量'],
      ['新增页面', '重新说明布局和风格', '手动组合控件', '按规范选用模板、区块与组件源码'],
      ['验收', '逐轮反馈调整', '自行制定检查表', '核对规范、实测交互、审看截图']
    ],
    pricing: '价格与开放说明', pricingNote: '网页端免登录即可自由复制全部组件、区块和方案；接入 Agent（MCP）只需登录一次，全部组件和区块均可免费安装。', month: '/月', terms: '查看最新开放说明', faq: '常见问题',
    questions: [
      ['已有 React 项目能接入吗？', '可以。先为现有项目确定设计规范，再按需要添加区块或组件，无需从模板重建。'],
      ['Skill 和 MCP 各负责什么？', 'Skill 说明先做哪些设计决策、如何实现和验收。MCP 让智能体调用 LayQ 服务，查询组件和设计规则。'],
      ['组件代码存在哪里？', '组件以源码形式安装到项目中，可以在本地阅读，用设计变量调整样式。'],
      ['没有浏览器怎么连接？', '从 LayQ 的 Agents 页面获取密钥，在运行智能体的环境中设置 LAYQ_KEY。'],
      ['LayQ 是免费的吗？', '是的。网页端无需登录即可自由复制所有组件、区块和方案；接入 Agent（MCP）只需登录一次，全部组件和区块均可免费安装。']
    ]
  },
  'zh-TW': {
    title: 'LayQ | 程式開發代理的設計系統與 React 元件庫 | 劉路飛',
    type: '設計系統 · Agent Skill',
    headline: '讓 AI 依你的規範\n寫出一致的介面',
    description: '在 LayQ 選好版面、配色與動效，將決定寫入專案規範。Claude Code、Codex 和 Cursor 就能沿用同一套規則建置頁面，再依規範檢查成品。',
    note: '可直接複製元件原始碼，或透過遠端 MCP 讓程式開發代理呼叫。',
    explore: '瞭解產品', visit: '造訪 layq.dev', all: '全部作品', guide: '串接指南',
    motion: '切換緩動曲線', stage: 'LayQ 微互動展示',
    architecture: '從設計決策到介面驗收',
    features: [
      ['設計規範與 Design Tokens', '版面、互動和動效寫入 specs/，顏色、間距等變數存入 design-tokens.css。'],
      ['元件、區塊與範本', '從 10 套 Next.js 範本起步，用 58 個頁面區塊組合內容，再從 230 個 React 元件挑選控制項。'],
      ['遠端 MCP 與三階段審查', '先檢查規範和配色，再驗證瀏覽器中的版面與互動，最後搭配截圖審閱視覺和文案。']
    ],
    rules: '用 71 條互動式設計規則比對修改前後的介面。另有 29 條文字規則收錄於開源專案',
    setup: '依開發工具選擇串接方式',
    intro: '公開的 LayQ Skill 用 12 個檔案將請求轉給 LayQ 服務。通用安裝和專用外掛擇一即可。',
    generic: '通用 Skill', cursor: '將 layq 項目合併到 ~/.cursor/mcp.json 的 mcpServers。', copilot: '呼叫 account 確認連線狀態。', headless: '無瀏覽器環境', key: '在帳戶頁面取得金鑰，透過環境變數 LAYQ_KEY 傳入，請勿寫入儲存庫。',
    compare: '同一套介面，三種開發方式',
    rows: [
      ['環節', '只用提示詞', '靜態元件庫', 'LayQ + MCP'],
      ['設計依據', '當前對話裡的描述', '元件預設樣式', '專案規範和共用變數'],
      ['新增頁面', '重新說明版面和風格', '手動組合控制項', '依規範選用範本、區塊與元件原始碼'],
      ['驗收', '逐輪回饋調整', '自行制定檢查表', '核對規範、實測互動、審閱截圖']
    ],
    pricing: '價格與開放說明', pricingNote: '網頁端無需登入即可自由複製所有元件、區塊和方案；串接 Agent（MCP）只需登入一次，全部元件和區塊均可免費安裝。', month: '/月', terms: '查看最新開放說明', faq: '常見問題',
    questions: [
      ['現有 React 專案能串接嗎？', '可以。先為現有專案確定設計規範，再按需要加入區塊或元件，無需從範本重建。'],
      ['Skill 和 MCP 各負責什麼？', 'Skill 說明先做哪些設計決策、如何實作和驗收。MCP 讓代理呼叫 LayQ 服務，查詢元件和設計規則。'],
      ['元件程式碼存在哪裡？', '元件以原始碼形式安裝到專案中，可以在本機閱讀，用設計變數調整樣式。'],
      ['沒有瀏覽器怎麼連線？', '從 LayQ 的 Agents 頁面取得金鑰，在執行代理的環境中設定 LAYQ_KEY。'],
      ['LayQ 是免費的嗎？', '是的。網頁端無需登入即可自由複製所有元件、區塊和方案；串接 Agent（MCP）只需登入一次，全部元件和區塊均可免費安裝。']
    ]
  },
  en: {
    title: 'LayQ | Design system for coding agents | Luffy Liu',
    type: 'Design system · Agent Skill',
    headline: 'Give coding agents your design rules',
    description: 'Choose layouts, colors and motion in LayQ. Claude Code, Codex and Cursor use the resulting specs to build React interfaces and check the finished work.',
    note: 'Copy source code directly or connect an agent via remote MCP.',
    explore: 'Explore LayQ', visit: 'Visit layq.dev', all: 'All projects', guide: 'Setup guide',
    motion: 'Switch easing curves', stage: 'LayQ micro-interaction demo',
    architecture: 'From design decisions to review',
    features: [
      ['Specs and design tokens', 'Store layout, interaction and motion decisions in specs/ and keep colors and spacing in design-tokens.css.'],
      ['Components, blocks and templates', 'Start with one of 10 Next.js templates, assemble sections from 58 blocks and choose controls from 230 React components.'],
      ['Remote MCP and a three-stage audit', 'Check specs and colors, test layout and interactions in a browser, then review screenshots and copy.']
    ],
    rules: 'Explore 71 interactive design rules with before-and-after examples. For 29 written rules in open-source skills, see',
    setup: 'Connect your coding agent',
    intro: 'The public LayQ Skill uses 12 files to route requests to LayQ. Choose the universal installer or your editor’s plugin.',
    generic: 'Universal Skill', cursor: 'Merge the layq entry into mcpServers in ~/.cursor/mcp.json.', copilot: 'Call account to check the connection.', headless: 'Headless', key: 'Get your key from your account and set the LAYQ_KEY environment variable. Keep it out of source control.',
    compare: 'Three ways to build the same interface',
    rows: [
      ['Step', 'Prompts alone', 'Static UI library', 'LayQ + MCP'],
      ['Design input', 'Current conversation', 'Component defaults', 'Project specs and shared tokens'],
      ['Next screen', 'Describe the style again', 'Assemble controls by hand', 'Select templates, blocks and source components to fit the specs'],
      ['Review', 'Iterate on feedback', 'Make your own checklist', 'Verify specs, test interactions and review screenshots']
    ],
    pricing: 'Pricing', pricingNote: 'Everything on the website is free to copy without an account. Connecting an agent via MCP is free too: sign in once and your agent installs every component and block.', month: '/mo', terms: 'View current pricing page', faq: 'Frequently asked questions',
    questions: [
      ['Can I use an existing React project?', 'Yes. Define the project specs and add just the blocks or components you need. Starting from a template is optional.'],
      ['How do the Skill and MCP work together?', 'The Skill guides design, implementation and review. MCP lets the agent query LayQ for components and rules.'],
      ['Where does the component code live?', 'Components install as source in your project. Inspect the code locally and adjust the styling with design tokens.'],
      ['Can I connect without a browser?', 'Get a key from the LayQ Agents page and set LAYQ_KEY in the environment that runs your agent.'],
      ['Is LayQ free?', 'Yes. Everything on the website is free to copy without an account. Connecting an agent via MCP is also free—sign in once and every component and block installs free.']
    ]
  },
  ja: {
    title: 'LayQ | コーディングエージェント向けのデザインシステム | Luffy Liu',
    type: 'デザインシステム · Agent Skill',
    headline: '設計ルールを\nAI と共有する',
    description: 'LayQ でレイアウト、配色、動きを決めて仕様に残します。Claude Code、Codex、Cursor は同じ仕様に沿って React の画面を作り、仕上がりを確認できます。',
    note: 'ソースをコピーするか、リモート MCP でエージェントと連携できます。',
    explore: 'LayQ を見る', visit: 'layq.dev を開く', all: '作品一覧', guide: '導入ガイド',
    motion: 'イージング曲線を切り替える', stage: 'LayQ マイクロインタラクションのデモ',
    architecture: '設計からレビューまで',
    features: [
      ['仕様とデザイントークン', 'レイアウト、操作、動きの仕様は specs/ に、色や余白の変数は design-tokens.css に保存します。'],
      ['コンポーネント、ブロック、テンプレート', 'Next.js テンプレート 10 種から始め、58 種のブロックと 230 種の React コンポーネントで画面を組み立てます。'],
      ['リモート MCP と 3 段階の検証', '仕様と配色を照合し、ブラウザで配置と操作を確認してから、スクリーンショットと文言を見直します。']
    ],
    rules: '71 の対話型ルールで修正前後を比較できます。29 のルールを収めたオープンソースのスキル集：',
    setup: '開発ツールごとの導入方法',
    intro: '公開版 LayQ Skill は 12 個のファイルでリクエストを LayQ に転送します。汎用版か専用プラグインを選びます。',
    generic: '汎用 Skill', cursor: '~/.cursor/mcp.json の mcpServers に layq の項目を追加します。', copilot: '接続後に account を呼び出して確認します。', headless: 'ヘッドレス環境', key: 'アカウントページでキーを取得し、環境変数 LAYQ_KEY に設定します。リポジトリには含めないでください。',
    compare: '同じ画面を作る 3 つの方法',
    rows: [
      ['工程', 'プロンプトのみ', '静的 UI ライブラリ', 'LayQ + MCP'],
      ['設計の基準', '現在の会話', '部品の初期設定', 'プロジェクトの仕様と共通変数'],
      ['次の画面', 'スタイルを再説明', '部品を手動で組み合わせる', '仕様に従ってテンプレートや部品のソースを選ぶ'],
      ['検証', '対話で調整', '独自の確認項目を用意', '仕様、実際の操作、画面の画像を確認']
    ],
    pricing: '料金と利用範囲', pricingNote: 'ウェブ版はアカウント不要で全コンポーネント・ブロック・設計プランを無料でコピーできます。MCP 接続も一度ログインすれば無料で利用できます。', month: '/月', terms: '最新の料金ページを見る', faq: 'よくある質問',
    questions: [
      ['既存の React プロジェクトでも使えますか？', 'はい。プロジェクトの仕様を決め、必要なブロックや部品だけを追加できます。'],
      ['Skill と MCP の役割は？', 'Skill は設計、実装、検証の手順を示します。エージェントは MCP 経由で LayQ の部品やルールを検索します。'],
      ['コードの保存先は？', 'プロジェクト内にソースとして追加されます。ローカルで確認し、トークンでスタイルを調整できます。'],
      ['ブラウザなしで接続できますか？', 'LayQ の Agents ページでキーを取得し、エージェントの実行環境に LAYQ_KEY を設定します。'],
      ['LayQ は無料ですか？', 'はい。ウェブ版ではアカウントなしで全コンポーネント・ブロック・設計プランを自由にコピーできます。MCP 接続も一度ログインすれば無料で導入できます。']
    ]
  },
  ko: {
    title: 'LayQ | 코딩 에이전트를 위한 디자인 시스템 | Luffy Liu',
    type: '디자인 시스템 · Agent Skill',
    headline: 'AI가 내 디자인 규칙을 따르도록',
    description: 'LayQ에서 레이아웃, 색상, 모션을 정하고 명세로 남기세요. Claude Code, Codex, Cursor가 같은 규칙에 따라 React 화면을 만들고 결과를 검토합니다.',
    note: '소스 코드를 직접 복사하거나 원격 MCP로 에이전트를 연결하세요.',
    explore: 'LayQ 살펴보기', visit: 'layq.dev 방문', all: '전체 프로젝트', guide: '연결 안내',
    motion: '이징 곡선 바꾸기', stage: 'LayQ 마이크로 인터랙션 데모',
    architecture: '디자인 결정부터 검토까지',
    features: [
      ['명세와 디자인 토큰', '레이아웃, 인터랙션, 모션 명세는 specs/에, 색상과 간격 변수는 design-tokens.css에 저장합니다.'],
      ['컴포넌트, 블록, 템플릿', 'Next.js 템플릿 10개 중 하나를 고르고 블록 58개와 React 컴포넌트 230개로 화면을 구성합니다.'],
      ['원격 MCP와 3단계 검토', '명세와 색상을 확인하고 브라우저에서 배치와 동작을 테스트한 다음 스크린샷과 문구를 검토합니다.']
    ],
    rules: '인터랙티브 디자인 규칙 71개로 수정 전후를 비교하세요. 규칙 29개를 담은 오픈 소스 스킬',
    setup: '개발 도구별 연결 방법',
    intro: '공개 LayQ Skill은 파일 12개로 요청을 LayQ에 전달합니다. 범용 설치와 전용 플러그인 중 하나를 선택하세요.',
    generic: '범용 Skill', cursor: '~/.cursor/mcp.json의 mcpServers에 layq 항목을 추가하세요.', copilot: '연결 후 account를 호출하여 확인하세요.', headless: '헤드리스 환경', key: '계정 페이지에서 키를 받아 환경 변수 LAYQ_KEY에 설정하세요. 저장소에는 넣지 마세요.',
    compare: '같은 화면을 만드는 세 가지 방법',
    rows: [
      ['단계', '프롬프트만 사용', '정적 UI 라이브러리', 'LayQ + MCP'],
      ['디자인 기준', '현재 대화', '컴포넌트 기본값', '프로젝트 명세와 공유 토큰'],
      ['새 화면', '스타일 다시 설명', '직접 컨트롤 조립', '명세에 맞춰 템플릿과 컴포넌트 소스 선택'],
      ['검토', '대화로 조정', '체크리스트 직접 작성', '명세 대조, 동작 테스트, 스크린샷 검토']
    ],
    pricing: '요금 및 제공 범위', pricingNote: '웹사이트의 모든 컴포넌트, 블록, 플랜은 계정 없이 무료로 복사할 수 있으며, MCP 에이전트 연결도 한 번 로그인하면 모두 무료로 설치할 수 있습니다.', month: '/월', terms: '최신 요금 페이지 보기', faq: '자주 묻는 질문',
    questions: [
      ['기존 React 프로젝트에 적용할 수 있나요?', '네. 프로젝트 명세를 정하고 필요한 블록과 컴포넌트만 추가하세요. 템플릿부터 다시 시작할 필요가 없습니다.'],
      ['Skill과 MCP의 역할은 무엇인가요?', 'Skill은 설계와 구현, 검토 순서를 안내합니다. 에이전트는 MCP를 통해 LayQ의 컴포넌트와 규칙을 검색합니다.'],
      ['소스 코드는 어디에 저장되나요?', '프로젝트에 소스로 설치됩니다. 로컬에서 코드를 읽고 디자인 토큰으로 스타일을 조정할 수 있습니다.'],
      ['브라우저 없이 연결할 수 있나요?', 'LayQ Agents 페이지에서 키를 받아 에이전트 실행 환경에 LAYQ_KEY를 설정하세요.'],
      ['LayQ는 무료인가요?', '네. 웹사이트의 모든 컴포넌트, 블록, 플랜은 계정 없이 자유롭게 복사할 수 있으며, MCP 에이전트 연결도 한 번 로그인하면 모든 컴포넌트와 블록을 무료로 설치할 수 있습니다.']
    ]
  },
  es: {
    title: 'LayQ | Sistema de diseño para agentes de IA | Luffy Liu',
    type: 'Sistema de diseño · Agent Skill',
    headline: 'Tu agente de IA sigue tus reglas de diseño',
    description: 'Define la estructura, los colores y el movimiento en LayQ. Claude Code, Codex y Cursor usan esas reglas para crear y revisar interfaces en React.',
    note: 'Copia el código fuente o conecta tu agente por MCP remoto.',
    explore: 'Explorar LayQ', visit: 'Visitar layq.dev', all: 'Proyectos', guide: 'Guía de conexión',
    motion: 'Cambiar la curva de aceleración', stage: 'Demostración de microinteracciones de LayQ',
    architecture: 'Del diseño a la revisión',
    features: [
      ['Especificaciones y tokens de diseño', 'Guarda las decisiones de estructura, interacción y movimiento en specs/ y las variables de color y espaciado en design-tokens.css.'],
      ['Componentes, bloques y plantillas', 'Elige una de las 10 plantillas de Next.js y combina 58 bloques y 230 componentes de React para crear tus pantallas.'],
      ['MCP remoto y auditoría en tres fases', 'Verifica las reglas y los colores, prueba el diseño y la interacción en el navegador y revisa las capturas y los textos.']
    ],
    rules: 'Compara el antes y el después con 71 reglas interactivas. Hay otras 29 reglas de código abierto en',
    setup: 'Conecta tu agente de programación',
    intro: 'Los 12 archivos públicos de LayQ Skill envían las solicitudes al servicio de LayQ. Elige la instalación universal o el complemento de tu editor.',
    generic: 'Skill universal', cursor: 'Añade la entrada layq a mcpServers en ~/.cursor/mcp.json.', copilot: 'Ejecuta account para comprobar la conexión.', headless: 'Sin navegador', key: 'Obtén la clave en tu cuenta y usa la variable de entorno LAYQ_KEY. No la guardes en el repositorio.',
    compare: 'Tres formas de crear una interfaz',
    rows: [
      ['Fase', 'Solo instrucciones', 'Biblioteca estática', 'LayQ + MCP'],
      ['Diseño', 'Conversación actual', 'Estilos por defecto', 'Especificaciones y tokens compartidos'],
      ['Otra pantalla', 'Volver a describir el estilo', 'Combinar controles a mano', 'Elegir plantillas, bloques y código según las reglas'],
      ['Revisión', 'Ajustar en cada ronda', 'Definir una lista de control', 'Verificar reglas, probar interacciones y revisar capturas']
    ],
    pricing: 'Precio y acceso', pricingNote: 'Todo en la web es gratis sin cuenta. Conectar tu agente por MCP también es gratis: inicia sesión una vez para instalar todos los componentes y bloques.', month: '/mes', terms: 'Ver página de precios', faq: 'Preguntas frecuentes',
    questions: [
      ['¿Puedo usar un proyecto de React existente?', 'Sí. Define las especificaciones y añade solo los bloques o componentes necesarios. Empezar con una plantilla es opcional.'],
      ['¿Cómo se complementan Skill y MCP?', 'La Skill guía el diseño, la implementación y la revisión. Por MCP, el agente consulta los componentes y reglas de LayQ.'],
      ['¿Dónde se guarda el código?', 'Los componentes se instalan como código fuente en tu proyecto. Puedes leerlo en local y ajustar los estilos con tokens.'],
      ['¿Puedo conectarme sin navegador?', 'Obtén una clave en la página Agents de LayQ y configura LAYQ_KEY en el entorno del agente.'],
      ['¿LayQ es gratis?', 'Sí. En la web puedes copiar libremente todos los componentes, bloques y planos sin cuenta. Con MCP, basta con iniciar sesión una vez para instalar todo gratis.']
    ]
  }
};

const layqBrandSvg = `<span class="work-bento-icon layq-brand-icon" aria-hidden="true">
  <svg viewBox="0 0 48 48" width="48" height="48" fill="none">
    <defs>
      <linearGradient id="layqBg" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#0e2246"/>
        <stop offset="100%" stop-color="#071022"/>
      </linearGradient>
      <linearGradient id="layqArc" x1="12" y1="12" x2="38" y2="36" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#38bdf8"/>
        <stop offset="55%" stop-color="#2dd4bf"/>
        <stop offset="100%" stop-color="#f97316"/>
      </linearGradient>
    </defs>
    <rect width="48" height="48" rx="11" fill="url(#layqBg)"/>
    <rect x="11" y="13" width="14" height="19" rx="4" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.6"/>
    <rect x="17" y="16" width="14" height="19" rx="4" fill="rgba(45,212,191,0.18)" stroke="#2dd4bf" stroke-width="1.6"/>
    <path d="M23 19h9a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4h-9a4 4 0 0 1-4-4v-9a4 4 0 0 1 4-4Z" fill="#0b1830" stroke="url(#layqArc)" stroke-width="2"/>
    <path d="M25.5 24v6.5H31" stroke="#f8fafc" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="32.5" cy="24.5" r="2" fill="#38bdf8"/>
  </svg>
</span>`;

export function layqHomeCard(locale = 'zh-CN') {
  const c = layqCopy[locale] || layqCopy['zh-CN'];
  return `<article class="work-bento-card work-bento-featured layq-home">
  <div class="work-bento-body">
    <div class="work-bento-head">
      ${layqBrandSvg}
      <div class="work-bento-title-wrap">
        <span class="work-bento-type"><span class="tnum">01</span> · ${esc(c.type)}</span>
        <h3><a class="work-card-primary-hit" href="${layqPath(locale)}">LayQ</a></h3>
      </div>
    </div>
    <p class="work-bento-summary work-bento-summary-featured" title="${esc(c.description)}">${esc(c.description)}</p>
    <div class="work-meta"><span>230 React UI</span><span>58 Blocks</span><span>10 Next.js</span><span>MCP</span></div>
    <p class="work-data-note">${esc(c.note)}</p>
    <div class="work-bento-links">
      <a class="work-link-primary" href="${layqPath(locale)}"><span>${esc(c.explore)}</span>${iconArrowRight()}</a>
      <a class="work-link-secondary" href="${layqUrl}" target="_blank" rel="noreferrer"><span>layq.dev</span>${iconArrowUpRight()}</a>
      <a class="work-link-secondary" href="${layqSkillRepo}" target="_blank" rel="noreferrer"><span>GitHub Skill</span>${iconArrowUpRight()}</a>
    </div>
  </div>
  <div class="work-bento-stage layq-bento-stage" data-layq-stage data-layq-mode="motion" role="region" aria-label="${esc(c.stage)}">
    <div class="layq-stage-grid" aria-hidden="true"></div>

    <div class="layq-seg-wrap">
      <div class="layq-seg-control" role="tablist" aria-label="LayQ preview modes">
        <span class="layq-seg-thumb" aria-hidden="true"></span>
        <button class="layq-seg-btn" type="button" role="tab" aria-selected="true" data-layq-tab="motion">Motion</button>
        <button class="layq-seg-btn" type="button" role="tab" aria-selected="false" data-layq-tab="components">Components</button>
        <button class="layq-seg-btn" type="button" role="tab" aria-selected="false" data-layq-tab="skill">AI Skill</button>
      </div>
    </div>

    <div class="layq-fan-deck">
      <div class="layq-deck-card layq-deck-card--left">
        <div class="layq-card-top">
          <span class="layq-dot layq-dot--teal"></span>
          <span class="layq-card-label">SPRING</span>
        </div>
        <button class="layq-mini-toggle" type="button" role="switch" aria-checked="true" aria-label="Toggle spring motion" data-layq-toggle>
          <span class="layq-mini-toggle-knob"></span>
        </button>
        <svg class="layq-spring-wave" viewBox="0 0 112 34" width="112" height="34" fill="none" aria-hidden="true">
          <path d="M2 27 C 14 27, 18 5, 31 5 C 42 5, 46 21, 58 17 C 69 13, 75 18, 86 16 C 95 15, 102 16, 110 16" stroke="url(#layqWaveGrad)" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="31" cy="5" r="3.2" fill="#38bdf8"/>
          <circle cx="86" cy="16" r="2.6" fill="#2dd4bf"/>
          <defs>
            <linearGradient id="layqWaveGrad" x1="2" y1="16" x2="110" y2="16" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#2563eb"/>
              <stop offset="50%" stop-color="#38bdf8"/>
              <stop offset="100%" stop-color="#2dd4bf"/>
            </linearGradient>
          </defs>
        </svg>
        <div class="layq-card-foot"><span class="tnum">60 fps</span><span>k=320</span></div>
      </div>

      <div class="layq-deck-card layq-deck-card--center">
        <div class="layq-card-sheen" aria-hidden="true"></div>
        <div class="layq-card-top">
          <span class="layq-live-badge"><i aria-hidden="true"></i>LAYQ · UI</span>
          <span class="layq-tier-pill">React</span>
        </div>
        <div class="layq-metric-row">
          <strong class="layq-metric-num tnum">230</strong>
          <span class="layq-metric-sub">UI Components</span>
        </div>
        <div class="layq-eq-bars" aria-hidden="true">
          <span style="--bar-h:52%;--bar-d:0s"></span>
          <span style="--bar-h:88%;--bar-d:0.14s"></span>
          <span style="--bar-h:66%;--bar-d:0.28s"></span>
          <span style="--bar-h:96%;--bar-d:0.42s"></span>
          <span style="--bar-h:74%;--bar-d:0.56s"></span>
          <span style="--bar-h:58%;--bar-d:0.70s"></span>
          <span style="--bar-h:84%;--bar-d:0.84s"></span>
        </div>
        <div class="layq-center-cta">
          <span class="layq-cta-dot" aria-hidden="true"></span>
          <span>Spring · Hover · Gesture</span>
        </div>
      </div>

      <div class="layq-deck-card layq-deck-card--right">
        <div class="layq-card-top">
          <span class="layq-dot layq-dot--blue"></span>
          <span class="layq-card-label">TOKENS</span>
        </div>
        <div class="layq-swatches" aria-hidden="true">
          <span style="--sw:#1d4ed8"></span>
          <span style="--sw:#38bdf8"></span>
          <span style="--sw:#2dd4bf"></span>
          <span style="--sw:#f97316"></span>
        </div>
        <div class="layq-slider-track" aria-hidden="true">
          <span class="layq-slider-fill"></span>
          <span class="layq-slider-thumb"></span>
        </div>
        <div class="layq-card-foot"><span>Zero AI Cliché</span><span class="tnum">TSX</span></div>
      </div>
    </div>

    <div class="layq-skill-dock">
      <button class="layq-skill-pill" type="button" data-layq-copy data-copy-text="${skillInstall}">
        <span class="layq-skill-pulse" aria-hidden="true"></span>
        <code class="layq-skill-cmd">${skillInstall}</code>
        <span class="layq-skill-state" data-state="idle">
          <span class="layq-skill-idle">
            <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.6"/><path d="M3.5 10.5h-1a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v1"/></svg>
            <span>Copy</span>
          </span>
          <span class="layq-skill-ready">
            <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 8.4 6.4 11.6 12.8 4.8"/></svg>
            <span>Ready</span>
          </span>
        </span>
      </button>
    </div>
  </div>
</article>`;
}

function layqGraph(locale, c) {
  const url = SITE_URL + layqPath(locale);
  const crumbs = { '@id': url + '#breadcrumbs' };
  const skill = { '@id': layqSkillRepo + '#skill' };
  return { '@context': 'https://schema.org', '@graph': [
    {
      '@type': 'WebPage', '@id': url + '#webpage', url, name: c.title,
      description: c.description, inLanguage: locale, author: personRef,
      mainEntity: { '@id': LAYQ_LD['@id'] }, mentions: skill, breadcrumb: crumbs
    },
    LAYQ_LD,
    {
      '@type': 'SoftwareSourceCode', ...skill, name: 'LayQ Skill', url: layqSkillRepo,
      codeRepository: layqSkillRepo, author: personRef, creator: personRef
    },
    {
      '@type': 'BreadcrumbList', ...crumbs, itemListElement: [
        { '@type': 'ListItem', position: 1, name: c.all, item: SITE_URL + prefix(locale) + '/#work' },
        { '@type': 'ListItem', position: 2, name: 'LayQ', item: url }
      ]
    },
    faqPageLd(c.questions, url, locale),
    PERSON_LD
  ] };
}

// Draw and play the same cubic Bézier: the plot spans 400 × 160 SVG units.
function easingPreview(c) {
  const curves = [
    ['Smooth', 0.65, 0, 0.35, 1],
    ['Swift', 0.16, 1, 0.3, 1],
    ['Spring', 0.35, 1.25, 0.55, 1.1]
  ];
  return `<div class="lq-stage" role="group" aria-label="${esc(c.motion)}">
    <div class="lq-switch">${curves.map(([label], i) =>
      `<label><input type="radio" name="easing" value="${label}"${i === 0 ? ' checked' : ''}><span>${label}</span></label>`).join('')}
    </div>
    ${curves.map(([label, x1, y1, x2, y2]) => {
      const a = `${400 * x1} ${160 - 160 * y1}`;
      const b = `${400 * x2} ${160 - 160 * y2}`;
      const curve = `M0 160 C${a} ${b} 400 0`;
      const timing = `cubic-bezier(${x1}, ${y1}, ${x2}, ${y2})`;
      return `<div class="lq-preview" data-easing="${label}" style="--easing:${timing}">
        <svg viewBox="-12 -56 424 236" aria-hidden="true" fill="none">
          <defs>
            <linearGradient id="area${label}" x2="0" y2="1">
              <stop stop-color="#0ea5e9" stop-opacity=".25"/><stop offset="1" stop-color="#0ea5e9" stop-opacity=".02"/>
            </linearGradient>
            <linearGradient id="ink${label}">
              <stop stop-color="#0284c7"/><stop offset=".5" stop-color="#0ea5e9"/><stop offset="1" stop-color="#14b8a6"/>
            </linearGradient>
          </defs>
          <path d="M0 0H400M0 40H400M0 80H400M0 120H400M0 160H400M0 0V160M100 0V160M200 0V160M300 0V160M400 0V160" stroke="currentColor" opacity=".14"/>
          <path d="${curve} V160 Z" fill="url(#area${label})"/>
          <path d="M0 160 L${a} M400 0 L${b}" stroke="currentColor" stroke-dasharray="5 5" opacity=".6"/>
          <path d="${curve}" stroke="url(#ink${label})" stroke-width="4" stroke-linecap="round"/>
          <g fill="var(--lq-panel)" stroke="currentColor" stroke-width="2.5">
            <circle transform="translate(${a})" r="5"/><circle transform="translate(${b})" r="5"/>
          </g>
          <circle cy="160" r="6" fill="#0284c7"/><circle cx="400" r="6" fill="#14b8a6"/>
        </svg>
        <div class="lq-track" aria-hidden="true"></div>
        <code>${timing}</code>
      </div>`;
    }).join('')}
  </div>`;
}

function installGuide(c) {
  const client = (name, code, hint = '') => `<div class="lq-client">
    <div><h3>${esc(name)}</h3>${hint ? `<p>${esc(hint)}</p>` : ''}</div>
    <div class="code-terminal">
      <pre><code>${esc(code)}</code></pre>
      <button class="code-copy-btn" type="button" aria-live="polite" data-pagefind-ignore>Copy</button>
    </div>
  </div>`;
  return `<section id="install"><h2>${esc(c.setup)}</h2><p>${esc(c.intro)}</p>
    ${client(c.generic, skillInstall)}
    ${client('Claude Code · Marketplace', '/plugin marketplace add CarGod/layq-skill')}
    ${client('Claude Code · Plugin', '/plugin install layq@layq')}
    ${client('Claude Code · MCP (CLI)', 'claude mcp add --transport http layq --scope user https://layq.dev/mcp')}
    ${client('Codex', `codex plugin marketplace add CarGod/layq-skill
codex plugin add layq@layq
codex mcp add layq --url https://layq.dev/mcp`)}
    ${client('Cursor', `{ "mcpServers": { "layq": { "url": "https://layq.dev/mcp" } } }`, c.cursor)}
    ${client('GitHub Copilot', `copilot plugin marketplace add CarGod/layq-skill
copilot plugin install layq@layq`, c.copilot)}
    <div class="lq-client"><h3>${esc(c.headless)}</h3>
      <div><p>${esc(c.key)}</p>${link(layqUrl + '/en/agents/', 'layq.dev/en/agents/')}</div>
    </div>
  </section>`;
}

function link(url, label, cls = '') {
  return `<a class="lq-link ${cls}" href="${url}" target="_blank" rel="noreferrer">${esc(label)}${iconArrowUpRight()}</a>`;
}

export function renderLayq({ locale, head, header, footer }) {
  const c = layqCopy[locale];
  const primary = link(layqUrl, c.visit, 'lq-primary');
  const [headings, ...rows] = c.rows;
  return `<!doctype html>
<html lang="${locale}">
<head>${head}
  ${ldScript(layqGraph(locale, c))}
  <link rel="stylesheet" href="/assets/css/layq.css">
</head>
<body class="layq-page">
${header}
<main class="lq-main" id="main" data-pagefind-body>
  <nav class="lq-crumb"><a href="${prefix(locale)}/#work">${iconArrowLeft()}${esc(c.all)}</a> / LayQ</nav>
  <section class="lq-hero">
    <div>
      <h1><span>${layqBrandSvg}LayQ</span>${esc(c.headline)}</h1>
      <p>${esc(c.description)}</p>
      <div class="lq-actions">${primary}
        <a class="lq-link lq-guide" href="#install">${esc(c.guide)}${iconArrowDown()}</a>
        ${link(layqSkillRepo, 'GitHub Skill')}
      </div>
    </div>
    ${easingPreview(c)}
  </section>
  <section>
    <h2>${esc(c.architecture)}</h2>
    <div class="lq-features">${c.features.map(([title, detail]) =>
      `<div><h3>${esc(title)}</h3><p>${esc(detail)}</p></div>`).join('')}</div>
    <p>${esc(c.rules)} ${link('https://github.com/CarGod/ai-ui-design-skills', 'AI UI Design Skills')}</p>
  </section>
  ${installGuide(c)}
  <section>
    <h2 id="lq-comparison">${esc(c.compare)}</h2>
    <table aria-labelledby="lq-comparison">
      <thead><tr>${headings.map(title => `<th scope="col">${esc(title)}</th>`).join('')}</tr></thead>
      <tbody>${rows.map(([name, ...cells]) => `<tr><th scope="row">${esc(name)}</th>${cells.map((text,i) =>
        `<td data-label="${esc(headings[i + 1])}">${esc(text)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>
  </section>
  <section>
    <h2>${esc(c.pricing)}</h2>
    <dl class="lq-plans">${LAYQ_LD.offers.map(offer =>
      `<div><dt>${offer.name}</dt><dd>$${offer.price}${offer.priceSpecification ? `<small>${esc(c.month)}</small>` : ''}</dd></div>`).join('')}</dl>
    <p>${esc(c.pricingNote)}</p>
    ${link(`${layqUrl}/${locale === 'zh-CN' || locale === 'zh-TW' ? 'zh-CN' : locale === 'ja' || locale === 'es' ? locale : 'en'}/pricing/`, c.terms)}
  </section>
  <section id="faq">
    <h2>${esc(c.faq)}</h2>
    ${c.questions.map(([q,a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}
  </section>
  <div class="lq-actions">${primary}${link(layqSkillRepo, 'GitHub Skill')}</div>
</main>
${footer}
</body>
</html>`;
}
