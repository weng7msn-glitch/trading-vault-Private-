---
course_id: AL
course: Allen 全系列
---
## MOC：Allen 全系列

> 🧭 **返回總控台**：[[0_交易員總控台]] ｜ 🗺️ **全局視覺化沙盤**：[[《Allen 交易倫・全體系作戰地圖》.canvas|打開《Allen 交易倫・全體系作戰地圖》]]  
> Allen 講者全系列集數總覽（正課＋交易倫系列＋實戰直播）。集數統計由 Dataview 自動產生；集數清單為 dataviewjs（自然排序，手動維護，勿覆蓋）。修改請改各筆記 frontmatter。

## 子課程 MOC

| MOC               | 課程系列             | 說明                      |
| ----------------- | ---------------- | ----------------------- |
| [[MOC_AL_ZK]]     | Allen 正課         | v1.0～v7.0（32 集）         |
| ↳ [[MOC_AL_v1_0]] | v1.0 交易核心思維與基礎趨勢 | AL-1.0・核心課・5 集          |
| ↳ [[MOC_AL_v3.0]] | v3.0 ICT交易系統     | AL-3.0・進階課・6 集          |
| ↳ [[MOC_AL_v4.0]] | v4.0 交易心理學       | AL-4.0・正課・2 集           |
| ↳ [[MOC_AL_v5.0]] | v5.0 動能回流        | AL-5.0・正課・8 集           |
| ↳ [[MOC_AL_v6.0]] | v6.0 聰明錢技術分析     | AL-6.0・正課・5 集           |
| ↳ [[MOC_AL_v7.0]] | v7.0 流動性系統       | AL-7.0・正課・6 集           |
| [[MOC_AL_TL]]     | Allen 交易清單       | 1～29（29 集）              |
| [[MOC_AL_Basic]]  | Allen 基礎班        | 1.1～3.1（18 集）           |
| [[MOC_AL_QA]]     | Allen 學員QNA      | 1～12（12 集）              |
| [[MOC_AL_Tools]]  | Allen 工具篇        | 1～8（8 集）                |
| [[MOC_AL_Live]]   | 📺 直播交易與交易解剖回放   | 2025 ＋ 2026 Q1～Q4（90 篇） |
| [[MOC_AL_Community]] | 💬 社群補充（Skool 貼文＋Loom） | AL-SQ・4 篇（含 [[《社群貼文》新人學習順序導引（整理）\|新人學習順序導引]]） |

> [!tip] **導師最新學習順序（[[《社群貼文》新人學習順序導引（整理）]]）**
> - **零基礎新手（無交易經驗）**：`新手村（基礎班） → 工具篇 → 1.0 基礎班（或 7.0 流動性） → 5.0 實戰班 → 交易清單（29 課） → 心理學（4.0） → 6.0 高階班`（❌ `3.0` 不需看；`6.0` 加倉僅限已穩定獲利者）
> - **已有經驗**：`5.0 → 交易清單 → 心理學(4.0) → 6.0`（❌ `工具篇`、`3.0` 不需看；可回看 `1.0` 鞏固趨勢）

## ⚔️ 前線作戰與實戰濃縮庫（互通入口）

| 入口連結                           | 定位說明                                               |
| :----------------------------- | :------------------------------------------------- |
| [[00_交易倫交易班_分卷總目錄(MOC)]]       | 五大分卷精煉複習與實戰總控目錄                                    |
| [[07_交易倫_終極實戰操作攻略]]            | 1.0～8.0 ＋ 2026 Q3 新規終極實戰手冊（含打勾清單／AI Prompt／影音核對）   |
| [[08_交易倫_交易心理學(v4.0精華)]]       | v4.0 交易心理學精煉精華                                     |
| [[09_交易倫_實戰排雷FAQ(學員QNA與直播精華)]] | 12 集 QNA ＋ 2026 Q2–Q3 直播新規實戰排雷                     |
| [[完整版 AI 交易教學]]                | 8.0 AI 交易系統前導（Claude ＋ TradingView MCP，含 16 組官方分秒） |

## 集數清單  

```dataviewjs
// 1. 自然排序格式化函數（數字自動補零對齊，如 day1 -> day0001）
const nat = s => String(s || '').replace(/(\d+)/g, d => d.padStart(4, '0'));

// 2. 抓取多個資料夾並轉為原生陣列處理
let pages = Array.from(dv.pages('"Allen/Allen_正課" or "Allen/交易倫_交易清單" or "Allen/交易倫_基礎班(新手村)" or "Allen/交易倫_學員QNA" or "Allen/交易倫_工具篇" or "Allen/Allen_社群補充"'))
  .filter(p => {
    if (!p || !p.lesson_id) return false;
    if (p.status !== 'organized') return false;
    const fp = String(p.file?.path || '');
    if (fp.includes('逐字稿') || fp.includes('詳錄')) return false;
    const tags = Array.isArray(p.tags) ? p.tags : (p.tags ? [p.tags] : (p.file?.tags ?? []));
    const cleanTags = tags.map(t => String(t || '').replace(/^#/, '').trim());
    return !cleanTags.includes('逐字稿');
  });

// 3. 排序邏輯：優先比對課程 ID，若無則直接依筆記檔名前綴自然排序
pages.sort((a, b) => {
  const courseCompare = nat(a.course_id).localeCompare(nat(b.course_id), 'zh-Hant', { numeric: true });
  if (courseCompare !== 0) return courseCompare;
  
  // 同課程內依筆記名稱前綴排序（例如 v1.0 day1 -> v1.0 day2）
  return nat(a.file?.name).localeCompare(nat(b.file?.name), 'zh-Hant', { numeric: true });
});

// 4. 渲染表格
dv.table(
  ['課程', '集數', '筆記', '狀態', '影片'],
  pages.map(p => [
    p.course_id || '',
    p.episode || '',
    p.file.link,
    p.url ? `[觀看](${p.url})` : '',
    p.watched ? "☑" : "☐"
  ])
);
```
