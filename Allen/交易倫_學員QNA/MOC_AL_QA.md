---
course_id: AL-學員QNA
course: 交易倫_學員QNA
---
## MOC：交易倫 學員 QNA

> 學員 QNA 系列集數總覽。集數統計由 Dataview 自動產生；集數清單為 dataviewjs（自然排序，手動維護，勿覆蓋）。修改請改各筆記 frontmatter。

## 集數清單

```dataviewjs
const pages = dv.pages('"Allen/交易倫_學員QNA"')
    .where(p => {
        if (!p.lesson_id || p.status !== 'organized') return false;
        const fp = String(p.file?.path || '');
        if (fp.includes('逐字稿') || fp.includes('詳錄')) return false;
        const tags = Array.isArray(p.tags) ? p.tags : [p.tags];
        return !tags.some(t => String(t).includes('逐字稿'));
    })
    // 強制轉為數字進行升序排序 (1, 2, 3, 4...)
    .sort((a, b) => (Number(a.episode) || 0) - (Number(b.episode) || 0));

dv.table(
    ['集數', '筆記', '狀態', '影片'], 
    pages.map(p => [p.episode, p.file.link,p.url ? dv.span(`[觀看](${p.url})`) : "—",
    p.watched ? "☑" : "☐"])
);
```
