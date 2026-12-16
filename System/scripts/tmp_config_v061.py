# -*- coding: utf-8 -*-
import io

P = r".obsidian/plugins/trading-os-workbench/main.js"
s = io.open(P, encoding="utf-8", newline="").read()


def rep(old, new):
    global s
    old = old.replace("\n", "\r\n")
    new = new.replace("\n", "\r\n")
    assert s.count(old) == 1, (old[:60], s.count(old))
    s = s.replace(old, new)


# 1) 設定檔常數與套用函式
rep('''function todayStr() {''', '''const CONFIG_PATH = "System/trading-os-config.json";

let ACTIVE_CONSTITUTION = CONSTITUTION_ITEMS;
let ACTIVE_VACCINES = VACCINE_DICT;
let ACTIVE_SERIES = ALLEN_SERIES;
let ACTIVE_FILTERS = [
  { key: "space", text: "D1 有開闊空間（非 D1 EMA50 / 月 Pivot 卡位）" },
  { key: "noYesterdayHL", text: "1H 慢回踩 EMA50 前未觸碰昨日高低位" },
  { key: "rrOk", text: "具 ≥ 1:1.2 保本空間且整體盈虧比 ≥ 1:3R" },
];
let ACTIVE_GATES = { hwGoal: 20, pbGoal: 25, tradeGoal: 100, pfTarget: 2.0 };
let ACTIVE_LINKS = [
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

const DEFAULT_CONFIG = {
  _說明: "改這個檔案就能改工作台內容；存檔後切換分頁即生效。不要刪掉 key，陣列可增減項目。",
  constitution: CONSTITUTION_ITEMS,
  filters: ACTIVE_FILTERS,
  vaccines: VACCINE_DICT,
  gates: ACTIVE_GATES,
  series: ALLEN_SERIES,
  links: ACTIVE_LINKS,
};

function applyConfig(cfg) {
  const c = cfg || {};
  if (Array.isArray(c.constitution) && c.constitution.length) ACTIVE_CONSTITUTION = c.constitution;
  if (Array.isArray(c.filters) && c.filters.length) ACTIVE_FILTERS = c.filters;
  if (Array.isArray(c.vaccines) && c.vaccines.length) ACTIVE_VACCINES = c.vaccines;
  if (Array.isArray(c.series) && c.series.length) ACTIVE_SERIES = c.series;
  if (Array.isArray(c.links) && c.links.length) ACTIVE_LINKS = c.links;
  if (c.gates && typeof c.gates === "object") {
    ACTIVE_GATES = {
      hwGoal: Number(c.gates.hwGoal) || 20,
      pbGoal: Number(c.gates.pbGoal) || 25,
      tradeGoal: Number(c.gates.tradeGoal) || 100,
      pfTarget: Number(c.gates.pfTarget) || 2.0,
    };
  }
}

function todayStr() {''')

# 2) 系列清單改用設定
rep("    for (const s of ALLEN_SERIES) {", "    for (const s of ACTIVE_SERIES) {")

# 3) 交易編輯視窗的疫苗標籤
rep("    const vacChecks = VACCINE_DICT.map((v) => {", "    const vacChecks = ACTIVE_VACCINES.map((v) => {")

# 4) 今日作戰：是非題動態
rep('checkCard.createDiv({ cls: "tos-card-title", text: "⚖️ 盤中 3 秒是非題（7 題）" });',
    'checkCard.createDiv({ cls: "tos-card-title", text: `⚖️ 盤中 3 秒是非題（${ACTIVE_CONSTITUTION.length} 題）` });')
rep('checkBanner.textContent = "🔒 0 / 7 通過｜只要有 1 題答不出來，寧可空手。";',
    'checkBanner.textContent = `🔒 0 / ${ACTIVE_CONSTITUTION.length} 通過｜只要有 1 題答不出來，寧可空手。`;')
rep("    for (const item of CONSTITUTION_ITEMS) {", "    for (const item of ACTIVE_CONSTITUTION) {")
rep('const lawReset = checkCard.createEl("button", { cls: "tos-ext-btn", text: "↺ 重置 7 題" });',
    'const lawReset = checkCard.createEl("button", { cls: "tos-ext-btn", text: `↺ 重置 ${ACTIVE_CONSTITUTION.length} 題` });')

rep('filterBanner.textContent = "🔒 0 / 3 通過｜三重濾網要全過。";',
    'filterBanner.textContent = `🔒 0 / ${ACTIVE_FILTERS.length} 通過｜三重濾網要全過。`;')

rep('''    const filters = [
      { key: "space", text: "D1 有開闊空間（非 D1 EMA50 / 月 Pivot 卡位）" },
      { key: "noYesterdayHL", text: "1H 慢回踩 EMA50 前未觸碰昨日高低位" },
      { key: "rrOk", text: "具 ≥ 1:1.2 保本空間且整體盈虧比 ≥ 1:3R" },
    ];''', '''    const filters = ACTIVE_FILTERS;''')

rep('''      const n7 = Object.values(this.lawChecks).filter(Boolean).length;
      const n3 = [this.filterState.space, this.filterState.noYesterdayHL, this.filterState.rrOk].filter(Boolean).length;
      const all = n7 === 7 && n3 === 3;
      checkBanner.className = `tos-alert-box ${n7 === 7 ? "ok" : "warn"}`;
      checkBanner.textContent = n7 === 7
        ? "🟢 7 / 7 全數通過"
        : `🔒 ${n7} / 7 通過｜只要有 1 題答不出來，寧可空手。`;
      filterBanner.className = `tos-alert-box ${n3 === 3 ? "ok" : "warn"}`;
      filterBanner.textContent = n3 === 3
        ? "🟢 3 / 3 全數通過"
        : `🔒 ${n3} / 3 通過｜三重濾網要全過。`;''', '''      const total7 = ACTIVE_CONSTITUTION.length;
      const total3 = ACTIVE_FILTERS.length;
      const n7 = ACTIVE_CONSTITUTION.filter((x) => this.lawChecks[x.key]).length;
      const n3 = ACTIVE_FILTERS.filter((x) => this.filterState[x.key]).length;
      const all = n7 === total7 && n3 === total3;
      checkBanner.className = `tos-alert-box ${n7 === total7 ? "ok" : "warn"}`;
      checkBanner.textContent = n7 === total7
        ? `🟢 ${n7} / ${total7} 全數通過`
        : `🔒 ${n7} / ${total7} 通過｜只要有 1 題答不出來，寧可空手。`;
      filterBanner.className = `tos-alert-box ${n3 === total3 ? "ok" : "warn"}`;
      filterBanner.textContent = n3 === total3
        ? `🟢 ${n3} / ${total3} 全數通過`
        : `🔒 ${n3} / ${total3} 通過｜三重濾網要全過。`;''')

rep('''      lotText.textContent = all
        ? `✅ 10 / 10 准許下單｜建議手數：${lots.toFixed(2)} 手（風險 $${riskUsd.toFixed(0)}）`
        : `🔒 未全數通過（${n7 + n3} / 10，試算參考：${lots.toFixed(2)} 手）`;''', '''      const totalAll = total7 + total3;
      lotText.textContent = all
        ? `✅ ${totalAll} / ${totalAll} 准許下單｜建議手數：${lots.toFixed(2)} 手（風險 $${riskUsd.toFixed(0)}）`
        : `🔒 未全數通過（${n7 + n3} / ${totalAll}，試算參考：${lots.toFixed(2)} 手）`;''')

# 5) 疫苗顯示改用設定
rep("    const countedVaccines = VACCINE_DICT.filter((v) => stats.mistakeCounts[v.tag]);",
    "    const countedVaccines = ACTIVE_VACCINES.filter((v) => stats.mistakeCounts[v.tag]);")
rep("    const rxRows = this.showAllVaccines ? VACCINE_DICT : countedVaccines;",
    "    const rxRows = this.showAllVaccines ? ACTIVE_VACCINES : countedVaccines;")
rep('text: this.showAllVaccines ? "收起零違紀處方" : `顯示全部 ${VACCINE_DICT.length} 項處方`,',
    'text: this.showAllVaccines ? "收起零違紀處方" : `顯示全部 ${ACTIVE_VACCINES.length} 項處方`,')

# 6) Gate 目標改用設定
rep('''    const g3Ok = stats.tradeCount >= 100 && pfNow > 2.0;
    const gateBars = [
      { key: "hw", name: "裸 K 畫圖", cur: stats.hwCount, goal: 20, unit: "張", ok: stats.hwCount >= 20, need: "累積 20 張 HW", run: () => this.createCard("hw") },
      { key: "pb", name: "A+ 圖庫", cur: stats.pbCount, goal: 25, unit: "張", ok: stats.pbCount >= 25, need: "累積 25 張 PB", run: () => this.createCard("pb") },
      { key: "trade", name: "百單模擬", cur: stats.tradeCount, goal: 100, unit: "筆", ok: g3Ok, need: `100 筆模擬單＋PF > 2.0（現 ${pfNow.toFixed(2)}）`, run: () => this.createCard("trade") },''', '''    const g = ACTIVE_GATES;
    const g3Ok = stats.tradeCount >= g.tradeGoal && pfNow > g.pfTarget;
    const gateBars = [
      { key: "hw", name: "裸 K 畫圖", cur: stats.hwCount, goal: g.hwGoal, unit: "張", ok: stats.hwCount >= g.hwGoal, need: `累積 ${g.hwGoal} 張 HW`, run: () => this.createCard("hw") },
      { key: "pb", name: "A+ 圖庫", cur: stats.pbCount, goal: g.pbGoal, unit: "張", ok: stats.pbCount >= g.pbGoal, need: `累積 ${g.pbGoal} 張 PB`, run: () => this.createCard("pb") },
      { key: "trade", name: "百單模擬", cur: stats.tradeCount, goal: g.tradeGoal, unit: "筆", ok: g3Ok, need: `${g.tradeGoal} 筆模擬單＋PF > ${g.pfTarget}（現 ${pfNow.toFixed(2)}）`, run: () => this.createCard("trade") },''')

# 7) 系統入口改用設定
rep('''    const sysLinks = [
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
    }''', '''    for (const lk of ACTIVE_LINKS) {
      const b = linksBox.createEl("button", { text: lk.label });
      b.onclick = () => this.openNotePath(lk.path);
    }
    const cfgBtn = linksBox.createEl("button", { cls: "tos-ext-btn", text: "⚙️ 編輯設定檔" });
    cfgBtn.onclick = async () => {
      const cf = this.app.vault.getAbstractFileByPath(CONFIG_PATH);
      if (cf instanceof TFile) {
        const leaf = this.app.workspace.getLeaf("tab");
        await leaf.openFile(cf);
      }
    };''')

# 8) 讀取設定檔 ＋ render 先套用
rep('''  async render(forceRescan = true) {
    const isTabChanged''', '''  async loadConfig() {
    const f = this.app.vault.getAbstractFileByPath(CONFIG_PATH);
    if (!(f instanceof TFile)) {
      try {
        await this.app.vault.create(CONFIG_PATH, JSON.stringify(DEFAULT_CONFIG, null, 2));
      } catch (e) {
        /* 檔案建立失敗時仍用預設值 */
      }
      applyConfig(DEFAULT_CONFIG);
      return;
    }
    try {
      const raw = await this.app.vault.read(f);
      applyConfig(JSON.parse(raw));
    } catch (e) {
      applyConfig(DEFAULT_CONFIG);
    }
  }

  async render(forceRescan = true) {
    await this.loadConfig();
    const isTabChanged''')

io.open(P, "w", encoding="utf-8", newline="").write(s)
print("ok", len(s))
