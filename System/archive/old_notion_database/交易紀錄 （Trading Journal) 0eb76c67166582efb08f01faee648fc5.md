---
db_view: true
database:
  id: mt28qupt_eu26isr
  name: Allen_交易紀錄模板
  icon: ""
  coverImage: ""
  coverImagePositionY: 50
  description: ""
  sourceFolder: database/交易紀錄 （Trading Journal) 0eb76c67166582efb08f01faee648fc5
  sourceRules: []
  sourceLogic: and
  newRecordFolder: database/交易紀錄 （Trading Journal) 0eb76c67166582efb08f01faee648fc5
  recordIconField: ""
  computedSyncMode: display-only
  summaryFormulas: {}
  columns:
    - key: file.name
      label: 名稱
      type: text
    - key: 商品_Symbol
      label: 商品 / Symbol
      type: select
      statusOptions:
        - value: US100
          color: blue
        - value: NZDCAD
          color: green
        - value: GBPUSD
          color: purple
    - key: 多空_Type_of_Order
      label: 多空 / Type of Order
      type: select
      statusOptions:
        - value: 空
          color: orange
        - value: LONG
          color: green
        - value: SHORT
          color: orange
    - key: 交易結果_Outcome
      label: 交易結果 / Outcome
      type: select
      statusOptions:
        - value: 盈利 （WIN）
          color: lime
        - value: 平保 （BE）
          color: orange
        - value: 虧損 （LOSS）
          color: rose
    - key: 訂單類型_Type_of_Order
      label: 訂單類型 / Type of Order
      type: select
      statusOptions:
        - value: 直接入場 （Market Order）
          color: blue
        - value: 限價單 （Limit Order)
          color: lime
    - key: 市場_Market
      label: 市場 / Market
      type: select
      statusOptions:
        - value: CRYPTO
          color: blue
        - value: INDICES
          color: green
        - value: FOREX
          color: orange
    - key: 交易策略_Setup
      label: 交易策略 / Setup
      type: select
      statusOptions:
        - value: 動能回流 1
          color: blue
    - key: Notes_備註
      label: Notes 備註
      type: text
    - key: 開倉時間_Open_Trade
      label: 開倉時間 / Open Trade
      type: select
      statusOptions:
        - value: 2026年3月6日 下午3:00 (GMT+8)
          color: blue
        - value: 2026年3月5日 下午10:39 (GMT+8)
          color: green
        - value: 2026年3月5日 下午5:00 (GMT+8)
          color: orange
    - key: 進場價_Entry_Price
      label: 進場價 / Entry Price
      type: number
    - key: Lot_Size
      label: Lot Size
      type: number
    - key: Planned_SL
      label: Planned SL
      type: number
    - key: Planned_TP
      label: Planned TP
      type: number
    - key: 風險_%_Risk
      label: 風險 % / Risk
      type: number
    - key: 平倉時間_Closing_Trade
      label: 平倉時間 / Closing Trade
      type: select
      statusOptions:
        - value: 2026年3月6日 下午5:00 (GMT+8)
          color: blue
        - value: 2026年3月5日 下午11:00 (GMT+8)
          color: green
        - value: 2026年3月6日 上午6:00 (GMT+8)
          color: orange
    - key: 出場價_Exit_Price
      label: 出場價 / Exit Price
      type: number
    - key: 持倉時間_Holding_Time
      label: 持倉時間 / Holding Time
      type: select
      statusOptions:
        - value: 2 hours
          color: blue
        - value: 21 minutes
          color: green
        - value: 1 day 13 hours
          color: orange
    - key: 獲利金額_$_Return_$
      label: 獲利金額 $ / Return $
      type: select
      statusOptions:
        - value: -US$95.20
          color: blue
        - value: US$300.00
          color: green
    - key: 手續費_Fees
      label: 手續費 / Fees
      type: text
    - key: 報酬率_%_Return_%
      label: 報酬率 % / Return %
      type: select
      statusOptions:
        - value: 0%
          color: blue
        - value: -0.05%
          color: green
        - value: 0.15%
          color: orange
    - key: 帳戶餘額_Account_Balance
      label: 帳戶餘額 / Account Balance
      type: multi-select
      statusOptions:
        - value: US$200
          color: blue
        - value: "931.00"
          color: green
        - value: US$201
          color: orange
        - value: "031.00"
          color: purple
    - key: 累計獲利_($)_Total_$
      label: 累計獲利 ($) / Total $
      type: text
    - key: Net_PNL
      label: Net PNL
      type: number
    - key: R_Multiple_(num)
      label: R-Multiple (num)
      type: number
    - key: Screenshots
      label: Screenshots
      type: text
  computedFields: []
  statusPresets: []
  defaultStatusPresetId: ""
  views:
    - id: mt28qupt_fo05ra3
      name: All Trades
      viewType: table
      sourceFolder: ""
      sourceRules: []
      sourceLogic: and
      showRecordIcon: false
      recordIconFieldOverrideEnabled: false
      recordIconField: ""
      newRecordFolder: ""
      displayWidth: wide
      sortColumn: ""
      sortDirection: asc
      sortRules: []
      columnOrder:
        - file.name
        - 商品_Symbol
        - 多空_Type_of_Order
        - 交易結果_Outcome
        - 訂單類型_Type_of_Order
        - 市場_Market
        - 交易策略_Setup
        - Notes_備註
        - 開倉時間_Open_Trade
        - 進場價_Entry_Price
        - Lot_Size
        - Planned_SL
        - Planned_TP
        - 風險_%_Risk
        - 平倉時間_Closing_Trade
        - 出場價_Exit_Price
        - 持倉時間_Holding_Time
        - 獲利金額_$_Return_$
        - 手續費_Fees
        - 報酬率_%_Return_%
        - 帳戶餘額_Account_Balance
        - 累計獲利_($)_Total_$
        - Net_PNL
        - R_Multiple_(num)
        - Screenshots
      columnWidths: {}
      hiddenColumns: []
      sortColumnOrder: ""
      statusFilter: ""
      groupByField: ""
      groupOrders: {}
      showEmptyGroups: {}
      collapsedGroups: {}
      boardGroupField: ""
      boardSubgroupEnabled: false
      boardSubgroupField: ""
      boardColumnWidth: 280
      defaultColumnWidth: 150
      titleField: ""
      boardCardOrders: {}
      manualOrder:
        ranks:
          database/交易紀錄 （Trading Journal) 0eb76c67166582efb08f01faee648fc5/26_03_06_003.md: FV00
          database/交易紀錄 （Trading Journal) 0eb76c67166582efb08f01faee648fc5/26_03_05_001.md: V000
          database/交易紀錄 （Trading Journal) 0eb76c67166582efb08f01faee648fc5/26_03_05_002.md: kV00
          database/交易紀錄 （Trading Journal) 0eb76c67166582efb08f01faee648fc5/未命名.md: kV00V
          database/交易紀錄 （Trading Journal) 0eb76c67166582efb08f01faee648fc5/未命名 1.md: kV00VV
      galleryImageField: ""
      galleryImageAspectRatio: 0.75
      galleryCardSize: 250
      galleryImageFit: cover
      boardImageField: ""
      boardImageAspectRatio: 0.75
      boardImageFit: cover
      showEmptyFields: false
      listCompactFields: false
      statusPresets: []
      defaultStatusPresetId: ""
      filterLogic: and
      filters: []
      summaryRules: []
      conditionalFormats: []
      chartType: bar
      chartGroupField: ""
      chartDateBucket: ""
      chartNumberBucket: ""
      chartStackField: ""
      chartSeriesField: ""
      chartAggregation: count
      chartValueField: ""
      chartSecondaryAggregation: count
      chartSecondaryValueField: ""
      chartSortBy: ""
      chartHiddenGroups: {}
      chartOmitZeroValues: false
      chartCumulative: false
      chartHeight: ""
      chartGridLines: ""
      chartAxisNames: ""
      chartShowTitle: true
      chartTitle: ""
      chartShowDataLabels: false
      chartDataLabelMode: ""
      chartDataLabelColor: ""
      chartSmoothLine: false
      chartGradientArea: false
      chartColorPalette: ""
      chartColorByValue: false
      chartShowDonutCenter: false
      chartDonutCenterMode: ""
      chartValueAxisRange: ""
      chartReferenceLines: []
      calendarMonth: ""
      calendarStartDateField: ""
      calendarEndDateField: ""
      calendarTitleField: ""
      calendarColorField: ""
      calendarKeepCellAspectRatio: false
      calendarScale: ""
      calendarDay: ""
      calendarWeekStart: ""
      timelineStartDateField: ""
      timelineEndDateField: ""
      timelineGroupField: ""
      timelineTitleField: ""
      timelineColorField: ""
      timelineScale: ""
      timelineAnchor: ""
      timelineColumnSizeMode: ""
      viewStates:
        table: {}
    - id: mt28vzyf_8c92nc6
      name: Win/Loss Overview
      viewType: board
      sourceFolder: ""
      sourceRules: []
      sourceLogic: and
      showRecordIcon: false
      recordIconFieldOverrideEnabled: false
      recordIconField: ""
      newRecordFolder: ""
      displayWidth: wide
      sortColumn: ""
      sortDirection: asc
      sortRules: []
      columnOrder:
        - file.name
        - 商品_Symbol
        - 多空_Type_of_Order
        - 交易結果_Outcome
        - 訂單類型_Type_of_Order
        - 市場_Market
        - 交易策略_Setup
        - Notes_備註
        - 開倉時間_Open_Trade
        - 進場價_Entry_Price
        - Lot_Size
        - Planned_SL
        - Planned_TP
        - 風險_%_Risk
        - 平倉時間_Closing_Trade
        - 出場價_Exit_Price
        - 持倉時間_Holding_Time
        - 獲利金額_$_Return_$
        - 手續費_Fees
        - 報酬率_%_Return_%
        - 帳戶餘額_Account_Balance
        - 累計獲利_($)_Total_$
        - Net_PNL
        - R_Multiple_(num)
        - Screenshots
      columnWidths: {}
      hiddenColumns:
        - 多空_Type_of_Order
        - 訂單類型_Type_of_Order
        - 市場_Market
        - 交易策略_Setup
        - Notes_備註
        - 開倉時間_Open_Trade
        - 進場價_Entry_Price
        - Lot_Size
        - Planned_SL
        - Planned_TP
        - 平倉時間_Closing_Trade
        - 出場價_Exit_Price
        - 持倉時間_Holding_Time
        - 手續費_Fees
        - 帳戶餘額_Account_Balance
        - 累計獲利_($)_Total_$
        - Net_PNL
        - R_Multiple_(num)
        - Screenshots
        - 風險_%_Risk
        - file.name
      sortColumnOrder: ""
      statusFilter: ""
      groupByField: ""
      groupOrders: {}
      showEmptyGroups: {}
      collapsedGroups: {}
      boardGroupField: 商品_Symbol
      boardSubgroupEnabled: false
      boardSubgroupField: ""
      boardColumnWidth: 280
      defaultColumnWidth: 150
      titleField: ""
      boardCardOrders: {}
      manualOrder:
        ranks:
          database/交易紀錄 （Trading Journal) 0eb76c67166582efb08f01faee648fc5/26_03_06_003.md: FV00
          database/交易紀錄 （Trading Journal) 0eb76c67166582efb08f01faee648fc5/26_03_05_001.md: V000
          database/交易紀錄 （Trading Journal) 0eb76c67166582efb08f01faee648fc5/26_03_05_002.md: kV00
          database/交易紀錄 （Trading Journal) 0eb76c67166582efb08f01faee648fc5/未命名.md: kV00V
      galleryImageField: ""
      galleryImageAspectRatio: 0.75
      galleryCardSize: 250
      galleryImageFit: cover
      boardImageField: ""
      boardImageAspectRatio: 0.75
      boardImageFit: cover
      showEmptyFields: false
      listCompactFields: false
      statusPresets: []
      defaultStatusPresetId: ""
      filterLogic: and
      filters: []
      summaryRules: []
      conditionalFormats: []
      chartType: bar
      chartGroupField: ""
      chartDateBucket: ""
      chartNumberBucket: ""
      chartStackField: ""
      chartSeriesField: ""
      chartAggregation: count
      chartValueField: ""
      chartSecondaryAggregation: count
      chartSecondaryValueField: ""
      chartSortBy: ""
      chartHiddenGroups: {}
      chartOmitZeroValues: false
      chartCumulative: false
      chartHeight: ""
      chartGridLines: ""
      chartAxisNames: ""
      chartShowTitle: true
      chartTitle: ""
      chartShowDataLabels: false
      chartDataLabelMode: ""
      chartDataLabelColor: ""
      chartSmoothLine: false
      chartGradientArea: false
      chartColorPalette: ""
      chartColorByValue: false
      chartShowDonutCenter: false
      chartDonutCenterMode: ""
      chartValueAxisRange: ""
      chartReferenceLines: []
      calendarMonth: ""
      calendarStartDateField: ""
      calendarEndDateField: ""
      calendarTitleField: ""
      calendarColorField: ""
      calendarKeepCellAspectRatio: false
      calendarScale: ""
      calendarDay: ""
      calendarWeekStart: ""
      timelineStartDateField: ""
      timelineEndDateField: ""
      timelineGroupField: ""
      timelineTitleField: ""
      timelineColorField: ""
      timelineScale: ""
      timelineAnchor: ""
      timelineColumnSizeMode: ""
      viewStates:
        table:
          hiddenColumns:
            - file.name
            - 多空_Type_of_Order
            - 訂單類型_Type_of_Order
            - 市場_Market
            - 交易策略_Setup
            - Notes_備註
            - 開倉時間_Open_Trade
            - 進場價_Entry_Price
            - Lot_Size
            - Planned_SL
            - Planned_TP
            - 風險_%_Risk
            - 平倉時間_Closing_Trade
            - 出場價_Exit_Price
            - 持倉時間_Holding_Time
            - 獲利金額_$_Return_$
            - 手續費_Fees
            - 報酬率_%_Return_%
            - 帳戶餘額_Account_Balance
            - 累計獲利_($)_Total_$
            - Net_PNL
            - R_Multiple_(num)
            - Screenshots
        board:
          hiddenColumns:
            - 多空_Type_of_Order
            - 訂單類型_Type_of_Order
            - 市場_Market
            - 交易策略_Setup
            - Notes_備註
            - 開倉時間_Open_Trade
            - 進場價_Entry_Price
            - Lot_Size
            - Planned_SL
            - Planned_TP
            - 平倉時間_Closing_Trade
            - 出場價_Exit_Price
            - 持倉時間_Holding_Time
            - 手續費_Fees
            - 帳戶餘額_Account_Balance
            - 累計獲利_($)_Total_$
            - Net_PNL
            - R_Multiple_(num)
            - Screenshots
            - 風險_%_Risk
            - file.name
    - id: mt28wm1j_5zmx421
      name: By Symbol
      viewType: table
      sourceFolder: ""
      sourceRules: []
      sourceLogic: and
      showRecordIcon: false
      recordIconFieldOverrideEnabled: false
      recordIconField: ""
      newRecordFolder: ""
      displayWidth: wide
      sortColumn: ""
      sortDirection: asc
      sortRules: []
      columnOrder:
        - file.name
        - 商品_Symbol
        - 多空_Type_of_Order
        - 交易結果_Outcome
        - 訂單類型_Type_of_Order
        - 市場_Market
        - 交易策略_Setup
        - Notes_備註
        - 開倉時間_Open_Trade
        - 進場價_Entry_Price
        - Lot_Size
        - Planned_SL
        - Planned_TP
        - 風險_%_Risk
        - 平倉時間_Closing_Trade
        - 出場價_Exit_Price
        - 持倉時間_Holding_Time
        - 獲利金額_$_Return_$
        - 手續費_Fees
        - 報酬率_%_Return_%
        - 帳戶餘額_Account_Balance
        - 累計獲利_($)_Total_$
        - Net_PNL
        - R_Multiple_(num)
        - Screenshots
      columnWidths: {}
      hiddenColumns: []
      sortColumnOrder: ""
      statusFilter: ""
      groupByField: ""
      groupOrders: {}
      showEmptyGroups: {}
      collapsedGroups: {}
      boardGroupField: ""
      boardSubgroupEnabled: false
      boardSubgroupField: ""
      boardColumnWidth: 280
      defaultColumnWidth: 150
      titleField: ""
      boardCardOrders: {}
      manualOrder:
        ranks:
          database/交易紀錄 （Trading Journal) 0eb76c67166582efb08f01faee648fc5/26_03_06_003.md: FV00
          database/交易紀錄 （Trading Journal) 0eb76c67166582efb08f01faee648fc5/26_03_05_001.md: V000
          database/交易紀錄 （Trading Journal) 0eb76c67166582efb08f01faee648fc5/26_03_05_002.md: kV00
      galleryImageField: ""
      galleryImageAspectRatio: 0.75
      galleryCardSize: 250
      galleryImageFit: cover
      boardImageField: ""
      boardImageAspectRatio: 0.75
      boardImageFit: cover
      showEmptyFields: false
      listCompactFields: false
      statusPresets: []
      defaultStatusPresetId: ""
      filterLogic: and
      filters: []
      summaryRules: []
      conditionalFormats: []
      chartType: bar
      chartGroupField: ""
      chartDateBucket: ""
      chartNumberBucket: ""
      chartStackField: ""
      chartSeriesField: ""
      chartAggregation: count
      chartValueField: ""
      chartSecondaryAggregation: count
      chartSecondaryValueField: ""
      chartSortBy: ""
      chartHiddenGroups: {}
      chartOmitZeroValues: false
      chartCumulative: false
      chartHeight: ""
      chartGridLines: ""
      chartAxisNames: ""
      chartShowTitle: true
      chartTitle: ""
      chartShowDataLabels: false
      chartDataLabelMode: ""
      chartDataLabelColor: ""
      chartSmoothLine: false
      chartGradientArea: false
      chartColorPalette: ""
      chartColorByValue: false
      chartShowDonutCenter: false
      chartDonutCenterMode: ""
      chartValueAxisRange: ""
      chartReferenceLines: []
      calendarMonth: ""
      calendarStartDateField: ""
      calendarEndDateField: ""
      calendarTitleField: ""
      calendarColorField: ""
      calendarKeepCellAspectRatio: false
      calendarScale: ""
      calendarDay: ""
      calendarWeekStart: ""
      timelineStartDateField: ""
      timelineEndDateField: ""
      timelineGroupField: ""
      timelineTitleField: ""
      timelineColorField: ""
      timelineScale: ""
      timelineAnchor: ""
      timelineColumnSizeMode: ""
      viewStates: {}
---

