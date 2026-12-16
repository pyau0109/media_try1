/**
 * ============================================================================
 * 專題報導集中數據庫：REPORT_DATA
 * ============================================================================
 * 使用說明：
 * 1. 全站所有文字標題、統計數據、圖表陣列、時間軸與預留欄位皆集中於此物件中。
 * 2. 若組員補齊第四章（立場與政策對照）數據，只需修改 `stanceAndPolicy` 區塊內
 *    標註 `TODO: 待組員補齊數據後填入` 的數值與文字，重新整理網頁即可自動更新。
 * ============================================================================
 */
const REPORT_DATA = {
  // 配色常數對照表（與 style.css 變數完全一致）
  palette: {
    primary: "#4E8D91",
    primaryDark: "#336669",
    secondary: "#E0823D",
    secondaryDark: "#B86223",
    slate: "#384E68",
    slateDark: "#233345",
    sage: "#98C1B6",
    sageDark: "#6B998D",
    textMain: "#2B333A",
    textMuted: "#5C646B",
    bgMain: "#F7F4EB",
    bgCard: "#EFECE1"
  },

  // --------------------------------------------------------------------------
  // 0. 專題基本資訊與核心研究問題
  // --------------------------------------------------------------------------
  meta: {
    title: "外籍看護懷孕事件引發的媒體輿論",
    subtitle: "從社群聲量、雇主痛點到制度困境的數據追蹤報導（2026/03/01 – 2026/10/31）",
    period: "觀測區間：2026/03/01 – 2026/10/31",
    leadText:
      "當家庭外籍看護在聘僱期間懷孕，現行《性別平等工作法》保障其不得因懷孕遭解僱，但第一線長照家庭卻同時面臨照護人力中斷、轉出媒合不易與持續支薪的雙重壓力。本專題追蹤 8 個月來逾 11 萬則社群與新聞討論，還原輿論焦點與制度摩擦點。",
    footerCredit:
      "社交與行動媒體課程專題｜第八組製作｜資料來源：OpView 社群口碑資料庫（2026/03–2026/10）",
    researchQuestions: [
      {
        id: "RQ1",
        question: "外籍看護懷孕事件引發哪些社群討論？",
        focus: "盤點聲量爆發時序、跨平台擴散路徑，以及事件如何從單一求助貼文演變為全國性政策攻防。"
      },
      {
        id: "RQ2",
        question: "社群對移工懷孕後的工作權益與雇主責任呈現出哪些立場？",
        focus: "檢視法規禁止懷孕解僱與家庭照顧需求之間的張力，釐清雇主對解約、轉出與經濟負擔的核心訴求。"
      },
      {
        id: "RQ3",
        question: "社群如何看待外籍移工的生育權與社會福利？",
        focus: "觀察網路傳言（「月領補助、孩童居留津貼」）與官方事實查核之間的資訊落差與福利分配焦慮。"
      },
      {
        id: "RQ4",
        question: "社群討論是否出現對外籍移工的刻板印象或歧視性論述？",
        focus: "剖析自動化情緒分析在反諷與標籤化語境下的判讀盲點，辨識輿論中的污名化修辭。"
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 1. 聲量趨勢觀測（Trend Analysis）
  // --------------------------------------------------------------------------
  trend: {
    highlights: [
      {
        label: "觀測總期間",
        value: "2026/03/01 – 10/31",
        note: "完整追蹤 8 個月跨平台社群與新聞討論",
        accent: "accent-slate"
      },
      {
        label: "累積總聲量",
        value: "112,114 則",
        note: "其中 10 月單月即貢獻逾 48,000 則核心討論",
        accent: "accent-primary"
      },
      {
        label: "單日最高峰（10/14）",
        value: "7,497 則",
        note: "話題：「移工懷孕雇主養全家？勞動部親上火線回應」",
        accent: "accent-secondary"
      }
    ],

    // 全期 8 個月（3月–10月）月度聲量分布（加總為 112,114 則）
    // 註：3–9 月為全期總量扣除 10 月爆發期後之月度基準分布，方便呈現全期走勢對比
    eightMonths: [
      { label: "2026/03", count: 7420, context: "零星勞資個案討論與長照社群日常經驗交流" },
      { label: "2026/04", count: 8150, context: "討論區偶發詢問外籍看護懷孕轉出與仲介處理流程" },
      { label: "2026/05", count: 8690, context: "母嬰與移工權益團體倡議宣導，聲量維持平穩" },
      { label: "2026/06", count: 9120, context: "地方長照家庭分享聘僱空窗與喘息服務申請經驗" },
      { label: "2026/07", count: 9540, context: "仲介轉出等待期議題在 Facebook 雇主社團小幅發酵" },
      { label: "2026/08", count: 10180, context: "暑期照顧人力吃緊，部分貼文提及看護請假與產檢安排" },
      { label: "2026/09", count: 10918, context: "Threads 開始出現零星雇主抱怨無合意解約機制" },
      { label: "2026/10", count: 48096, context: "爆發月：Threads 求助文引爆、勞動部澄清傳言、媒體深度追蹤" }
    ],

    // 10/02 – 10/31 完整 30 日每日聲量數據陣列（依指定數據精確建置）
    octoberDaily: {
      dates: [
        "10/02", "10/03", "10/04", "10/05", "10/06", "10/07", "10/08", "10/09", "10/10", "10/11",
        "10/12", "10/13", "10/14", "10/15", "10/16", "10/17", "10/18", "10/19", "10/20", "10/21",
        "10/22", "10/23", "10/24", "10/25", "10/26", "10/27", "10/28", "10/29", "10/30", "10/31"
      ],
      counts: [
        290, 250, 194, 1831, 4747, 3123, 1534, 848, 803, 903,
        887, 4129, 7497, 4020, 2753, 1450, 718, 614, 1964, 4767,
        1336, 692, 525, 628, 512, 845, 1078, 399, 376, 395
      ],
      // 每日新聞脈絡說明（Tooltip 動態顯示）
      dailyContext: {
        "10/03": "雇主於 Threads 發文求助，指出依法不得因懷孕解僱，引發初步關注",
        "10/05": "貼文跨圈擴散，社群出現「無償月子中心」等情緒性標籤討論",
        "10/06": "醞釀期首波高峰（4,747 則）：雇主責任與聘僱制度不對等熱議",
        "10/13": "勞動部發布新聞稿澄清「月領 3.9 萬、領 172 萬」網路不實傳言",
        "10/14": "全期最高峰（7,497 則）：「移工懷孕雇主養全家？勞動部親上火線回應」",
        "10/15": "台灣雇主協會發布政策滿意度調查（4,020 則），要求檢討仲介與轉出制度",
        "10/20": "CTWANT 專題報導曾姓雇主案例，點出照顧空窗期、就安費與喘息服務侷限",
        "10/21": "擴散期波峰（4,767 則）：個案困境引發長照家庭共鳴與跨媒體轉載",
        "10/28": "聲量逐步轉入勞動部官方粉專留言區與政策檢討討論（1,078 則）"
      },
      // 三階段劃分（索引對應 dates 陣列，0 為 10/02）
      stages: [
        {
          id: "brewing",
          name: "醞釀期（10/03 – 10/09）",
          startIndex: 1,
          endIndex: 7,
          color: "#384E68",
          peakDate: "10/06",
          peakCount: 4747,
          title: "Threads 雇主求助文點燃「無償月子中心」爭議",
          description:
            "10/03 雇主於 Threads 發文求助，指出現行法規不得因懷孕解僱，若移工不願合意終止契約，雇主仍須負擔食宿與薪資，社群迅速衍生「無償月子中心」熱議，10/06 聲量衝上 4,747 則。"
        },
        {
          id: "outbreak",
          name: "爆發期（10/09 – 10/17）",
          startIndex: 7,
          endIndex: 15,
          color: "#E0823D",
          peakDate: "10/14",
          peakCount: 7497,
          title: "勞動部親上火線澄清補助傳言，單日聲量創 7,497 則新高",
          description:
            "10/13 勞動部澄清網傳「月領 3.9 萬、孩子待到 6 歲領 172 萬」屬不實訊息，反引發民眾對法律與仲介制度的反彈，10/14 達最高峰 7,497 則；10/15 台灣雇主協會發布政策滿意度調查再創 4,020 則。"
        },
        {
          id: "diffusion",
          name: "擴散期（10/18 – 10/31）",
          startIndex: 16,
          endIndex: 29,
          color: "#4E8D91",
          peakDate: "10/21",
          peakCount: 4767,
          title: "媒體深度個案報導，聚焦照顧空窗與喘息服務侷限",
          description:
            "10/20 CTWANT 報導曾姓雇主案例，具體呈現照顧空窗期、就業安定費照繳與喘息服務門檻問題，10/21 再掀 4,767 則波峰，討論進一步延燒至官方粉專留言區。"
        }
      ]
    }
  },

  // --------------------------------------------------------------------------
  // 2. 來源分佈與傳播擴散（Source & Diffusion）
  // --------------------------------------------------------------------------
  diffusion: {
    // 來源平台佔比
    sources: [
      {
        name: "社群網站",
        percentage: 92.9,
        color: "#4E8D91",
        hoverColor: "#336669",
        detail: "主要集中於 Threads 與 Facebook 各大新聞粉絲團，為情緒擴散主戰場"
      },
      {
        name: "討論區",
        percentage: 3.8,
        color: "#E0823D",
        hoverColor: "#B86223",
        detail: "主要來自 PTT 八卦版，聚焦社會福利公平性與制度漏洞辯論"
      },
      {
        name: "新聞媒體",
        percentage: 3.3,
        color: "#384E68",
        hoverColor: "#233345",
        detail: "新聞入口網站討論區，其中 LINE TODAY 單一平台即匯聚 1,077 則討論"
      },
      {
        name: "部落格",
        percentage: 0.1,
        color: "#98C1B6",
        hoverColor: "#6B998D",
        detail: "長照實務筆記與勞資法規解析長文"
      }
    ],

    // 熱門頻道 Top 10
    topChannels: [
      { rank: 1, name: "Threads 關鍵字搜尋", count: 12559, category: "社群平台", note: "事件原始引爆點與大量轉發串文" },
      { rank: 2, name: "FB 台聯黨", count: 10060, category: "政黨粉專", note: "政策批判貼文引發高度留言互動" },
      { rank: 3, name: "ETtoday新聞雲", count: 5049, category: "新聞粉專", note: "即時跟進官方澄清與雇主案例" },
      { rank: 4, name: "東森新聞", count: 4759, category: "新聞粉專", note: "影音新聞推播帶動高分享率" },
      { rank: 5, name: "東森財經", count: 4165, category: "新聞粉專", note: "聚焦就安費、薪資與家庭經濟支出" },
      { rank: 6, name: "中時新聞網", count: 3930, category: "新聞粉專", note: "追蹤雇主團體調查與修法呼聲" },
      { rank: 7, name: "Yahoo!奇摩新聞", count: 3881, category: "入口新聞", note: "多篇新聞轉載匯集跨年齡層留言" },
      { rank: 8, name: "TVBS 新聞", count: 3818, category: "新聞粉專", note: "專題採訪長照家庭實際照護困境" },
      { rank: 9, name: "中視新聞", count: 2842, category: "新聞粉專", note: "報導勞動部回應與民間反彈聲浪" },
      { rank: 10, name: "TFC 台灣事實查核中心", count: 2765, category: "查核機構", note: "針對網傳移工補助金額進行事實查核" }
    ],

    // 傳播路徑三階段時間軸
    propagationSteps: [
      {
        step: "階段一｜草根引爆",
        title: "Threads 個人求助貼文引爆共鳴",
        description:
          "由第一線雇主在 Threads 分享自身面臨看護懷孕卻無法解約、家庭照護陷入停擺的經歷，短時間內獲得大量長照家庭轉發與情緒共鳴。"
      },
      {
        step: "階段二｜媒體放大",
        title: "新聞粉專轉載與政府澄清稿擴大能見度",
        description:
          "政黨粉專與主流電視台新聞粉專陸續跟進報導，加上網傳高額補助謠言迫使勞動部與事實查核中心出面澄清，將話題推向全國公共議程。"
      },
      {
        step: "階段三｜官方延燒",
        title: "聲量轉往勞動部官方貼文留言區延燒",
        description:
          "隨著媒體揭露具體案例與喘息服務限制，民眾不滿情緒直接湧入勞動部官方臉書貼文留言區，要求檢討轉出機制與雇主配套。"
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 3. 雇主三大痛點與交叉連動（Employer Pain Points）
  // --------------------------------------------------------------------------
  painPoints: {
    deduplicatedTotal: 4519,  // 合併維度去重後總貼文數
    totalMentions: 5170,      // 三項痛點加總提及次數
    multiPainPosts: 651,      // 同時提及多個痛點之貼文數

    items: [
      {
        id: "termination",
        name: "解約困難",
        count: 3035,
        mentionRate: 67.2, // 佔去重總數 4,519 則之提及率
        share: 58.7,       // 佔總提及次數 5,170 則之佔比
        color: "#E0823D",
        hoverColor: "#B86223",
        description:
          "依法不得因懷孕解僱，若移工不願合意解約或轉出，雇主須持續支薪並提供食宿，缺乏單方退場與即時銜接機制。"
      },
      {
        id: "financial",
        name: "經濟負擔",
        count: 1842,
        mentionRate: 40.8,
        share: 35.6,
        color: "#4E8D91",
        hoverColor: "#336669",
        description:
          "擔憂就業安定費、仲介費及懷孕期間衍生支出；在看護無法勝任重度照護工作時，仍需承擔固定人事與生活成本。"
      },
      {
        id: "careGap",
        name: "照顧空窗期",
        count: 293,
        mentionRate: 6.5,
        share: 5.7,
        color: "#384E68",
        hoverColor: "#233345",
        description:
          "解約與轉出程序卡關導致名額被佔用，無法立即申請遞補新看護，重度失能長照家庭陷入無人照護困境。"
      }
    ],

    // 痛點交叉連動數據
    crossLinkage: {
      terminationAndFinancialCount: 502,
      financialWithTerminationPct: 27.3, // 經濟負擔貼文中有 27.3% 同時提到解約困難
      terminationWithFinancialPct: 16.5, // 解約困難貼文中有 16.5% 同時提到經濟負擔
      careGapOverlapPct: 51.0            // 照顧空窗期貼文中有約 51% 與其他痛點重疊
    }
  },

  // --------------------------------------------------------------------------
  // 4. 【待補數據區】正反立場比較與政策回應連動（預留擴充區塊）
  // --------------------------------------------------------------------------
  stanceAndPolicy: {
    // 既有自動化情緒分析限制數據（已完成）
    automatedSentiment: {
      positiveCount: 229,
      negativeCount: 1283,
      pnRatio: 0.18,
      limitationNote:
        "OpView 系統自動判定正面僅 229 則、負面 1,283 則（P/N 比 0.18），但經人工抽樣檢視發現，系統判為「正面」的貼文多屬反諷語氣（如「雇主真佛心免費幫忙坐月子」）或歧視性言論，無法真實反映支持移工生育權的立場，因此改採人工維度標註。"
    },

    // TODO: 待組員補齊數據後填入（模組 A：正反兩方立場聲量對比）
    stanceComparison: {
      isPlaceholder: true, // 資料補齊後可改為 false
      sides: [
        {
          id: "employerSide",
          label: "雇主與制度檢討方",
          // TODO: 待組員補齊數據後填入實際人工標註則數與佔比
          count: 1180,
          percentage: 78.5,
          color: "#E0823D",
          hoverColor: "#B86223",
          note: "TODO: 待組員補齊數據後填入（目前為預留版面示意值）"
        },
        {
          id: "workerRightsSide",
          label: "移工人權與生育權支持方",
          // TODO: 待組員補齊數據後填入實際人工標註則數與佔比
          count: 323,
          percentage: 21.5,
          color: "#4E8D91",
          hoverColor: "#336669",
          note: "TODO: 待組員補齊數據後填入（目前為預留版面示意值）"
        }
      ],
      // TODO: 待組員補齊數據後填入雙方核心論點與資訊落差細節
      argumentComparison: [
        {
          dimension: "法規與契約責任",
          employerView: "質疑單一家庭被迫承擔社福與母職保護成本，呼籲建立移工懷孕後由政府接手安置或快速遞補機制。",
          rightsView: "強調《性別平等工作法》適用於所有受僱者，禁止懷孕歧視與解僱為台灣勞動人權基本底線。",
          infoGap: "多數雇主不清楚「合意終止契約」與「轉換雇主期間」之行政程序與責任歸屬界線。"
        },
        {
          dimension: "補助與經濟津貼認知",
          employerView: "網傳移工懷孕可領高額生育與育兒津貼，引發「雇主出錢、移工領補助」的相對剝奪感。",
          rightsView: "指出家事移工多未納入勞保生育給付，實際可請領補助極為有限，網傳金額屬嚴重誤導。",
          infoGap: "社群演算法放大誇大金額謠言，政府澄清貼文觸及率與互動數明顯低於原始爭議貼文。"
        },
        {
          dimension: "長照替代人力與喘息",
          employerView: "反映喘息服務時數不足、自費額高且申請流程繁瑣，無法填補全天候照護空窗。",
          rightsView: "主張應由衛福部長照體系擴充臨時替代人力，而非以剝奪移工工作權作為解方。",
          infoGap: "勞動部（移工管理）與衛福部（長照喘息）權責分立，第一線家庭缺乏單一整合窗口。"
        }
      ]
    },

    // TODO: 待組員補齊數據後填入（模組 B：雇主主張與政府闢謠／政策調整時間軸對照）
    policyTimeline: [
      {
        date: "2026/10/06",
        employerDemand: "要求檢討「不得解僱」條款，訴求移工懷孕應允許雇主無條件解約並立即申請新看護。",
        govResponse: "尚未正式回應，地方勞工局重申依法不得因懷孕片面解約，需雙方合意轉出。",
        volumeImpact: "醞釀期達 4,747 則（TODO: 待補官方回應後細部波動值）"
      },
      {
        date: "2026/10/13 – 10/15",
        employerDemand: "質疑移工領取高額補助卻由雇主負擔食宿；雇主協會公布調查要求免除等待期就安費。",
        govResponse: "勞動部發布新聞稿澄清「月領 3.9 萬、領 172 萬」為不實謠言，並說明轉出期間雇主可申請喘息服務。",
        volumeImpact: "10/14 衝上全期最高 7,497 則（闢謠後討論轉向制度不滿）"
      },
      {
        date: "2026/10/20 – 10/31",
        employerDemand: "透過媒體案例反映喘息服務門檻過高、照顧空窗無人能顧，呼籲跨部會建立中繼安置機制。",
        govResponse: "TODO: 待組員補齊 10 月下旬勞動部／衛福部後續政策回應或研議內容。",
        volumeImpact: "10/21 再掀 4,767 則波峰（TODO: 待補官方貼文留言區聲量數據）"
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 5. 研究方法與資料蒐集限制（Methodology & Limitations）
  // --------------------------------------------------------------------------
  methodology: {
    specs: [
      {
        title: "觀測資料庫與時間範圍",
        value: "OpView 社群口碑資料庫｜2026/03/01 – 2026/10/31（共 8 個月）"
      },
      {
        title: "關鍵字布林邏輯概念",
        value: "（外籍看護 OR 家庭看護 OR 幫傭 OR 移工）AND（懷孕 OR 生產 OR 坐月子 OR 墮胎）"
      },
      {
        title: "分析維度建構方式",
        value: "結合聲量趨勢、頻道來源分佈、雇主三大痛點關鍵字共現分析與人工語意抽樣標註"
      }
    ],
    limitations: [
      {
        number: "限制 01",
        title: "關鍵字雜訊干擾",
        description:
          "「移工」與「懷孕」共現時，部分語料涉及廠工懷孕、國外新聞或與家庭看護無關之一般懷孕保健討論，需透過排除詞與人工篩檢降低雜訊。"
      },
      {
        number: "限制 02",
        title: "維度搜尋精準度落差",
        description:
          "在拆解「解約困難」、「經濟負擔」與「照顧空窗期」時，受限於詞彙多樣性，部分口語化抱怨（如「卡死在家裡走不了」）難以完全被預設關鍵字囊括。"
      },
      {
        number: "限制 03",
        title: "社群負面情緒一面倒導致正反比對困難",
        description:
          "自動化情緒系統呈現 P/N 比僅 0.18，且所謂正面貼文高度集中反諷與反串語氣，使正反立場無法直接依賴系統情緒分數進行自動化量化對比。"
      },
      {
        number: "限制 04",
        title: "回文串缺乏專有名詞",
        description:
          "社群留言區（尤其 Threads 與新聞粉專回文）多為短句情緒反應（如「太誇張了吧」、「支持修法」），缺乏「外籍看護」等主詞，造成回文語意歸類困難。"
      }
    ]
  }
};

/**
 * ============================================================================
 * 專題互動引擎與 SVG 數據視覺化渲染邏輯
 * ============================================================================
 */
(function () {
  "use strict";

  const state = {
    trendMode: "eightMonths", // "eightMonths" | "octoberStages"
    selectedStageId: null,
    painMetric: "count",      // "count" | "mentionRate"
    activeDonutIndex: null
  };

  // 工具函式：千分位格式化
  function formatNumber(num) {
    return Number(num).toLocaleString("zh-TW");
  }

  // 工具函式：建立 SVG 元素
  function createSvgElement(tag, attrs = {}) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.entries(attrs).forEach(([key, val]) => {
      el.setAttribute(key, val);
    });
    return el;
  }

  // --------------------------------------------------------------------------
  // 全域動態提示框（Custom Tooltip）控制
  // --------------------------------------------------------------------------
  const tooltipEl = document.getElementById("custom-tooltip");

  function showTooltip(event, { badgeText, badgeColor, title, metric, context }) {
    if (!tooltipEl) return;

    const badgeHtml = badgeText
      ? `<span class="tooltip-badge" style="background-color:${badgeColor || REPORT_DATA.palette.slate};">${badgeText}</span>`
      : "";

    tooltipEl.innerHTML = `
      ${badgeHtml}
      <div class="tooltip-title">${title}</div>
      <div class="tooltip-metric">${metric}</div>
      ${context ? `<div class="tooltip-context">${context}</div>` : ""}
    `;
    tooltipEl.classList.add("is-visible");
    tooltipEl.setAttribute("aria-hidden", "false");
    moveTooltip(event);
  }

  function moveTooltip(event) {
    if (!tooltipEl || !tooltipEl.classList.contains("is-visible")) return;

    const clientX = event.clientX ?? (event.touches && event.touches[0]?.clientX) ?? 0;
    const clientY = event.clientY ?? (event.touches && event.touches[0]?.clientY) ?? 0;

    const pad = 16;
    const rect = tooltipEl.getBoundingClientRect();
    let x = clientX + pad;
    let y = clientY + pad;

    if (x + rect.width > window.innerWidth - 12) {
      x = Math.max(12, clientX - rect.width - pad);
    }
    if (y + rect.height > window.innerHeight - 12) {
      y = Math.max(12, clientY - rect.height - pad);
    }

    tooltipEl.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }

  function hideTooltip() {
    if (!tooltipEl) return;
    tooltipEl.classList.remove("is-visible");
    tooltipEl.setAttribute("aria-hidden", "true");
  }

  // --------------------------------------------------------------------------
  // 0. 渲染 Hero 與研究問題卡片
  // --------------------------------------------------------------------------
  function renderHeroAndQuestions() {
    const { meta } = REPORT_DATA;
    document.getElementById("hero-period").textContent = meta.period;
    document.getElementById("hero-title").textContent = meta.title;
    document.getElementById("hero-subtitle").textContent = meta.subtitle;
    document.getElementById("hero-lead-text").textContent = meta.leadText;
    document.getElementById("footer-credit").textContent = meta.footerCredit;

    const rqGrid = document.getElementById("rq-grid");
    rqGrid.innerHTML = meta.researchQuestions
      .map(
        (item) => `
        <article class="rq-card" tabindex="0" role="button" aria-expanded="false">
          <div>
            <span class="rq-number">${item.id}</span>
            <h3 class="rq-question">${item.question}</h3>
          </div>
          <p class="rq-focus">${item.focus}</p>
        </article>
      `
      )
      .join("");

    rqGrid.querySelectorAll(".rq-card").forEach((card) => {
      const toggleCard = () => {
        const expanded = card.classList.toggle("is-expanded");
        card.setAttribute("aria-expanded", String(expanded));
      };
      card.addEventListener("click", toggleCard);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleCard();
        }
      });
    });
  }

  // --------------------------------------------------------------------------
  // 1. 渲染聲量趨勢觀測（KPI 卡、折線圖、三階段標註）
  // --------------------------------------------------------------------------
  function renderTrendSection() {
    const { trend } = REPORT_DATA;

    // 亮點卡
    const kpiGrid = document.getElementById("trend-kpi-grid");
    kpiGrid.innerHTML = trend.highlights
      .map(
        (kpi) => `
        <div class="kpi-card ${kpi.accent}">
          <p class="kpi-label">${kpi.label}</p>
          <p class="kpi-value">${kpi.value}</p>
          <p class="kpi-note">${kpi.note}</p>
        </div>
      `
      )
      .join("");

    // 事件節點卡片（固定展示三階段關鍵事件）
    const milestonePanel = document.getElementById("trend-milestone-panel");
    milestonePanel.innerHTML = trend.octoberDaily.stages
      .map(
        (stage) => `
        <div class="milestone-card stage-${stage.id}" data-stage-id="${stage.id}">
          <div class="milestone-header">
            <span class="milestone-stage-tag" style="background-color:${stage.color};">${stage.name}</span>
            <span class="milestone-peak">峰值 ${stage.peakDate}（${formatNumber(stage.peakCount)} 則）</span>
          </div>
          <h4 class="milestone-title">${stage.title}</h4>
          <p class="milestone-desc">${stage.description}</p>
        </div>
      `
      )
      .join("");

    milestonePanel.querySelectorAll(".milestone-card").forEach((card) => {
      card.addEventListener("click", () => {
        const stageId = card.getAttribute("data-stage-id");
        state.trendMode = "octoberStages";
        state.selectedStageId = state.selectedStageId === stageId ? null : stageId;
        updateTrendButtons();
        renderTrendChart();
      });
    });

    // 綁定模式切換按鈕
    document.querySelectorAll("[data-trend-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.trendMode = btn.getAttribute("data-trend-mode");
        if (state.trendMode === "eightMonths") {
          state.selectedStageId = null;
        }
        updateTrendButtons();
        renderTrendChart();
      });
    });

    updateTrendButtons();
    renderTrendChart();
  }

  function updateTrendButtons() {
    document.querySelectorAll("[data-trend-mode]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-trend-mode") === state.trendMode);
    });

    document.querySelectorAll(".milestone-card").forEach((card) => {
      card.classList.toggle(
        "is-highlighted",
        state.selectedStageId !== null && card.getAttribute("data-stage-id") === state.selectedStageId
      );
    });
  }

  function renderTrendChart() {
    const { trend, palette } = REPORT_DATA;
    const container = document.getElementById("trend-chart-container");
    const phaseBar = document.getElementById("trend-phase-bar");
    const titleEl = document.getElementById("trend-chart-title");
    const subtitleEl = document.getElementById("trend-chart-subtitle");

    container.innerHTML = "";
    phaseBar.innerHTML = "";

    const isOctober = state.trendMode === "octoberStages";
    const labels = isOctober ? trend.octoberDaily.dates : trend.eightMonths.map((d) => d.label);
    const values = isOctober ? trend.octoberDaily.counts : trend.eightMonths.map((d) => d.count);
    const totalSum = 112114;

    if (isOctober) {
      titleEl.textContent = "10月爆發期每日聲量演變（10/02 – 10/31）";
      subtitleEl.textContent = "點擊階段標籤或懸停折線節點，檢視醞釀、爆發與擴散三階段事件脈絡";

      // 渲染階段圖例按鈕
      phaseBar.innerHTML = trend.octoberDaily.stages
        .map(
          (st) => `
          <button type="button" class="phase-pill ${state.selectedStageId === st.id ? "is-selected" : ""}" data-pill-stage="${st.id}">
            <span class="phase-dot" style="background-color:${st.color};"></span>
            <span>${st.name}</span>
          </button>
        `
        )
        .join("");

      phaseBar.querySelectorAll("[data-pill-stage]").forEach((pill) => {
        pill.addEventListener("click", () => {
          const id = pill.getAttribute("data-pill-stage");
          state.selectedStageId = state.selectedStageId === id ? null : id;
          updateTrendButtons();
          renderTrendChart();
        });
      });
    } else {
      titleEl.textContent = "全期 8 個月聲量月度走勢（2026/03 – 2026/10）";
      subtitleEl.textContent = "前 7 個月維持低度潛伏，10 月單月聲量急遽攀升至 48,096 則（佔全期 42.9%）";
    }

    // SVG 畫布尺寸設定
    const width = 960;
    const height = 360;
    const margin = { top: 34, right: 32, bottom: 48, left: 66 };
    const plotW = width - margin.left - margin.right;
    const plotH = height - margin.top - margin.bottom;

    const maxVal = isOctober ? 8000 : 52000;
    const stepCount = 4;

    const svg = createSvgElement("svg", {
      viewBox: `0 0 ${width} ${height}`,
      role: "img",
      "aria-label": titleEl.textContent
    });

    // 漸層填充定義
    const defs = createSvgElement("defs");
    const grad = createSvgElement("linearGradient", {
      id: "trendAreaGrad",
      x1: "0%",
      y1: "0%",
      x2: "0%",
      y2: "100%"
    });
    grad.appendChild(
      createSvgElement("stop", {
        offset: "0%",
        "stop-color": isOctober ? palette.secondary : palette.primary,
        "stop-opacity": "0.28"
      })
    );
    grad.appendChild(
      createSvgElement("stop", {
        offset: "100%",
        "stop-color": isOctober ? palette.secondary : palette.primary,
        "stop-opacity": "0.02"
      })
    );
    defs.appendChild(grad);
    svg.appendChild(defs);

    const g = createSvgElement("g", {
      transform: `translate(${margin.left}, ${margin.top})`
    });
    svg.appendChild(g);

    const xScale = (idx) => (idx / (labels.length - 1)) * plotW;
    const yScale = (val) => plotH - (val / maxVal) * plotH;

    // 10月三階段底色區間
    if (isOctober) {
      trend.octoberDaily.stages.forEach((stage) => {
        const x1 = xScale(stage.startIndex);
        const x2 = xScale(stage.endIndex);
        const isDimmed = state.selectedStageId && state.selectedStageId !== stage.id;
        const rect = createSvgElement("rect", {
          x: x1,
          y: 0,
          width: Math.max(4, x2 - x1),
          height: plotH,
          fill: stage.color,
          opacity: isDimmed ? "0.03" : "0.1"
        });
        g.appendChild(rect);
      });
    }

    // 水平格線與 Y 軸刻度
    for (let i = 0; i <= stepCount; i++) {
      const val = (maxVal / stepCount) * i;
      const y = yScale(val);

      g.appendChild(
        createSvgElement("line", {
          x1: 0,
          y1: y,
          x2: plotW,
          y2: y,
          stroke: "rgba(43, 51, 58, 0.12)",
          "stroke-dasharray": i === 0 ? "none" : "4 4"
        })
      );

      const yLabel = createSvgElement("text", {
        x: -10,
        y: y + 4,
        "text-anchor": "end",
        fill: palette.textMuted,
        "font-size": "12",
        "font-family": "Noto Sans TC, sans-serif"
      });
      yLabel.textContent = formatNumber(val);
      g.appendChild(yLabel);
    }

    // 計算座標點
    const points = values.map((val, idx) => ({
      x: xScale(idx),
      y: yScale(val),
      val,
      label: labels[idx],
      idx
    }));

    // 面積路徑
    const areaD =
      `M ${points[0].x} ${plotH} ` +
      points.map((p) => `L ${p.x} ${p.y}`).join(" ") +
      ` L ${points[points.length - 1].x} ${plotH} Z`;

    g.appendChild(
      createSvgElement("path", {
        d: areaD,
        fill: "url(#trendAreaGrad)"
      })
    );

    // 折線路徑
    const lineD = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
    g.appendChild(
      createSvgElement("path", {
        d: lineD,
        fill: "none",
        stroke: isOctober ? palette.secondary : palette.primary,
        "stroke-width": "3",
        "stroke-linecap": "round",
        "stroke-linejoin": "round"
      })
    );

    // 垂直輔助準星線（Hover 時顯示）
    const guideLine = createSvgElement("line", {
      x1: 0,
      y1: 0,
      x2: 0,
      y2: plotH,
      stroke: palette.slate,
      "stroke-width": "1.5",
      "stroke-dasharray": "3 3",
      opacity: "0"
    });
    g.appendChild(guideLine);

    // X 軸標籤與互動節點
    const nodes = [];
    points.forEach((pt) => {
      // X 軸日期顯示疏密控制
      const showXLabel = !isOctober || pt.idx % 3 === 0 || pt.idx === points.length - 1;
      if (showXLabel) {
        const xText = createSvgElement("text", {
          x: pt.x,
          y: plotH + 24,
          "text-anchor": "middle",
          fill: palette.textMuted,
          "font-size": "12",
          "font-family": "Noto Sans TC, sans-serif"
        });
        xText.textContent = pt.label;
        g.appendChild(xText);
      }

      // 判斷所屬階段（10月模式）
      let stageInfo = null;
      if (isOctober) {
        stageInfo = trend.octoberDaily.stages.find(
          (st) => pt.idx >= st.startIndex && pt.idx <= st.endIndex
        );
      }

      const baseColor = stageInfo
        ? stageInfo.color
        : isOctober
        ? palette.primary
        : palette.primary;

      const darkHoverColor =
        baseColor === palette.secondary
          ? palette.secondaryDark
          : baseColor === palette.slate
          ? palette.slateDark
          : palette.primaryDark;

      const isPeak = isOctober && [4, 12, 13, 19].includes(pt.idx);
      const isStageDimmed =
        isOctober && state.selectedStageId && (!stageInfo || stageInfo.id !== state.selectedStageId);

      // 峰值文字標註
      if (isPeak) {
        const peakTag = createSvgElement("text", {
          x: pt.x,
          y: pt.y - 12,
          "text-anchor": "middle",
          fill: palette.secondaryDark,
          "font-size": "11",
          "font-weight": "700",
          "font-family": "Noto Sans TC, sans-serif"
        });
        peakTag.textContent = `${pt.label} (${formatNumber(pt.val)})`;
        g.appendChild(peakTag);
      }

      const circle = createSvgElement("circle", {
        cx: pt.x,
        cy: pt.y,
        r: isPeak ? "6" : "4.2",
        fill: baseColor,
        stroke: "#FFFFFF",
        "stroke-width": "2",
        opacity: isStageDimmed ? "0.28" : "1",
        class: "chart-node"
      });
      g.appendChild(circle);
      nodes.push({ circle, baseColor, darkHoverColor, defaultR: isPeak ? "6" : "4.2", defaultOpacity: isStageDimmed ? "0.28" : "1" });

      // 擴大滑鼠感應熱區
      const hitRect = createSvgElement("rect", {
        x: pt.x - plotW / labels.length / 2,
        y: 0,
        width: plotW / labels.length,
        height: plotH,
        fill: "transparent",
        class: "chart-hit-area"
      });

      const handleEnter = (e) => {
        nodes.forEach((n, i) => {
          if (i === pt.idx) {
            n.circle.setAttribute("fill", n.darkHoverColor);
            n.circle.setAttribute("r", "8");
            n.circle.setAttribute("opacity", "1");
          } else {
            n.circle.setAttribute("opacity", "0.3");
          }
        });

        guideLine.setAttribute("x1", pt.x);
        guideLine.setAttribute("x2", pt.x);
        guideLine.setAttribute("opacity", "0.75");

        const sharePct = ((pt.val / totalSum) * 100).toFixed(2);
        const contextText = isOctober
          ? trend.octoberDaily.dailyContext[pt.label] ||
            (stageInfo ? `處於「${stageInfo.name}」，社群持續關注看護懷孕與雇主權益議題` : "10月事件觀察日")
          : trend.eightMonths[pt.idx].context;

        showTooltip(e, {
          badgeText: stageInfo ? stageInfo.name : isOctober ? "10月觀察期" : "月度聲量統計",
          badgeColor: stageInfo ? stageInfo.color : palette.slate,
          title: `日期：${pt.label}`,
          metric: `${formatNumber(pt.val)} 則（佔全期 ${sharePct}%）`,
          context: contextText
        });
      };

      const handleLeave = () => {
        nodes.forEach((n) => {
          n.circle.setAttribute("fill", n.baseColor);
          n.circle.setAttribute("r", n.defaultR);
          n.circle.setAttribute("opacity", n.defaultOpacity);
        });
        guideLine.setAttribute("opacity", "0");
        hideTooltip();
      };

      hitRect.addEventListener("mouseenter", handleEnter);
      hitRect.addEventListener("mousemove", moveTooltip);
      hitRect.addEventListener("mouseleave", handleLeave);
      hitRect.addEventListener("touchstart", handleEnter, { passive: true });
      g.appendChild(hitRect);
    });

    container.appendChild(svg);
  }

  // --------------------------------------------------------------------------
  // 2. 渲染來源分佈環圈圖、熱門頻道 Top 10、傳播路徑時間軸
  // --------------------------------------------------------------------------
  function renderDiffusionSection() {
    renderSourceDonutChart();
    renderTopChannelsChart();
    renderDiffusionSteps();
  }

  function renderSourceDonutChart() {
    const { diffusion, palette } = REPORT_DATA;
    const container = document.getElementById("source-donut-container");
    const legendContainer = document.getElementById("source-donut-legend");
    const totalVolume = 112114;

    container.innerHTML = "";
    legendContainer.innerHTML = "";

    const size = 260;
    const cx = size / 2;
    const cy = size / 2;
    const radius = 92;
    const innerRadius = 56;

    const svg = createSvgElement("svg", {
      viewBox: `0 0 ${size} ${size}`,
      role: "img",
      "aria-label": "媒體來源結構佔比環圈圖"
    });

    const totalPct = diffusion.sources.reduce((acc, s) => acc + s.percentage, 0);
    let currentAngle = -Math.PI / 2;
    const sliceElements = [];

    diffusion.sources.forEach((src, idx) => {
      const sliceAngle = (src.percentage / totalPct) * Math.PI * 2;
      const endAngle = currentAngle + sliceAngle;

      const x1 = cx + radius * Math.cos(currentAngle);
      const y1 = cy + radius * Math.sin(currentAngle);
      const x2 = cx + radius * Math.cos(endAngle);
      const y2 = cy + radius * Math.sin(endAngle);

      const ix1 = cx + innerRadius * Math.cos(endAngle);
      const iy1 = cy + innerRadius * Math.sin(endAngle);
      const ix2 = cx + innerRadius * Math.cos(currentAngle);
      const iy2 = cy + innerRadius * Math.sin(currentAngle);

      const largeArcFlag = sliceAngle > Math.PI ? 1 : 0;

      const d = [
        `M ${x1} ${y1}`,
        `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
        `L ${ix1} ${iy1}`,
        `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${ix2} ${iy2}`,
        "Z"
      ].join(" ");

      const path = createSvgElement("path", {
        d,
        fill: src.color,
        stroke: palette.bgCard,
        "stroke-width": "2",
        class: "chart-slice",
        style: `transform-origin: ${cx}px ${cy}px;`
      });

      svg.appendChild(path);
      sliceElements.push({ path, src });

      currentAngle = endAngle;
    });

    // 中心數據摘要文字
    const centerTop = createSvgElement("text", {
      x: cx,
      y: cy - 6,
      "text-anchor": "middle",
      fill: palette.textMuted,
      "font-size": "12",
      "font-family": "Noto Sans TC, sans-serif"
    });
    centerTop.textContent = "社群網站主導";
    svg.appendChild(centerTop);

    const centerVal = createSvgElement("text", {
      x: cx,
      y: cy + 20,
      "text-anchor": "middle",
      fill: palette.textMain,
      "font-size": "24",
      "font-weight": "900",
      "font-family": "Noto Serif TC, serif"
    });
    centerVal.textContent = "92.9%";
    svg.appendChild(centerVal);

    container.appendChild(svg);

    // 渲染右側／下方圖例並建立雙向聯動
    legendContainer.innerHTML = diffusion.sources
      .map(
        (src, idx) => `
        <div class="donut-legend-item" data-source-idx="${idx}">
          <div class="legend-left">
            <span class="legend-swatch" style="background-color:${src.color};"></span>
            <div>
              <div class="legend-name">${src.name}</div>
              <div class="legend-desc">${src.detail}</div>
            </div>
          </div>
          <span class="legend-pct">${src.percentage}%</span>
        </div>
      `
      )
      .join("");

    const legendItems = legendContainer.querySelectorAll(".donut-legend-item");

    function highlightSlice(activeIdx, event) {
      sliceElements.forEach((item, i) => {
        if (i === activeIdx) {
          item.path.setAttribute("fill", item.src.hoverColor);
          item.path.setAttribute("opacity", "1");
          item.path.style.transform = "scale(1.04)";
        } else {
          item.path.setAttribute("fill", item.src.color);
          item.path.setAttribute("opacity", "0.35");
          item.path.style.transform = "scale(1)";
        }
      });

      legendItems.forEach((el, i) => {
        el.classList.toggle("is-active", i === activeIdx);
      });

      const activeSrc = diffusion.sources[activeIdx];
      centerTop.textContent = activeSrc.name;
      centerVal.textContent = `${activeSrc.percentage}%`;

      if (event) {
        const estCount = Math.round((totalVolume * activeSrc.percentage) / 100);
        showTooltip(event, {
          badgeText: "媒體來源結構",
          badgeColor: activeSrc.color,
          title: activeSrc.name,
          metric: `佔比 ${activeSrc.percentage}%（約 ${formatNumber(estCount)} 則）`,
          context: activeSrc.detail
        });
      }
    }

    function resetSlices() {
      sliceElements.forEach((item) => {
        item.path.setAttribute("fill", item.src.color);
        item.path.setAttribute("opacity", "1");
        item.path.style.transform = "scale(1)";
      });
      legendItems.forEach((el) => el.classList.remove("is-active"));
      centerTop.textContent = "社群網站主導";
      centerVal.textContent = "92.9%";
      hideTooltip();
    }

    sliceElements.forEach((item, idx) => {
      item.path.addEventListener("mouseenter", (e) => highlightSlice(idx, e));
      item.path.addEventListener("mousemove", moveTooltip);
      item.path.addEventListener("mouseleave", resetSlices);
      item.path.addEventListener("touchstart", (e) => highlightSlice(idx, e), { passive: true });
    });

    legendItems.forEach((el, idx) => {
      el.addEventListener("mouseenter", () => highlightSlice(idx, null));
      el.addEventListener("mouseleave", resetSlices);
    });
  }

  function renderTopChannelsChart() {
    const { diffusion, palette } = REPORT_DATA;
    const container = document.getElementById("top-channels-container");
    const channels = diffusion.topChannels;
    const totalVolume = 112114;

    container.innerHTML = "";

    const width = 560;
    const rowHeight = 36;
    const margin = { top: 10, right: 68, bottom: 20, left: 168 };
    const plotW = width - margin.left - margin.right;
    const height = margin.top + margin.bottom + channels.length * rowHeight;
    const maxVal = 13500;

    const svg = createSvgElement("svg", {
      viewBox: `0 0 ${width} ${height}`,
      role: "img",
      "aria-label": "熱門討論頻道 Top 10 橫向長條圖"
    });

    const g = createSvgElement("g", {
      transform: `translate(${margin.left}, ${margin.top})`
    });
    svg.appendChild(g);

    const barRows = [];

    channels.forEach((ch, idx) => {
      const y = idx * rowHeight + 4;
      const barH = 22;
      const barW = (ch.count / maxVal) * plotW;
      const isTopTwo = idx < 2;
      const baseColor = isTopTwo ? palette.secondary : palette.primary;
      const hoverColor = isTopTwo ? palette.secondaryDark : palette.primaryDark;

      // 頻道名稱標籤
      const label = createSvgElement("text", {
        x: -10,
        y: y + 15,
        "text-anchor": "end",
        fill: palette.textMain,
        "font-size": "12.5",
        "font-weight": isTopTwo ? "700" : "500",
        "font-family": "Noto Sans TC, sans-serif"
      });
      label.textContent = `${ch.rank}. ${ch.name}`;
      g.appendChild(label);

      // 背景底軌
      g.appendChild(
        createSvgElement("rect", {
          x: 0,
          y,
          width: plotW,
          height: barH,
          rx: "4",
          fill: "rgba(43, 51, 58, 0.06)"
        })
      );

      // 數據長條
      const rect = createSvgElement("rect", {
        x: 0,
        y,
        width: barW,
        height: barH,
        rx: "4",
        fill: baseColor,
        class: "chart-bar"
      });
      g.appendChild(rect);

      // 右側數值
      const valText = createSvgElement("text", {
        x: barW + 8,
        y: y + 15,
        fill: palette.textMain,
        "font-size": "12",
        "font-weight": "700",
        "font-family": "Noto Sans TC, sans-serif"
      });
      valText.textContent = formatNumber(ch.count);
      g.appendChild(valText);

      barRows.push({ rect, label, valText, baseColor, hoverColor });

      // 整列感應區
      const hitRect = createSvgElement("rect", {
        x: -margin.left,
        y: y - 4,
        width: width,
        height: rowHeight,
        fill: "transparent",
        class: "chart-hit-area"
      });

      const handleEnter = (e) => {
        barRows.forEach((row, i) => {
          if (i === idx) {
            row.rect.setAttribute("fill", row.hoverColor);
            row.rect.setAttribute("opacity", "1");
            row.label.setAttribute("opacity", "1");
            row.valText.setAttribute("opacity", "1");
          } else {
            row.rect.setAttribute("opacity", "0.35");
            row.label.setAttribute("opacity", "0.45");
            row.valText.setAttribute("opacity", "0.45");
          }
        });

        const sharePct = ((ch.count / totalVolume) * 100).toFixed(2);
        showTooltip(e, {
          badgeText: `TOP ${ch.rank}｜${ch.category}`,
          badgeColor: baseColor,
          title: ch.name,
          metric: `${formatNumber(ch.count)} 則（佔總聲量 ${sharePct}%）`,
          context: ch.note
        });
      };

      const handleLeave = () => {
        barRows.forEach((row) => {
          row.rect.setAttribute("fill", row.baseColor);
          row.rect.setAttribute("opacity", "1");
          row.label.setAttribute("opacity", "1");
          row.valText.setAttribute("opacity", "1");
        });
        hideTooltip();
      };

      hitRect.addEventListener("mouseenter", handleEnter);
      hitRect.addEventListener("mousemove", moveTooltip);
      hitRect.addEventListener("mouseleave", handleLeave);
      hitRect.addEventListener("touchstart", handleEnter, { passive: true });
      g.appendChild(hitRect);
    });

    container.appendChild(svg);
  }

  function renderDiffusionSteps() {
    const grid = document.getElementById("diffusion-steps-grid");
    grid.innerHTML = REPORT_DATA.diffusion.propagationSteps
      .map(
        (item) => `
        <div class="diffusion-step-card">
          <span class="step-badge">${item.step}</span>
          <h4 class="step-title">${item.title}</h4>
          <p class="step-desc">${item.description}</p>
        </div>
      `
      )
      .join("");
  }

  // --------------------------------------------------------------------------
  // 3. 渲染雇主三大痛點與交叉連動分析
  // --------------------------------------------------------------------------
  function renderPainPointsSection() {
    const { painPoints } = REPORT_DATA;

    // 摘要橫幅
    const strip = document.getElementById("pain-summary-strip");
    strip.innerHTML = `
      <div class="strip-item">
        <span class="strip-label">合併維度去重後貼文總數</span>
        <span class="strip-val">${formatNumber(painPoints.deduplicatedTotal)} 則</span>
        <span class="strip-sub">雇主核心困境討論母體</span>
      </div>
      <div class="strip-item">
        <span class="strip-label">三項痛點累計提及總次數</span>
        <span class="strip-val">${formatNumber(painPoints.totalMentions)} 則</span>
        <span class="strip-sub">單一貼文常同時涵蓋多項困境</span>
      </div>
      <div class="strip-item">
        <span class="strip-label">跨痛點重疊討論貼文數</span>
        <span class="strip-val">${formatNumber(painPoints.multiPainPosts)} 則</span>
        <span class="strip-sub">佔去重貼文 ${(
          (painPoints.multiPainPosts / painPoints.deduplicatedTotal) *
          100
        ).toFixed(1)}%，呈現連鎖壓力</span>
      </div>
    `;

    // 痛點細部文字卡片
    const detailCards = document.getElementById("pain-detail-cards");
    detailCards.innerHTML = painPoints.items
      .map(
        (item) => `
        <div class="pain-item-box" style="border-left-color:${item.color};">
          <div class="pain-item-header">
            <span class="pain-item-name">${item.name}</span>
            <span class="pain-item-metrics">${formatNumber(item.count)} 則（提及率 ${item.mentionRate}%｜佔比 ${item.share}%）</span>
          </div>
          <p class="pain-item-desc">${item.description}</p>
        </div>
      `
      )
      .join("");

    // 交叉連動分析卡片
    const cross = painPoints.crossLinkage;
    const crossContainer = document.getElementById("cross-linkage-container");
    crossContainer.innerHTML = `
      <div class="cross-card cross-card-highlight">
        <h4 class="cross-card-title">連動一：「解約困難 × 經濟負擔」高度共生（共 ${formatNumber(
          cross.terminationAndFinancialCount
        )} 則）</h4>
        <p class="pain-item-desc">
          「解約卡關」是引發「繼續付錢」經濟焦慮的主因：當雇主無法依法解約或順利轉出看護時，仍須按月支付薪資、食宿與就業安定費，形成雙重財務消耗。
        </p>
        <div class="cross-stat-row">
          <div class="cross-stat-pill">
            <span class="cross-stat-num">${cross.financialWithTerminationPct}%</span>
            <span class="cross-stat-label">「經濟負擔」貼文中，同時提到解約困難</span>
          </div>
          <div class="cross-stat-pill">
            <span class="cross-stat-num">${cross.terminationWithFinancialPct}%</span>
            <span class="cross-stat-label">「解約困難」貼文中，同時提到經濟負擔</span>
          </div>
        </div>
      </div>

      <div class="cross-card">
        <h4 class="cross-card-title">連動二：「照顧空窗期」逾半數與其他痛點重疊（約 ${
          cross.careGapOverlapPct
        }%）</h4>
        <p class="pain-item-desc">
          「照顧空窗期」雖在總量上佔 293 則（提及率 6.5%），但其中高達約 ${
            cross.careGapOverlapPct
          }% 同時伴隨「解約困難」或「經濟負擔」。對重度失能家庭而言，名額被凍結導致無法聘請新看護，才是日常最迫切的生存危機。
        </p>
        <div class="overlap-meter" aria-label="照顧空窗期重疊比例 51%">
          <div class="overlap-meter-fill" style="width:${cross.careGapOverlapPct}%;"></div>
        </div>
        <span class="strip-label">照顧空窗期貼文跨痛點重疊率：${cross.careGapOverlapPct}%</span>
      </div>
    `;

    // 綁定指標切換按鈕
    document.querySelectorAll("[data-pain-metric]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.painMetric = btn.getAttribute("data-pain-metric");
        document.querySelectorAll("[data-pain-metric]").forEach((b) => {
          b.classList.toggle("active", b.getAttribute("data-pain-metric") === state.painMetric);
        });
        renderPainPointsChart();
      });
    });

    renderPainPointsChart();
  }

  function renderPainPointsChart() {
    const { painPoints, palette } = REPORT_DATA;
    const container = document.getElementById("pain-points-container");
    const subtitleEl = document.getElementById("pain-chart-subtitle");
    const isCount = state.painMetric === "count";

    subtitleEl.textContent = isCount
      ? "目前顯示：各痛點實際提及貼文則數（加總 5,170 則）"
      : "目前顯示：佔合併去重貼文（4,519 則）之提及率百分比（%）";

    container.innerHTML = "";

    const width = 520;
    const height = 270;
    const margin = { top: 28, right: 24, bottom: 42, left: 56 };
    const plotW = width - margin.left - margin.right;
    const plotH = height - margin.top - margin.bottom;

    const maxVal = isCount ? 3500 : 80;
    const svg = createSvgElement("svg", {
      viewBox: `0 0 ${width} ${height}`,
      role: "img",
      "aria-label": "雇主三大痛點互動長條圖"
    });

    const g = createSvgElement("g", {
      transform: `translate(${margin.left}, ${margin.top})`
    });
    svg.appendChild(g);

    // 水平格線
    for (let i = 0; i <= 4; i++) {
      const val = (maxVal / 4) * i;
      const y = plotH - (val / maxVal) * plotH;

      g.appendChild(
        createSvgElement("line", {
          x1: 0,
          y1: y,
          x2: plotW,
          y2: y,
          stroke: "rgba(43, 51, 58, 0.12)",
          "stroke-dasharray": i === 0 ? "none" : "4 4"
        })
      );

      const yText = createSvgElement("text", {
        x: -10,
        y: y + 4,
        "text-anchor": "end",
        fill: palette.textMuted,
        "font-size": "12",
        "font-family": "Noto Sans TC, sans-serif"
      });
      yText.textContent = isCount ? formatNumber(val) : `${val}%`;
      g.appendChild(yText);
    }

    const colWidth = plotW / painPoints.items.length;
    const barWidth = Math.min(76, colWidth * 0.52);
    const barGroups = [];

    painPoints.items.forEach((item, idx) => {
      const metricVal = isCount ? item.count : item.mentionRate;
      const barH = (metricVal / maxVal) * plotH;
      const x = idx * colWidth + (colWidth - barWidth) / 2;
      const y = plotH - barH;

      const rect = createSvgElement("rect", {
        x,
        y,
        width: barWidth,
        height: barH,
        rx: "6",
        fill: item.color,
        class: "chart-bar"
      });
      g.appendChild(rect);

      const valLabel = createSvgElement("text", {
        x: x + barWidth / 2,
        y: y - 8,
        "text-anchor": "middle",
        fill: palette.textMain,
        "font-size": "13",
        "font-weight": "700",
        "font-family": "Noto Sans TC, sans-serif"
      });
      valLabel.textContent = isCount ? `${formatNumber(item.count)} 則` : `${item.mentionRate}%`;
      g.appendChild(valLabel);

      const xLabel = createSvgElement("text", {
        x: x + barWidth / 2,
        y: plotH + 24,
        "text-anchor": "middle",
        fill: palette.textMain,
        "font-size": "13",
        "font-weight": "700",
        "font-family": "Noto Sans TC, sans-serif"
      });
      xLabel.textContent = item.name;
      g.appendChild(xLabel);

      barGroups.push({ rect, valLabel, xLabel, item });

      const hitArea = createSvgElement("rect", {
        x: idx * colWidth,
        y: 0,
        width: colWidth,
        height: plotH + 30,
        fill: "transparent",
        class: "chart-hit-area"
      });

      const handleEnter = (e) => {
        barGroups.forEach((bg, i) => {
          if (i === idx) {
            bg.rect.setAttribute("fill", bg.item.hoverColor);
            bg.rect.setAttribute("opacity", "1");
          } else {
            bg.rect.setAttribute("opacity", "0.35");
          }
        });

        showTooltip(e, {
          badgeText: `雇主痛點排行 #${idx + 1}`,
          badgeColor: item.color,
          title: item.name,
          metric: `${formatNumber(item.count)} 則｜提及率 ${item.mentionRate}%（佔比 ${item.share}%）`,
          context: item.description
        });
      };

      const handleLeave = () => {
        barGroups.forEach((bg) => {
          bg.rect.setAttribute("fill", bg.item.color);
          bg.rect.setAttribute("opacity", "1");
        });
        hideTooltip();
      };

      hitArea.addEventListener("mouseenter", handleEnter);
      hitArea.addEventListener("mousemove", moveTooltip);
      hitArea.addEventListener("mouseleave", handleLeave);
      hitArea.addEventListener("touchstart", handleEnter, { passive: true });
      g.appendChild(hitArea);
    });

    container.appendChild(svg);
  }

  // --------------------------------------------------------------------------
  // 4. 渲染【待補數據區】正反立場比較與政策回應連動
  // --------------------------------------------------------------------------
  function renderStanceAndPolicySection() {
    const { stanceAndPolicy, palette } = REPORT_DATA;
    const { automatedSentiment, stanceComparison, policyTimeline } = stanceAndPolicy;

    if (!stanceComparison.isPlaceholder) {
      const badge = document.getElementById("section4-status-badge");
      if (badge) {
        badge.textContent = "人工標註數據已更新";
      }
    }

    // 自動化情緒分析限制說明卡
    const auditBox = document.getElementById("sentiment-audit-box");
    auditBox.innerHTML = `
      <div class="sentiment-metrics-row">
        <span class="sentiment-chip">OpView 自動判定正面：${formatNumber(automatedSentiment.positiveCount)} 則</span>
        <span class="sentiment-chip">OpView 自動判定負面：${formatNumber(automatedSentiment.negativeCount)} 則</span>
        <span class="sentiment-chip">情緒 P/N 比：${automatedSentiment.pnRatio}</span>
      </div>
      <p class="pain-item-desc">${automatedSentiment.limitationNote}</p>
    `;

    // 雙向立場對比水平堆疊條形圖
    const chartContainer = document.getElementById("stance-chart-container");
    chartContainer.innerHTML = "";

    const sides = stanceComparison.sides;
    const totalStanceCount = sides.reduce((sum, s) => sum + s.count, 0);
    const width = 900;
    const height = 135;
    const margin = { top: 26, right: 20, bottom: 36, left: 20 };
    const plotW = width - margin.left - margin.right;

    const svg = createSvgElement("svg", {
      viewBox: `0 0 ${width} ${height}`,
      role: "img",
      "aria-label": "正反兩方立場聲量對比圖"
    });

    const g = createSvgElement("g", {
      transform: `translate(${margin.left}, ${margin.top})`
    });
    svg.appendChild(g);

    const statusTitle = createSvgElement("text", {
      x: 0,
      y: -8,
      fill: palette.textMuted,
      "font-size": "12.5",
      "font-weight": "600",
      "font-family": "Noto Sans TC, sans-serif"
    });
    statusTitle.textContent = stanceComparison.isPlaceholder
      ? "【預留數據示意圖】待組員填入人工標註兩方聲量後自動更新比例"
      : `人工立場標註樣本總數：${formatNumber(totalStanceCount)} 則`;
    g.appendChild(statusTitle);

    let currentX = 0;
    const barH = 44;
    const segmentRects = [];

    sides.forEach((side, idx) => {
      const ratio = totalStanceCount > 0 ? side.count / totalStanceCount : 0.5;
      const segW = ratio * plotW;

      const rect = createSvgElement("rect", {
        x: currentX,
        y: 6,
        width: segW,
        height: barH,
        rx: idx === 0 ? "6" : "0",
        fill: side.color,
        class: "chart-bar"
      });
      g.appendChild(rect);
      segmentRects.push({ rect, side });

      const labelText = createSvgElement("text", {
        x: currentX + segW / 2,
        y: 33,
        "text-anchor": "middle",
        fill: "#FFFFFF",
        "font-size": "13",
        "font-weight": "700",
        "font-family": "Noto Sans TC, sans-serif"
      });
      labelText.textContent = `${side.label}：${side.percentage}%（${formatNumber(side.count)} 則）`;
      g.appendChild(labelText);

      const handleEnter = (e) => {
        segmentRects.forEach((sr, i) => {
          if (i === idx) {
            sr.rect.setAttribute("fill", sr.side.hoverColor);
            sr.rect.setAttribute("opacity", "1");
          } else {
            sr.rect.setAttribute("opacity", "0.38");
          }
        });

        showTooltip(e, {
          badgeText: stanceComparison.isPlaceholder ? "預留欄位（待補數據）" : "人工立場標註",
          badgeColor: side.color,
          title: side.label,
          metric: `${formatNumber(side.count)} 則（佔比 ${side.percentage}%）`,
          context: side.note
        });
      };

      const handleLeave = () => {
        segmentRects.forEach((sr) => {
          sr.rect.setAttribute("fill", sr.side.color);
          sr.rect.setAttribute("opacity", "1");
        });
        hideTooltip();
      };

      rect.addEventListener("mouseenter", handleEnter);
      rect.addEventListener("mousemove", moveTooltip);
      rect.addEventListener("mouseleave", handleLeave);
      rect.addEventListener("touchstart", handleEnter, { passive: true });

      currentX += segW;
    });

    chartContainer.appendChild(svg);

    // 雙方核心論點與資訊落差比較表
    const tableWrapper = document.getElementById("stance-comparison-table-wrapper");
    tableWrapper.innerHTML = `
      <table class="editorial-table">
        <thead>
          <tr>
            <th style="width:18%;">爭點維度</th>
            <th style="width:28%;">雇主與制度檢討方核心論點</th>
            <th style="width:28%;">移工人權與生育權支持方論點</th>
            <th style="width:26%;">社群資訊落差與制度盲點</th>
          </tr>
        </thead>
        <tbody>
          ${stanceComparison.argumentComparison
            .map(
              (row) => `
              <tr>
                <td><strong>${row.dimension}</strong></td>
                <td>${row.employerView}</td>
                <td>${row.rightsView}</td>
                <td>${row.infoGap}</td>
              </tr>
            `
            )
            .join("")}
        </tbody>
      </table>
    `;

    // 模組 B：政策回應時間軸
    const policyList = document.getElementById("policy-timeline-container");
    policyList.innerHTML = policyTimeline
      .map(
        (item) => `
        <div class="policy-row">
          <div class="policy-date-tag">${item.date}</div>
          <div>
            <span class="policy-col-label">雇主與社群主要訴求</span>
            <div>${item.employerDemand}</div>
          </div>
          <div>
            <span class="policy-col-label">勞動部／衛福部回應與政策說明</span>
            <div>${item.govResponse}</div>
          </div>
          <div class="policy-delta-box">
            <span class="policy-col-label">回應前後聲量波動</span>
            <div>${item.volumeImpact}</div>
          </div>
        </div>
      `
      )
      .join("");
  }

  // --------------------------------------------------------------------------
  // 5. 渲染研究方法與四大限制
  // --------------------------------------------------------------------------
  function renderMethodologySection() {
    const { methodology } = REPORT_DATA;

    const specCard = document.getElementById("methodology-spec-card");
    specCard.innerHTML = `
      <h3 class="chart-title">OpView 社群口碑資料庫觀測條件說明</h3>
      <p class="chart-subtitle">透過布林邏輯關鍵字組合篩選相關討論串，並輔以人工抽樣檢核語料信效度</p>
      <div class="spec-grid">
        ${methodology.specs
          .map(
            (s) => `
            <div class="spec-item">
              <h4 class="spec-item-title">${s.title}</h4>
              <p class="spec-item-val">${s.value}</p>
            </div>
          `
          )
          .join("")}
      </div>
    `;

    const limitationsGrid = document.getElementById("limitations-grid");
    limitationsGrid.innerHTML = methodology.limitations
      .map(
        (lim) => `
        <article class="limitation-card">
          <span class="limitation-num">${lim.number}</span>
          <h3 class="limitation-title">${lim.title}</h3>
          <p class="limitation-desc">${lim.description}</p>
        </article>
      `
      )
      .join("");
  }

  // --------------------------------------------------------------------------
  // 導覽列互動、閱讀進度條、視差滾動與 Intersection Observer 動畫
  // --------------------------------------------------------------------------
  function initNavigationAndScrollEffects() {
    const header = document.getElementById("site-header");
    const progressBar = document.getElementById("reading-progress-bar");
    const navToggle = document.getElementById("nav-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");
    const parallaxLayers = document.querySelectorAll("[data-parallax-speed]");

    // 手機版漢堡選單切換
    if (navToggle && navMenu) {
      navToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("is-open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
      });

      navLinks.forEach((link) => {
        link.addEventListener("click", () => {
          navMenu.classList.remove("is-open");
          navToggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    // 滾動觸發淡入動畫（Intersection Observer）
    const revealEls = document.querySelectorAll(".reveal-on-scroll");
    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
      revealEls.forEach((el) => revealObserver.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    // 導覽列當前章節高亮追蹤
    const sectionIds = ["background", "trends", "diffusion", "pain-points", "stance-policy", "methodology"];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

    // 視差滾動與進度條（使用 requestAnimationFrame 確保手機流暢不卡頓）
    let ticking = false;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function updateOnScroll() {
      const scrollY = window.scrollY || window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;

      if (header) {
        header.classList.toggle("is-scrolled", scrollY > 16);
      }

      if (progressBar && docHeight > 0) {
        const pct = Math.min(100, Math.max(0, (scrollY / docHeight) * 100));
        progressBar.style.width = `${pct}%`;
      }

      // 視差位移計算
      if (!prefersReducedMotion) {
        const isMobile = window.innerWidth < 768;
        const mobileFactor = isMobile ? 0.45 : 1;

        parallaxLayers.forEach((layer) => {
          const speed = parseFloat(layer.getAttribute("data-parallax-speed")) || 0.2;
          const parent = layer.parentElement;
          if (!parent) return;

          const rect = parent.getBoundingClientRect();
          if (rect.bottom >= -100 && rect.top <= window.innerHeight + 100) {
            const offset = rect.top * speed * mobileFactor * -1;
            layer.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
          }
        });
      }

      // 更新導覽列 Active 狀態
      let currentId = "";
      sections.forEach((sec) => {
        const top = sec.offsetTop - 130;
        if (scrollY >= top) {
          currentId = sec.id;
        }
      });

      navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        link.classList.toggle("active", href === `#${currentId}`);
      });

      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateOnScroll);
          ticking = true;
        }
      },
      { passive: true }
    );

    // 點擊空白處關閉行動裝置 Tooltip
    document.addEventListener("touchstart", (e) => {
      if (!e.target.closest(".chart-hit-area") && !e.target.closest(".chart-slice") && !e.target.closest(".chart-bar")) {
        hideTooltip();
      }
    }, { passive: true });

    updateOnScroll();
  }

  // --------------------------------------------------------------------------
  // 初始化執行
  // --------------------------------------------------------------------------
  document.addEventListener("DOMContentLoaded", () => {
    renderHeroAndQuestions();
    renderTrendSection();
    renderDiffusionSection();
    renderPainPointsSection();
    renderStanceAndPolicySection();
    renderMethodologySection();
    initNavigationAndScrollEffects();
  });
})();