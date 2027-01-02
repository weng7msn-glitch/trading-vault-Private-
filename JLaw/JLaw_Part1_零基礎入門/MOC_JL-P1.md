---
course_id: JL-P1
course: JLaw_Part1_零基礎入門
---
# MOC：JLaw_Part1_零基礎入門

> 本課程集數總覽。由 Dataview 自動產生，修改請改各筆記 frontmatter。上層總覽：[[MOC_JL_TR]]

## 集數清單

```dataviewjs
const pages = dv.pages('"JLaw/JLaw_Part1_零基礎入門"')
  .where(p => p.lesson_id && !p.file.path.includes('逐字稿'))
  .sort(p => p.episode)

dv.table(["集數", "筆記", "狀態", "影片"],
  pages.map(p => [
    p.episode || "",
    p.file.link,
    p.status || "",
    (() => { const isObs = typeof process !== "undefined" && !!process?.versions?.electron; const ps = []; if (isObs && p.local_video) { const lv = String(p.local_video).replace(/\\/g, "/").replace(/^\/+/, ""); ps.push(`[💻 本機](${encodeURI("file:///" + lv).replace(/#/g, "%23").replace(/\?/g, "%3F")})`); } if (p.drive_id) ps.push(`[${isObs && p.local_video ? "☁️ 雲端" : "☁️ 觀看"}](https://drive.google.com/file/d/${p.drive_id}/view)`); if (p.url) ps.push(`[${p.drive_id || (isObs && p.local_video) ? "原站" : "觀看"}](${p.url})`); return ps.length ? dv.span(ps.join(" · ")) : "—"; })()
  ])
)
```