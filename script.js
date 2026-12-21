/**
 * ============================================================================
 * 專題報導集中數據庫：REPORT_DATA
 * ============================================================================
 */
const REPORT_DATA = {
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

  // 0. 首頁資訊
  meta: {
    title: "長照問題下的移工政策：從外籍看護懷孕爭議，看見雇主的真實困境",
    subtitle: "以 OpView 觀測各大社群平台輿論，從雇主痛點與移工權益交鋒尋求制度解方",
    period: "觀測期間：2026/03/01 – 2026/10/31",
    leadText:
      "本報導以長照議題記者的第三方視角，透過 OpView 關鍵字觀測各大社群與新聞平台，剖析社會如何看待外籍移工的生育權、工作權益與雇主責任，期盼促成針對雇主痛點的政策討論。",
    projectInfo: [
      { label: "課程單位", value: "國立政治大學 社交與行動媒體" },
      { label: "製作組員", value: "丘羨陶（新聞四）、李芷涓（新聞三）、陳心容（哲學四）、<br />蔡心怡（韓文四）、劉家寧（傳二丙）" },
      { label: "指導老師", value: "鄭宇君" },
      { label: "發布日期", value: "2026 年 12 月 23 日" },
      { label: "社群數據來源", value: "OpView 意藍資訊" },
      { label: "協作工具", value: "ChatGPT、Claude、Gemini、Antigravity" }
    ],
    footerCredit:
      "國立政治大學｜社交與行動媒體專題報導｜資料來源：OpView 意藍資訊（2026/03–2026/10）",
    footerNote:
      "組員：丘羨陶、李芷涓、陳心容、蔡心怡、劉家寧｜指導老師：鄭宇君｜發布日期：2026年12月23日｜協作工具：ChatGPT、Claude、Gemini、Antigravity"
  },

  // 1. Threads 實際留言與 10/5 新聞影片截圖
  origin: {
    threadsComments: [
      {
        author: "長照家庭網友 A",
        time: "10/03",
        text: "雇主本身就是需要幫助的家庭！結果來沒幾個月老人沒人顧，還得多照顧一個孕婦？到底誰才要被照顧，當雇主是無償月子中心？"
      },
      {
        author: "網友 B",
        time: "10/04",
        text: "等了五個月好不容易盼到看護來台協助顧小孩，不到一個月就驗出懷孕，仲介還只能退半數費用，失聯超過 24 小時真的讓人崩潰。"
      },
      {
        author: "網友 C（討論制度面）",
        time: "10/05",
        text: "問題出在契約沒有明確退出機制，只要移工不同意轉出或返國，雇主不能單方解約也不能申請遞補，家庭照顧直接開天窗。"
      },
      {
        author: "網友 D（呼籲理解）",
        time: "10/05",
        text: "移工懷孕不該成為被懲罰的理由，但政府不能把所有照顧斷層與溝通成本都丟給單一雇主家庭承擔。"
      }
    ],
    newsScreenshots: [
      {
        src: "assets/tvbs-news-1005.jpg",
        caption: "TVBS 新聞（10/05）：「外傭懷孕不得解聘 雇主怨：變無償月子中心」",
        alt: "TVBS新聞 1005 新聞畫面截圖：外傭懷孕不得解聘，雇主怨變無償月子中心",
        url: "https://news.tvbs.com.tw/life/4032045"
      },
      {
        src: "assets/ctv-news-1005.jpg",
        caption: "中視新聞（10/05）：「印傭來台未滿 1 月驗出懷孕？！雇主傻眼仲介神隱？！」",
        alt: "中視新聞 20261005 主播報導畫面截圖",
        url: "https://today.line.me/tw/v3/article/mWpzR1m"
      },
      {
        src: "assets/tvbs-video-2.png",
        caption: "TVBS 訪問台灣看護雇主協會理事長張妲燕：配套沒做好不應全由雇主負擔",
        alt: "台灣看護雇主協會理事長張妲燕接受TVBS新聞訪問截圖",
        url: "https://news.tvbs.com.tw/life/4032045"
      },
      {
        src: "assets/tvbs-video-1.png",
        caption: "TVBS 影音報導（10/05）：雇主抱怨薪水照發不能解聘，反變全家照顧她",
        alt: "TVBS影音新聞截圖：外傭懷孕雇主崩潰",
        url: "https://news.tvbs.com.tw/life/4032045"
      },
      {
        src: "assets/tvbs-video-3.png",
        caption: "TVBS 新聞畫面：找人照顧長輩負擔反增，引爆長照家庭討論",
        alt: "TVBS新聞畫面截圖：找人照顧長輩負擔反增",
        url: "https://www.i-meihua.com/Article/Detail/57098"
      }
    ]
  },

  // 2. 法規沿革與 2025 勞動部指引
  regulations: {
    timeline: [
      {
        year: "2004",
        shortLabel: "取消定期健檢",
        title: "2004 年：取消入境後定期妊娠健檢",
        description: "基於醫療隱私與基本人權考量，廢除移工在台工作期間定期健康檢查中的妊娠檢查項目。"
      },
      {
        year: "2007",
        shortLabel: "取消入國3日內",
        title: "2007 年：取消入國 3 日內健檢妊娠檢查",
        description: "進一步取消移工入境台灣後 3 日內健康檢查的驗孕項目，避免入境初期即因懷孕遭退回。"
      },
      {
        year: "2015",
        shortLabel: "取消入境前檢查",
        title: "2015 年：全面取消移工入境前妊娠檢查",
        description: "配合性別平等與消除懷孕歧視之國際標準，正式取消移工來台前的強制妊娠檢查。"
      },
      {
        year: "2019",
        shortLabel: "總統府人權決議",
        title: "2019 年：發布「移工受聘期間懷孕及後續工作權益處理原則」",
        description: "總統府人權諮詢會決議，明文規定雇主不得因移工懷孕或分娩單方終止聘僱或強迫遣返，違者可依《就業服務法》廢止聘僱許可並處罰鍰。"
      },
      {
        year: "2025",
        shortLabel: "婦幼權益指引",
        title: "2025 年 1 月 6 日：勞動部發布「移工婦幼權益保障指引」",
        description: "彙整懷孕解僱禁止、轉換工作或返國待產選項、產檢健保資源及新生兒居留照護規範，成為現行實務依據。"
      }
    ],
    guidelines: [
      {
        title: "1. 不得因懷孕遭解僱",
        summary: "依《就業服務法》第 59 條與《性別平等工作法》，移工懷孕不構成解僱理由，雇主片面終止契約恐涉違法裁罰。",
        linkLabel: "就業服務法第59條 ↗",
        url: "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=N0090001&flno=59"
      },
      {
        title: "2. 申請轉換工作或暫停工作",
        summary: "移工可依身體狀況透過仲介協調調整工作內容，或與雇主協議請假返國待產。",
        linkLabel: "勞動部懷孕權益問答 ↗",
        url: "https://www.wda.gov.tw/News_Content.aspx?n=7F220D7E656BE749&s=1D37F97C58946030"
      },
      {
        title: "3. 協助安排產檢與健保",
        summary: "雇主應配合安排產檢時間與交通，移工納入全民健保，相關產檢與生產費用多可由健保給付。",
        linkLabel: "健保署移工健保說明 ↗",
        url: "https://www.nhi.gov.tw/Content_List.aspx?n=1BAF17B9EF0BC417"
      },
      {
        title: "4. 生產後子女可留台照護",
        summary: "若選擇留台生產，經合法申報後新生兒可依法享有醫療資源，雇主不得以此施壓。",
        linkLabel: "移民署新生兒居留規定 ↗",
        url: "https://www.immigration.gov.tw/5385/7344/7350/"
      },
      {
        title: "5. 合法轉換雇主與仲介協調",
        summary: "移工可選擇轉換工作內容或返國待產（返台後依約續聘），仲介應提供協調與翻譯服務。",
        linkLabel: "合法仲介查詢系統 ↗",
        url: "https://fw.wda.gov.tw/wda-employer/home/forbroker"
      }
    ]
  },

  // 3. 聲量趨勢與 3 月前導事件
  trend: {
    highlights: [
      {
        label: "觀測期間",
        value: "2026/03 – 10",
        note: "追蹤 8 個月跨平台社群與新聞討論",
        accent: "accent-slate"
      },
      {
        label: "累積總聲量",
        value: "112,114 則",
        note: "10 月單月貢獻逾 48,000 則核心聲量",
        accent: "accent-primary"
      },
      {
        label: "單日最高峰（10/14）",
        value: "7,497 則",
        note: "勞動部親上火線澄清補助傳言隔日衝頂",
        accent: "accent-secondary"
      }
    ],
    eightMonths: [
      { label: "03月", count: 7420, context: "BBC 報導泰博科技女工案、3/17 事實查核中心澄清「150萬」傳言" },
      { label: "04月", count: 8150, context: "4/30 出現 1,966 則討論波峰，聚焦外籍看護放寬與勞健保制度" },
      { label: "05月", count: 8690, context: "5 月雇主大遊行後勞動部承諾擴大喘息服務上限" },
      { label: "06月", count: 9120, context: "6 月底單日破千則討論，長照家庭分享聘僱空窗經驗" },
      { label: "07月", count: 9540, context: "仲介轉出等待期在雇主社團持續發酵" },
      { label: "08月", count: 10180, context: "暑期照護人力吃緊，產檢請假議題受關注" },
      { label: "09月", count: 10918, context: "Threads 零星討論缺乏合意解約機制" },
      { label: "10月", count: 48096, context: "10/3 Threads 貼文引爆、10/13 勞動部闢謠、媒體深度追蹤" }
    ],
    octoberDaily: {
      dates: [
        "10/01", "10/02", "10/03", "10/04", "10/05", "10/06", "10/07", "10/08", "10/09", "10/10",
        "10/11", "10/12", "10/13", "10/14", "10/15", "10/16", "10/17", "10/18", "10/19", "10/20",
        "10/21", "10/22", "10/23", "10/24", "10/25", "10/26", "10/27", "10/28", "10/29", "10/30", "10/31"
      ],
      counts: [
        149, 290, 250, 195, 1840, 4755, 3123, 1535, 848, 804,
        903, 889, 4129, 7497, 4021, 2753, 1450, 718, 614, 1964,
        4779, 1336, 695, 526, 628, 512, 845, 1078, 458, 385, 414
      ],
      dailyContext: {
        "10/03": "雇主於 Threads 發文求助，引爆關注",
        "10/05": "TVBS、中視等新聞台報導，社群出現「無償月子中心」熱議",
        "10/06": "醞釀期波峰（4,755 則）：制度責任不對等引發廣泛共鳴",
        "10/13": "勞動部澄清家事移工無育嬰留停津貼，並說明 1966 喘息服務",
        "10/14": "全期最高峰（7,497 則）：官方回應反引發制度細節與對立討論",
        "10/21": "媒體深度追蹤長照空窗案例，再創 4,779 則波峰"
      },
      stages: [
        {
          id: "brewing",
          name: "醞釀期（10/03–10/09）",
          startIndex: 2,
          endIndex: 8,
          color: "#384E68",
          peakDate: "10/06",
          peakCount: 4755,
          title: "Threads 求助文點燃「無償月子中心」爭議",
          description: "10/03 雇主發文後經 TVBS、中視轉載，10/06 衝上 4,755 則。"
        },
        {
          id: "outbreak",
          name: "爆發期（10/09–10/18）",
          startIndex: 8,
          endIndex: 17,
          color: "#E0823D",
          peakDate: "10/14",
          peakCount: 7497,
          title: "勞動部闢謠隔日衝上全期最高 7,497 則",
          description: "10/13 勞動部闢謠補助傳言後，社群轉向質疑合意解約與長照配套。"
        },
        {
          id: "diffusion",
          name: "擴散期（10/18–10/31）",
          startIndex: 17,
          endIndex: 30,
          color: "#4E8D91",
          peakDate: "10/21",
          peakCount: 4779,
          title: "個案報導延燒，聚焦空窗期與喘息服務",
          description: "10/20 媒體個案追蹤帶動 10/21 再掀 4,779 則討論高峰。"
        }
      ]
    },
    bubbleTrend: {
      dates: ["10/04", "10/05", "10/06", "10/07", "10/08", "10/09", "10/10"],
      days: [
        [
          ["Threads", "Threads關鍵字搜尋", 53],
          ["Facebook粉絲團", "中視新聞", 42],
          ["Facebook粉絲團", "TFC 台灣事實查核中心", 29],
          ["Facebook粉絲團", "ETtoday新聞雲", 23],
          ["Facebook粉絲團", "風傳媒", 18],
          ["YouTube", "中天新聞", 11],
          ["Facebook粉絲團", "台聯黨", 7],
          ["Threads", "名辰 mingchen", 4]
        ],
        [
          ["Facebook粉絲團", "中視新聞", 522],
          ["Facebook粉絲團", "ETtoday新聞雲", 517],
          ["Facebook粉絲團", "台聯黨", 425],
          ["Facebook粉絲團", "東森新聞", 221],
          ["YouTube", "中視新聞", 132],
          ["Facebook粉絲團", "中時新聞網", 86],
          ["Threads", "Threads關鍵字搜尋", 85],
          ["YouTube", "TVBS選新聞", 56]
        ],
        [
          ["Facebook粉絲團", "TVBS 新聞", 2375],
          ["Ptt", "Gossiping", 816],
          ["Facebook粉絲團", "中視新聞", 674],
          ["Threads", "Threads關鍵字搜尋", 644],
          ["YouTube", "TVBS選新聞", 332],
          ["Threads", "洪申翰", 175],
          ["Facebook粉絲團", "自由時報評論網", 160],
          ["Facebook粉絲團", "台聯黨", 122]
        ],
        [
          ["Threads", "Threads關鍵字搜尋", 1545],
          ["Facebook粉絲團", "TVBS 新聞", 621],
          ["Facebook粉絲團", "Z9 的看板", 446],
          ["Ptt", "Gossiping", 335],
          ["Facebook粉絲團", "中視新聞", 247],
          ["Threads", "洪申翰", 109],
          ["YouTube", "TVBS選新聞", 73],
          ["Facebook粉絲團", "台聯黨", 60]
        ],
        [
          ["Threads", "Threads關鍵字搜尋", 1173],
          ["Facebook粉絲團", "TVBS 新聞", 197],
          ["Threads", "巧芸", 163],
          ["Facebook粉絲團", "中視新聞", 96],
          ["Facebook粉絲團", "台聯黨", 49],
          ["YouTube", "TVBS選新聞", 38],
          ["Facebook粉絲團", "聯合報", 27],
          ["Mobile01", "時事_台灣新聞", 21]
        ],
        [
          ["Threads", "Threads關鍵字搜尋", 500],
          ["Ptt", "Gossiping", 197],
          ["Facebook粉絲團", "TVBS 新聞", 127],
          ["Threads", "巧芸", 127],
          ["Facebook粉絲團", "中視新聞", 26],
          ["YouTube", "TVBS選新聞", 24],
          ["Facebook粉絲團", "台灣民眾黨", 10],
          ["YouTube", "國民大會", 10]
        ],
        [
          ["Threads", "Threads關鍵字搜尋", 571],
          ["Threads", "巧芸", 114],
          ["Facebook粉絲團", "TVBS 新聞", 61],
          ["Ptt", "Gossiping", 33],
          ["Facebook粉絲團", "中視新聞", 27],
          ["YouTube", "TVBS選新聞", 24],
          ["Facebook粉絲團", "Yahoo!奇摩新聞", 24],
          ["Facebook粉絲團", "勞動部", 22]
        ]
      ]
    },
    marchEvents: [
      {
        date: "2026/03/08",
        title: "BBC 中文報導泰博科技移工工會案",
        summary: "菲律賓女性移工指控公司宿舍規範與「懷孕將被解僱遣返」警告；勞動部回應絕不容忍打壓結社權。",
        quote: "「台灣企業依勞基法根本不敢辭退懷孕移工⋯⋯」部分網友反指勞資資訊不對等。"
      },
      {
        date: "2026/03/13",
        title: "社群抨擊移工生育福利與政府建議",
        summary: "網友質疑雇主被迫承擔懷孕照護，另有 Threads 貼文建議提供 1955 正式支持與參考國外做法。",
        quote: "「雇主本身就是需要幫助的家庭！結果來沒幾個月！老人沒人顧！還得多照顧一個莫名其妙的孕婦？到底誰才要被照顧！當雇主是月子中心？」"
      },
      {
        date: "2026/03/17 – 03/19",
        title: "事實查核澄清「150萬」＆看護放寬",
        summary: "TFC 查核中心澄清「每位懷孕移工全民負擔 150 萬」，網友要求公開就安費核銷帳冊並呼籲勞健保與商業保險脫鉤。",
        quote: "「沒有歷年就安費所有核銷帳冊公布，以及所有就安基金會開會紀錄，不公布帳冊及會議記錄，只是說只補助哪些？無法服眾！ 又一個擠牙膏式的懷孕安置費的期限說明！」"
      }
    ]
  },

  // 4. 來源分佈與熱門頻道
  diffusion: {
    sources: [
      { name: "社群網站", percentage: 93.0, color: "#4E8D91", hoverColor: "#336669", detail: "Threads 與 Facebook 粉專為主戰場" },
      { name: "討論區", percentage: 3.7, color: "#E0823D", hoverColor: "#B86223", detail: "PTT 八卦版聚焦社福公平性" },
      { name: "新聞媒體", percentage: 3.2, color: "#384E68", hoverColor: "#233345", detail: "LINE TODAY、Yahoo 新聞留言區" },
      { name: "部落格", percentage: 0.1, color: "#98C1B6", hoverColor: "#6B998D", detail: "長照與法規解析文章" }
    ],
    topChannels: [
      { rank: 1, name: "Threads 關鍵字搜尋", count: 13724, category: "社群平台" },
      { rank: 2, name: "FB 台聯黨", count: 10060, category: "政黨粉專" },
      { rank: 3, name: "ETtoday新聞雲", count: 5049, category: "新聞粉專" },
      { rank: 4, name: "東森新聞", count: 4759, category: "新聞粉專" },
      { rank: 5, name: "東森財經", count: 4165, category: "新聞粉專" },
      { rank: 6, name: "中時新聞網", count: 3930, category: "新聞粉專" },
      { rank: 7, name: "Yahoo!奇摩新聞", count: 3881, category: "入口新聞" },
      { rank: 8, name: "TVBS 新聞", count: 3818, category: "新聞粉專" }
    ]
  },

  // 5. 正反立場實際言論
  stance: {
    conQuotes: [
      {
        source: "FB 粉專－台聯黨",
        text: "「台聯黨要請問 #勞動部：外勞來台驗孕和檢驗愛滋哪裡有人權問題？為何以人權為名不願提出修法？難道只有外勞有人權，台灣人沒有人權？」"
      },
      {
        source: "社群網友留言（聚焦勞健保與商業保險）",
        text: "「移工應該採用私人商業保險，把移工勞保跟商業保險脫鉤，我們去別的國家並非享有一般公民保險資格。」"
      },
      {
        source: "社群網友留言（聚焦雇主負擔）",
        text: "「移工懷孕後只要死不承認或把小孩丟到機構，就能繼續黑工？這機制恐排擠急需安置的台灣小孩！」"
      },
      {
        source: "Threads 貼文",
        text: "「很多家庭是因為老人、小孩需要照顧，才花錢請外籍看護或幫傭。如果移工懷孕後無法繼續工作，老人誰照顧？小孩誰顧？替代人力誰安排？政府很會宣導移工的生育保障，卻有沒有想過雇主的實際困境？保障生育權是一回事，但沒有完善配套，難道不是把風險丟給台灣家庭承擔？」"
      },
      {
        source: "Facebook 勞動部澄清貼文下的留言",
        text: "「看護工是來照顧病人的，申請需要費用，時間；外看來台灣之後，薪水，就業安定費，負擔食宿水電，都是僱主在付。⋯⋯勞動部可以仔細去考量好長照家庭的狀況嗎？請外看照顧病人是要分擔，是因為家屬要上班賺錢，不是請外看來添亂的！外看有人權，台灣長照家庭家屬沒人權嗎？」"
      }
    ],
    proQuotes: [
      {
        source: "FB 粉專－移工在台灣（積極回覆網友共 52 則）",
        text: "「很多人幻想新加坡模式，但新加坡雇主每月要繳 7,200 元 Levy、12 萬保證金，且移工沒健保，生病住院 100% 由雇主私人負擔，各國政治經濟狀況不同。」"
      },
      {
        source: "FB 粉專－移工在台灣（分享衛教經驗）",
        text: "「遇過快 35 歲來台工作逾 10 年終於懷孕的移工媽媽，有為人母的喜悅，也懷著無法繼續照顧阿公阿嬤的愧疚。若社會多點理解，就不會讓她們覺得懷孕是罪。」"
      },
      {
        source: "FB 粉專－移工在台灣（點出強制遣返風險）",
        text: "「強行遣返實務上就是在逼移工立刻逃跑，到時候不只長輩沒人顧，雇主還得承擔失聯後的漫長遞補空窗期；禁止懷孕歧視更是 CEDAW 國際公約精神。」"
      },
      {
        source: "婦女新知 / 公民行動影音庫 / 勞動部 IG",
        text: "發布新聞稿與 Reels 強調：不應強化雇主與移工對立，而應正視並解決長照體系的結構問題。"
      }
    ]
  },

  // 6. 雇主痛點
  painPoints: {
    deduplicatedTotal: 4519,
    items: [
      {
        id: "termination",
        name: "解約困難",
        count: 3035,
        mentionRate: 67.2,
        color: "#E0823D",
        hoverColor: "#B86223",
        description: "移工不願轉出或返國時，雇主無法單方解約也不能另聘，陷入零和談判。"
      },
      {
        id: "financial",
        name: "經濟負擔",
        count: 1842,
        mentionRate: 40.8,
        color: "#4E8D91",
        hoverColor: "#336669",
        description: "每月 2,000 元就安費、仲介費、產假前薪資與額外食宿及替代人力費用。"
      },
      {
        id: "careGap",
        name: "照顧空窗期",
        count: 293,
        mentionRate: 6.5,
        color: "#384E68",
        hoverColor: "#233345",
        description: "8 週產假加上等待遞補常達 3–4 個月，家中長輩或病人照護出現斷層。"
      }
    ],
    demands: [
      { title: "填補空窗期", text: "建立照護不中斷機制，提高 52 天喘息服務上限，由政府承擔銜接責任。" },
      { title: "快速退場機制", text: "建立「不適任快速解約機制」與第三方裁決，避免契約無限期卡住。" },
      { title: "減輕經濟負擔", text: "檢討或取消就安費、成立長照基金分攤安置費，反對家事移工納勞退加重家庭負擔。" },
      { title: "區分社福與篩選", text: "釐清外籍與本國社福界線，並建立更嚴格的來源國事前說明與協調機制。" }
    ]
  },

  // 7. 政策建議與結論
  policy: {
    recommendations: [
      {
        num: "建議 01｜照顧空窗期",
        title: "建立「照護不中斷」機制",
        text: "落實 5 月雇主遊行後承諾，提高現行 52 日喘息與短照上限，於遞補空窗（常達 3–4 個月）提供政府銜接人力或補助，並簡化且公開遞補等待時間。"
      },
      {
        num: "建議 02｜解約困難",
        title: "設立第三方協調與退場機制",
        text: "在維持「不得因懷孕解僱」原則下，設立中立第三方調處與裁決機制並明訂處理期限，讓無法履約時有明確退場程序，不再讓雇主獨自承擔。"
      },
      {
        num: "建議 03｜制度不信任",
        title: "強化雙向溝通與預防機制",
        text: "基於 CEDAW 人權原則不建議恢復強制驗孕，而是由仲介與政府於聘僱前提供雙向權益說明與衛教，並以透明契約與配套補償回應雇主疑慮。"
      }
    ],
    conclusion: {
      title: "結論：讓家庭照顧不中斷，才是長照 3.0 的核心關鍵",
      paragraphs: [
        "外籍看護懷孕爭議表面上是雇主與移工的對立，實際反映的是長照體系的結構問題。從 10 月 3 日貼文曝光與 10 月 13 日勞動部澄清後的兩波聲量高峰可見，雇主焦慮源於照顧空窗、解約困難與經濟負擔。",
        "另一方面，不得因懷孕解僱或強迫遣返是基於人權與性別平等的國際公約精神；若強制遣返反而會逼使移工失聯，讓雇主面臨更長的空窗期。唯有政府補足照顧缺口、分攤成本並建立可預期的退場機制，才能同時保障雇主、移工與被照顧者。"
      ]
    }
  }
};

/**
 * ============================================================================
 * 專題互動引擎與 SVG 圖表渲染
 * ============================================================================
 */
(function () {
  "use strict";

  const state = {
    trendMode: "eightMonths",
    selectedStageId: null,
    painMetric: "count",
    activeDonutIndex: null,
    activeRegIndex: 4 // 預設顯示 2025 指引
  };

  function formatNumber(num) {
    return Number(num).toLocaleString("zh-TW");
  }

  function createSvgElement(tag, attrs = {}) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    return el;
  }

  // Tooltip 控制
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
    if (x + rect.width > window.innerWidth - 12) x = Math.max(12, clientX - rect.width - pad);
    if (y + rect.height > window.innerHeight - 12) y = Math.max(12, clientY - rect.height - pad);
    tooltipEl.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }

  function hideTooltip() {
    if (!tooltipEl) return;
    tooltipEl.classList.remove("is-visible");
    tooltipEl.setAttribute("aria-hidden", "true");
  }

  // 0. 渲染 Hero 與專案資訊
  function renderHero() {
    const { meta } = REPORT_DATA;
    document.getElementById("hero-period").textContent = meta.period;
    document.getElementById("hero-title").textContent = meta.title;
    document.getElementById("hero-subtitle").textContent = meta.subtitle;
    document.getElementById("hero-lead-text").textContent = meta.leadText;
    document.getElementById("footer-credit").textContent = meta.footerCredit;
    document.getElementById("footer-note").textContent = meta.footerNote;

    document.getElementById("hero-meta-grid").innerHTML = meta.projectInfo
      .map((item) => `<div class="hero-meta-item"><strong>${item.label}：</strong>${item.value}</div>`)
      .join("");
  }

  // 1. 渲染 10/3 Threads 留言跳出動畫 & 新聞截圖燈箱
  let commentTimers = [];
  function playThreadsCommentsAnimation() {
    commentTimers.forEach((t) => clearTimeout(t));
    commentTimers = [];
    const container = document.getElementById("threads-comments-stream");
    const items = REPORT_DATA.origin.threadsComments;
    container.innerHTML = items
      .map(
        (c) => `
        <div class="threads-comment-item">
          <div class="comment-meta">
            <span class="comment-author">${c.author}</span>
            <span>${c.time}</span>
          </div>
          <div>${c.text}</div>
        </div>
      `
      )
      .join("");

    const nodes = container.querySelectorAll(".threads-comment-item");
    nodes.forEach((node, idx) => {
      const timer = setTimeout(() => {
        node.classList.add("is-popped");
      }, 350 + idx * 550);
      commentTimers.push(timer);
    });
  }

  function renderOriginSection() {
    const { origin } = REPORT_DATA;
    playThreadsCommentsAnimation();

    document.getElementById("replay-threads-btn").addEventListener("click", playThreadsCommentsAnimation);

    const grid = document.getElementById("news-screenshots-grid");
    grid.innerHTML = origin.newsScreenshots
      .map(
        (shot) => `
        <a class="news-shot-item" href="${shot.url}" target="_blank" rel="noopener noreferrer" aria-label="開啟報導：${shot.caption}">
          <img src="${shot.src}" alt="${shot.alt}" loading="lazy" />
          <span class="news-shot-caption">${shot.caption}</span>
        </a>
      `
      )
      .join("");
  }

  // 2. 渲染法規沿革時間軸與 2025 指引
  function renderRegulationsSection() {
    const { timeline, guidelines } = REPORT_DATA.regulations;
    const track = document.getElementById("reg-horizontal-track");
    const detailCard = document.getElementById("reg-detail-card");

    function updateRegDetail() {
      const item = timeline[state.activeRegIndex];
      detailCard.innerHTML = `
        <span class="reg-year-badge">${item.year} 年</span>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      `;
      track.querySelectorAll(".reg-node-btn").forEach((btn, idx) => {
        const active = idx === state.activeRegIndex;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });
    }

    track.innerHTML = timeline
      .map(
        (item, idx) => `
        <button type="button" class="reg-node-btn ${idx === state.activeRegIndex ? "is-active" : ""}" role="tab" data-reg-idx="${idx}">
          <span class="reg-node-year">${item.year}</span>
          <span class="reg-node-dot"></span>
          <span class="reg-node-label">${item.shortLabel}</span>
        </button>
      `
      )
      .join("");

    track.querySelectorAll(".reg-node-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeRegIndex = Number(btn.dataset.regIdx);
        updateRegDetail();
      });
    });
    updateRegDetail();

    document.getElementById("guideline-cards-grid").innerHTML = guidelines
      .map(
        (g) => `
        <article class="guideline-item">
          <div>
            <h4>${g.title}</h4>
            <p>${g.summary}</p>
          </div>
          <a href="${g.url}" target="_blank" rel="noopener noreferrer" class="source-pill-link">${g.linkLabel}</a>
        </article>
      `
      )
      .join("");
  }

  // 3. 渲染聲量趨勢與 3 月事件
  function renderTrendSection() {
    const { trend } = REPORT_DATA;
    document.getElementById("trend-kpi-grid").innerHTML = trend.highlights
      .map(
        (kpi) => `
        <article class="kpi-card ${kpi.accent}">
          <span class="kpi-label">${kpi.label}</span>
          <span class="kpi-value tabular-nums">${kpi.value}</span>
          <span class="kpi-note">${kpi.note}</span>
        </article>
      `
      )
      .join("");

    document.querySelectorAll("[data-trend-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.trendMode = btn.dataset.trendMode;
        state.selectedStageId = null;
        document.querySelectorAll("[data-trend-mode]").forEach((b) =>
          b.classList.toggle("active", b.dataset.trendMode === state.trendMode)
        );
        drawTrendChart();
      });
    });

    drawTrendChart();

    document.getElementById("march-events-grid").innerHTML = trend.marchEvents
      .map(
        (ev) => `
        <article class="march-card">
          <span class="march-card-date">${ev.date}</span>
          <h4>${ev.title}</h4>
          <p>${ev.summary}</p>
          <div class="march-quote">${ev.quote}</div>
        </article>
      `
      )
      .join("");

    renderBubbleTrend();
  }

  function renderBubbleTrend() {
    const { bubbleTrend } = REPORT_DATA.trend;
    const chart = document.getElementById("bubble-trend-chart");
    const legend = document.getElementById("bubble-trend-legend");
    const width = 820;
    const height = 470;
    const pad = { top: 28, right: 24, bottom: 58, left: 58 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;
    const maxCount = Math.max(...bubbleTrend.days.flat().map(([, , count]) => count));
    const colors = new Map();
    const getColor = (source, channel) => {
      const key = `${source}|${channel}`;
      if (!colors.has(key)) {
        const hue = Math.round((colors.size * 137.508) % 360);
        colors.set(key, `hsl(${hue} 66% 47%)`);
      }
      return colors.get(key);
    };

    const svg = createSvgElement("svg", {
      viewBox: `0 0 ${width} ${height}`,
      class: "svg-chart",
      role: "group",
      "aria-label": "10月4日至10日各平台熱門頻道聲量排名氣泡圖"
    });
    const getY = (rank) => pad.top + ((rank - 1) / 7) * plotH;
    const getX = (index) => pad.left + (index / (bubbleTrend.dates.length - 1)) * plotW;

    for (let rank = 1; rank <= 8; rank += 1) {
      const y = getY(rank);
      svg.appendChild(createSvgElement("line", {
        x1: pad.left,
        y1: y,
        x2: width - pad.right,
        y2: y,
        class: "bubble-grid-line"
      }));
      const label = createSvgElement("text", {
        x: pad.left - 12,
        y: y + 4,
        "text-anchor": "end",
        class: "chart-axis-text tabular-nums"
      });
      label.textContent = rank;
      svg.appendChild(label);
    }

    bubbleTrend.dates.forEach((date, dateIndex) => {
      const x = getX(dateIndex);
      const dateLabel = createSvgElement("text", {
        x,
        y: height - pad.bottom + 27,
        "text-anchor": "middle",
        class: "chart-axis-text"
      });
      dateLabel.textContent = date;
      svg.appendChild(dateLabel);

      bubbleTrend.days[dateIndex].forEach(([source, channel, count], rankIndex) => {
        const rank = rankIndex + 1;
        const color = getColor(source, channel);
        const radius = Math.max(6, Math.sqrt(count / maxCount) * 31);
        const bubble = createSvgElement("circle", {
          cx: x,
          cy: getY(rank),
          r: radius,
          fill: color,
          "fill-opacity": 0.66,
          stroke: color,
          "stroke-width": 1.5,
          class: "chart-node bubble-node",
          tabindex: 0,
          role: "button",
          "aria-label": `${date}，排名第${rank}，${source} ${channel}，${formatNumber(count)} 則`
        });
        const tooltip = {
          badgeText: source,
          badgeColor: color,
          title: `${channel}｜${date} 排名第${rank}`,
          metric: `${formatNumber(count)} 則`
        };
        bubble.addEventListener("mouseenter", (event) => showTooltip(event, tooltip));
        bubble.addEventListener("mousemove", moveTooltip);
        bubble.addEventListener("mouseleave", hideTooltip);
        bubble.addEventListener("focus", () => {
          const rect = bubble.getBoundingClientRect();
          showTooltip({ clientX: rect.left + rect.width / 2, clientY: rect.top + rect.height / 2 }, tooltip);
        });
        bubble.addEventListener("blur", hideTooltip);
        svg.appendChild(bubble);
      });
    });

    chart.replaceChildren(svg);
    legend.innerHTML = Array.from(colors, ([key, color]) => {
      const [source, channel] = key.split("|");
      return `
        <div class="bubble-legend-item">
          <span class="bubble-legend-swatch" style="--bubble-color:${color}" aria-hidden="true"></span>
          <span>${source}｜${channel}</span>
        </div>
      `;
    }).join("");
  }

  function drawTrendChart() {
    const { trend, palette } = REPORT_DATA;
    const container = document.getElementById("trend-chart-container");
    const phaseBar = document.getElementById("trend-phase-bar");
    const milestonePanel = document.getElementById("trend-milestone-panel");
    const titleEl = document.getElementById("trend-chart-title");
    const subtitleEl = document.getElementById("trend-chart-subtitle");

    container.innerHTML = "";
    const isOctober = state.trendMode === "octoberStages";

    if (isOctober) {
      titleEl.textContent = "10 月爆發期每日聲量（10/01 – 10/31）";
      subtitleEl.textContent = "懸停數據點檢視當日事件脈絡";
      phaseBar.style.display = "flex";
      const stages = trend.octoberDaily.stages;
      phaseBar.innerHTML = stages
        .map(
          (st) => `
          <button type="button" class="phase-pill ${state.selectedStageId === st.id ? "active" : ""}" data-stage-id="${st.id}">
            <span class="phase-dot" style="background:${st.color}"></span>
            <span>${st.name}</span>
          </button>
        `
        )
        .join("");

      phaseBar.querySelectorAll(".phase-pill").forEach((pill) => {
        pill.addEventListener("click", () => {
          const sid = pill.dataset.stageId;
          state.selectedStageId = state.selectedStageId === sid ? null : sid;
          drawTrendChart();
        });
      });

      milestonePanel.style.display = "grid";
      milestonePanel.innerHTML = stages
        .map(
          (st) => `
          <article class="milestone-card ${state.selectedStageId === st.id ? "is-highlighted" : ""}" style="border-top: 3px solid ${st.color}">
            <span class="milestone-tag" style="color:${st.color}">${st.name}｜高峰 ${st.peakDate}（${formatNumber(st.peakCount)} 則）</span>
            <h4 class="milestone-title">${st.title}</h4>
            <p class="milestone-desc">${st.description}</p>
          </article>
        `
        )
        .join("");
    } else {
      titleEl.textContent = "全期 8 個月月度聲量走勢（2026/03 – 2026/10）";
      subtitleEl.textContent = "3–9 月維持基礎討論，10 月單月爆衝至 48,096 則";
      phaseBar.style.display = "none";
      milestonePanel.style.display = "none";
    }

    const width = 920;
    const height = 340;
    const pad = { top: 28, right: 28, bottom: 48, left: 62 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    const labels = isOctober ? trend.octoberDaily.dates : trend.eightMonths.map((d) => d.label);
    const values = isOctober ? trend.octoberDaily.counts : trend.eightMonths.map((d) => d.count);
    const maxVal = isOctober ? 8000 : 52000;
    const yTicks = isOctober ? [0, 2000, 4000, 6000, 8000] : [0, 12500, 25000, 37500, 50000];

    const getX = (i) => pad.left + (i / (labels.length - 1)) * plotW;
    const getY = (v) => pad.top + plotH - (v / maxVal) * plotH;

    const svg = createSvgElement("svg", { viewBox: `0 0 ${width} ${height}`, class: "svg-chart" });

    // 階段底色
    if (isOctober) {
      trend.octoberDaily.stages.forEach((st) => {
        const x1 = getX(st.startIndex);
        const x2 = getX(st.endIndex);
        const dimmed = state.selectedStageId && state.selectedStageId !== st.id;
        svg.appendChild(
          createSvgElement("rect", {
            x: x1,
            y: pad.top,
            width: Math.max(4, x2 - x1),
            height: plotH,
            fill: st.color,
            opacity: dimmed ? 0.03 : 0.1
          })
        );
      });
    }

    // 格線
    yTicks.forEach((tick) => {
      const y = getY(tick);
      svg.appendChild(createSvgElement("line", { x1: pad.left, y1: y, x2: width - pad.right, y2: y, class: "chart-grid-line" }));
      const txt = createSvgElement("text", { x: pad.left - 10, y: y + 4, "text-anchor": "end", class: "chart-axis-text tabular-nums" });
      txt.textContent = formatNumber(tick);
      svg.appendChild(txt);
    });

    // 折線與面積
    const pts = values.map((v, i) => [getX(i), getY(v)]);
    const lineD = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
    const areaD = `${lineD} L${pts[pts.length - 1][0].toFixed(1)},${pad.top + plotH} L${pts[0][0].toFixed(1)},${pad.top + plotH} Z`;

    svg.appendChild(createSvgElement("path", { d: areaD, fill: palette.primary, opacity: 0.14 }));
    svg.appendChild(createSvgElement("path", { d: lineD, fill: "none", stroke: palette.primaryDark, "stroke-width": 3 }));

    // X 軸標籤與資料點
    labels.forEach((lbl, i) => {
      const x = getX(i);
      const y = getY(values[i]);
      if (!isOctober || i % 3 === 0 || i === labels.length - 1) {
        const xl = createSvgElement("text", { x, y: pad.top + plotH + 22, "text-anchor": "middle", class: "chart-axis-text" });
        xl.textContent = lbl;
        svg.appendChild(xl);
      }

      const isPeak = (isOctober && (lbl === "10/06" || lbl === "10/14" || lbl === "10/21")) || (!isOctober && lbl === "10月");
      const dot = createSvgElement("circle", {
        cx: x,
        cy: y,
        r: isPeak ? 6 : 4,
        fill: isPeak ? palette.secondary : palette.primaryDark,
        stroke: "#fff",
        "stroke-width": 2,
        style: "cursor:pointer;"
      });

      const ctxText = isOctober
        ? trend.octoberDaily.dailyContext[lbl] || "持續累積社群討論"
        : trend.eightMonths[i].context;

      dot.addEventListener("mouseenter", (e) => {
        showTooltip(e, {
          badgeText: isOctober ? "10月每日聲量" : "月度聲量",
          badgeColor: isPeak ? palette.secondary : palette.primaryDark,
          title: lbl,
          metric: `${formatNumber(values[i])} 則`,
          context: ctxText
        });
      });
      dot.addEventListener("mousemove", moveTooltip);
      dot.addEventListener("mouseleave", hideTooltip);
      svg.appendChild(dot);
    });

    container.appendChild(svg);
  }

  // 4. 渲染來源環圈圖與熱門頻道 Top 8
  function renderDiffusionSection() {
    const { sources, topChannels } = REPORT_DATA.diffusion;
    const donutContainer = document.getElementById("source-donut-container");
    const legendContainer = document.getElementById("source-donut-legend");

    const size = 240;
    const cx = size / 2;
    const cy = size / 2;
    const radius = 84;
    const circ = 2 * Math.PI * radius;

    const svg = createSvgElement("svg", { viewBox: `0 0 ${size} ${size}`, class: "svg-chart" });
    let offset = 0;

    sources.forEach((src, idx) => {
      const dashLen = (src.percentage / 100) * circ;
      const circle = createSvgElement("circle", {
        cx,
        cy,
        r: radius,
        fill: "none",
        stroke: src.color,
        "stroke-width": 28,
        "stroke-dasharray": `${dashLen} ${circ - dashLen}`,
        "stroke-dashoffset": -offset,
        transform: `rotate(-90 ${cx} ${cy})`,
        style: "cursor:pointer; transition: stroke-width 0.2s;"
      });

      circle.addEventListener("mouseenter", (e) => {
        circle.setAttribute("stroke-width", "34");
        showTooltip(e, {
          badgeText: "來源佔比",
          badgeColor: src.color,
          title: src.name,
          metric: `${src.percentage}%`,
          context: src.detail
        });
      });
      circle.addEventListener("mousemove", moveTooltip);
      circle.addEventListener("mouseleave", () => {
        circle.setAttribute("stroke-width", "28");
        hideTooltip();
      });

      svg.appendChild(circle);
      offset += dashLen;
    });

    const centerText = createSvgElement("text", { x: cx, y: cy - 2, "text-anchor": "middle", class: "donut-center-value" });
    centerText.textContent = "93.0%";
    const centerSub = createSvgElement("text", { x: cx, y: cy + 18, "text-anchor": "middle", class: "donut-center-label" });
    centerSub.textContent = "社群網站主導";
    svg.appendChild(centerText);
    svg.appendChild(centerSub);
    donutContainer.appendChild(svg);

    legendContainer.innerHTML = sources
      .map(
        (src) => `
        <div class="donut-legend-item">
          <div class="legend-left">
            <span class="legend-swatch" style="background:${src.color}"></span>
            <span class="legend-name">${src.name}</span>
          </div>
          <span class="legend-pct tabular-nums">${src.percentage}%</span>
        </div>
      `
      )
      .join("");

    // Top 8 橫向長條圖
    const barContainer = document.getElementById("top-channels-container");
    const w = 560;
    const h = 320;
    const pad = { top: 10, right: 64, bottom: 16, left: 172 };
    const plotW = w - pad.left - pad.right;
    const rowH = (h - pad.top - pad.bottom) / topChannels.length;
    const maxCount = 14000;

    const barSvg = createSvgElement("svg", { viewBox: `0 0 ${w} ${h}`, class: "svg-chart" });
    topChannels.forEach((ch, idx) => {
      const y = pad.top + idx * rowH + 6;
      const bw = Math.max(6, (ch.count / maxCount) * plotW);
      const barH = rowH - 12;

      const label = createSvgElement("text", { x: pad.left - 8, y: y + barH / 2 + 4, "text-anchor": "end", class: "bar-label-text" });
      label.textContent = `${ch.rank}. ${ch.name}`;
      barSvg.appendChild(label);

      const rect = createSvgElement("rect", {
        x: pad.left,
        y,
        width: bw,
        height: barH,
        rx: 4,
        fill: idx < 2 ? REPORT_DATA.palette.secondary : REPORT_DATA.palette.primary,
        style: "cursor:pointer;"
      });

      rect.addEventListener("mouseenter", (e) => {
        showTooltip(e, {
          badgeText: ch.category,
          badgeColor: idx < 2 ? REPORT_DATA.palette.secondary : REPORT_DATA.palette.primary,
          title: ch.name,
          metric: `${formatNumber(ch.count)} 則`
        });
      });
      rect.addEventListener("mousemove", moveTooltip);
      rect.addEventListener("mouseleave", hideTooltip);
      barSvg.appendChild(rect);

      const valTxt = createSvgElement("text", { x: pad.left + bw + 8, y: y + barH / 2 + 4, class: "bar-value-text tabular-nums" });
      valTxt.textContent = formatNumber(ch.count);
      barSvg.appendChild(valTxt);
    });
    barContainer.appendChild(barSvg);

    const wcStage = document.getElementById("wordcloud-scroll-stage");
    const wcStickyContent = document.getElementById("wordcloud-sticky-content");
    const wcViewer = document.getElementById("wordcloud-viewer");
    const wcAfterLayer = wcViewer.querySelector(".wc-after-layer");

    const updateWordcloudTransition = () => {
      const stageTop = wcStage.getBoundingClientRect().top + window.scrollY;
      const stickyTop = parseFloat(getComputedStyle(wcStickyContent).top) || 0;
      const scrollRange = wcStage.offsetHeight - wcStickyContent.offsetHeight;
      const progress = scrollRange > 0
        ? Math.max(0, Math.min(1, (window.scrollY - (stageTop - stickyTop)) / scrollRange))
        : 0;

      wcViewer.style.setProperty("--wc-progress", progress.toFixed(3));
      wcAfterLayer.setAttribute("aria-hidden", String(progress < 0.5));
    };

    let updateScheduled = false;
    window.addEventListener("scroll", () => {
      if (updateScheduled) return;
      updateScheduled = true;
      window.requestAnimationFrame(() => {
        updateScheduled = false;
        updateWordcloudTransition();
      });
    }, { passive: true });
    window.addEventListener("resize", updateWordcloudTransition);
    updateWordcloudTransition();
  }

  // 5. 渲染正反立場實際留言與分色背景
  function renderStanceSection() {
    const { conQuotes, proQuotes } = REPORT_DATA.stance;
    const quotes = [];
    for (let index = 0; index < Math.max(conQuotes.length, proQuotes.length); index += 1) {
      if (conQuotes[index]) quotes.push({ ...conQuotes[index], side: "con" });
      if (proQuotes[index]) quotes.push({ ...proQuotes[index], side: "pro" });
    }

    document.getElementById("stance-columns-grid").innerHTML = `
      <h4 class="stance-side-heading">反對方／雇主檢討言論</h4>
      <h4 class="stance-side-heading">支持移工權益方言論</h4>
      ${quotes
        .map(
          (q, index) => `
        <div class="actual-quote-card reveal-on-scroll ${q.side}-quote" style="--quote-index: ${index}">
          <span class="quote-side-tag">${q.side === "con" ? "反對方／雇主檢討言論" : "支持移工權益方言論"}</span>
          <span class="quote-source-tag">${q.source}</span>
          <div>${q.text}</div>
        </div>
      `
        )
        .join("")}
    `;
  }

  // 6. 渲染雇主痛點簡化長條圖與訴求
  function renderPainPointsSection() {
    document.querySelectorAll("[data-pain-metric]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.painMetric = btn.dataset.painMetric;
        document.querySelectorAll("[data-pain-metric]").forEach((b) =>
          b.classList.toggle("active", b.dataset.painMetric === state.painMetric)
        );
        drawPainChart();
      });
    });

    drawPainChart();

    document.getElementById("pain-demands-list").innerHTML = REPORT_DATA.painPoints.demands
      .map((d) => `<div class="pain-demand-item"><strong>${d.title}：</strong>${d.text}</div>`)
      .join("");
  }

  function drawPainChart() {
    const { items, deduplicatedTotal } = REPORT_DATA.painPoints;
    const isRate = state.painMetric === "mentionRate";
    document.getElementById("pain-chart-subtitle").textContent = isRate
      ? `佔去重總貼文 ${formatNumber(deduplicatedTotal)} 則之提及比例`
      : `各痛點提及則數`;

    const container = document.getElementById("pain-points-container");
    container.innerHTML = "";
    const w = 520;
    const h = 190;
    const pad = { top: 14, right: 72, bottom: 14, left: 102 };
    const plotW = w - pad.left - pad.right;
    const rowH = (h - pad.top - pad.bottom) / items.length;
    const maxV = isRate ? 80 : 3500;

    const svg = createSvgElement("svg", { viewBox: `0 0 ${w} ${h}`, class: "svg-chart" });
    items.forEach((item, idx) => {
      const val = isRate ? item.mentionRate : item.count;
      const y = pad.top + idx * rowH + 8;
      const barH = rowH - 16;
      const bw = Math.max(8, (val / maxV) * plotW);

      const lbl = createSvgElement("text", { x: pad.left - 10, y: y + barH / 2 + 4, "text-anchor": "end", class: "bar-label-text" });
      lbl.textContent = item.name;
      svg.appendChild(lbl);

      const rect = createSvgElement("rect", { x: pad.left, y, width: bw, height: barH, rx: 6, fill: item.color });
      svg.appendChild(rect);

      const valTxt = createSvgElement("text", { x: pad.left + bw + 8, y: y + barH / 2 + 4, class: "bar-value-text tabular-nums" });
      valTxt.textContent = isRate ? `${item.mentionRate}%` : `${formatNumber(item.count)} 則`;
      svg.appendChild(valTxt);
    });
    container.appendChild(svg);

    document.getElementById("pain-detail-cards").innerHTML = items
      .map(
        (item) => `
        <div class="pain-detail-item" style="border-left-color:${item.color}">
          <strong>${item.name}（${item.mentionRate}%）</strong>
          <span>${item.description}</span>
        </div>
      `
      )
      .join("");
  }

  // 7. 渲染政策建議跳字卡、結論與信箱表單
  function renderPolicyAndConclusion() {
    const { recommendations, conclusion } = REPORT_DATA.policy;
    document.getElementById("policy-cards-grid").innerHTML = recommendations
      .map(
        (rec) => `
        <article class="policy-flip-card">
          <span class="policy-card-num">${rec.num}</span>
          <h3>${rec.title}</h3>
          <p>${rec.text}</p>
        </article>
      `
      )
      .join("");

    initPolicyCardsScrollSequence();

    document.getElementById("conclusion-summary-card").innerHTML = `
      <h3>${conclusion.title}</h3>
      ${conclusion.paragraphs.map((p) => `<p>${p}</p>`).join("")}
    `;

    const form = document.getElementById("mailbox-form");
    const status = document.getElementById("form-status");
    const submitBtn = form.querySelector('button[type="submit"]');
    const GAS_ENDPOINT =
      "https://script.google.com/macros/s/AKfycbyE5zVAzITZT02b9wgQMjXl97_ZwA3Xw32VYbXakLIZ6fufNcICXRXW-8bEgvFJ0jbq1Q/exec";

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const role = document.getElementById("fb-role").value.trim();
      const email = document.getElementById("fb-email").value.trim();
      const message = document.getElementById("fb-message").value.trim();
      if (!role || !message) return;

      submitBtn.disabled = true;
      status.textContent = "意見傳送中，請稍候⋯⋯";

      try {
        await fetch(GAS_ENDPOINT, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            name: role,
            role,
            identity: role,
            email,
            message,
            submittedAt: new Date().toISOString()
          })
        });
        status.textContent = `已收到來自「${role}」的寶貴意見並儲存完成，感謝您參與討論！`;
        form.reset();
      } catch (err) {
        status.textContent = "傳送時發生錯誤，請檢查網路連線後再試一次。";
      } finally {
        submitBtn.disabled = false;
      }
    });
  }

  function initPolicyCardsScrollSequence() {
    const stage = document.querySelector(".policy-scroll-stage");
    const cardsGrid = document.getElementById("policy-cards-grid");
    const cards = [...cardsGrid.querySelectorAll(".policy-flip-card")];
    let updateScheduled = false;

    const updateVisibility = () => {
      const stageTop = stage.getBoundingClientRect().top + window.scrollY;
      const stickyTop = parseFloat(window.getComputedStyle(cardsGrid).top) || 0;
      const scrollDistance = Math.max(1, stage.offsetHeight - cardsGrid.offsetHeight);
      const progress = Math.max(
        0,
        Math.min(1, (window.scrollY - (stageTop - stickyTop)) / scrollDistance)
      );

      cards.forEach((card, index) => {
        const revealAt = (index / Math.max(1, cards.length - 1)) * 0.85;
        card.classList.toggle("is-visible", progress >= revealAt);
      });
    };

    const scheduleUpdate = () => {
      if (updateScheduled) return;
      updateScheduled = true;
      window.requestAnimationFrame(() => {
        updateScheduled = false;
        updateVisibility();
      });
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    updateVisibility();
  }

  // 導覽列、閱讀進度條、滾動顯現與正反區背景切換
  function initScrollAndNav() {
    const navToggle = document.getElementById("nav-toggle");
    const navMenu = document.getElementById("nav-menu");
    navToggle.addEventListener("click", () => {
      const open = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    navMenu.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => navMenu.classList.remove("is-open"));
    });

    const progressBar = document.getElementById("reading-progress-bar");
    const header = document.getElementById("site-header");

    window.addEventListener(
      "scroll",
      () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        progressBar.style.width = `${docH > 0 ? Math.min(100, (scrollTop / docH) * 100) : 0}%`;
        header.classList.toggle("is-scrolled", scrollTop > 20);
      },
      { passive: true }
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal-on-scroll").forEach((el) => observer.observe(el));
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHero();
    renderOriginSection();
    renderRegulationsSection();
    renderTrendSection();
    renderDiffusionSection();
    renderStanceSection();
    renderPainPointsSection();
    renderPolicyAndConclusion();
    initScrollAndNav();
  });
})();
