---
course_id: AL-LIVE
course: 回放《直播交易》+ 《交易解剖》
lecturer: Allen
type: moc
tags:
  - MOC
  - 交易倫
  - 直播交易
  - 交易解剖
---
# 📺 MOC：Allen 實戰直播與《交易解剖》回放總目錄（108 篇全量黃金整理）

> 🧭 **返回導覽**：[[0_交易員總控台]] ｜ [[MOC_AL_TR|Allen 全系列總覽]] ｜ [[07_交易倫_終極實戰操作攻略]] ｜ [[實戰特訓總控儀表板]]
>
> 💡 **小白高效用法（暫停盲測法）**：看《交易解剖》時，請在 Allen 畫出進場點前先按暫停，自己先在腦中判斷「多／空／跳過、止損放哪」，再按播放核對答案！吸收效率是純看片的 10 倍。

<!-- version-override-callout -->
> [!warning] ⚠️ 歷史回放版本對照提醒
> 本目錄完整保留 2025～2026 各季度實盤原貌；**2026 Q3（`0721`）以前之歷史回放**若出現 `EMA20`、六分屏、原第三招或舊止盈法，屬當時版本，現代實戰請一律以 [[00_AI_最新規則憲法_Allen|L0 唯一真理憲法]] 與 [[29_動能回流_最新更新（整理）|29 課]] 為準。

---
## 📊 各季度回放統計（Dataview 自動更新）

```dataview
TABLE WITHOUT ID
  regexreplace(file.folder, "^.*/", "") AS "年份／季度",
  length(rows) AS "已整理篇數",
  length(filter(rows, (r) => r.watched = true)) AS "已看完",
  round((length(filter(rows, (r) => r.watched = true)) / length(rows)) * 100, 0) + "%" AS "完成率"
FROM "Allen/回放《直播交易》+ 《交易解剖》"
WHERE !contains(file.path, "逐字稿") AND !contains(file.path, "詳錄") AND status != "sample" AND file.name != "MOC_AL_Live"
GROUP BY regexreplace(file.folder, "^.*/", "")
SORT key DESC
```

---

## 🔥 2026 第四季度（最新實戰案例・10 篇）

```dataviewjs
const pages = dv.pages('"Allen/回放《直播交易》+ 《交易解剖》/2026 第四季度"')
  .where(p => !p.file.path.includes("逐字稿") && !p.file.path.includes("詳錄") && p.status !== "sample")
  .sort(p => p.file.name, 'asc');
dv.table(["筆記連結", "原片直達", "狀態"],
  pages.map(p => [p.file.link, p.url ? `[📺 觀看](${p.url})` : "—", p.watched ? "☑" : "☐"])
);
```

---

## ⚡ 2026 第三季度（含 0721 新規則與 A+ 解剖・14 篇）

```dataviewjs
const pages = dv.pages('"Allen/回放《直播交易》+ 《交易解剖》/2026 第三季度"')
  .where(p => !p.file.path.includes("逐字稿") && !p.file.path.includes("詳錄") && p.status !== "sample")
  .sort(p => p.file.name, 'asc');
dv.table(["筆記連結", "原片直達", "狀態"],
  pages.map(p => [p.file.link, p.url ? `[📺 觀看](${p.url})` : "—", p.watched ? "☑" : "☐"])
);
```

---

## 📈 2026 第二季度（動能壓縮與多空覆盤・19 篇）

```dataviewjs
const pages = dv.pages('"Allen/回放《直播交易》+ 《交易解剖》/2026 第二季度"')
  .where(p => !p.file.path.includes("逐字稿") && !p.file.path.includes("詳錄") && p.status !== "sample")
  .sort(p => p.file.name, 'asc');
dv.table(["筆記連結", "原片直達", "狀態"],
  pages.map(p => [p.file.link, p.url ? `[📺 觀看](${p.url})` : "—", p.watched ? "☑" : "☐"])
);
```

---

## 🎯 2026 第一季度（年度開局與策略實操・17 篇）

```dataviewjs
const pages = dv.pages('"Allen/回放《直播交易》+ 《交易解剖》/2026 第一季度"')
  .where(p => !p.file.path.includes("逐字稿") && !p.file.path.includes("詳錄") && p.status !== "sample")
  .sort(p => p.file.name, 'asc');
dv.table(["筆記連結", "原片直達", "狀態"],
  pages.map(p => [p.file.link, p.url ? `[📺 觀看](${p.url})` : "—", p.watched ? "☑" : "☐"])
);
```

---

## 📚 2025 精選直播、交易解剖與我的看法全集（48 篇・含詳錄）

```dataviewjs
const pages = dv.pages('"Allen/回放《直播交易》+ 《交易解剖》/2025"')
  .where(p => !p.file.path.includes("逐字稿") && !p.file.path.includes("詳錄") && p.status !== "sample")
  .sort(p => p.file.name, 'asc');
dv.table(["筆記連結", "原片直達", "狀態"],
  pages.map(p => [p.file.link, p.url ? `[📺 觀看](${p.url})` : "—", p.watched ? "☑" : "☐"])
);
```
