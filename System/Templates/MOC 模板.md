---
course_id: <課程代碼>
course: <課程顯示名>
---
# MOC：<課程顯示名>

> 本課程集數總覽。由 Dataview 自動產生，修改請改各筆記 frontmatter。

## 課程資訊
- 課程代碼：<課程代碼>
- 講者：<講者>

## 集數統計

```dataview
TABLE length(rows) AS 集數
FROM "<講者資料夾>/<課程資料夾>"
WHERE lesson_id
GROUP BY course AS 課程
```

## 集數清單

```dataview
TABLE WITHOUT ID
episode AS 集數, file.link AS 筆記, status AS 狀態, url AS 影片
FROM "<講者資料夾>/<課程資料夾>"
WHERE lesson_id
SORT episode ASC
```

## 本課程術語

```dataviewjs
function linksCell(links) {
  const span = document.createElement('span');
  links.forEach((l, i) => {
    if (i > 0) span.append('、');
    const a = document.createElement('a');
    a.textContent = l.lesson_id;
    a.href = 'obsidian://open?vault=' + encodeURIComponent(dv.app.vault.getName()) + '&file=' + encodeURIComponent(l.file.path.replace(/\.md$/, ''));
    a.classList.add('internal-link');
    span.append(a);
  });
  return span;
}
const rows = dv.pages('"<講者資料夾>/<課程資料夾>"').where(p => p.term)
  .flatMap(p => p.term.map(t => ({ term: t, note: p })))
  .groupBy(r => r.term)
  .map(g => [g.key, linksCell(g.rows.map(r => r.note))])
  .sort((a, b) => a[0].localeCompare(b[0], 'zh'));
dv.table(["術語", "出處"], rows);
```