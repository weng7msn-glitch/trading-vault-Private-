const { Plugin, ItemView, Notice, TFile, Modal } = require("obsidian");

const VIEW_TYPE_TOS = "trading-os-workbench-view";

const ALLEN_SERIES = [
  { prefix: "Allen/交易倫_基礎班(新手村)/", label: "基礎班 (新手村)", moc: "Allen/交易倫_基礎班(新手村)/MOC_AL_Basic.md" },
  { prefix: "Allen/交易倫_工具篇/", label: "工具篇 (裸 K 8 集)", moc: "Allen/交易倫_工具篇/MOC_AL_Tools.md" },
  { prefix: "Allen/Allen_正課/v1.0/", label: "v1.0 基礎班 (核心趨勢)", moc: "Allen/Allen_正課/v1.0/MOC_AL_v1.0.md" },
  { prefix: "Allen/Allen_正課/v5.0/", label: "v5.0 動能回流核心", moc: "Allen/Allen_正課/v5.0/MOC_AL_v5.0.md" },
  { prefix: "Allen/交易倫_交易清單/", label: "交易清單 (29 課更新)", moc: "Allen/交易倫_交易清單/MOC_AL_TL.md" },
  { prefix: "Allen/Allen_正課/v4.0_交易心理學/", label: "v4.0 交易心理學", moc: "Allen/Allen_正課/v4.0_交易心理學/MOC_AL_v4.0.md" },
  { prefix: "Allen/Allen_正課/v6.0/", label: "v6.0 高階與加倉", moc: "Allen/Allen_正課/v6.0/MOC_AL_v6.0.md" },
  { prefix: "Allen/Allen_正課/v7.0/", label: "v7.0 流動性系統 (另招)", moc: "Allen/Allen_正課/v7.0/MOC_AL_v7.0.md" },
];

const EXCLUDED_COURSE_PARTS = ["逐字稿", "詳錄", "v3.0_ICT", "archive", "暫存", "backups"];

const HW_DIR = "02_實戰練功與交易帳本/3_看圖作業_HW";
const PB_DIR = "02_實戰練功與交易帳本/4_A+圖庫_PB";
const TRADE_DIR = "02_實戰練功與交易帳本/1_單筆交易日誌";
const DRC_DIR = "02_實戰練功與交易帳本/2_每日成績單_DRC";
const TEMPLATE_DIR = "02_實戰練功與交易帳本/模板";

const SYMBOL_MARKET_MAP = {
  XAUUSD: "COMMODITIES",
  NSXUSD: "INDICES",
  SPXUSD: "INDICES",
  EURUSD: "FOREX",
  GBPUSD: "FOREX",
  USDJPY: "FOREX",
};

const DEFAULT_SETTINGS = {
  symbol: "XAUUSD",
  balance: 10000,
  riskPct: 1.0,
  slPips: 20,
  pipVal: 10,
};

const CONSTITUTION_ITEMS = [
  { key: "q1", title: "1️⃣ 環境乾淨無卡位？", desc: "D1 開闊（非 EMA50 與月 Pivot 夾擊），已避開紅標數據。" },
  { key: "q2", title: "2️⃣ 1H 慢回踩未碰昨日高低？", desc: "低動能慢回踩 1H EMA50（非 V 轉），尚未觸碰昨日高低位。" },
  { key: "q3", title: "3️⃣ 有效新三大招＋力竭共識？", desc: "4H 屬新第一/二/三招（禁用舊三招），4H/1H 見影線或吞噬。" },
  { key: "q4", title: "4️⃣ ≥ 1:1.2 保本且 ≥ 1:3R？", desc: "先 TP 後 SL 核算 ≥ 1:3R，Limit 逾 2 根 K 線未成即撤。" },
  { key: "q5", title: "5️⃣ 5M 破結構踩 OB／OTE？", desc: "5M 破結構回踩 OB 或 61.8%–79% OTE，並依算倉手數下單。" },
  { key: "q6", title: "6️⃣ 未熔斷且守住 -0.5R／BE？", desc: "未達日/週熔斷；啟動壓 -0.5R、觸 Pivot 推 BE、絕不移遠止損。" },
  { key: "q7", title: "7️⃣ 心流清醒、非 FOMO 報復單？", desc: "精神飽滿且依訊號執行，非踏空追單、虧損扳本或無聊手癢。" },
];

const VACCINE_DICT = [
  { tag: "#錯_提前進場", def: "沒等結構確認／K 線收線就搶先市價追進", rx: "強制等收線確認；寧可踏空，絕不提前猜測" },
  { tag: "#錯_未撤單", def: "逾 2 根 K 線未成交或先跑 1:1.2 仍捨不得撤", rx: "設鬧鐘盯 2 根 K 線，時間到秒撤不猶豫" },
  { tag: "#錯_逆大勢", def: "忽視日線／4H 偏向，在強勢單邊摸頂抄底", rx: "開盤先鎖定大週期方向，只看同向機會" },
  { tag: "#錯_報復交易", def: "剛止損不甘心，15 分鐘內情緒化連開單", rx: "止損後強制離屏 30 分鐘；日虧 3 單硬性鎖機" },
  { tag: "#錯_移止損", def: "浮虧逼近止損時心存僥倖將止損拉遠（最高紅牌）", rx: "下單即鎖死止損，絕不往虧損方向移動任何 1 點" },
  { tag: "#錯_手癢雜訊單", def: "明知非 A+（< 1:3R 或盤整雜訊），無聊下單", rx: "改開 TV 重播練模擬，絕不碰實時爛盤" },
  { tag: "#錯_碰昨日高低位", def: "違反 0721 鐵律，1H 回踩前已觸碰 PDH/PDL 仍硬做", rx: "摸過昨日高低位直接跳過，改等下一輪結構" },
  { tag: "#錯_障礙空間不足", def: "前方月 Pivot／D1 EMA50 卡位，保本空間 < 1:1.2 或 < 1:3R", rx: "先量 TP 與障礙距離再掛單，空間不夠堅決放棄" },
  { tag: "#錯_未推減半或BE", def: "已達 +0.8R～1.0R 或觸 Pivot 卻未壓 -0.5R／BE 導致反轉全損", rx: "到點機械式執行減半與推平保，不幻想直接破高" },
  { tag: "#錯_數據或重倉硬幹", def: "紅標新聞前硬進、風險超標（>1% 或半倉期 >0.5%）、熔斷偷下單", rx: "開盤先對日曆，算倉鎖死風險百分比，熔斷強制離席" },
];

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function nowDateTimeStr() {
  const d = new Date();
  return `${todayStr()} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

function detectSessionLabel() {
  const nyParts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    hour: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const h = Number(nyParts.find((p) => p.type === "hour")?.value || 0);
  if (h >= 19 || h < 1) return "亞洲盤";
  if (h >= 1 && h < 8) return "倫敦盤";
  return "紐約盤";
}

function calcHoldingStr(openStr, closeStr) {
  if (!openStr || !closeStr) return "-";
  const t1 = Date.parse(String(openStr).replace(" ", "T"));
  const t2 = Date.parse(String(closeStr).replace(" ", "T"));
  if (Number.isNaN(t1) || Number.isNaN(t2) || t2 < t1) return "-";
  const mins = Math.round((t2 - t1) / 60000);
  if (mins < 60) return `${mins}m`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h < 24) return m > 0 ? `${h}h ${m}m` : `${h}h`;
  const d = Math.floor(h / 24);
  const remH = h % 24;
  return remH > 0 ? `${d}d ${remH}h` : `${d}d`;
}

function weekStartStr() {
  const d = new Date();
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function isCourseFile(file) {
  if (!file || file.extension !== "md") return false;
  if (EXCLUDED_COURSE_PARTS.some((x) => file.path.includes(x))) return false;
  if (file.name.startsWith("MOC") || file.name.startsWith("00_")) return false;
  return file.name.includes("（整理）") || file.name.includes("Lesson") || /^\d+/.test(file.name);
}

function calcTradeMetrics(list) {
  const n = list.length;
  if (!n) return { n: 0, winRate: 0, avgLossR: 0, avgWinR: 0, pf: 0, totalR: 0, netPnl: 0, compRate: 0 };
  let wins = 0, losses = 0, winR = 0, lossR = 0, totalR = 0, netPnl = 0, comp = 0;
  for (const t of list) {
    totalR += t.rVal;
    netPnl += t.netPnl;
    if (t.compliant) comp += 1;
    if (t.rVal > 0 || t.outcome.includes("WIN") || t.outcome.includes("盈")) {
      wins += 1;
      winR += t.rVal;
    } else if (t.rVal < 0 || t.outcome.includes("LOSS") || t.outcome.includes("虧")) {
      losses += 1;
      lossR += t.rVal;
    }
  }
  const pf = Math.abs(lossR) > 0 ? winR / Math.abs(lossR) : winR > 0 ? 99.9 : 0;
  return {
    n,
    winRate: (wins / n) * 100,
    avgLossR: losses > 0 ? lossR / losses : 0,
    avgWinR: wins > 0 ? winR / wins : 0,
    pf,
    totalR,
    netPnl,
    compRate: (comp / n) * 100,
  };
}

function classifyTrade(t) {
  if (t.isOpen) return "open";
  const oc = String(t.outcome || "").toUpperCase();
  if (oc.includes("LOSS") || oc.includes("虧") || t.rVal < 0) return "loss";
  if (t.rVal > 0 || oc.includes("WIN") || oc.includes("盈")) return "win";
  return "be";
}

function groupMetrics(list, keyName) {
  const map = {};
  for (const t of list) {
    const k = t[keyName];
    if (!map[k]) map[k] = [];
    map[k].push(t);
  }
  return Object.entries(map).map(([key, arr]) => ({ [keyName]: key, ...calcTradeMetrics(arr) }));
}

class TradeEditModal extends Modal {
  constructor(app, trade, onSaved) {
    super(app);
    this.trade = trade;
    this.onSaved = onSaved;
  }

  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h3", { text: `✏️ 交易結算與編輯｜${this.trade.name}` });

    const form = contentEl.createDiv({ cls: "tos-modal-grid" });
    const addField = (label, el) => {
      const box = form.createDiv({ cls: "tos-field" });
      box.createSpan({ text: label });
      box.appendChild(el);
      return el;
    };

    const symbolInp = addField("商品 (Symbol)", document.createElement("input"));
    symbolInp.type = "text";
    symbolInp.value = this.trade.symbol === "-" ? "" : this.trade.symbol;

    const dirSel = addField("多空 (Direction)", document.createElement("select"));
    for (const d of ["LONG", "SHORT", "空"]) {
      const opt = dirSel.createEl("option", { value: d, text: d });
      const curDir = String(this.trade.direction || "").trim();
      if (curDir === d || curDir.toUpperCase() === d) opt.selected = true;
    }

    const outcomeSel = addField("交易結果 (Outcome)", document.createElement("select"));
    for (const oc of ["持倉中 （OPEN）", "盈利 （WIN）", "虧損 （LOSS）", "平保 （BE）"]) {
      const opt = outcomeSel.createEl("option", { value: oc, text: oc });
      if (this.trade.outcome === oc || (this.trade.isOpen && oc.includes("OPEN"))) opt.selected = true;
    }

    const gradeSel = addField("交易評級 (Grade)", document.createElement("select"));
    for (const g of ["A+", "A", "B", "C", "D", "E", "未評級"]) {
      const opt = gradeSel.createEl("option", { value: g === "未評級" ? "" : g, text: g });
      if ((this.trade.grade || "未評級") === g) opt.selected = true;
    }

    const setupOptions = [
      "動能回流 1",
      "動能回流 2",
      "動能回流 3（逆勢）",
      "動能壓縮破位",
      "流動性 SBL / 1H 簡化",
    ];
    const curSetup = this.trade.setup && this.trade.setup !== "-" ? this.trade.setup : "";
    if (curSetup && !setupOptions.includes(curSetup)) setupOptions.push(curSetup);
    const setupSel = addField("策略 Setup", document.createElement("select"));
    for (const sOpt of setupOptions) {
      const opt = setupSel.createEl("option", { value: sOpt, text: sOpt });
      if (curSetup === sOpt) opt.selected = true;
    }

    const lotInp = addField("手數 (Lot Size)", document.createElement("input"));
    lotInp.type = "number";
    lotInp.step = "any";
    lotInp.value = String(this.trade.lots === "-" ? 0 : this.trade.lots);

    const entryInp = addField("進場價 (Entry)", document.createElement("input"));
    entryInp.type = "number";
    entryInp.step = "any";
    entryInp.value = String(this.trade.entryPrice || 0);

    const exitInp = addField("出場價 (Exit)", document.createElement("input"));
    exitInp.type = "number";
    exitInp.step = "any";
    exitInp.value = String(this.trade.exitPrice || 0);

    const slInp = addField("止損 (Planned SL)", document.createElement("input"));
    slInp.type = "number";
    slInp.step = "any";
    slInp.value = String(this.trade.sl || 0);

    const tpInp = addField("止盈 (Planned TP)", document.createElement("input"));
    tpInp.type = "number";
    tpInp.step = "any";
    tpInp.value = String(this.trade.tp || 0);

    const usdInp = addField("獲利金額 (USD)", document.createElement("input"));
    usdInp.type = "number";
    usdInp.step = "any";
    usdInp.value = String(this.trade.retUsd || 0);

    const feesInp = addField("手續費 (Fees USD)", document.createElement("input"));
    feesInp.type = "number";
    feesInp.step = "any";
    feesInp.value = String(this.trade.fees || 0);

    const rInp = addField("R 倍數 (R-Multiple)", document.createElement("input"));
    rInp.type = "number";
    rInp.step = "0.01";
    rInp.value = String(this.trade.rVal || 0);

    const balInp = addField("帳戶餘額 (Balance)", document.createElement("input"));
    balInp.type = "number";
    balInp.step = "any";
    balInp.value = String(this.trade.balance || 10000);

    const flagsRow = contentEl.createDiv({ cls: "tos-row tos-modal-flags" });
    const makeFlag = (label, checked) => {
      const lbl = flagsRow.createEl("label", { cls: "tos-check" });
      const cb = lbl.createEl("input", { type: "checkbox" });
      cb.checked = checked;
      lbl.createSpan({ text: label });
      return { cb, lbl };
    };
    const cbBe = makeFlag("BE 保本", this.trade.be).cb;
    const cbHalf = makeFlag("-0.5R 砍半", this.trade.halfRisk).cb;
    const compFlag = makeFlag("行為合規", this.trade.compliant);
    const cbComp = compFlag.cb;

    const vacWrap = contentEl.createDiv({ cls: "tos-field" });
    vacWrap.createSpan({ text: "💉 違紀疫苗標籤（勾選即鎖定為違紀，計入錯題次數）" });
    const vacRow = vacWrap.createDiv({ cls: "tos-row tos-modal-flags" });
    const existingErr = new Set(this.trade.errTags || []);
    const vacChecks = VACCINE_DICT.map((v) => {
      const lbl = vacRow.createEl("label", { cls: "tos-check" });
      const cb = lbl.createEl("input", { type: "checkbox" });
      cb.checked = existingErr.has(v.tag);
      lbl.createSpan({ text: v.tag });
      return { tag: v.tag.replace(/^#/, ""), cb };
    });

    const syncCompLock = (fromUser = false) => {
      const hasErr = vacChecks.some((x) => x.cb.checked);
      if (hasErr) {
        cbComp.checked = false;
        cbComp.disabled = true;
        compFlag.lbl.style.opacity = "0.5";
        compFlag.lbl.style.cursor = "not-allowed";
      } else {
        cbComp.disabled = false;
        if (fromUser) cbComp.checked = true;
        compFlag.lbl.style.opacity = "";
        compFlag.lbl.style.cursor = "";
      }
    };
    for (const x of vacChecks) x.cb.onchange = () => syncCompLock(true);
    syncCompLock(false);

    const notesWrap = contentEl.createDiv({ cls: "tos-field" });
    notesWrap.createSpan({ text: "檢討備註 (Notes)" });
    const notesInp = notesWrap.createEl("textarea");
    notesInp.rows = 3;
    notesInp.value = this.trade.notes || "";

    const btns = contentEl.createDiv({ cls: "tos-row tos-modal-actions" });
    const openRawBtn = btns.createEl("button", { text: "📄 打開原檔（貼圖用）" });
    openRawBtn.onclick = async () => {
      this.close();
      const leaf = this.app.workspace.getLeaf("tab");
      await leaf.openFile(this.trade.file);
    };
    const cancelBtn = btns.createEl("button", { text: "取消" });
    cancelBtn.onclick = () => this.close();

    const saveBtn = btns.createEl("button", { cls: "tos-btn-lesson", text: "💾 寫回筆記" });
    saveBtn.onclick = async () => {
      try {
        const oc = outcomeSel.value;
        const isNowOpen = oc.includes("OPEN");
        const retUsd = Number(usdInp.value) || 0;
        const fees = Number(feesInp.value) || 0;
        const rVal = Number(rInp.value) || 0;
        const bal = Number(balInp.value) || 0;

        await this.app.fileManager.processFrontMatter(this.trade.file, (fm) => {
          fm.status = isNowOpen ? "open" : "closed";
          if (symbolInp.value.trim()) fm["商品_Symbol"] = symbolInp.value.trim().toUpperCase();
          fm["多空_Direction"] = dirSel.value;
          fm["交易結果_Outcome"] = oc;
          fm["交易評級_Grade"] = gradeSel.value;
          if (setupSel.value) fm["交易策略_Setup"] = setupSel.value;
          fm["Lot_Size"] = Number(lotInp.value) || 0;
          fm["進場價_Entry_Price"] = Number(entryInp.value) || 0;
          fm["Planned_SL"] = Number(slInp.value) || 0;
          fm["Planned_TP"] = Number(tpInp.value) || 0;
          fm["出場價_Exit_Price"] = Number(exitInp.value) || 0;
          fm["獲利金額_Return_USD"] = retUsd;
          fm["手續費_Fees"] = fees;
          fm["淨盈虧_Net_PNL"] = Number((retUsd - fees).toFixed(2));
          fm["R倍數_R_Multiple"] = rVal;
          fm["帳戶餘額_Account_Balance"] = bal;
          if (bal > 0) fm["報酬率_Return_Pct"] = Number(((retUsd / bal) * 100).toFixed(2));
          const pickedErr = vacChecks.filter((x) => x.cb.checked).map((x) => x.tag);
          fm["平價保護_BE"] = cbBe.checked;
          fm["風險砍半_Half_Risk"] = cbHalf.checked;
          fm["行為合規_Compliant"] = pickedErr.length > 0 ? false : cbComp.checked;
          fm["Notes_備註"] = notesInp.value.trim();
          const baseTags = Array.isArray(fm.tags) ? fm.tags.filter((t) => !String(t).includes("錯_")) : [];
          fm.tags = [...new Set([...baseTags, ...pickedErr])];
          if (!isNowOpen && !fm["平倉時間_Closing_Trade"]) {
            fm["平倉時間_Closing_Trade"] = nowDateTimeStr();
          }
          if (!isNowOpen && fm["開倉時間_Open_Trade"] && fm["平倉時間_Closing_Trade"]) {
            fm["持倉時間_Holding_Time"] = calcHoldingStr(fm["開倉時間_Open_Trade"], fm["平倉時間_Closing_Trade"]);
          }
        });

        await new Promise((resolve) => {
          let settled = false;
          const finish = () => {
            if (settled) return;
            settled = true;
            this.app.metadataCache.offref(ref);
            resolve();
          };
          const ref = this.app.metadataCache.on("changed", (f) => {
            if (f && f.path === this.trade.file.path) finish();
          });
          window.setTimeout(finish, 300);
        });

        new Notice(`✅ 已更新交易：${this.trade.name}`);
        this.close();
        await this.onSaved();
      } catch (err) {
        console.error(err);
        new Notice(`❌ 寫入失敗：${err?.message || err}`);
      }
    };
  }
}

class DayDetailModal extends Modal {
  constructor(app, dateStr, trades, drcPath, view) {
    super(app);
    this.dateStr = dateStr;
    this.trades = trades;
    this.drcPath = drcPath;
    this.view = view;
  }

  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h3", { text: `📅 ${this.dateStr} 當日紀錄（${this.trades.length} 筆交易）` });

    if (this.drcPath) {
      const drcBtn = contentEl.createEl("button", { text: "🌙 開啟當日 DRC 成績單" });
      drcBtn.style.marginBottom = "10px";
      drcBtn.onclick = () => {
        this.close();
        this.view.openNotePath(this.drcPath);
      };
    }

    const list = contentEl.createDiv({ cls: "tos-day-list" });
    for (const t of this.trades) {
      const row = list.createDiv({ cls: "tos-series-row" });
      row.style.marginBottom = "8px";
      const head = row.createDiv({ cls: "tos-series-head" });
      const titleLink = head.createSpan({ cls: "tos-mistake-link", text: `${t.name}（${t.symbol} · ${t.direction}）` });
      titleLink.onclick = () => {
        this.close();
        this.view.openNotePath(t.file.path);
      };
      head.createSpan({ text: t.isOpen ? "🟡 OPEN" : `${t.rVal >= 0 ? "+" : ""}${t.rVal.toFixed(2)}R` });

      const meta = row.createDiv({ cls: "tos-row" });
      meta.createSpan({ text: `${t.outcome} ｜ ${t.setup} ｜ ${t.grade}` });
      const editBtn = meta.createEl("button", { cls: "tos-btn-lesson", text: "✏️ 結算 / 編輯" });
      editBtn.onclick = () => {
        this.close();
        new TradeEditModal(this.app, t, () => this.view.render()).open();
      };
    }
  }
}

class TradingOSView extends ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.clockTimer = null;
    this.activeTab = "ops";
    this.statsRange = "all";
    this.ledgerView = "all";
    this.ledgerSymbol = "ALL";
    this.ledgerDisplayMode = "table";
    const now = new Date();
    this.calYear = now.getFullYear();
    this.calMonth = now.getMonth();
    this.filterState = { space: false, noYesterdayHL: false, rrOk: false };
    this.calcState = Object.assign({}, DEFAULT_SETTINGS, plugin.settings || {});
    this.saveTimer = null;
    this.lawChecks = { q1: false, q2: false, q3: false, q4: false, q5: false, q6: false, q7: false };
  }

  getViewType() {
    return VIEW_TYPE_TOS;
  }

  getDisplayText() {
    return "Trading OS 工作台";
  }

  getIcon() {
    return "compass";
  }

  async onOpen() {
    await this.render();
    this.clockTimer = window.setInterval(() => this.updateClockDom(), 1000);
  }

  async onClose() {
    if (this.clockTimer) {
      window.clearInterval(this.clockTimer);
      this.clockTimer = null;
    }
  }

  getFm(file) {
    return this.app.metadataCache.getFileCache(file)?.frontmatter || {};
  }

  collectVaultStats() {
    const allFiles = this.app.vault.getMarkdownFiles();

    // 1. 現代必修課程統計（分系列 + 總計 + 下一課）
    let coursesDone = 0;
    let coursesTotal = 0;
    let nextLesson = null;
    let nextSeries = "";
    const seriesStats = [];

    for (const s of ALLEN_SERIES) {
      const matched = allFiles
        .filter((f) => f.path.startsWith(s.prefix) && isCourseFile(f))
        .sort((a, b) => a.name.localeCompare(b.name, "zh-Hant", { numeric: true }));

      let sDone = 0;
      for (const f of matched) {
        const fm = this.getFm(f);
        coursesTotal += 1;
        if (String(fm.watched).toLowerCase() === "true") {
          coursesDone += 1;
          sDone += 1;
        } else if (!nextLesson) {
          nextLesson = f;
          nextSeries = s.label;
        }
      }
      seriesStats.push({ label: s.label, moc: s.moc, done: sDone, total: matched.length });
    }

    // 2. HW 與 PB 統計
    let hwCount = 0;
    let pbCount = 0;
    for (const f of allFiles) {
      const inHw = f.path.startsWith(HW_DIR + "/");
      const inPb = f.path.startsWith(PB_DIR + "/");
      if (!inHw && !inPb) continue;
      if (f.name.includes("範例") || f.name.toUpperCase().includes("README")) continue;
      const fm = this.getFm(f);
      if (String(fm.status).toLowerCase() === "example") continue;
      if (inPb && (fm.type === "playbook" || f.name.toUpperCase().startsWith("PB-"))) pbCount += 1;
      else if (inHw && (fm.type === "chart-homework" || f.name.toUpperCase().startsWith("HW-"))) hwCount += 1;
    }

    // 3. 交易單、1016 日/週熔斷、違紀警語、戰情明細
    const today = todayStr();
    const weekStart = weekStartStr();
    let todayConsecLoss = 0;
    let maxTodayConsecLoss = 0;
    let weekR = 0;
    const recentMistakes = [];
    const mistakeCounts = {};
    const tradeDetails = [];
    const openTrades = [];

    const trades = allFiles
      .filter((f) => f.path.startsWith(TRADE_DIR + "/") && !f.name.includes("範例"))
      .sort((a, b) => a.name.localeCompare(b.name));

    for (const f of trades) {
      const fm = this.getFm(f);
      if (String(fm.status).toLowerCase() === "example") continue;
      const cache = this.app.metadataCache.getFileCache(f);
      const tags = (cache?.tags || []).map((t) => t.tag).filter((t) => t.includes("錯_"));
      const fmTags = Array.isArray(fm.tags) ? fm.tags.filter((t) => String(t).includes("錯_")) : [];
      const allErrTags = [...new Set([...tags, ...fmTags.map((t) => (String(t).startsWith("#") ? t : `#${t}`))])];

      if (String(fm.status).toLowerCase() === "open") {
        openTrades.push({
          file: f,
          name: f.basename,
          symbol: String(fm["商品_Symbol"] || "-"),
          direction: String(fm["多空_Direction"] || "-"),
          outcome: "持倉中 (OPEN)",
          grade: String(fm["交易評級_Grade"] || "未評級"),
          session: String(fm["交易時段_Session"] || "未填"),
          setup: String(fm["交易策略_Setup"] || "-"),
          lots: fm["Lot_Size"] ?? "-",
          entryPrice: Number(fm["進場價_Entry_Price"] || 0),
          sl: Number(fm["Planned_SL"] || 0),
          tp: Number(fm["Planned_TP"] || 0),
          balance: Number(fm["帳戶餘額_Account_Balance"] || 10000),
          exitPrice: Number(fm["出場價_Exit_Price"] || 0),
          retUsd: Number(fm["獲利金額_Return_USD"] || 0),
          fees: Number(fm["手續費_Fees"] || 0),
          notes: String(fm["Notes_備註"] || ""),
          errTags: allErrTags,
          rVal: 0,
          netPnl: 0,
          halfRisk: Boolean(fm["風險砍半_Half_Risk"]),
          be: Boolean(fm["平價保護_BE"]),
          compliant: fm["行為合規_Compliant"] !== false,
          closeStr: String(fm["開倉時間_Open_Trade"] || ""),
          isOpen: true,
        });
        continue;
      }

      const closeStr = String(fm["平倉時間_Closing_Trade"] || fm["開倉時間_Open_Trade"] || "");
      const datePrefix = closeStr.slice(0, 10);
      const outcome = String(fm["交易結果_Outcome"] || "").toUpperCase();
      const retUsd = Number(fm["獲利金額_Return_USD"] || 0);
      const fees = Number(fm["手續費_Fees"] || 0);
      let rVal = Number(fm["R倍數_R_Multiple"]);
      if (Number.isNaN(rVal)) {
        const bal = Number(fm["帳戶餘額_Account_Balance"] || 0);
        const rPct = Number(fm["風險_Risk_Pct"] || 0);
        const oneR = bal * (rPct / 100);
        rVal = oneR > 0 ? retUsd / oneR : 0;
      }

      const openStr = String(fm["開倉時間_Open_Trade"] || "");
      const rawHold = String(fm["持倉時間_Holding_Time"] || "").trim();
      const holdingTime = rawHold || calcHoldingStr(openStr, fm["平倉時間_Closing_Trade"]);
      const compliant = fm["行為合規_Compliant"] !== false;
      tradeDetails.push({
        file: f,
        name: f.basename,
        symbol: String(fm["商品_Symbol"] || "-"),
        direction: String(fm["多空_Direction"] || "-"),
        outcome: String(fm["交易結果_Outcome"] || "-"),
        grade: String(fm["交易評級_Grade"] || "未評級"),
        session: String(fm["交易時段_Session"] || "未填"),
        setup: String(fm["交易策略_Setup"] || "-"),
        lots: fm["Lot_Size"] ?? "-",
        holdingTime,
        entryPrice: Number(fm["進場價_Entry_Price"] || 0),
        sl: Number(fm["Planned_SL"] || 0),
        tp: Number(fm["Planned_TP"] || 0),
        balance: Number(fm["帳戶餘額_Account_Balance"] || 10000),
        exitPrice: Number(fm["出場價_Exit_Price"] || 0),
        retUsd,
        fees,
        notes: String(fm["Notes_備註"] || ""),
        errTags: allErrTags,
        rVal,
        netPnl: retUsd - fees,
        halfRisk: Boolean(fm["風險砍半_Half_Risk"]),
        be: Boolean(fm["平價保護_BE"]),
        compliant,
        closeStr,
        isOpen: false,
      });

      if (datePrefix >= weekStart) {
        weekR += rVal;
      }

      const isLoss = outcome.includes("LOSS") || outcome.includes("虧") || rVal < 0;
      if (closeStr.startsWith(today)) {
        if (isLoss) {
          todayConsecLoss += 1;
          maxTodayConsecLoss = Math.max(maxTodayConsecLoss, todayConsecLoss);
        } else {
          todayConsecLoss = 0;
        }
      }

      for (const et of allErrTags) {
        if (!mistakeCounts[et]) mistakeCounts[et] = { count: 0, lastFile: f };
        mistakeCounts[et].count += 1;
        mistakeCounts[et].lastFile = f;
      }

      if (!compliant) {
        recentMistakes.push({
          file: f,
          tags: allErrTags.length ? allErrTags.join(" ") : "#違紀單",
        });
      }
    }

    const tradeCount = tradeDetails.length;
    const isDayBreaker = maxTodayConsecLoss >= 3;
    const isWeekBreaker = weekR <= -6;
    let breakerLevel = "ok";
    let breakerText = `✅ 全倉 1.0R 正常作戰（本週 ${weekR >= 0 ? "+" : ""}${weekR.toFixed(1)}R）`;
    if (isDayBreaker) {
      breakerLevel = "warn";
      breakerText = "🚨 觸發日熔斷（連虧 3 單）：今日強制關機";
    } else if (isWeekBreaker) {
      breakerLevel = "warn";
      breakerText = `⚠️ 觸發週熔斷（本週 ${weekR.toFixed(1)}R）：強制 0.5R 半倉`;
    } else if (maxTodayConsecLoss === 2) {
      breakerLevel = "caution";
      breakerText = "⚠️ 連虧 2 單警戒（建議減速／嚴選）";
    } else if (tradeCount === 0) {
      breakerLevel = "standby";
      breakerText = "🧪 待開首單（全倉 1.0R 就緒）";
    }

    // 4. 分組統計（北極星、評級、時段、策略 Setup、25 筆切片）
    const northStar = calcTradeMetrics(tradeDetails);
    const byGradeMap = {};
    const bySessionMap = {};
    const bySetupMap = {};
    for (const t of tradeDetails) {
      if (!byGradeMap[t.grade]) byGradeMap[t.grade] = [];
      byGradeMap[t.grade].push(t);
      if (!bySessionMap[t.session]) bySessionMap[t.session] = [];
      bySessionMap[t.session].push(t);
      if (!bySetupMap[t.setup]) bySetupMap[t.setup] = [];
      bySetupMap[t.setup].push(t);
    }
    const byGrade = Object.entries(byGradeMap)
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([grade, arr]) => ({ grade, ...calcTradeMetrics(arr) }));
    const bySession = Object.entries(bySessionMap)
      .sort((a, b) => b[1].length - a[1].length)
      .map(([session, arr]) => ({ session, ...calcTradeMetrics(arr) }));
    const bySetup = Object.entries(bySetupMap)
      .sort((a, b) => b[1].length - a[1].length)
      .map(([setup, arr]) => ({ setup, ...calcTradeMetrics(arr) }));

    // 5. 最近 7 天 DRC 明日唯一過程目標
    const recentDrcs = allFiles
      .filter((f) => f.path.startsWith(DRC_DIR + "/") && !f.name.includes("範例"))
      .map((f) => {
        const fm = this.getFm(f);
        if (String(fm.status).toLowerCase() === "example") return null;
        return {
          file: f,
          date: String(fm.date || f.basename.slice(0, 10)),
          mentalScore: fm.mental_score ?? "-",
          dayR: fm.day_r ?? "-",
          goal: String(fm.tomorrow_one_goal || ""),
        };
      })
      .filter(Boolean)
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 7);

    const slices25 = [];
    for (let i = 0; i < Math.max(1, Math.ceil(tradeDetails.length / 25)); i++) {
      const start = i * 25;
      const chunk = tradeDetails.slice(start, start + 25);
      if (chunk.length > 0 || i === 0) {
        const label = `#${String(start + 1).padStart(3, "0")}–#${String(start + 25).padStart(3, "0")}`;
        slices25.push({ label, ...calcTradeMetrics(chunk) });
      }
    }

    return {
      coursesDone,
      coursesTotal,
      seriesStats,
      nextLesson,
      nextSeries,
      hwCount,
      pbCount,
      tradeCount,
      tradeDetails,
      openTrades,
      northStar,
      byGrade,
      bySession,
      bySetup,
      recentDrcs,
      slices25,
      weekR,
      isWeekBreaker,
      recentMistakes: recentMistakes.slice(-3).reverse(),
      mistakeCounts,
      breakerLevel,
      breakerText,
      isBreakerWarn: isDayBreaker || isWeekBreaker,
    };
  }

  updateClockDom() {
    if (!this.clockEl || !this.kzEl) return;
    const now = new Date();
    const fmt = (tz) =>
      new Intl.DateTimeFormat("zh-TW", {
        timeZone: tz,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23",
      }).format(now);
    const nyParts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).formatToParts(now);
    const nyWeekday = nyParts.find((p) => p.type === "weekday")?.value || "";
    const nyH = Number(nyParts.find((p) => p.type === "hour")?.value || 0);
    const nyM = Number(nyParts.find((p) => p.type === "minute")?.value || 0);
    const mins = nyH * 60 + nyM;

    const isWeekendClosed =
      nyWeekday === "Sat" ||
      (nyWeekday === "Fri" && mins >= 17 * 60) ||
      (nyWeekday === "Sun" && mins < 17 * 60);

    this.clockEl.textContent = `🕒 台北 ${fmt("Asia/Taipei")} ｜ 🗽 紐約 ${fmt("America/New_York")}`;
    let kz = "⏸️ 非 Killzone";
    let ok = false;
    if (isWeekendClosed) {
      kz = "🏖️ 週末休市";
    } else if (mins >= 19 * 60 && mins < 23 * 60) {
      kz = "🌏 亞盤 Killzone";
      ok = true;
    } else if (mins >= 1 * 60 && mins < 5 * 60) {
      kz = "🇬🇧 倫敦盤 Killzone";
      ok = true;
    } else if (mins >= 9 * 60 + 30 && mins < 11 * 60) {
      kz = "🇺🇸 美股開盤 Killzone";
      ok = true;
    }
    this.kzEl.textContent = kz;
    this.kzEl.className = `tos-pill ${ok ? "kz" : ""}`;
  }

  async openNotePath(path) {
    const file = this.app.vault.getAbstractFileByPath(path);
    if (!(file instanceof TFile)) {
      new Notice(`找不到檔案：${path}`);
      return;
    }
    const leaf = this.app.workspace.getLeaf("tab");
    await leaf.openFile(file);
  }

  async markLessonWatched(file) {
    await this.app.fileManager.processFrontMatter(file, (fm) => {
      fm.watched = true;
    });
    new Notice(`✅ 已標記完課：${file.basename}`);
    await this.render();
  }

  async createCard(kind) {
    const files = this.app.vault.getMarkdownFiles();
    const today = todayStr();
    let targetPath = "";
    let content = "";

    if (kind === "hw") {
      let maxN = 0;
      for (const f of files) {
        const m = f.name.match(/^HW-(\d+)/i);
        if (m) maxN = Math.max(maxN, Number(m[1]));
      }
      const nextId = `HW-${String(maxN + 1).padStart(3, "0")}`;
      targetPath = `${HW_DIR}/${nextId}_裸K結構畫圖.md`;
      const tpl = this.app.vault.getAbstractFileByPath("System/Templates/模板_看圖作業卡.md");
      if (tpl instanceof TFile) {
        content = (await this.app.vault.read(tpl))
          .replace("HW-XXX_觀念名稱", `${nextId}_裸K結構畫圖`)
          .replace(/<%.*?%>/g, today)
          .replace("# 📝 看圖作業卡：", `# 📝 看圖作業卡：${nextId}`);
      } else {
        content = `---\ntitle: ${nextId}_裸K結構畫圖\ntype: chart-homework\ndate: ${today}\nstatus: draft\n---\n# ${nextId}\n`;
      }
    } else if (kind === "pb") {
      let maxN = 0;
      for (const f of files) {
        const m = f.name.match(/^PB-(\d+)/i);
        if (m) maxN = Math.max(maxN, Number(m[1]));
      }
      const nextId = `PB-${String(maxN + 1).padStart(3, "0")}`;
      targetPath = `${PB_DIR}/${nextId}_XAUUSD_動能回流A+.md`;
      const tpl = this.app.vault.getAbstractFileByPath(`${TEMPLATE_DIR}/模板_A+Playbook截圖卡.md`);
      if (tpl instanceof TFile) {
        content = (await this.app.vault.read(tpl)).replace(/PB-001/g, nextId).replace(/YYYY-MM-DD/g, today);
      } else {
        content = `---\ntype: playbook\nstatus: active\ncard_id: "${nextId}"\nsymbol: "XAUUSD"\ndate_occurred: "${today}"\n---\n# ${nextId}\n`;
      }
    } else if (kind === "trade") {
      const yy = today.slice(2).replace(/-/g, "_");
      let maxSeq = 0;
      for (const f of files) {
        const m = f.name.match(new RegExp(`^${yy}_(\\d+)`));
        if (m) maxSeq = Math.max(maxSeq, Number(m[1]));
      }
      const code = `${yy}_${String(maxSeq + 1).padStart(3, "0")}`;
      const sym = this.calcState.symbol || "XAUUSD";
      const market = SYMBOL_MARKET_MAP[sym] || "COMMODITIES";
      targetPath = `${TRADE_DIR}/${code}_${sym}.md`;
      const nowTime = nowDateTimeStr();
      const curSession = detectSessionLabel();
      const riskUsd = this.calcState.balance * (this.calcState.riskPct / 100);
      const denom = this.calcState.slPips * this.calcState.pipVal;
      const calcLots = denom > 0 ? Number((riskUsd / denom).toFixed(2)) : 0;
      const tpl = this.app.vault.getAbstractFileByPath(`${TEMPLATE_DIR}/模板_單筆交易日誌.md`);
      if (tpl instanceof TFile) {
        content = (await this.app.vault.read(tpl))
          .replace(/YY_MM_DD_###/g, `${code}_${sym}`)
          .replace(/商品_Symbol:\s*[^\r\n]*/, `商品_Symbol: ${sym}`)
          .replace(/市場_Market:\s*[^\r\n]*/, `市場_Market: ${market}`)
          .replace(/開倉時間_Open_Trade:\s*[^\r\n]*/, `開倉時間_Open_Trade: ${nowTime}`)
          .replace(/交易時段_Session:\s*[^\r\n]*/, `交易時段_Session: ${curSession}`)
          .replace(/帳戶餘額_Account_Balance:\s*[^\r\n]*/, `帳戶餘額_Account_Balance: ${this.calcState.balance}`)
          .replace(/風險_Risk_Pct:\s*[^\r\n]*/, `風險_Risk_Pct: ${this.calcState.riskPct}`)
          .replace(/Lot_Size:\s*[^\r\n]*/, `Lot_Size: ${calcLots}`);
      } else {
        content = `---\ntype: trade-log\nstatus: open\n商品_Symbol: ${sym}\n市場_Market: ${market}\n交易時段_Session: ${curSession}\n開倉時間_Open_Trade: ${nowTime}\nLot_Size: ${calcLots}\n風險_Risk_Pct: ${this.calcState.riskPct}\n帳戶餘額_Account_Balance: ${this.calcState.balance}\n---\n# ${code}\n`;
      }
    }

    const existing = this.app.vault.getAbstractFileByPath(targetPath);
    let createdFile = existing;
    if (!(existing instanceof TFile)) {
      createdFile = await this.app.vault.create(targetPath, content);
    }
    const leaf = this.app.workspace.getLeaf("tab");
    await leaf.openFile(createdFile);
    new Notice(`✅ 已建立並開啟：${createdFile.basename}`);
    await this.render();
  }

  async ensureTodayDrcFile() {
    const today = todayStr();
    const drcPath = `${DRC_DIR}/${today}_DRC.md`;
    let file = this.app.vault.getAbstractFileByPath(drcPath);
    if (!(file instanceof TFile)) {
      const tpl = this.app.vault.getAbstractFileByPath(`${TEMPLATE_DIR}/模板_每日成績單_DRC.md`);
      let baseTxt = `---\ntype: drc\nstatus: draft\ndate: ${today}\nmental_score: null\ntomorrow_one_goal: ""\n---\n# 📋 每日成績單（DRC）｜${today}\n`;
      if (tpl instanceof TFile) {
        baseTxt = (await this.app.vault.read(tpl)).replace(/YYYY-MM-DD/g, today);
      }
      file = await this.app.vault.create(drcPath, baseTxt);
      new Notice(`📝 已建立今日 DRC：${file.basename}`);
    }
    return file;
  }

  async ensureAndSaveDrc(score, lesson, goal, markDone) {
    const today = todayStr();
    const file = await this.ensureTodayDrcFile();

    await this.app.fileManager.processFrontMatter(file, (fm) => {
      fm.status = markDone ? "done" : "draft";
      fm.mental_score = Number(score);
      if (goal.trim()) fm.tomorrow_one_goal = goal.trim();
    });

    if (lesson.trim()) {
      const cur = await this.app.vault.read(file);
      const block = `## 📝 駕駛艙快速復盤\n- ${lesson.trim()}\n`;
      const updated = cur.includes("## 📝 駕駛艙快速復盤")
        ? cur.replace(/## 📝 駕駛艙快速復盤[\s\S]*?(?=\n## |$)/, block)
        : `${cur.trimEnd()}\n\n---\n\n${block}`;
      await this.app.vault.modify(file, updated);
    }

    new Notice(markDone ? `🏁 今日 DRC 已完成 (${today})` : `💾 已暫存 DRC 草稿 (${today})`);
    await this.render();
  }

  scheduleSaveCalc() {
    if (this.saveTimer) window.clearTimeout(this.saveTimer);
    this.saveTimer = window.setTimeout(() => {
      this.plugin.saveSettings(this.calcState);
    }, 250);
  }

  async renderOpsTab(wrap, stats) {
    // 四大進度條（方案 A：任務屬性四色 + 100% 達標轉翡翠綠）
    const kpis = [
      { key: "course", label: "📥 現代必修課", val: `${stats.coursesDone} / ${stats.coursesTotal}`, pct: stats.coursesTotal ? (stats.coursesDone / stats.coursesTotal) * 100 : 0 },
      { key: "hw", label: "✍️ 裸 K 畫圖 (HW)", val: `${stats.hwCount} / 20`, pct: Math.min(100, (stats.hwCount / 20) * 100) },
      { key: "pb", label: "🎯 A+ 圖庫 (PB)", val: `${stats.pbCount} / 25`, pct: Math.min(100, (stats.pbCount / 25) * 100) },
      { key: "trade", label: "⚔️ 模擬單 (Phase 1)", val: `${stats.tradeCount} / 50`, pct: Math.min(100, (stats.tradeCount / 50) * 100) },
    ];
    const kpiGrid = wrap.createDiv({ cls: "tos-kpi-grid" });
    for (const k of kpis) {
      const isFull = k.pct >= 100;
      const card = kpiGrid.createDiv({ cls: `tos-kpi tos-kpi-${k.key}${isFull ? " is-complete" : ""}` });
      const top = card.createDiv({ cls: "tos-kpi-top" });
      top.createSpan({ text: k.label });
      top.createSpan({ cls: "tos-kpi-pct", text: `${isFull ? "✨ " : ""}${Math.round(k.pct)}%` });
      card.createDiv({ cls: "tos-kpi-val", text: k.val });
      const track = card.createDiv({ cls: "tos-bar-track" });
      const fill = track.createDiv({ cls: "tos-bar-fill" });
      fill.style.width = `${k.pct}%`;
    }

    // 三欄獨立區塊
    const mainGrid = wrap.createDiv({ cls: "tos-main-grid" });

    // 區塊 1：20% 必修課推進 ＆ 一鍵建卡
    const courseCard = mainGrid.createDiv({ cls: "tos-card" });
    courseCard.createDiv({ cls: "tos-card-title", text: "📚 20% 必修課推進 ＆ 一鍵建卡" });
    courseCard.createDiv({ cls: "tos-sub-title", text: "📖 下一堂主線課程" });
    const lessonBox = courseCard.createDiv({ cls: "tos-lesson-box" });
    if (stats.nextLesson) {
      lessonBox.createDiv({ text: `(${stats.nextSeries}) ${stats.nextLesson.basename}` });
      const lBtns = lessonBox.createDiv({ cls: "tos-row" });
      const openBtn = lBtns.createEl("button", { text: "📖 打開筆記" });
      openBtn.onclick = () => this.openNotePath(stats.nextLesson.path);
      const doneBtn = lBtns.createEl("button", { cls: "tos-btn-lesson", text: "✅ 標記已看 → 下一課" });
      doneBtn.onclick = () => this.markLessonWatched(stats.nextLesson);
    } else {
      lessonBox.createDiv({ text: "🎉 Allen 現代主線課程已全部完課！" });
    }

    courseCard.createDiv({ cls: "tos-sub-title", text: "⚡ 快速建立練功／交易卡" });
    const createRow = courseCard.createDiv({ cls: "tos-row" });
    const bHw = createRow.createEl("button", { text: "＋ 畫圖作業 HW" });
    bHw.onclick = () => this.createCard("hw");
    const bPb = createRow.createEl("button", { text: "＋ A+ 圖庫 PB" });
    bPb.onclick = () => this.createCard("pb");
    const symSelect = createRow.createEl("select", { cls: "tos-select" });
    for (const sym of Object.keys(SYMBOL_MARKET_MAP)) {
      const opt = symSelect.createEl("option", { value: sym, text: sym });
      if (sym === (this.calcState.symbol || "XAUUSD")) opt.selected = true;
    }
    symSelect.onchange = () => {
      this.calcState.symbol = symSelect.value;
      this.scheduleSaveCalc();
    };
    const bTr = createRow.createEl("button", { text: "＋ 模擬交易單" });
    bTr.onclick = () => this.createCard("trade");

    // 區塊 2：0721 濾網狀態機 ＋ Position Sizer
    if (stats.isWeekBreaker && this.calcState.riskPct > 0.5) {
      this.calcState.riskPct = 0.5;
    }
    const sizerCard = mainGrid.createDiv({ cls: "tos-card" });
    sizerCard.createDiv({ cls: "tos-card-title", text: "🛡️ 0721 濾網狀態機 ＋ Position Sizer" });
    sizerCard.createDiv({ cls: "tos-sub-title", text: "🔍 違紀免疫檢查" });

    const alertBox = sizerCard.createDiv({
      cls: `tos-alert-box ${stats.recentMistakes.length ? "warn" : "ok"}`,
    });
    if (stats.recentMistakes.length) {
      alertBox.createDiv({ text: "⚠️ 近期違紀警語（開單前先照鏡子）：" });
      for (const mk of stats.recentMistakes) {
        const row = alertBox.createDiv({ cls: "tos-mistake-link", text: `• ${mk.file.basename} ｜ ${mk.tags}` });
        row.onclick = () => this.openNotePath(mk.file.path);
      }
    } else {
      alertBox.createDiv({ text: "🟢 紀律狀態良好：近期無違紀紀錄（四分屏＋紅 EMA50）" });
    }

    sizerCard.createDiv({ cls: "tos-sub-title", text: "📐 0721 三重過濾與手數試算" });

    const filters = [
      { key: "space", text: "D1 有開闊空間（非 D1 EMA50 / 月 Pivot 卡位）" },
      { key: "noYesterdayHL", text: "1H 慢回踩 EMA50 前未觸碰昨日高低位" },
      { key: "rrOk", text: "具 ≥ 1:1.2 保本空間且整體盈虧比 ≥ 1:3R" },
    ];
    const lotBox = sizerCard.createDiv({ cls: "tos-lot-result locked" });
    const lotText = lotBox.createSpan({ text: "" });
    const updateLot = () => {
      const allPass = this.filterState.space && this.filterState.noYesterdayHL && this.filterState.rrOk;
      const riskUsd = this.calcState.balance * (this.calcState.riskPct / 100);
      const denom = this.calcState.slPips * this.calcState.pipVal;
      const lots = denom > 0 ? riskUsd / denom : 0;
      lotBox.className = `tos-lot-result ${allPass ? "pass" : "locked"}`;
      lotText.textContent = allPass
        ? `✅ 准許下單｜建議手數：${lots.toFixed(2)} 手（風險 $${riskUsd.toFixed(0)}）`
        : `🔒 0721 濾網未全過（試算參考：${lots.toFixed(2)} 手）`;
      lotText.dataset.lots = lots.toFixed(2);
    };

    for (const flt of filters) {
      const checked = Boolean(this.filterState[flt.key]);
      const lbl = sizerCard.createEl("label", { cls: `tos-check${checked ? " is-checked" : ""}` });
      const cb = lbl.createEl("input", { type: "checkbox" });
      cb.checked = checked;
      cb.onchange = () => {
        this.filterState[flt.key] = cb.checked;
        lbl.classList.toggle("is-checked", cb.checked);
        updateLot();
      };
      lbl.createSpan({ text: flt.text });
    }

    const formGrid = sizerCard.createDiv({ cls: "tos-form-grid" });
    const addNumField = (label, key) => {
      const fd = formGrid.createDiv({ cls: "tos-field" });
      fd.createSpan({ text: label });
      const inp = fd.createEl("input", { type: "number" });
      inp.value = String(this.calcState[key]);
      inp.step = "any";
      inp.oninput = () => {
        this.calcState[key] = Number(inp.value) || 0;
        updateLot();
        this.scheduleSaveCalc();
      };
    };
    addNumField("帳戶餘額 (USD)", "balance");
    addNumField("單筆風險 (%)", "riskPct");
    addNumField("止損距離 (Pips/點)", "slPips");
    addNumField("每標準手每點價值 ($)", "pipVal");

    sizerCard.appendChild(lotBox);
    const copyLotBtn = lotBox.createEl("button", { text: "📋 複製手數" });
    copyLotBtn.onclick = async () => {
      await navigator.clipboard.writeText(lotText.dataset.lots || "0.00");
      new Notice(`已複製手數：${lotText.dataset.lots}`);
    };
    updateLot();

    // 區塊 3：今日 DRC 結算
    const rightCard = mainGrid.createDiv({ cls: "tos-card" });
    const today = todayStr();
    const drcFile = this.app.vault.getAbstractFileByPath(`${DRC_DIR}/${today}_DRC.md`);
    const drcFm = drcFile instanceof TFile ? this.getFm(drcFile) : {};
    const initScore = Number(drcFm.mental_score) || 8;
    const initGoal =
      drcFm.tomorrow_one_goal && drcFm.tomorrow_one_goal !== "寫下明天唯一要改進的 1 個具體過程目標"
        ? drcFm.tomorrow_one_goal
        : "";
    let initLesson = "";
    if (drcFile instanceof TFile) {
      const drcText = await this.app.vault.read(drcFile);
      const m = drcText.match(/## 📝 駕駛艙快速復盤\s*\r?\n([\s\S]*?)(?=\r?\n---|\r?\n## |$)/);
      if (m && m[1]) {
        initLesson = m[1]
          .split(/\r?\n/)
          .map((line) => line.replace(/^\s*-\s*/, "").trim())
          .filter(Boolean)
          .join("\n");
      }
    }

    const rTitle = rightCard.createDiv({ cls: "tos-card-title" });
    rTitle.createSpan({ text: `🌙 今日 DRC 結算（${today}）` });
    const openDrcBtn = rTitle.createEl("button", { text: "📄 打開原檔" });
    openDrcBtn.onclick = async () => {
      const file = await this.ensureTodayDrcFile();
      const leaf = this.app.workspace.getLeaf("tab");
      await leaf.openFile(file);
      await this.render();
    };

    const fScore = rightCard.createDiv({ cls: "tos-field" });
    const scoreLbl = fScore.createSpan({ text: `心流狀態評分：${initScore} / 10（狀態：${drcFm.status || "尚未建檔"}）` });
    const scoreInp = fScore.createEl("input", { type: "range" });
    scoreInp.min = "1";
    scoreInp.max = "10";
    scoreInp.value = String(initScore);
    scoreInp.oninput = () => {
      scoreLbl.textContent = `心流狀態評分：${scoreInp.value} / 10`;
    };

    const fLesson = rightCard.createDiv({ cls: "tos-field" });
    fLesson.createSpan({ text: "今日 1 句心得／最滿意操作／最大教訓" });
    const lessonInp = fLesson.createEl("textarea");
    lessonInp.rows = 4;
    lessonInp.value = initLesson;
    lessonInp.placeholder = "例如：1H 回踩未碰昨日高點前耐心等待，避開一次假突破掃損。";

    const fGoal = rightCard.createDiv({ cls: "tos-field" });
    fGoal.createSpan({ text: "🎯 明日唯一過程目標（One Process Goal）" });
    const goalInp = fGoal.createEl("input", { type: "text" });
    goalInp.value = initGoal;
    goalInp.placeholder = "例如：開單前必先檢查 1:1.2 障礙空間";

    const drcBtns = rightCard.createDiv({ cls: "tos-row" });
    const saveDraftBtn = drcBtns.createEl("button", { text: "💾 暫存草稿" });
    saveDraftBtn.onclick = () => this.ensureAndSaveDrc(scoreInp.value, lessonInp.value, goalInp.value, false);
    const isDrcDone = String(drcFm.status).toLowerCase() === "done";
    const finishBtn = drcBtns.createEl("button", {
      cls: `tos-btn-finish${isDrcDone ? " is-done" : ""}`,
      text: isDrcDone ? "✅ 今日已完成（更新 DRC）" : "🏁 結算並標記今日完成",
    });
    finishBtn.onclick = () => this.ensureAndSaveDrc(scoreInp.value, lessonInp.value, goalInp.value, true);
  }

  getScopedData(wrap, stats) {
    const today = todayStr();
    const monthPrefix = today.slice(0, 7);
    const daysAgoStr = (n) => {
      const d = new Date();
      d.setDate(d.getDate() - n);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    };
    const rangeBar = wrap.createDiv({ cls: "tos-ledger-bar" });
    rangeBar.createSpan({ cls: "tos-sub-title", text: "⏱️ 戰情統計區間" });
    const rangePills = rangeBar.createDiv({ cls: "tos-row" });
    for (const rg of [
      { id: "all", label: "全部紀錄" },
      { id: "month", label: "本月" },
      { id: "30d", label: "近 30 天" },
      { id: "7d", label: "近 7 天" },
    ]) {
      const b = rangePills.createEl("button", {
        cls: `tos-filter-pill ${this.statsRange === rg.id ? "active" : ""}`,
        text: rg.label,
      });
      b.onclick = () => {
        this.statsRange = rg.id;
        this.render();
      };
    }

    const inRange = (t) => {
      if (this.statsRange === "all") return true;
      const dStr = (t.closeStr || "").slice(0, 10);
      if (!dStr) return false;
      if (this.statsRange === "month") return dStr.startsWith(monthPrefix);
      if (this.statsRange === "30d") return dStr >= daysAgoStr(30);
      if (this.statsRange === "7d") return dStr >= daysAgoStr(7);
      return true;
    };

    const closedScoped = stats.tradeDetails.filter(inRange);
    const openScoped = stats.openTrades.filter(inRange);
    return { today, closedScoped, openScoped };
  }

  renderCalendarCard(wrap, stats, today) {
    const calCard = wrap.createDiv({ cls: "tos-card" });
    const calHead = calCard.createDiv({ cls: "tos-card-title" });
    calHead.createSpan({ text: `📅 交易日曆（${this.calYear} 年 ${String(this.calMonth + 1).padStart(2, "0")} 月・點擊格子開啟當日交易或 DRC）` });
    const calNav = calHead.createDiv({ cls: "tos-row" });
    const prevM = calNav.createEl("button", { text: "◀" });
    prevM.onclick = () => {
      this.calMonth -= 1;
      if (this.calMonth < 0) { this.calMonth = 11; this.calYear -= 1; }
      this.render();
    };
    const todayM = calNav.createEl("button", { text: "今天" });
    todayM.onclick = () => {
      const n = new Date();
      this.calYear = n.getFullYear();
      this.calMonth = n.getMonth();
      this.render();
    };
    const nextM = calNav.createEl("button", { text: "▶" });
    nextM.onclick = () => {
      this.calMonth += 1;
      if (this.calMonth > 11) { this.calMonth = 0; this.calYear += 1; }
      this.render();
    };

    const byDay = {};
    for (const t of [...stats.openTrades, ...stats.tradeDetails]) {
      const ds = (t.closeStr || "").slice(0, 10);
      if (!ds) continue;
      if (!byDay[ds]) byDay[ds] = [];
      byDay[ds].push(t);
    }
    const calGrid = calCard.createDiv({ cls: "tos-cal-grid" });
    for (const dw of ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]) {
      calGrid.createDiv({ cls: "tos-cal-dow", text: dw });
    }
    const firstDow = new Date(this.calYear, this.calMonth, 1).getDay();
    const daysInMonth = new Date(this.calYear, this.calMonth + 1, 0).getDate();
    for (let i = 0; i < firstDow; i++) {
      calGrid.createDiv({ cls: "tos-cal-cell is-dim" });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const ds = `${this.calYear}-${String(this.calMonth + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const dayTrades = byDay[ds] || [];
      const hasDrc = Boolean(this.app.vault.getAbstractFileByPath(`${DRC_DIR}/${ds}_DRC.md`));
      const cell = calGrid.createDiv({ cls: `tos-cal-cell${ds === today ? " is-today" : ""}` });
      const topRow = cell.createDiv({ cls: "tos-cal-top" });
      topRow.createSpan({ text: String(d) });
      if (hasDrc || dayTrades.length) {
        topRow.createSpan({ text: `${dayTrades.length ? `${dayTrades.length}單` : ""}${hasDrc ? " 🌙" : ""}` });
      }
      if (dayTrades.length) {
        const hasOpen = dayTrades.some((x) => x.isOpen);
        const dayR = dayTrades.filter((x) => !x.isOpen).reduce((s, x) => s + x.rVal, 0);
        const cls = hasOpen ? "open" : dayR > 0 ? "win" : dayR < 0 ? "loss" : "be";
        cell.createDiv({
          cls: `tos-cal-pnl ${cls}`,
          text: hasOpen ? "🟡 OPEN" : `${dayR >= 0 ? "+" : ""}${dayR.toFixed(1)}R`,
        });
      }
      cell.onclick = () => {
        const drcPath = hasDrc ? `${DRC_DIR}/${ds}_DRC.md` : "";
        if (dayTrades.length > 1 || (dayTrades.length === 1 && hasDrc)) {
          new DayDetailModal(this.app, ds, dayTrades, drcPath, this).open();
        } else if (dayTrades.length === 1) {
          this.openNotePath(dayTrades[0].file.path);
        } else if (hasDrc) {
          this.openNotePath(drcPath);
        } else if (ds === today) {
          this.ensureTodayDrcFile().then((f) => this.openNotePath(f.path));
        } else {
          new Notice(`${ds} 尚無交易或 DRC 紀錄`);
        }
      };
    }
  }

  renderLedgerTab(wrap, stats) {
    const today = todayStr();
    const closedScoped = stats.tradeDetails;
    const openScoped = stats.openTrades;

    // 1. 內建 5 視圖總帳本（最頂：高頻處理持倉與結算）
    const allRecords = [...openScoped, ...[...closedScoped].reverse()];
    const isWinTrade = (t) => classifyTrade(t) === "win";
    const isLossOrBad = (t) => classifyTrade(t) === "loss" || (!t.isOpen && !t.compliant);
    const isAPlus = (t) => !t.isOpen && (t.grade === "A+" || t.grade === "A");

    const recentCard = wrap.createDiv({ cls: "tos-card" });
    const rTitle = recentCard.createDiv({ cls: "tos-card-title" });
    rTitle.createSpan({ text: "📒 交易總帳本（點擊「✏️ 結算/編輯」免手改 YAML）" });
    const rBtns = rTitle.createDiv({ cls: "tos-row" });
    for (const dm of [
      { id: "table", label: "📋 表格模式" },
      { id: "kanban", label: "🗂️ 執行看板" },
    ]) {
      const b = rBtns.createEl("button", {
        cls: `tos-filter-pill ${this.ledgerDisplayMode === dm.id ? "active" : ""}`,
        text: dm.label,
      });
      b.onclick = () => {
        this.ledgerDisplayMode = dm.id;
        this.render();
      };
    }
    const newTradeBtn = rBtns.createEl("button", { text: "＋ 新增交易單" });
    newTradeBtn.onclick = () => this.createCard("trade");

    const ledgerBar = recentCard.createDiv({ cls: "tos-ledger-bar" });
    if (this.ledgerDisplayMode === "table") {
      const viewPillsWrap = ledgerBar.createDiv({ cls: "tos-row" });
      const views = [
        { id: "all", label: `📋 全部 (${allRecords.length})` },
        { id: "open", label: `🟡 持倉中 (${openScoped.length})` },
        { id: "win", label: `🟢 盈利 (${closedScoped.filter(isWinTrade).length})` },
        { id: "loss", label: `🔴 虧損／違紀 (${closedScoped.filter(isLossOrBad).length})` },
        { id: "aplus", label: `⭐ A+ / A (${closedScoped.filter(isAPlus).length})` },
      ];
      for (const v of views) {
        const btn = viewPillsWrap.createEl("button", {
          cls: `tos-filter-pill ${this.ledgerView === v.id ? "active" : ""}`,
          text: v.label,
        });
        btn.onclick = () => {
          this.ledgerView = v.id;
          this.render();
        };
      }
    } else {
      ledgerBar.createSpan({ cls: "tos-sub-title", text: "依 4 種執行狀態自動分欄（OPEN / WIN / LOSS / BE）" });
    }

    const symbols = ["ALL", ...new Set(allRecords.map((t) => t.symbol).filter((s) => s && s !== "-"))];
    const symSel = ledgerBar.createEl("select", { cls: "tos-select" });
    for (const sym of symbols) {
      const opt = symSel.createEl("option", { value: sym, text: sym === "ALL" ? "全部商品" : sym });
      if (sym === this.ledgerSymbol) opt.selected = true;
    }
    symSel.onchange = () => {
      this.ledgerSymbol = symSel.value;
      this.render();
    };

    const filtered = allRecords.filter((t) => {
      if (this.ledgerSymbol !== "ALL" && t.symbol !== this.ledgerSymbol) return false;
      if (this.ledgerView === "open") return t.isOpen;
      if (this.ledgerView === "win") return isWinTrade(t);
      if (this.ledgerView === "loss") return isLossOrBad(t);
      if (this.ledgerView === "aplus") return isAPlus(t);
      return true;
    });

    const openEdit = (t) => new TradeEditModal(this.app, t, () => this.render()).open();

    if (this.ledgerDisplayMode === "kanban") {
      const kGrid = recentCard.createDiv({ cls: "tos-kanban-grid" });
      const cols = [
        { key: "open", cls: "k-open", title: "🟡 持倉中 (OPEN)" },
        { key: "win", cls: "k-win", title: "🟢 盈利 (WIN)" },
        { key: "loss", cls: "k-loss", title: "🔴 虧損 (LOSS)" },
        { key: "be", cls: "k-be", title: "🟠 平保 (BE)" },
      ];
      for (const c of cols) {
        const items = allRecords.filter(
          (t) => (this.ledgerSymbol === "ALL" || t.symbol === this.ledgerSymbol) && classifyTrade(t) === c.key
        );
        const colEl = kGrid.createDiv({ cls: `tos-kanban-col ${c.cls}` });
        const hd = colEl.createDiv({ cls: "tos-kanban-head" });
        hd.createSpan({ text: c.title });
        hd.createSpan({ text: String(items.length) });
        if (items.length === 0) {
          colEl.createDiv({ cls: "tos-kanban-empty", text: "無紀錄" });
        } else {
          for (const t of items) {
            const card = colEl.createDiv({ cls: "tos-kanban-item" });
            const top = card.createDiv({ cls: "tos-kanban-top" });
            const link = top.createSpan({ cls: "tos-mistake-link", text: `${t.symbol} · ${t.direction}` });
            link.onclick = () => this.openNotePath(t.file.path);
            top.createSpan({ text: t.isOpen ? "OPEN" : `${t.rVal >= 0 ? "+" : ""}${t.rVal.toFixed(1)}R` });
            card.createDiv({ cls: "tos-kanban-meta", text: `${(t.closeStr || "").slice(0, 10) || "-"} ｜ ${t.setup} ｜ ${t.grade} ｜ ${t.lots}手` });
            const priceInfo = t.isOpen
              ? `進 ${t.entryPrice || "-"} ｜ SL ${t.sl || "-"} ｜ TP ${t.tp || "-"}`
              : `進 ${t.entryPrice || "-"} → 出 ${t.exitPrice || "-"}`;
            card.createDiv({ cls: "tos-kanban-meta", text: priceInfo });
            if (t.notes) card.createDiv({ cls: "tos-kanban-note", text: t.notes });
            const editBtn = card.createEl("button", { cls: "tos-btn-lesson", text: "✏️ 結算 / 編輯" });
            editBtn.onclick = () => openEdit(t);
          }
        }
      }
    } else if (filtered.length === 0) {
      recentCard.createDiv({
        cls: "tos-alert-box",
        text: allRecords.length === 0
          ? "尚無交易紀錄，可點擊右上角「＋ 新增交易單」建立首筆交易。"
          : "目前篩選條件下沒有符合的交易紀錄。",
      });
    } else {
      const tblWrap = recentCard.createDiv({ cls: "tos-table-wrap" });
      const rtbl = tblWrap.createEl("table", { cls: "tos-table tos-table-wide" });
      const rhr = rtbl.createEl("tr");
      for (const h of ["交易單", "品種 · 方向", "結果", "策略", "評級", "進場 → 出場", "手數", "持倉", "R 倍數", "淨盈虧", "紀律", "操作"]) {
        rhr.createEl("th", { text: h });
      }
      const outcomeBadgeMap = {
        open: { cls: "open", text: "🟡 OPEN" },
        win: { cls: "good", text: "🟢 WIN" },
        loss: { cls: "bad", text: "🔴 LOSS" },
        be: { cls: "be", text: "🟠 BE" },
      };
      for (const t of filtered) {
        const tr = rtbl.createEl("tr");
        const shortId = t.name.replace(new RegExp(`_${t.symbol}$`), "");
        const tdName = tr.createEl("td", { cls: "tos-mistake-link", text: shortId, title: t.notes || t.name });
        tdName.onclick = () => this.openNotePath(t.file.path);
        tr.createEl("td", { text: `${t.symbol} · ${t.direction}` });
        const tdRes = tr.createEl("td");
        const ocInfo = outcomeBadgeMap[classifyTrade(t)];
        tdRes.createSpan({ cls: `tos-badge ${ocInfo.cls}`, text: ocInfo.text });
        tr.createEl("td", { text: t.setup });
        tr.createEl("td", { text: t.grade });
        const pxText = t.isOpen ? `${t.entryPrice || "-"} (SL ${t.sl || "-"})` : `${t.entryPrice || "-"} → ${t.exitPrice || "-"}`;
        tr.createEl("td", { text: pxText });
        tr.createEl("td", { text: String(t.lots ?? "-") });
        tr.createEl("td", { text: t.isOpen ? "⏳" : (t.holdingTime || "-") });
        const rCls = t.isOpen ? "" : t.rVal > 0 ? "tos-txt-win" : t.rVal < 0 ? "tos-txt-loss" : "";
        tr.createEl("td", { cls: rCls, text: t.isOpen ? "—" : `${t.rVal >= 0 ? "+" : ""}${t.rVal.toFixed(2)}R` });
        tr.createEl("td", { cls: rCls, text: t.isOpen ? "—" : `$${t.netPnl.toFixed(1)}` });
        const flags = [t.be ? "BE" : "", t.halfRisk ? "-0.5R" : ""].filter(Boolean).join("·");
        const discText = t.isOpen ? "⏳" : t.compliant ? `✅${flags ? ` ${flags}` : ""}` : `🚨 違紀${flags ? ` ${flags}` : ""}`;
        tr.createEl("td", { text: discText });
        const tdAct = tr.createEl("td");
        const eb = tdAct.createEl("button", { cls: "tos-btn-lesson", text: "✏️ 編輯" });
        eb.onclick = () => openEdit(t);
      }
    }

    // 2. 交易日曆（Calendar 月視圖）
    this.renderCalendarCard(wrap, stats, today);

    // 3. 最近 7 天 DRC 明日唯一目標
    const drcCard = wrap.createDiv({ cls: "tos-card" });
    drcCard.createDiv({ cls: "tos-card-title", text: "🌙 最近 7 天 DRC 明日唯一目標" });
    if (stats.recentDrcs.length === 0) {
      drcCard.createDiv({ cls: "tos-alert-box", text: "目前尚無 DRC 紀錄。" });
    } else {
      const dtbl = drcCard.createEl("table", { cls: "tos-table" });
      const dhr = dtbl.createEl("tr");
      for (const h of ["日期", "心流", "當日R", "明日唯一過程目標"]) dhr.createEl("th", { text: h });
      for (const d of stats.recentDrcs) {
        const tr = dtbl.createEl("tr", { cls: "tos-link-row" });
        tr.onclick = () => this.openNotePath(d.file.path);
        tr.createEl("td", { text: d.date });
        tr.createEl("td", { text: String(d.mentalScore) });
        tr.createEl("td", { text: String(d.dayR) });
        tr.createEl("td", { text: d.goal || "-" });
      }
    }
  }

  renderStatsTab(wrap, stats) {
    const { closedScoped } = this.getScopedData(wrap, stats);
    const ns = calcTradeMetrics(closedScoped);
    const byGrade = groupMetrics(closedScoped, "grade").sort((a, b) => a.grade.localeCompare(b.grade));
    const bySession = groupMetrics(closedScoped, "session").sort((a, b) => b.n - a.n);
    const bySetup = groupMetrics(closedScoped, "setup").sort((a, b) => b.n - a.n);
    const bySymbol = groupMetrics(closedScoped, "symbol").sort((a, b) => b.totalR - a.totalR);

    // 1. 職業北極星指標卡片（四色語意左條）
    const kpiGrid = wrap.createDiv({ cls: "tos-kpi-grid" });
    const expR = ns.n ? ns.totalR / ns.n : 0;
    const nsCards = [
      { cls: "c-blue", label: "📈 獲利因子", val: ns.n ? ns.pf.toFixed(2) : "--", good: ns.pf > 2.0, badge: ns.pf > 2.0 ? ">2.0 ✅" : "目標 >2.0" },
      { cls: "c-purple", label: "🛡️ 平均虧損 R", val: ns.n ? `${ns.avgLossR.toFixed(2)}R` : "--", good: ns.avgLossR >= -0.5, badge: ns.avgLossR >= -0.5 ? "≤-0.5R ✅" : "超 -0.5R" },
      { cls: "c-green", label: "🚀 平均獲利 R", val: ns.n ? `+${ns.avgWinR.toFixed(2)}R` : "--", good: ns.avgWinR >= 1.5, badge: ns.avgWinR >= 1.5 ? "≥+1.5R ✅" : "目標 +1.5R" },
      { cls: "c-cyan", label: "✅ 行為合規率", val: ns.n ? `${ns.compRate.toFixed(1)}%` : "--", good: ns.compRate >= 95, badge: ns.compRate >= 95 ? "≥95% ✅" : "目標 95%" },
      { cls: "c-amber", label: "💰 累計淨盈虧", val: `${ns.totalR >= 0 ? "+" : ""}${ns.totalR.toFixed(2)}R ($${ns.netPnl.toFixed(0)})`, sub: ns.n ? `期望 ${expR >= 0 ? "+" : ""}${expR.toFixed(2)}R/單` : "", good: ns.totalR >= 0, badge: `勝率 ${ns.winRate.toFixed(0)}% · ${ns.n}單` },
    ];
    for (const c of nsCards) {
      const box = kpiGrid.createDiv({ cls: `tos-kpi tos-kpi-accent ${c.cls}` });
      const top = box.createDiv({ cls: "tos-kpi-top" });
      top.createSpan({ text: c.label });
      if (ns.n > 0) top.createSpan({ cls: `tos-badge ${c.good ? "good" : "bad"}`, text: c.badge });
      box.createDiv({ cls: "tos-kpi-val", text: c.val });
      if (c.sub) box.createDiv({ cls: "tos-kpi-sub", text: c.sub });
    }

    // 1.5 權益曲線 ＋ 盈虧分佈環圖 (2:1 並排)
    const chartRow = wrap.createDiv({ cls: "tos-grid-charts" });
    const curveCard = chartRow.createDiv({ cls: "tos-card" });
    const curveHead = curveCard.createDiv({ cls: "tos-card-title" });
    curveHead.createSpan({ text: "📈 累計 R 淨值曲線（Equity Curve）" });
    if (closedScoped.length > 0) {
      let acc = 0;
      const pts = [0];
      for (const t of closedScoped) {
        acc += t.rVal;
        pts.push(acc);
      }
      const minV = Math.min(0, ...pts);
      const maxV = Math.max(0, ...pts);
      const span = Math.max(1, maxV - minV);
      const W = 720;
      const H = 130;
      const padX = 12;
      const padY = 14;
      const xOf = (i) => padX + (i / (pts.length - 1)) * (W - padX * 2);
      const yOf = (v) => H - padY - ((v - minV) / span) * (H - padY * 2);
      const yZero = yOf(0);
      const polyPts = pts.map((v, i) => `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(" ");
      const areaPts = `${xOf(0).toFixed(1)},${yZero.toFixed(1)} ${polyPts} ${xOf(pts.length - 1).toFixed(1)},${yZero.toFixed(1)}`;
      const lastVal = pts[pts.length - 1];
      const strokeCol = lastVal >= 0 ? "#10b981" : "#f43f5e";

      curveHead.createSpan({
        cls: `tos-badge ${lastVal >= 0 ? "good" : "bad"}`,
        text: `目前 ${lastVal >= 0 ? "+" : ""}${lastVal.toFixed(2)}R ｜ Peak +${maxV.toFixed(2)}R`,
      });
      const svgBox = curveCard.createDiv({ cls: "tos-svg-chart" });
      svgBox.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
        <defs>
          <linearGradient id="tosCurveGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${strokeCol}" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="${strokeCol}" stop-opacity="0.02"/>
          </linearGradient>
        </defs>
        <line x1="${padX}" y1="${yZero.toFixed(1)}" x2="${W - padX}" y2="${yZero.toFixed(1)}" stroke="currentColor" stroke-opacity="0.22" stroke-dasharray="4 4"/>
        <polygon points="${areaPts}" fill="url(#tosCurveGrad)"/>
        <polyline points="${polyPts}" fill="none" stroke="${strokeCol}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
        <circle cx="${xOf(pts.length - 1).toFixed(1)}" cy="${yOf(lastVal).toFixed(1)}" r="4" fill="${strokeCol}"/>
      </svg>`;
    } else {
      curveCard.createDiv({ cls: "tos-alert-box", text: "目前區間尚無已平倉單，結算後將自動繪製累計 R 曲線。" });
    }

    const donutCard = chartRow.createDiv({ cls: "tos-card" });
    donutCard.createDiv({ cls: "tos-card-title", text: "🍩 盈虧分佈（WIN / LOSS / BE）" });
    const winN = closedScoped.filter((t) => classifyTrade(t) === "win").length;
    const lossN = closedScoped.filter((t) => classifyTrade(t) === "loss").length;
    const beN = closedScoped.filter((t) => classifyTrade(t) === "be").length;
    const totN = closedScoped.length;
    if (totN === 0) {
      donutCard.createDiv({ cls: "tos-alert-box", text: "尚無已平倉資料。" });
    } else {
      const C = 2 * Math.PI * 38;
      const wLen = (winN / totN) * C;
      const lLen = (lossN / totN) * C;
      const bLen = (beN / totN) * C;
      const donutWrap = donutCard.createDiv({ cls: "tos-donut-wrap" });
      donutWrap.innerHTML = `
        <svg width="112" height="112" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="38" fill="none" stroke="var(--background-modifier-border)" stroke-width="12"/>
          <circle cx="50" cy="50" r="38" fill="none" stroke="#10b981" stroke-width="12" stroke-dasharray="${wLen.toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 50 50)"/>
          <circle cx="50" cy="50" r="38" fill="none" stroke="#f43f5e" stroke-width="12" stroke-dasharray="${lLen.toFixed(1)} ${C.toFixed(1)}" stroke-dashoffset="${(-wLen).toFixed(1)}" transform="rotate(-90 50 50)"/>
          <circle cx="50" cy="50" r="38" fill="none" stroke="#f59e0b" stroke-width="12" stroke-dasharray="${bLen.toFixed(1)} ${C.toFixed(1)}" stroke-dashoffset="${(-(wLen + lLen)).toFixed(1)}" transform="rotate(-90 50 50)"/>
          <text x="50" y="54" text-anchor="middle" fill="var(--text-normal)" font-size="13" font-weight="800">${ns.winRate.toFixed(0)}%</text>
        </svg>
        <div class="tos-donut-legend">
          <div><span class="tos-dot" style="background:#10b981;"></span>盈利 WIN：<strong>${winN}</strong></div>
          <div><span class="tos-dot" style="background:#f43f5e;"></span>虧損 LOSS：<strong>${lossN}</strong></div>
          <div><span class="tos-dot" style="background:#f59e0b;"></span>平保 BE：<strong>${beN}</strong></div>
        </div>
      `;
    }

    // 2. 戰場與招式：Setup 表現 ｜ 各品種表現
    const grid2 = wrap.createDiv({ cls: "tos-grid-2" });

    const setupCard = grid2.createDiv({ cls: "tos-card" });
    setupCard.createDiv({ cls: "tos-card-title", text: "🧭 交易策略 Setup 表現（砍掉負期望值招式）" });
    if (bySetup.length === 0) {
      setupCard.createDiv({ cls: "tos-alert-box", text: "目前區間尚無已平倉策略統計。" });
    } else {
      const sutbl = setupCard.createEl("table", { cls: "tos-table" });
      const suhr = sutbl.createEl("tr");
      for (const h of ["策略 Setup", "筆數", "勝率", "PF", "累計 R"]) suhr.createEl("th", { text: h });
      for (const s of bySetup) {
        const tr = sutbl.createEl("tr");
        tr.createEl("td", { text: s.setup });
        tr.createEl("td", { text: String(s.n) });
        tr.createEl("td", { text: `${s.winRate.toFixed(0)}%` });
        tr.createEl("td", { text: s.pf.toFixed(2) });
        tr.createEl("td", { text: `${s.totalR >= 0 ? "+" : ""}${s.totalR.toFixed(2)}R` });
      }
    }

    const symCard = grid2.createDiv({ cls: "tos-card" });
    symCard.createDiv({ cls: "tos-card-title", text: "💹 各品種表現（By Symbol・依累計 R 排序）" });
    if (bySymbol.length === 0) {
      symCard.createDiv({ cls: "tos-alert-box", text: "目前區間尚無已平倉品種統計。" });
    } else {
      const symTbl = symCard.createEl("table", { cls: "tos-table" });
      const symHr = symTbl.createEl("tr");
      for (const h of ["商品 Symbol", "筆數", "勝率", "PF", "累計 R", "淨盈虧"]) symHr.createEl("th", { text: h });
      for (const sy of bySymbol) {
        const tr = symTbl.createEl("tr");
        tr.createEl("td", { text: sy.symbol });
        tr.createEl("td", { text: String(sy.n) });
        tr.createEl("td", { text: `${sy.winRate.toFixed(0)}%` });
        tr.createEl("td", { text: sy.pf.toFixed(2) });
        tr.createEl("td", { text: `${sy.totalR >= 0 ? "+" : ""}${sy.totalR.toFixed(2)}R` });
        tr.createEl("td", { text: `$${sy.netPnl.toFixed(1)}` });
      }
    }

    // 3. 品質與時機：A～E 評級照妖鏡 ｜ 交易時段表現
    const grid2b = wrap.createDiv({ cls: "tos-grid-2" });

    const gradeCard = grid2b.createDiv({ cls: "tos-card" });
    gradeCard.createDiv({ cls: "tos-card-title", text: "🎯 A～E 級別品質照妖鏡（砍掉 C/D/E 級）" });
    if (byGrade.length === 0) {
      gradeCard.createDiv({ cls: "tos-alert-box", text: "目前區間尚無已平倉模擬／實盤交易紀錄。" });
    } else {
      const tbl = gradeCard.createEl("table", { cls: "tos-table" });
      const hr = tbl.createEl("tr");
      for (const h of ["評級", "筆數", "勝率", "累計 R", "淨盈虧"]) hr.createEl("th", { text: h });
      for (const g of byGrade) {
        const tr = tbl.createEl("tr");
        tr.createEl("td", { text: g.grade });
        tr.createEl("td", { text: String(g.n) });
        tr.createEl("td", { text: `${g.winRate.toFixed(0)}%` });
        tr.createEl("td", { text: `${g.totalR >= 0 ? "+" : ""}${g.totalR.toFixed(2)}R` });
        tr.createEl("td", { text: `$${g.netPnl.toFixed(0)}` });
      }
    }

    const sesCard = grid2b.createDiv({ cls: "tos-card" });
    sesCard.createDiv({ cls: "tos-card-title", text: "🕒 交易時段表現（亞／倫／美）" });
    if (bySession.length === 0) {
      sesCard.createDiv({ cls: "tos-alert-box", text: "目前區間尚無已平倉時段統計。" });
    } else {
      const stbl2 = sesCard.createEl("table", { cls: "tos-table" });
      const shr2 = stbl2.createEl("tr");
      for (const h of ["時段", "筆數", "勝率", "累計 R"]) shr2.createEl("th", { text: h });
      for (const s of bySession) {
        const tr = stbl2.createEl("tr");
        tr.createEl("td", { text: s.session });
        tr.createEl("td", { text: String(s.n) });
        tr.createEl("td", { text: `${s.winRate.toFixed(0)}%` });
        tr.createEl("td", { text: `${s.totalR >= 0 ? "+" : ""}${s.totalR.toFixed(2)}R` });
      }
    }

    // 4. 階段里程碑：每 25 筆外科切片體檢（全樣本）
    const sliceCard = wrap.createDiv({ cls: "tos-card" });
    sliceCard.createDiv({ cls: "tos-card-title", text: "🧪 每 25 筆外科切片體檢（自動計算）" });
    const stbl = sliceCard.createEl("table", { cls: "tos-table" });
    const shr = stbl.createEl("tr");
    for (const h of ["區間", "筆數", "PF", "均虧R", "累計R", "合規"]) shr.createEl("th", { text: h });
    for (const s of stats.slices25) {
      const tr = stbl.createEl("tr");
      tr.createEl("td", { text: s.label });
      tr.createEl("td", { text: String(s.n) });
      tr.createEl("td", { text: s.n ? s.pf.toFixed(2) : "-" });
      tr.createEl("td", { text: s.n ? `${s.avgLossR.toFixed(2)}R` : "-" });
      tr.createEl("td", { text: s.n ? `${s.totalR >= 0 ? "+" : ""}${s.totalR.toFixed(2)}R` : "-" });
      tr.createEl("td", { text: s.n ? `${s.compRate.toFixed(0)}%` : "-" });
    }

  }

  renderLawTab(wrap, stats) {
    const grid2 = wrap.createDiv({ cls: "tos-grid-2" });

    // 1. 互動 7 道是非題憲法
    const lawCard = grid2.createDiv({ cls: "tos-card" });
    const passed = Object.values(this.lawChecks).filter(Boolean).length;
    const titleEl = lawCard.createDiv({ cls: "tos-card-title" });
    const titleSpan = titleEl.createSpan({ text: `⚖️ 盤中 3 秒是非題（${passed} / 7 題通過）` });
    const resetBtn = titleEl.createEl("button", { text: "↺ 重置檢核" });

    const statusBanner = lawCard.createDiv({
      cls: `tos-alert-box ${passed === 7 ? "ok" : "warn"}`,
      text: passed === 7 ? "🟢 7/7 全數通過！可切至 0721 算倉並於 MT5 手動下單。" : "🔒 只要有任 1 題未過，寧可空手錯過，絕不違規硬做。",
    });

    const refreshLawBanner = () => {
      const cnt = Object.values(this.lawChecks).filter(Boolean).length;
      titleSpan.textContent = `⚖️ 盤中 3 秒是非題（${cnt} / 7 題通過）`;
      statusBanner.className = `tos-alert-box ${cnt === 7 ? "ok" : "warn"}`;
      statusBanner.textContent =
        cnt === 7
          ? "🟢 7/7 全數通過！可切至 0721 算倉並於 MT5 手動下單。"
          : "🔒 只要有任 1 題未過，寧可空手錯過，絕不違規硬做。";
    };

    resetBtn.onclick = () => {
      for (const k of Object.keys(this.lawChecks)) this.lawChecks[k] = false;
      this.render();
    };

    for (const item of CONSTITUTION_ITEMS) {
      const checked = Boolean(this.lawChecks[item.key]);
      const lbl = lawCard.createEl("label", { cls: `tos-law-item${checked ? " is-checked" : ""}` });
      const cb = lbl.createEl("input", { type: "checkbox" });
      cb.checked = checked;
      cb.onchange = () => {
        this.lawChecks[item.key] = cb.checked;
        lbl.classList.toggle("is-checked", cb.checked);
        refreshLawBanner();
      };
      const txtWrap = lbl.createDiv({ cls: "tos-law-text" });
      txtWrap.createDiv({ cls: "tos-law-title", text: item.title });
      txtWrap.createDiv({ cls: "tos-law-desc", text: item.desc });
    }

    // 2. 虧損疫苗庫：動態次數統計 + 處方字典
    const vacCard = grid2.createDiv({ cls: "tos-card" });
    vacCard.createDiv({ cls: "tos-card-title", text: "💉 虧損疫苗庫（即時犯錯次數 × 疫苗處方）" });
    const vWrap = vacCard.createDiv({ cls: "tos-table-wrap" });
    const vtbl = vWrap.createEl("table", { cls: "tos-table" });
    const vhr = vtbl.createEl("tr");
    for (const h of ["錯誤標籤", "次數", "行為定義", "疫苗處方"]) vhr.createEl("th", { text: h });
    for (const v of VACCINE_DICT) {
      const info = stats.mistakeCounts[v.tag];
      const tr = vtbl.createEl("tr", { cls: info ? "tos-link-row" : "" });
      if (info) tr.onclick = () => this.openNotePath(info.lastFile.path);
      tr.createEl("td", { cls: "tos-nowrap", text: v.tag });
      const tdCnt = tr.createEl("td", { cls: "tos-nowrap" });
      tdCnt.createSpan({
        cls: `tos-badge ${info ? "bad" : "good"}`,
        text: info ? `${info.count} 次` : "0 次",
      });
      tr.createEl("td", { text: v.def });
      tr.createEl("td", { text: v.rx });
    }
  }

  renderMapTab(wrap, stats) {
    const grid2 = wrap.createDiv({ cls: "tos-grid-2" });

    // 1. Allen 主線課程與另招進度條
    const serCard = grid2.createDiv({ cls: "tos-card" });
    serCard.createDiv({ cls: "tos-card-title", text: "📚 Allen 主線課程與另招進度（點擊開啟 MOC）" });
    for (const s of stats.seriesStats) {
      const pct = s.total ? Math.round((s.done / s.total) * 100) : 0;
      const isFull = s.total > 0 && pct >= 100;
      const row = serCard.createDiv({ cls: `tos-series-row tos-link-row${isFull ? " is-complete" : ""}` });
      row.onclick = () => this.openNotePath(s.moc);
      const head = row.createDiv({ cls: "tos-series-head" });
      head.createSpan({ text: s.label });
      head.createSpan({
        cls: "tos-series-pct",
        text: `${s.done} / ${s.total} (${isFull ? "✨ " : ""}${pct}%)`,
      });
      const track = row.createDiv({ cls: "tos-bar-track" });
      const fill = track.createDiv({ cls: "tos-bar-fill" });
      fill.style.width = `${pct}%`;
    }

    // 2. Gate 1~4 生涯通關狀態 + 核心入口
    const gateCard = grid2.createDiv({ cls: "tos-card" });
    gateCard.createDiv({ cls: "tos-card-title", text: "🎯 Gate 1～4 通關狀態與系統入口" });
    const gates = [
      { name: "Gate 1｜裸 K 看盤語言", status: `${stats.hwCount} / 20 張畫圖`, ok: stats.hwCount >= 20 },
      { name: "Gate 2｜系統定型與圖庫", status: `${stats.pbCount} / 25 張 A+ 圖庫`, ok: stats.pbCount >= 25 },
      { name: "Gate 3｜百單模擬驗證", status: `${stats.tradeCount} / 100 筆 (PF ${stats.northStar.pf.toFixed(2)})`, ok: stats.tradeCount >= 100 && stats.northStar.pf > 2.0 },
      { name: "Gate 4｜微型真倉與 +15R 放大", status: "需先通過 Gate 3 硬標準", ok: false },
    ];
    for (const g of gates) {
      const row = gateCard.createDiv({ cls: "tos-series-row" });
      const head = row.createDiv({ cls: "tos-series-head" });
      head.createSpan({ text: g.name });
      head.createSpan({ cls: `tos-badge ${g.ok ? "good" : "neutral"}`, text: g.status });
    }

    const linksBox = gateCard.createDiv({ cls: "tos-row" });
    const sysLinks = [
      { label: "🏆 養成 SOP", path: "01_我的交易憲法與SOP/3_頂級交易員養成SOP.md" },
      { label: "📖 終極實戰攻略", path: "Allen/交易倫_五大分卷/07_交易倫_終極實戰操作攻略.md" },
      { label: "🧠 心理學精華", path: "Allen/交易倫_五大分卷/08_交易倫_交易心理學(v4.0精華).md" },
      { label: "🔧 實戰排雷 FAQ", path: "Allen/交易倫_五大分卷/09_交易倫_實戰排雷FAQ(學員QNA與直播精華).md" },
      { label: "📺 直播解剖 MOC", path: "Allen/回放《直播交易》+ 《交易解剖》/MOC_AL_Live.md" },
      { label: "🗺️ Allen 沙盤", path: "Allen/《Allen 交易倫・全體系作戰地圖》.canvas" },
      { label: "📚 JeaFx 90堂", path: "JeaFx/MOC_JeaFx_總控台.md" },
      { label: "🗺️ JeaFx 沙盤", path: "JeaFx/《JeaFx 系統地圖》.canvas" },
      { label: "📦 JLaw 二階段儲備", path: "JLaw/MOC_JL_TR.md" },
    ];
    for (const lk of sysLinks) {
      const b = linksBox.createEl("button", { text: lk.label });
      b.onclick = () => this.openNotePath(lk.path);
    }
  }

  async render() {
    const root = this.contentEl;
    root.empty();
    const wrap = root.createDiv({ cls: "tos-wrap" });
    const stats = this.collectVaultStats();

    // 1. 頂部戰情條
    const header = wrap.createDiv({ cls: "tos-header" });
    const titleRow = header.createDiv({ cls: "tos-title-row" });
    titleRow.createEl("h2", { text: "⚔️ Trading OS 操控工作台" });
    titleRow.createSpan({
      cls: `tos-pill ${stats.breakerLevel}`,
      text: stats.breakerText,
    });

    const clockWrap = header.createDiv({ cls: "tos-clock" });
    this.clockEl = clockWrap.createSpan({ text: "🕒 --:--:--" });
    this.kzEl = clockWrap.createSpan({ cls: "tos-pill", text: "Killzone" });
    const btnRefresh = clockWrap.createEl("button", { text: "🔄 刷新" });
    btnRefresh.onclick = () => this.render();
    this.updateClockDom();

    // 2. 四分頁動態切換條（左側）＋ 實戰必要原檔直開（右側同行區別視覺）
    const tabsBar = wrap.createDiv({ cls: "tos-tabs" });
    const tabsLeft = tabsBar.createDiv({ cls: "tos-tabs-left" });
    const tabDefs = [
      { id: "ops", label: "⚔️ 今日作戰" },
      { id: "law", label: "⚖️ 憲法與疫苗" },
      { id: "ledger", label: "📒 戰情總帳" },
      { id: "stats", label: "📊 百單體檢" },
      { id: "map", label: "🎯 生涯地圖" },
    ];
    for (const td of tabDefs) {
      const tbtn = tabsLeft.createEl("button", {
        cls: `tos-tab ${this.activeTab === td.id ? "active" : ""}`,
        text: td.label,
      });
      tbtn.onclick = () => {
        this.activeTab = td.id;
        this.render();
      };
    }

    const tabsRight = tabsBar.createDiv({ cls: "tos-tabs-right" });
    const navItems = [
      { label: "💉 寫疫苗條款 ↗", path: "01_我的交易憲法與SOP/2_虧損疫苗庫(錯題本).md" },
      { label: "🎯 圖書館總目錄 ↗", path: "01_我的交易憲法與SOP/0_交易員總控台.md" },
    ];
    for (const item of navItems) {
      const b = tabsRight.createEl("button", { cls: "tos-ext-btn", text: item.label });
      b.onclick = () => this.openNotePath(item.path);
    }

    // 3. 依 activeTab 動態渲染內容
    if (this.activeTab === "ops") await this.renderOpsTab(wrap, stats);
    else if (this.activeTab === "ledger") this.renderLedgerTab(wrap, stats);
    else if (this.activeTab === "stats") this.renderStatsTab(wrap, stats);
    else if (this.activeTab === "law") this.renderLawTab(wrap, stats);
    else if (this.activeTab === "map") this.renderMapTab(wrap, stats);
  }
}

module.exports = class TradingOSWorkbenchPlugin extends Plugin {
  async onload() {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
    this.registerView(VIEW_TYPE_TOS, (leaf) => new TradingOSView(leaf, this));

    this.addRibbonIcon("compass", "打開 Trading OS 操控工作台", () => {
      this.activateView();
    });

    this.addCommand({
      id: "open-trading-os-workbench",
      name: "打開 Trading OS 操控工作台",
      callback: () => this.activateView(),
    });
  }

  async saveSettings(next) {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, next);
    await this.saveData(this.settings);
  }

  async activateView() {
    const { workspace } = this.app;
    let leaf = workspace.getLeavesOfType(VIEW_TYPE_TOS)[0];
    if (!leaf) {
      leaf = workspace.getLeaf("tab");
      await leaf.setViewState({ type: VIEW_TYPE_TOS, active: true });
    }
    workspace.revealLeaf(leaf);
  }
};
