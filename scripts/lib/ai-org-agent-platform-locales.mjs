export const localeData = {
  "zh-CN": {
    fileLocale: "zh-cn",
    cover: {
      brand: "刘路飞 · ESSAY",
      title: "如何构建AI型组织的底层Agent平台？",
      description: "现代编辑风几何封面：左侧为文章标题，右侧以四层解耦平台架构与双闭环轨道徽章展现底层 Agent 底座。",
      lines: ["如何构建AI型组织的", "底层Agent平台？"],
      subtitle: "大模型做大脑 · 原子技能做手脚 · 工作流做路径",
      meta: "2026.12 · AGENT PLATFORM",
      titleSize: 52,
      titleY: 238,
      lineHeight: 82,
      subY: 394,
      subSize: 21.5
    },
    diagram01: {
      indexTag: "01 / SYSTEM ARCHITECTURE",
      titleMeta: "企业级 AI 组织底层 Agent 平台全景四层架构",
      title: "企业级 AI 组织底层 Agent 平台全景四层架构",
      subtitle: "网关守底线、应用管协作、执行中枢做决策与进化、基础服务沉资产，同步清晰区分一期与二期边界",
      phase1Legend: "一期必做 (MVP)",
      phase2Legend: "二期演进 (治理进化)",
      p2Badge: "二期",
      layer1: {
        num: "LAYER 01",
        name: "网关层",
        sub: "流量与安全底线",
        cards: [
          { title: "鉴权", pills: ["身份识别", "权限控制"] },
          { title: "流量控制", pills: ["请求分发", "频次限流", "异常重试", "过载熔断"] },
          { title: "输入输出安全检测", pills: ["注入与恶意诱导拦截", "双层内容合规审校"] }
        ]
      },
      layer2: {
        num: "LAYER 02",
        name: "应用层",
        sub: "编排与工程协作",
        topCards: [
          { title: "会话管理", pills: ["长期会话", "临时会话", "记忆管理", "参数配置"] },
          {
            title: "版本与协作",
            row1: [
              { text: "版本管理", p2: true },
              { text: "多人协作", p2: true },
              { text: "参数配置", p2: false }
            ],
            row2: { text: "应用级 A/B 测试（ABT 灰度对照）", p2: true }
          },
          {
            title: "批量测试与评估",
            pills: [
              { text: "单条测试", p2: false },
              { text: "批量测试", p2: false },
              { text: "动态打分", p2: true }
            ]
          }
        ],
        promptLabel: "提示工程",
        promptGroups: [
          { heading: "Prompt 编写", pills: ["Prompt 模板", "智能 Prompt"] },
          { heading: "提示词择优", pills: ["提示词 ABT", "批量效果对比"] },
          { heading: "动态占位符", pills: ["系统占位符", "自定义占位符"] }
        ]
      },
      layer3: {
        num: "LAYER 03",
        name: "执行中枢",
        sub: "类人核心引擎",
        forward: [
          { title: "感知模块 · 多模态信息输入", pills: ["文本", "图片", "音频", "视频"], bar: "多模态统一转译与信息集成" },
          { title: "决策模块 · 意图分析与技能选型", pills: ["MCP 分析器 / 选择器", "技能表 + 动态权重"], bar: "制定工作计划与动态工作流" },
          { title: "执行模块 · 工作流引擎", pills: ["调度", "追踪", "检查", "缓存"], bar: "稳定执行与结构化输出" }
        ],
        reverse: [
          { title: "自我纠正引擎", pills: ["历史总结", "根因分析", "策略修正", "ABT 验证"] },
          { title: "反馈强化引擎（支持人工介入）", pills: ["用户反馈", "人工纠偏", "权重修改", "路径变更"] }
        ]
      },
      layer4: {
        num: "LAYER 04",
        name: "基础服务",
        sub: "资产与工程底座",
        topStrip: [
          { text: "统一 SDK", p2: false },
          { text: "频次控制", p2: false },
          { text: "日志服务", p2: false },
          { text: "容灾兜底", p2: false },
          { text: "成本管理", p2: true }
        ],
        libs: [
          { title: "模型库", line1: "统一接入 · 模型管理 · 版本控制", line2: "参数限制 · 配额管理" },
          { title: "知识库", line1: "分片 · 打标 · 语义扩展", line2: "向量化 · 存储 · 混合召回" },
          { title: "插件库（原子技能）", line1: "代码执行 · 文件解析 · 多媒体感知", line2: "接口调用 · 无限扩展" }
        ],
        storageLabel: "持久化存储",
        storagePills: ["关系型数据库", "向量数据库", "对象存储 (OSS)"],
        secLabel: "安全防护",
        secPills: ["权限控制", "全链路追踪", "检查器", "拦截器"]
      },
      footer: "分层解耦 + 分期推进：一期以「安全网关 + 核心执行中枢 + 共享资产库」跑通高频业务，二期平滑接入协作治理与自进化双闭环"
    },
    diagram02: {
      indexTag: "02 / GATEWAY & SAFETY PIPELINE",
      titleMeta: "企业级安全防线：网关流控与输入输出双层检测链路",
      title: "企业级安全防线：网关流控与输入 / 输出双层检测链路",
      subtitle: "任何请求进入 AI 应用前后，均需完整穿过鉴权、限流熔断、输入防注入与输出双保险合规审校",
      happyPathLabel: "正常放行主链路 · HAPPY PATH",
      fallbackLabel: "风控拦截、熔断降级与安全兜底通道 · GUARDRAILS & FALLBACK",
      steps: [
        { num: "01", title: "身份鉴权", bullets: ["校验调用方身份", "核验接口访问权限", "拦截未授权来源"], edge: "不通过", fbTitle: "异常访问阻断", fb1: "直接拒绝非法请求", fb2: "记录审计告警日志" },
        { num: "02", title: "流量控制", bullets: ["长度与频次控流", "智能分发与重试", "过载自动熔断"], edge: "超载/异常", fbTitle: "防雪崩降级提示", fb1: "高频异常风控拦截", fb2: "服务过载返回错误提示" },
        { num: "03", title: "输入安全检测", bullets: ["轻量大模型语义检测", "识别 Prompt 注入", "拦截恶意角色诱导"], edge: "不通过", fbTitle: "拒绝响应 + 风险标记", fb1: "拦截违规引导指令", fb2: "标记风险用户纳入监控" },
        { num: "04", title: "AI 应用执行", bullets: ["进入执行中枢", "感知 · 决策 · 调技能", "生成业务候选回复"], edge: "受控执行", fbTitle: "全链路审计追踪", fb1: "受控沙盒与配额隔离", fb2: "工具调用全量留痕" },
        { num: "05", title: "输出双层审校", bullets: ["① 大模型语义违规复检", "② 权威第三方合规接口", "双重通过方予放行"], edge: "不通过", fbTitle: "命中敏感：安全兜底", fb1: "拦截原始违规回复", fb2: "返回统一默认兜底话术" },
        { num: "06", title: "合规交付回流", bullets: ["返回最终安全结果", "采集用户交互反馈", "触发后台进化评估"], edge: "异步回流", fbTitle: "反馈闭环沉淀", fb1: "优质/异常样本入库", fb2: "驱动权重与路径优化" }
      ],
      footer: "安全底线一期必须拉满：输入侧防 Prompt 注入并标记高危账号，输出侧叠加「大模型复检 + 权威第三方合规检测」双保险兜底"
    },
    diagram03: {
      indexTag: "03 / EXECUTION HUB & EVOLUTION LOOP",
      titleMeta: "执行中枢：类人化三步执行与自我纠正加反馈强化双闭环",
      title: "执行中枢：类人化三步执行与「自我纠正 + 反馈强化」双闭环",
      subtitle: "正向链路模拟人类“感知 → 决策 → 执行”，反向链路以权重调优、自动化 ABT 与人工把关持续进化",
      forwardLabel: "正向执行主链路 · 类人工作流映射",
      forwardNote: "确定性流程支持静态编排 · 开放场景支持按权重动态决策",
      forwardCards: [
        { num: "01", title: "感知模块", sub: "识别多模态信息并统一归一化", grid: ["文本 / 文档", "图片 / 截图", "语音 / 通话", "视频 / 录屏"], bar: "调用解析服务 → 整合结构化上下文" },
        { num: "02", title: "决策模块（大脑中枢）", sub: "分析意图、按权重选技能并生成工作计划", grid: ["① 分析用户意图", "② 盘点数据与能力", "③ 校验应用技能表", "④ MCP 按权重选型"], bar: "动态生成可执行工作流（工作计划）" },
        { num: "03", title: "执行模块", sub: "按工作流循环调技能并全程自查", grid: ["提取技能参数", "调度底层原子技能", "进度检查与追踪", "缓存与异常重试"], bar: "汇总结果 → 规范结构化输出" },
        { num: "04", title: "交付与反馈", sub: "经网关安全放行并收集业务反馈", list: ["网关双层合规复检放行", "采集显性 / 隐性用户反馈"], bar: "回流样本至进化闭环 ↓" }
      ],
      returnPill: "↑ 更新决策权重 / 固化最优路径",
      dropPill: "反馈样本驱动复盘 ↓",
      reverseLabel: "反向进化闭环 · 自我纠正 + 反馈强化",
      reverseNote: "顺时针闭环流转（自右向左回馈决策层）",
      reverseCards: [
        { num: "E4", title: "固化最优 / 降权弃用", badge: "优胜劣汰", bullets: ["真实反馈达标 → 正式固化修改", "表现不及预期 → 逐步降权弃用", "反哺决策层技能权重与路径"] },
        { num: "E3", title: "自动化 A/B 测试验真", badge: "小流量验证", bullets: ["自评更优 → 回传决策层发 ABT", "线上对比 A/B 真实用户反馈", "杜绝纸面调优导致的线上劣化"] },
        { num: "E2", title: "调权改路与沙盒重跑", badge: "策略修正", bullets: ["调整决策层技能权重或路径", "沙盒重新执行并二次自动评分", "若得分更差 → 立即回退重新归因"] },
        { num: "E1", title: "自动打分与根因定位", badge: "自我诊断", bullets: ["比对感知输入与最终输出匹配度", "逐环节排查工作流中间输入输出", "精准定位意图、选型或参数偏差"] }
      ],
      hitlBadge: "Human-in-the-Loop",
      hitlText: "人工介入把关闸门：业务专家随时可审核 AI 的自我纠正提案是否合理，直接手动修改技能权重、变更路径或叫停高风险调整",
      footer: "核心飞轮：AI 负责不知疲倦地归因、试错与自动化 A/B 验真，人类专家守住业务常识与最终裁决权"
    },
    diagram04: {
      indexTag: "04 / ATOMIC SKILLS & ORG EXPANSION",
      titleMeta: "一套底座赋能全公司：原子化技能解耦与跨岗位复用模型",
      title: "一套底座赋能全公司：原子化技能解耦与跨岗位复用模型",
      subtitle: "严守「最小颗粒度 + 统一 JSON 契约 + 版本兼容」三大工程铁律，靠扩展技能横向生长出全组织 AI 岗位",
      leftTitle: "为什么技能必须「最小颗粒度」解耦？",
      leftSub: "技能只做单一原子动作，绝不夹带业务流程编排",
      antiBadge: "× 耦合反例",
      antiTitle: "把业务流程打包成一个黑盒技能（如“未成年人退款”）",
      antiLines: ["内部硬编码「先退款 → 再封号」逻辑：其他仅需退款或仅需风控的场景完全无法复用；", "业务顺序一调整，研发必须改底层技能代码重新发版。"],
      goodBadge: "✓ 原子正解",
      goodTitle: "拆分为单一职责原子技能，执行顺序交由工作流自由编排",
      atomicSkills: ["原路退款", "账号风控", "语音外呼", "凭证核验", "转接人工"],
      laws: ["① RESTful 只增不改+版本化", "② 原子单一职责无业务逻辑", "③ 出入参统一标准 JSON 结构"],
      rightTitle: "实战闭环：复杂客诉全自动编排示例",
      rightSub: "以支付争议 / 未成年人误消费退款为例，串联多模态核验、语音外呼与人工兜底",
      flowSteps: [
        { num: "01", title: "定时巡检建档", l1: "定时扫描未解决投诉单", l2: "拉取关联账号并落库" },
        { num: "02", title: "合规时间窗触发", l1: "等待至白天合适时段", l2: "避免深夜外呼打扰用户" },
        { num: "03", title: "语音多轮沟通", l1: "外呼核实投诉诉求", l2: "循环交互直至达成共识" },
        { num: "06", title: "回访 / 失败转人工", l1: "成功：语音关怀通知到账", l2: "失败：立刻转人工接管" },
        { num: "05", title: "余额校验与退款", l1: "核对余额与退款比例", l2: "调用原路退款原子技能" },
        { num: "04", title: "多模态凭证核验", l1: "自动解析身份证明", l2: "比对消费截图与账单" }
      ],
      bottomTitle: "横向复用：一套底层 Agent 平台，靠扩展技能长出全组织 AI 岗位",
      depts: [
        { title: "智能客服与客诉", badge: "首发 · 提效 80%", pills: ["多模态受理", "语音外呼", "凭证核验", "自动退款"] },
        { title: "运营与增长团队", badge: "横向复用", pills: ["数据巡检", "异动归因", "内容质检", "活动复盘"] },
        { title: "研发与运维团队", badge: "横向复用", pills: ["日志排障", "告警诊断", "变更核验", "知识检索"] },
        { title: "财务 / 法务 / HR", badge: "横向复用", pills: ["票据 OCR", "合同初审", "合规比对", "流程审批"] }
      ],
      baseTitle: "统一组织级 Agent 底座",
      basePills: ["大模型 = 大脑（统一推理与规划）", "原子技能库 = 手脚（标准 JSON 无限插拔）", "工作流 = 执行路径（业务自由编排复用）"],
      footer: "当系统完成「大脑 + 手脚 + 路径」的类人化抽象，企业解决新问题不再重造轮子，而是为组织增添新技能"
    }
  },
  "zh-TW": {
    fileLocale: "zh-tw",
    cover: {
      brand: "劉路飛 · ESSAY",
      title: "如何構建AI型組織的底層Agent平台？",
      description: "現代編輯風幾何封面：左側為文章標題，右側以四層解耦平台架構與雙閉環軌道徽章展現底層 Agent 底座。",
      lines: ["如何構建AI型組織的", "底層Agent平台？"],
      subtitle: "大模型做大腦 · 原子技能做手腳 · 工作流程做路徑",
      meta: "2026.12 · AGENT PLATFORM",
      titleSize: 52,
      titleY: 238,
      lineHeight: 82,
      subY: 394,
      subSize: 21.5
    },
    diagram01: {
      indexTag: "01 / SYSTEM ARCHITECTURE",
      titleMeta: "企業級 AI 組織底層 Agent 平台全景四層架構",
      title: "企業級 AI 組織底層 Agent 平台全景四層架構",
      subtitle: "閘道守底線、應用管協作、執行中樞做決策與進化、基礎服務沉資產，清楚劃分一期與二期邊界",
      phase1Legend: "一期必做 (MVP)",
      phase2Legend: "二期演進 (治理進化)",
      p2Badge: "二期",
      layer1: {
        num: "LAYER 01",
        name: "閘道層",
        sub: "流量與安全底線",
        cards: [
          { title: "鑑權", pills: ["身分識別", "權限控制"] },
          { title: "流量控制", pills: ["請求分發", "頻次限流", "異常重試", "過載熔斷"] },
          { title: "輸入輸出安全檢測", pills: ["注入與惡意誘導攔截", "雙層內容合規審校"] }
        ]
      },
      layer2: {
        num: "LAYER 02",
        name: "應用層",
        sub: "編排與工程協作",
        topCards: [
          { title: "會話管理", pills: ["長期會話", "臨時會話", "記憶管理", "參數配置"] },
          {
            title: "版本與協作",
            row1: [
              { text: "版本管理", p2: true },
              { text: "多人協作", p2: true },
              { text: "參數配置", p2: false }
            ],
            row2: { text: "應用級 A/B 測試（ABT 灰度對照）", p2: true }
          },
          {
            title: "批次測試與評估",
            pills: [
              { text: "單條測試", p2: false },
              { text: "批次測試", p2: false },
              { text: "動態打分", p2: true }
            ]
          }
        ],
        promptLabel: "提示工程",
        promptGroups: [
          { heading: "Prompt 編寫", pills: ["Prompt 模板", "智慧 Prompt"] },
          { heading: "提示詞擇優", pills: ["提示詞 ABT", "批次效果對比"] },
          { heading: "動態佔位符", pills: ["系統佔位符", "自訂佔位符"] }
        ]
      },
      layer3: {
        num: "LAYER 03",
        name: "執行中樞",
        sub: "類人核心引擎",
        forward: [
          { title: "感知模組 · 多模態資訊輸入", pills: ["文字", "圖片", "音訊", "影片"], bar: "多模態統一轉譯與資訊集成" },
          { title: "決策模組 · 意圖分析與技能選型", pills: ["MCP 分析器 / 選擇器", "技能表 + 動態權重"], bar: "制定工作計畫與動態工作流程" },
          { title: "執行模組 · 工作流程引擎", pills: ["調度", "追蹤", "檢查", "快取"], bar: "穩定執行與結構化輸出" }
        ],
        reverse: [
          { title: "自我糾正引擎", pills: ["歷史總結", "根因分析", "策略修正", "ABT 驗證"] },
          { title: "回饋強化引擎（支援人工介入）", pills: ["使用者回饋", "人工糾偏", "權重修改", "路徑變更"] }
        ]
      },
      layer4: {
        num: "LAYER 04",
        name: "基礎服務",
        sub: "資產與工程底座",
        topStrip: [
          { text: "統一 SDK", p2: false },
          { text: "頻次控制", p2: false },
          { text: "日誌服務", p2: false },
          { text: "容災兜底", p2: false },
          { text: "成本管理", p2: true }
        ],
        libs: [
          { title: "模型庫", line1: "統一接入 · 模型管理 · 版本控制", line2: "參數限制 · 配額管理" },
          { title: "知識庫", line1: "分片 · 打標 · 語義擴展", line2: "向量化 · 儲存 · 混合召回" },
          { title: "外掛庫（原子技能）", line1: "程式碼執行 · 檔案解析 · 多媒體感知", line2: "介面呼叫 · 無限擴展" }
        ],
        storageLabel: "持久化儲存",
        storagePills: ["關聯式資料庫", "向量資料庫", "物件儲存 (OSS)"],
        secLabel: "安全防護",
        secPills: ["權限控制", "全鏈路追蹤", "檢查器", "攔截器"]
      },
      footer: "分層解耦 + 分期推進：一期以「安全閘道 + 核心執行中樞 + 共享資產庫」跑通高頻業務，二期平滑接入協作治理與自進化雙閉環"
    },
    diagram02: {
      indexTag: "02 / GATEWAY & SAFETY PIPELINE",
      titleMeta: "企業級安全防線：閘道流控與輸入輸出雙層檢測鏈路",
      title: "企業級安全防線：閘道流控與輸入 / 輸出雙層檢測鏈路",
      subtitle: "任何請求進入 AI 應用前後，均須完整穿過鑑權、限流熔斷、輸入防注入與輸出雙保險合規審校",
      happyPathLabel: "正常放行主鏈路 · HAPPY PATH",
      fallbackLabel: "風控攔截、熔斷降級與安全兜底通道 · GUARDRAILS & FALLBACK",
      steps: [
        { num: "01", title: "身分鑑權", bullets: ["校驗呼叫方身分", "核驗介面存取權限", "攔截未授權來源"], edge: "不通過", fbTitle: "異常存取阻斷", fb1: "直接拒絕非法請求", fb2: "記錄稽核告警日誌" },
        { num: "02", title: "流量控制", bullets: ["長度與頻次控流", "智慧分發與重試", "過載自動熔斷"], edge: "超載/異常", fbTitle: "防雪崩降級提示", fb1: "高頻異常風控攔截", fb2: "服務過載回傳錯誤提示" },
        { num: "03", title: "輸入安全檢測", bullets: ["輕量大模型語義檢測", "識別 Prompt 注入", "攔截惡意角色誘導"], edge: "不通過", fbTitle: "拒絕回應 + 風險標記", fb1: "攔截違規引導指令", fb2: "標記風險帳號納入監控" },
        { num: "04", title: "AI 應用執行", bullets: ["進入執行中樞", "感知 · 決策 · 調技能", "生成業務候選回覆"], edge: "受控執行", fbTitle: "全鏈路稽核追蹤", fb1: "受控沙盒與配額隔離", fb2: "工具呼叫全量留痕" },
        { num: "05", title: "輸出雙層審校", bullets: ["① 大模型語義違規複檢", "② 權威第三方合規介面", "雙重通過方予放行"], edge: "不通過", fbTitle: "命中敏感：安全兜底", fb1: "攔截原始違規回覆", fb2: "回傳統一預設兜底話術" },
        { num: "06", title: "合規交付回流", bullets: ["回傳最終安全結果", "採集使用者互動回饋", "觸發後台進化評估"], edge: "非同步回流", fbTitle: "回饋閉環沉澱", fb1: "優質/異常樣本入庫", fb2: "驅動權重與路徑優化" }
      ],
      footer: "安全底線一期必須拉滿：輸入側防 Prompt 注入並標記高危帳號，輸出側疊加「大模型複檢 + 權威第三方合規檢測」雙保險兜底"
    },
    diagram03: {
      indexTag: "03 / EXECUTION HUB & EVOLUTION LOOP",
      titleMeta: "執行中樞：類人化三步執行與自我糾正加回饋強化雙閉環",
      title: "執行中樞：類人化三步執行與「自我糾正 + 回饋強化」雙閉環",
      subtitle: "正向鏈路模擬人類「感知 → 決策 → 執行」，反向鏈路以權重調優、自動化 ABT 與人工把關持續進化",
      forwardLabel: "正向執行主鏈路 · 類人工作流程映射",
      forwardNote: "確定性流程支援靜態編排 · 開放情境支援依權重動態決策",
      forwardCards: [
        { num: "01", title: "感知模組", sub: "識別多模態資訊並統一歸一化", grid: ["文字 / 文件", "圖片 / 截圖", "語音 / 通話", "影片 / 錄影"], bar: "呼叫解析服務 → 整合結構化上下文" },
        { num: "02", title: "決策模組（大腦中樞）", sub: "分析意圖、依權重選技能並生成工作計畫", grid: ["① 分析使用者意圖", "② 盤點資料與能力", "③ 校驗應用技能表", "④ MCP 依權重選型"], bar: "動態生成可執行工作流程（工作計畫）" },
        { num: "03", title: "執行模組", sub: "按工作流程循環調技能並全程自查", grid: ["提取技能參數", "調度底層原子技能", "進度檢查與追蹤", "快取與異常重試"], bar: "彙總結果 → 規範結構化輸出" },
        { num: "04", title: "交付與回饋", sub: "經閘道安全放行並收集業務回饋", list: ["閘道雙層合規複檢放行", "採集顯性 / 隱性使用者回饋"], bar: "回流樣本至進化閉環 ↓" }
      ],
      returnPill: "↑ 更新決策權重 / 固化最優路徑",
      dropPill: "回饋樣本驅動復盤 ↓",
      reverseLabel: "反向進化閉環 · 自我糾正 + 回饋強化",
      reverseNote: "順時針閉環流轉（由右向左回饋決策層）",
      reverseCards: [
        { num: "E4", title: "固化最優 / 降權棄用", badge: "優勝劣汰", bullets: ["真實回饋達標 → 正式固化修改", "表現不及預期 → 逐步降權棄用", "反哺決策層技能權重與路徑"] },
        { num: "E3", title: "自動化 A/B 測試驗真", badge: "小流量驗證", bullets: ["自評更優 → 回傳決策層發 ABT", "線上對比 A/B 真實使用者回饋", "杜絕紙面調優導致的線上劣化"] },
        { num: "E2", title: "調權改路與沙盒重跑", badge: "策略修正", bullets: ["調整決策層技能權重或路徑", "沙盒重新執行並二次自動評分", "若得分更差 → 立即回退重新歸因"] },
        { num: "E1", title: "自動打分與根因定位", badge: "自我診斷", bullets: ["比對感知輸入與最終輸出匹配度", "逐環節排查工作流程中間輸入輸出", "精準定位意圖、選型或參數偏差"] }
      ],
      hitlBadge: "Human-in-the-Loop",
      hitlText: "人工介入把關閘門：業務專家隨時可審核 AI 的自我糾正提案是否合理，直接手動修改技能權重、變更路徑或叫停高風險調整",
      footer: "核心飛輪：AI 負責不知疲倦地歸因、試錯與自動化 A/B 驗真，人類專家守住業務常識與最終裁決權"
    },
    diagram04: {
      indexTag: "04 / ATOMIC SKILLS & ORG EXPANSION",
      titleMeta: "一套底座賦能全公司：原子化技能解耦與跨崗位複用模型",
      title: "一套底座賦能全公司：原子化技能解耦與跨崗位複用模型",
      subtitle: "嚴守「最小顆粒度 + 統一 JSON 契約 + 版本相容」三大工程鐵律，靠擴展技能橫向長出全組織 AI 崗位",
      leftTitle: "為什麼技能必須「最小顆粒度」解耦？",
      leftSub: "技能只做單一原子動作，絕不夾帶業務流程編排",
      antiBadge: "× 耦合反例",
      antiTitle: "把業務流程打包成一個黑盒技能（如「未成年人退款」）",
      antiLines: ["內部硬編碼「先退款 → 再封鎖」邏輯：其他僅需退款或僅需風控的情境完全無法複用；", "業務順序一調整，研發必須改底層技能程式碼重新發版。"],
      goodBadge: "✓ 原子正解",
      goodTitle: "拆分為單一職責原子技能，執行順序交由工作流程自由編排",
      atomicSkills: ["原路退款", "帳號風控", "語音外撥", "憑證核驗", "轉接人工"],
      laws: ["① RESTful 只增不改+版本化", "② 原子單一職責無業務邏輯", "③ 出入參統一標準 JSON 結構"],
      rightTitle: "實戰閉環：複雜客訴全自動編排示例",
      rightSub: "以支付爭議 / 未成年人誤消費退款為例，串聯多模態核驗、語音外撥與人工兜底",
      flowSteps: [
        { num: "01", title: "定時巡檢建檔", l1: "定時掃描未解決投訴單", l2: "拉取關聯帳號並落庫" },
        { num: "02", title: "合規時間窗觸發", l1: "等待至白天合適時段", l2: "避免深夜外撥打擾使用者" },
        { num: "03", title: "語音多輪溝通", l1: "外撥核實投訴訴求", l2: "循環互動直至達成共識" },
        { num: "06", title: "回訪 / 失敗轉人工", l1: "成功：語音關懷通知到帳", l2: "失敗：立刻轉人工接管" },
        { num: "05", title: "餘額校驗與退款", l1: "核對餘額與退款比例", l2: "呼叫原路退款原子技能" },
        { num: "04", title: "多模態憑證核驗", l1: "自動解析身分證明", l2: "比對消費截圖與帳單" }
      ],
      bottomTitle: "橫向複用：一套底層 Agent 平台，靠擴展技能長出全組織 AI 崗位",
      depts: [
        { title: "智慧客服與客訴", badge: "首發 · 提效 80%", pills: ["多模態受理", "語音外撥", "憑證核驗", "自動退款"] },
        { title: "營運與成長團隊", badge: "橫向複用", pills: ["資料巡檢", "異動歸因", "內容質檢", "活動復盤"] },
        { title: "研發與維運團隊", badge: "橫向複用", pills: ["日誌排障", "告警診斷", "變更核驗", "知識檢索"] },
        { title: "財務 / 法務 / HR", badge: "橫向複用", pills: ["票據 OCR", "合約初審", "合規比對", "流程簽核"] }
      ],
      baseTitle: "統一組織級 Agent 底座",
      basePills: ["大模型 = 大腦（統一推理與規劃）", "原子技能庫 = 手腳（標準 JSON 無限插拔）", "工作流程 = 執行路徑（業務自由編排複用）"],
      footer: "當系統完成「大腦 + 手腳 + 路徑」的類人化抽象，企業解決新問題不再重造輪子，而是為組織增添新技能"
    }
  },
  en: {
    fileLocale: "en",
    cover: {
      brand: "LUFFY LIU · ESSAY",
      title: "How to Build the Agent Platform Behind an AI-Native Organization?",
      description: "Modern editorial geometric cover with the title on the left and a four-layer decoupled platform diagram encircled by dual evolution orbits on the right.",
      lines: ["How to Build the", "Agent Platform Behind", "an AI-Native Org?"],
      subtitle: "LLM Brain · Atomic Skills · Workflow Paths",
      meta: "2026.12 · AGENT PLATFORM",
      titleSize: 48,
      titleY: 204,
      lineHeight: 66,
      subY: 410,
      subSize: 21
    },
    diagram01: {
      indexTag: "01 / SYSTEM ARCHITECTURE",
      titleMeta: "Four-layer enterprise Agent platform architecture with Phase 1 and Phase 2 scope",
      title: "Enterprise Agent Platform: Four-Layer Decoupled Architecture",
      subtitle: "Gateway guards safety, App layer runs collaboration, Execution Hub drives decisions & evolution, Foundation shares assets",
      phase1Legend: "Phase 1 (MVP)",
      phase2Legend: "Phase 2 (Scale & Evolution)",
      p2Badge: "P2",
      layer1: {
        num: "LAYER 01",
        name: "Gateway",
        sub: "Traffic & Safety Floor",
        cards: [
          { title: "Auth & Access", pills: ["Identity Check", "RBAC / Scope"] },
          { title: "Traffic Control", pills: ["Routing", "Rate Limit", "Retries", "Breaker"] },
          { title: "I/O Safety Guardrails", pills: ["Prompt-Injection Filter", "Dual Compliance Review"] }
        ]
      },
      layer2: {
        num: "LAYER 02",
        name: "App Layer",
        sub: "Workbench & Ops",
        topCards: [
          { title: "Session Mgmt", pills: ["Long-Term", "Ephemeral", "Memory", "Params"] },
          {
            title: "Versions & Collab",
            row1: [
              { text: "Versioning", p2: true },
              { text: "Team Collab", p2: true },
              { text: "Config", p2: false }
            ],
            row2: { text: "App-Level A/B Testing (Canary ABT)", p2: true }
          },
          {
            title: "Batch Eval & QA",
            pills: [
              { text: "Single Debug", p2: false },
              { text: "Batch Suite", p2: false },
              { text: "Auto Score", p2: true }
            ]
          }
        ],
        promptLabel: "Prompting",
        promptGroups: [
          { heading: "Authoring", pills: ["Templates", "AI Assist"] },
          { heading: "Optimization", pills: ["Prompt ABT", "Batch Diff"] },
          { heading: "Placeholders", pills: ["System Vars", "Custom Vars"] }
        ]
      },
      layer3: {
        num: "LAYER 03",
        name: "Exec Hub",
        sub: "Human-Like Engine",
        forward: [
          { title: "Perception · Multimodal Ingress", pills: ["Text", "Image", "Audio", "Video"], bar: "Unified Multimodal Parsing & Context" },
          { title: "Decision · Intent & Skill Selection", pills: ["MCP Analyzer / Selector", "Skill Table + Weights"], bar: "Dynamic Workflow Planning" },
          { title: "Execution · Workflow Runtime", pills: ["Schedule", "Trace", "Check", "Cache"], bar: "Resilient Execution & JSON Output" }
        ],
        reverse: [
          { title: "Self-Correction Engine", pills: ["Summarize", "Root Cause", "Patch", "ABT Check"] },
          { title: "Feedback Reinforcement (HITL)", pills: ["Feedback", "Human Fix", "Reweight", "Reroute"] }
        ]
      },
      layer4: {
        num: "LAYER 04",
        name: "Foundation",
        sub: "Shared Assets",
        topStrip: [
          { text: "Unified SDK", p2: false },
          { text: "Quota Limits", p2: false },
          { text: "Central Logs", p2: false },
          { text: "DR Fallback", p2: false },
          { text: "Cost Governance", p2: true }
        ],
        libs: [
          { title: "Model Registry", line1: "Multi-LLM · Routing · Versions", line2: "Param Caps · Quota Control" },
          { title: "Knowledge Base", line1: "Chunking · Tagging · Expansion", line2: "Embeddings · Hybrid RAG" },
          { title: "Plugin Registry (Atomic Skills)", line1: "Code Exec · File Parse · Media", line2: "System APIs · Extensible" }
        ],
        storageLabel: "Persistence",
        storagePills: ["Relational DB", "Vector DB", "Object Store"],
        secLabel: "Security",
        secPills: ["Fine-Grained Auth", "Full Trace", "Validators", "Interceptors"]
      },
      footer: "Decoupled & phased: ship Gateway + Core Hub + Shared Assets safely in Phase 1; add collaboration & dual evolution in Phase 2"
    },
    diagram02: {
      indexTag: "02 / GATEWAY & SAFETY PIPELINE",
      titleMeta: "Enterprise safety line: gateway traffic controls and dual I/O safety checks",
      title: "Enterprise Safety Line: Gateway Controls & Dual I/O Verification",
      subtitle: "Every request passes identity checks, rate/circuit guards, injection defense, and dual output compliance review",
      happyPathLabel: "MAIN EXECUTION PATH · HAPPY PATH",
      fallbackLabel: "RISK INTERCEPTION, CIRCUIT BREAKING & FALLBACK LANE · GUARDRAILS & FALLBACK",
      steps: [
        { num: "01", title: "Auth & Scope", bullets: ["Verify caller identity", "Check API permissions", "Block unknown traffic"], edge: "Denied", fbTitle: "Block Unauthorized", fb1: "Reject invalid callers", fb2: "Write audit alert log" },
        { num: "02", title: "Traffic Guard", bullets: ["Length & rate limits", "Smart routing & retry", "Auto circuit breaker"], edge: "Overload", fbTitle: "Graceful Shedding", fb1: "Throttle burst abuse", fb2: "Return safe busy hint" },
        { num: "03", title: "Input Safety", bullets: ["Fast LLM risk check", "Spot prompt injection", "Block role hijacking"], edge: "Blocked", fbTitle: "Refuse + Risk Tag", fb1: "Stop adversarial input", fb2: "Flag account to watch" },
        { num: "04", title: "Agent Runtime", bullets: ["Enter Execution Hub", "Perceive · Plan · Act", "Draft candidate reply"], edge: "Scoped", fbTitle: "End-to-End Trace", fb1: "Sandbox & quota cap", fb2: "Audit every tool call" },
        { num: "05", title: "Dual Output QA", bullets: ["① LLM policy review", "② 3rd-party safety API", "Pass both to release"], edge: "Flagged", fbTitle: "Safe Fallback Copy", fb1: "Drop non-compliant text", fb2: "Return approved notice" },
        { num: "06", title: "Safe Delivery", bullets: ["Send verified answer", "Collect user signals", "Feed evolution queue"], edge: "Async", fbTitle: "Feedback Storage", fb1: "Archive pass/fail cases", fb2: "Drive weight updates" }
      ],
      footer: "Ship 100% of safety in Phase 1: block prompt injections on ingress and pair LLM review + 3rd-party compliance on egress"
    },
    diagram03: {
      indexTag: "03 / EXECUTION HUB & EVOLUTION LOOP",
      titleMeta: "Execution hub: human-like forward flow and dual self-correction and feedback loops",
      title: "Execution Hub: Forward Flow & Dual Self-Evolution Loops",
      subtitle: "Forward flow mirrors human Perceive → Decide → Execute; reverse loops evolve via weights, auto-ABT, and human review",
      forwardLabel: "FORWARD EXECUTION PATH · HUMAN-LIKE WORKFLOW",
      forwardNote: "Static workflows for deterministic flows · Dynamic weights for open tasks",
      forwardCards: [
        { num: "01", title: "Perception", sub: "Normalize multimodal inputs cleanly", grid: ["Text / Docs", "Screenshots", "Voice / Calls", "Video Clips"], bar: "Parse Media → Unified Text Context" },
        { num: "02", title: "Decision (Brain)", sub: "Analyze intent, pick weighted skills, plan", grid: ["① Parse Intent", "② Map Data Needs", "③ Check Skill List", "④ MCP Reweight"], bar: "Assemble Executable Workflow Plan" },
        { num: "03", title: "Execution", sub: "Invoke atomic skills & verify state", grid: ["Extract Params", "Call Atomic Skills", "State & Tracing", "Cache & Retries"], bar: "Aggregate → Structured JSON Output" },
        { num: "04", title: "Deliver & Signal", sub: "Release via gateway & collect signals", list: ["Dual compliance egress check", "Capture explicit & implicit feedback"], bar: "Feed Samples to Evolution Loop ↓" }
      ],
      returnPill: "↑ Update Skill Weights & Lock Best Paths",
      dropPill: "Real Feedback Triggers Review ↓",
      reverseLabel: "REVERSE LOOP · SELF-CORRECTION + REINFORCEMENT",
      reverseNote: "Clockwise cycle feeding validated wins back into Decision",
      reverseCards: [
        { num: "E4", title: "Lock Win / Downweight", badge: "Selection", bullets: ["Real metrics improve → commit", "Below bar → lower weight", "Feed winning paths to Brain"] },
        { num: "E3", title: "Auto A/B Verification", badge: "Canary ABT", bullets: ["Better score → run live ABT", "Compare real user outcomes", "Prevent offline overfitting"] },
        { num: "E2", title: "Reweight & Sandbox", badge: "Patching", bullets: ["Tune skill weights or route", "Replay & re-score in sandbox", "Worse score → instant rollback"] },
        { num: "E1", title: "Auto Score & Diagnose", badge: "Diagnosis", bullets: ["Match output vs. raw input", "Trace every intermediate hop", "Pinpoint intent or skill drift"] }
      ],
      hitlBadge: "Human-in-the-Loop",
      hitlText: "Human Review Gate: Domain experts inspect AI root-cause proposals anytime, override skill weights, lock routes, or halt risky edits",
      footer: "Core flywheel: AI tirelessly diagnoses, replays, and runs A/B tests; human experts guard business sense and final approval"
    },
    diagram04: {
      indexTag: "04 / ATOMIC SKILLS & ORG EXPANSION",
      titleMeta: "One foundation for the whole company: atomic skill decoupling and horizontal reuse",
      title: "One Foundation, Whole-Company Reuse: Atomic Skills Model",
      subtitle: "Three laws—minimum granularity, uniform JSON envelopes, backward compatibility—turn one base into company-wide AI roles",
      leftTitle: "Why Skills Must Be Strictly Atomic",
      leftSub: "One skill does one atomic action—never embed business workflows",
      antiBadge: "× Coupled Anti-Pattern",
      antiTitle: "Bundling workflow logic into one black-box skill (e.g. minor_refund)",
      antiLines: ["Hardcodes “refund → ban account”: unusable when another team needs refund-only or ban-first;", "Any policy tweak forces engineers to rewrite and redeploy the underlying skill."],
      goodBadge: "✓ Atomic Pattern",
      goodTitle: "Split into single-purpose atomic skills; let workflows compose order",
      atomicSkills: ["Refund API", "Risk Ban", "Voice Call", "ID Verify", "Human Handoff"],
      laws: ["① Versioned RESTful Contracts", "② Atomic Action, Zero Biz Logic", "③ Unified JSON Envelope"],
      rightTitle: "Real Loop: Automated Complex Dispute Closure",
      rightSub: "Payment / minor-purchase dispute combining multimodal checks, voice calls & safe fallback",
      flowSteps: [
        { num: "01", title: "Scheduled Sweep", l1: "Scan open dispute tickets", l2: "Fetch account context & store" },
        { num: "02", title: "Compliant Window", l1: "Wait for daytime outreach", l2: "Never call users late at night" },
        { num: "03", title: "Multi-Turn Voice", l1: "Place AI call to verify ask", l2: "Loop context until agreed" },
        { num: "06", title: "Notify / Escalate", l1: "Success: confirm payout", l2: "Failure: instant human handoff" },
        { num: "05", title: "Balance & Refund", l1: "Verify balance & ratio", l2: "Invoke atomic refund skill" },
        { num: "04", title: "Multimodal Check", l1: "Parse ID & guardian docs", l2: "Match screenshots vs. ledger" }
      ],
      bottomTitle: "Horizontal Expansion: Grow Company-Wide AI Roles by Adding Atomic Skills",
      depts: [
        { title: "Support & Disputes", badge: "First · 80% Saved", pills: ["Multimodal Intake", "Voice Call", "ID Verify", "Auto Refund"] },
        { title: "Ops & Growth", badge: "Reused", pills: ["Metric Sweep", "Attribution", "Content QA", "Campaign Post"] },
        { title: "Eng & SRE", badge: "Reused", pills: ["Log Triage", "Alert Diag", "Change Check", "Docs Search"] },
        { title: "Finance / Legal / HR", badge: "Reused", pills: ["Invoice OCR", "Contract Diff", "Policy Check", "Approvals"] }
      ],
      baseTitle: "Unified Org Agent Base",
      basePills: ["LLM = Brain (Unified Reasoning)", "Atomic Skills = Hands (Plug-in JSON)", "Workflows = Paths (Free Composition)"],
      footer: "With Brain + Hands + Paths abstracted cleanly, solving new business problems means adding skills—not rebuilding platforms"
    }
  },
  ja: {
    fileLocale: "ja",
    cover: {
      brand: "LUFFY LIU · ESSAY",
      title: "AI型組織を支える基盤Agentプラットフォームをどう構築するか？",
      description: "モダンな幾何学エディトリアルカバー。左側にタイトル、右側に四層分離プラットフォームと二重進化軌道の幾何学図形を配置。",
      lines: ["AI型組織を支える", "基盤Agentプラットフォームを", "どう構築するか？"],
      subtitle: "LLM が頭脳 · 原子スキルが手足 · ワークフローが経路",
      meta: "2026.12 · AGENT PLATFORM",
      titleSize: 40,
      titleY: 210,
      lineHeight: 62,
      subY: 406,
      subSize: 19.5
    },
    diagram01: {
      indexTag: "01 / SYSTEM ARCHITECTURE",
      titleMeta: "企業向け AI 組織の基盤 Agent プラットフォーム四層アーキテクチャ",
      title: "企業向け AI 組織の基盤 Agent プラットフォーム四層構造",
      subtitle: "ゲートウェイで安全を守り、アプリ層で協働、実行ハブで判断・進化、基盤サービスで資産を共有",
      phase1Legend: "第1期必須 (MVP)",
      phase2Legend: "第2期進化 (統治・自進化)",
      p2Badge: "2期",
      layer1: {
        num: "LAYER 01",
        name: "ゲートウェイ",
        sub: "流量と安全底線",
        cards: [
          { title: "認証・認可", pills: ["本人識別", "権限制御"] },
          { title: "トラフィック制御", pills: ["振り分け", "レート制限", "リトライ", "過負荷遮断"] },
          { title: "入出力安全検査", pills: ["インジェクション遮断", "二重コンプライアンス審査"] }
        ]
      },
      layer2: {
        num: "LAYER 02",
        name: "アプリ層",
        sub: "編排と開発協働",
        topCards: [
          { title: "セッション管理", pills: ["長期会話", "一時会話", "記憶管理", "設定管理"] },
          {
            title: "版管理と協働",
            row1: [
              { text: "版管理", p2: true },
              { text: "共同編集", p2: true },
              { text: "設定管理", p2: false }
            ],
            row2: { text: "アプリ単位 A/B テスト（ABT カナリア比較）", p2: true }
          },
          {
            title: "バッチ試験・評価",
            pills: [
              { text: "単発試験", p2: false },
              { text: "バッチ試験", p2: false },
              { text: "動的採点", p2: true }
            ]
          }
        ],
        promptLabel: "プロンプト",
        promptGroups: [
          { heading: "作成支援", pills: ["テンプレート", "AI 補助作成"] },
          { heading: "比較最適化", pills: ["プロンプト ABT", "バッチ比較"] },
          { heading: "動的変数", pills: ["システム変数", "独自変数"] }
        ]
      },
      layer3: {
        num: "LAYER 03",
        name: "実行ハブ",
        sub: "人間型中核エンジン",
        forward: [
          { title: "知覚 · マルチモーダル入力", pills: ["文章", "画像", "音声", "動画"], bar: "マルチモーダル統合と文脈正規化" },
          { title: "意思決定 · 意図とスキル選定", pills: ["MCP 分析 / 選択器", "スキル表 + 動的权重"], bar: "実行計画と動的ワークフロー生成" },
          { title: "実行 · ワークフローエンジン", pills: ["制御", "追跡", "検査", "キャッシュ"], bar: "堅牢な実行と構造化出力" }
        ],
        reverse: [
          { title: "自己修正エンジン", pills: ["履歴要約", "原因分析", "方針修正", "ABT 検証"] },
          { title: "フィードバック強化（人手介入対応）", pills: ["実評価", "人手補正", "重み更新", "経路変更"] }
        ]
      },
      layer4: {
        num: "LAYER 04",
        name: "基盤サービス",
        sub: "共有資産と土台",
        topStrip: [
          { text: "統一 SDK", p2: false },
          { text: "頻度制御", p2: false },
          { text: "全量ログ", p2: false },
          { text: "障害対策", p2: false },
          { text: "コスト管理", p2: true }
        ],
        libs: [
          { title: "モデル庫", line1: "統一接続 · モデル管理 · 版管理", line2: "引数制限 · クォータ制御" },
          { title: "ナレッジ庫", line1: "分割 · タグ付け · 意味拡張", line2: "ベクトル化 · 検索統合" },
          { title: "プラグイン庫（原子スキル）", line1: "コード実行 · 解析 · 音声画像", line2: "API 連携 · 無限拡張" }
        ],
        storageLabel: "永続化",
        storagePills: ["RDB", "ベクトル DB", "オブジェクト保存"],
        secLabel: "安全防御",
        secPills: ["権限管理", "全経路追跡", "検査器", "遮断器"]
      },
      footer: "層分離＋段階導入：第1期は安全ゲートウェイ＋実行ハブ＋共有資産で実務突破、第2期に協働統治と自己進化を拡張"
    },
    diagram02: {
      indexTag: "02 / GATEWAY & SAFETY PIPELINE",
      titleMeta: "企業向け安全防衛線：ゲートウェイ流量制御と入出力二重検査",
      title: "企業向け安全防衛線：ゲートウェイ制御と入出力二重検査",
      subtitle: "全リクエストは認証、流量・遮断制御、入力インジェクション防御、出力二重コンプライアンス審査を通過",
      happyPathLabel: "正常通過ルート · HAPPY PATH",
      fallbackLabel: "リスク遮断・過負荷縮退・安全フォールバック経路 · GUARDRAILS & FALLBACK",
      steps: [
        { num: "01", title: "認証・認可", bullets: ["呼び出し元を検証", "API 権限を確認", "不正アクセス遮断"], edge: "拒否", fbTitle: "不正アクセス遮断", fb1: "未承認要求を即拒否", fb2: "監査アラートを記録" },
        { num: "02", title: "流量制御", bullets: ["入力長・頻度制限", "最適振分・再試行", "過負荷で自動遮断"], edge: "過負荷", fbTitle: "連鎖障害の防止", fb1: "高頻度異常を制限", fb2: "安全な混雑案内を返却" },
        { num: "03", title: "入力安全検査", bullets: ["軽量 LLM 意味判定", "インジェクション検知", "悪意ある誘導を遮断"], edge: "遮断", fbTitle: "応答拒否＋リスク印", fb1: "違反誘導を即時停止", fb2: "監視対象アカウント登録" },
        { num: "04", title: "AI アプリ実行", bullets: ["実行ハブへ投入", "知覚・決定・実行", "候補応答を生成"], edge: "制御実行", fbTitle: "全経路監査トレース", fb1: "サンドボックスと枠隔離", fb2: "全ツール呼出を記録" },
        { num: "05", title: "出力二重審査", bullets: ["① LLM 意味違反再検", "② 公認第三者安全 API", "両通過のみ公開"], edge: "違反検知", fbTitle: "安全フォールバック", fb1: "違反候補を即時遮断", fb2: "定型安全メッセージを返却" },
        { num: "06", title: "安全交付・還流", bullets: ["検証済み結果を返却", "ユーザー評価を収集", "進化ループへ送出"], edge: "非同期", fbTitle: "評価サンプル蓄積", fb1: "良否事例を自動格納", fb2: "重みと経路を継続改善" }
      ],
      footer: "安全底線は第1期から妥協ゼロ：入力でインジェクションを止め、出力で LLM 再検＋第三者安全 API を二重適用"
    },
    diagram03: {
      indexTag: "03 / EXECUTION HUB & EVOLUTION LOOP",
      titleMeta: "実行ハブ：知覚・意思決定・実行の主経路と自己修正／フィードバック強化双ループ",
      title: "実行ハブ：三段実行と「自己修正＋フィードバック強化」双ループ",
      subtitle: "順方向で「知覚 → 意思決定 → 実行」を担い、逆方向で重み調整・自動 ABT・人手審査により進化",
      forwardLabel: "順方向の主経路 · 人間の仕事の流れを写像",
      forwardNote: "確定手順は静的編排 · 開放課題は重み付き動的判断",
      forwardCards: [
        { num: "01", title: "知覚モジュール", sub: "マルチモーダル情報を正規化", grid: ["文章 / 文書", "画像 / スクショ", "音声 / 通話", "動画 / 録画"], bar: "解析呼出 → 構造化文脈へ統合" },
        { num: "02", title: "意思決定（頭脳）", sub: "意図分析・重み選定・計画立案", grid: ["① 意図を分析", "② 必要データ整理", "③ 許可スキル確認", "④ MCP 重み選定"], bar: "実行可能ワークフローを動的生成" },
        { num: "03", title: "実行モジュール", sub: "手順通りに原子スキルを実行検証", grid: ["引数抽出", "原子スキル呼出", "進捗検査・追跡", "キャッシュ・再試行"], bar: "結果集約 → 標準構造化出力" },
        { num: "04", title: "交付と評価収集", sub: "ゲートウェイ審査後に反応収集", list: ["二重コンプライアンス通過", "明示・暗黙の評価を収集"], bar: "進化ループへサンプル還流 ↓" }
      ],
      returnPill: "↑ 決定重みを更新 / 最良経路を定着",
      dropPill: "実評価で振り返り ↓",
      reverseLabel: "逆方向ループ · 自己修正 ＋ 評価強化",
      reverseNote: "時計回りに検証結果を意思決定層へ還流",
      reverseCards: [
        { num: "E4", title: "定着 / 降格淘汰", badge: "適者生存", bullets: ["実測改善 → 変更を正式定着", "期待未満 → 重みを段階削減", "意思決定層の重みと経路を更新"] },
        { num: "E3", title: "自動 A/B テスト検証", badge: "小流量実証", bullets: ["自己評価向上 → ABT を自動起票", "実ユーザーの A/B 反応を比較", "机上調整による本番劣化を防止"] },
        { num: "E2", title: "重み調整・試走", badge: "方針修正", bullets: ["スキル重みや経路案を修正", "サンドボックス再実行し再採点", "低下時は即差し戻して再調査"] },
        { num: "E1", title: "自動採点・原因特定", badge: "自己診断", bullets: ["元入力と最終出力の整合を採点", "各工程の中間入出力を遡及検査", "意図・選定・引数のズレを特定"] }
      ],
      hitlBadge: "Human-in-the-Loop",
      hitlText: "人手審査ゲート：業務専門家が AI の原因分析と修正案を随時確認し、重みの手動修正・経路固定・高リスク変更停止が可能",
      footer: "進化のフライホイール：AI が休まず原因分析と A/B 検証を回し、人間の専門家が業務常識と最終裁定を守る"
    },
    diagram04: {
      indexTag: "04 / ATOMIC SKILLS & ORG EXPANSION",
      titleMeta: "一つの基盤で全社を支える：原子スキル分離と部門横断再利用モデル",
      title: "一つの基盤で全社展開：原子スキル分離と部門横断再利用",
      subtitle: "「最小粒度＋統一 JSON 契約＋後方互換」の三原則で、スキル追加だけで全社 AI 業務を広げる",
      leftTitle: "なぜスキルは「最小粒度」で分けるのか？",
      leftSub: "単一の原子動作に徹し、業務フローを混ぜない",
      antiBadge: "× 密結合例",
      antiTitle: "業務フローを一つの黒箱スキルに詰め込む（例：未成年返金）",
      antiLines: ["「返金→制限」を直書きすると、返金のみ・制限先行の案件で一切再利用不可。", "順序変更のたびに下層スキルの修正と再公開が必要になる。"],
      goodBadge: "✓ 原子化の正解",
      goodTitle: "単一責務の原子スキルに分解し、順序はワークフローで自由に組む",
      atomicSkills: ["原経路返金", "アカウント制限", "音声自動発信", "証跡照合", "人手引き継ぎ"],
      laws: ["① RESTful 後方互換＋版管理", "② 単一原子責務・業務非混入", "③ 統一標準 JSON エンベロープ"],
      rightTitle: "実戦例：高難度クレームの全自動完結フロー",
      rightSub: "決済紛争／未成年誤購入を例に、画像照合・音声架電・人手引き継ぎを連結",
      flowSteps: [
        { num: "01", title: "定期巡回・起票", l1: "未解決クレームを定期走査", l2: "関連アカウントを取得保存" },
        { num: "02", title: "適切時間帯待機", l1: "日中の許可時間帯まで待機", l2: "深夜架電の迷惑を防止" },
        { num: "03", title: "音声多ターン対話", l1: "AI 架電で要望を確認", l2: "合意まで文脈保持し対話" },
        { num: "06", title: "案内 / 異常転送", l1: "成功：着金と案内を連絡", l2: "失敗：即座に人手へ引き継ぎ" },
        { num: "05", title: "残高確認と返金", l1: "残高と返金比率を検算", l2: "原経路返金スキルを実行" },
        { num: "04", title: "マルチモーダル照合", l1: "身分証を自動解析検証", l2: "決済スクショと明細を照合" }
      ],
      bottomTitle: "横展開：一つの基盤 Agent プラットフォームにスキルを足して全社職種へ拡張",
      depts: [
        { title: "サポート・クレーム", badge: "先行 · 80%削減", pills: ["マルチモーダル", "音声発信", "証跡照合", "自動返金"] },
        { title: "運用・グロース", badge: "横展開", pills: ["日次データ巡回", "異常要因分析", "品質検査", "施策振り返り"] },
        { title: "開発・SRE", badge: "横展開", pills: ["ログ調査", "障害診断", "変更検証", "知識検索"] },
        { title: "経理 / 法務 / 人事", badge: "横展開", pills: ["請求書 OCR", "契約一次確認", "規約照合", "承認連携"] }
      ],
      baseTitle: "全社統一 Agent 基盤",
      basePills: ["LLM = 頭脳（統一推論・計画）", "原子スキル庫 = 手足（JSON 挿抜）", "ワークフロー = 経路（自由編排）"],
      footer: "「頭脳＋手足＋経路」を抽象化できれば、新課題のたびに基盤を作り直さず、組織へ新スキルを加えるだけで前進できる"
    }
  },
  ko: {
    fileLocale: "ko",
    cover: {
      brand: "LUFFY LIU · ESSAY",
      title: "AI형 조직의 기반 Agent 플랫폼은 어떻게 구축할까?",
      description: "모던 에디토리얼 기하학 커버. 왼쪽에 제목, 오른쪽에 4계층 분리 플랫폼과 이중 진화 궤도 기하학 도형을 배치했습니다.",
      lines: ["AI형 조직의 기반", "Agent 플랫폼은", "어떻게 구축할까?"],
      subtitle: "LLM은 두뇌 · 원자 스킬은 손발 · 워크플로는 경로",
      meta: "2026.12 · AGENT PLATFORM",
      titleSize: 48,
      titleY: 204,
      lineHeight: 68,
      subY: 412,
      subSize: 20.5
    },
    diagram01: {
      indexTag: "01 / SYSTEM ARCHITECTURE",
      titleMeta: "엔터프라이즈 AI 조직 기반 Agent 플랫폼 4계층 전체 아키텍처",
      title: "엔터프라이즈 AI 조직 기반 Agent 플랫폼 4계층 구조",
      subtitle: "게이트웨이는 보안, 앱 계층은 협업, 실행 허브는 결정·진화, 기반 서비스는 자산 공유로 1·2기 경계 명확화",
      phase1Legend: "1기 필수 (MVP)",
      phase2Legend: "2기 진화 (거버넌스·진화)",
      p2Badge: "2기",
      layer1: {
        num: "LAYER 01",
        name: "게이트웨이",
        sub: "트래픽·보안선",
        cards: [
          { title: "인증·인가", pills: ["신원 식별", "권한 통제"] },
          { title: "트래픽 제어", pills: ["요청 분배", "속도 제한", "자동 재시도", "과부하 차단"] },
          { title: "입출력 보안 검사", pills: ["인젝션·악성 유도 차단", "이중 콘텐츠 규정 검수"] }
        ]
      },
      layer2: {
        num: "LAYER 02",
        name: "애플리케이션",
        sub: "편집·엔지니어링 협업",
        topCards: [
          { title: "세션 관리", pills: ["장기 세션", "임시 세션", "기억 관리", "파라미터"] },
          {
            title: "버전과 협업",
            row1: [
              { text: "버전 관리", p2: true },
              { text: "다중 협업", p2: true },
              { text: "설정 관리", p2: false }
            ],
            row2: { text: "앱 단위 A/B 테스트 (ABT 카나리 비교)", p2: true }
          },
          {
            title: "배치 테스트·평가",
            pills: [
              { text: "단건 검증", p2: false },
              { text: "배치 검증", p2: false },
              { text: "동적 채점", p2: true }
            ]
          }
        ],
        promptLabel: "프롬프트",
        promptGroups: [
          { heading: "작성 도구", pills: ["템플릿", "AI 작성 보조"] },
          { heading: "비교 최적화", pills: ["프롬프트 ABT", "배치 비교"] },
          { heading: "동적 변수", pills: ["시스템 변수", "사용자 변수"] }
        ]
      },
      layer3: {
        num: "LAYER 03",
        name: "실행 허브",
        sub: "인간형 핵심 엔진",
        forward: [
          { title: "인지 · 멀티모달 입력", pills: ["텍스트", "이미지", "음성", "영상"], bar: "멀티모달 통합 변환 및 문맥 정규화" },
          { title: "의사결정 · 의도·스킬 선정", pills: ["MCP 분석 / 선택기", "스킬 목록 + 동적 가중치"], bar: "실행 계획 및 동적 워크플로 생성" },
          { title: "실행 · 워크플로 엔진", pills: ["스케줄", "추적", "검증", "캐싱"], bar: "안정적 실행 및 구조화 출력" }
        ],
        reverse: [
          { title: "자가 교정 엔진", pills: ["이력 요약", "원인 분석", "전략 수정", "ABT 검증"] },
          { title: "피드백 강화 (사람 개입 지원)", pills: ["실제 피드백", "사람 교정", "가중치 조정", "경로 변경"] }
        ]
      },
      layer4: {
        num: "LAYER 04",
        name: "기반 서비스",
        sub: "공유 자산·토대",
        topStrip: [
          { text: "통합 SDK", p2: false },
          { text: "빈도 제어", p2: false },
          { text: "전체 로그", p2: false },
          { text: "장애 폴백", p2: false },
          { text: "비용 관리", p2: true }
        ],
        libs: [
          { title: "모델 저장소", line1: "통합 연동 · 모델 관리 · 버전 제어", line2: "파라미터 제한 · 할당량 제어" },
          { title: "지식 저장소", line1: "분할 · 태깅 · 의미 확장", line2: "벡터화 · 저장 · 하이브리드 검색" },
          { title: "플러그인 (원자 스킬)", line1: "코드 실행 · 문서 파싱 · 멀티미디어", line2: "API 연동 · 무한 확장" }
        ],
        storageLabel: "영속 저장",
        storagePills: ["관계형 DB", "벡터 DB", "오브젝트 저장소"],
        secLabel: "보안 방호",
        secPills: ["권한 통제", "전 구간 추적", "검사기", "인터셉터"]
      },
      footer: "계층 분리 + 단계 추진: 1기에 보안 게이트웨이·실행 허브·공유 자산으로 실무 돌파, 2기에 협업 거버넌스와 자가 진화 확장"
    },
    diagram02: {
      indexTag: "02 / GATEWAY & SAFETY PIPELINE",
      titleMeta: "엔터프라이즈 보안 방어선: 게이트웨이 유량 제어와 입출력 이중 검사",
      title: "엔터프라이즈 보안 방어선: 게이트웨이 제어와 입출력 이중 검사",
      subtitle: "모든 요청은 인증, 유량·차단 제어, 입력 인젝션 방어, 출력 이중 컴플라이언스 검수를 모두 통과",
      happyPathLabel: "정상 통과 주 경로 · HAPPY PATH",
      fallbackLabel: "위험 차단 · 과부하 축소 · 안전 폴백 채널 · GUARDRAILS & FALLBACK",
      steps: [
        { num: "01", title: "신원 인증", bullets: ["호출자 신원 확인", "API 접근 권한 검증", "미인가 접근 차단"], edge: "미통과", fbTitle: "비정상 접근 차단", fb1: "불법 요청 즉시 거절", fb2: "감사 경고 로그 기록" },
        { num: "02", title: "트래픽 제어", bullets: ["길이·빈도 제어", "지능 분배·재시도", "과부하 자동 차단"], edge: "과부하", fbTitle: "연쇄 장애 방지", fb1: "고빈도 이상 차단", fb2: "안전한 지연 안내 반환" },
        { num: "03", title: "입력 보안 검사", bullets: ["경량 LLM 의미 검사", "프롬프트 인젝션 탐지", "악성 역할 유도 차단"], edge: "차단", fbTitle: "응답 거절 + 위험 표기", fb1: "위반 유도 즉시 중단", fb2: "위험 계정 모니터링 편입" },
        { num: "04", title: "AI 앱 실행", bullets: ["실행 허브 진입", "인지 · 결정 · 스킬 호출", "후보 답변 생성"], edge: "통제 실행", fbTitle: "전 구간 감사 추적", fb1: "샌드박스·할당량 격리", fb2: "모든 도구 호출 기록" },
        { num: "05", title: "출력 이중 검수", bullets: ["① LLM 의미 위반 재검", "② 공인 제3자 안전 API", "이중 통과 시만 방출"], edge: "위반 감지", fbTitle: "안전 폴백 문구", fb1: "원본 위반 응답 차단", fb2: "통일된 안전 문구 반환" },
        { num: "06", title: "안전 전달·환류", bullets: ["최종 안전 결과 반환", "사용자 반응 수집", "백그라운드 진화 평가"], edge: "비동기", fbTitle: "피드백 루프 축적", fb1: "우수/이상 샘플 적재", fb2: "가중치·경로 지속 최적화" }
      ],
      footer: "보안 마지노선은 1기부터 100% 확보: 입력 인젝션 방어 + 위험 표기, 출력은 LLM 재검과 제3자 안전 API 이중 적용"
    },
    diagram03: {
      indexTag: "03 / EXECUTION HUB & EVOLUTION LOOP",
      titleMeta: "실행 허브: 인간형 3단계 실행과 자가 교정 및 피드백 강화 이중 루프",
      title: "실행 허브: 인간형 3단계 실행과 ‘자가 교정 + 피드백 강화’ 이중 루프",
      subtitle: "순방향은 ‘인지 → 의사결정 → 실행’, 역방향은 가중치 조정·자동 ABT·사람 검토로 지속 진화",
      forwardLabel: "순방향 주 경로 · 인간형 업무 흐름 매핑",
      forwardNote: "확정 절차는 정적 편성 · 개방 과제는 가중치 기반 동적 결정",
      forwardCards: [
        { num: "01", title: "인지 모듈", sub: "멀티모달 정보를 구조화 정규화", grid: ["텍스트 / 문서", "이미지 / 캡처", "음성 / 통화", "영상 / 녹화"], bar: "파싱 호출 → 구조화 맥락 통합" },
        { num: "02", title: "의사결정 (두뇌)", sub: "의도 분석·가중치 스킬 선정·계획", grid: ["① 의도 분석", "② 데이터·역량 점검", "③ 스킬 목록 확인", "④ MCP 가중치 선정"], bar: "실행 가능한 워크플로 동적 생성" },
        { num: "03", title: "실행 모듈", sub: "워크플로별 원자 스킬 실행·자체 점검", grid: ["파라미터 추출", "원자 스킬 호출", "진행 점검·추적", "캐시·재시도"], bar: "결과 취합 → 표준 구조화 출력" },
        { num: "04", title: "전달과 피드백", sub: "게이트웨이 검수 후 현장 반응 수집", list: ["게이트웨이 이중 규정 검수 통과", "명시적·암묵적 사용자 반응 수집"], bar: "진화 루프로 샘플 환류 ↓" }
      ],
      returnPill: "↑ 결정 가중치 갱신 / 최적 경로 고정",
      dropPill: "실제 피드백이 자동 복기 구동 ↓",
      reverseLabel: "역방향 진화 루프 · 자가 교정 + 피드백 강화",
      reverseNote: "시계 방향 순환으로 검증 결과를 의사결정층에 환류",
      reverseCards: [
        { num: "E4", title: "최적 고정 / 하향 도태", badge: "적자생존", bullets: ["실제 지표 개선 → 변경 공식 고정", "기대 미달 → 점진 하향·도태", "의사결정층 가중치와 경로 환류"] },
        { num: "E3", title: "자동 A/B 테스트 검증", badge: "소량 실증", bullets: ["자체 점수 상승 → ABT 자동 발의", "실제 사용자 A/B 반응 대조", "탁상 튜닝으로 인한 품질 저하 방지"] },
        { num: "E2", title: "가중치 조정·샌드박스", badge: "전략 수정", bullets: ["스킬 가중치나 실행 경로 수정", "샌드박스 재실행 후 재채점", "점수 하락 시 즉시 롤백·재분석"] },
        { num: "E1", title: "자동 채점·원인 특정", badge: "자가 진단", bullets: ["원입력과 최종 출력 정합도 채점", "단계별 중간 입출력을 역추적", "의도·스킬·파라미터 오차 특정"] }
      ],
      hitlBadge: "Human-in-the-Loop",
      hitlText: "사람 개입 검토 게이트: 업무 전문가가 언제든 AI의 원인 분석과 수정 제안을 검토하고 가중치 수동 조정·경로 고정·고위험 변경 중단 가능",
      footer: "핵심 플라이휠: AI가 지치지 않고 진단·시뮬레이션·자동 ABT를 돌리고, 인간 전문가가 업무 상식과 최종 결정권을 지킨다"
    },
    diagram04: {
      indexTag: "04 / ATOMIC SKILLS & ORG EXPANSION",
      titleMeta: "하나의 기반이 전사를 지원: 원자 스킬 분리와 직무 횡단 재사용 모델",
      title: "하나의 기반으로 전사 확장: 원자 스킬 분리와 직무 횡단 재사용",
      subtitle: "‘최소 입도 + 통일 JSON 계약 + 하위 호환’ 3대 철칙으로 스킬만 늘려 전사 AI 직무를 확장",
      leftTitle: "왜 스킬은 반드시 ‘최소 입도’로 분리해야 할까?",
      leftSub: "스킬은 단일 원자 동작만 맡고 비즈니스 흐름을 섞지 않는다",
      antiBadge: "× 결합 실패 사례",
      antiTitle: "업무 흐름을 하나의 블랙박스 스킬로 묶음 (예: 미성년자 환불)",
      antiLines: ["‘선 환불 → 후 제한’ 하드코딩: 단독 환불이나 선 제한 업무에서 전혀 재사용 불가.", "순서가 바뀌면 개발자가 하부 스킬 코드를 고쳐 재배포해야 함."],
      goodBadge: "✓ 원자화 정답",
      goodTitle: "단일 책임 원자 스킬로 분해하고, 순서는 워크플로에서 자유 조합",
      atomicSkills: ["원결제 환불", "계정 리스크", "음성 발신", "증빙 검증", "상담원 이관"],
      laws: ["① RESTful 증분 추가+버전화", "② 단일 원자 책임·로직 분리", "③ 통일 표준 JSON 엔벨로프"],
      rightTitle: "실전 사례: 고난도 민원 전 자동 종결 흐름",
      rightSub: "결제 분쟁 / 미성년자 오결제 환불로 멀티모달 검증·음성 발신·사람 이관을 연결",
      flowSteps: [
        { num: "01", title: "정기 순찰·등록", l1: "미해결 민원 정기 스캔", l2: "연관 계정 조회 및 저장" },
        { num: "02", title: "규정 시간창 대기", l1: "주간 적합 시간대까지 대기", l2: "심야 발신 민원 방지" },
        { num: "03", title: "음성 다회차 소통", l1: "AI 발신으로 요구 확인", l2: "합의까지 맥락 유지 소통" },
        { num: "06", title: "안내 / 예외 이관", l1: "성공: 입금·배려 메시지 안내", l2: "실패: 즉시 상담원 이관" },
        { num: "05", title: "잔액 확인·환불", l1: "잔액·환불 비율 검산", l2: "원결제 환불 스킬 실행" },
        { num: "04", title: "멀티모달 검증", l1: "신분 증명 자동 파싱", l2: "결제 캡처와 청구서 대조" }
      ],
      bottomTitle: "가로 확장: 하나의 기반 Agent 플랫폼에 스킬을 더해 전사 직무로 확산",
      depts: [
        { title: "고객 지원·민원", badge: "선발 · 80% 절감", pills: ["멀티모달 접수", "음성 발신", "증빙 검증", "자동 환불"] },
        { title: "운영·그로스 팀", badge: "가로 재사용", pills: ["데이터 순찰", "이상 원인분석", "콘텐츠 검수", "캠페인 복기"] },
        { title: "개발·SRE 팀", badge: "가로 재사용", pills: ["로그 진단", "알림 분석", "변경 검증", "지식 검색"] },
        { title: "재무 / 법무 / HR", badge: "가로 재사용", pills: ["영수증 OCR", "계약 초심", "규정 대조", "결재 연동"] }
      ],
      baseTitle: "전사 통합 Agent 기반",
      basePills: ["LLM = 두뇌 (통합 추론·계획)", "원자 스킬 = 손발 (JSON 조립)", "워크플로 = 경로 (자유 편성)"],
      footer: "‘두뇌 + 손발 + 경로’ 추상화가 완성되면 새 문제마다 플랫폼을 다시 짓지 않고 조직에 새 스킬만 더하면 된다"
    }
  },
  es: {
    fileLocale: "es",
    cover: {
      brand: "LUFFY LIU · ESSAY",
      title: "¿Cómo construir la plataforma de Agents de una organización impulsada por IA?",
      description: "Portada editorial geométrica con el título a la izquierda y una plataforma desacoplada en cuatro capas rodeada de órbitas evolutivas a la derecha.",
      lines: ["¿Cómo construir la", "plataforma de Agents", "de tu organización?"],
      subtitle: "LLM como cerebro · Habilidades atómicas · Flujos",
      meta: "2026.12 · AGENT PLATFORM",
      titleSize: 48,
      titleY: 204,
      lineHeight: 66,
      subY: 410,
      subSize: 20.5
    },
    diagram01: {
      indexTag: "01 / SYSTEM ARCHITECTURE",
      titleMeta: "Arquitectura panorámica en cuatro capas de la plataforma empresarial de Agents",
      title: "Plataforma de Agents: Arquitectura en Cuatro Capas",
      subtitle: "Pasarela blinda seguridad, Aplicación coordina, Núcleo decide y evoluciona, Base comparte activos (Fase 1 y Fase 2)",
      phase1Legend: "Fase 1 (MVP)",
      phase2Legend: "Fase 2 (Escala y Evolución)",
      p2Badge: "F2",
      layer1: {
        num: "CAPA 01",
        name: "Pasarela",
        sub: "Tráfico y Seguridad",
        cards: [
          { title: "Autenticación", pills: ["Identidad", "Permisos RBAC"] },
          { title: "Control de Tráfico", pills: ["Enrutado", "Límite Tasa", "Reintentos", "Disyuntor"] },
          { title: "Seguridad E/S", pills: ["Filtro Inyección Prompt", "Doble Revisión Cumplimiento"] }
        ]
      },
      layer2: {
        num: "CAPA 02",
        name: "Aplicación",
        sub: "Mesa de Trabajo",
        topCards: [
          { title: "Sesiones", pills: ["Largo Plazo", "Temporal", "Memoria", "Parámetros"] },
          {
            title: "Versiones y Equipo",
            row1: [
              { text: "Versionado", p2: true },
              { text: "Multiusuario", p2: true },
              { text: "Config", p2: false }
            ],
            row2: { text: "Pruebas A/B de Aplicación (ABT Canario)", p2: true }
          },
          {
            title: "Pruebas por Lotes",
            pills: [
              { text: "Prueba 1 a 1", p2: false },
              { text: "Regresión", p2: false },
              { text: "Auto Nota", p2: true }
            ]
          }
        ],
        promptLabel: "Prompts",
        promptGroups: [
          { heading: "Redacción", pills: ["Plantillas", "Asistente IA"] },
          { heading: "Selección", pills: ["ABT Prompt", "Comparativa"] },
          { heading: "Variables", pills: ["Sistema", "Personalizadas"] }
        ]
      },
      layer3: {
        num: "CAPA 03",
        name: "Núcleo",
        sub: "Motor de Estilo Humano",
        forward: [
          { title: "Percepción · Entrada Multimodal", pills: ["Texto", "Imagen", "Audio", "Vídeo"], bar: "Normalización Multimodal y Contexto" },
          { title: "Decisión · Intención y Habilidades", pills: ["MCP Analizador/Selector", "Catálogo + Pesos"], bar: "Planificación Dinámica de Flujo" },
          { title: "Ejecución · Motor de Flujo", pills: ["Agenda", "Traza", "Control", "Caché"], bar: "Ejecución Resiliente y JSON" }
        ],
        reverse: [
          { title: "Motor de Autocorrección", pills: ["Resumen", "Causa Raíz", "Ajuste", "Test ABT"] },
          { title: "Refuerzo por Feedback (HITL)", pills: ["Feedback", "Revisión Humana", "Pesos", "Rutas"] }
        ]
      },
      layer4: {
        num: "CAPA 04",
        name: "Servicios Base",
        sub: "Activos Compartidos",
        topStrip: [
          { text: "SDK Único", p2: false },
          { text: "Cuotas", p2: false },
          { text: "Logs Centrales", p2: false },
          { text: "Contingencia", p2: false },
          { text: "Control Costes", p2: true }
        ],
        libs: [
          { title: "Modelos", line1: "Multimodelo · Enrutado · Versiones", line2: "Límites Parámetros · Cuotas" },
          { title: "Conocimiento", line1: "Fragmentos · Etiquetas · Expansión", line2: "Vectores · Recuperación Híbrida" },
          { title: "Plugins (Habilidades Atómicas)", line1: "Código · Archivos · Multimedia", line2: "APIs Externas · Extensible" }
        ],
        storageLabel: "Persistencia",
        storagePills: ["BD Relacional", "BD Vectorial", "Objeto (OSS)"],
        secLabel: "Protección",
        secPills: ["Permisos Finos", "Traza Total", "Validadores", "Interceptores"]
      },
      footer: "Desacoplado y por fases: Fase 1 asegura Pasarela + Núcleo + Activos; Fase 2 suma colaboración y autoevolución"
    },
    diagram02: {
      indexTag: "02 / GATEWAY & SAFETY PIPELINE",
      titleMeta: "Línea de seguridad empresarial: pasarela de tráfico y doble filtro de entrada y salida",
      title: "Defensa Empresarial: Pasarela y Doble Filtro de Seguridad",
      subtitle: "Cada petición atraviesa autenticación, control de tráfico, defensa anti-inyección y doble revisión de salida",
      happyPathLabel: "FLUJO PRINCIPAL DE EJECUCIÓN · HAPPY PATH",
      fallbackLabel: "INTERCEPCIÓN DE RIESGOS, DISYUNTOR Y RESPALDO SEGURO · GUARDRAILS & FALLBACK",
      steps: [
        { num: "01", title: "Autenticación", bullets: ["Valida identidad", "Comprueba permisos", "Bloquea no autorizados"], edge: "Rechazo", fbTitle: "Bloqueo de Acceso", fb1: "Rechaza tráfico ilegal", fb2: "Registra alerta de auditoría" },
        { num: "02", title: "Control Tráfico", bullets: ["Longitud y frecuencia", "Enrutado y reintentos", "Disyuntor automático"], edge: "Saturado", fbTitle: "Degradación Segura", fb1: "Frena picos anómalos", fb2: "Devuelve aviso seguro" },
        { num: "03", title: "Filtro Entrada", bullets: ["LLM ligero de riesgo", "Detecta inyecciones", "Frena secuestro de rol"], edge: "Bloqueo", fbTitle: "Rechazo + Marcado", fb1: "Detiene orden maliciosa", fb2: "Marca cuenta en vigilancia" },
        { num: "04", title: "Ejecución IA", bullets: ["Entra al Núcleo", "Percibe · Planifica · Actúa", "Genera borrador"], edge: "Aislado", fbTitle: "Auditoría Completa", fb1: "Sandbox y cuota fija", fb2: "Rastro de cada llamada" },
        { num: "05", title: "Doble Salida", bullets: ["① Revisión LLM", "② API externa oficial", "Requiere doble visto"], edge: "Alerta", fbTitle: "Respuesta Segura", fb1: "Retiene texto inválido", fb2: "Entrega guion seguro" },
        { num: "06", title: "Entrega Segura", bullets: ["Envía respuesta final", "Recoge señales reales", "Dispara evaluación"], edge: "Asíncrono", fbTitle: "Ciclo de Mejora", fb1: "Archiva casos clave", fb2: "Ajusta pesos y rutas" }
      ],
      footer: "Seguridad al 100 % desde Fase 1: bloquea inyecciones al entrar y exige revisión LLM + API de cumplimiento al salir"
    },
    diagram03: {
      indexTag: "03 / EXECUTION HUB & EVOLUTION LOOP",
      titleMeta: "Núcleo de ejecución: flujo directo estilo humano y doble bucle evolutivo",
      title: "Núcleo de Ejecución: Flujo Directo y Doble Bucle Evolutivo",
      subtitle: "La ruta directa replica Percibir → Decidir → Ejecutar; la inversa evoluciona con pesos, ABT automático y revisión humana",
      forwardLabel: "RUTA DIRECTA · FLUJO DE TRABAJO ESTILO HUMANO",
      forwardNote: "Flujo estático para procesos críticos · Pesos dinámicos para tareas abiertas",
      forwardCards: [
        { num: "01", title: "Percepción", sub: "Normaliza entradas multimodales", grid: ["Texto / Docs", "Capturas", "Audio / Voz", "Vídeos"], bar: "Analizar → Contexto Estructurado" },
        { num: "02", title: "Decisión (Cerebro)", sub: "Analiza intención y elige habilidades", grid: ["① Intención real", "② Datos clave", "③ Catálogo skills", "④ MCP con pesos"], bar: "Generar Plan de Flujo Ejecutable" },
        { num: "03", title: "Ejecución", sub: "Ejecuta habilidades y valida estado", grid: ["Extraer params", "Llamar atómicas", "Estado y traza", "Caché / Reintento"], bar: "Consolidar → Salida JSON Estándar" },
        { num: "04", title: "Entrega y Señal", sub: "Sale por pasarela y capta señales", list: ["Doble filtro de cumplimiento", "Feedback explícito e implícito"], bar: "Enviar Muestras al Bucle ↓" }
      ],
      returnPill: "↑ Actualizar Pesos y Fijar Mejores Rutas",
      dropPill: "El Feedback Real Dispara Revisión ↓",
      reverseLabel: "BUCLE INVERSO · AUTOCORRECCIÓN + REFUERZO",
      reverseNote: "Ciclo horario que devuelve mejoras probadas a Decisión",
      reverseCards: [
        { num: "E4", title: "Fijar / Retirar", badge: "Selección", bullets: ["Mejora real → consolidar cambio", "Bajo umbral → reducir peso", "Retroalimentar cerebro y rutas"] },
        { num: "E3", title: "Test A/B Automático", badge: "Canario ABT", bullets: ["Mejor nota → lanzar ABT real", "Contrastar feedback de usuarios", "Evitar sobreajuste teórico"] },
        { num: "E2", title: "Reajuste y Sandbox", badge: "Parcheo", bullets: ["Ajustar pesos o ruta alterna", "Repetir en sandbox y reevaluar", "Si empeora → reversión total"] },
        { num: "E1", title: "Nota y Causa Raíz", badge: "Diagnóstico", bullets: ["Contrastar entrada vs. salida", "Revisar cada paso intermedio", "Ubicar fallo de intención o skill"] }
      ],
      hitlBadge: "Human-in-the-Loop",
      hitlText: "Compuerta Humana: Especialistas auditan propuestas de autocorrección en cualquier momento, ajustan pesos, fijan rutas o frenan riesgos",
      footer: "Volante central: la IA diagnostica, ensaya y valida A/B sin descanso; los expertos preservan el criterio y la decisión final"
    },
    diagram04: {
      indexTag: "04 / ATOMIC SKILLS & ORG EXPANSION",
      titleMeta: "Una base para toda la empresa: habilidades atómicas y reutilización transversal",
      title: "Una Base para Toda la Empresa: Habilidades Atómicas",
      subtitle: "Tres leyes—granularidad mínima, JSON uniforme y compatibilidad—expanden una sola base a todas las áreas",
      leftTitle: "¿Por qué desacoplar en granularidad mínima?",
      leftSub: "Cada habilidad realiza una sola acción atómica, sin lógica de flujo",
      antiBadge: "× Antipatrón Acoplado",
      antiTitle: "Empaquetar un flujo completo en una caja negra (ej. minor_refund)",
      antiLines: ["Codifica «reembolsar → bloquear»: inútil si otra área solo reembolsa o bloquea antes;", "Cualquier ajuste de orden obliga a tocar código y redesplegar."],
      goodBadge: "✓ Patrón Atómico",
      goodTitle: "Dividir en habilidades atómicas; el flujo compone el orden",
      atomicSkills: ["Reembolso", "Bloqueo Riesgo", "Llamada Voz", "Validar ID", "Escalar Humano"],
      laws: ["① Contratos REST Versionados", "② Acción Atómica, Cero Negocio", "③ Envoltura JSON Uniforme"],
      rightTitle: "Caso Real: Cierre Automático de Disputas",
      rightSub: "Disputa de pago / compra de menor uniendo pruebas multimodales, voz y respaldo",
      flowSteps: [
        { num: "01", title: "Barrido Periódico", l1: "Escanea disputas abiertas", l2: "Carga cuenta y guarda estado" },
        { num: "02", title: "Franja Permitida", l1: "Espera horario diurno válido", l2: "Evita llamadas nocturnas" },
        { num: "03", title: "Voz Multiturno", l1: "Llamada IA confirma solicitud", l2: "Itera hasta lograr acuerdo" },
        { num: "06", title: "Aviso / Escalado", l1: "Éxito: confirma el abono", l2: "Fallo: pasa al instante a humano" },
        { num: "05", title: "Saldo y Reembolso", l1: "Valida saldo y proporción", l2: "Llama habilidad de reembolso" },
        { num: "04", title: "Prueba Multimodal", l1: "Analiza documento identidad", l2: "Cruza capturas con factura" }
      ],
      bottomTitle: "Reutilización Horizontal: Nuevos Roles de IA Sumando Habilidades Atómicas",
      depts: [
        { title: "Soporte y Disputas", badge: "Inicio · -80% Carga", pills: ["Multimodal", "Voz Saliente", "Validar ID", "Reembolso"] },
        { title: "Operaciones y Growth", badge: "Reutilizado", pills: ["Alertas Datos", "Atribución", "Control QA", "Post-Campaña"] },
        { title: "Ingeniería y SRE", badge: "Reutilizado", pills: ["Triaje Logs", "Diag Alertas", "Check Cambios", "Docs RAG"] },
        { title: "Finanzas / Legal / RH", badge: "Reutilizado", pills: ["OCR Facturas", "Contratos", "Cumplimiento", "Aprobaciones"] }
      ],
      baseTitle: "Base Unificada de Agents",
      basePills: ["LLM = Cerebro (Razonamiento)", "Habilidades = Manos (JSON Modular)", "Flujos = Rutas (Composición Libre)"],
      footer: "Con Cerebro + Manos + Rutas bien abstraídos, cada reto nuevo añade habilidades en lugar de reconstruir plataformas"
    }
  }
};
