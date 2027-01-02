---
course_id: AL-正課
course: Allen_正課

---
## MOC：Allen_正課（Allen_正課）

> 本課程集數總覽。集數統計由 Dataview 自動產生；集數清單為 dataviewjs（自然排序，手動維護，勿覆蓋）。修改請改各筆記 frontmatter。

## 子課程 MOC

| 版本   | MOC             | 課程代碼   | 課型  |
| ---- | --------------- | ------ | --- |
| v1.0 | [[MOC_AL_v1_0]] | AL-1.0 | 核心課 |
| v3.0 | [[MOC_AL_v3.0]] | AL-3.0 | 進階課 |
| v4.0 | [[MOC_AL_v4.0]] | AL-4.0 | 正課  |
| v5.0 | [[MOC_AL_v5.0]] | AL-5.0 | 正課  |
| v6.0 | [[MOC_AL_v6.0]] | AL-6.0 | 正課  |
| v7.0 | [[MOC_AL_v7.0]] | AL-7.0 | 正課  |

---
## 集數清單

```dataviewjs
// 1. 自然排序格式化函數（補零對齊數字）
const nat = s => String(s || '').replace(/(\d+)/g, d => d.padStart(4, '0'));

// 2. 取得頁面並透過 Array.from() 轉為原生 JavaScript 陣列
let pages = Array.from(dv.pages('"Allen/Allen_正課"'))
  .filter(p => {
    if (!p || !p.lesson_id) return false;
    if (p.status !== 'organized') return false;
    const fp = String(p.file?.path || '');
    if (fp.includes('逐字稿') || fp.includes('詳錄')) return false;
    const tags = Array.isArray(p.tags) ? p.tags : (p.tags ? [p.tags] : (p.file?.tags ?? []));
    const cleanTags = tags.map(t => String(t).replace(/^#/, '').trim());
    return !cleanTags.includes('逐字稿');
  });

// 3. 嚴格依筆記檔案名稱（v1.0 day1 -> v1.0 day2...）排序
pages.sort((a, b) => {
  const nameA = nat(a.file?.name);
  const nameB = nat(b.file?.name);
  return nameA.localeCompare(nameB);
});

// 4. 輸出表格
dv.table(
  ['集數', '筆記', '狀態', '影片'],
  pages.map(p => [
    p.episode || '',
    p.file.link,
    p.watched ? "☑" : "☐",
    p.url ? `[觀看](${p.url})` : ''
  ])
);
```
