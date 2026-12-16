const { Plugin, ItemView, Notice, TFile } = require("obsidian");

const VIEW_TYPE_TOS = "trading-os-workbench-view";

const ALLEN_PRIORITY_PREFIXES = [
  "Allen/交易倫_基礎班(新手村)/",
  "Allen/交易倫_工具篇/",
  "Allen/Allen_正課/v7.0/",
  "Allen/Allen_正課/v5.0/",
  "Allen/交易倫_交易清單/",
  "Allen/Allen_正課/v4.0_交易心理學/",
  "Allen/Allen_正課/v6.0/",
];

const EXCLUDED_COURSE_PARTS = ["逐字稿", "詳錄", "v3.0_ICT", "v1.0", "archive", "暫存", "backups"];

const HW_PB_DIR = "02_實戰練功與交易帳本/3_看圖作業與A+圖庫";
const TRADE_DIR = "02_實戰練功與交易帳本/1_單筆交易日誌";
const DRC_DIR = "02_實戰練功與交易帳本/2_每日成績單_DRC";
const TEMPLATE_DIR = "02_實戰練功與交易帳本/模板";

function todayStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function weekStartStr() {
  const d = new Date();
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${dd}`;
}

function isCourseFile(file) {
  if (!file || file.extension !== "md") return false;
  if (EXCLUDED_COURSE_PARTS.some((x) => file.path.includes(x))) return false;
  if (file.name.startsWith("MOC") || file.name.startsWith("00_")) return false;
  return file.name.includes("（整理）") || file.name.includes("Lesson") || /^\d+/.test(file.name);
}

class TradingOSView extends ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.clockTimer = null;
    this.filterState = { space: false, noYesterdayHL: false, rrOk: false };
    this.calcState = { balance: 10000, riskPct: 1.0, slPips: 20, pipVal: 10 };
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

    // 1. 現代必修課程統計與下一堂課
    let coursesDone = 0;
    let coursesTotal = 0;
    let nextLesson = null;
    let nextSeries = "";

    for (const prefix of ALLEN_PRIORITY_PREFIXES) {
      const matched = allFiles
        .filter((f) => f.path.startsWith(prefix) && isCourseFile(f))
        .sort((a, b) => a.name.localeCompare(b.name, "zh-Hant", { numeric: true }));

      for (const f of matched) {
        const fm = this.getFm(f);
        coursesTotal += 1;
        if (String(fm.watched).toLowerCase() === "true") {
          coursesDone += 1;
        } else if (!nextLesson) {
          nextLesson = f;
          nextSeries = prefix.split("/").filter(Boolean).pop();
        }
      }
    }

    // 2. HW 與 PB 統計
    let hwCount = 0;
    let pbCount = 0;
    for (const f of allFiles) {
      if (!f.path.startsWith(HW_PB_DIR + "/")) continue;
      if (f.name.includes("範例") || f.name.toUpperCase().includes("README")) continue;
      const fm = this.getFm(f);
      if (String(fm.status).toLowerCase() === "example") continue;
      if (fm.type === "playbook" || f.name.toUpperCase().startsWith("PB-")) pbCount += 1;
      else if (fm.type === "chart-homework" || f.name.toUpperCase().startsWith("HW-")) hwCount += 1;
    }

    // 3. 交易單與 1016 日/週熔斷風控 + 近期違紀警語
    const today = todayStr();
    const weekStart = weekStartStr();
    let tradeCount = 0;
    let todayConsecLoss = 0;
    let maxTodayConsecLoss = 0;
    let weekR = 0;
    const recentMistakes = [];

    const trades = allFiles
      .filter((f) => f.path.startsWith(TRADE_DIR + "/") && !f.name.includes("範例"))
      .sort((a, b) => a.name.localeCompare(b.name));

    for (const f of trades) {
      const fm = this.getFm(f);
      if (String(fm.status).toLowerCase() === "example") continue;
      if (String(fm.status).toLowerCase() === "open") continue;
      tradeCount += 1;

      const closeStr = String(fm["平倉時間_Closing_Trade"] || fm["開倉時間_Open_Trade"] || "");
      const datePrefix = closeStr.slice(0, 10);
      const outcome = String(fm["交易結果_Outcome"] || "").toUpperCase();
      let rVal = Number(fm["R倍數_R_Multiple"]);
      if (Number.isNaN(rVal)) {
        const retUsd = Number(fm["獲利金額_Return_USD"] || 0);
        const bal = Number(fm["帳戶餘額_Account_Balance"] || 0);
        const rPct = Number(fm["風險_Risk_Pct"] || 0);
        const oneR = bal * (rPct / 100);
        rVal = oneR > 0 ? retUsd / oneR : 0;
      }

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

      if (fm["行為合規_Compliant"] === false) {
        const cache = this.app.metadataCache.getFileCache(f);
        const tags = (cache?.tags || []).map((t) => t.tag).filter((t) => t.includes("錯_"));
        const fmTags = Array.isArray(fm.tags) ? fm.tags.filter((t) => String(t).includes("錯_")) : [];
        const allErrTags = [...new Set([...tags, ...fmTags.map((t) => (String(t).startsWith("#") ? t : `#${t}`))])];
        recentMistakes.push({
          file: f,
          tags: allErrTags.length ? allErrTags.join(" ") : "#違紀單",
        });
      }
    }

    const isDayBreaker = maxTodayConsecLoss >= 3;
    const isWeekBreaker = weekR <= -6;
    let breakerText = `✅ 全倉 1.0R 正常作戰（本週 ${weekR >= 0 ? "+" : ""}${weekR.toFixed(1)}R）`;
    if (isDayBreaker) {
      breakerText = "🚨 觸發日熔斷（連虧 3 單）：今日強制關機";
    } else if (isWeekBreaker) {
      breakerText = `⚠️ 觸發週熔斷（本週 ${weekR.toFixed(1)}R）：強制 0.5R 半倉`;
    } else if (tradeCount === 0) {
      breakerText = "🧪 待開首單（全倉 1.0R 就緒）";
    }

    return {
      coursesDone,
      coursesTotal,
      nextLesson,
      nextSeries,
      hwCount,
      pbCount,
      tradeCount,
      weekR,
      isWeekBreaker,
      recentMistakes: recentMistakes.slice(-3).reverse(),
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
        hour12: false,
      }).format(now);
    const nyParts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(now);
    const nyH = Number(nyParts.find((p) => p.type === "hour")?.value || 0);
    const nyM = Number(nyParts.find((p) => p.type === "minute")?.value || 0);
    const mins = nyH * 60 + nyM;

    this.clockEl.textContent = `🕒 台北 ${fmt("Asia/Taipei")} ｜ 🗽 紐約 ${fmt("America/New_York")}`;
    let kz = "⏸️ 非 Killzone";
    let ok = false;
    if (mins >= 19 * 60 && mins < 23 * 60) {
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
    this.kzEl.className = `tos-pill ${ok ? "ok" : ""}`;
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
      targetPath = `${HW_PB_DIR}/${nextId}_裸K結構畫圖.md`;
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
      targetPath = `${HW_PB_DIR}/${nextId}_XAUUSD_動能回流A+.md`;
      const tpl = this.app.vault.getAbstractFileByPath(`${TEMPLATE_DIR}/模板_A+Playbook截圖卡.md`);
      if (tpl instanceof TFile) {
        content = (await this.app.vault.read(tpl))
          .replace(/PB-001/g, nextId)
          .replace(/YYYY-MM-DD/g, today);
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
      targetPath = `${TRADE_DIR}/${code}_XAUUSD.md`;
      const tpl = this.app.vault.getAbstractFileByPath(`${TEMPLATE_DIR}/模板_單筆交易日誌.md`);
      if (tpl instanceof TFile) {
        content = (await this.app.vault.read(tpl)).replace(/YY_MM_DD_###/g, `${code}_XAUUSD`);
      } else {
        content = `---\ntype: trade-log\nstatus: open\n商品_Symbol: XAUUSD\n---\n# ${code}\n`;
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

  async ensureAndSaveDrc(score, lesson, goal, markDone) {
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
    }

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
      cls: `tos-pill ${stats.isBreakerWarn ? "warn" : "ok"}`,
      text: stats.breakerText,
    });

    const clockWrap = header.createDiv({ cls: "tos-clock" });
    this.clockEl = clockWrap.createSpan({ text: "🕒 --:--:--" });
    this.kzEl = clockWrap.createSpan({ cls: "tos-pill", text: "Killzone" });
    const btnRefresh = clockWrap.createEl("button", { text: "🔄 刷新" });
    btnRefresh.onclick = () => this.render();
    this.updateClockDom();

    // 1.5 實戰頁面一鍵直達列
    const navBar = wrap.createDiv({ cls: "tos-nav-bar" });
    const navItems = [
      { label: "📊 實戰特訓儀表板", path: "02_實戰練功與交易帳本/實戰特訓總控儀表板.md" },
      { label: "📒 5視圖總帳本", path: "02_實戰練功與交易帳本/交易紀錄總帳本.md" },
      { label: "🏆 100筆挑戰體檢", path: "02_實戰練功與交易帳本/模擬倉100筆挑戰總帳本.md" },
      { label: "🎯 交易員總控台", path: "00_交易員總控台.md" },
      { label: "⚖️ 1頁交易憲法", path: "01_我的交易憲法與SOP/1_我的1頁交易憲法.md" },
      { label: "💉 虧損疫苗庫", path: "01_我的交易憲法與SOP/2_虧損疫苗庫(錯題本).md" },
    ];
    for (const item of navItems) {
      const b = navBar.createEl("button", { text: item.label });
      b.onclick = () => this.openNotePath(item.path);
    }

    // 2. 四大進度條
    const kpis = [
      { label: "📥 現代必修課", val: `${stats.coursesDone} / ${stats.coursesTotal}`, pct: stats.coursesTotal ? (stats.coursesDone / stats.coursesTotal) * 100 : 0 },
      { label: "✍️ 裸 K 畫圖 (HW)", val: `${stats.hwCount} / 20`, pct: Math.min(100, (stats.hwCount / 20) * 100) },
      { label: "🎯 A+ 圖庫 (PB)", val: `${stats.pbCount} / 25`, pct: Math.min(100, (stats.pbCount / 25) * 100) },
      { label: "⚔️ 模擬單 (Phase 1)", val: `${stats.tradeCount} / 50`, pct: Math.min(100, (stats.tradeCount / 50) * 100) },
    ];
    const kpiGrid = wrap.createDiv({ cls: "tos-kpi-grid" });
    for (const k of kpis) {
      const card = kpiGrid.createDiv({ cls: "tos-kpi" });
      const top = card.createDiv({ cls: "tos-kpi-top" });
      top.createSpan({ text: k.label });
      top.createSpan({ text: `${Math.round(k.pct)}%` });
      card.createDiv({ cls: "tos-kpi-val", text: k.val });
      const track = card.createDiv({ cls: "tos-bar-track" });
      const fill = track.createDiv({ cls: "tos-bar-fill" });
      fill.style.width = `${k.pct}%`;
    }

    // 3. 三欄獨立區塊（20% 必修與建卡 ｜ 0721 濾網與算倉 ｜ 今日 DRC 結算）
    const mainGrid = wrap.createDiv({ cls: "tos-main-grid" });

    // 區塊 1（獨立卡片）：20% 必修課推進 ＆ 練功建卡
    const courseCard = mainGrid.createDiv({ cls: "tos-card" });
    courseCard.createDiv({ cls: "tos-card-title", text: "📚 20% 必修課推進 ＆ 一鍵建卡" });

    const lessonBox = courseCard.createDiv({ cls: "tos-lesson-box" });
    if (stats.nextLesson) {
      lessonBox.createDiv({ text: `下一課（${stats.nextSeries}）：${stats.nextLesson.basename}` });
      const lBtns = lessonBox.createDiv({ cls: "tos-row" });
      const openBtn = lBtns.createEl("button", { text: "📖 打開筆記" });
      openBtn.onclick = () => this.openNotePath(stats.nextLesson.path);
      const doneBtn = lBtns.createEl("button", { cls: "mod-cta", text: "✅ 標記已看 → 下一課" });
      doneBtn.onclick = () => this.markLessonWatched(stats.nextLesson);
    } else {
      lessonBox.createDiv({ text: "🎉 Allen 現代主線課程已全部完課！" });
    }

    const createRow = courseCard.createDiv({ cls: "tos-row" });
    const bHw = createRow.createEl("button", { text: "＋ 畫圖作業 HW" });
    bHw.onclick = () => this.createCard("hw");
    const bPb = createRow.createEl("button", { text: "＋ A+ 圖庫 PB" });
    bPb.onclick = () => this.createCard("pb");
    const bTr = createRow.createEl("button", { text: "＋ 模擬交易單" });
    bTr.onclick = () => this.createCard("trade");
    const bLaw = createRow.createEl("button", { text: "⚖️ 1頁憲法" });
    bLaw.onclick = () => this.openNotePath("01_我的交易憲法與SOP/1_我的1頁交易憲法.md");

    // 區塊 2（獨立卡片）：0721 濾網狀態機 ＋ Position Sizer
    if (stats.isWeekBreaker && this.calcState.riskPct > 0.5) {
      this.calcState.riskPct = 0.5;
    }
    const sizerCard = mainGrid.createDiv({ cls: "tos-card" });
    sizerCard.createDiv({ cls: "tos-card-title", text: "🛡️ 0721 濾網狀態機 ＋ Position Sizer" });

    // 主動防重犯免疫警語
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
    const filters = [
      { key: "space", text: "D1 有開闊空間（非 D1 EMA50 / 月 Pivot 卡位）" },
      { key: "noYesterdayHL", text: "1H 慢回踩 EMA50 前未觸碰昨日高低位" },
      { key: "rrOk", text: "具 ≥ 1:1.2 保本空間且整體盈虧比 ≥ 1:3R" },
    ];
    const lotBox = sizerCard.createDiv({ cls: "tos-lot-result" });
    const updateLot = () => {
      const allPass = this.filterState.space && this.filterState.noYesterdayHL && this.filterState.rrOk;
      const riskUsd = this.calcState.balance * (this.calcState.riskPct / 100);
      const denom = this.calcState.slPips * this.calcState.pipVal;
      const lots = denom > 0 ? riskUsd / denom : 0;
      lotText.textContent = allPass
        ? `✅ 准許下單｜建議手數：${lots.toFixed(2)} 手（風險 $${riskUsd.toFixed(0)}）`
        : `🔒 0721 濾網未全過（試算參考：${lots.toFixed(2)} 手）`;
      lotText.dataset.lots = lots.toFixed(2);
    };

    for (const flt of filters) {
      const lbl = sizerCard.createEl("label", { cls: "tos-check" });
      const cb = lbl.createEl("input", { type: "checkbox" });
      cb.checked = this.filterState[flt.key];
      cb.onchange = () => {
        this.filterState[flt.key] = cb.checked;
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
      };
    };
    addNumField("帳戶餘額 (USD)", "balance");
    addNumField("單筆風險 (%)", "riskPct");
    addNumField("止損距離 (Pips/點)", "slPips");
    addNumField("每標準手每點價值 ($)", "pipVal");

    sizerCard.appendChild(lotBox);
    const lotText = lotBox.createSpan({ text: "" });
    const copyLotBtn = lotBox.createEl("button", { text: "📋 複製手數" });
    copyLotBtn.onclick = async () => {
      await navigator.clipboard.writeText(lotText.dataset.lots || "0.00");
      new Notice(`已複製手數：${lotText.dataset.lots}`);
    };
    updateLot();

    // 區塊 3（獨立卡片）：今日 DRC 結算
    const rightCard = mainGrid.createDiv({ cls: "tos-card" });
    const today = todayStr();
    const drcFile = this.app.vault.getAbstractFileByPath(`${DRC_DIR}/${today}_DRC.md`);
    const drcFm = drcFile instanceof TFile ? this.getFm(drcFile) : {};
    const initScore = Number(drcFm.mental_score) || 8;
    const initGoal =
      drcFm.tomorrow_one_goal && drcFm.tomorrow_one_goal !== "寫下明天唯一要改進的 1 個具體過程目標"
        ? drcFm.tomorrow_one_goal
        : "";

    const rTitle = rightCard.createDiv({ cls: "tos-card-title" });
    rTitle.createSpan({ text: `🌙 今日 DRC 結算（${today}）` });
    const openDrcBtn = rTitle.createEl("button", { text: "📄 打開原檔" });
    openDrcBtn.onclick = () => this.openNotePath(`${DRC_DIR}/${today}_DRC.md`);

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
    lessonInp.placeholder = "例如：1H 回踩未碰昨日高點前耐心等待，避開一次假突破掃損。";

    const fGoal = rightCard.createDiv({ cls: "tos-field" });
    fGoal.createSpan({ text: "🎯 明日唯一過程目標（One Process Goal）" });
    const goalInp = fGoal.createEl("input", { type: "text" });
    goalInp.value = initGoal;
    goalInp.placeholder = "例如：開單前必先檢查 1:1.2 障礙空間";

    const drcBtns = rightCard.createDiv({ cls: "tos-row" });
    const saveDraftBtn = drcBtns.createEl("button", { text: "💾 暫存草稿" });
    saveDraftBtn.onclick = () => this.ensureAndSaveDrc(scoreInp.value, lessonInp.value, goalInp.value, false);
    const finishBtn = drcBtns.createEl("button", { cls: "mod-cta", text: "🏁 結算並標記今日完成" });
    finishBtn.onclick = () => this.ensureAndSaveDrc(scoreInp.value, lessonInp.value, goalInp.value, true);
  }
}

module.exports = class TradingOSWorkbenchPlugin extends Plugin {
  async onload() {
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
