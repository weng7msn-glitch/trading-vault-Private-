---
course_id: JL-ZK-5
course: JLaw_正課
---
# MOC：JLaw_正課（沽空操作）

> 本系統集數總覽。集數統計與術語由 Dataview 自動產生；集數清單為 dataviewjs（自然排序，手動維護，勿覆蓋）。 修改請改各筆記 frontmatter。上層總覽：[[MOC_JL-ZK]]

## 沽空操作線上課程 (Bonus)

```dataviewjs
const pages = dv.pages('"JLaw/JLaw_正課/5_沽空操作"')
  .where(p => p.lesson_id && p.status === "organized" && !p.tags?.includes("逐字稿"))
  .sort(p => p.file.name)

if (pages.length === 0) {
  dv.paragraph("*尚無筆記。完成整理後自動出現。*")
} else {
  dv.table(["節", "主題", "類型", "連結", "進度"],
    pages.map(p => [
      p.episode || "",
      p.file.link,
      p.課型 || "",
      p.url ? dv.span(`[觀看](${p.url})`) : "—",
      p.watched ? "☑" : "☐"
    ])
  )
}
```

---
