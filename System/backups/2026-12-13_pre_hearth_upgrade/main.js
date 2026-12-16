// v0.3.2 (2026-12-12): 今日作戰/生涯地圖重排｜合併開單許可 10 條件、疫苗零違紀收合、分區語意
const { Plugin, ItemView, Notice, TFile, Modal, requestUrl } = require("obsidian");

const VIEW_TYPE_TOS = "trading-os-workbench-view";

const ALLEN_SERIES = [
  { prefix: "Allen/交易倫_基礎班(新手村)/", label: "基礎班 (新手村)", moc: "Allen/交易倫_基礎班(新手村)/MOC_AL_Basic.md" },
  { prefix: "Allen/交易倫_工具篇/", label: "工具篇 (裸 K 8 集)", moc: "Allen/交易倫_工具篇/MOC_AL_Tools.md" },
  { prefix: "Allen/Allen_正課/v1_0/", label: "v1.0 基礎班 (核心趨勢)", moc: "Allen/Allen_正課/v1_0/MOC_AL_v1_0.md" },
  { prefix: "Allen/Allen_正課/v5.0/", label: "v5.0 動能回流核心", moc: "Allen/Allen_正課/v5.0/MOC_AL_v5.0.md" },
  { prefix: "Allen/交易倫_交易清單/", label: "交易清單 (29 課更新)", moc: "Allen/交易倫_交易清單/MOC_AL_TL.md" },
  { prefix: "Allen/Allen_正課/v4.0_交易心理學/", label: "v4.0 交易心理學", moc: "Allen/Allen_正課/v4.0_交易心理學/MOC_AL_v4.0.md" },
  { prefix: "Allen/Allen_正課/v6.0/", label: "v6.0 高階與加倉", moc: "Allen/Allen_正課/v6.0/MOC_AL_v6.0.md" },
  { prefix: "Allen/Allen_正課/v7.0/", label: "v7.0 流動性系統", moc: "Allen/Allen_正課/v7.0/MOC_AL_v7.0.md" },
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

const INTEL_SYMBOL_MAP = [
  { symbol: "XAUUSD", flags: ["XAU", "USD"], tvTicker: "OANDA:XAUUSD", ticker: "GC=F", label: "黃金現貨/美元", dec: 2, isFuturesStruct: true },
  { symbol: "NSXUSD", flags: ["NSX", "USD"], tvTicker: null, ticker: "NQ=F", label: "納指100/美元", dec: 2, isFuturesStruct: true },
  { symbol: "SPXUSD", flags: ["SPX", "USD"], tvTicker: null, ticker: "ES=F", label: "標普500/美元", dec: 2, isFuturesStruct: true },
  { symbol: "EURUSD", flags: ["EUR", "USD"], tvTicker: "OANDA:EURUSD", ticker: "EURUSD=X", label: "歐元/美元", dec: 5, isFuturesStruct: false },
  { symbol: "GBPUSD", flags: ["GBP", "USD"], tvTicker: "OANDA:GBPUSD", ticker: "GBPUSD=X", label: "英鎊/美元", dec: 5, isFuturesStruct: false },
  { symbol: "USDJPY", flags: ["USD", "JPY"], tvTicker: "OANDA:USDJPY", ticker: "USDJPY=X", label: "美元/日元", dec: 3, isFuturesStruct: false },
];

const INTEL_BTC_SPEC = {
  symbol: "BTCUSD",
  flags: ["BTC", "USD"],
  tvTicker: "COINBASE:BTCUSD",
  ticker: "BTC-USD",
  label: "比特幣/美元 (24/7)",
  dec: 2,
  isFuturesStruct: false,
  isOptionalBtc: true,
};

const INTEL_CURRENCIES = new Set(["USD", "EUR", "GBP", "JPY"]);

const INTEL_CCY_BADGE = {
  USD: "USD",
  EUR: "EUR",
  GBP: "GBP",
  JPY: "JPY",
};

function getFlagSvgMarkup(code) {
  switch (code) {
    case "USD":
      return `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#fff"/><rect y="0" width="24" height="3.4" fill="#d93025"/><rect y="6.8" width="24" height="3.4" fill="#d93025"/><rect y="13.6" width="24" height="3.4" fill="#d93025"/><rect y="20.4" width="24" height="3.6" fill="#d93025"/><rect width="12" height="13.6" fill="#1a4789"/><circle cx="3.2" cy="3.4" r="0.9" fill="#fff"/><circle cx="6.2" cy="3.4" r="0.9" fill="#fff"/><circle cx="9.2" cy="3.4" r="0.9" fill="#fff"/><circle cx="4.7" cy="6.6" r="0.9" fill="#fff"/><circle cx="7.7" cy="6.6" r="0.9" fill="#fff"/><circle cx="3.2" cy="9.8" r="0.9" fill="#fff"/><circle cx="6.2" cy="9.8" r="0.9" fill="#fff"/><circle cx="9.2" cy="9.8" r="0.9" fill="#fff"/></svg>`;
    case "EUR":
      return `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#003399"/><g fill="#ffcc00"><circle cx="12" cy="4.2" r="1.1"/><circle cx="15.9" cy="5.2" r="1.1"/><circle cx="18.8" cy="8.1" r="1.1"/><circle cx="19.8" cy="12" r="1.1"/><circle cx="18.8" cy="15.9" r="1.1"/><circle cx="15.9" cy="18.8" r="1.1"/><circle cx="12" cy="19.8" r="1.1"/><circle cx="8.1" cy="18.8" r="1.1"/><circle cx="5.2" cy="15.9" r="1.1"/><circle cx="4.2" cy="12" r="1.1"/><circle cx="5.2" cy="8.1" r="1.1"/><circle cx="8.1" cy="5.2" r="1.1"/></g></svg>`;
    case "GBP":
      return `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#012169"/><path d="M0,0 L24,24 M24,0 L0,24" stroke="#fff" stroke-width="4"/><path d="M0,0 L24,24 M24,0 L0,24" stroke="#c8102e" stroke-width="2"/><path d="M12,0 V24 M0,12 H24" stroke="#fff" stroke-width="6.5"/><path d="M12,0 V24 M0,12 H24" stroke="#c8102e" stroke-width="3.8"/></svg>`;
    case "JPY":
      return `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#ffffff"/><circle cx="12" cy="12" r="6.2" fill="#bc002d"/></svg>`;
    case "XAU":
      return `<svg viewBox="0 0 24 24"><defs><linearGradient id="auGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fde047"/><stop offset="100%" stop-color="#d97706"/></linearGradient></defs><rect width="24" height="24" fill="url(#auGrad)"/><text x="12" y="15.5" text-anchor="middle" font-size="10.5" font-weight="800" font-family="sans-serif" fill="#451a03">Au</text></svg>`;
    case "NSX":
      return `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#0284c7"/><text x="12" y="15" text-anchor="middle" font-size="8.5" font-weight="800" font-family="sans-serif" fill="#ffffff">NDX</text></svg>`;
    case "SPX":
      return `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#dc2626"/><text x="12" y="15" text-anchor="middle" font-size="8.5" font-weight="800" font-family="sans-serif" fill="#ffffff">SPX</text></svg>`;
    case "BTC":
      return `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#f7931a"/><text x="12" y="16.5" text-anchor="middle" font-size="13.5" font-weight="800" font-family="sans-serif" fill="#ffffff">₿</text></svg>`;
    default:
      return `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#475569"/><text x="12" y="15.5" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">${code}</text></svg>`;
  }
}

function appendDualFlagBadge(parentEl, baseCode, quoteCode) {
  const wrap = parentEl.createSpan({ cls: "tos-flag-pair" });
  if (quoteCode) {
    const back = wrap.createSpan({ cls: "tos-flag-circle is-back" });
    back.innerHTML = getFlagSvgMarkup(quoteCode);
    const front = wrap.createSpan({ cls: "tos-flag-circle is-front" });
    front.innerHTML = getFlagSvgMarkup(baseCode);
  } else {
    const single = wrap.createSpan({ cls: "tos-flag-circle is-single" });
    single.innerHTML = getFlagSvgMarkup(baseCode);
  }
}

const CAL_TERM_MAP = [
  ["Federal Funds Rate", "聯準會利率決議"],
  ["FOMC Economic Projections", "FOMC 經濟預測報告"],
  ["FOMC Press Conference", "聯準會主席記者會"],
  ["FOMC Meeting Minutes", "FOMC 會議紀要"],
  ["FOMC Statement", "FOMC 利率聲明"],
  ["Main Refinancing Rate", "歐洲央行利率決議"],
  ["ECB Press Conference", "歐洲央行記者會"],
  ["ECB Monetary Policy Statement", "歐洲央行貨幣政策聲明"],
  ["Monetary Policy Statement", "央行貨幣政策聲明"],
  ["Monetary Policy Summary", "央行貨幣政策摘要"],
  ["BOJ Policy Rate", "日本央行利率決議"],
  ["BOJ Press Conference", "日本央行記者會"],
  ["BOJ Outlook Report", "日本央行經濟展望報告"],
  ["MPC Official Bank Rate Votes", "英國央行利率投票"],
  ["Official Bank Rate", "英國央行利率決議"],
  ["Non-Farm Employment Change", "美國非農就業人數 (NFP)"],
  ["ADP Non-Farm Employment Change", "小非農 ADP 就業人數"],
  ["Average Hourly Earnings", "平均每小時工資"],
  ["Unemployment Claims", "初領失業金人數"],
  ["Unemployment Rate", "失業率"],
  ["JOLTS Job Openings", "JOLTS 職位空缺"],
  ["Claimant Count Change", "失業金申請人數變化"],
  ["Employment Change", "就業人數變化"],
  ["Core PCE Price Index", "核心 PCE 物價指數"],
  ["PCE Price Index", "PCE 物價指數"],
  ["Tokyo Core CPI", "東京核心 CPI"],
  ["Core CPI", "核心 CPI 消費者物價"],
  ["CPI", "CPI 消費者物價指數"],
  ["Core PPI", "核心 PPI 生產者物價"],
  ["PPI", "PPI 生產者物價指數"],
  ["Core Retail Sales", "核心零售銷售"],
  ["Retail Sales", "零售銷售"],
  ["ISM Manufacturing PMI", "ISM 製造業 PMI"],
  ["ISM Services PMI", "ISM 服務業 PMI"],
  ["Flash Manufacturing PMI", "製造業 PMI 初值"],
  ["Flash Services PMI", "服務業 PMI 初值"],
  ["Manufacturing PMI", "製造業 PMI"],
  ["Services PMI", "服務業 PMI"],
  ["Advance GDP", "GDP 國內生產毛額 (初值)"],
  ["Prelim GDP", "GDP 國內生產毛額 (修正值)"],
  ["Final GDP", "GDP 國內生產毛額 (終值)"],
  ["GDP", "GDP 國內生產毛額"],
  ["Prelim UoM Consumer Sentiment", "密大消費者信心指數 (初值)"],
  ["UoM Consumer Sentiment", "密大消費者信心指數"],
  ["Empire State Manufacturing Index", "紐約聯儲製造業指數"],
  ["Philly Fed Manufacturing Index", "費城聯儲製造業指數"],
  ["Tankan Manufacturing Index", "日銀短觀製造業指數"],
  ["Industrial Production", "工業生產"],
  ["Trade Balance", "貿易帳"],
];

function translateCalendarTitle(rawTitle) {
  const src = String(rawTitle || "").trim();
  if (!src) return "";
  let out = src;
  let matched = false;
  for (const [en, zh] of CAL_TERM_MAP) {
    const re = new RegExp(en.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    if (re.test(out)) {
      out = out.replace(re, zh);
      matched = true;
      break;
    }
  }
  if (!matched && /Speaks$/i.test(out)) {
    out = out.replace(/\s*Speaks$/i, " 發表談話");
    matched = true;
  }
  out = out
    .replace(/\bm\/m\b/gi, "(月率)")
    .replace(/\bq\/q\b/gi, "(季率)")
    .replace(/\by\/y\b/gi, "(年率)")
    .replace(/\bPrelim\b/gi, "初值")
    .replace(/\bRevised\b/gi, "修正值")
    .replace(/\bFinal\b/gi, "終值");
  return matched || out !== src ? out : src;
}

function classifyCalendarEvent(title, impact) {
  const t = String(title || "").toLowerCase();
  if (
    t.includes("interest rate") ||
    t.includes("federal funds rate") ||
    t.includes("fomc") ||
    t.includes("monetary policy") ||
    t.includes("policy rate") ||
    t.includes("bank rate") ||
    t.includes("main refinancing")
  ) {
    return { level: "ban", tag: "🛑 央行利率決議", rule: "當天停做／公布前浮盈推 BE、虧損考慮離場" };
  }
  if (t.includes("non-farm") || t.includes("nonfarm") || t.includes("nfp")) {
    return { level: "ban", tag: "⚠️ 非農數據", rule: "週五不交易｜防滑價、Prop Firm 前後 3m 禁單" };
  }
  if (t.includes("cpi") || t.includes("pce") || t.includes("inflation")) {
    return { level: "warn", tag: "⚠️ 通膨數據", rule: "拉開約 5h 緩衝｜Prop Firm 前後 3m 禁開平倉" };
  }
  if (impact === "High") {
    return { level: "high", tag: "🔴 紅標數據", rule: "Prop Firm 前後 3m 禁開平倉｜浮盈推 BE" };
  }
  return { level: "med", tag: "🟠 橘標數據", rule: "留意波動加劇" };
}

function formatCountdown(targetMs, nowMs) {
  const diff = targetMs - nowMs;
  if (diff <= -15 * 60 * 1000) return { text: "✅ 已公布", state: "past" };
  if (diff <= 0) return { text: "🔥 公布中", state: "live" };
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return { text: `⏳ ${mins}m 後`, state: mins <= 30 ? "imminent" : "soon" };
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h < 24) return { text: `⏳ ${h}h ${m}m`, state: h <= 2 ? "soon" : "upcoming" };
  const d = Math.floor(h / 24);
  const remH = h % 24;
  return { text: `📅 ${d}d ${remH}h`, state: "future" };
}

function getNyParts(dateObj) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZoneName: "short",
  }).formatToParts(dateObj);
  const get = (k) => parts.find((p) => p.type === k)?.value || "";
  return {
    year: Number(get("year")),
    month: Number(get("month")),
    day: Number(get("day")),
    weekday: get("weekday"),
    hour: Number(get("hour")),
    minute: Number(get("minute")),
    tzName: get("timeZoneName"),
    dateStr: `${get("year")}-${get("month")}-${get("day")}`,
  };
}

// 依紐約 17:00 切換交易日（對齊 TradingView / FX365 日線，無夏冬令切換日 1h 邊界漂移）
function getForexTradingDayKey(tsSec) {
  const ny = getNyParts(new Date(tsSec * 1000));
  if (ny.hour >= 17) {
    const next = new Date(Date.UTC(ny.year, ny.month - 1, ny.day + 1));
    return `${next.getUTCFullYear()}-${String(next.getUTCMonth() + 1).padStart(2, "0")}-${String(next.getUTCDate()).padStart(2, "0")}`;
  }
  return ny.dateStr;
}

const DEFAULT_SETTINGS = {
  symbol: "XAUUSD",
  balance: 10000,
  riskPct: 1.0,
  slPips: 20,
  pipVal: 10,
};

const CONSTITUTION_ITEMS = [
  { key: "g1", title: "1️⃣ 時段乾淨、避開數據雷區？", desc: "已對照經濟日曆避開紅標數據；處於有效盤面時段（外匯倫敦/紐約、美指 09:30 後）。" },
  { key: "g2", title: "2️⃣ 風險合規、未達連虧停盤？", desc: "單筆風險依計畫鎖死，未觸發日/週/月連虧停盤紅線，且長短策略帳戶隔離未混打。" },
  { key: "g3", title: "3️⃣ 心流清醒、接受預設止損？", desc: "精神飽滿非報復、FOMO 或無聊手癢單；已設好結構止損並完全接受虧損，絕不移遠。" },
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

const CONFIG_PATH = "System/trading-os-config.json";

let ACTIVE_CONSTITUTION = CONSTITUTION_ITEMS;
let ACTIVE_VACCINES = VACCINE_DICT;
let ACTIVE_SERIES = ALLEN_SERIES;
let ACTIVE_FILTERS = [];

// 舊版設定檔只有 text 欄位：自動轉成「題目＋說明」
function normFilter(f, i) {
  const o = f || {};
  return {
    key: o.key || `f${i + 1}`,
    title: o.title != null && o.title !== "" ? o.title : o.text || "",
    desc: o.desc || "",
  };
}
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

const DEFAULT_SIZER_SYMBOLS = [
  { symbol: "XAUUSD", label: "黃金", pipVal: 10, unitHint: "0.1$=1pip" },
  { symbol: "NSXUSD", label: "納指100", pipVal: 1, unitHint: "1點=$1" },
  { symbol: "SPXUSD", label: "標普500", pipVal: 1, unitHint: "1點=$1" },
  { symbol: "EURUSD", label: "歐美", pipVal: 10, unitHint: "0.0001=1pip" },
  { symbol: "GBPUSD", label: "鎊美", pipVal: 10, unitHint: "0.0001=1pip" },
  { symbol: "USDJPY", label: "美日", pipVal: 6.5, unitHint: "0.01=1pip" },
];
let ACTIVE_SIZER_SYMBOLS = DEFAULT_SIZER_SYMBOLS;
let ACTIVE_DAY_CUTOFF_MODE = "ny17";
let ACTIVE_UI_TITLES = {};

function uiTitle(key, fallback) {
  const v = ACTIVE_UI_TITLES && typeof ACTIVE_UI_TITLES[key] === "string" ? ACTIVE_UI_TITLES[key].trim() : "";
  return v || fallback;
}

function getDayCutoffBadgeText() {
  if (ACTIVE_DAY_CUTOFF_MODE === "taipei") return "台北自然日 (00:00｜GMT+8)";
  const ny = getNyParts(new Date());
  return `紐約交易日 (NY 17:00｜${ny.tzName || "EST"})`;
}

const DEFAULT_CONFIG = {
  _說明: "改這個檔案就能改工作台內容；存檔後切換分頁即生效。不要刪掉 key，陣列可增減項目。",
  constitution: CONSTITUTION_ITEMS,
  filters: ACTIVE_FILTERS,
  vaccines: VACCINE_DICT,
  gates: ACTIVE_GATES,
  series: ALLEN_SERIES,
  links: ACTIVE_LINKS,
  strategies: [],
  dayCutoffMode: "ny17",
  symbols: DEFAULT_SIZER_SYMBOLS,
  uiTitles: {},
};

function applyConfig(cfg) {
  const c = cfg || {};
  if (Array.isArray(c.constitution) && c.constitution.length) ACTIVE_CONSTITUTION = c.constitution;
  if (Array.isArray(c.filters)) ACTIVE_FILTERS = c.filters.map(normFilter);
  if (Array.isArray(c.vaccines) && c.vaccines.length) ACTIVE_VACCINES = c.vaccines;
  if (Array.isArray(c.series) && c.series.length) ACTIVE_SERIES = c.series;
  if (Array.isArray(c.links) && c.links.length) ACTIVE_LINKS = c.links;
  if (Array.isArray(c.strategies) && c.strategies.length) ACTIVE_STRATEGIES = c.strategies;
  if (Array.isArray(c.symbols) && c.symbols.length) ACTIVE_SIZER_SYMBOLS = c.symbols;
  ACTIVE_DAY_CUTOFF_MODE = c.dayCutoffMode === "taipei" ? "taipei" : "ny17";
  ACTIVE_UI_TITLES = c.uiTitles && typeof c.uiTitles === "object" ? c.uiTitles : {};
  if (c.gates && typeof c.gates === "object") {
    ACTIVE_GATES = {
      hwGoal: Number(c.gates.hwGoal) || 20,
      pbGoal: Number(c.gates.pbGoal) || 25,
      tradeGoal: Number(c.gates.tradeGoal) || 100,
      pfTarget: Number(c.gates.pfTarget) || 2.0,
    };
  }
}

function todayStr() {
  if (ACTIVE_DAY_CUTOFF_MODE === "ny17") {
    return getForexTradingDayKey(Math.floor(Date.now() / 1000));
  }
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function formatTradeId(name, fallback = "") {
  const m = String(name || "").match(/(\d{2})_(\d{2})_(\d{2})_(\d{3})/);
  if (m) return `${m[1]}_${m[2]}_${m[3]}_${m[4]}`;
  return fallback || String(name || "");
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
  const base = todayStr();
  const [y, m, da] = base.split("-").map(Number);
  const d = new Date(Date.UTC(y, (m || 1) - 1, da || 1));
  const day = d.getUTCDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setUTCDate(d.getUTCDate() + diff);
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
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
    const curOcClass = classifyTrade(this.trade);
    for (const oc of ["持倉中 （OPEN）", "盈利 （WIN）", "虧損 （LOSS）", "平保 （BE）"]) {
      const opt = outcomeSel.createEl("option", { value: oc, text: oc });
      if (
        this.trade.outcome === oc ||
        (curOcClass === "open" && oc.includes("OPEN")) ||
        (curOcClass === "win" && oc.includes("WIN")) ||
        (curOcClass === "loss" && oc.includes("LOSS")) ||
        (curOcClass === "be" && oc.includes("BE"))
      ) {
        opt.selected = true;
      }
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
      "動能壓縮-內縮直破",
      "動能壓縮-外側二次",
      "動能壓縮-假破反轉",
      "動能壓縮-逆大框短打",
      "動能壓縮破位",
      "v7.0 流動性（六大形態）",
      "v7.0 流動性（真破位）",
      "v7.0 流動性（1H 經典 K）",
      "v7.0 流動性（EMA 加倉）",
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
    const vacChecks = ACTIVE_VACCINES.map((v) => {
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
        compFlag.lbl.classList.add("tos-is-locked");
      } else {
        cbComp.disabled = false;
        if (fromUser) cbComp.checked = true;
        compFlag.lbl.classList.remove("tos-is-locked");
      }
    };
    for (const x of vacChecks) x.cb.onchange = () => syncCompLock(true);
    syncCompLock(false);

    const notesWrap = contentEl.createDiv({ cls: "tos-field" });
    notesWrap.createSpan({ text: "檢討備註 (Notes)" });
    const notesInp = notesWrap.createEl("textarea");
    notesInp.rows = 3;
    notesInp.placeholder = "輸入檢討備註（儲存時自動加上 💊 前綴）";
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
          const rawNotes = notesInp.value.trim();
          fm["Notes_備註"] = rawNotes ? (rawNotes.startsWith("💊") ? rawNotes : `💊 ${rawNotes.replace(/^📌\s*/, "")}`) : "";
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

class MistakeListModal extends Modal {
  constructor(app, tag, files, view) {
    super(app);
    this.tag = tag;
    this.files = files;
    this.view = view;
  }

  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h3", { text: `💉 ${this.tag}（共 ${this.files.length} 筆違紀紀錄）` });
    const list = contentEl.createDiv({ cls: "tos-day-list" });
    for (const f of [...this.files].reverse()) {
      const row = list.createDiv({ cls: "tos-mistake-item" });
      row.classList.add("tos-modal-row", "tos-is-clickable");
      const idText = formatTradeId(f.basename, f.basename);
      const symMatch = f.basename.match(/_\d{3}_(?:範例_)?([A-Z0-9]+)$/);
      const title = symMatch ? `${idText} · ${symMatch[1]}` : f.basename;
      row.createDiv({ cls: "tos-mistake-link", text: `📄 ${title}` });
      row.onclick = () => {
        this.close();
        this.view.openNotePath(f.path);
      };
    }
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
      drcBtn.classList.add("tos-modal-btn-gap");
      drcBtn.onclick = () => {
        this.close();
        this.view.openNotePath(this.drcPath);
      };
    }

    const list = contentEl.createDiv({ cls: "tos-day-list" });
    for (const t of this.trades) {
      const row = list.createDiv({ cls: "tos-series-row" });
      row.classList.add("tos-modal-row");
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

class CardListModal extends Modal {
  constructor(app, title, items, view) {
    super(app);
    this.title = title;
    this.items = items;
    this.view = view;
  }

  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h3", { text: `${this.title}（${this.items.length}）` });
    const list = contentEl.createDiv({ cls: "tos-mini-list" });
    for (const it of this.items) {
      const row = list.createDiv({ cls: "tos-mini-row" });
      row.createSpan({ text: `📄 ${it.name}` });
      row.createSpan({ cls: "tos-muted", text: it.date || "" });
      row.onclick = () => {
        this.close();
        this.view.openNotePath(it.file.path);
      };
    }
  }
}


const DEFAULT_STRATEGIES = [
  {
    id: "reversion",
    title: "🌊 動能回流（新三大招）",
    sub: "由上而下：1D 純強動能定勢 → 4H 定三招 → 1H 慢踩 EMA50 → 5M 進場",
    pill: "中長線｜v5.0 29課",
    pillCls: "main",
    keys: ["動能回流"],
    defaultSetup: "動能回流 1",
    rule: "⛔ 原課鐵律：四分屏僅留唯一紅 EMA50（全系統刪 EMA20 與 5M 20/200）；原第三招（4H碰50但1H破50，勝率38%）已永久淘汰。",
    ladders: [
      { lbl: "標準四分屏", steps: [["1D", "純強動能定勢"], ["4H", "定新三大招"], ["1H", "慢回踩 EMA50"], ["5M", "BOS/OB/OTE 進場"]] },
    ],
    specs: [
      { k: "均線系統", v: "{red:唯一紅 EMA50}（紐約時區 **America/New_York**，OANDA 源）" },
      { k: "FX365", v: "**1D** 上月（兼看週去年）｜ **4H** 上週 ｜ **1H** 昨日 ｜ **5M** 全整合" },
      { k: "5M 雷達", v: "日／週／月三層 Pivot **純 P 軸**（{red:S/R 全關}）＋ **Weekly Open** ＋ **Killzones**" },
    ],
    checks: [
      { key: "rev_d1", tag: "D1", cls: "", title: "D1 純強動能開闊（剔包覆 K）？", txt: "**D1 純強動能開闊**：視覺三分法收極端前 1/3（剔包覆 K），前方無 D1 EMA50／月 Pivot／緊通道卡位" },
      { key: "rev_1h", tag: "否決", cls: "veto", title: "1H 慢回踩 EMA50＋未碰昨日高低？", txt: "**1H 慢回踩且禁碰昨高低**：強動能釋放後低動能慢踩 1H EMA50，回踩前未觸碰昨日高低位（0721 新規）" },
      { key: "rev_4h", tag: "共識", cls: "", title: "屬新三大招＋4H/1H 力竭表態？", txt: "**新三招＋力竭共識**：4H 屬新 1/2/3 招（禁舊三招），4H（1~2 根）與 1H 展現長影線／吞噬／OB 共識" },
      { key: "rev_5m", tag: "否決", cls: "veto", title: "5M 破結構踩 OB/OTE 且 ≥ 1:3R？", txt: "**先 TP 後 SL ≥ 1:3R**：5M 破結構回踩 OB（可切 3M）／OTE（60%~79%），{red:嚴禁縮損湊數}（亞盤假突破為核彈加分）" },
    ],
    subSetups: [
      { name: "新第一招", desc: "1H＋**4H 同步回踩** EMA50（雙時框共振，最高勝率）", keys: ["動能回流 1"] },
      { name: "新第二招", desc: "1H 回踩 EMA50，4H 維持在 **順勢側**（強單邊順勢）", keys: ["動能回流 2"] },
      { name: "新第三招", desc: "1H 回踩 EMA50，4H 在反側（逆勢，TP 鎖 **4H EMA50** 或日線結構）", keys: ["動能回流 3", "動能回流 4"] },
      { name: "原第三招", desc: "4H 碰 50 但 1H 破 50（回測勝率僅 38%，10 筆虧 6.5 筆）", keys: [], ban: true, staticKpi: "永久淘汰" },
    ],
    timeline: [
      { cls: "", head: "進場扳機", desc: "**4H / 1H** 力竭影線或吞噬 → **5M BOS/MSS** 慢回踩未測 **OB（可切 3M）** 或 **OTE 60%~79%**；亞盤高低點假突破為頂級加分" },
      { cls: "guard", head: "動態壓損（-0.5R）", desc: "達 **1:1（或 0.8R／首結構）** 立刻止損砍半壓至 {amber:-0.5R}；動能回流{red:嚴禁過早部分平倉}稀釋大 R 倍數" },
      { cls: "guard", head: "三階移動鎖利", desc: "觸首個 **Pivot** 推 **BE** → 沿 **1H EMA50** 移損 → 大浮盈緊追 **1H 結構前低／高**讓利潤奔跑" },
      { cls: "exit", head: "8 小時時間止損", desc: "進場後橫盤滿 **8 小時（8 根 1H）** 無動能，或 OB 屢觸不彈 → 主動平倉離場（0724 覆盤）" },
    ],
    links: [
      { label: "📖 29 課最新定案", path: "Allen/交易倫_交易清單/29_動能回流_最新更新（整理）.md" },
      { label: "📘 v5_day2 完整版", path: "Allen/Allen_正課/v5.0/v5.0_day2_動能回流（完整版）（整理）.md" },
      { label: "⚡ 0721 新規", path: "Allen/回放《直播交易》+ 《交易解剖》/2026 第三季度/《交易直播》0721 - 新規則 - 動能回流 & 動能壓縮破壞(整理).md" },
      { label: "💎 0724 A+ 覆盤", path: "Allen/回放《直播交易》+ 《交易解剖》/2026 第三季度/《交易解剖》0724 - A+ 交易(整理).md" },
    ],
  },
  {
    id: "squeeze",
    title: "⚡ 動能壓縮破位（5 時框）",
    sub: "由下而上：入場框找窄箱 → 第 1/2 框驗趨勢 → 第 3/4 框定出場",
    pill: "短線｜獨立工作區",
    pillCls: "sub",
    keys: ["動能壓縮"],
    defaultSetup: "動能壓縮破位",
    rule: "⚠️ 原課紅線：必與動能回流獨立工作區與獨立帳戶隔離；98% 人禁用 1M；嚴守日連虧 3 / 週 5 / 月 10 強制停盤（平保不算）。",
    ladders: [
      { lbl: "5M 起步", steps: [["入場", "5M"], ["第 1/2 框", "15M · 1H"], ["第 3/4 框", "4H · 1D"]] },
      { lbl: "15M 起步", steps: [["入場", "15M"], ["第 1/2 框", "1H · 4H"], ["第 3/4 框", "1D · 1W"]] },
    ],
    specs: [
      { k: "獨立四均線", v: "黑 **8EMA** · 藍 **21EMA** · {red:紅 50EMA} · 青 **200SMA**" },
      { k: "排列鐵律", v: "入場與第 1/2 時框須 **8 / 21 EMA 順排無交叉**、緊貼 **8EMA**（剛由 **21EMA** 推出最強）" },
      { k: "量測工具", v: "鎖利斐波刻度 **0 / 0.25 / 0.6 / 0.75 / 1.25**；按住 **Shift** 鍵拉計 K 線數" },
    ],
    checks: [
      { key: "sq_path", tag: "0721", cls: "bonus", title: "符合 0721 三大合法路徑之一？", txt: "**0721 三大路徑擇一**：① 昨高低內壓縮直破（最高勝算）② 外側壓縮 3~5 根再破 ③ 假破回內壓縮反轉單（可抓 1:4）" },
      { key: "sq_box", tag: "蓄力", cls: "", title: "15～100 根窄箱＋≥3 觸＋8/21 順排？", txt: "**15～100 根 K** 水平密集（Shift 計數）且 ≥ **3 次**觸碰；三時框 **8/21 EMA** 順排無交叉且不遠離 8EMA" },
      { key: "sq_brk", tag: "否決", cls: "veto", title: "撕裂最長影線／收盤掛 Limit？", txt: "**有效破位確認**：大實體徹底超越**最長影線**（原版市價進、收 Pinbar 秒平；0721 升級等收盤於結構處掛 Limit）" },
      { key: "sq_obs", tag: "否決", cls: "veto", title: "進場後半～1h 無數據＋大框空間夠？", txt: "**數據與障礙**：進場後 **0.5～1 小時**無大數據（美指等 **09:30** 後）；避開遠離 8EMA 貼 4H 200EMA；逆大框鎖 OB ≥ {green:1:2R}" },
    ],
    subSetups: [
      { name: "① 內縮直破昨高低", desc: "昨日高低位內窄幅壓縮後，強動能直接突破（**0721 最高勝算**）", keys: ["動能壓縮-內縮直破", "動能壓縮破位"] },
      { name: "② 外側二次壓縮", desc: "衝出昨日高低位外側後，形成 **3～5 根**以上壓縮再破位", keys: ["動能壓縮-外側二次"] },
      { name: "③ 假破回內反轉", desc: "衝破昨日高低後強動能跌回內部壓縮，第 1 框有 8/21 可抓 **1:4**", keys: ["動能壓縮-假破反轉"] },
      { name: "逆大框短打", desc: "第 3/4 時框均線反向，止盈鎖死最近 **OB（≥ 1:2R）**", keys: ["動能壓縮-逆大框短打"] },
      { name: "純內部震盪", desc: "全程卡在昨日高低位內未破出，或遠離 8EMA 貼 4H 200EMA", keys: [], ban: true, staticKpi: "100% 跳過" },
    ],
    timeline: [
      { cls: "", head: "4 倍手數與 0721 掛單", desc: "下 **0.04 / 0.4 / 4 手**等 4 的倍數；0721 等突破 K 收盤於結構掛 Limit，逾 **2 根 K** 或先觸 **1:1.2** → {red:立即撤單}；市價進若收 Pinbar 秒平" },
      { cls: "guard", head: "+1.2R 零風險點", desc: "未達 1:1.2 前不隨便減險（0724）；觸 {green:+1.2R} 平倉 **25%**（鎖 {green:+0.3R}）並移損至破位前高低位" },
      { cls: "guard", head: "4R 斐波分段鎖利", desc: "**< 4R** 依斐波鎖 25%（超長 K 鎖中點 40%~50%）；{green:> 4R} 鎖 **75%** 或清倉；大起飛改跟 **M15 EMA21**" },
      { cls: "exit", head: "不過夜與停盤紅線", desc: "**1M / 5M** {red:嚴禁過夜}（AXI 須持滿 3 分鐘）；嚴守 **日連虧 3 / 週 5 / 月 10** 強制停盤（平保不算）" },
    ],
    links: [
      { label: "⚡ v5_day3 壓縮破位", path: "Allen/Allen_正課/v5.0/v5.0_day3_動能壓縮破位（整理）.md" },
      { label: "🔥 0721 三大路徑", path: "Allen/回放《直播交易》+ 《交易解剖》/2026 第三季度/《交易直播》0721 - 新規則 - 動能回流 & 動能壓縮破壞(整理).md" },
      { label: "💎 0724 1:1.2 紀律", path: "Allen/回放《直播交易》+ 《交易解剖》/2026 第三季度/《交易解剖》0724 - A+ 交易(整理).md" },
    ],
  },
  {
    id: "v7",
    title: "💧 v7.0 流動性系統",
    sub: "純淨價格行為：D1/4H 外部區間 → 1H/30M Order Flow → 外側六形態或 1H 經典 K",
    pill: "純價格行為｜百單試煉",
    pillCls: "alt",
    keys: ["流動性"],
    defaultSetup: "v7.0 流動性（六大形態）",
    rule: "📌 原課鐵律：純淨圖表無 EMA50（僅穩盈個人帳加倉用 10/20 EMA）；永遠在流動性外側出手禁中軸；嚴禁只看 PDH/PDL 或拿週線定日內偏向。",
    ladders: [
      { lbl: "標準雙時框", steps: [["外部區間", "D1 兩點＋PMH/PDH"], ["訂單流", "1H Order Flow"], ["右側進場", "15M/5M（簡化 1H 經典 K）"]] },
      { lbl: "日內等價", steps: [["外部區間", "4H"], ["訂單流", "30M Order Flow"], ["右側進場", "5M（加倉首選 15M）"]] },
    ],
    specs: [
      { k: "圖表規格", v: "**純淨價格行為（無 EMA50）**；不看新聞數據，專注內外部流動性結構與三大警報器" },
      { k: "區間與容錯", v: "D1 畫現價上下兩點＋**PMH/PML、PDH/PDL**；內部流動性**框選整個容錯區塊**（非單線）" },
      { k: "高階加倉", v: "**10 / 20 EMA** 僅限穩盈個人帳（首選 15M）；自營機構考核{red:嚴禁加倉}（判單邊押注）" },
    ],
    checks: [
      { key: "v7_range", tag: "區間", cls: "", title: "D1 外部區間＋1H Order Flow 對齊？", txt: "**雙時框定偏向**：D1 外部區間＋1H Order Flow（或 4H+30M）單一偏向禁雙刷；{red:禁單看 PDH/PDL 或拿週線定偏向}" },
      { key: "v7_outer", tag: "否決", cls: "veto", title: "位於流動性外側（非箱體中軸）？", txt: "**外側黃金法則**：價格已觸及外部／內部流動性或 PDH/PDL **外側**，絕不在震盪箱體中軸內耗" },
      { key: "v7_pat", tag: "形態", cls: "", title: "掃蕩收回（六形態/1H經典K）或真破？", txt: "**右側確認（不接飛刀）**：掃蕩後明確收盤拉回區間（**六大微觀形態**或 **1H Pin Bar／吞噬／夜星**）或大實體真破位" },
      { key: "v7_rr", tag: "否決", cls: "veto", title: "外側止損反推入場 ≥ 1:2R？", txt: "**先定損與目標反推入場**：結構外側留充足呼吸空間，至對側未測流動性至少 {green:≥ 1:2R}（安全損門檻 **1:1.3R**）" },
    ],
    subSetups: [
      { name: "六大微觀形態", desc: "U 轉 / QM / W 掃 / 頭肩雙掃 / **Allen 最愛 PO3** / 橫盤壓縮（回踩 ≤50%）", keys: ["v7.0 流動性（六大形態）"] },
      { name: "大實體真破位", desc: "單根強動能大實體衝出邊界收線確認，順破位看下個未測流動性池", keys: ["v7.0 流動性（真破位）"] },
      { name: "1H 經典 K 簡化", desc: "看不清 5M 六形態時直退 **1H Pin Bar／吞噬／夜星**（止損略大）", keys: ["v7.0 流動性（1H 經典 K）", "流動性 SBL / 1H 簡化"] },
      { name: "高階 EMA 加倉", desc: "僅穩盈個人帳：底倉保本後「壓縮→收盤破位」獨立 **1:2R**，**10/20 交叉全平**", keys: ["v7.0 流動性（EMA 加倉）"] },
      { name: "中軸 / 單看 PDH", desc: "箱體中軸內耗、只看 PDH/PDL 自製盲點、或被掃超極值原地重進", keys: [], ban: true, staticKpi: "嚴格禁止" },
    ],
    timeline: [
      { cls: "", head: "反推入場＆止損留白", desc: "先定外側止損（留充足呼吸空間防甩尾）與對側流動性目標，反推 {green:≥ 1:2R} 入場；安全損達 **1:1.3R** 不切激進損；被掃不原地重進" },
      { cls: "guard", head: "動態保本與分批", desc: "飛離成本區或遇 PMH/PML 阻礙／反側掃蕩不創新高 → **分批落袋或推 BE**（防急推洗出可先減半倉）" },
      { cls: "guard", head: "職業 EMA 加倉分支", desc: "僅穩盈個人帳（首選 15M）：每筆加倉視**獨立交易（初設 1:2R）**，止損移至 **20EMA 外**，**10/20 EMA 交叉全平**" },
      { cls: "exit", head: "百筆小真倉試煉", desc: "固定風險（如 **1%**）用**小真倉**完成 **100 筆**實盤重塑機率大腦（{red:禁模擬／重播充數}），滿百筆再做 EV 分級" },
    ],
    links: [
      { label: "💧 MOC_AL_v7.0", path: "Allen/Allen_正課/v7.0/MOC_AL_v7.0.md" },
      { label: "🧭 Day1 內外部流動性", path: "Allen/Allen_正課/v7.0/v7.0_day1_內部 & 外部流動性（整理）.md" },
      { label: "🎯 Day3 六形態與加倉", path: "Allen/Allen_正課/v7.0/v7.0_day3_交易型態 & 加倉系統（整理）.md" },
      { label: "📖 Day5 1H 簡化版", path: "Allen/Allen_正課/v7.0/v7.0_day5_流動性簡化（整理）.md" },
    ],
  },
];

let ACTIVE_STRATEGIES = DEFAULT_STRATEGIES;
DEFAULT_CONFIG.strategies = DEFAULT_STRATEGIES;

class TradingOSView extends ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.clockTimer = null;
    this.intelAutoTimer = null;
    this.activeTab = "ops";
    this._prevTab = "ops";
    this.statsRange = "all";
    this.statsLeftTab = "setup";
    this.statsRightTab = "grade";
    this.ledgerView = "all";
    this.ledgerSymbol = "ALL";
    this.ledgerDisplayMode = "table";
    this.cachedStats = null;
    const now = new Date();
    this.calYear = now.getFullYear();
    this.calMonth = now.getMonth();
    this.filterState = {};
    this.showAllVaccines = false;
    this.calcState = Object.assign({}, DEFAULT_SETTINGS, plugin.settings || {});
    this.saveTimer = null;
    this.lawChecks = {};
    this.activeStrategyId = "reversion";
    this.strategyChecks = {};
    const savedCal = Array.isArray(plugin.settings?.calCacheData) ? plugin.settings.calCacheData : [];
    const savedCalAt = Number(plugin.settings?.calCacheAt || 0);
    this.intelState = {
      loading: false,
      lastCalAt: savedCalAt,
      lastMktAt: 0,
      lastLiveAt: 0,
      calendar: savedCal,
      markets: [],
      btcMarket: null,
      calError: "",
      calNotice: "",
      calSource: "",
      mktError: "",
      showMedium: false,
      showPast: false,
      showBtc: false,
      autoSync: true,
      attempted: false,
    };
    this.intelDomRefs = new Map();
    this.intelSyncTimeEl = null;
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
    this.intelAutoTimer = window.setInterval(() => this.tickIntelAutoSync(), 60 * 1000);
  }

  async onClose() {
    if (this.clockTimer) {
      window.clearInterval(this.clockTimer);
      this.clockTimer = null;
    }
    if (this.intelAutoTimer) {
      window.clearInterval(this.intelAutoTimer);
      this.intelAutoTimer = null;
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

    for (const s of ACTIVE_SERIES) {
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

    // 2. HW 與 PB 統計與清單
    let hwCount = 0;
    let pbCount = 0;
    const hwList = [];
    const pbList = [];
    for (const f of allFiles) {
      const inHw = f.path.startsWith(HW_DIR + "/");
      const inPb = f.path.startsWith(PB_DIR + "/");
      if (!inHw && !inPb) continue;
      if (f.name.toUpperCase().includes("README")) continue;
      const fm = this.getFm(f);
      const isExample = f.name.includes("範例") || String(fm.status).toLowerCase() === "example";
      const item = {
        file: f,
        name: f.basename,
        date: String(fm.date || fm.date_occurred || fm.created || "").slice(0, 10) || "-",
        symbol: String(fm.symbol || fm["商品_Symbol"] || "").replace(/^.*:/, "") || "-",
        timeframe: String(fm.timeframe || ""),
        concept: String(fm.concept || ""),
        strategy: String(fm.strategy || ""),
        direction: String(fm.direction || ""),
        session: String(fm.session || ""),
        rr: Number(fm.max_rr || 0),
        isExample,
      };
      if (inPb && (fm.type === "playbook" || f.name.toUpperCase().startsWith("PB-"))) {
        if (!isExample) pbCount += 1;
        pbList.push(item);
      } else if (inHw && (fm.type === "chart-homework" || f.name.toUpperCase().startsWith("HW-"))) {
        if (!isExample) hwCount += 1;
        hwList.push(item);
      }
    }
    hwList.sort((a, b) => (a.isExample !== b.isExample ? (a.isExample ? 1 : -1) : b.name.localeCompare(a.name)));
    pbList.sort((a, b) => (a.isExample !== b.isExample ? (a.isExample ? 1 : -1) : b.name.localeCompare(a.name)));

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
        if (!mistakeCounts[et]) mistakeCounts[et] = { count: 0, lastFile: f, files: [] };
        mistakeCounts[et].count += 1;
        mistakeCounts[et].lastFile = f;
        mistakeCounts[et].files.push(f);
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
      hwList,
      pbList,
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

  getTemplateFile(name) {
    for (const dir of [TEMPLATE_DIR, "System/Templates"]) {
      const f = this.app.vault.getAbstractFileByPath(`${dir}/${name}`);
      if (f instanceof TFile) return f;
    }
    return null;
  }

  async createCard(kind, opts = {}) {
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
      const tpl = this.getTemplateFile("模板_看圖作業卡.md");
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
      const tpl = this.getTemplateFile("模板_A+Playbook截圖卡.md");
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
      const sym = String(opts.symbol || this.calcState.symbol || "XAUUSD").trim().toUpperCase() || "XAUUSD";
      const market = SYMBOL_MARKET_MAP[sym] || "COMMODITIES";
      targetPath = `${TRADE_DIR}/${code}_${sym}.md`;
      const nowTime = nowDateTimeStr();
      const curSession = detectSessionLabel();
      const riskUsd = this.calcState.balance * (this.calcState.riskPct / 100);
      const denom = this.calcState.slPips * this.calcState.pipVal;
      const calcLots = opts.lots != null ? Number(Number(opts.lots).toFixed(2)) : (denom > 0 ? Number((riskUsd / denom).toFixed(2)) : 0);
      const curStrat = ACTIVE_STRATEGIES.find((x) => x.id === this.activeStrategyId) || ACTIVE_STRATEGIES[0];
      const defaultSetup = opts.setup || curStrat?.defaultSetup || "動能回流 1";
      const tpl = this.getTemplateFile("模板_單筆交易日誌.md");
      if (tpl instanceof TFile) {
        content = (await this.app.vault.read(tpl))
          .replace(/YY_MM_DD_###/g, `${code}_${sym}`)
          .replace(/商品_Symbol:\s*[^\r\n]*/, `商品_Symbol: ${sym}`)
          .replace(/市場_Market:\s*[^\r\n]*/, `市場_Market: ${market}`)
          .replace(/交易策略_Setup:\s*[^\r\n]*/, `交易策略_Setup: ${defaultSetup}`)
          .replace(/開倉時間_Open_Trade:\s*[^\r\n]*/, `開倉時間_Open_Trade: ${nowTime}`)
          .replace(/交易時段_Session:\s*[^\r\n]*/, `交易時段_Session: ${curSession}`)
          .replace(/帳戶餘額_Account_Balance:\s*[^\r\n]*/, `帳戶餘額_Account_Balance: ${this.calcState.balance}`)
          .replace(/風險_Risk_Pct:\s*[^\r\n]*/, `風險_Risk_Pct: ${this.calcState.riskPct}`)
          .replace(/Lot_Size:\s*[^\r\n]*/, `Lot_Size: ${calcLots}`);
      } else {
        content = `---\ntype: trade-log\nstatus: open\n商品_Symbol: ${sym}\n市場_Market: ${market}\n交易策略_Setup: ${defaultSetup}\n交易時段_Session: ${curSession}\n開倉時間_Open_Trade: ${nowTime}\nLot_Size: ${calcLots}\n風險_Risk_Pct: ${this.calcState.riskPct}\n帳戶餘額_Account_Balance: ${this.calcState.balance}\n---\n# ${code}\n`;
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
      const tpl = this.getTemplateFile("模板_每日成績單_DRC.md");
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

  getNyClockMeta() {
    const now = new Date();
    const ny = getNyParts(now);
    const isDST = ny.tzName === "EDT";
    const mins = ny.hour * 60 + ny.minute;
    const isWeekendClosed =
      ny.weekday === "Sat" ||
      (ny.weekday === "Fri" && mins >= 17 * 60) ||
      (ny.weekday === "Sun" && mins < 17 * 60);

    let activeKz = "非 Killzone（觀望／等結構）";
    let inKz = false;
    if (isWeekendClosed) activeKz = "週末休市";
    else if (mins >= 19 * 60 && mins < 23 * 60) {
      activeKz = "🌏 亞盤 Killzone (19:00–23:00 NY)";
      inKz = true;
    } else if (mins >= 1 * 60 && mins < 5 * 60) {
      activeKz = "🇬🇧 倫敦盤 Killzone (01:00–05:00 NY)";
      inKz = true;
    } else if (mins >= 9 * 60 + 30 && mins < 11 * 60) {
      activeKz = "🇺🇸 美股開盤 Killzone (09:30–11:00 NY)";
      inKz = true;
    }

    const weekdayTips = [];
    if (ny.weekday === "Mon" || ny.weekday === "Tue") {
      weekdayTips.push("📌 週一／二規則：收開盤跳空無視（0918/1030/1103）");
    }
    if (ny.weekday === "Fri") {
      weekdayTips.push("🏖️ 週五避險提醒：盡量於收盤前平倉，不持倉過週末賭跳空");
    }
    if (!isDST) {
      weekdayTips.push("❄️ 冬令時間 (EST)：美股開盤延後 1 小時（台北 22:30）");
    } else {
      weekdayTips.push("☀️ 夏令時間 (EDT)：美股開盤（台北 21:30）");
    }

    return { now, ny, isDST, mins, isWeekendClosed, activeKz, inKz, weekdayTips };
  }

  async fetchTvCalendarEvents() {
    const now = new Date();
    const fromIso = new Date(now.getTime() - 4 * 86400000).toISOString().slice(0, 10) + "T00:00:00.000Z";
    const toIso = new Date(now.getTime() + 10 * 86400000).toISOString().slice(0, 10) + "T23:59:59.000Z";
    const url = `https://economic-calendar.tradingview.com/events?from=${encodeURIComponent(fromIso)}&to=${encodeURIComponent(toIso)}&countries=US,EU,GB,JP,AU,CA,CH,NZ`;
    const resp = await requestUrl({
      url,
      method: "GET",
      headers: {
        "Origin": "https://www.tradingview.com",
        "Referer": "https://www.tradingview.com/",
        "Accept": "application/json",
      },
    });
    const list = Array.isArray(resp.json?.result) ? resp.json.result : (Array.isArray(resp.json) ? resp.json : []);
    return list.map((it) => {
      const unit = it.unit ? String(it.unit) : "";
      const fmtNum = (v) => (v == null || v === "") ? "" : `${v}${unit}`;
      return {
        title: it.title || "",
        country: it.currency || "",
        tsMs: Date.parse(it.date),
        impact: Number(it.importance) >= 1 ? "High" : Number(it.importance) === 0 ? "Medium" : "Low",
        actual: fmtNum(it.actual),
        forecast: fmtNum(it.forecast) || "-",
        previous: fmtNum(it.previous) || "-",
      };
    });
  }

  async fetchCalendarData() {
    // 方案 A：TradingView Economic Calendar 為主源（原生含公布值 actual、免 Key、無 429）＋ ForexFactory JSON 備援
    let sourceItems = [];
    let sourceName = "";
    try {
      const tvList = await this.fetchTvCalendarEvents();
      if (Array.isArray(tvList) && tvList.length) {
        sourceItems = tvList.map((t) => ({ ...t, actual: t.actual || "-" }));
        sourceName = "TradingView";
      }
    } catch (_) {
      sourceItems = [];
    }

    if (!sourceItems.length) {
      const ffUrl = "https://nfs.faireconomy.media/ff_calendar_thisweek.json";
      const ffResp = await requestUrl({
        url: ffUrl,
        method: "GET",
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
          "Accept": "application/json",
        },
      });
      const raw = Array.isArray(ffResp?.json) ? ffResp.json : [];
      sourceItems = raw.map((e) => ({
        title: e.title || "",
        country: e.country || "",
        impact: e.impact || "",
        forecast: e.forecast || "-",
        previous: e.previous || "-",
        actual: e.actual || "-",
        tsMs: Date.parse(e.date),
      }));
      if (sourceItems.length) sourceName = "ForexFactory 備援";
    }

    if (!sourceItems.length) throw new Error("日曆來源暫時無回應，請稍後刷新或點右上角開啟 ForexFactory 原站");
    this.intelState.calSource = sourceName;

    const fmtTw = (ms) => {
      const parts = new Intl.DateTimeFormat("zh-TW", {
        timeZone: "Asia/Taipei",
        month: "2-digit",
        day: "2-digit",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      }).formatToParts(new Date(ms));
      const g = (k) => parts.find((p) => p.type === k)?.value || "";
      const wd = g("weekday").replace("週", "");
      return `${g("month")}/${g("day")} (${wd}) ${g("hour")}:${g("minute")}`;
    };

    const fmtNy = (ms) => {
      const parts = new Intl.DateTimeFormat("zh-TW", {
        timeZone: "America/New_York",
        month: "2-digit",
        day: "2-digit",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      }).formatToParts(new Date(ms));
      const g = (k) => parts.find((p) => p.type === k)?.value || "";
      const wd = g("weekday").replace("週", "");
      return `${g("month")}/${g("day")} (${wd}) ${g("hour")}:${g("minute")}`;
    };

    return sourceItems
      .filter((e) => INTEL_CURRENCIES.has(e.country) && (e.impact === "High" || e.impact === "Medium"))
      .map((e) => {
        const tsMs = e.tsMs;
        const nyP = getNyParts(new Date(tsMs));
        const cls = classifyCalendarEvent(e.title, e.impact);
        const rawTitle = e.title || "";
        return {
          title: rawTitle,
          zhTitle: translateCalendarTitle(rawTitle),
          country: e.country || "",
          ccyBadge: INTEL_CCY_BADGE[e.country] || e.country || "",
          impact: e.impact || "",
          actual: e.actual || "-",
          forecast: e.forecast || "-",
          previous: e.previous || "-",
          tsMs,
          nyDateStr: nyP.dateStr,
          nyTimeText: fmtNy(tsMs),
          twTimeText: fmtTw(tsMs),
          ...cls,
        };
      })
      .sort((a, b) => a.tsMs - b.tsMs);
  }

  async fetchOneMarket(spec) {
    const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(spec.ticker)}?interval=1h&range=10d`;
    const resp = await requestUrl({ url, method: "GET" });
    const result = resp.json?.chart?.result?.[0];
    if (!result) throw new Error(`${spec.symbol} 無回傳資料`);

    const meta = result.meta || {};
    const timestamps = result.timestamp || [];
    const quote = result.indicators?.quote?.[0] || {};
    const highs = quote.high || [];
    const lows = quote.low || [];
    const closes = quote.close || [];

    const dayBuckets = new Map();
    const asianBars = [];
    for (let i = 0; i < timestamps.length; i++) {
      const h = highs[i];
      const l = lows[i];
      const c = closes[i];
      if (h == null || l == null) continue;
      const tsSec = timestamps[i];
      const dKey = getForexTradingDayKey(tsSec);
      if (!dayBuckets.has(dKey)) dayBuckets.set(dKey, { high: h, low: l, close: c });
      else {
        const b = dayBuckets.get(dKey);
        if (h > b.high) b.high = h;
        if (l < b.low) b.low = l;
        if (c != null) b.close = c;
      }
      const ny = getNyParts(new Date(tsSec * 1000));
      if (ny.hour >= 19 && ny.hour < 23) {
        asianBars.push({ dKey, high: h, low: l });
      }
    }

    const sortedDays = Array.from(dayBuckets.keys()).sort();
    const todayKey = sortedDays[sortedDays.length - 1];
    const yestKey = sortedDays.length >= 2 ? sortedDays[sortedDays.length - 2] : null;
    const todayB = todayKey ? dayBuckets.get(todayKey) : null;
    const yestB = yestKey ? dayBuckets.get(yestKey) : null;

    // 亞盤高低位：取最新交易日的亞盤 19:00-23:00 NY
    const latestAsian = asianBars.filter((x) => x.dKey === todayKey);
    const fallbackAsian = latestAsian.length ? latestAsian : asianBars.slice(-4);
    const asianH = fallbackAsian.length ? Math.max(...fallbackAsian.map((x) => x.high)) : null;
    const asianL = fallbackAsian.length ? Math.min(...fallbackAsian.map((x) => x.low)) : null;

    // 上週高低位（取最近 5 個已完成交易日近似週區間，扣除今日）
    const prevWeekDays = sortedDays.slice(Math.max(0, sortedDays.length - 6), Math.max(0, sortedDays.length - 1));
    const pwh = prevWeekDays.length ? Math.max(...prevWeekDays.map((k) => dayBuckets.get(k).high)) : null;
    const pwl = prevWeekDays.length ? Math.min(...prevWeekDays.map((k) => dayBuckets.get(k).low)) : null;

    const price = Number(meta.regularMarketPrice ?? todayB?.close ?? 0);
    const prevClose = Number(yestB?.close ?? meta.chartPreviousClose ?? price);
    const chgPct = prevClose > 0 ? ((price - prevClose) / prevClose) * 100 : 0;

    const pdh = yestB ? yestB.high : null;
    const pdl = yestB ? yestB.low : null;
    const touchedPDH = Boolean(todayB && pdh != null && todayB.high >= pdh);
    const touchedPDL = Boolean(todayB && pdl != null && todayB.low <= pdl);

    return {
      ...spec,
      price,
      chgPct,
      pdh,
      pdl,
      touchedPDH,
      touchedPDL,
      asianH,
      asianL,
      pwh,
      pwl,
    };
  }

  async fetchTvRealtimeQuotes() {
    const specs = this.intelState.showBtc ? [...INTEL_SYMBOL_MAP, INTEL_BTC_SPEC] : INTEL_SYMBOL_MAP;
    const tickers = specs.map((s) => s.tvTicker).filter(Boolean);
    const out = new Map();
    if (!tickers.length) return out;
    const resp = await requestUrl({
      url: "https://scanner.tradingview.com/global/scan",
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        symbols: { tickers, query: { types: [] } },
        columns: ["name", "close", "change", "high", "low"],
      }),
    });
    const rows = resp.json?.data || [];
    for (const row of rows) {
      const d = row.d || [];
      if (d.length >= 5 && d[1] != null) {
        out.set(row.s, {
          price: Number(d[1]),
          chgPct: Number(d[2] ?? 0),
          high: d[3] != null ? Number(d[3]) : null,
          low: d[4] != null ? Number(d[4]) : null,
        });
      }
    }
    return out;
  }

  async tickIntelAutoSync() {
    if (this.activeTab !== "intel" || !this.intelState.autoSync || this.intelState.loading) return;
    if (typeof document !== "undefined" && document.hidden) return;
    const meta = this.getNyClockMeta();
    if (meta.isWeekendClosed && !this.intelState.showBtc) return;
    if (!this.intelState.markets.length) return;

    try {
      const tvMap = await this.fetchTvRealtimeQuotes();
      if (!tvMap || !tvMap.size) return;
      this.intelState.lastLiveAt = Date.now();
      const targets = [...this.intelState.markets, ...(this.intelState.btcMarket ? [this.intelState.btcMarket] : [])];
      for (const m of targets) {
        const live = m.tvTicker ? tvMap.get(m.tvTicker) : null;
        if (!live) continue;
        m.price = live.price;
        m.chgPct = live.chgPct;
        m.isLiveOanda = true;
        if (!m.isFuturesStruct) {
          if (m.pdh != null && live.high != null && live.high >= m.pdh) m.touchedPDH = true;
          if (m.pdl != null && live.low != null && live.low <= m.pdl) m.touchedPDL = true;
        }
        // 局部無閃爍 DOM 更新
        const refs = this.intelDomRefs.get(m.symbol);
        if (refs) {
          const f = (v) => (v != null ? Number(v).toFixed(m.dec) : "-");
          if (refs.priceEl) refs.priceEl.textContent = f(m.price);
          if (refs.chgEl) {
            refs.chgEl.className = `tos-pill ${m.chgPct >= 0 ? "ok" : "warn"}`;
            refs.chgEl.textContent = `${m.chgPct >= 0 ? "+" : ""}${m.chgPct.toFixed(2)}%`;
          }
          if (refs.touchEl) {
            if (m.touchedPDH || m.touchedPDL) {
              const flags = [m.touchedPDH ? "破PDH" : "", m.touchedPDL ? "破PDL" : ""].filter(Boolean).join(" & ");
              refs.touchEl.className = "tos-pill warn";
              refs.touchEl.textContent = `🔴 今日已觸碰 (${flags})`;
            } else {
              refs.touchEl.className = "tos-pill ok";
              refs.touchEl.textContent = "🟢 尚未觸碰 PDH/L";
            }
          }
        }
      }
      if (this.intelSyncTimeEl && this.intelSyncTimeEl.isConnected) {
        const t = new Date(this.intelState.lastLiveAt).toLocaleTimeString("zh-TW", { hour12: false });
        this.intelSyncTimeEl.textContent = `最後更新：${t}`;
      }
    } catch (_e) {
      // 靜默忽略單次背景輪詢失敗，不打擾使用者
    }
  }

  async ensureIntelData(force = false) {
    if (this.intelState.loading) return;
    const now = Date.now();
    const needCal = force || !this.intelState.calendar.length || now - this.intelState.lastCalAt > 30 * 60 * 1000;
    const needMkt = force || !this.intelState.markets.length || now - this.intelState.lastMktAt > 5 * 60 * 1000;
    const needBtc = this.intelState.showBtc && (force || !this.intelState.btcMarket || now - this.intelState.lastMktAt > 5 * 60 * 1000);
    const needLive = force || !this.intelState.markets.length || (this.intelState.showBtc && !this.intelState.btcMarket) || now - this.intelState.lastLiveAt > 30 * 1000;
    if (!needCal && !needMkt && !needBtc && !needLive) return;

    this.intelState.loading = true;
    this.intelState.attempted = true;
    try {
      const tasks = [];
      let tvMap = null;

      if (needCal) {
        tasks.push(
          this.fetchCalendarData()
            .then(async (cal) => {
              this.intelState.calendar = cal;
              this.intelState.lastCalAt = Date.now();
              this.intelState.calError = "";
              this.intelState.calNotice = "";
              if (this.plugin?.saveSettings) {
                await this.plugin.saveSettings({
                  ...this.plugin.settings,
                  calCacheAt: this.intelState.lastCalAt,
                  calCacheData: cal,
                });
              }
            })
            .catch((e) => {
              const msg = String(e?.message || e);
              if (this.intelState.calendar.length) {
                // 已有本地持久化快取時，遇到 429 不清空畫面，溫和提示即可
                this.intelState.calError = "";
                this.intelState.calNotice = msg.includes("429")
                  ? "⏳ ForexFactory 暫時限流 (429)，目前顯示本地快取日曆"
                  : `⏳ 日曆更新暫緩，目前顯示本地快取`;
              } else {
                this.intelState.calError = msg.includes("429")
                  ? "ForexFactory 請求過於頻繁 (429 限流)，請靜待數分鐘後再點刷新"
                  : msg;
              }
            })
        );
      }
      if (needLive) {
        tasks.push(
          this.fetchTvRealtimeQuotes()
            .then((m) => {
              tvMap = m;
              this.intelState.lastLiveAt = Date.now();
            })
            .catch(() => {
              tvMap = null;
            })
        );
      }
      if (needMkt) {
        tasks.push(
          Promise.allSettled(INTEL_SYMBOL_MAP.map((s) => this.fetchOneMarket(s)))
            .then((resList) => {
              const okList = resList.filter((r) => r.status === "fulfilled").map((r) => r.value);
              if (okList.length) {
                this.intelState.markets = okList;
                this.intelState.lastMktAt = Date.now();
                this.intelState.mktError = "";
              } else {
                this.intelState.mktError = "報價來源暫時無回應";
              }
            })
        );
      }
      if (needBtc) {
        tasks.push(
          this.fetchOneMarket(INTEL_BTC_SPEC)
            .then((bm) => {
              this.intelState.btcMarket = bm;
            })
            .catch(() => {})
        );
      }
      await Promise.all(tasks);

      // 將 0 延遲即時報價合併入 markets（含選配 BTC）
      if (tvMap && tvMap.size) {
        const targets = [...this.intelState.markets, ...(this.intelState.btcMarket ? [this.intelState.btcMarket] : [])];
        for (const m of targets) {
          const live = m.tvTicker ? tvMap.get(m.tvTicker) : null;
          if (live) {
            m.price = live.price;
            m.chgPct = live.chgPct;
            m.isLiveOanda = true;
            if (!m.isFuturesStruct) {
              if (m.pdh != null && live.high != null && live.high >= m.pdh) m.touchedPDH = true;
              if (m.pdl != null && live.low != null && live.low <= m.pdl) m.touchedPDL = true;
            }
          }
        }
      }
    } finally {
      this.intelState.loading = false;
    }
  }

  renderIntelBanner(wrap) {
    const host = wrap.createDiv({ cls: "tos-intel-banner-host" });
    const paint = () => {
      host.empty();
      const meta = this.getNyClockMeta();
      const todayNy = meta.ny.dateStr;
      const nowMs = Date.now();
      const todayHighs = this.intelState.calendar.filter(
        (e) => e.nyDateStr === todayNy && e.impact === "High"
      );
      const hasBan = todayHighs.some((e) => e.level === "ban");

      const banner = host.createDiv({
        cls: `tos-intel-banner ${hasBan ? "is-ban" : todayHighs.length ? "is-warn" : "is-ok"}`,
      });
      const left = banner.createDiv({ cls: "tos-intel-banner-left" });
      if (!this.intelState.calendar.length && this.intelState.loading) {
        left.createSpan({ text: "📡 正在同步今日紅標避雷日曆..." });
      } else if (todayHighs.length) {
        const nextEv = todayHighs.find((e) => e.tsMs > nowMs - 15 * 60 * 1000) || todayHighs[0];
        const cd = formatCountdown(nextEv.tsMs, nowMs);
        const labelTitle = nextEv.zhTitle && nextEv.zhTitle !== nextEv.title ? `${nextEv.zhTitle} (${nextEv.title})` : nextEv.title;
        left.createSpan({
          text: `${nextEv.tag}｜今日 ${todayHighs.length} 筆紅標：${nextEv.ccyBadge || nextEv.country} ${labelTitle}（台北 ${nextEv.twTimeText.slice(6)} · ${cd.text}）`,
        });
      } else if (this.intelState.calError) {
        left.createSpan({ text: `⚠️ 紅標日曆離線（${this.intelState.calError}）` });
      } else {
        left.createSpan({ text: "🟢 今日無 USD/EUR/GBP/JPY 紅標數據｜環境乾淨可依 0721 執行" });
      }

      if (meta.weekdayTips.length) {
        left.createSpan({ cls: "tos-intel-banner-tip", text: meta.weekdayTips[0] });
      }
    };

    paint();
    if (!this.intelState.calendar.length && !this.intelState.loading) {
      this.ensureIntelData(false).then(() => {
        if (this.activeTab === "ops" && host.isConnected) paint();
      });
    }
  }

  copyIntelBriefing() {
    const meta = this.getNyClockMeta();
    const todayNy = meta.ny.dateStr;
    const nowMs = Date.now();
    const todayHighs = this.intelState.calendar.filter((e) => e.nyDateStr === todayNy && e.impact === "High");
    const lines = [
      `# 📡 Trading OS 每日盤前簡報 (${todayNy} NY / ${meta.isDST ? "夏令 EDT" : "冬令 EST"})`,
      `- 時段狀態：${meta.activeKz}`,
      ...(meta.weekdayTips.map((t) => `- ${t}`)),
      "",
      "## 🔴 今日紅標數據避雷",
      ...(todayHighs.length
        ? todayHighs.map((e) => `- [${e.country}] ${e.zhTitle || e.title} (${e.title})｜台北 ${e.twTimeText}｜${e.tag}（${e.rule}）`)
        : ["- 🟢 今日無核心紅標數據"]),
      "",
      "## 📊 6 大品種結構參考位（PDH/PDL & 亞盤高低）",
      ...this.intelState.markets.map((m) => {
        const f = (v) => (v != null ? Number(v).toFixed(m.dec) : "-");
        const touch = m.touchedPDH || m.touchedPDL ? "⚠️已觸碰PDH/L" : "🟢未觸碰";
        return `- ${m.badge || ""} **${m.symbol}**: 現價 ${f(m.price)} (${m.chgPct >= 0 ? "+" : ""}${m.chgPct.toFixed(2)}%) | PDH ${f(m.pdh)} / PDL ${f(m.pdl)} [${touch}] | 亞盤 ${f(m.asianH)} / ${f(m.asianL)}`;
      }),
    ];
    navigator.clipboard.writeText(lines.join("\n"));
    new Notice("📋 已複製今日盤前簡報到剪貼簿！");
  }

  async renderIntelTab(wrap, stats) {
    // 若尚未載入資料，先非同步抓完再重繪；若已載入但即時報價逾 30 秒則背景無感刷新
    const liveStale = Date.now() - (this.intelState.lastLiveAt || 0) > 30 * 1000;
    if (!this.intelState.calendar.length && !this.intelState.markets.length && !this.intelState.loading && !this.intelState.attempted) {
      const loadingBox = wrap.createDiv({ cls: "tos-card" });
      loadingBox.createDiv({ text: "⏳ 正在同步財經避雷日曆與即時報價..." });
      await this.ensureIntelData(false);
      if (this.activeTab === "intel") {
        this.render(false);
      }
      return;
    } else if (liveStale && !this.intelState.loading && !this.intelState.mktError) {
      this.ensureIntelData(false).then(() => {
        if (this.activeTab === "intel" && wrap.isConnected) this.render(false);
      });
    }

    const meta = this.getNyClockMeta();

    // 頂部左右並排容器：左（作戰控制＋週期提示）｜右（三大 Killzones 時區）
    const topGrid = wrap.createDiv({ cls: "tos-intel-top-grid" });

    // 左欄：作戰控制與週期規則
    const ctrl = topGrid.createDiv({ cls: "tos-card tos-intel-ctrl" });
    const ctrlLeft = ctrl.createDiv({ cls: "tos-intel-ctrl-head" });
    ctrlLeft.createSpan({ cls: "tos-card-title", text: uiTitle("card_intel_ctrl", "📡 Allen 每日即時作戰資訊") });
    const lastUpdateMs = Math.max(this.intelState.lastLiveAt || 0, this.intelState.lastMktAt || 0);
    const syncText = lastUpdateMs
      ? `最後更新：${new Date(lastUpdateMs).toLocaleTimeString("zh-TW", { hour12: false })}`
      : "尚未同步";
    this.intelSyncTimeEl = ctrlLeft.createSpan({ cls: "tos-muted", text: syncText });

    const ctrlRight = ctrl.createDiv({ cls: "tos-row" });
    const btnCopy = ctrlRight.createEl("button", { cls: "tos-ghost-btn", text: "📋 複製盤前簡報" });
    btnCopy.onclick = () => this.copyIntelBriefing();

    const tipsRow = ctrl.createDiv({ cls: "tos-intel-tips" });
    for (const t of meta.weekdayTips) {
      tipsRow.createSpan({ cls: "tos-pill", text: t });
    }

    // 右欄：雙時區與 Killzone 戰術計時器
    const tzCard = topGrid.createDiv({ cls: "tos-card" });
    tzCard.createDiv({ cls: "tos-card-title", text: uiTitle("card_intel_tz", "🕒 紐約基準時區與 Killzones") });
    const tzGrid = tzCard.createDiv({ cls: "tos-intel-tz-grid" });

    const kzItems = [
      { name: "🌏 亞洲盤 Killzone", ny: "19:00–23:00 NY", tw: meta.isDST ? "台北 07:00–11:00" : "台北 08:00–12:00", active: !meta.isWeekendClosed && meta.mins >= 19 * 60 && meta.mins < 23 * 60 },
      { name: "🇬🇧 倫敦盤 Killzone", ny: "01:00–05:00 NY", tw: meta.isDST ? "台北 13:00–17:00" : "台北 14:00–18:00", active: !meta.isWeekendClosed && meta.mins >= 1 * 60 && meta.mins < 5 * 60 },
      { name: "🇺🇸 美股開盤 Killzone", ny: "09:30–11:00 NY", tw: meta.isDST ? "台北 21:30–23:00" : "台北 22:30–00:00", active: !meta.isWeekendClosed && meta.mins >= 9 * 60 + 30 && meta.mins < 11 * 60 },
    ];
    for (const k of kzItems) {
      const box = tzGrid.createDiv({ cls: `tos-kz-box ${k.active ? "is-active" : ""}` });
      box.createDiv({ cls: "tos-kz-name", text: k.name });
      box.createDiv({ cls: "tos-kz-time", text: `${k.ny} ｜ ${k.tw}` });
    }

    // 卡片 2：紅標數據避雷日曆
    const calCard = wrap.createDiv({ cls: "tos-card" });
    const calHead = calCard.createDiv({ cls: "tos-cal-head" });
    const calTitleWrap = calHead.createDiv({ cls: "tos-row" });
    calTitleWrap.createDiv({ cls: "tos-card-title", text: uiTitle("card_intel_cal", "📅 本週核心數據避雷日曆（USD / EUR / GBP / JPY）") });
    if (this.intelState.calSource) {
      calTitleWrap.createSpan({ cls: "tos-badge neutral", text: `來源：${this.intelState.calSource}` });
    }
    const calCtrl = calHead.createDiv({ cls: "tos-row" });
    const ffLink = calCtrl.createEl("a", {
      cls: "tos-ghost-btn tos-ext-link-btn",
      text: "🌐 ForexFactory ↗",
      href: "https://www.forexfactory.com/calendar",
    });
    ffLink.target = "_blank";
    ffLink.rel = "noopener noreferrer";
    const btnToggleMed = calCtrl.createEl("button", {
      cls: `tos-ghost-btn tos-toggle-btn ${this.intelState.showMedium ? "is-on is-med" : ""}`,
      text: this.intelState.showMedium ? "✓ 🟠 橘標已顯示" : "🟠 顯示橘標",
    });
    btnToggleMed.onclick = () => {
      this.intelState.showMedium = !this.intelState.showMedium;
      this.render();
    };

    if (this.intelState.calError) {
      calCard.createDiv({ cls: "tos-alert-box warn", text: `⚠️ 日曆載入失敗：${this.intelState.calError}` });
    } else {
      if (this.intelState.calNotice) {
        calCard.createDiv({ cls: "tos-muted", text: this.intelState.calNotice });
      }
      const nowMs = Date.now();
      const baseList = this.intelState.calendar.filter((e) =>
        this.intelState.showMedium ? true : e.impact === "High"
      );
      const pastCount = baseList.filter((e) => e.tsMs <= nowMs - 15 * 60 * 1000).length;
      const list = this.intelState.showPast
        ? baseList
        : baseList.filter((e) => e.tsMs > nowMs - 15 * 60 * 1000);

      if (pastCount > 0) {
        const btnPast = calCtrl.createEl("button", {
          cls: `tos-ghost-btn tos-toggle-btn ${this.intelState.showPast ? "is-on" : ""}`,
          text: this.intelState.showPast ? `✓ 👁️ 已公布已顯示 (${pastCount})` : `👁️ 顯示已公布 (${pastCount})`,
        });
        btnPast.onclick = () => {
          this.intelState.showPast = !this.intelState.showPast;
          this.render();
        };
      }

      if (!list.length) {
        calCard.createDiv({ cls: "tos-alert-box ok", text: "🟢 本週後續無未公布之核心紅標數據（可點右上角查看已公布紀錄）" });
      } else {
        const tblWrap = calCard.createDiv({ cls: "tos-table-wrap" });
        const tbl = tblWrap.createEl("table", { cls: "tos-table tos-table-wide tos-cal-tbl" });
        const hr = tbl.createEl("thead").createEl("tr");
        for (const h of ["時間與倒數", "幣別", "事件內容（中英對照）", "Allen 處置規則", "公布 / 預測 / 前值"]) {
          hr.createEl("th", { text: h });
        }
        const tb = tbl.createEl("tbody");
        // 同時間＋同幣別自動合併為同一列
        const rankMap = { ban: 4, warn: 3, high: 2, med: 1 };
        const grouped = [];
        const groupMap = new Map();
        for (const ev of list) {
          const gKey = `${ev.tsMs}_${ev.country}`;
          if (!groupMap.has(gKey)) {
            const g = {
              tsMs: ev.tsMs,
              nyDateStr: ev.nyDateStr,
              twTimeText: ev.twTimeText,
              nyTimeText: ev.nyTimeText,
              country: ev.country,
              ccyBadge: ev.ccyBadge,
              level: ev.level,
              tag: ev.tag,
              rule: ev.rule,
              items: [ev],
            };
            groupMap.set(gKey, g);
            grouped.push(g);
          } else {
            const g = groupMap.get(gKey);
            g.items.push(ev);
            if ((rankMap[ev.level] || 0) > (rankMap[g.level] || 0)) {
              g.level = ev.level;
              g.tag = ev.tag;
              g.rule = ev.rule;
            }
          }
        }

        for (const grp of grouped) {
          const cd = formatCountdown(grp.tsMs, nowMs);
          const isToday = grp.nyDateStr === meta.ny.dateStr;
          const tr = tb.createEl("tr", { cls: isToday ? "tos-cal-today" : cd.state === "past" ? "tos-cal-past" : "" });

          // 1. 時間與倒數（台北/紐約垂直對齊 ＋ 獨立倒數膠囊）
          const tdTime = tr.createEl("td", { cls: "tos-cal-time-cell" });
          tdTime.createDiv({ cls: "tos-cal-tw-time", text: `台北 ${grp.twTimeText}` });
          tdTime.createDiv({ cls: "tos-cal-ny-time", text: `紐約 ${grp.nyTimeText}` });
          const cdWrap = tdTime.createDiv({ cls: "tos-cal-cd-wrap" });
          cdWrap.createSpan({
            cls: `tos-pill ${cd.state === "imminent" || cd.state === "live" ? "warn" : cd.state === "soon" ? "caution" : ""}`,
            text: cd.text,
          });

          // 2. 幣別
          const tdCcy = tr.createEl("td");
          const ccyBadge = tdCcy.createSpan({ cls: "tos-ccy-badge" });
          appendDualFlagBadge(ccyBadge, grp.country, null);
          ccyBadge.createSpan({ text: grp.country });

          // 3. 事件內容（中英兼容，同時間多筆條列）
          const tdEv = tr.createEl("td", { cls: "tos-cal-ev-cell" });
          for (let idx = 0; idx < grp.items.length; idx++) {
            const ev = grp.items[idx];
            const itemBox = tdEv.createDiv({ cls: idx > 0 ? "tos-cal-ev-sub" : "" });
            const hasZh = ev.zhTitle && ev.zhTitle !== ev.title;
            itemBox.createDiv({ cls: "tos-cal-ev-zh", text: hasZh ? ev.zhTitle : ev.title });
            if (hasZh) {
              itemBox.createDiv({ cls: "tos-cal-ev-en", text: ev.title });
            }
          }

          // 4. Allen 處置規則（取該時段最高警戒等級）
          const tdRule = tr.createEl("td", { cls: "tos-cal-rule-cell" });
          tdRule.createSpan({ cls: `tos-pill ${grp.level === "ban" ? "warn" : grp.level === "warn" ? "caution" : ""}`, text: grp.tag });
          tdRule.createDiv({ cls: "tos-cal-rule-desc", text: grp.rule });

          // 5. 公布 / 預測 / 前值（對應條列）
          const tdVal = tr.createEl("td", { cls: "tos-cal-val-cell" });
          const hasAnyVal = grp.items.some((x) => (x.actual && x.actual !== "-") || (x.forecast && x.forecast !== "-") || (x.previous && x.previous !== "-"));
          if (!hasAnyVal) {
            tdVal.createDiv({ cls: "tos-muted", text: "-" });
          } else {
            for (let idx = 0; idx < grp.items.length; idx++) {
              const ev = grp.items[idx];
              const vBox = tdVal.createDiv({ cls: idx > 0 ? "tos-cal-ev-sub" : "" });
              const hasAct = ev.actual && ev.actual !== "-";
              const hasFc = ev.forecast && ev.forecast !== "-";
              const hasPrev = ev.previous && ev.previous !== "-";
              if (hasAct || hasFc || hasPrev) {
                if (hasAct) {
                  const actEl = vBox.createDiv({ text: `公布：${ev.actual}` });
                  actEl.classList.add("tos-cal-actual");
                }
                if (hasFc) vBox.createDiv({ text: `預測：${ev.forecast}` });
                if (hasPrev) vBox.createDiv({ cls: "tos-muted", text: `前值：${ev.previous}` });
              } else {
                vBox.createDiv({ cls: "tos-muted", text: "—" });
              }
            }
          }
        }
      }
    }

    // 卡片 3：6 大品種即時報價＆結構關鍵位
    const mktCard = wrap.createDiv({ cls: "tos-card" });
    const mktHead = mktCard.createDiv({ cls: "tos-cal-head" });
    mktHead.createDiv({ cls: "tos-card-title", text: uiTitle("card_intel_mkt", "📊 6 大品種結構位掃描（0721 昨日高低位 ＋ 亞盤高低位 ＋ 週高低位）") });
    const mktCtrl = mktHead.createDiv({ cls: "tos-row" });
    const btnAuto = mktCtrl.createEl("button", {
      cls: `tos-ghost-btn tos-toggle-btn ${this.intelState.autoSync ? "is-on" : ""}`,
      text: this.intelState.autoSync ? "✓ 🟢 自動同步 (60s)" : "⏸️ 自動同步已暫停",
    });
    btnAuto.onclick = async () => {
      this.intelState.autoSync = !this.intelState.autoSync;
      this.render();
      if (this.intelState.autoSync) {
        await this.tickIntelAutoSync();
      }
    };
    const btnToggleBtc = mktCtrl.createEl("button", {
      cls: `tos-ghost-btn tos-toggle-btn ${this.intelState.showBtc ? "is-on is-btc" : ""}`,
      text: this.intelState.showBtc ? "✓ ₿ BTC 已顯示" : "₿ 顯示 BTC",
    });
    btnToggleBtc.onclick = async () => {
      this.intelState.showBtc = !this.intelState.showBtc;
      if (this.intelState.showBtc && !this.intelState.btcMarket) {
        await this.ensureIntelData(false);
      }
      this.render();
    };
    if (this.intelState.mktError) {
      mktCard.createDiv({ cls: "tos-alert-box warn", text: `⚠️ 報價載入失敗：${this.intelState.mktError}` });
    } else if (this.intelState.markets.length) {
      const mWrap = mktCard.createDiv({ cls: "tos-table-wrap" });
      const mtbl = mWrap.createEl("table", { cls: "tos-table tos-table-wide tos-intel-tbl" });
      const mhr = mtbl.createEl("thead").createEl("tr");
      for (const h of ["品種", "現價", "日漲跌", "昨日高低 (PDH / PDL)", "0721 觸碰檢查", "亞盤高低 (19-23 NY)", "上週高低 (PWH / PWL)"]) {
        mhr.createEl("th", { text: h });
      }
      const mtb = mtbl.createEl("tbody");
      this.intelDomRefs.clear();
      const displayMarkets =
        this.intelState.showBtc && this.intelState.btcMarket
          ? [...this.intelState.markets, this.intelState.btcMarket]
          : this.intelState.markets;
      for (const m of displayMarkets) {
        const f = (v) => (v != null ? Number(v).toFixed(m.dec) : "-");
        const tr = mtb.createEl("tr");
        const tdSym = tr.createEl("td");
        const symRow = tdSym.createDiv({ cls: "tos-sym-badge-row" });
        appendDualFlagBadge(symRow, m.flags[0], m.flags[1]);
        symRow.createEl("strong", { text: m.symbol });
        tdSym.createDiv({ cls: "tos-muted", text: m.label });
        const tdPrice = tr.createEl("td");
        const priceEl = tdPrice.createDiv({ cls: "tos-price-main", text: f(m.price) });
        tdPrice.createSpan({
          cls: `tos-live-tag ${m.isLiveOanda ? "is-live" : "is-delay"}`,
          text: m.isLiveOanda ? (m.isOptionalBtc ? "⚡ 即時" : "⚡ OANDA 即時") : "⏱️ 延遲 10m",
        });
        const tdChg = tr.createEl("td");
        const chgEl = tdChg.createSpan({
          cls: `tos-pill ${m.chgPct >= 0 ? "ok" : "warn"}`,
          text: `${m.chgPct >= 0 ? "+" : ""}${m.chgPct.toFixed(2)}%`,
        });
        tr.createEl("td", { text: `${f(m.pdh)} / ${f(m.pdl)}` });
        const tdTouch = tr.createEl("td");
        let touchEl;
        if (m.touchedPDH || m.touchedPDL) {
          const flags = [m.touchedPDH ? "破PDH" : "", m.touchedPDL ? "破PDL" : ""].filter(Boolean).join(" & ");
          touchEl = tdTouch.createSpan({ cls: "tos-pill warn", text: `🔴 今日已觸碰 (${flags})` });
        } else {
          touchEl = tdTouch.createSpan({ cls: "tos-pill ok", text: "🟢 尚未觸碰 PDH/L" });
        }
        this.intelDomRefs.set(m.symbol, { priceEl, chgEl, touchEl });
        tr.createEl("td", { text: `${f(m.asianH)} / ${f(m.asianL)}` });
        tr.createEl("td", { text: `${f(m.pwh)} / ${f(m.pwl)}` });
      }
    }
  }

  async renderOpsTab(wrap, stats) {
    this.renderIntelBanner(wrap);
    // 三欄作業區：盤中開倉閘門（策略聯動）｜獨立手數試算（方案 A）｜今日 DRC 結算
    const opsGrid = wrap.createDiv({ cls: "tos-ops-grid" });

    const curStrat = ACTIVE_STRATEGIES.find((x) => x.id === this.activeStrategyId) || ACTIVE_STRATEGIES[0];
    if (!this.strategyChecks[curStrat.id]) this.strategyChecks[curStrat.id] = {};
    const stratChecks = Array.isArray(curStrat.checks) ? curStrat.checks : [];
    const stripRich = (s) =>
      String(s || "")
        .replace(/\*\*([^*]+)\*\*/g, "$1")
        .replace(/\{(?:red|green|amber|white):([^}]+)\}/g, "$1");

    // 區塊 1：盤中開倉閘門（通用紀律 3 題 ＋ 當前策略專屬題，零重複）
    const checkCard = opsGrid.createDiv({ cls: "tos-card tos-ops-check" });
    const chkHdr = checkCard.createDiv({ cls: "tos-card-hdr" });
    const totalGate = ACTIVE_CONSTITUTION.length + stratChecks.length;
    chkHdr.createDiv({ cls: "tos-card-title", text: `${uiTitle("card_gate", "🚦 盤中開倉閘門")}（${totalGate} 題）` });
    const lawReset = chkHdr.createEl("button", { cls: "tos-ext-btn tos-card-hdr-btn", text: "↺ 重置" });
    lawReset.onclick = () => {
      for (const item of ACTIVE_CONSTITUTION) this.lawChecks[item.key] = false;
      this.strategyChecks[curStrat.id] = {};
      this.render(false);
    };

    // 全域策略切換條（與 📐 策略聖經 雙向同步）
    const stratSwitch = checkCard.createDiv({ cls: "tos-ops-strat-switch" });
    const shortLabels = { reversion: "🌊 動能回流", squeeze: "⚡ 動能壓縮", v7: "💧 v7.0 流動性" };
    for (const st of ACTIVE_STRATEGIES) {
      const pill = stratSwitch.createEl("button", {
        cls: `tos-ops-strat-pill${st.id === curStrat.id ? " active" : ""}`,
        text: shortLabels[st.id] || st.title,
      });
      pill.onclick = () => {
        this.activeStrategyId = st.id;
        this.render(false);
      };
    }

    const checkBanner = checkCard.createDiv({ cls: "tos-alert-box warn" });

    // 小組 A：跨策略通用紀律
    checkCard.createDiv({ cls: "tos-gate-subhdr", text: `通用紀律（${ACTIVE_CONSTITUTION.length} 題）` });
    const lawList = checkCard.createDiv({ cls: "tos-gate-list" });
    for (const item of ACTIVE_CONSTITUTION) {
      const checked = Boolean(this.lawChecks[item.key]);
      const lbl = lawList.createEl("label", { cls: `tos-check${checked ? " is-checked" : ""}` });
      lbl.setAttribute("title", item.desc || "");
      const cb = lbl.createEl("input", { type: "checkbox" });
      cb.checked = checked;
      cb.onchange = () => {
        this.lawChecks[item.key] = cb.checked;
        lbl.classList.toggle("is-checked", cb.checked);
        updatePermit();
      };
      lbl.createSpan({ text: item.title });
    }

    // 小組 B：當前策略專屬題（直接讀取自 📐 策略聖經 原課設定）
    const stratSubHdr = checkCard.createDiv({ cls: "tos-gate-subhdr tos-gate-subhdr-row" });
    stratSubHdr.createSpan({ text: `${shortLabels[curStrat.id] || curStrat.title} 專屬（${stratChecks.length} 題）` });
    const goStratBtn = stratSubHdr.createEl("button", { cls: "tos-inline-link-btn", text: "📐 原課聖經 ↗" });
    goStratBtn.onclick = () => {
      this.activeTab = "strategy";
      this.render(false);
    };

    const stratList = checkCard.createDiv({ cls: "tos-gate-list" });
    stratChecks.forEach((chk, idx) => {
      const ckKey = chk.key || `s_${idx}`;
      const checked = Boolean(this.strategyChecks[curStrat.id][ckKey]);
      const lbl = stratList.createEl("label", { cls: `tos-check${checked ? " is-checked" : ""}` });
      lbl.setAttribute("title", stripRich(chk.txt));
      const cb = lbl.createEl("input", { type: "checkbox" });
      cb.checked = checked;
      cb.onchange = () => {
        this.strategyChecks[curStrat.id][ckKey] = cb.checked;
        lbl.classList.toggle("is-checked", cb.checked);
        updatePermit();
      };
      if (chk.tag) lbl.createSpan({ cls: `tos-dot-tag${chk.cls ? " " + chk.cls : ""}`, text: chk.tag });
      lbl.createSpan({ text: chk.title || stripRich(chk.txt) });
    });

    // 區塊 2：獨立手數試算卡（六大商品 3×2 徽章盤 ＋ 易讀性儀表板 ＋ 方案 A 准許徽章）
    const sizerCard = opsGrid.createDiv({ cls: "tos-card tos-ops-sizer" });
    const sizerHdr = sizerCard.createDiv({ cls: "tos-card-hdr" });
    sizerHdr.createDiv({ cls: "tos-card-title", text: uiTitle("card_sizer", "🧮 手數試算") });
    const permitPill = sizerHdr.createSpan({ cls: "tos-permit-pill locked", text: "" });

    // 六大主力商品 3×2 徽章快選盤
    const flagLookup = Object.fromEntries(INTEL_SYMBOL_MAP.map((x) => [x.symbol, x.flags]));
    const symGrid = sizerCard.createDiv({ cls: "tos-sizer-sym-grid" });
    const symBtns = [];
    let unitHintEl = null;
    let pipValInp = null;
    let riskPctInp = null;
    const riskQuickBtns = [];

    const curSymUpper = () => String(this.calcState.symbol || "XAUUSD").trim().toUpperCase();
    const inferSymbolPipSpec = (sym) => {
      const s = String(sym || "").trim().toUpperCase();
      if (!s) return null;
      const preset = ACTIVE_SIZER_SYMBOLS.find((x) => x.symbol === s);
      if (preset) return { pipVal: Number(preset.pipVal) || 10, unitHint: preset.unitHint || "" };
      if (/^(USOIL|UKOIL|WTI|BRENT|XTIUSD|XBRUSD)$/.test(s)) return { pipVal: 10, unitHint: "參考 0.01$=1pip" };
      if (/^(US30|US100|US500|NAS100|SPX500|NDX|SPX|JP225|NI225|HK50|DE40|GER40|UK100|DJ30)$/.test(s)) {
        return { pipVal: 1, unitHint: "參考 1點=$1" };
      }
      if (/^(BTCUSD|ETHUSD|SOLUSD|BTCUSDT|ETHUSDT)$/.test(s)) return { pipVal: 1, unitHint: "參考 $1=1點" };
      if (/^(XAUUSD|XAGUSD|GOLD|SILVER)$/.test(s)) return { pipVal: 10, unitHint: "參考 0.1$=1pip" };
      if (/^[A-Z]{3}JPY$/.test(s)) return { pipVal: 6.5, unitHint: "參考 0.01=1pip" };
      if (/^[A-Z]{3}USD$/.test(s)) return { pipVal: 10, unitHint: "參考 0.0001=1pip" };
      if (/^USDCAD$/.test(s)) return { pipVal: 7.3, unitHint: "參考，依匯率微調" };
      if (/^USDCHF$/.test(s)) return { pipVal: 11, unitHint: "參考，依匯率微調" };
      if (/^[A-Z]{3}GBP$/.test(s)) return { pipVal: 12.7, unitHint: "參考，依匯率微調" };
      if (/^[A-Z]{3}(CAD|AUD|NZD|CHF|EUR)$/.test(s)) return { pipVal: 7, unitHint: "交叉盤參考，請核對券商" };
      return null;
    };

    const syncSymHighlight = () => {
      const curS = curSymUpper();
      for (const { el, sym } of symBtns) el.classList.toggle("active", sym === curS);
      const spec = inferSymbolPipSpec(curS);
      if (unitHintEl) unitHintEl.textContent = spec?.unitHint ? `(${spec.unitHint})` : "(請核對點值)";
    };

    for (const sp of ACTIVE_SIZER_SYMBOLS) {
      const btn = symGrid.createEl("button", { cls: "tos-sym-chip" });
      const flags = flagLookup[sp.symbol];
      if (flags && flags.length === 2) {
        appendDualFlagBadge(btn, flags[0], flags[1]);
      }
      const txtBox = btn.createDiv({ cls: "tos-sym-chip-txt" });
      txtBox.createSpan({ cls: "tos-sym-chip-code", text: sp.symbol });
      txtBox.createSpan({ cls: "tos-sym-chip-lbl", text: sp.label || "" });
      btn.onclick = () => {
        this.calcState.symbol = sp.symbol;
        symInp.value = sp.symbol;
        if (Number(sp.pipVal) > 0) {
          this.calcState.pipVal = Number(sp.pipVal);
          if (pipValInp) pipValInp.value = String(this.calcState.pipVal);
        }
        syncSymHighlight();
        updatePermit();
        this.scheduleSaveCalc();
      };
      symBtns.push({ el: btn, sym: sp.symbol });
    }

    // 自訂商品精簡列（手打代號時同步自動帶入參考點值並重算）
    const customSymRow = sizerCard.createDiv({ cls: "tos-sizer-custom-sym" });
    customSymRow.createSpan({ cls: "tos-sizer-custom-lbl", text: "目前商品" });
    const symInp = customSymRow.createEl("input", { type: "text" });
    symInp.value = curSymUpper();
    symInp.placeholder = "輸入其他商品代號（如 USOIL、GBPJPY）...";
    symInp.oninput = () => {
      const nextSym = symInp.value.trim().toUpperCase();
      this.calcState.symbol = nextSym || "XAUUSD";
      const spec = inferSymbolPipSpec(nextSym);
      if (spec && Number(spec.pipVal) > 0) {
        this.calcState.pipVal = Number(spec.pipVal);
        if (pipValInp) pipValInp.value = String(this.calcState.pipVal);
      }
      syncSymHighlight();
      updatePermit();
      this.scheduleSaveCalc();
    };

    // 精簡四輸入欄（標籤不折行 ＋ 風險 % 快捷鍵 ＋ 點值單位微提示）
    const formGrid = sizerCard.createDiv({ cls: "tos-form-grid tos-sizer-form" });
    const addNumField = (label, key, extraBuilder) => {
      const fd = formGrid.createDiv({ cls: "tos-field" });
      const head = fd.createDiv({ cls: "tos-field-hdr" });
      head.createSpan({ text: label });
      if (extraBuilder) extraBuilder(head);
      const inp = fd.createEl("input", { type: "number" });
      inp.value = String(this.calcState[key]);
      inp.step = "any";
      inp.oninput = () => {
        this.calcState[key] = Number(inp.value) || 0;
        if (key === "riskPct") syncRiskQuick();
        updatePermit();
        this.scheduleSaveCalc();
      };
      return inp;
    };

    const syncRiskQuick = () => {
      const curR = Number(this.calcState.riskPct) || 0;
      for (const { el, val } of riskQuickBtns) {
        el.classList.toggle("active", Math.abs(curR - val) < 1e-6);
      }
    };

    addNumField("餘額 ($)", "balance");
    riskPctInp = addNumField("風險 (%)", "riskPct", (head) => {
      const qWrap = head.createDiv({ cls: "tos-risk-quick" });
      for (const rv of [0.5, 1, 2]) {
        const qb = qWrap.createEl("button", { cls: "tos-risk-pill", text: `${rv}%` });
        qb.onclick = (ev) => {
          ev.preventDefault();
          this.calcState.riskPct = rv;
          riskPctInp.value = String(rv);
          syncRiskQuick();
          updatePermit();
          this.scheduleSaveCalc();
        };
        riskQuickBtns.push({ el: qb, val: rv });
      }
    });
    addNumField("止損 (點)", "slPips");
    pipValInp = addNumField("點值 ($/手)", "pipVal", (head) => {
      unitHintEl = head.createSpan({ cls: "tos-unit-hint", text: "" });
    });

    // 雙主角結果儀表板（左：超大建議手數｜右：單筆風險金額）
    const lotBox = sizerCard.createDiv({ cls: "tos-lot-result tos-sizer-dash locked" });
    const lotCol = lotBox.createDiv({ cls: "tos-dash-cell is-lots" });
    lotCol.createSpan({ cls: "tos-dash-k", text: "建議手數" });
    const lotBig = lotCol.createDiv({ cls: "tos-lot-big", text: "0.00 手" });
    const lotSub = lotCol.createDiv({ cls: "tos-lot-sub", text: "" });

    const riskCol = lotBox.createDiv({ cls: "tos-dash-cell is-risk" });
    riskCol.createSpan({ cls: "tos-dash-k", text: "單筆風險" });
    const riskBig = riskCol.createDiv({ cls: "tos-risk-big", text: "$0" });
    const riskSub = riskCol.createDiv({ cls: "tos-lot-sub", text: "" });

    // 策略管理點位條（2 欄寬格 ＋ 下方 1 行鐵律，不擠字）
    const rStrip = sizerCard.createDiv({ cls: "tos-sizer-rstrip-2" });
    const rRuleNote = sizerCard.createDiv({ cls: "tos-sizer-rule-note" });

    const sizerActions = sizerCard.createDiv({ cls: "tos-row tos-sizer-actions" });
    const copyLotBtn = sizerActions.createEl("button", { text: "📋 複製手數" });
    const newTradeFromSizerBtn = sizerActions.createEl("button", { cls: "tos-btn-lesson", text: "📝 帶入建交易卡" });

    const computeLot = () => {
      const balance = Number(this.calcState.balance) || 0;
      const riskPct = Number(this.calcState.riskPct) || 0;
      const slPips = Number(this.calcState.slPips) || 0;
      const pipVal = Number(this.calcState.pipVal) || 0;
      const riskUsd = balance * (riskPct / 100);
      const denom = slPips * pipVal;
      const rawLots = denom > 0 ? riskUsd / denom : 0;
      // 動能壓縮破位建議 4 倍手數（向下取整到 0.04 倍數，方便秒算 25% 減倉）
      const lots4x = rawLots >= 0.04 ? Math.floor((rawLots + 1e-9) / 0.04) * 0.04 : rawLots;
      return { riskUsd, riskPct, slPips, rawLots, lots4x };
    };

    const updatePermit = () => {
      const nGen = ACTIVE_CONSTITUTION.filter((x) => this.lawChecks[x.key]).length;
      const nStr = stratChecks.filter((c, i) => this.strategyChecks[curStrat.id][c.key || `s_${i}`]).length;
      const passed = nGen + nStr;
      const all = totalGate > 0 && passed === totalGate;

      checkBanner.className = `tos-alert-box ${all ? "ok" : "warn"}`;
      checkBanner.textContent = all
        ? `🟢 ${passed} / ${totalGate} 全數通過｜准許依手數試算執行`
        : `🔒 ${passed} / ${totalGate} 通過｜只要有 1 題答不出來，寧可空手。`;

      permitPill.className = `tos-permit-pill ${all ? "pass" : "locked"}`;
      permitPill.textContent = all ? "🟢 准許實盤下單" : `🔒 閘門 ${passed}/${totalGate}（預演）`;

      const { riskUsd, riskPct, slPips, rawLots, lots4x } = computeLot();
      const isSqueeze = curStrat.id === "squeeze";
      const recLots = isSqueeze ? lots4x : rawLots;

      lotBox.className = `tos-lot-result tos-sizer-dash ${all ? "pass" : "locked"}`;
      lotBig.textContent = `${recLots.toFixed(2)} 手`;
      if (isSqueeze) {
        lotSub.textContent = `4 倍手數｜25%＝${(recLots / 4).toFixed(2)} 手`;
      } else {
        lotSub.textContent = `${curSymUpper()} 標準手`;
      }
      lotBig.dataset.lots = recLots.toFixed(2);

      riskBig.textContent = `$${riskUsd.toFixed(0)}`;
      riskSub.textContent = `${riskPct.toFixed(2)}% 本金`;

      // 依當前策略渲染 2 欄寬格 ＋ 1 行鐵律
      rStrip.empty();
      const addWidePill = (k, v) => {
        const it = rStrip.createDiv({ cls: "tos-rstrip-item" });
        it.createSpan({ cls: "tos-rstrip-k", text: k });
        it.createSpan({ cls: "tos-rstrip-v", text: v });
      };
      if (curStrat.id === "reversion") {
        addWidePill("1:1 砍半 (-0.5R)", slPips > 0 ? `+${slPips.toFixed(1)} 點` : "-");
        addWidePill("基準目標 1:3R", slPips > 0 ? `+${(slPips * 3).toFixed(1)} 點 (+$${(riskUsd * 3).toFixed(0)})` : "-");
        rRuleNote.textContent = "📌 觸首個 Pivot 推 BE・動能回流嚴禁提前部分平倉";
      } else if (curStrat.id === "squeeze") {
        addWidePill("+1.2R 減倉 25%", slPips > 0 ? `+${(slPips * 1.2).toFixed(1)} 點 (鎖 +$${(riskUsd * 0.3).toFixed(0)})` : "-");
        addWidePill("4R 斐波鎖 75%", slPips > 0 ? `+${(slPips * 4).toFixed(1)} 點 (+$${(riskUsd * 4).toFixed(0)})` : "-");
        rRuleNote.textContent = "📌 0721 收盤掛 Limit 逾 2 根 K 或先觸 1.2R 立即撤單";
      } else {
        addWidePill("安全損門檻 1:1.3R", slPips > 0 ? `+${(slPips * 1.3).toFixed(1)} 點` : "-");
        addWidePill("底線 1:2R / 1:3R", slPips > 0 ? `+${(slPips * 2).toFixed(0)} / +${(slPips * 3).toFixed(0)} 點 (+$${(riskUsd * 2).toFixed(0)}/$${(riskUsd * 3).toFixed(0)})` : "-");
        rRuleNote.textContent = "📌 結構外側留呼吸空間・嚴禁箱體中軸內耗";
      }
    };

    copyLotBtn.onclick = async () => {
      const val = lotBig.dataset.lots || "0.00";
      await navigator.clipboard.writeText(val);
      new Notice(`已複製手數：${val} 手`);
    };
    newTradeFromSizerBtn.onclick = () => {
      const val = Number(lotBig.dataset.lots || 0);
      this.createCard("trade", {
        symbol: curSymUpper(),
        lots: val,
        setup: curStrat.defaultSetup,
      });
    };

    syncSymHighlight();
    syncRiskQuick();
    updatePermit();


    // 第三欄：疫苗庫與 DRC 上下堆疊，補满欄高不留空
    // 區塊 3：違紀次數與疫苗處方拆成兩張卡
    const vacGrid = wrap.createDiv({ cls: "tos-vac-grid" });

    // 3-1 近期違紀與犯錯次數
    const violCard = vacGrid.createDiv({ cls: "tos-card" });
    violCard.createDiv({ cls: "tos-card-title", text: uiTitle("card_ops_viol", "🚨 近期違紀與犯錯次數") });

    const vacAlert = violCard.createDiv({
      cls: `tos-alert-box ${stats.recentMistakes.length ? "warn" : "ok"}`,
    });
    if (stats.recentMistakes.length) {
      vacAlert.createDiv({ cls: "tos-alert-title", text: `⚠️ 近期違紀 ${stats.recentMistakes.length} 筆｜開單先照鏡` });
      for (const mk of stats.recentMistakes.slice(0, 3)) {
        const item = vacAlert.createDiv({ cls: "tos-mistake-item" });
        const top = item.createDiv({ cls: "tos-mistake-top" });
        const bn = mk.file.basename;
        const symMatch = bn.match(/_\d{3}_(?:範例_)?([A-Z0-9]+)$/);
        const idText = formatTradeId(bn, bn);
        const link = top.createSpan({ cls: "tos-mistake-link", text: symMatch ? `${idText} · ${symMatch[1]}` : idText });
        link.onclick = () => this.openNotePath(mk.file.path);

        const rawTags = String(mk.tags || "").split(/\s+/).filter(Boolean);
        const cleanLabel = rawTags.map((t) => t.replace(/^#?錯_?/, "").replace(/_/g, " ")).join("、") || "違紀單";
        top.createSpan({ cls: "tos-ktag is-bad", text: `🚨 ${cleanLabel}` });
      }
    } else {
      vacAlert.createDiv({ text: "🟢 紀律狀態良好：近期無違紀紀錄" });
    }

    const countedVaccines = ACTIVE_VACCINES.filter((v) => stats.mistakeCounts[v.tag]);
    if (countedVaccines.length) {
      const vWrap = violCard.createDiv({ cls: "tos-table-wrap" });
      const vtbl = vWrap.createEl("table", { cls: "tos-table" });
      const vhr = vtbl.createEl("tr");
      for (const h of ["錯誤標籤", "次數"]) vhr.createEl("th", { text: h });
      for (const v of countedVaccines) {
        const info = stats.mistakeCounts[v.tag];
        const tr = vtbl.createEl("tr", { cls: "tos-link-row" });
        tr.onclick = () => {
          if (info.files && info.files.length > 1) {
            new MistakeListModal(this.app, v.tag, info.files, this).open();
          } else {
            this.openNotePath(info.lastFile.path);
          }
        };
        tr.createEl("td", { cls: "tos-nowrap", text: v.tag });
        const tdCnt = tr.createEl("td", { cls: "tos-nowrap" });
        tdCnt.createSpan({ cls: "tos-badge bad", text: `${info.count} 次` });
      }
    } else {
      violCard.createDiv({ cls: "tos-vac-zero", text: "近 7 日沒有違紀，次數全為 0。" });
    }

    // 3-2 疫苗處方（行為定義 × 處方）
    const rxCard = vacGrid.createDiv({ cls: "tos-card tos-rx-card" });
    const rxHead = rxCard.createDiv({ cls: "tos-card-hdr" });
    rxHead.createDiv({ cls: "tos-card-title", text: uiTitle("card_ops_rx", "💊 疫苗處方（行為定義 × 處方）") });
    const writeVacBtn = rxHead.createEl("button", { cls: "tos-ext-btn tos-card-hdr-btn", text: "💉 寫疫苗條款 ↗" });
    writeVacBtn.onclick = (ev) => {
      ev.stopPropagation();
      this.openNotePath("01_我的交易憲法與SOP/2_虧損疫苗庫(錯題本).md");
    };
    rxCard.title = "點卡片可收起／展開處方";

    const rxRows = this.showAllVaccines ? ACTIVE_VACCINES : countedVaccines;
    if (rxRows.length) {
      const rWrap = rxCard.createDiv({ cls: "tos-table-wrap" });
      const rtbl = rWrap.createEl("table", { cls: "tos-table" });
      const rhr = rtbl.createEl("tr");
      for (const h of ["錯誤標籤", "行為定義", "疫苗處方"]) rhr.createEl("th", { text: h });
      for (const v of rxRows) {
        const tr = rtbl.createEl("tr");
        tr.createEl("td", { cls: "tos-nowrap", text: v.tag });
        tr.createEl("td", { text: v.def });
        tr.createEl("td", { text: v.rx });
      }
    } else {
      rxCard.createDiv({ cls: "tos-vac-zero", text: "目前零違紀，沒有需要接種的處方。" });
    }

    const vacToggle = rxCard.createEl("button", {
      cls: "tos-ext-btn",
      text: this.showAllVaccines ? "收起零違紀處方" : `顯示全部 ${ACTIVE_VACCINES.length} 項處方`,
    });
    vacToggle.onclick = (ev) => {
      ev.stopPropagation();
      this.showAllVaccines = !this.showAllVaccines;
      this.render(false);
    };
    rxCard.onclick = () => {
      this.showAllVaccines = !this.showAllVaccines;
      this.render(false);
    };

    // 處方卡放左（2/3），違紀卡放右（1/3）
    vacGrid.insertBefore(rxCard, violCard);

    // 區塊 4：今日 DRC 結算（三欄最右）
    const rightCard = opsGrid.createDiv({ cls: "tos-card tos-ops-drc" });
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
    rTitle.createSpan({ text: `${uiTitle("card_drc", "🌙 今日 DRC 結算")}（${today}）` });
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
    lessonInp.rows = 3;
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
    const rangeCard = wrap.createDiv({ cls: "tos-card tos-range-card" });
    const rangeBar = rangeCard.createDiv({ cls: "tos-ledger-bar" });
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
        this.render(false);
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
    return { today, closedScoped, openScoped, card: rangeCard };
  }

  renderCalendarCard(wrap, stats, today) {
    const calCard = wrap.createDiv({ cls: "tos-card tos-ledger-cal-card" });
    const calHead = calCard.createDiv({ cls: "tos-card-title" });
    const calTitleBox = calHead.createDiv({ cls: "tos-cal-title-group" });
    calTitleBox.createSpan({ text: `${uiTitle("card_ledger_cal", "📅 交易日曆")}（${this.calYear} 年 ${String(this.calMonth + 1).padStart(2, "0")} 月）` });
    calTitleBox.createSpan({ cls: "tos-badge neutral tos-tz-badge", text: `🕒 ${getDayCutoffBadgeText()}` });
    const calNav = calHead.createDiv({ cls: "tos-row" });
    const prevM = calNav.createEl("button", { text: "◀" });
    prevM.onclick = () => {
      this.calMonth -= 1;
      if (this.calMonth < 0) { this.calMonth = 11; this.calYear -= 1; }
      this.render(false);
    };
    const todayM = calNav.createEl("button", { text: "今天" });
    todayM.onclick = () => {
      const [ty, tm] = todayStr().split("-").map(Number);
      this.calYear = ty || new Date().getFullYear();
      this.calMonth = (tm || 1) - 1;
      this.render(false);
    };
    const nextM = calNav.createEl("button", { text: "▶" });
    nextM.onclick = () => {
      this.calMonth += 1;
      if (this.calMonth > 11) { this.calMonth = 0; this.calYear += 1; }
      this.render(false);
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
    rTitle.createSpan({ text: uiTitle("card_ledger_main", "📒 交易總帳本（點擊「✏️ 結算/編輯」免手改 YAML）") });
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
        this.render(false);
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
          this.render(false);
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
      this.render(false);
    };

    const filtered = allRecords.filter((t) => {
      if (this.ledgerSymbol !== "ALL" && t.symbol !== this.ledgerSymbol) return false;
      if (this.ledgerView === "open") return t.isOpen;
      if (this.ledgerView === "win") return isWinTrade(t);
      if (this.ledgerView === "loss") return isLossOrBad(t);
      if (this.ledgerView === "aplus") return isAPlus(t);
      return true;
    });

    const openEdit = (t) => new TradeEditModal(this.app, t, () => this.render(true)).open();

    if (this.ledgerDisplayMode === "kanban") {
      this.renderLedgerKanban(recentCard, allRecords, openEdit);
    } else if (filtered.length === 0) {
      recentCard.createDiv({
        cls: "tos-alert-box",
        text: allRecords.length === 0
          ? "尚無交易紀錄，可點擊右上角「＋ 新增交易單」建立首筆交易。"
          : "目前篩選條件下沒有符合的交易紀錄。",
      });
    } else {
      this.renderLedgerTable(recentCard, filtered, openEdit);
    }

    // 2. 交易日曆（2/3）＋ 最近 7 天 DRC 明日唯一目標（1/3）並排（<900px 自動上下堆疊）
    const bottomGrid = wrap.createDiv({ cls: "tos-ledger-bottom-grid" });
    this.renderCalendarCard(bottomGrid, stats, today);

    // 右側 1/3：最近 7 天 DRC（兩行式緊湊卡：上行 日期｜心流｜R；下行滿寬目標）
    const drcCard = bottomGrid.createDiv({ cls: "tos-card tos-ledger-drc-card" });
    const dHead = drcCard.createDiv({ cls: "tos-card-title" });
    dHead.createSpan({ text: uiTitle("card_ledger_drc", "🌙 最近 7 天 DRC") });
    if (stats.recentDrcs.length === 0) {
      drcCard.createDiv({ cls: "tos-alert-box", text: "目前尚無 DRC 紀錄。" });
    } else {
      const toNum = (v) => (v === "" || v == null || v === "-" ? NaN : Number(v));
      const scores = stats.recentDrcs.map((d) => toNum(d.mentalScore)).filter(Number.isFinite);
      const rVals = stats.recentDrcs.map((d) => toNum(d.dayR)).filter(Number.isFinite);
      const goalDays = stats.recentDrcs.filter((d) => d.goal).length;
      const dSum = dHead.createDiv({ cls: "tos-drc-summary" });
      if (scores.length) {
        const avg = scores.reduce((s, x) => s + x, 0) / scores.length;
        dSum.createSpan({ cls: "tos-badge neutral", text: `心流 ${avg.toFixed(1)}` });
      }
      if (rVals.length) {
        const sumR = rVals.reduce((s, x) => s + x, 0);
        dSum.createSpan({ cls: `tos-badge ${sumR >= 0 ? "good" : "bad"}`, text: `${sumR >= 0 ? "+" : ""}${sumR.toFixed(2)}R` });
      }
      dSum.createSpan({ cls: "tos-badge neutral", text: `目標 ${goalDays}/${stats.recentDrcs.length}` });

      const dList = drcCard.createDiv({ cls: "tos-drc-list tos-drc-compact-list" });
      const WD = ["日", "一", "二", "三", "四", "五", "六"];
      for (const d of stats.recentDrcs) {
        const item = dList.createDiv({ cls: "tos-drc-card-item" });
        item.title = `${d.date}（點擊開啟 DRC）`;
        item.tabIndex = 0;
        item.onclick = () => this.openNotePath(d.file.path);
        item.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); this.openNotePath(d.file.path); } };

        const top = item.createDiv({ cls: "tos-drc-card-top" });
        const dt = new Date(`${d.date}T00:00:00`);
        const dateCell = top.createSpan({ cls: "tos-drc-date-inline" });
        if (Number.isNaN(dt.getTime())) {
          dateCell.setText(d.date);
        } else {
          dateCell.createSpan({ text: `${String(dt.getMonth() + 1).padStart(2, "0")}/${String(dt.getDate()).padStart(2, "0")}` });
          dateCell.createSpan({ cls: "tos-drc-wd", text: ` 週${WD[dt.getDay()]}` });
        }

        const sc = toNum(d.mentalScore);
        const scoreCell = top.createSpan({ cls: "tos-drc-score" });
        if (Number.isFinite(sc)) {
          const lv = sc >= 8 ? "hi" : sc >= 5 ? "mid" : "lo";
          scoreCell.createSpan({ cls: `tos-drc-score-num is-${lv}`, text: String(sc) });
          const bar = scoreCell.createSpan({ cls: "tos-drc-bar" });
          bar.createSpan({ cls: `is-${lv}` }).style.width = `${Math.max(0, Math.min(100, sc * 10))}%`;
        } else {
          scoreCell.createSpan({ cls: "tos-muted", text: "-" });
        }

        const rv = toNum(d.dayR);
        top.createSpan({
          cls: `tos-drc-r ${Number.isFinite(rv) ? (rv > 0 ? "is-pos" : rv < 0 ? "is-neg" : "is-zero") : "is-zero"}`,
          text: Number.isFinite(rv) ? `${rv > 0 ? "+" : ""}${rv.toFixed(2)}R` : "-",
        });

        item.createDiv({
          cls: `tos-drc-goal tos-drc-card-goal${d.goal ? "" : " is-empty"}`,
          text: d.goal ? `🎯 ${d.goal}` : "尚未設定明日過程目標",
        });
      }
    }

  }

  renderLedgerKanban(parent, allRecords, openEdit) {
    const kGrid = parent.createDiv({ cls: "tos-kanban-grid" });
    const cols = [
      { key: "open", cls: "k-open", title: "🔵 持倉中 (OPEN)" },
      { key: "win", cls: "k-win", title: "🟢 盈利 (WIN)" },
      { key: "loss", cls: "k-loss", title: "🔴 虧損 (LOSS)" },
      { key: "be", cls: "k-be", title: "🟠 平保 (BE)" },
    ];
    const symMetaLookup = Object.fromEntries(
      [...INTEL_SYMBOL_MAP, INTEL_BTC_SPEC].map((x) => {
        const icon = x.symbol === "XAUUSD" ? "🪙" : x.symbol === "BTCUSD" ? "₿" : (x.symbol.includes("NSX") || x.symbol.includes("SPX")) ? "📈" : "💱";
        return [x.symbol, { label: x.label, icon }];
      })
    );
    for (const c of cols) {
      const items = allRecords.filter(
        (t) => (this.ledgerSymbol === "ALL" || t.symbol === this.ledgerSymbol) && classifyTrade(t) === c.key
      );
      const colEl = kGrid.createDiv({ cls: `tos-kanban-col ${c.cls}` });
      const hd = colEl.createDiv({ cls: "tos-kanban-head" });
      hd.createSpan({ text: c.title });
      hd.createSpan({ cls: "tos-kanban-count", text: String(items.length) });
      if (items.length === 0) {
        colEl.createDiv({ cls: "tos-kanban-empty", text: "無紀錄" });
        continue;
      }
      for (const t of items) {
        const isBadTrade = !t.isOpen && !t.compliant;
        const card = colEl.createDiv({ cls: "tos-kanban-item" });

        // 第 0 行：左側 單號日期 (26_12_04_004) ｜ 右側 LONG / SHORT / 多 / 空
        const dtFallback = ((t.isOpen ? t.openStr : t.closeStr) || "").slice(2, 10).replace(/-/g, "_") || t.name;
        const row0Id = formatTradeId(t.name, dtFallback);
        const row0 = card.createDiv({ cls: "tos-kanban-top" });
        row0.createSpan({ cls: "tos-kanban-date-id", text: row0Id });
        const dirUpper = String(t.direction || "").toUpperCase();
        const isLongDir = dirUpper.includes("LONG");
        const isShortDir = dirUpper.includes("SHORT");
        row0.createSpan({
          cls: `tos-dir-tag ${isLongDir ? "is-long" : isShortDir ? "is-short" : ""}`,
          text: dirUpper || "-",
        });

        // 第 1 行：先英文後中文商品名（點擊開原檔）
        const symMeta = symMetaLookup[t.symbol];
        const symTitle = symMeta
          ? `${t.symbol} ${symMeta.label.replace(/\s*\(.*?\)/, "")}`
          : t.symbol;
        const symRow = card.createDiv({ cls: "tos-kanban-sym-row" });
        const link = symRow.createSpan({ cls: "tos-mistake-link tos-kanban-sym-link", text: symTitle });
        link.onclick = () => this.openNotePath(t.file.path);

        // 第 2 行：R 倍數與淨盈虧（或 OPEN）
        const resRow = card.createDiv({ cls: "tos-kanban-r" });
        if (t.isOpen) {
          resRow.createSpan({ cls: "tos-badge open", text: "OPEN" });
        } else {
          const rCls = t.rVal > 0 ? "tos-txt-win" : t.rVal < 0 ? "tos-txt-loss" : "";
          resRow.createSpan({ cls: rCls, text: `${t.rVal >= 0 ? "+" : ""}${t.rVal.toFixed(1)}R` });
          resRow.createSpan({
            cls: "tos-kanban-pnl",
            text: `${t.netPnl >= 0 ? "+" : ""}$${Math.round(t.netPnl)}`,
          });
        }

        // 第 3 行：左側 價位軌跡 (進 → 出) ｜ 右側 ✓ BE / -0.5R
        const pxRow = card.createDiv({ cls: "tos-kanban-top" });
        const priceInfo = t.isOpen
          ? `進 ${t.entryPrice || "-"} ｜ SL ${t.sl || "-"} ｜ TP ${t.tp || "-"}`
          : `進 ${t.entryPrice || "-"} → 出 ${t.exitPrice || "-"}`;
        pxRow.createSpan({ cls: "tos-kanban-px", text: priceInfo });
        const pxRight = pxRow.createDiv({ cls: "tos-row" });
        if (t.be) pxRight.createSpan({ cls: "tos-ktag is-ok", text: "✓ BE" });
        if (t.halfRisk) pxRight.createSpan({ cls: "tos-ktag is-warn", text: "-0.5R" });

        // 第 4 行：膠囊標籤（策略 · 評級 · 手數）
        const tagsRow = card.createDiv({ cls: "tos-kanban-tags" });
        if (t.setup && t.setup !== "-") tagsRow.createSpan({ cls: "tos-ktag", text: t.setup });
        if (t.grade && t.grade !== "-") tagsRow.createSpan({ cls: "tos-ktag", text: t.grade });
        if (t.lots) tagsRow.createSpan({ cls: "tos-ktag", text: `${t.lots}手` });

        // 第 5 行：備註（最多 2 行截斷，hover 看全文）
        if (t.notes) {
          const noteDisplay = t.notes.replace(/^📌\s*/, "💊 ");
          card.createDiv({ cls: "tos-kanban-note", text: noteDisplay, title: noteDisplay });
        }

        // 底部操作列：左側 獨立紅標違紀橫幅（若有違紀）｜ 右側 ✏️
        const foot = card.createDiv({ cls: "tos-kanban-foot" });
        if (isBadTrade) {
          const cleanErrs = Array.isArray(t.errTags) && t.errTags.length
            ? t.errTags.map((x) => x.replace(/^#?錯_?/, "").replace(/_/g, " ")).join("、")
            : "未記錄疫苗項目";
          foot.createDiv({ cls: "tos-kanban-bad-pill", text: `🚨 違紀：${cleanErrs}` });
        } else {
          foot.createSpan({ text: "" });
        }
        const editBtn = foot.createEl("button", { cls: "tos-kanban-edit-btn", text: "✏️", title: "結算 / 編輯" });
        editBtn.onclick = () => openEdit(t);
      }
    }
  }

  renderLedgerTable(parent, filtered, openEdit) {
    const tblWrap = parent.createDiv({ cls: "tos-table-wrap" });
    const rtbl = tblWrap.createEl("table", { cls: "tos-table tos-table-wide tos-ledger-tbl" });
    const rhr = rtbl.createEl("tr");
    for (const h of ["交易單", "品種", "方向", "結果", "策略", "評級", "進場 → 出場", "手數", "持倉", "R 倍數", "淨盈虧", "紀律", "操作"]) {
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
      const shortId = formatTradeId(t.name, t.name.replace(new RegExp(`_${t.symbol}$`), ""));
      const tdName = tr.createEl("td", { cls: "tos-mistake-link", text: shortId, title: t.notes || t.name });
      tdName.onclick = () => this.openNotePath(t.file.path);
      tr.createEl("td", { text: t.symbol });
      const tdDir = tr.createEl("td");
      const dirUpper = String(t.direction || "").toUpperCase();
      const isLongDir = dirUpper.includes("LONG");
      const isShortDir = dirUpper.includes("SHORT");
      tdDir.createSpan({
        cls: `tos-dir-tag ${isLongDir ? "is-long" : isShortDir ? "is-short" : ""}`,
        text: dirUpper || "-",
      });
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
      const eb = tdAct.createEl("button", { cls: "tos-icon-btn", text: "✏️", title: "編輯 / 結算" });
      eb.onclick = () => openEdit(t);
    }
  }

  renderStatsTab(wrap, stats) {
    const sWrap = wrap.createDiv({ cls: "tos-stats-compact" });
    const { closedScoped, card: overviewCard } = this.getScopedData(sWrap, stats);
    const ns = calcTradeMetrics(closedScoped);
    const byGrade = groupMetrics(closedScoped, "grade").sort((a, b) => a.grade.localeCompare(b.grade));
    const bySession = groupMetrics(closedScoped, "session").sort((a, b) => b.n - a.n);
    const bySetup = groupMetrics(closedScoped, "setup").sort((a, b) => b.n - a.n);
    const bySymbol = groupMetrics(closedScoped, "symbol").sort((a, b) => b.totalR - a.totalR);

    // 1. 職業北極星指標卡片（包覆於戰情統計區間同一區塊框內）
    const kpiGrid = overviewCard.createDiv({ cls: "tos-kpi-grid" });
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
    const chartRow = sWrap.createDiv({ cls: "tos-grid-charts" });
    this.renderEquityCurve(chartRow, closedScoped);
    this.renderDonutChart(chartRow, closedScoped, ns.winRate);

    // 2. 戰場與品質雙卡標籤切換（左：Setup / 各品種｜右：A～E 評級 / 時段）
    const grid2 = sWrap.createDiv({ cls: "tos-grid-2" });

    // 左卡：Setup 策略 <-> 各品種
    const leftCard = grid2.createDiv({ cls: "tos-card" });
    const leftHead = leftCard.createDiv({ cls: "tos-card-title" });
    leftHead.createSpan({
      text: this.statsLeftTab === "setup"
        ? uiTitle("card_stats_setup", "🧭 策略表現")
        : uiTitle("card_stats_symbol", "💹 各品種表現（依累計 R）"),
    });
    const leftTabs = leftHead.createDiv({ cls: "tos-row" });
    for (const tb of [
      { id: "setup", label: "🧭 策略" },
      { id: "symbol", label: "💹 品種" },
    ]) {
      const b = leftTabs.createEl("button", {
        cls: `tos-filter-pill ${this.statsLeftTab === tb.id ? "active" : ""}`,
        text: tb.label,
      });
      b.onclick = () => {
        this.statsLeftTab = tb.id;
        this.render(false);
      };
    }

    const rColorCls = (v) => (v > 0 ? "tos-txt-win" : v < 0 ? "tos-txt-loss" : "");
    if (this.statsLeftTab === "setup") {
      this.renderMetricsTable(
        leftCard,
        ["策略", "筆數", "勝率", "PF", "累計 R"],
        bySetup.map((s) => [
          s.setup,
          String(s.n),
          `${s.winRate.toFixed(0)}%`,
          s.pf.toFixed(2),
          { text: `${s.totalR >= 0 ? "+" : ""}${s.totalR.toFixed(2)}R`, cls: rColorCls(s.totalR) },
        ]),
        "目前區間尚無已平倉策略統計。"
      );
    } else {
      this.renderMetricsTable(
        leftCard,
        ["商品 Symbol", "筆數", "勝率", "PF", "累計 R", "淨盈虧"],
        bySymbol.map((sy) => [
          sy.symbol,
          String(sy.n),
          `${sy.winRate.toFixed(0)}%`,
          sy.pf.toFixed(2),
          { text: `${sy.totalR >= 0 ? "+" : ""}${sy.totalR.toFixed(2)}R`, cls: rColorCls(sy.totalR) },
          { text: `$${sy.netPnl.toFixed(1)}`, cls: rColorCls(sy.netPnl) },
        ]),
        "目前區間尚無已平倉品種統計。"
      );
    }

    // 右卡：A～E 評級 <-> 交易時段 <-> 25 筆切片
    const rightCard = grid2.createDiv({ cls: "tos-card" });
    const rightHead = rightCard.createDiv({ cls: "tos-card-title" });
    const rightTitleMap = {
      grade: uiTitle("card_stats_grade", "🎯 A～E 品質照妖鏡"),
      session: uiTitle("card_stats_session", "🕒 交易時段表現（亞／倫／美）"),
      slice: uiTitle("card_stats_slice", "🧪 每 25 筆外科切片體檢"),
    };
    rightHead.createSpan({ text: rightTitleMap[this.statsRightTab] || rightTitleMap.grade });
    const rightTabs = rightHead.createDiv({ cls: "tos-row" });
    for (const tb of [
      { id: "grade", label: "🎯 評級" },
      { id: "session", label: "🕒 時段" },
      { id: "slice", label: "🧪 切片" },
    ]) {
      const b = rightTabs.createEl("button", {
        cls: `tos-filter-pill ${this.statsRightTab === tb.id ? "active" : ""}`,
        text: tb.label,
      });
      b.onclick = () => {
        this.statsRightTab = tb.id;
        this.render(false);
      };
    }

    if (this.statsRightTab === "grade") {
      this.renderMetricsTable(
        rightCard,
        ["評級", "筆數", "勝率", "累計 R", "淨盈虧"],
        byGrade.map((g) => [
          g.grade,
          String(g.n),
          `${g.winRate.toFixed(0)}%`,
          { text: `${g.totalR >= 0 ? "+" : ""}${g.totalR.toFixed(2)}R`, cls: rColorCls(g.totalR) },
          { text: `$${g.netPnl.toFixed(0)}`, cls: rColorCls(g.netPnl) },
        ]),
        "目前區間尚無已平倉模擬／實盤交易紀錄。"
      );
    } else if (this.statsRightTab === "session") {
      this.renderMetricsTable(
        rightCard,
        ["時段", "筆數", "勝率", "累計 R"],
        bySession.map((s) => [
          s.session,
          String(s.n),
          `${s.winRate.toFixed(0)}%`,
          { text: `${s.totalR >= 0 ? "+" : ""}${s.totalR.toFixed(2)}R`, cls: rColorCls(s.totalR) },
        ]),
        "目前區間尚無已平倉時段統計。"
      );
    } else {
      this.renderMetricsTable(
        rightCard,
        ["區間", "筆數", "PF", "均虧R", "累計R", "合規"],
        stats.slices25.map((s) => [
          s.label,
          String(s.n),
          s.n ? s.pf.toFixed(2) : "-",
          s.n ? `${s.avgLossR.toFixed(2)}R` : "-",
          {
            text: s.n ? `${s.totalR >= 0 ? "+" : ""}${s.totalR.toFixed(2)}R` : "-",
            cls: s.n ? rColorCls(s.totalR) : "",
          },
          s.n ? `${s.compRate.toFixed(0)}%` : "-",
        ]),
        ""
      );
    }
  }

  renderEquityCurve(parent, closedScoped) {
    const curveCard = parent.createDiv({ cls: "tos-card" });
    const curveHead = curveCard.createDiv({ cls: "tos-card-title" });
    curveHead.createSpan({ text: uiTitle("card_stats_curve", "📈 累計 R 淨值曲線（Equity Curve）") });
    if (closedScoped.length === 0) {
      curveCard.createDiv({ cls: "tos-alert-box", text: "目前區間尚無已平倉單，結算後將自動繪製累計 R 曲線。" });
      return;
    }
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
    const strokeCol = lastVal >= 0 ? "var(--tos-accent-green)" : "var(--tos-red)";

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
  }

  renderDonutChart(parent, closedScoped, winRate) {
    const donutCard = parent.createDiv({ cls: "tos-card" });
    donutCard.createDiv({ cls: "tos-card-title", text: uiTitle("card_stats_donut", "🍩 盈虧分佈（WIN / LOSS / BE）") });
    const winN = closedScoped.filter((t) => classifyTrade(t) === "win").length;
    const lossN = closedScoped.filter((t) => classifyTrade(t) === "loss").length;
    const beN = closedScoped.filter((t) => classifyTrade(t) === "be").length;
    const totN = closedScoped.length;
    if (totN === 0) {
      donutCard.createDiv({ cls: "tos-alert-box", text: "尚無已平倉資料。" });
      return;
    }
    const C = 2 * Math.PI * 38;
    const wLen = (winN / totN) * C;
    const lLen = (lossN / totN) * C;
    const bLen = (beN / totN) * C;
    const donutWrap = donutCard.createDiv({ cls: "tos-donut-wrap" });
    donutWrap.innerHTML = `
      <svg width="112" height="112" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="38" fill="none" stroke="var(--background-modifier-border)" stroke-width="12"/>
        <circle cx="50" cy="50" r="38" fill="none" stroke="var(--tos-accent-green)" stroke-width="12" stroke-dasharray="${wLen.toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 50 50)"/>
        <circle cx="50" cy="50" r="38" fill="none" stroke="var(--tos-red)" stroke-width="12" stroke-dasharray="${lLen.toFixed(1)} ${C.toFixed(1)}" stroke-dashoffset="${(-wLen).toFixed(1)}" transform="rotate(-90 50 50)"/>
        <circle cx="50" cy="50" r="38" fill="none" stroke="var(--tos-amber-strong)" stroke-width="12" stroke-dasharray="${bLen.toFixed(1)} ${C.toFixed(1)}" stroke-dashoffset="${(-(wLen + lLen)).toFixed(1)}" transform="rotate(-90 50 50)"/>
        <text x="50" y="54" text-anchor="middle" fill="var(--text-normal)" font-size="13" font-weight="800">${winRate.toFixed(0)}%</text>
      </svg>
      <div class="tos-donut-legend">
        <div><span class="tos-dot tos-dot--win"></span>盈利 WIN：<strong>${winN}</strong></div>
        <div><span class="tos-dot tos-dot--loss"></span>虧損 LOSS：<strong>${lossN}</strong></div>
        <div><span class="tos-dot tos-dot--be"></span>平保 BE：<strong>${beN}</strong></div>
      </div>
    `;
  }

  renderMetricsTable(parent, headers, rows, emptyMsg) {
    if (rows.length === 0 && emptyMsg) {
      parent.createDiv({ cls: "tos-alert-box", text: emptyMsg });
      return;
    }
    const tbl = parent.createEl("table", { cls: "tos-table" });
    const hr = tbl.createEl("tr");
    for (const h of headers) hr.createEl("th", { text: h });
    for (const row of rows) {
      const tr = tbl.createEl("tr");
      for (const cell of row) {
        if (typeof cell === "object" && cell !== null) {
          tr.createEl("td", { cls: cell.cls || "", text: cell.text });
        } else {
          tr.createEl("td", { text: String(cell) });
        }
      }
    }
  }

  renderStrategyTab(wrap, stats) {
    const view = wrap.createDiv({ cls: "tos-strat-view" });
    const appendRich = (parent, text) => {
      const rx = /(\*{2}[^*]+\*{2}|\{(?:red|green|amber|white):[^}]+\}|\n)/g;
      let last = 0;
      let m;
      while ((m = rx.exec(text)) !== null) {
        if (m.index > last) parent.appendText(text.slice(last, m.index));
        const tok = m[0];
        if (tok === "\n") {
          parent.createEl("br");
        } else if (tok.startsWith("**")) {
          parent.createEl("strong", { text: tok.slice(2, -2) });
        } else if (tok.startsWith("{red:")) {
          parent.createSpan({ cls: "c-red", text: tok.slice(5, -1) });
        } else if (tok.startsWith("{green:")) {
          parent.createSpan({ cls: "c-green", text: tok.slice(7, -1) });
        } else if (tok.startsWith("{amber:")) {
          parent.createSpan({ cls: "c-amber", text: tok.slice(7, -1) });
        } else if (tok.startsWith("{white:")) {
          parent.createSpan({ cls: "c-white", text: tok.slice(7, -1) });
        }
        last = rx.lastIndex;
      }
      if (last < text.length) parent.appendText(text.slice(last));
    };

    const trades = stats.tradeDetails || [];
    const matchSetup = (setup, keys) => {
      const s = String(setup || "");
      return keys.some((k) => s.includes(k));
    };
    const fmtKpi = (keys, extraFilter) => {
      const arr = trades.filter((t) => matchSetup(t.setup, keys) && (!extraFilter || extraFilter(t)));
      if (!arr.length) return { n: 0, wr: "-", pf: "-", r: "0.00R", rVal: 0 };
      const m = calcTradeMetrics(arr);
      return {
        n: m.n,
        wr: `${m.winRate.toFixed(1)}%`,
        pf: Number.isFinite(m.pf) ? m.pf.toFixed(2) : "∞",
        r: `${m.totalR >= 0 ? "+" : ""}${m.totalR.toFixed(1)}R`,
        rVal: m.totalR,
      };
    };

    const STRATEGIES = ACTIVE_STRATEGIES;


    // 1. 頂部三軌策略切換卡（包法 A：外框包覆三張策略卡，內層深色底分出層次；鐵律橫幅獨立於框下）
    const topCard = view.createDiv({ cls: "tos-card tos-strat-top-card" });
    const bar = topCard.createDiv({ cls: "tos-strat-bar" });
    for (const st of STRATEGIES) {
      const kpi = fmtKpi(st.keys);
      const chip = bar.createDiv({
        cls: `tos-strat-chip is-${st.id}${this.activeStrategyId === st.id ? " active" : ""}`,
      });
      chip.onclick = () => {
        this.activeStrategyId = st.id;
        this.render(false);
      };
      const top = chip.createDiv({ cls: "tos-strat-chip-top" });
      top.createDiv({ cls: "tos-strat-chip-title", text: st.title });
      top.createSpan({ cls: `tos-tag-pill ${st.pillCls}`, text: st.pill });
      const subEl = chip.createDiv({ cls: "tos-strat-chip-sub", text: st.sub });
      subEl.title = st.sub || "";

      const kpiRow = chip.createDiv({ cls: "tos-strat-kpi-row" });
      const s1 = kpiRow.createSpan(); s1.appendText("樣本 "); s1.createEl("b", { text: String(kpi.n) }); s1.appendText(" 筆");
      const s2 = kpiRow.createSpan(); s2.appendText("勝率 "); s2.createEl("b", { text: kpi.wr });
      const s3 = kpiRow.createSpan(); s3.appendText("PF "); s3.createEl("b", { text: kpi.pf });
      const s4 = kpiRow.createSpan(); s4.appendText("累計 "); s4.createEl("b", { cls: kpi.rVal > 0 ? "pos" : kpi.rVal < 0 ? "neg" : "", text: kpi.r });
    }

    const cur = STRATEGIES.find((x) => x.id === this.activeStrategyId) || STRATEGIES[0];
    if (!this.strategyChecks[cur.id]) this.strategyChecks[cur.id] = {};

    // 2. 依三大策略切換紅、黃、藍鐵律橫幅（附一鍵切換至今日作戰）
    const ruleToneCls = cur.id === "squeeze" ? "is-amber" : cur.id === "v7" ? "is-blue" : "is-red";
    const ruleBanner = view.createDiv({ cls: `tos-red-rule-banner tos-rule-banner-row ${ruleToneCls}` });
    ruleBanner.createSpan({ text: cur.rule });
    const activateOpsBtn = ruleBanner.createEl("button", {
      cls: "tos-strat-go-ops-btn",
      text: "⚔️ 切此策略去作戰 →",
    });
    activateOpsBtn.onclick = () => {
      this.activeStrategyId = cur.id;
      this.activeTab = "ops";
      this.render(false);
    };

    // 3. 雙欄無嵌套精緻面板
    const grid2 = view.createDiv({ cls: "tos-strat-grid-2" });

    // 左面板：看盤結構與進場硬標準
    const leftPanel = grid2.createDiv({ cls: "tos-panel" });
    leftPanel.createDiv({ cls: "tos-panel-hdr", text: uiTitle("card_strat_left", "📺 看盤結構與原課硬標準") });

    // 時框階梯（等寬步驟卡，徹底消除折行斷裂）
    const tfSec = leftPanel.createDiv({ cls: "tos-strat-block" });
    tfSec.createDiv({ cls: "tos-sec-title", text: uiTitle("sec_strat_tf", "時框階梯") });
    const ladder = tfSec.createDiv({ cls: "tos-tf-ladder" });
    for (const l of cur.ladders) {
      const grp = ladder.createDiv({ cls: "tos-tf-group" });
      if (l.lbl) grp.createDiv({ cls: "tos-tf-lbl-top", text: l.lbl });
      const steps = Array.isArray(l.steps) ? l.steps : [];
      const stepsGrid = grp.createDiv({ cls: "tos-tf-steps-grid" });
      stepsGrid.style.setProperty("--tos-tf-cols", String(Math.max(1, steps.length)));
      steps.forEach(([k, v], i) => {
        const card = stepsGrid.createDiv({ cls: `tos-tf-card${i > 0 ? " has-arrow" : ""}` });
        card.createDiv({ cls: "tos-tf-k", text: k || "" });
        card.createDiv({ cls: "tos-tf-v", text: v || "" });
      });
    }

    // 進場硬標準與否決紅線（左色條分級微卡片 ＋ 主旨／細則雙行分層）
    const chkSec = leftPanel.createDiv({ cls: "tos-strat-block" });
    const chkTitle = chkSec.createDiv({ cls: "tos-sec-title" });
    chkTitle.createSpan({ text: uiTitle("sec_strat_checks", "進場硬標準與否決紅線（連動今日作戰）") });
    const goGateLink = chkTitle.createSpan({ cls: "tos-reset-txt", text: "⚔️ 去今日作戰檢核 →" });
    goGateLink.onclick = () => {
      this.activeStrategyId = cur.id;
      this.activeTab = "ops";
      this.render(false);
    };
    const chkList = chkSec.createDiv({ cls: "tos-rule-card-list" });
    for (const c of cur.checks) {
      const tone = c.cls === "veto" ? "is-veto" : c.cls === "bonus" ? "is-bonus" : "is-std";
      const card = chkList.createDiv({ cls: `tos-rule-card ${tone}` });
      const head = card.createDiv({ cls: "tos-rule-card-head" });
      if (c.tag) head.createSpan({ cls: `tos-dot-tag${c.cls ? " " + c.cls : ""}`, text: c.tag });
      const cleanTitle = String(c.title || "").replace(/[？?]+$/, "").trim();
      if (cleanTitle) {
        head.createSpan({ cls: "tos-rule-card-title", text: cleanTitle });
        const bodyEl = card.createDiv({ cls: "tos-rule-card-body" });
        appendRich(bodyEl, c.txt || "");
      } else {
        const bodyEl = head.createSpan({ cls: "tos-chk-txt" });
        appendRich(bodyEl, c.txt || "");
      }
    }

    // 指標與介面規格（一次性盤面配置放底部備查，膠囊鍵名＋柔和底線）
    const specSec = leftPanel.createDiv({ cls: "tos-strat-block" });
    specSec.createDiv({ cls: "tos-sec-title", text: uiTitle("sec_strat_specs", "指標與介面規格") });
    const specList = specSec.createDiv({ cls: "tos-spec-list" });
    for (const sp of cur.specs) {
      const item = specList.createDiv({ cls: "tos-spec-item" });
      item.createSpan({ cls: "tos-spec-k", text: sp.k });
      const vEl = item.createSpan({ cls: "tos-spec-v" });
      appendRich(vEl, sp.v);
    }

    // 右面板：子招式戰績與持倉時間軸
    const rightPanel = grid2.createDiv({ cls: "tos-panel" });
    rightPanel.createDiv({ cls: "tos-panel-hdr", text: uiTitle("card_strat_right", "🎯 子招式戰績與持倉時間軸") });

    const tblSec = rightPanel.createDiv({ cls: "tos-strat-block" });
    tblSec.createDiv({ cls: "tos-sec-title", text: uiTitle("sec_strat_subs", "子招式實績（自動連動帳本）") });
    const tbl = tblSec.createEl("table", { cls: "tos-clean-tbl" });
    const thead = tbl.createEl("thead");
    const hr = thead.createEl("tr");
    hr.createEl("th", { text: "招式" });
    hr.createEl("th", { text: "結構重點" });
    const thRight = hr.createEl("th", { text: "戰績" });
    thRight.classList.add("tos-th-right");

    const tbody = tbl.createEl("tbody");
    for (const sub of cur.subSetups) {
      const tr = tbody.createEl("tr", { cls: sub.ban ? "ban" : "" });
      tr.createEl("td", { text: sub.name });
      const descTd = tr.createEl("td");
      appendRich(descTd, sub.desc);
      const kpiTd = tr.createEl("td");
      if (sub.ban) {
        kpiTd.createSpan({ cls: "tos-kpi-pill is-ban", text: `🚫 ${sub.staticKpi || "禁止"}` });
      } else if (sub.staticKpi) {
        kpiTd.createSpan({ cls: "tos-kpi-pill is-flat", text: sub.staticKpi });
      } else {
        const sk = fmtKpi(sub.keys, sub.filterFn);
        if (sk.n === 0) {
          kpiTd.createSpan({ cls: "tos-kpi-pill is-zero", text: "0 筆" });
        } else {
          const toneCls = sk.rVal > 0 ? "is-win" : sk.rVal < 0 ? "is-loss" : "is-flat";
          kpiTd.createSpan({ cls: `tos-kpi-pill ${toneCls}`, text: `${sk.n}單 · ${sk.wr} · ${sk.r}` });
        }
      }
    }

    // 持倉管理時間軸（數字圓章 ＋ 微底步驟卡 ＋ 分號自動條列短行）
    const tlSec = rightPanel.createDiv({ cls: "tos-strat-block" });
    tlSec.createDiv({ cls: "tos-sec-title", text: uiTitle("sec_strat_tl", "進場與持倉管理時間軸") });
    const timeline = tlSec.createDiv({ cls: "tos-timeline tos-tl-cards" });
    cur.timeline.forEach((t, idx) => {
      const item = timeline.createDiv({ cls: `tos-tl-card${t.cls ? " " + t.cls : ""}` });
      const headRow = item.createDiv({ cls: "tos-tl-card-head" });
      headRow.createSpan({ cls: "tos-tl-num", text: String(idx + 1) });
      headRow.createSpan({ cls: "tos-tl-head", text: t.head });
      const parts = String(t.desc || "")
        .split(/\r?\n|；/)
        .map((s) => s.trim())
        .filter(Boolean);
      if (parts.length > 1) {
        const ul = item.createDiv({ cls: "tos-tl-bullets" });
        for (const p of parts) {
          const line = ul.createDiv({ cls: "tos-tl-bullet" });
          line.createSpan({ cls: "tos-tl-dot", text: "·" });
          const span = line.createSpan({ cls: "tos-tl-btxt" });
          appendRich(span, p);
        }
      } else {
        const descEl = item.createDiv({ cls: "tos-tl-desc" });
        appendRich(descEl, t.desc || "");
      }
    });

    const linkBar = rightPanel.createDiv({ cls: "tos-link-bar" });
    for (const lk of cur.links) {
      const b = linkBar.createEl("button", { cls: "tos-ghost-btn", text: lk.label });
      b.onclick = () => this.openNotePath(lk.path);
    }
  }
  renderMapTab(wrap, stats) {
    // 1. 頂部 4 條進度：Gate 1～4（進度與評估同一條）
    const pfNow = stats.northStar.pf;
    const g = ACTIVE_GATES;
    const g3Ok = stats.tradeCount >= g.tradeGoal && pfNow > g.pfTarget;
    const gateBars = [
      { key: "hw", name: "裸 K 畫圖", cur: stats.hwCount, goal: g.hwGoal, unit: "張", ok: stats.hwCount >= g.hwGoal, need: `累積 ${g.hwGoal} 張 HW`, run: () => this.createCard("hw") },
      { key: "pb", name: "A+ 圖庫", cur: stats.pbCount, goal: g.pbGoal, unit: "張", ok: stats.pbCount >= g.pbGoal, need: `累積 ${g.pbGoal} 張 PB`, run: () => this.createCard("pb") },
      { key: "trade", name: "百單模擬", cur: stats.tradeCount, goal: g.tradeGoal, unit: "筆", ok: g3Ok, need: `${g.tradeGoal} 筆模擬單＋PF > ${g.pfTarget}（現 ${pfNow.toFixed(2)}）`, run: () => this.createCard("trade") },
      { key: "live", name: "微型真倉", cur: g3Ok ? 1 : 0, goal: 1, unit: "關", ok: false, need: "微型真倉實測 +15R", run: () => this.openNotePath("01_我的交易憲法與SOP/3_頂級交易員養成SOP.md") },
    ];
    const gateBlock = wrap.createDiv({ cls: "tos-card tos-gate-block" });
    const gateGrid = gateBlock.createDiv({ cls: "tos-kpi-grid tos-gate-grid" });
    let gateRecommend = false;
    for (const g of gateBars) {
      const isFull = g.ok;
      const pct = Math.min(100, (g.cur / g.goal) * 100);
      const isNext = !isFull && !gateRecommend;
      if (isNext) gateRecommend = true;
      const card = gateGrid.createDiv({ cls: `tos-kpi tos-kpi-${g.key}${isFull ? " is-complete" : ""}${isNext ? " is-next" : ""}` });
      const top = card.createDiv({ cls: "tos-kpi-top" });
      top.createSpan({ text: `${isFull ? "✅ " : isNext ? "🔥 " : ""}${g.name}` });
      top.createSpan({ cls: "tos-kpi-pct", text: `${Math.round(pct)}%` });
      card.createDiv({ cls: "tos-kpi-val", text: `${g.cur} / ${g.goal} ${g.unit}` });
      const track = card.createDiv({ cls: "tos-bar-track" });
      track.createDiv({ cls: "tos-bar-fill" }).style.width = `${pct}%`;
      card.createDiv({ cls: "tos-kpi-sub", text: isFull ? "✅ 已通關" : `${isNext ? "🔥 建議先做：" : ""}${g.need}` });
      card.title = `${g.name}：${g.cur} / ${g.goal} ${g.unit}\n${isFull ? "已通關" : g.need}\n（點擊前往）`;
      card.onclick = () => g.run();
      card.tabIndex = 0;
      card.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); g.run(); } };
    }
    {
      const passed = gateBars.filter((x) => x.ok).length;
      const next = gateBars.find((x) => !x.ok);
      gateBlock.title = `生涯進度總覽：已通關 ${passed} / ${gateBars.length} 關\n${next ? `下一關：${next.name}（${next.need}）` : "全部通關 🎉"}`;
    }

    // 2. 三欄地圖：左 主線進度｜中 課程推進｜右 系統入口
    const mapGrid = wrap.createDiv({ cls: "tos-map-grid" });
    const leftCol = mapGrid.createDiv({ cls: "tos-map-col" });
    const midCol = mapGrid.createDiv({ cls: "tos-map-col" });
    const rightCol = mapGrid.createDiv({ cls: "tos-map-col" });

    // 3. 中欄：課程進度＋下一堂＋建卡
    const courseCard = midCol.createDiv({ cls: "tos-card tos-map-course" });

    const coursePct = stats.coursesTotal ? Math.round((stats.coursesDone / stats.coursesTotal) * 100) : 0;
    const cBox = courseCard.createDiv({
      cls: `tos-kpi tos-kpi-course${coursePct >= 100 ? " is-complete" : ""}`,
    });
    const cTop = cBox.createDiv({ cls: "tos-kpi-top" });
    cTop.createSpan({ text: uiTitle("card_map_course", "📚 現代必修課") });
    cTop.createSpan({ cls: "tos-kpi-pct", text: `${coursePct}%` });
    cBox.createDiv({ cls: "tos-kpi-val", text: `${stats.coursesDone} / ${stats.coursesTotal}` });
    const cTrack = cBox.createDiv({ cls: "tos-bar-track" });
    cTrack.createDiv({ cls: "tos-bar-fill" }).style.width = `${coursePct}%`;
    cBox.createDiv({
      cls: "tos-kpi-sub",
      text: coursePct >= 100
        ? "✅ 已全部完課"
        : `還差 ${Math.max(0, stats.coursesTotal - stats.coursesDone)} 堂`,
    });

    const lessonRow = courseCard.createDiv({ cls: "tos-row" });
    if (stats.nextLesson) {
      const box = lessonRow.createDiv({ cls: "tos-lesson-box" });
      box.createSpan({ cls: "tos-lesson-series", text: `📘 ${stats.nextSeries}` });
      const clean = stats.nextLesson.basename.replace(/（整理）$/, "").replace(/_/g, " ");
      box.createDiv({ cls: "tos-lesson-title", text: clean, title: stats.nextLesson.basename });
      const openBtn = box.createEl("button", { text: "📖 打開" });
      openBtn.onclick = () => this.openNotePath(stats.nextLesson.path);
      const doneBtn = box.createEl("button", { cls: "tos-btn-lesson", text: "✅ 已看 → 下一課" });
      doneBtn.onclick = () => this.markLessonWatched(stats.nextLesson);
    } else {
      lessonRow.createDiv({ cls: "tos-lesson-title", text: "🎉 Allen 現代主線課程已全部完課！" });
    }

    // 4. HW／PB 資料庫（移到下方全寬，兩張並排）
    const listGrid = wrap.createDiv({ cls: "tos-grid-2" });
    const renderTrainDb = (parent, title, list, cols) => {
      const card = parent.createDiv({ cls: "tos-card tos-db-card" });
      const head = card.createDiv({ cls: "tos-card-title" });
      head.createSpan({ text: title });
      const real = list.filter((x) => !x.isExample);
      head.createSpan({ cls: "tos-badge neutral", text: `${real.length} 筆` });

      const toolbar = card.createDiv({ cls: "tos-db-toolbar" });
      const search = toolbar.createEl("input", { type: "search", cls: "tos-db-search", placeholder: "🔍 搜尋檔名／商品／關鍵字" });
      const syms = ["ALL", ...new Set(real.map((x) => String(x.symbol || "").trim()).filter((v) => v && v !== "-"))];
      const symSel = toolbar.createEl("select", { cls: "tos-select" });
      for (const sym of syms) symSel.createEl("option", { value: sym, text: sym === "ALL" ? "全部商品" : sym });
      const sortSel = toolbar.createEl("select", { cls: "tos-select" });
      for (const so of [
        { id: "date-desc", label: "日期 新→舊" },
        { id: "date-asc", label: "日期 舊→新" },
        { id: "name", label: "名稱" },
      ]) sortSel.createEl("option", { value: so.id, text: so.label });

      const countEl = card.createDiv({ cls: "tos-db-count" });

      if (!real.length) {
        card.createDiv({ cls: "tos-db-empty", text: "尚無紀錄，點上方 Gate 進度卡即可建立第一筆。" });
        countEl.textContent = "0 筆";
        return;
      }

      const wrapEl = card.createDiv({ cls: "tos-db-wrap" });
      const tbl = wrapEl.createEl("table", { cls: "tos-table tos-db-table" });
      const hr = tbl.createEl("tr");
      for (const c of cols) hr.createEl("th", { text: c.label });

      const tbody = tbl.createEl("tbody");
      const rows = [];
      for (const it of real) {
        const tr = tbody.createEl("tr", { cls: "tos-link-row" });
        tr.dataset.symbol = String(it.symbol || "-");
        tr.dataset.date = String(it.date || "");
        tr.dataset.name = String(it.name || "");
        tr.dataset.search = [it.name, it.symbol, it.timeframe, it.concept, it.strategy, it.direction, it.session, it.date]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        tr.onclick = () => this.openNotePath(it.file.path);
        for (const c of cols) {
          const td = tr.createEl("td", { text: String(c.get(it) || "-") });
          if (c.cls) td.className = c.cls;
        }
        rows.push(tr);
      }

      const apply = () => {
        const q = search.value.trim().toLowerCase();
        const sym = symSel.value;
        let shown = 0;
        for (const tr of rows) {
          const ok = (!q || tr.dataset.search.includes(q)) && (sym === "ALL" || tr.dataset.symbol === sym);
          tr.style.display = ok ? "" : "none";
          if (ok) shown += 1;
        }
        countEl.textContent = `顯示 ${shown} / ${rows.length} 筆`;
      };
      const sortRows = () => {
        const mode = sortSel.value;
        const sorted = [...rows].sort((a, b) => {
          if (mode === "date-asc") return a.dataset.date.localeCompare(b.dataset.date);
          if (mode === "name") return a.dataset.name.localeCompare(b.dataset.name, "zh-Hant", { numeric: true });
          return b.dataset.date.localeCompare(a.dataset.date);
        });
        for (const tr of sorted) tbody.appendChild(tr);
        apply();
      };
      search.oninput = apply;
      symSel.onchange = apply;
      sortSel.onchange = sortRows;
      countEl.textContent = `顯示 ${rows.length} / ${rows.length} 筆`;
    };

    renderTrainDb(listGrid, `${uiTitle("card_map_hw", "✍️ 畫圖作業 HW")}（${stats.hwCount} / ${ACTIVE_GATES.hwGoal}）`, stats.hwList || [], [
      { label: "ID", get: (x) => String(x.name || "").split("_")[0], cls: "tos-nowrap" },
      { label: "日期", get: (x) => x.date, cls: "tos-nowrap" },
      { label: "商品", get: (x) => x.symbol, cls: "tos-nowrap" },
      { label: "時框", get: (x) => x.timeframe, cls: "tos-nowrap" },
      { label: "概念", get: (x) => x.concept },
    ]);
    renderTrainDb(listGrid, `${uiTitle("card_map_pb", "🎯 A+ 圖庫 PB")}（${stats.pbCount} / ${ACTIVE_GATES.pbGoal}）`, stats.pbList || [], [
      { label: "ID", get: (x) => String(x.name || "").split("_")[0], cls: "tos-nowrap" },
      { label: "日期", get: (x) => x.date, cls: "tos-nowrap" },
      { label: "商品", get: (x) => x.symbol, cls: "tos-nowrap" },
      { label: "方向", get: (x) => x.direction, cls: "tos-nowrap" },
      { label: "策略", get: (x) => x.strategy },
      { label: "RR", get: (x) => (x.rr ? `1:${Number(x.rr).toFixed(1)}` : "-"), cls: "tos-nowrap" },
    ]);

    // 5. Allen 主線課程進度（左欄，內容排版不變）
    const serCard = leftCol.createDiv({ cls: "tos-card tos-map-series" });
    serCard.createDiv({ cls: "tos-card-title", text: uiTitle("card_map_series", "📚 Allen 主線課程進度（點擊開啟 MOC）") });
    const serGrid = serCard.createDiv({ cls: "tos-series-grid" });
    for (const s of stats.seriesStats) {
      const src = ACTIVE_SERIES.find((x) => x.label === s.label) || s;
      const pct = s.total ? Math.round((s.done / s.total) * 100) : 0;
      const isFull = s.total > 0 && pct >= 100;
      const row = serGrid.createDiv({ cls: `tos-series-row tos-link-row${isFull ? " is-complete" : ""}` });
      row.onclick = () => this.openNotePath(s.moc);
      row.tabIndex = 0;
      row.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); this.openNotePath(s.moc); } };
      const head = row.createDiv({ cls: "tos-series-head" });
      head.createSpan({ text: s.label });
      head.createSpan({ cls: "tos-series-pct", text: `${s.done}/${s.total}` });
      const track = row.createDiv({ cls: "tos-bar-track" });
      track.createDiv({ cls: "tos-bar-fill" }).style.width = `${pct}%`;
    }

    // 6. 系統入口（右欄下方）
    const linkCard = rightCol.createDiv({ cls: "tos-card tos-map-links" });
    linkCard.createDiv({ cls: "tos-card-title", text: uiTitle("card_map_links", "🧭 系統入口") });
    const linksBox = linkCard.createDiv({ cls: "tos-row" });
    for (const lk of ACTIVE_LINKS) {
      const b = linksBox.createEl("button", { text: lk.label });
      b.onclick = () => this.openNotePath(lk.path);
    }
    const modalBtn = linksBox.createEl("button", { cls: "tos-ext-btn", text: "⚙️ 進階編輯" });
    modalBtn.onclick = () => new ContentEditorModal(this.app, this).open();
  }

  async loadConfig() {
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
      new Notice("Trading OS 設定檔 JSON 格式有誤，暫用預設值");
      applyConfig(DEFAULT_CONFIG);
    }
  }

  async render(forceRescan = true) {
    await this.loadConfig();
    const isTabChanged = this._prevTab !== this.activeTab;
    this._prevTab = this.activeTab;
    const root = this.contentEl;
    const prevScroll = root.scrollTop;
    const prevParentScroll = root.parentElement ? root.parentElement.scrollTop : 0;
    root.empty();
    if (isTabChanged) {
      root.scrollTop = 0;
      if (root.parentElement) root.parentElement.scrollTop = 0;
    }
    const wrap = root.createDiv({ cls: "tos-wrap" });
    if (forceRescan || !this.cachedStats) {
      this.cachedStats = this.collectVaultStats();
    }
    const stats = this.cachedStats;

    // 1. 戰情標題列（不吸頂）＋ 分頁導覽列（唯一吸頂）
    const header = wrap.createDiv({ cls: "tos-header tos-header-top" });
    const titleRow = header.createDiv({ cls: "tos-title-row" });
    titleRow.createEl("h2", { text: uiTitle("appTitle", "⚔️ Trading OS 操控工作台") });
    titleRow.createSpan({
      cls: `tos-pill ${stats.breakerLevel}`,
      text: stats.breakerText,
    });

    const clockWrap = header.createDiv({ cls: "tos-clock" });
    this.clockEl = clockWrap.createSpan({ text: "🕒 --:--:--" });
    this.kzEl = clockWrap.createSpan({ cls: "tos-pill", text: "Killzone" });
    this.updateClockDom();

    // 2. 分頁導覽列（吸頂）＋ 實戰必要原檔直開（右側同行）
    const stickyBar = wrap.createDiv({ cls: "tos-sticky-bar" });
    const tabsBar = stickyBar.createDiv({ cls: "tos-tabs" });
    const tabsLeft = tabsBar.createDiv({ cls: "tos-tabs-left" });
    const tabDefs = [
      { id: "ops", label: uiTitle("tab_ops", "⚔️ 今日作戰"), zone: "live" },
      { id: "intel", label: uiTitle("tab_intel", "📡 每日資訊"), zone: "live" },
      { id: "strategy", label: uiTitle("tab_strategy", "📐 策略聖經"), zone: "review" },
      { id: "ledger", label: uiTitle("tab_ledger", "📒 戰情總帳"), zone: "review" },
      { id: "stats", label: uiTitle("tab_stats", "📊 百單體檢"), zone: "review" },
      { id: "map", label: uiTitle("tab_map", "🎯 生涯地圖"), zone: "learn" },
    ];
    for (const td of tabDefs) {
      const tbtn = tabsLeft.createEl("button", {
        cls: `tos-tab tos-zone-${td.zone || "review"} ${this.activeTab === td.id ? "active" : ""}`,
        text: td.label,
      });
      tbtn.onclick = () => {
        this.activeTab = td.id;
        this.render(false);
      };
    }

    const tabsRight = tabsBar.createDiv({ cls: "tos-tabs-right" });
    const advEditBtn = tabsRight.createEl("button", { cls: "tos-ext-btn", text: "⚙️ 進階編輯" });
    advEditBtn.onclick = () => new ContentEditorModal(this.app, this).open();
    const btnRefresh = tabsRight.createEl("button", { cls: "tos-ext-btn tos-refresh-btn", text: "🔄 刷新" });
    btnRefresh.onclick = async () => {
      if (this.activeTab === "intel") {
        btnRefresh.disabled = true;
        btnRefresh.textContent = "⏳ 同步中";
        await this.ensureIntelData(true);
      }
      this.render();
    };
    const navItems = [
      { label: "🎯 圖書館總目錄 ↗", path: "01_我的交易憲法與SOP/0_交易員總控台.md" },
    ];
    for (const item of navItems) {
      const b = tabsRight.createEl("button", { cls: "tos-ext-btn", text: item.label });
      b.onclick = () => this.openNotePath(item.path);
    }

    // 3. 依 activeTab 動態渲染內容
    if (this.activeTab === "ops") await this.renderOpsTab(wrap, stats);
    else if (this.activeTab === "intel") await this.renderIntelTab(wrap, stats);
    else if (this.activeTab === "ledger") this.renderLedgerTab(wrap, stats);
    else if (this.activeTab === "stats") this.renderStatsTab(wrap, stats);
    else if (this.activeTab === "strategy") this.renderStrategyTab(wrap, stats);
    else if (this.activeTab === "map") this.renderMapTab(wrap, stats);

    if (isTabChanged) {
      root.scrollTop = 0;
      if (root.parentElement) root.parentElement.scrollTop = 0;
    } else {
      root.scrollTop = prevScroll;
      if (root.parentElement) root.parentElement.scrollTop = prevParentScroll;
    }
  }
}


const LONG_FIELDS = new Set(["def", "rx", "desc", "txt", "v", "rule", "text"]);
const WIDE_FIELDS = new Set(["def", "rx", "desc", "txt", "v"]);

class ContentEditorModal extends Modal {
  constructor(app, view) {
    super(app);
    this.view = view;
    this.dirty = false;
    this.savedOnce = false;
    this.dirtyEl = null;
    this.saveBtn = null;
    this.file = null;
    this._onKeydown = null;
    this.searchQuery = "";
  }

  markDirty() {
    this.savedOnce = false;
    if (!this.dirty) {
      this.dirty = true;
      if (this.dirtyEl) this.dirtyEl.textContent = "● 未儲存";
      if (this.saveBtn) this.saveBtn.textContent = "💾 儲存變更";
    }
  }

  bindAutoGrow(detailsEl) {
    if (!detailsEl) return;
    detailsEl.addEventListener("toggle", () => {
      if (detailsEl.open) {
        requestAnimationFrame(() => {
          detailsEl.querySelectorAll("textarea").forEach((ta) => this.grow(ta));
        });
      }
    });
  }

  loadDataFromConfig(cfg) {
    const clone = (v) => JSON.parse(JSON.stringify(v));
    this.data = {
      constitution: clone(cfg.constitution || DEFAULT_CONFIG.constitution),
      vaccines: clone(cfg.vaccines || DEFAULT_CONFIG.vaccines),
      series: clone(cfg.series || DEFAULT_CONFIG.series),
      links: clone(cfg.links || DEFAULT_CONFIG.links),
      strategies: clone(cfg.strategies || DEFAULT_CONFIG.strategies),
      symbols: clone(cfg.symbols || DEFAULT_SIZER_SYMBOLS),
      uiTitles: clone(cfg.uiTitles && typeof cfg.uiTitles === "object" ? cfg.uiTitles : {}),
    };
    this.dayCutoffMode = cfg.dayCutoffMode === "taipei" ? "taipei" : "ny17";
    this.gates = Object.assign({ hwGoal: 20, pbGoal: 25, tradeGoal: 100, pfTarget: 2.0 }, cfg.gates || {});
  }

  onClose() {
    if (this._onKeydown) {
      window.removeEventListener("keydown", this._onKeydown, true);
      this._onKeydown = null;
    }
    if (this.dirty && !this.savedOnce) new Notice("⚠️ 關閉未儲存，進階編輯的修改已放棄");
  }

  async onOpen() {
    this.file = this.app.vault.getAbstractFileByPath(CONFIG_PATH);
    let cfg = DEFAULT_CONFIG;
    if (this.file instanceof TFile) {
      try {
        cfg = Object.assign({}, DEFAULT_CONFIG, JSON.parse(await this.app.vault.read(this.file)));
      } catch (e) {
        new Notice("設定檔格式有誤，先載入預設值");
      }
    }
    this.loadDataFromConfig(cfg);
    this.renderEditor();

    // Ctrl+S 直接存（不關窗）
    this._onKeydown = (ev) => {
      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "s") {
        ev.preventDefault();
        if (this.saveBtn) this.saveBtn.click();
      }
    };
    window.addEventListener("keydown", this._onKeydown, true);
  }

  applySearchFilter(body, rawQuery) {
    const q = String(rawQuery || "").trim().toLowerCase();
    this.searchQuery = rawQuery || "";
    const allSecs = body.querySelectorAll("details.tos-editor-section");
    if (!q) {
      body.querySelectorAll(".tos-ed-hidden").forEach((el) => el.classList.remove("tos-ed-hidden"));
      body.querySelectorAll(".tos-ed-hit").forEach((el) => el.classList.remove("tos-ed-hit"));
      return;
    }
    const rowText = (row) => {
      const parts = [row.textContent || ""];
      row.querySelectorAll("input, textarea, select").forEach((el) => {
        if (el.value) parts.push(String(el.value));
        if (el.placeholder) parts.push(String(el.placeholder));
      });
      return parts.join(" ").toLowerCase();
    };
    const matchTree = (det) => {
      const sum = det.querySelector(":scope > summary");
      const sumMatch = sum && (sum.textContent || "").toLowerCase().includes(q);
      let childHit = false;
      det.querySelectorAll(":scope > .tos-editor-sec-body > details, :scope > .tos-editor-strat-body > details").forEach((sub) => {
        if (matchTree(sub)) childHit = true;
      });
      const directRows = det.querySelectorAll(
        ":scope > .tos-editor-sec-body > .tos-editor-rows > .tos-editor-row, :scope > .tos-editor-sec-body > .tos-editor-row, :scope > .tos-editor-strat-body > .tos-editor-row, :scope > .tos-editor-rows > .tos-editor-row, :scope > .tos-editor-row"
      );
      let rowHit = false;
      directRows.forEach((r) => {
        const ok = sumMatch || rowText(r).includes(q);
        r.classList.toggle("tos-ed-hidden", !ok);
        r.classList.toggle("tos-ed-hit", !sumMatch && ok);
        if (ok) rowHit = true;
      });
      const cells = det.querySelectorAll(":scope > .tos-editor-sec-body > .tos-editor-grid > .tos-editor-cell");
      cells.forEach((c) => {
        if (rowText(c).includes(q)) rowHit = true;
      });
      const matched = sumMatch || childHit || rowHit;
      det.classList.toggle("tos-ed-hidden", !matched);
      if (matched) {
        det.open = true;
        requestAnimationFrame(() => {
          det.querySelectorAll("textarea").forEach((ta) => this.grow(ta));
        });
      }
      return matched;
    };
    allSecs.forEach((sec) => matchTree(sec));
  }

  renderEditor() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass("tos-editor");
    contentEl.createEl("h3", { text: "⚙️ 編輯工作台內容" });
    contentEl.createDiv({
      cls: "tos-editor-hint",
      text: "大綱模式：點區塊標題展開，或直接用下方搜尋欄定位。改完按「儲存」（Ctrl+S）。",
    });

    const tools = contentEl.createDiv({ cls: "tos-editor-tools" });
    const searchInp = tools.createEl("input", {
      type: "search",
      cls: "tos-editor-search",
      placeholder: "🔍 搜尋規則、策略、商品或卡片標題（如：壓縮、日曆、0.5R）...",
    });
    searchInp.value = this.searchQuery || "";

    const expandBtn = tools.createEl("button", { cls: "tos-ext-btn", text: "▾ 全部展開" });
    expandBtn.onclick = () => {
      contentEl.querySelectorAll("details.tos-editor-section, details.tos-ladder-sec").forEach((d) => {
        d.open = true;
      });
      contentEl.querySelectorAll("details.tos-editor-strat").forEach((d) => {
        d.open = false;
      });
      requestAnimationFrame(() => {
        contentEl.querySelectorAll("details[open] textarea").forEach((ta) => this.grow(ta));
      });
    };
    const collapseBtn = tools.createEl("button", { cls: "tos-ext-btn", text: "▸ 全部收起" });
    collapseBtn.onclick = () => {
      searchInp.value = "";
      this.applySearchFilter(body, "");
      contentEl.querySelectorAll("details").forEach((d) => {
        d.open = false;
      });
    };

    const body = contentEl.createDiv({ cls: "tos-editor-body" });
    searchInp.oninput = () => this.applySearchFilter(body, searchInp.value);

    // 1. 交易日基準時區
    const tzBox = this.openSection(body, "🕒 交易日基準時區（對齊日曆／DRC／日熔斷）");
    const tzRow = tzBox.body.createDiv({ cls: "tos-editor-row" });
    tzRow.createSpan({ cls: "tos-editor-label", text: "換日基準" });
    const tzSel = tzRow.createDiv({ cls: "tos-editor-field" }).createEl("select", { cls: "tos-select" });
    for (const optDef of [
      { v: "ny17", t: "紐約交易日（NY 17:00 換日｜推薦，對齊 TV / FX365 日線）" },
      { v: "taipei", t: "台北自然日（00:00 換日｜GMT+8 本地時間）" },
    ]) {
      const o = tzSel.createEl("option", { value: optDef.v, text: optDef.t });
      if (this.dayCutoffMode === optDef.v) o.selected = true;
    }
    tzSel.onchange = () => {
      this.dayCutoffMode = tzSel.value;
      this.markDirty();
    };

    // 2. 盤中通用紀律
    this.buildList(body, "🚦 盤中通用紀律（跨策略）", ["title", "desc"], this.data.constitution, {
      title: "題目",
      desc: "說明（滑過顯示）",
    }, () => ({ key: "g" + Date.now().toString(36), title: "", desc: "" }));

    // 3. 手數試算預設商品（六大主力）
    this.buildList(body, "🧮 手數試算預設商品（六大主力）", ["symbol", "label", "pipVal", "unitHint"], this.data.symbols, {
      symbol: "代號",
      label: "短稱",
      pipVal: "預設點值($)",
      unitHint: "點值說明",
    }, () => ({ symbol: "", label: "", pipVal: 10, unitHint: "" }), {
      pipVal: { type: "number" },
    });

    // 4. 疫苗標籤
    this.buildList(body, "💊 疫苗標籤", ["tag", "def", "rx"], this.data.vaccines, {
      tag: "#錯_標籤",
      def: "行為定義",
      rx: "疫苗處方",
    }, () => ({ tag: "#錯_", def: "", rx: "" }));

    // 5. Gate 目標
    const gateBox = this.openSection(body, "🏁 Gate 目標數字");
    const gateRow = gateBox.body.createDiv({ cls: "tos-editor-grid" });
    for (const gd of [
      { key: "hwGoal", label: "HW 張數" },
      { key: "pbGoal", label: "PB 張數" },
      { key: "tradeGoal", label: "模擬單筆數" },
      { key: "pfTarget", label: "PF 門檻" },
    ]) {
      const cell = gateRow.createDiv({ cls: "tos-editor-cell" });
      cell.createSpan({ text: gd.label });
      const inp = cell.createEl("input", { type: "number", value: String(this.gates[gd.key] ?? "") });
      inp.step = "any";
      inp.oninput = () => {
        this.gates[gd.key] = Number(inp.value) || 0;
        this.markDirty();
      };
    }

    // 6. 策略聖經
    const stratBox = this.openSection(body, `📐 策略聖經（${this.data.strategies.length} 軌）`);
    const checkToneOpts = [
      { v: "", t: "一般（青藍）" },
      { v: "veto", t: "否決紅線（紅）" },
      { v: "bonus", t: "加分／0721（綠）" },
    ];
    const tlToneOpts = [
      { v: "", t: "進場（青藍）" },
      { v: "guard", t: "防守鎖利（琥珀）" },
      { v: "exit", t: "紅線離場（紅）" },
    ];

    for (const st of this.data.strategies) {
      const one = stratBox.body.createEl("details", { cls: "tos-editor-strat" });
      this.bindAutoGrow(one);
      const sum = one.createEl("summary", { cls: "tos-editor-strat-title", text: st.title || st.id || "未命名策略" });
      const sBody = one.createDiv({ cls: "tos-editor-strat-body" });
      this.textField(sBody, "標題", st, "title", "", (v) => {
        sum.textContent = v || st.id || "未命名策略";
      });
      this.textField(sBody, "副標", st, "sub");
      this.textField(sBody, "角標", st, "pill");
      this.textField(sBody, "預設交易卡 Setup", st, "defaultSetup", "例：動能回流 1");
      this.textField(sBody, "原課鐵律", st, "rule");

      // 時框階梯（支援 ＋ 新增、↑↓ 排序、✕ 雙擊刪除）
      st.ladders = Array.isArray(st.ladders) ? st.ladders : [];
      const ladSec = sBody.createEl("details", { cls: "tos-editor-sub tos-ladder-sec" });
      ladSec.open = true;
      const ladSum = ladSec.createEl("summary", { cls: "tos-editor-sublabel tos-ladder-hdr" });
      const ladLabel = ladSum.createSpan({ text: `時框階梯（${st.ladders.length}）` });
      const addLadBtn = ladSum.createEl("button", { cls: "tos-ext-btn", text: "＋ 新增階梯" });
      const ladRows = ladSec.createDiv({ cls: "tos-editor-rows" });

      const renderLadders = () => {
        ladRows.empty();
        ladLabel.textContent = `時框階梯（${st.ladders.length}）`;
        st.ladders.forEach((lad, idx) => {
          const row = ladRows.createDiv({ cls: "tos-editor-row" });
          const lblInp = row.createEl("input", { type: "text", value: lad.lbl || "", placeholder: "階梯名稱（如 5M 起步）" });
          lblInp.oninput = () => {
            lad.lbl = lblInp.value;
            this.markDirty();
          };
          const stepInp = row.createEl("input", {
            type: "text",
            value: (lad.steps || []).map((x) => x.join(":")).join(" → "),
            placeholder: "1D:定勢 → 4H:定三招 → 1H:慢回踩 → 5M:進場",
          });
          stepInp.oninput = () => {
            lad.steps = stepInp.value
              .split("→")
              .map((x) => x.trim())
              .filter(Boolean)
              .map((x) => {
                const i = x.indexOf(":");
                return i >= 0 ? [x.slice(0, i).trim(), x.slice(i + 1).trim()] : [x, ""];
              });
            this.markDirty();
          };
          const mv = (dir) => (ev) => {
            ev.preventDefault();
            ev.stopPropagation();
            const j = idx + dir;
            if (j < 0 || j >= st.ladders.length) return;
            [st.ladders[idx], st.ladders[j]] = [st.ladders[j], st.ladders[idx]];
            this.markDirty();
            renderLadders();
          };
          const up = row.createEl("button", { cls: "tos-editor-move", text: "↑" });
          up.title = "上移";
          up.onclick = mv(-1);
          const dn = row.createEl("button", { cls: "tos-editor-move", text: "↓" });
          dn.title = "下移";
          dn.onclick = mv(1);
          const del = row.createEl("button", { cls: "tos-editor-del", text: "✕" });
          del.title = "刪除階梯";
          del.onclick = (ev) => {
            ev.preventDefault();
            ev.stopPropagation();
            if (del.dataset.armed === "1") {
              st.ladders.splice(idx, 1);
              this.markDirty();
              renderLadders();
            } else {
              del.dataset.armed = "1";
              del.textContent = "確認?";
              del.classList.add("is-armed");
              window.setTimeout(() => {
                if (del.isConnected) {
                  del.dataset.armed = "";
                  del.textContent = "✕";
                  del.classList.remove("is-armed");
                }
              }, 2500);
            }
          };
        });
      };
      addLadBtn.onclick = (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        st.ladders.push({ lbl: "新階梯", steps: [["1D", "定勢"], ["1H", "結構"], ["5M", "進場"]] });
        ladSec.open = true;
        this.markDirty();
        renderLadders();
      };
      renderLadders();

      // 進場硬標準與否決紅線（中文下拉選單取代手打英文）
      this.buildList(
        sBody,
        "進場硬標準與否決紅線（連動今日作戰）",
        ["tag", "cls", "title", "txt"],
        st.checks || (st.checks = []),
        {
          tag: "標籤",
          cls: "層級色調",
          title: "今日作戰精簡問句",
          txt: "聖經原課說明",
        },
        () => ({ key: "ck_" + Date.now().toString(36), tag: "規則", title: "", txt: "", cls: "" }),
        { cls: { type: "select", options: checkToneOpts } }
      );

      this.buildList(sBody, "指標與介面規格", ["k", "v"], st.specs || (st.specs = []), {
        k: "名稱",
        v: "內容",
      }, () => ({ k: "", v: "" }));

      // 子招式（補齊帳本關鍵字 keys 與禁做開關 ban）
      this.buildList(
        sBody,
        "子招式（連動帳本戰績）",
        ["name", "keys", "ban", "desc"],
        st.subSetups || (st.subSetups = []),
        {
          name: "招式名稱",
          keys: "帳本配對關鍵字(逗號分)",
          ban: "禁做",
          desc: "結構重點說明",
        },
        () => ({ name: "", desc: "", keys: [], ban: false }),
        {
          keys: { type: "csv" },
          ban: { type: "checkbox" },
        }
      );

      // 持倉時間軸（中文下拉選單）
      this.buildList(
        sBody,
        "持倉時間軸",
        ["head", "cls", "desc"],
        st.timeline || (st.timeline = []),
        {
          head: "節點",
          cls: "階段色調",
          desc: "說明（分號 ； 自動分段）",
        },
        () => ({ head: "", desc: "", cls: "" }),
        { cls: { type: "select", options: tlToneOpts } }
      );

      this.buildList(sBody, "原課連結", ["label", "path"], st.links || (st.links = []), {
        label: "按鈕",
        path: "路徑",
      }, () => ({ label: "", path: "" }));
    }

    // 7. 介面與卡片標題（38 項全覆蓋，按分頁 7 組折疊，附一鍵清空覆寫）
    const titleGroups = [
      {
        name: "🌐 全域與分頁（7）",
        items: [
          { key: "appTitle", label: "工作台主標題", ph: "⚔️ Trading OS 操控工作台" },
          { key: "tab_ops", label: "分頁：今日作戰", ph: "⚔️ 今日作戰" },
          { key: "tab_intel", label: "分頁：每日資訊", ph: "📡 每日資訊" },
          { key: "tab_strategy", label: "分頁：策略聖經", ph: "📐 策略聖經" },
          { key: "tab_ledger", label: "分頁：戰情總帳", ph: "📒 戰情總帳" },
          { key: "tab_stats", label: "分頁：百單體檢", ph: "📊 百單體檢" },
          { key: "tab_map", label: "分頁：生涯地圖", ph: "🎯 生涯地圖" },
        ],
      },
      {
        name: "⚔️ 今日作戰（5）",
        items: [
          { key: "card_gate", label: "開倉閘門", ph: "🚦 盤中開倉閘門" },
          { key: "card_sizer", label: "手數試算", ph: "🧮 手數試算" },
          { key: "card_drc", label: "今日 DRC 結算", ph: "🌙 今日 DRC 結算" },
          { key: "card_ops_viol", label: "近期違紀次數", ph: "🚨 近期違紀與犯錯次數" },
          { key: "card_ops_rx", label: "疫苗處方表", ph: "💊 疫苗處方（行為定義 × 處方）" },
        ],
      },
      {
        name: "📡 每日資訊（4）",
        items: [
          { key: "card_intel_ctrl", label: "即時作戰控制卡", ph: "📡 Allen 每日即時作戰資訊" },
          { key: "card_intel_tz", label: "基準時區與 Killzones", ph: "🕒 紐約基準時區與 Killzones" },
          { key: "card_intel_cal", label: "數據避雷日曆", ph: "📅 本週核心數據避雷日曆（USD / EUR / GBP / JPY）" },
          { key: "card_intel_mkt", label: "6 大品種結構位", ph: "📊 6 大品種結構位掃描（0721 昨日高低位 ＋ 亞盤高低位 ＋ 週高低位）" },
        ],
      },
      {
        name: "📐 策略聖經（7）",
        items: [
          { key: "card_strat_left", label: "左面板主標", ph: "📺 看盤結構與原課硬標準" },
          { key: "sec_strat_tf", label: "左小節：時框階梯", ph: "時框階梯" },
          { key: "sec_strat_checks", label: "左小節：進場硬標準", ph: "進場硬標準與否決紅線（連動今日作戰）" },
          { key: "sec_strat_specs", label: "左小節：指標規格", ph: "指標與介面規格" },
          { key: "card_strat_right", label: "右面板主標", ph: "🎯 子招式戰績與持倉時間軸" },
          { key: "sec_strat_subs", label: "右小節：子招式實績", ph: "子招式實績（自動連動帳本）" },
          { key: "sec_strat_tl", label: "右小節：持倉時間軸", ph: "進場與持倉管理時間軸" },
        ],
      },
      {
        name: "📒 戰情總帳（3）",
        items: [
          { key: "card_ledger_main", label: "交易總帳本", ph: "📒 交易總帳本（點擊「✏️ 結算/編輯」免手改 YAML）" },
          { key: "card_ledger_cal", label: "交易日曆", ph: "📅 交易日曆" },
          { key: "card_ledger_drc", label: "最近 7 天 DRC", ph: "🌙 最近 7 天 DRC" },
        ],
      },
      {
        name: "📊 百單體檢（7）",
        items: [
          { key: "card_stats_curve", label: "累計 R 淨值曲線", ph: "📈 累計 R 淨值曲線（Equity Curve）" },
          { key: "card_stats_donut", label: "盈虧分佈環圖", ph: "🍩 盈虧分佈（WIN / LOSS / BE）" },
          { key: "card_stats_setup", label: "左卡：策略表現", ph: "🧭 策略表現" },
          { key: "card_stats_symbol", label: "左卡：各品種表現", ph: "💹 各品種表現（依累計 R）" },
          { key: "card_stats_grade", label: "右卡：A～E 評級", ph: "🎯 A～E 品質照妖鏡" },
          { key: "card_stats_session", label: "右卡：交易時段", ph: "🕒 交易時段表現（亞／倫／美）" },
          { key: "card_stats_slice", label: "右卡：25 筆切片", ph: "🧪 每 25 筆外科切片體檢" },
        ],
      },
      {
        name: "🎯 生涯地圖（5）",
        items: [
          { key: "card_map_course", label: "現代必修課進度", ph: "📚 現代必修課" },
          { key: "card_map_hw", label: "畫圖作業 HW", ph: "✍️ 畫圖作業 HW" },
          { key: "card_map_pb", label: "A+ 圖庫 PB", ph: "🎯 A+ 圖庫 PB" },
          { key: "card_map_series", label: "主線課程進度表", ph: "📚 Allen 主線課程進度（點擊開啟 MOC）" },
          { key: "card_map_links", label: "系統入口", ph: "🧭 系統入口" },
        ],
      },
    ];
    const totalTitles = titleGroups.reduce((s, g) => s + g.items.length, 0);
    const titleBox = this.openSection(body, `🏷️ 介面與卡片標題（全部 ${totalTitles} 項・留空用預設）`);
    const clearTitlesBtn = titleBox.sum.createEl("button", { cls: "tos-ext-btn", text: "↺ 清空覆寫" });
    clearTitlesBtn.onclick = (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      this.data.uiTitles = {};
      this.markDirty();
      this.renderEditor();
      new Notice("已清空所有自訂標題（按「儲存變更」生效）");
    };
    for (const grp of titleGroups) {
      const sub = titleBox.body.createEl("details", { cls: "tos-editor-strat" });
      this.bindAutoGrow(sub);
      sub.createEl("summary", { cls: "tos-editor-strat-title", text: grp.name });
      const gBody = sub.createDiv({ cls: "tos-editor-strat-body" });
      for (const td of grp.items) {
        this.textField(gBody, td.label, this.data.uiTitles, td.key, td.ph);
      }
    }

    // 8. 主線課程系列
    this.buildList(body, "📚 主線課程系列", ["label", "prefix", "moc"], this.data.series, {
      label: "系列名稱",
      prefix: "資料夾前綴",
      moc: "MOC 路徑",
    }, () => ({ label: "", prefix: "", moc: "" }));

    // 9. 系統入口
    this.buildList(body, "🧭 系統入口", ["label", "path"], this.data.links, {
      label: "按鈕文字",
      path: "檔案路徑",
    }, () => ({ label: "", path: "" }));

    contentEl.createDiv({ cls: "tos-editor-hint", text: "↑↓ 可調順序；✕ 刪列與 ↺ 還原預設皆採雙擊確認，防誤觸。" });

    // 底部操作列：左側（原檔＋還原出廠預設）｜右側（未儲存狀態＋儲存＋防誤關關閉）
    const foot = contentEl.createDiv({ cls: "tos-editor-foot tos-editor-foot-split" });
    const footLeft = foot.createDiv({ cls: "tos-row" });
    const openJsonBtn = footLeft.createEl("button", { cls: "tos-ext-btn", text: "📄 開啟 JSON 原檔" });
    openJsonBtn.onclick = () => {
      this.view.openNotePath(CONFIG_PATH);
      this.close();
    };
    const resetDefaultBtn = footLeft.createEl("button", { cls: "tos-ext-btn tos-btn-danger-ghost", text: "↺ 還原原課預設" });
    resetDefaultBtn.onclick = () => {
      if (resetDefaultBtn.dataset.armed === "1") {
        this.loadDataFromConfig(DEFAULT_CONFIG);
        this.markDirty();
        this.renderEditor();
        new Notice("↺ 已載入出廠原課預設（尚未覆寫檔案，確認無誤再按「儲存變更」）");
      } else {
        resetDefaultBtn.dataset.armed = "1";
        resetDefaultBtn.textContent = "⚠️ 確認載入預設?";
        resetDefaultBtn.classList.add("is-armed");
        window.setTimeout(() => {
          if (resetDefaultBtn.isConnected) {
            resetDefaultBtn.dataset.armed = "";
            resetDefaultBtn.textContent = "↺ 還原原課預設";
            resetDefaultBtn.classList.remove("is-armed");
          }
        }, 3000);
      }
    };

    const footRight = foot.createDiv({ cls: "tos-row" });
    this.dirtyEl = footRight.createSpan({ cls: "tos-editor-dirty", text: this.dirty ? "● 未儲存" : "" });
    const saveBtn = footRight.createEl("button", { cls: "mod-cta", text: this.dirty ? "💾 儲存變更" : "💾 儲存" });
    this.saveBtn = saveBtn;
    saveBtn.onclick = async () => {
      const cleanTitles = {};
      for (const [k, v] of Object.entries(this.data.uiTitles || {})) {
        const trimmed = String(v || "").trim();
        if (trimmed) cleanTitles[k] = trimmed;
      }
      const out = {
        _說明: "改這個檔案就能改工作台內容。存檔後切換分頁即生效。",
        constitution: this.data.constitution.map((x, i) => ({
          key: x.key || `g${i + 1}`,
          title: x.title || "",
          desc: x.desc || "",
        })),
        filters: [],
        vaccines: this.data.vaccines.map((x) => ({ tag: x.tag || "", def: x.def || "", rx: x.rx || "" })),
        gates: {
          hwGoal: Number(this.gates.hwGoal) || 20,
          pbGoal: Number(this.gates.pbGoal) || 25,
          tradeGoal: Number(this.gates.tradeGoal) || 100,
          pfTarget: Number(this.gates.pfTarget) || 2.0,
        },
        series: this.data.series.map((x) => ({ prefix: x.prefix || "", label: x.label || "", moc: x.moc || "" })),
        links: this.data.links.map((x) => ({ label: x.label || "", path: x.path || "" })),
        strategies: this.data.strategies,
        dayCutoffMode: this.dayCutoffMode === "taipei" ? "taipei" : "ny17",
        symbols: this.data.symbols
          .map((x) => ({
            symbol: String(x.symbol || "").trim().toUpperCase(),
            label: String(x.label || "").trim(),
            pipVal: Number(x.pipVal) || 10,
            unitHint: String(x.unitHint || "").trim(),
          }))
          .filter((x) => x.symbol),
        uiTitles: cleanTitles,
      };
      try {
        const text = JSON.stringify(out, null, 2);
        if (this.file instanceof TFile) await this.app.vault.modify(this.file, text);
        else this.file = await this.app.vault.create(CONFIG_PATH, text);
        new Notice("✅ Trading OS 內容已更新（可繼續編輯，關閉不用再存）");
        this.savedOnce = true;
        this.dirty = false;
        if (this.dirtyEl) this.dirtyEl.textContent = "已儲存";
        saveBtn.textContent = "💾 儲存";
        this.view.render(true);
      } catch (e) {
        new Notice(`儲存失敗：${e.message}`);
      }
    };

    const cancelBtn = footRight.createEl("button", { text: "關閉" });
    cancelBtn.onclick = () => {
      if (this.dirty && !this.savedOnce && cancelBtn.dataset.armed !== "1") {
        cancelBtn.dataset.armed = "1";
        cancelBtn.textContent = "⚠️ 確認放棄修改?";
        cancelBtn.classList.add("is-armed");
        window.setTimeout(() => {
          if (cancelBtn.isConnected) {
            cancelBtn.dataset.armed = "";
            cancelBtn.textContent = "關閉";
            cancelBtn.classList.remove("is-armed");
          }
        }, 3000);
        return;
      }
      this.close();
    };

    // 任何欄位輸入或變更 → 未儲存
    contentEl.addEventListener("input", (ev) => {
      if (ev.target === searchInp) return;
      this.markDirty();
    });
    contentEl.addEventListener("change", (ev) => {
      if (ev.target === searchInp) return;
      this.markDirty();
    });

    if (this.searchQuery) this.applySearchFilter(body, this.searchQuery);
  }

  textField(parent, label, obj, key, placeholder, onChange) {
    const row = parent.createDiv({ cls: "tos-editor-row" });
    row.createSpan({ cls: "tos-editor-label", text: label });
    const cell = row.createDiv({ cls: "tos-editor-field" });
    if (LONG_FIELDS.has(key)) {
      const ta = cell.createEl("textarea");
      ta.rows = 1;
      ta.value = obj[key] ?? "";
      ta.placeholder = placeholder || label;
      ta.oninput = () => {
        obj[key] = ta.value;
        this.grow(ta);
        if (onChange) onChange(ta.value);
      };
      setTimeout(() => this.grow(ta), 0);
      return;
    }
    const inp = cell.createEl("input", {
      type: "text",
      value: obj[key] ?? "",
      placeholder: placeholder || label,
    });
    inp.oninput = () => {
      obj[key] = inp.value;
      if (onChange) onChange(inp.value);
    };
  }

  grow(ta) {
    if (!ta || !ta.isConnected || ta.offsetParent === null) return;
    // 自動長高但設上限，避免單欄內容框被撐爆（可捲看完整內容）
    const MAX = Math.min(84, Math.max(54, window.innerHeight * 0.11));
    ta.style.height = "auto";
    ta.style.height = `${Math.min(ta.scrollHeight, MAX)}px`;
    const capped = ta.scrollHeight > MAX + 2;
    ta.style.overflowY = capped ? "auto" : "hidden";
    ta.classList.toggle("tos-ta-capped", capped);
  }

  openSection(parent, title, extraCls = "") {
    const el = parent.createEl("details", { cls: `tos-editor-section${extraCls}` });
    this.bindAutoGrow(el);
    const sum = el.createEl("summary", { cls: "tos-editor-head" });
    const label = sum.createSpan({ text: title });
    const secBody = el.createDiv({ cls: "tos-editor-sec-body" });
    return { el, sum, label, body: secBody };
  }

  buildList(parent, title, fields, arr, labels, makeNew, fieldTypes = {}) {
    const cls = WIDE_FIELDS.has(fields[fields.length - 1]) ? " tos-list-wide" : "";
    const { sum, label, body } = this.openSection(parent, `${title}（${arr.length}）`, cls);
    const rows = body.createDiv({ cls: "tos-editor-rows" });
    const renderRows = () => {
      rows.empty();
      arr.forEach((obj, idx) => {
        const row = rows.createDiv({ cls: "tos-editor-row" });
        for (const f of fields) {
          const ft = fieldTypes[f] || {};
          const cell = row.createDiv({ cls: `tos-editor-field tos-f-${f}` });
          cell.createEl("small", { cls: "tos-editor-field-label", text: labels[f] || f });
          if (ft.type === "select") {
            const sel = cell.createEl("select", { cls: "tos-select" });
            for (const op of ft.options || []) {
              const o = sel.createEl("option", { value: op.v, text: op.t });
              if ((obj[f] || "") === op.v) o.selected = true;
            }
            sel.onchange = () => {
              obj[f] = sel.value;
            };
          } else if (ft.type === "checkbox") {
            const wrapCb = cell.createEl("label", { cls: "tos-ed-cb-wrap" });
            const cb = wrapCb.createEl("input", { type: "checkbox" });
            cb.checked = Boolean(obj[f]);
            cb.onchange = () => {
              obj[f] = cb.checked;
              if (cb.checked && !obj.staticKpi) obj.staticKpi = "嚴格禁止";
              if (!cb.checked && obj.staticKpi === "嚴格禁止") delete obj.staticKpi;
            };
            wrapCb.createSpan({ text: "禁" });
          } else if (ft.type === "csv") {
            const inp = cell.createEl("input", {
              type: "text",
              value: Array.isArray(obj[f]) ? obj[f].join(", ") : (obj[f] ?? ""),
              placeholder: labels[f] || f,
            });
            inp.oninput = () => {
              obj[f] = inp.value
                .split(/[,，、]/)
                .map((s) => s.trim())
                .filter(Boolean);
            };
          } else if (ft.type === "number") {
            const inp = cell.createEl("input", {
              type: "number",
              value: obj[f] ?? "",
              placeholder: labels[f] || f,
            });
            inp.step = "any";
            inp.oninput = () => {
              obj[f] = Number(inp.value) || 0;
            };
          } else if (LONG_FIELDS.has(f)) {
            const ta = cell.createEl("textarea");
            ta.rows = 1;
            ta.value = obj[f] ?? "";
            ta.placeholder = labels[f] || f;
            ta.oninput = () => {
              obj[f] = ta.value;
              this.grow(ta);
            };
            setTimeout(() => this.grow(ta), 0);
          } else {
            const inp = cell.createEl("input", {
              type: "text",
              value: obj[f] ?? "",
              placeholder: labels[f] || f,
            });
            inp.oninput = () => {
              obj[f] = inp.value;
            };
          }
        }
        const move = (dir) => (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          const j = idx + dir;
          if (j < 0 || j >= arr.length) return;
          [arr[idx], arr[j]] = [arr[j], arr[idx]];
          this.markDirty();
          renderRows();
          const rowsNow = rows.children;
          const target = rowsNow[j];
          const f = target && target.querySelector("input, textarea, select");
          if (f) f.focus();
        };
        const upBtn = row.createEl("button", { cls: "tos-editor-move", text: "↑" });
        upBtn.title = "上移";
        upBtn.onclick = move(-1);
        const downBtn = row.createEl("button", { cls: "tos-editor-move", text: "↓" });
        downBtn.title = "下移";
        downBtn.onclick = move(1);
        const del = row.createEl("button", { cls: "tos-editor-del", text: "✕" });
        del.title = "刪除這列";
        del.onclick = (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          if (del.dataset.armed === "1") {
            arr.splice(idx, 1);
            this.markDirty();
            renderRows();
            label.textContent = `${title}（${arr.length}）`;
          } else {
            del.dataset.armed = "1";
            del.textContent = "確認?";
            del.classList.add("is-armed");
            window.setTimeout(() => {
              if (del.isConnected) {
                del.dataset.armed = "";
                del.textContent = "✕";
                del.classList.remove("is-armed");
              }
            }, 2500);
          }
        };
      });
    };
    const addBtn = sum.createEl("button", { cls: "tos-ext-btn", text: "＋ 新增" });
    addBtn.onclick = (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      arr.push(makeNew());
      this.markDirty();
      const sec = sum.closest("details");
      if (sec) sec.open = true;
      renderRows();
      label.textContent = `${title}（${arr.length}）`;
      const last = rows.lastElementChild;
      if (last) {
        last.scrollIntoView({ block: "center" });
        const f = last.querySelector("input, textarea, select");
        if (f) f.focus();
      }
    };
    renderRows();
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