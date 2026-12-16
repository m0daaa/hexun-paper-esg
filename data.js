/* ==========================================================================
   HEXUN PAPER 禾循紙業 — Structured ESG Dataset (Synchronized with 26p Final PDF)
   ========================================================================== */

window.HEXUN_DATA = {
  cycleSteps: [
    {
      num: "01",
      name: "回收紙收集",
      sub: "廢紙回收與分類",
      plant: "國內與進口回收供應鏈",
      desc: "以國內與進口回收紙為主（占比 98%），搭配 2% FSC 認證原生木漿。建立供應商清除許可查核、雜質率統計與 EUDR 原生木漿來源追溯文件制度。",
      issues: ["回收紙雜質率控管", "FSC CoC 產銷監管鏈（2027 取得）", "EUDR 原生木漿盡職調查（FSC 僅佐證不取代聲明）"],
      pillar: "資源循環"
    },
    {
      num: "02",
      name: "碎漿與除雜",
      sub: "破碎、脫墨、篩選",
      plant: "雲林造紙廠",
      desc: "透過散漿與篩選分離回收紙中的雜質與廢塑膠混合物（約占回收紙 9%，推估每年產生自家排渣約 1.4 萬噸），規劃前處理製成 SRF 回用鍋爐，達成廢棄物資源化 99%。",
      issues: ["排渣約 1.4 萬噸／年自製 SRF（連動 E2）", "廢棄物資源化由 90% 升至 99%", "污泥與煤灰資源化管理"],
      pillar: "資源循環"
    },
    {
      num: "03",
      name: "紙漿製備",
      sub: "調漿、濃度控制",
      plant: "雲林造紙廠",
      desc: "透過分區水錶與白水封閉循環系統大幅降低新水取用，並於中期導入廢水三級處理回用與厭氧沼氣回收（1,000 kW），因應 2026/11/1 耗水費新制（地下水全量 3 元不打折）。",
      issues: ["製程白水回收率 96.0% → 96.7%", "單位用水 10.2 → 8.5 m³／噸", "放流水 COD 內控 126 mg/L（法定限值 70%）"],
      pillar: "水資源回收"
    },
    {
      num: "04",
      name: "抄紙成紙",
      sub: "牛皮箱紙板、瓦楞芯紙",
      plant: "雲林造紙廠（15.2 萬噸／年）",
      desc: "年產工業用紙 15.2 萬噸（自用 6.5 萬噸、外售 8.7 萬噸）。此段為全公司碳排核心熱點（占 95%，約 11.2 萬噸 CO₂e），推動 ISO 50001 熱回收、CFB 鍋爐混燒脫煤與捲入點本質安全防護。",
      issues: ["碳排強度 0.74 噸 CO₂e／噸紙", "2029 下半年 CFB 鍋爐生質與 SRF 混燒商轉", "抄紙／捲紙機捲入點護圍、連鎖與 LOTO 訓練"],
      pillar: "減碳與能源管理"
    },
    {
      num: "05",
      name: "紙器製造",
      sub: "瓦楞紙箱、緩衝包材",
      plant: "桃園、臺南紙器廠（1.2 億 m²／年）",
      desc: "年產瓦楞紙箱與以紙代塑緩衝材 1.2 億 m²，占營收 60%。兩廠排放各自未達 2.5 萬噸非碳費徵收對象，但納入全公司盤查、ISO 14067 產品碳足跡與 ISO 45001 三廠驗證。",
      issues: ["網購包裝回收紙混合率 ≥ 90%", "VOCs 管理與瓦楞機捲入點本質安全", "以紙代塑緩衝材取代 EPE 泡棉與氣泡布"],
      pillar: "低碳產品轉型"
    },
    {
      num: "06",
      name: "產品使用",
      sub: "電子、食品、電商客戶",
      plant: "下游品牌與外銷市場",
      desc: "直接回應電子業品牌客戶之 RBA 行為準則（非法律義務但為訂單門檻）、範疇三產品碳足跡需求，並提前開發符合歐盟 PPWR 第 5(5) 條之無 PFAS 食品接觸防油紙包材。",
      issues: ["ISO 14067 主要紙箱碳足跡認證", "歐盟 PPWR 第 5(5) 條無 PFAS 化學符合性聲明", "電子業客戶 RBA 人權與移工稽核對應"],
      pillar: "客戶價值與合規"
    },
    {
      num: "07",
      name: "回收再利用",
      sub: "使用後回收回到原料端",
      plant: "封閉循環夥伴網絡",
      desc: "長期規劃與大型電商及電子品牌客戶建立紙箱回收封閉循環，搭配每年 ≥ 10 場校園廢紙循環教育，讓再生纖維重返造紙產線，朝零掩埋與 2050 淨零邁進。",
      issues: ["客戶端紙箱回收封閉循環（長期）", "廢棄物零掩埋目標", "校園廢紙循環教育與 SROI 社會效益評估"],
      pillar: "封閉循環"
    }
  ],

  orgGroups: [
    {
      id: "gov",
      name: "公司治理組",
      lead: "公司治理主管、財會主管",
      scope: "治理、誠信經營、風險管理、三文件一致性覆核",
      detail: "負責董事會審議流程、IFRS S1/S2 導入計畫與財務量化門檻設定；於 3/31 初版凍結與 6/15 查驗定版後，逐項比對年報、ESG 資訊申報與永續報告書，確保三文件數據完全一致。"
    },
    {
      id: "climate",
      name: "氣候與能源組",
      lead: "造紙廠長、環安衛主管",
      scope: "溫室氣體盤查、能源轉型、碳費因應、氣候專章",
      detail: "主導雲林造紙廠自主減量計畫、4/30 盤查登錄與 6/15 ISO 14064-3 提前查驗定版；統籌 ISO 50001、屋頂光電 3 MW、1,000 kW 沼氣與 CFB 鍋爐混燒改造專案。"
    },
    {
      id: "env",
      name: "環境循環組",
      lead: "造紙及紙器廠長",
      scope: "水資源循環、空污防制、廢棄物資源化",
      detail: "管理白水封閉循環、分區水錶、耗水費 TAF 查證優惠費率申請（5/31 前）、放流水 COD 126 mg/L 內控、鍋爐空污監測，以及污泥、排渣、煤灰資源化提升至 99%。"
    },
    {
      id: "social",
      name: "員工關懷與職安組",
      lead: "人資主管、環安衛主管",
      scope: "造紙機械本質安全、移工人權、人才留任",
      detail: "推動《職安設施規則》第 57 條危害防止計畫與捲入點防護、2028 三廠 ISO 45001 認證；落實 85 名移工 RBA 四項機制（2030 零招募費用、60 小時工時預警、越印泰菲多語申訴與每季宿舍巡檢）。"
    },
    {
      id: "supply",
      name: "供應鏈與產品組",
      lead: "採購主管、業務主管",
      scope: "原料追溯、供應商稽核、低碳產品與客戶合規",
      detail: "訂定供應商行為準則（2028 主要供應商 100% 簽署）、評核回收商清除許可與雜質率；對應 FSC CoC、EUDR 原生漿追溯、PPWR 無 PFAS 符合性聲明與主要紙箱 ISO 14067 碳足跡。"
    },
    {
      id: "community",
      name: "社會共融組",
      lead: "管理處主管",
      scope: "社區溝通、環保陳情機制、校園循環教育",
      detail: "建立雲林與紙器廠周邊異味、噪音及卡車交通通報機制（陳情 7 日內回覆 100%）、舉辦年度社區說明會、中期推動每年 ≥ 10 場校園廢紙循環教育並以 SROI 評估社會投資報酬。"
    }
  ],

  materialityCells: {
    "hi-lo": {
      label: "候選重大主題",
      rule: "衝擊 4–5 分 × 財務 1–2 分",
      desc: "依雙重重大性原則，即使短期財務衝擊低於營收 0.5%，只要對環境或人權造成高程度實質／潛在衝擊，即列為重大主題候選（例如：移工權益、社區異味與噪音）。"
    },
    "hi-mid": {
      label: "候選重大主題",
      rule: "衝擊 4–5 分 × 財務 3 分",
      desc: "高衝擊且具中度財務影響（年影響營收 0.5%–1%，約 1,750–3,500 萬元，如客戶 RBA 稽核或產品品質要求導致訂單調整），優先納入報告書核心章節與管理方針。"
    },
    "hi-hi": {
      label: "核心重大主題（最優先）",
      rule: "衝擊 4–5 分 × 財務 4–5 分",
      desc: "雙重重大性最高等級：同時具高度環境／社會衝擊與重大財務影響（≥ 營收 1%–2% 或影響營運許可，如失去碳費優惠疊加燃料成本、乾旱停機、重大職災與鍋爐許可）。"
    },
    "mid-lo": {
      label: "持續追蹤議題",
      rule: "衝擊 3 分 × 財務 1–2 分",
      desc: "列為部門例行追蹤項目，建立年度數據觀察趨勢，如耗水費現況雖占營收約 0.07%（約 230 萬／年），仍須隨水情與法規滾動檢討。"
    },
    "mid-mid": {
      label: "持續追蹤議題",
      rule: "衝擊 3 分 × 財務 3 分",
      desc: "維持內部管理與問卷追蹤；若涉及重大人權、法遵或營運許可議題，須由永續發展委員會個別審查，不因平均分數偏低而排除。"
    },
    "mid-hi": {
      label: "候選重大主題",
      rule: "衝擊 3 分 × 財務 4–5 分",
      desc: "財務重大性達 4–5 分（影響營收 ≥ 1% 或融資條件），依 IFRS S1 投資人決策有用性原則，仍須納入候選重大主題並於氣候／治理章節揭露。"
    },
    "lo-lo": {
      label: "一般管理項目",
      rule: "衝擊 1–2 分 × 財務 1–2 分",
      desc: "由權責單位依現行作業程序管理，不占用首份報告書主要篇幅，維持報告聚焦性與可讀性。"
    },
    "lo-mid": {
      label: "持續追蹤議題",
      rule: "衝擊 1–2 分 × 財務 3 分",
      desc: "由財會與業務單位觀察後續市場或法規變化（如外銷包裝規範轉嫁），作為次年重大性重新評估輸入。"
    },
    "lo-hi": {
      label: "候選重大主題",
      rule: "衝擊 1–2 分 × 財務 4–5 分",
      desc: "單一財務面向達高門檻即列為候選，特別針對潛在法規裁罰、融資授信條款（SLL KPI）或原物料價格劇烈波動風險。"
    }
  },

  carbonScenarios: [
    {
      id: "general",
      code: "情境 ①",
      name: "一般費率（未達成減量目標）",
      amount: 2610,
      formula: "(112,000 − 25,000) × NT$300",
      note: "未通過或未逐年達成自主減量指定目標，喪失優惠費率與高碳洩漏係數；年度碳費將暴增至 2,610 萬元，相當於現況的 11.65 倍，直接侵蝕年營業利益（約 1–2.8 億元）達 9%–26%。",
      danger: true
    },
    {
      id: "rateB",
      code: "情境 ②",
      name: "優惠費率 B，未獲高碳洩漏認定",
      amount: 870,
      formula: "(112,000 − 25,000) × NT$100",
      note: "適用技術標竿指定削減率優惠費率 B（100 元／噸），扣除免徵額 2.5 萬噸，但未於每年 1/31 前取得高碳洩漏風險認定時，年度碳費為 870 萬元。",
      danger: false
    },
    {
      id: "current",
      code: "情境 ③｜現況基準",
      name: "優惠費率 B ＋ 高碳洩漏第一期",
      amount: 224,
      formula: "112,000 × 0.2 × NT$100",
      note: "禾循目前設定現況：「151 紙漿、紙及紙板製造業」列於高碳洩漏附表，K 值為零、第一期排放量調整係數 0.2。較一般費率年省 2,386 萬元——但前提是必須逐年達成指定減量目標！",
      danger: false
    },
    {
      id: "phase2",
      code: "情境 ④｜中期推估",
      name: "優惠費率 B ＋ 高碳洩漏第二期",
      amount: 448,
      formula: "112,000 × 0.4 × NT$100",
      note: "高碳洩漏調整係數進入第二期（0.4，起始年未定）後，若排放量未同步下降，碳費將倍增至 448 萬元；顯示唯有靠 E2 脫煤實質減碳，才能長治久安。",
      danger: false
    }
  ],

  esgPlans: {
    E: [
      {
        code: "E1",
        title: "溫室氣體管理與碳費因應",
        laws: "碳費三子法｜盤查登錄及查驗辦法｜作業辦法第 4 條之 1｜IFRS S2",
        horizons: [
          { tag: "短期 27–28", text: "兩層目標並行（造紙廠自主減量以 2018–22 為基準；全公司以 2026 為基準）；擴大盤查至紙器廠與範疇三類別 1、4、5；內部碳價 300 元／噸；主要紙箱完成 ISO 14067 碳足跡。", kpi: "2027 全公司盤查經查驗｜2028 造紙廠 -10%、全公司 -5%" },
          { tag: "中期 29–30", text: "補齊範疇三其餘類別；評估 SBTi；依 IFRS S2 揭露碳價情境財務影響。", kpi: "2030 造紙廠 -23%（9.1 萬噸）、全公司 -18%（9.6 萬噸）" },
          { tag: "長期 31–50", text: "以鍋爐脫煤（E2）為主軸，輔以綠電採購達成淨零轉型。", kpi: "2040 停煤｜2050 淨零" }
        ]
      },
      {
        code: "E2",
        title: "能源轉型（脫煤）與空污防制",
        laws: "鍋爐空氣污染物排放標準｜SRF 再利用管理辦法｜固定污染源許可｜能源管理法",
        horizons: [
          { tag: "短期 27–28", text: "2027 導入 ISO 50001 推動蒸汽系統與乾燥部熱回收；2028 屋頂光電 3 MW 併聯（可採租賃屋頂）；完成 SRF 混燒與沼氣環評許可變更並開工；揭露鍋爐 NOx、SOx、粒狀物數據。", kpi: "2027 ISO 50001｜2028 光電併聯、工程開工" },
          { tag: "中期 29–30", text: "2029 下半年 CFB 鍋爐混燒商轉（自家排渣約 1.4 萬噸／年＋外購生質燃料）；沼氣發電 1,000 kW 併聯。嚴格將 SRF 廢塑膠化石碳與生質減碳分開計算，杜絕漂綠。", kpi: "2030 替代能源 ≥ 15%（參照正隆 18.65%）" },
          { tag: "長期 31–50", text: "持續提高生質混燒比例，參照永豐餘新屋零燃煤汽電共生模式。", kpi: "2035 ≥ 40%｜2040 停煤" }
        ]
      },
      {
        code: "E3",
        title: "水資源循環與放流水管理",
        laws: "耗水費徵收辦法（2026/11/1 地下水全量計費）｜水污法與放流水標準附表八｜雲林地下水管理",
        horizons: [
          { tag: "短期 27–28", text: "設置分區水錶、提高白水封閉循環；自來水與地面水取得查證機構回收率查證（每年 5/31 前申請優惠費率）；放流水 COD 內控 126 mg/L（法定 180 mg/L 之 70%）；WRI Aqueduct 水風險評估。", kpi: "2028 製程回收率 ≥ 96.3%、單位用水 ≤ 9.5 m³／噸" },
          { tag: "中期 29–30", text: "廢水三級處理回用；因地下水全量 3 元不適用優惠，系統性降低地下水取用，改以地面水與再生水替代（依第 7 條減徵）。", kpi: "2030 回收率 ≥ 96.7%、8.5 m³／噸（參照正隆 8.99）" },
          { tag: "長期 31–50", text: "推動雨水回收與流域自然相關風險評估（TNFD）。", kpi: "2040 地下水較 2026 年減 50%" }
        ]
      },
      {
        code: "E4",
        title: "原料與廢棄物循環",
        laws: "廢棄物清理法｜網購包裝回收紙混合率 ≥ 90%｜歐盟 EUDR｜歐盟 PPWR 第 5(5) 條",
        horizons: [
          { tag: "短期 27–28", text: "維持回收紙利用率 ≥ 98% 並建立雜質率統計；2% 原生木漿 100% 採購 FSC 並取得 FSC CoC；污泥、排渣、煤灰資源化由 90% 提升至 95%。", kpi: "2027 FSC CoC｜2028 資源化 ≥ 95%" },
          { tag: "中期 29–30", text: "散漿排渣自製 SRF 回用（連動 E2）；開發符合 PPWR 無 PFAS 防油紙包材。", kpi: "2030 資源化 ≥ 99%（參照正隆 99.4%）" },
          { tag: "長期 31–50", text: "與大型品牌與電商客戶建立瓦楞紙箱回收封閉循環。", kpi: "長期目標：廢棄物零掩埋" }
        ]
      }
    ],
    S: [
      {
        code: "S1",
        title: "造紙機械本質安全與職安衛生",
        laws: "職安設施規則第 57 條（2027/1/1 檢修危害防止計畫）、第 58 條、第 78 條（捲入點防護）",
        horizons: [
          { tag: "短期 27–28", text: "盤點抄紙、捲紙、瓦楞機捲入點加裝護圍、連鎖與緊急拉繩（正隆 28 件失能傷害中捲夾 13 件最多）；2026/12 底完成第 57 條危害防止計畫與 LOTO 訓練；局限空間氣體偵測；2027 造紙廠、2028 三廠取得 ISO 45001。", kpi: "2028 ISO 45001 三廠｜捲夾事故 0 件" },
          { tag: "中期 29–30", text: "承攬商全面納入職災統計；導入危險區域 AI 影像辨識預警系統。", kpi: "2030 失能傷害頻率 FR 較 2025 降 50%（2.4 → 1.2）" },
          { tag: "長期 31–50", text: "深化全廠區零災害本質安全文化。", kpi: "零重大職災" }
        ]
      },
      {
        code: "S2",
        title: "人權與外籍移工權益（85 名移工／15.2%）",
        laws: "勞動基準法｜就業服務法｜電子業品牌客戶 RBA 行為準則（非法律義務，為客戶稽核要求）",
        horizons: [
          { tag: "短期 27–28", text: "董事會通過人權政策；2027 清查仲介收費並嚴禁扣留證件、2028 試辦公司負擔新聘費用；考勤系統設單週 60 小時工時上限與每 7 日休 1 日預警；建置越、印、泰、菲多語安全標示與匿名申訴；每季會同移工代表巡檢宿舍消防。", kpi: "2027 人權政策公告與多語管道上線" },
          { tag: "中期 29–30", text: "執行系統性人權盡職調查（HRDD）；全面落實新聘外籍移工零招募費用。", kpi: "2030 新聘移工零招募費用 100%" },
          { tag: "長期 31–50", text: "將人權與勞動稽核延伸至主要回收紙供應商。", kpi: "供應商稽核覆蓋率 ≥ 80%" }
        ]
      },
      {
        code: "S3",
        title: "人才留任與造紙技術傳承",
        laws: "作業辦法第 4 條之 2（揭露非主管全時員工薪資平均數、中位數及年度變動）",
        horizons: [
          { tag: "短期 27–28", text: "建立人資數據統計系統（對接第 4 條之 2 揭露）；推動全員 ESG 教育訓練；關鍵抄紙與鍋爐操作 SOP 數位化留存。", kpi: "2027 全員 ESG 訓練 100%" },
          { tag: "中期 29–30", text: "與在地技職院校開辦產學專班並建立關鍵職位接班計畫。", kpi: "2030 關鍵職位接班覆蓋率 ≥ 80%" },
          { tag: "長期 31–50", text: "導入家庭友善措施與長期留任激勵機制。", kpi: "新進一年留任率 ≥ 85%" }
        ]
      },
      {
        code: "S4",
        title: "社區溝通與產品責任",
        laws: "空氣污染防制法｜噪音管制法｜歐盟 PPWR 化學物質限制要求",
        horizons: [
          { tag: "短期 27–28", text: "建立異味、噪音與重型卡車交通即時通報機制；召開年度社區說明會；建置產品化學物質（PFAS）符合性聲明流程。", kpi: "社區陳情 7 日內回覆率 100%" },
          { tag: "中期 29–30", text: "深入雲林、桃園、臺南在地校園推動廢紙循環教育課程。", kpi: "2030 每年 ≥ 10 場校園循環教育" },
          { tag: "長期 31–50", text: "導入社會投資報酬率（SROI）量化評估社區共融方案。", kpi: "發布 SROI 評估報告" }
        ]
      }
    ],
    G: [
      {
        code: "G1",
        title: "永續治理組織與董事會監督",
        laws: "作業辦法第 2 條（宜經董事會通過）｜問答集第 4 題（列入 ESG 評鑑）｜永續發展實務守則",
        horizons: [
          { tag: "短期 27–28", text: "2026/12 設置董事會層級永續發展委員會（3 獨董＋總經理，獨董召集），2027/1 成立 3 人專責永續辦公室；委員會每季向董事會報告；報告書經董事會審議通過並於 10 月發行英文版；董事 ESG 進修 ≥ 3 小時。", kpi: "2027/8 董事會通過並提前申報" },
          { tag: "中期 29–30", text: "將高階經理人績效考核與薪酬連結 ESG 達標率（參照正隆 15%）。", kpi: "2029 高階薪酬連結 ESG" },
          { tag: "長期 31–50", text: "擴大升格為永續暨風險管理委員會。", kpi: "永續治理常態化" }
        ]
      },
      {
        code: "G2",
        title: "風險管理與氣候財務揭露",
        laws: "作業辦法第 4 條之 1 與附表二｜金管會 2026/12/3 預告 2028 會計年度 IFRS S1/S2 接軌",
        horizons: [
          { tag: "短期 27–28", text: "董事會通過風險管理政策；鑑別碳費、燃料價格與雲林乾旱缺水等氣候風險並執行碳價敏感度分析；訂定 IFRS 導入計畫並按季向董事會報告進度。", kpi: "2027 建立氣候風險矩陣" },
          { tag: "中期 29–30", text: "執行 IFRS S2 氣候情境分析（IEA 淨零、SSP5-8.5，參照正隆 p.85），量化財務影響。", kpi: "2029 年報揭露 IFRS S2 永續專章" },
          { tag: "長期 31–50", text: "整合企業全面風險管理（ERM）與自然相關風險。", kpi: "氣候與自然風險整合管理" }
        ]
      },
      {
        code: "G3",
        title: "永續資訊內部控制與數位化",
        laws: "作業辦法第 5 條第 3 項｜公開發行公司建立內部控制制度處理準則第 8 條第 4 項",
        horizons: [
          { tag: "短期 27–28", text: "訂定《永續報告書編製及確信作業程序》，明定單一數據總表、填報與覆核權責；稽核室獨立隸屬董事會，不參與編製並將永續資訊管理納入年度稽核。", kpi: "2027 作業程序經董事會通過" },
          { tag: "中期 29–30", text: "建置 ESG 數位管理系統，直接與能源管理、人資考勤系統串接。", kpi: "2029 ESG 數據系統上線" },
          { tag: "長期 31–50", text: "實現財務與永續資訊同步產製、同步確信。", kpi: "財報與永續同步揭露" }
        ]
      },
      {
        code: "G4",
        title: "永續供應鏈管理",
        laws: "GRI 308（供應商環境評估）／GRI 414（供應商社會評估）｜EUDR｜PPWR 供應鏈要求",
        horizons: [
          { tag: "短期 27–28", text: "訂定《供應商行為準則》涵蓋環保、職安與人權；執行廢紙回收商清除許可證與雜質率評核。", kpi: "2028 主要供應商簽署率 100%" },
          { tag: "中期 29–30", text: "推動供應商 ESG 風險分級稽核；向關鍵上游蒐集範疇三碳排放數據。", kpi: "2030 高風險供應商稽核率 100%" },
          { tag: "長期 31–50", text: "展開上下游價值鏈共同減碳合作。", kpi: "價值鏈協同減碳" }
        ]
      }
    ]
  },

  kpiCore: [
    { name: "造紙廠範疇一＋二（較 2018–22 平均）", y25: "-5%", y28: "-10%", y30: "-23%", peer: "正隆較 2018 年 -19.52%（p.88）" },
    { name: "全公司範疇一＋二（較 2026 年）", y25: "建立基準", y28: "-5%", y30: "-18%", peer: "永豐餘較 2021 年 -19.9%（p.92）" },
    { name: "替代能源比例", y25: "2%", y28: "3%", y30: "15%", peer: "正隆 18.65%（p.93）" },
    { name: "製程用水回收率／單位用水（m³／噸）", y25: "96.0%／10.2", y28: "96.3%／9.5", y30: "96.7%／8.5", peer: "榮成 97.8%／7.75（p.14, 116）" },
    { name: "廢棄物資源化比例", y25: "90%", y28: "95%", y30: "99%", peer: "正隆 99.4%（p.101）" },
    { name: "失能傷害頻率 FR", y25: "2.4", y28: "1.8", y30: "1.2", peer: "正隆男 1.99／女 2.07（p.156）" },
    { name: "ISO 45001 取得廠數", y25: "0 廠", y28: "3 廠", y30: "3 廠", peer: "正隆各廠皆取得（p.123）" },
    { name: "報告書保證等級", y25: "無（首年 Type 1）", y28: "Type 2", y30: "Type 2＋指標確信", peer: "永豐餘 GRI 部分 Type 2（p.163）" }
  ],

  kpiSG: [
    { pillar: "S", name: "ESG 教育訓練完成率", short: "2027 年 100%", mid: "維持 100%", owner: "人資" },
    { pillar: "S", name: "新聘移工零招募費用", short: "建立查核機制", mid: "2030 年 100%", owner: "人資" },
    { pillar: "S", name: "關鍵職位接班覆蓋率", short: "建立清單", mid: "≥ 80%", owner: "人資" },
    { pillar: "S", name: "社區陳情 7 日內回覆", short: "100%", mid: "維持 100%", owner: "管理處" },
    { pillar: "S", name: "校園廢紙循環教育", short: "建立合作機制", mid: "每年 ≥ 10 場", owner: "社會共融組" },
    { pillar: "G", name: "永續發展委員會召開", short: "每季至少一次", mid: "持續執行", owner: "永續辦公室" },
    { pillar: "G", name: "主要供應商簽署／高風險稽核", short: "2028 簽署 100%", mid: "2030 稽核 100%", owner: "採購" },
    { pillar: "G", name: "永續資訊管理內控", short: "2027 建立程序", mid: "2029 系統上線", owner: "永續辦公室" },
    { pillar: "G", name: "IFRS S1/S2 接軌", short: "建立導入計畫", mid: "依最終規定首次年報揭露", owner: "財會" }
  ],

  ganttMonths: ["26/12", "27/1", "27/2", "27/3", "27/4", "27/5", "27/6", "27/7", "27/8", "27/9", "27/10"],
  ganttRows: [
    { type: "work", name: "0 啟動：董事會通過、設委員會、鎖定檔期", span: [0], note: "2026/12 完成董事會通過編製計畫、成立永續發展委員會，並比價簽約顧問與保證機構（鎖定 4–7 月旺季檔期；保證機構不得同時擔任編製顧問）。" },
    { type: "work", name: "0 現況盤點與 2026 資料缺口檢查", span: [0, 1], note: "先區分「可直接揭露（2024–2026 三年趨勢）」、「需回溯整理（紙器廠能源與工時）」及「首年暫缺（依 GRI 1 說明省略理由）」，並於 12 月確認用電大戶條款。" },
    { type: "work", name: "4.1 重大主題調查與評估（2 月下旬核定）", span: [0, 1, 2], note: "12/21–31 建議題池與移工母語問卷 → 1/4–22 回收 ≥ 300 份問卷（尾牙前）→ 1/25–2/3 初審 → 避開 2/4–10 春節連假，2/22–26 委員會核定矩陣。" },
    { type: "work", name: "4.2 Kick-off 與資料彙集（3/31 初版凍結）", span: [1, 2, 3], note: "1 月中總經理主持 Kick-off → 1 月底各組初版 → 2 月底跨組勾稽 → 3/31 初版凍結，供 4/30 盤查登錄與年報一致使用。" },
    { type: "work", name: "4.3 報告書撰寫（4 月中初稿、5 月中二稿）", span: [3, 4, 5], note: "依重大主題分章採「一頁摘要＋關鍵圖表＋說明」，執行漂綠檢核（所有低碳／循環宣稱須附邊界、基準年與假設）與 GRI 平衡性原則。" },
    { type: "work", name: "4.3 美編：6 月送審排版稿、7 月底定稿", span: [6, 7], note: "6 月完成送審排版稿提供第三方保證查閱，7 月下旬依保證缺失改善意見調整定稿。" },
    { type: "work", name: "4.4 溫室氣體查驗（ISO 14064-3，6/15 定版）", span: [5, 6], note: "加速版關鍵設計！提前於 5–6 月完成環境部許可機構查驗並於 6/15 定版，避免正隆發行報告書時溫室氣體仍在確信中的數據落差。" },
    { type: "work", name: "4.4 第三方保證（AA1000AS v3 Type 1）", span: [6, 7], note: "6 月中文件審查 → 7 月上旬現場查核 → 7 月中缺失回覆 → 7 月底出具 AA1000AS v3 Type 1 中度保證聲明書。" },
    { type: "work", name: "4.5 董事會通過、8/20 前申報與發行", span: [8], note: "8 月上旬永續發展委員會審議後提報董事會決議通過，8/20 前上傳官網並申報公開資訊觀測站（較法定 8/31 保留 11 天緩衝）。" },
    { type: "work", name: "4.5 英文版發行（ESG 評鑑加分項）", span: [9, 10], note: "2027 年 10 月發行英文版永續報告書（依證交所問答集第 9 題列為 ESG 評鑑得分項目），同步彙整首年回饋作為次年改善基礎。" },
    { type: "legal", name: "法定：高碳洩漏認定申請（1/31）", span: [1], note: "依《碳費收費辦法》第 5、6 條及高碳洩漏風險審核原則，須於每年 1/31 前申請認定以維持 0.2 調整係數。" },
    { type: "legal", name: "法定：董事會通過 2026 年財報（3 月）", span: [3], note: "財務報表約 3 月經董事會通過，因此本計畫將首年資料初版凍結排定於 3/31，確保永續報告財務數據與個體財報完全一致。" },
    { type: "legal", name: "法定：盤查登錄、自主減量執行報告（4/30）", span: [4], note: "雲林造紙廠須於 4/30 前完成環境部溫室氣體盤查登錄，並提交自主減量計畫執行進度報告（確保優惠費率 B 資格）。" },
    { type: "legal", name: "法定：碳費繳納（5 月底）；年報申報", span: [5], note: "5 月底前繳納年度碳費；5/31 前同步檢附回收率查證申請耗水費優惠費率；股東常會前申報年報。" },
    { type: "legal", name: "法定：股東常會、ESG 資訊申報（6/30）", span: [6], note: "6/30 前於證交所 ESG 數位平台申報結構化永續指標，採用 6/15 ISO 14064-3 查驗後定版數據，確保與報告書完全勾稽。" },
    { type: "legal", name: "法定：永續報告書申報期限（8/31）", span: [8], note: "依《作業辦法》第 5 條與問答集第 7 題，2026 年初次上市公司須於 2027/8/31 前申報首份報告書，未申報得處違約金（本計畫目標 8/20 提前完成）。" },
    { type: "legal", name: "法定：查驗結果上傳、耗水費繳納（10/31）", span: [10], note: "環境部溫室氣體查驗結果上傳法定期限（本計畫已提前於 6/15 完成），並辦理年度耗水費繳納。" }
  ],

  grievanceI18n: {
    "zh-TW": {
      langLabel: "繁體中文",
      badge: "匿名保護｜禁止報復｜7 日內回覆",
      title: "利害關係人暨外籍移工申訴與意見管道",
      subtitle: "依禾循紙業《人權政策》與 RBA 行為準則，嚴禁扣留身分證件、嚴禁違法仲介收費。所有申訴直達永續辦公室與獨立窗口，全程保密並於 7 日內回覆處理進度。",
      catLabel: "申訴／意見類別",
      categories: [
        "仲介收費或證件扣留（RBA 零招募費用）",
        "工時上限（單週 60hr）與休假權益",
        "廠區機械捲入點／職安衛生疑慮",
        "移工宿舍消防與居住品質",
        "社區異味、噪音或卡車交通反映",
        "誠信經營／供應鏈舞弊舉報"
      ],
      plantLabel: "相關廠區",
      plants: ["雲林造紙廠", "桃園紙器廠", "臺南紙器廠", "總公司／供應鏈／不限"],
      detailLabel: "事件說明（可完全匿名）",
      placeholder: "請描述時間、地點與情況，我們將以您的語言保密回覆...",
      contactLabel: "回覆方式（選填，留空即完全匿名）",
      contactPlaceholder: "LINE ID / Email / 電話（選填）",
      submitBtn: "送出保密申訴（展示預覽）",
      receiptTitle: "已建立匿名模擬追蹤編號：",
      receiptNote: "本介面為禾循紙業 5.1 官網永續專區原型展示（不傳輸個人資料）。實際上線後將由永續辦公室與人資獨立窗口於 7 日內回覆，並每季向永續發展委員會報告結案率。"
    },
    "en": {
      langLabel: "English",
      badge: "Confidential · Non-Retaliation · 7-Day SLA",
      title: "Stakeholder & Migrant Worker Grievance Channel",
      subtitle: "Under HeXun Paper's Human Rights Policy & RBA Code, passport retention and unlawful recruitment fees are strictly prohibited. Reports go directly to our Sustainability Office with a 7-day response commitment.",
      catLabel: "Category",
      categories: [
        "Recruitment Fees / Passport Retention (Zero-Fee Policy)",
        "Working Hours (>60 hrs/week) & Rest Days",
        "Machine Nip-Point / Occupational Safety Hazard",
        "Dormitory Fire Safety & Living Conditions",
        "Community Odor, Noise or Truck Traffic",
        "Business Ethics / Supply Chain Integrity"
      ],
      plantLabel: "Facility",
      plants: ["Yunlin Paper Mill", "Taoyuan Box Plant", "Tainan Box Plant", "HQ / Supply Chain / General"],
      detailLabel: "Description (Anonymous Submission Allowed)",
      placeholder: "Please share date, location, and details. We will respond confidentially in your language...",
      contactLabel: "Contact Method (Optional — leave blank for full anonymity)",
      contactPlaceholder: "Email / Phone / Messaging ID (Optional)",
      submitBtn: "Submit Confidential Report (Demo)",
      receiptTitle: "Simulated Case Tracking ID:",
      receiptNote: "Prototype interface for HeXun Paper Section 5.1 Disclosure Portal (no personal data is transmitted). In production, cases are tracked under a 100% 7-day response SLA."
    },
    "vi": {
      langLabel: "Tiếng Việt (越)",
      badge: "Bảo mật ẩn danh · Cấm trả đũa · Phản hồi trong 7 ngày",
      title: "Kênh Khiếu Nại & Phản Ánh Dành Cho Người Lao Động",
      subtitle: "Theo Chính sách Nhân quyền & tiêu chuẩn RBA của HeXun Paper, nghiêm cấm giữ hộ chiếu/giấy tờ và thu phí môi giới trái phép. Mọi phản ánh được bảo mật tuyệt đối và phản hồi trong vòng 7 ngày.",
      catLabel: "Phân loại phản ánh",
      categories: [
        "Phí môi giới / Giữ hộ chiếu & giấy tờ tùy thân",
        "Giờ làm việc (tối đa 60 giờ/tuần) & ngày nghỉ",
        "An toàn lao động / Điểm cuốn máy móc nhà xưởng",
        "An toàn PCCC & chất lượng ký túc xá",
        "Môi trường, tiếng ồn hoặc giao thông khu vực",
        "Đạo đức kinh doanh / Chuỗi cung ứng"
      ],
      plantLabel: "Nhà máy liên quan",
      plants: ["Nhà máy giấy Vân Lâm (雲林)", "Nhà máy bao bì Đào Viên (桃園)", "Nhà máy bao bì Đài Nam (臺南)", "Khác / Không giới hạn"],
      detailLabel: "Nội dung chi tiết (Có thể gửi ẩn danh)",
      placeholder: "Vui lòng mô tả thời gian, địa điểm và sự việc...",
      contactLabel: "Thông tin liên hệ (Không bắt buộc)",
      contactPlaceholder: "Zalo / LINE / Số điện thoại (Tùy chọn)",
      submitBtn: "Gửi phản ánh bảo mật (Bản mô phỏng)",
      receiptTitle: "Mã theo dõi hồ sơ mô phỏng:",
      receiptNote: "Đây là giao diện mẫu minh họa cho Mục 5.1 Cổng thông tin ESG của HeXun Paper (không thu thập dữ liệu thật). Trong vận hành thực tế, mọi hồ sơ được xử lý và phản hồi trong vòng 7 ngày."
    },
    "id": {
      langLabel: "Bahasa Indonesia (印)",
      badge: "Anonim & Rahasia · Anti-Balas Dendam · Respons 7 Hari",
      title: "Saluran Pengaduan Pekerja Migran & Pemangku Kepentingan",
      subtitle: "Sesuai Kebijakan HAM HeXun Paper & standar RBA, penahanan paspor dan pungutan biaya rekrutmen ilegal dilarang keras. Laporan ditangani secara rahasia dengan target respons 7 hari.",
      catLabel: "Kategori Laporan",
      categories: [
        "Biaya Agen / Penahanan Paspor & Dokumen",
        "Jam Kerja (Maks. 60 jam/minggu) & Hari Libur",
        "Keselamatan Kerja / Titik Jepit Mesin Pabrik",
        "Keselamatan Kebakaran & Kondisi Asrama",
        "Bau, Kebisingan, atau Lalu Lintas Truk",
        "Etika Bisnis / Integritas Rantai Pasok"
      ],
      plantLabel: "Lokasi Pabrik",
      plants: ["Pabrik Kertas Yunlin (雲林)", "Pabrik Karton Taoyuan (桃園)", "Pabrik Karton Tainan (臺南)", "Kantor Pusat / Umum"],
      detailLabel: "Uraian Kejadian (Bisa Anonim)",
      placeholder: "Jelaskan waktu, lokasi, dan detail kejadian...",
      contactLabel: "Kontak untuk Balasan (Opsional)",
      contactPlaceholder: "WhatsApp / LINE / Email (Opsional)",
      submitBtn: "Kirim Laporan Rahasia (Demo)",
      receiptTitle: "Nomor Pelacakan Simulasi:",
      receiptNote: "Ini adalah antarmuka prototipe Portal ESG HeXun Paper (tidak mengirim data pribadi). Dalam operasional nyata, semua laporan dijawab maksimal dalam 7 hari."
    },
    "th": {
      langLabel: "ภาษาไทย (泰)",
      badge: "ไม่ระบุตัวตน · ห้ามตอบโต้ · ตอบกลับภายใน 7 วัน",
      title: "ช่องทางร้องเรียนสำหรับแรงงานข้ามชาติและผู้มีส่วนได้ส่วนเสีย",
      subtitle: "ตามนโยบายสิทธิมนุษยชนและมาตรฐาน RBA ของ HeXun Paper ห้ามยึดหนังสือเดินทางและห้ามเก็บค่าจัดหางานโดยมิชอบ ข้อมูลทั้งหมดจะถูกเก็บเป็นความลับและตอบกลับภายใน 7 วัน",
      catLabel: "ประเภทเรื่องร้องเรียน",
      categories: [
        "ค่าจัดหางาน / การยึดหนังสือเดินทางหรือเอกสาร",
        "ชั่วโมงการทำงาน (ไม่เกิน 60 ชม./สัปดาห์) และวันหยุด",
        "ความปลอดภัยเครื่องจักร / จุดหนีบและม้วนดึง",
        "ความปลอดภัยอัคคีภัยและสภาพหอพัก",
        "กลิ่น เสียงรบกวน หรือการจราจรรถบรรทุก",
        "จริยธรรมทางธุรกิจ / ห่วงโซ่อุปทาน"
      ],
      plantLabel: "โรงงานที่เกี่ยวข้อง",
      plants: ["โรงงานกระดาษหยุนหลิน (雲林)", "โรงงานกล่องเถาหยวน (桃園)", "โรงงานกล่องไถหนาน (臺南)", "สำนักงานใหญ่ / ทั่วไป"],
      detailLabel: "รายละเอียดเหตุการณ์ (ส่งแบบไม่ระบุตัวตนได้)",
      placeholder: "โปรดระบุวัน เวลา สถานที่ และรายละเอียด...",
      contactLabel: "ช่องทางติดต่อกลับ (ไม่บังคับ)",
      contactPlaceholder: "LINE ID / เบอร์โทร / อีเมล (ไม่บังคับ)",
      submitBtn: "ส่งเรื่องร้องเรียนแบบลับ (ตัวอย่าง)",
      receiptTitle: "รหัสติดตามเรื่องจำลอง:",
      receiptNote: "หน้าจอนี้เป็นต้นแบบพอร์ทัล ESG ส่วนที่ 5.1 ของ HeXun Paper (ไม่มีการส่งข้อมูลส่วนบุคคลจริง) โดยในระบบจริงจะมีการตอบกลับภายใน 7 วัน"
    },
    "tl": {
      langLabel: "Filipino (菲)",
      badge: "Kumpidensyal · Walang Ganti · Tugon sa Loob ng 7 Araw",
      title: "Channel ng Reklamo para sa mga Manggagawa at Stakeholder",
      subtitle: "Alinsunod sa Human Rights Policy at RBA ng HeXun Paper, mahigpit na ipinagbabawal ang pagkuha ng pasaporte at ilegal na placement fee. Ang lahat ng ulat ay kumpidensyal at sasagutin sa loob ng 7 araw.",
      catLabel: "Kategorya ng Ulat",
      categories: [
        "Placement Fee / Paghawak ng Pasaporte o ID",
        "Oras ng Trabaho (Max 60 oras/linggo) at Pahinga",
        "Kaligtasan sa Makina / Nip-Point Hazard",
        "Kaligtasan sa Sunog at Kondisyon ng Dormitoryo",
        "Amoy, Ingay, o Trapiko ng Trak sa Komunidad",
        "Etika sa Negosyo / Supply Chain"
      ],
      plantLabel: "Lokasyon ng Planta",
      plants: ["Yunlin Paper Mill (雲林)", "Taoyuan Box Plant (桃園)", "Tainan Box Plant (臺南)", "Head Office / Pangkalahatan"],
      detailLabel: "Detalye ng Insidente (Maaaring Anonymous)",
      placeholder: "Pakilagay ang petsa, lugar, at detalye ng pangyayari...",
      contactLabel: "Paraan ng Pakikipag-ugnayan (Opsyonal)",
      contactPlaceholder: "Messenger / LINE / Email (Opsyonal)",
      submitBtn: "Isumite ang Kumpidensyal na Ulat (Demo)",
      receiptTitle: "Simulated Case Tracking ID:",
      receiptNote: "Ito ay prototype para sa HeXun Paper Section 5.1 ESG Portal (walang personal na datos na ipinapadala). Sa aktwal na operasyon, may 7-day response commitment."
    }
  }
};
