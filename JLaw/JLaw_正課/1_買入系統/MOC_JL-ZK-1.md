---
course_id: JL-ZK-1
course: JLaw_正課
---
# MOC：JLaw_正課（買入系統）

> 本系統集數總覽。集數統計與術語由 Dataview 自動產生；集數清單為 dataviewjs（自然排序，手動維護，勿覆蓋）。 修改請改各筆記 frontmatter。上層總覽：[[MOC_JL-ZK]]

## 買入系統

#### 【第一部分】基礎概念、思維及方法

##### Day 1

```dataviewjs
const pages = dv.pages('"JLaw/JLaw_正課/1_買入系統"')
  .where(p => p.lesson_id && p.status === "organized" && !p.tags?.includes("逐字稿") && p.Day === 1)
  .sort(p => p.file.name)

dv.table(["節", "主題", "類型", "連結", "進度"],
  pages.map(p => [
    p.episode || "",
    p.file.link,
    p.課型 || "",
    (() => { const isObs = typeof process !== "undefined" && !!process?.versions?.electron; const ps = []; if (isObs && p.local_video) { const lv = String(p.local_video).replace(/\\/g, "/").replace(/^\/+/, ""); ps.push(`[💻 本機](${encodeURI("file:///" + lv).replace(/#/g, "%23").replace(/\?/g, "%3F")})`); } if (p.drive_id) ps.push(`[${isObs && p.local_video ? "☁️ 雲端" : "☁️ 觀看"}](https://drive.google.com/file/d/${p.drive_id}/view)`); if (p.url) ps.push(`[${p.drive_id || (isObs && p.local_video) ? "原站" : "觀看"}](${p.url})`); return ps.length ? dv.span(ps.join(" · ")) : "—"; })(),
    p.watched ? "☑" : "☐"
  ])
)
```

##### Day 2

```dataviewjs
const pages = dv.pages('"JLaw/JLaw_正課/1_買入系統"')
  .where(p => p.lesson_id && p.status === "organized" && !p.tags?.includes("逐字稿") && p.Day === 2)
  .sort(p => p.file.name)

dv.table(["節", "主題", "類型", "連結", "進度"],
  pages.map(p => [
    p.episode || "",
    p.file.link,
    p.課型 || "",
    (() => { const isObs = typeof process !== "undefined" && !!process?.versions?.electron; const ps = []; if (isObs && p.local_video) { const lv = String(p.local_video).replace(/\\/g, "/").replace(/^\/+/, ""); ps.push(`[💻 本機](${encodeURI("file:///" + lv).replace(/#/g, "%23").replace(/\?/g, "%3F")})`); } if (p.drive_id) ps.push(`[${isObs && p.local_video ? "☁️ 雲端" : "☁️ 觀看"}](https://drive.google.com/file/d/${p.drive_id}/view)`); if (p.url) ps.push(`[${p.drive_id || (isObs && p.local_video) ? "原站" : "觀看"}](${p.url})`); return ps.length ? dv.span(ps.join(" · ")) : "—"; })(),
    p.watched ? "☑" : "☐"
  ])
)
```

#### 【第二部分】突破進場策略 (Breakout Strategy)
##### Day 3

```dataviewjs
const pages = dv.pages('"JLaw/JLaw_正課/1_買入系統"')
  .where(p => p.lesson_id && p.status === "organized" && !p.tags?.includes("逐字稿") && p.Day === 3)
  .sort(p => p.file.name)

dv.table(["節", "主題", "類型", "連結", "進度"],
  pages.map(p => [
    p.episode || "",
    p.file.link,
    p.課型 || "",
    (() => { const isObs = typeof process !== "undefined" && !!process?.versions?.electron; const ps = []; if (isObs && p.local_video) { const lv = String(p.local_video).replace(/\\/g, "/").replace(/^\/+/, ""); ps.push(`[💻 本機](${encodeURI("file:///" + lv).replace(/#/g, "%23").replace(/\?/g, "%3F")})`); } if (p.drive_id) ps.push(`[${isObs && p.local_video ? "☁️ 雲端" : "☁️ 觀看"}](https://drive.google.com/file/d/${p.drive_id}/view)`); if (p.url) ps.push(`[${p.drive_id || (isObs && p.local_video) ? "原站" : "觀看"}](${p.url})`); return ps.length ? dv.span(ps.join(" · ")) : "—"; })(),
    p.watched ? "☑" : "☐"
  ])
)
```

##### Day 4

```dataviewjs
const pages = dv.pages('"JLaw/JLaw_正課/1_買入系統"')
  .where(p => p.lesson_id && p.status === "organized" && !p.tags?.includes("逐字稿") && p.Day === 4)
  .sort(p => p.file.name)

dv.table(["節", "主題", "類型", "連結", "進度"],
  pages.map(p => [
    p.episode || "",
    p.file.link,
    p.課型 || "",
    (() => { const isObs = typeof process !== "undefined" && !!process?.versions?.electron; const ps = []; if (isObs && p.local_video) { const lv = String(p.local_video).replace(/\\/g, "/").replace(/^\/+/, ""); ps.push(`[💻 本機](${encodeURI("file:///" + lv).replace(/#/g, "%23").replace(/\?/g, "%3F")})`); } if (p.drive_id) ps.push(`[${isObs && p.local_video ? "☁️ 雲端" : "☁️ 觀看"}](https://drive.google.com/file/d/${p.drive_id}/view)`); if (p.url) ps.push(`[${p.drive_id || (isObs && p.local_video) ? "原站" : "觀看"}](${p.url})`); return ps.length ? dv.span(ps.join(" · ")) : "—"; })(),
    p.watched ? "☑" : "☐"
  ])
)
```

#### 【第三部分】多重優勢進場策略 (Multiple Edge Trading Strategy)
##### Day 5

```dataviewjs
const pages = dv.pages('"JLaw/JLaw_正課/1_買入系統"')
  .where(p => p.lesson_id && p.status === "organized" && !p.tags?.includes("逐字稿") && p.Day === 5)
  .sort(p => p.file.name)

dv.table(["節", "主題", "類型", "連結", "進度"],
  pages.map(p => [
    p.episode || "",
    p.file.link,
    p.課型 || "",
    (() => { const isObs = typeof process !== "undefined" && !!process?.versions?.electron; const ps = []; if (isObs && p.local_video) { const lv = String(p.local_video).replace(/\\/g, "/").replace(/^\/+/, ""); ps.push(`[💻 本機](${encodeURI("file:///" + lv).replace(/#/g, "%23").replace(/\?/g, "%3F")})`); } if (p.drive_id) ps.push(`[${isObs && p.local_video ? "☁️ 雲端" : "☁️ 觀看"}](https://drive.google.com/file/d/${p.drive_id}/view)`); if (p.url) ps.push(`[${p.drive_id || (isObs && p.local_video) ? "原站" : "觀看"}](${p.url})`); return ps.length ? dv.span(ps.join(" · ")) : "—"; })(),
    p.watched ? "☑" : "☐"
  ])
)
```

##### Day 6

```dataviewjs
const pages = dv.pages('"JLaw/JLaw_正課/1_買入系統"')
  .where(p => p.lesson_id && p.status === "organized" && !p.tags?.includes("逐字稿") && p.Day === 6)
  .sort(p => p.file.name)

dv.table(["節", "主題", "類型", "連結", "進度"],
  pages.map(p => [
    p.episode || "",
    p.file.link,
    p.課型 || "",
    (() => { const isObs = typeof process !== "undefined" && !!process?.versions?.electron; const ps = []; if (isObs && p.local_video) { const lv = String(p.local_video).replace(/\\/g, "/").replace(/^\/+/, ""); ps.push(`[💻 本機](${encodeURI("file:///" + lv).replace(/#/g, "%23").replace(/\?/g, "%3F")})`); } if (p.drive_id) ps.push(`[${isObs && p.local_video ? "☁️ 雲端" : "☁️ 觀看"}](https://drive.google.com/file/d/${p.drive_id}/view)`); if (p.url) ps.push(`[${p.drive_id || (isObs && p.local_video) ? "原站" : "觀看"}](${p.url})`); return ps.length ? dv.span(ps.join(" · ")) : "—"; })(),
    p.watched ? "☑" : "☐"
  ])
)
```

##### Day 7

```dataviewjs
const pages = dv.pages('"JLaw/JLaw_正課/1_買入系統"')
  .where(p => p.lesson_id && p.status === "organized" && !p.tags?.includes("逐字稿") && p.Day === 7)
  .sort(p => p.file.name)

dv.table(["節", "主題", "類型", "連結", "進度"],
  pages.map(p => [
    p.episode || "",
    p.file.link,
    p.課型 || "",
    (() => { const isObs = typeof process !== "undefined" && !!process?.versions?.electron; const ps = []; if (isObs && p.local_video) { const lv = String(p.local_video).replace(/\\/g, "/").replace(/^\/+/, ""); ps.push(`[💻 本機](${encodeURI("file:///" + lv).replace(/#/g, "%23").replace(/\?/g, "%3F")})`); } if (p.drive_id) ps.push(`[${isObs && p.local_video ? "☁️ 雲端" : "☁️ 觀看"}](https://drive.google.com/file/d/${p.drive_id}/view)`); if (p.url) ps.push(`[${p.drive_id || (isObs && p.local_video) ? "原站" : "觀看"}](${p.url})`); return ps.length ? dv.span(ps.join(" · ")) : "—"; })(),
    p.watched ? "☑" : "☐"
  ])
)
```

##### Day 8

```dataviewjs
const pages = dv.pages('"JLaw/JLaw_正課/1_買入系統"')
  .where(p => p.lesson_id && p.status === "organized" && !p.tags?.includes("逐字稿") && p.Day === 8)
  .sort(p => p.file.name)

dv.table(["節", "主題", "類型", "連結", "進度"],
  pages.map(p => [
    p.episode || "",
    p.file.link,
    p.課型 || "",
    (() => { const isObs = typeof process !== "undefined" && !!process?.versions?.electron; const ps = []; if (isObs && p.local_video) { const lv = String(p.local_video).replace(/\\/g, "/").replace(/^\/+/, ""); ps.push(`[💻 本機](${encodeURI("file:///" + lv).replace(/#/g, "%23").replace(/\?/g, "%3F")})`); } if (p.drive_id) ps.push(`[${isObs && p.local_video ? "☁️ 雲端" : "☁️ 觀看"}](https://drive.google.com/file/d/${p.drive_id}/view)`); if (p.url) ps.push(`[${p.drive_id || (isObs && p.local_video) ? "原站" : "觀看"}](${p.url})`); return ps.length ? dv.span(ps.join(" · ")) : "—"; })(),
    p.watched ? "☑" : "☐"
  ])
)
```

##### Day 9

```dataviewjs
const pages = dv.pages('"JLaw/JLaw_正課/1_買入系統"')
  .where(p => p.lesson_id && p.status === "organized" && !p.tags?.includes("逐字稿") && p.Day === 9)
  .sort(p => p.file.name)

dv.table(["節", "主題", "類型", "連結", "進度"],
  pages.map(p => [
    p.episode || "",
    p.file.link,
    p.課型 || "",
    (() => { const isObs = typeof process !== "undefined" && !!process?.versions?.electron; const ps = []; if (isObs && p.local_video) { const lv = String(p.local_video).replace(/\\/g, "/").replace(/^\/+/, ""); ps.push(`[💻 本機](${encodeURI("file:///" + lv).replace(/#/g, "%23").replace(/\?/g, "%3F")})`); } if (p.drive_id) ps.push(`[${isObs && p.local_video ? "☁️ 雲端" : "☁️ 觀看"}](https://drive.google.com/file/d/${p.drive_id}/view)`); if (p.url) ps.push(`[${p.drive_id || (isObs && p.local_video) ? "原站" : "觀看"}](${p.url})`); return ps.length ? dv.span(ps.join(" · ")) : "—"; })(),
    p.watched ? "☑" : "☐"
  ])
)
```

##### Day 10

```dataviewjs
const pages = dv.pages('"JLaw/JLaw_正課/1_買入系統"')
  .where(p => p.lesson_id && p.status === "organized" && !p.tags?.includes("逐字稿") && p.Day === 10)
  .sort(p => p.file.name)

dv.table(["節", "主題", "類型", "連結", "進度"],
  pages.map(p => [
    p.episode || "",
    p.file.link,
    p.課型 || "",
    (() => { const isObs = typeof process !== "undefined" && !!process?.versions?.electron; const ps = []; if (isObs && p.local_video) { const lv = String(p.local_video).replace(/\\/g, "/").replace(/^\/+/, ""); ps.push(`[💻 本機](${encodeURI("file:///" + lv).replace(/#/g, "%23").replace(/\?/g, "%3F")})`); } if (p.drive_id) ps.push(`[${isObs && p.local_video ? "☁️ 雲端" : "☁️ 觀看"}](https://drive.google.com/file/d/${p.drive_id}/view)`); if (p.url) ps.push(`[${p.drive_id || (isObs && p.local_video) ? "原站" : "觀看"}](${p.url})`); return ps.length ? dv.span(ps.join(" · ")) : "—"; })(),
    p.watched ? "☑" : "☐"
  ])
)
```

##### Day 11

```dataviewjs
const pages = dv.pages('"JLaw/JLaw_正課/1_買入系統"')
  .where(p => p.lesson_id && p.status === "organized" && !p.tags?.includes("逐字稿") && p.Day === 11)
  .sort(p => p.file.name)

dv.table(["節", "主題", "類型", "連結", "進度"],
  pages.map(p => [
    p.episode || "",
    p.file.link,
    p.課型 || "",
    (() => { const isObs = typeof process !== "undefined" && !!process?.versions?.electron; const ps = []; if (isObs && p.local_video) { const lv = String(p.local_video).replace(/\\/g, "/").replace(/^\/+/, ""); ps.push(`[💻 本機](${encodeURI("file:///" + lv).replace(/#/g, "%23").replace(/\?/g, "%3F")})`); } if (p.drive_id) ps.push(`[${isObs && p.local_video ? "☁️ 雲端" : "☁️ 觀看"}](https://drive.google.com/file/d/${p.drive_id}/view)`); if (p.url) ps.push(`[${p.drive_id || (isObs && p.local_video) ? "原站" : "觀看"}](${p.url})`); return ps.length ? dv.span(ps.join(" · ")) : "—"; })(),
    p.watched ? "☑" : "☐"
  ])
)
```

---
