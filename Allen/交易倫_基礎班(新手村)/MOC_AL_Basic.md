---
course_id: AL-基礎班
course: 交易倫_基礎班(新手村)
---
## MOC：交易倫 基礎班（新手村）

> 基礎班系列集數總覽。集數統計由 Dataview 自動產生；集數清單為 dataviewjs（自然排序，手動維護，勿覆蓋）。修改請改各筆記 frontmatter。

## 集數清單

```dataviewjs
const nat = s => String(s ?? '').replace(/(\d+)/g, d => d.padStart(4, '0'));
const pages = dv.pages('"Allen/交易倫_基礎班(新手村)"')
  .where(p => p.lesson_id && p.status === 'organized' && !p.file.path.includes('詳錄') && !p.file.path.includes('逐字稿') && !(Array.isArray(p.tags) && p.tags.includes('逐字稿')))
  .sort((a, b) => nat(a.episode).localeCompare(nat(b.episode), 'zh'));
dv.table(['集數', '筆記', '狀態', '影片'], pages.map(p => [p.episode, p.file.link,p.url ? dv.span(`[觀看](${p.url})`) : "—",
    p.watched ? "☑" : "☐"]));
```
