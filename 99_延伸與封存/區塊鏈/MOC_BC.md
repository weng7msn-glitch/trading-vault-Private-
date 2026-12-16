---
course_id: BC
course: 區塊鏈
---
# MOC：區塊鏈

> 區塊鏈實戰教學集數總覽。集數清單為 dataviewjs（自然排序，手動維護，勿覆蓋）。修改請改各筆記 frontmatter。

## 集數清單

```dataviewjs
const pages = dv.pages('"區塊鏈"')
  .where(p => p.lesson_id && p.status === "organized")
  .sort(p => p.Day)

dv.table(["節", "主題", "類型", "連結", "進度"],
  pages.map(p => [
    p.episode || "",
    p.file.link,
    p.課型 || "",
    p.url ? dv.span(`[觀看](${p.url})`) : "—",
    p.watched ? "☑" : "☐"
  ])
)
```
