---
course_id: JL-P2
course: JLaw_Part2_核心技巧
---
# MOC：JLaw_Part2_核心技巧

> 本課程集數總覽。由 Dataview 自動產生，修改請改各筆記 frontmatter。上層總覽：[[MOC_JL_TR]]

## 集數清單

```dataviewjs
const pages = dv.pages('"JLaw/JLaw_Part2_核心技巧"')
  .where(p => p.lesson_id && !p.file.path.includes('逐字稿'))
  .sort(p => p.episode)

dv.table(["集數", "筆記", "狀態", "影片"],
  pages.map(p => [
    p.episode || "",
    p.file.link,
    p.status || "",
    p.url ? dv.span(`[觀看](${p.url})`) : "—"
  ])
)
```

