/* Trading OS Web Shim — 讓原生 Obsidian 外掛 main.js 直接於瀏覽器運行 */
(function () {
  "use strict";

  // 1. Obsidian DOM Helpers Polyfill
  function applyDomOpts(el, opts) {
    if (!opts) return el;
    if (typeof opts === "string") {
      el.className = opts;
      return el;
    }
    if (opts.cls) el.className = opts.cls;
    if (opts.text !== undefined) el.textContent = String(opts.text);
    if (opts.title !== undefined) el.title = String(opts.title);
    if (opts.type !== undefined) el.type = opts.type;
    if (opts.value !== undefined) el.value = String(opts.value);
    if (opts.placeholder !== undefined) el.placeholder = String(opts.placeholder);
    if (opts.href !== undefined) el.href = opts.href;
    if (opts.attr && typeof opts.attr === "object") {
      for (const [k, v] of Object.entries(opts.attr)) el.setAttribute(k, String(v));
    }
    return el;
  }

  if (!HTMLElement.prototype.empty) {
    HTMLElement.prototype.empty = function () {
      this.innerHTML = "";
    };
  }
  if (!HTMLElement.prototype.createEl) {
    HTMLElement.prototype.createEl = function (tag, opts) {
      const el = document.createElement(tag);
      applyDomOpts(el, opts);
      this.appendChild(el);
      return el;
    };
  }
  if (!HTMLElement.prototype.createDiv) {
    HTMLElement.prototype.createDiv = function (opts) {
      return this.createEl("div", opts);
    };
  }
  if (!HTMLElement.prototype.createSpan) {
    HTMLElement.prototype.createSpan = function (opts) {
      return this.createEl("span", opts);
    };
  }
  if (!HTMLElement.prototype.appendText) {
    HTMLElement.prototype.appendText = function (text) {
      this.appendChild(document.createTextNode(String(text ?? "")));
    };
  }
  if (!HTMLElement.prototype.setText) {
    HTMLElement.prototype.setText = function (text) {
      this.textContent = String(text ?? "");
      return this;
    };
  }
  const splitClasses = (cls) =>
    Array.isArray(cls)
      ? cls.flatMap((c) => String(c || "").trim().split(/\s+/)).filter(Boolean)
      : String(cls || "").trim().split(/\s+/).filter(Boolean);
  if (!HTMLElement.prototype.addClass) {
    HTMLElement.prototype.addClass = function (...classes) {
      for (const c of classes) {
        const parts = splitClasses(c);
        if (parts.length) this.classList.add(...parts);
      }
      return this;
    };
  }
  if (!HTMLElement.prototype.removeClass) {
    HTMLElement.prototype.removeClass = function (...classes) {
      for (const c of classes) {
        const parts = splitClasses(c);
        if (parts.length) this.classList.remove(...parts);
      }
      return this;
    };
  }
  if (!HTMLElement.prototype.toggleClass) {
    HTMLElement.prototype.toggleClass = function (cls, force) {
      for (const part of splitClasses(cls)) {
        this.classList.toggle(part, force);
      }
      return this;
    };
  }
  if (!HTMLElement.prototype.hasClass) {
    HTMLElement.prototype.hasClass = function (cls) {
      return splitClasses(cls).every((part) => this.classList.contains(part));
    };
  }
  if (!HTMLElement.prototype.setAttr) {
    HTMLElement.prototype.setAttr = function (name, val) {
      if (val === null || val === undefined) this.removeAttribute(name);
      else this.setAttribute(name, String(val));
      return this;
    };
  }

  // 2. Notice & Modal
  function getNoticeStack() {
    let stack = document.getElementById("web-notice-stack");
    if (!stack) {
      stack = document.createElement("div");
      stack.id = "web-notice-stack";
      stack.className = "web-notice-stack";
      document.body.appendChild(stack);
    }
    return stack;
  }

  class Notice {
    constructor(message, duration = 3500) {
      const stack = getNoticeStack();
      const el = document.createElement("div");
      el.className = "web-notice";
      el.textContent = String(message || "");
      stack.appendChild(el);
      setTimeout(() => el.remove(), duration);
    }
  }

  class Modal {
    constructor(app) {
      this.app = app;
      this.modalEl = document.createElement("div");
      this.modalEl.className = "web-modal-box modal";
      this.titleEl = document.createElement("h3");
      this.titleEl.className = "modal-title";
      this.contentEl = document.createElement("div");
      this.contentEl.className = "modal-content";
      const closeBtn = document.createElement("button");
      closeBtn.className = "web-modal-close modal-close-button";
      closeBtn.textContent = "✕";
      closeBtn.onclick = () => this.close();
      this.modalEl.appendChild(closeBtn);
      this.modalEl.appendChild(this.titleEl);
      this.modalEl.appendChild(this.contentEl);
      this._backdrop = null;
      this._keyHandlers = [];
      this._onKeyDown = null;
      this.scope = {
        register: (mods, key, cb) => {
          this._keyHandlers.push({ mods: Array.isArray(mods) ? mods : [], key: String(key || ""), cb });
        },
      };
    }
    setTitle(title) {
      this.titleEl.textContent = String(title ?? "");
      return this;
    }
    onOpen() {}
    onClose() {}
    open() {
      this._backdrop = document.createElement("div");
      this._backdrop.className = "web-modal-backdrop modal-container";
      this._backdrop.onclick = (e) => {
        if (e.target === this._backdrop) this.close();
      };
      this._backdrop.appendChild(this.modalEl);
      document.body.appendChild(this._backdrop);
      this._onKeyDown = (e) => {
        for (const h of this._keyHandlers) {
          if (h.key && e.key === h.key && h.mods.length === 0) {
            const res = h.cb(e);
            if (res === false) e.preventDefault();
          }
        }
      };
      document.addEventListener("keydown", this._onKeyDown);
      this.onOpen();
    }
    close() {
      if (this._onKeyDown) {
        document.removeEventListener("keydown", this._onKeyDown);
        this._onKeyDown = null;
      }
      this.onClose();
      if (this._backdrop) {
        this._backdrop.remove();
        this._backdrop = null;
      }
    }
  }

  class TFile {
    constructor(path, stat) {
      this.path = path;
      this.name = path.split("/").pop() || path;
      const dot = this.name.lastIndexOf(".");
      this.basename = dot > 0 ? this.name.slice(0, dot) : this.name;
      this.extension = dot > 0 ? this.name.slice(dot + 1) : "";
      this.stat = stat || { mtime: Date.now(), ctime: Date.now(), size: 0 };
    }
  }

  class ItemView {
    constructor(leaf) {
      this.leaf = leaf;
      this.app = (leaf && leaf.app) || window.__TOS_APP__;
      this.contentEl = document.getElementById("tos-root") || document.body;
    }
    register() {}
    registerEvent() {}
    registerInterval(id) { return id; }
    registerDomEvent(el, type, callback, options) {
      if (el && el.addEventListener) {
        el.addEventListener(type, callback, options);
      }
    }
  }

  class Plugin {
    constructor(app, manifest) {
      this.app = app;
      this.manifest = manifest || {};
      this._commands = [];
      this._viewFactories = {};
    }
    async loadData() {
      try {
        const raw = localStorage.getItem("tos_web_settings_v1");
        return raw ? JSON.parse(raw) : {};
      } catch {
        return {};
      }
    }
    async saveData(data) {
      localStorage.setItem("tos_web_settings_v1", JSON.stringify(data || {}));
    }
    registerView(type, factory) {
      this._viewFactories[type] = factory;
      if (!this._viewFactory) this._viewFactory = factory;
    }
    registerExtensions() {}
    registerMarkdownPostProcessor() {}
    registerEditorExtension() {}
    register() {}
    registerEvent() {}
    registerInterval(id) { return id; }
    registerDomEvent(el, type, callback, options) {
      if (el && el.addEventListener) {
        el.addEventListener(type, callback, options);
      }
    }
    addSettingTab() {}
    addRibbonIcon() {}
    addCommand(cmd) {
      this._commands.push(cmd);
    }
  }

  // 3. requestUrl 代理至 Cloudflare Worker
  async function requestUrl(opts) {
    const rawUrl = typeof opts === "string" ? opts : opts.url;
    const method = (opts && opts.method) || "GET";
    const proxyBase = (window.TOS_WEB_CONFIG && window.TOS_WEB_CONFIG.proxyUrl) || "";
    const targetUrl = proxyBase
      ? `${proxyBase.replace(/\/+$/, "")}/?url=${encodeURIComponent(rawUrl)}`
      : rawUrl;

    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 8000) : null;
    const fetchOpts = { method, headers: {}, signal: controller ? controller.signal : undefined };
    if (method === "POST") {
      fetchOpts.headers["Content-Type"] = "application/json";
      if (opts.body) fetchOpts.body = opts.body;
    }
    const isCalendar = rawUrl.includes("ff_calendar_thisweek.json");
    try {
      const resp = await fetch(targetUrl, fetchOpts);
      const text = await resp.text();
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      let json = null;
      try { json = JSON.parse(text); } catch {}
      if (isCalendar && Array.isArray(json) && json.length) {
        try { localStorage.setItem("tos_web_ff_cache_v1", text); } catch {}
      }
      return { status: resp.status, text, json };
    } catch (err) {
      if (isCalendar) {
        try {
          const cached = localStorage.getItem("tos_web_ff_cache_v1");
          if (cached) {
            const j = JSON.parse(cached);
            if (Array.isArray(j) && j.length) return { status: 200, text: cached, json: j };
          }
        } catch {}
        if (Array.isArray(window.__TOS_RAW_CAL_SEED__) && window.__TOS_RAW_CAL_SEED__.length) {
          const j = window.__TOS_RAW_CAL_SEED__;
          return { status: 200, text: JSON.stringify(j), json: j };
        }
      }
      throw err;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  // 4. 簡易 YAML Frontmatter 解析與序列化
  function parseFrontmatter(mdText) {
    const m = String(mdText || "").match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
    if (!m) return { fm: {}, body: mdText || "" };
    const fm = {};
    const lines = m[1].split(/\r?\n/);
    let curArrKey = null;
    for (const line of lines) {
      if (curArrKey && /^\s*-\s+(.*)$/.test(line)) {
        fm[curArrKey].push(line.replace(/^\s*-\s+/, "").replace(/^["']|["']$/g, ""));
        continue;
      }
      curArrKey = null;
      const kv = line.match(/^([A-Za-z0-9_\-]+):\s*(.*)$/);
      if (!kv) continue;
      const k = kv[1];
      let v = kv[2].trim();
      if (v === "") {
        fm[k] = [];
        curArrKey = k;
      } else if (v === "true") fm[k] = true;
      else if (v === "false") fm[k] = false;
      else if (/^-?\d+(\.\d+)?$/.test(v)) fm[k] = Number(v);
      else if (v.startsWith("[") && v.endsWith("]")) {
        fm[k] = v.slice(1, -1).split(",").map((x) => x.trim().replace(/^["']|["']$/g, "")).filter(Boolean);
      } else {
        fm[k] = v.replace(/^["']|["']$/g, "");
      }
    }
    return { fm, body: m[2] };
  }

  function dumpFrontmatter(fm, body) {
    const lines = ["---"];
    for (const [k, v] of Object.entries(fm || {})) {
      if (Array.isArray(v)) {
        lines.push(`${k}: [${v.map((x) => `"${String(x).replace(/"/g, '\\"')}"`).join(", ")}]`);
      } else if (typeof v === "boolean" || typeof v === "number") {
        lines.push(`${k}: ${v}`);
      } else {
        lines.push(`${k}: "${String(v ?? "").replace(/"/g, '\\"')}"`);
      }
    }
    lines.push("---", "");
    return lines.join("\n") + (body || "");
  }

  // 5. Markdown 課程閱讀器
  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function createDvRunner(allPaths, getContent, container) {
    class DvArray extends Array {
      where(fn) { return DvArray.from(this.filter(fn)); }
      sort(keyFn, dir = "asc") {
        if (typeof keyFn === "function" && keyFn.length >= 2) {
          return DvArray.from([...this].sort(keyFn));
        }
        const sign = String(dir).toLowerCase() === "desc" ? -1 : 1;
        return DvArray.from([...this].sort((a, b) => {
          const ka = keyFn(a), kb = keyFn(b);
          if (ka === kb) return 0;
          return ka > kb ? sign : -sign;
        }));
      }
      array() { return Array.from(this); }
    }
    const fmtCell = (v) => {
      if (v == null) return "";
      return String(v)
        .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_m, target, alias) => {
          const label = alias || target.split("/").pop();
          return `<a class="web-wikilink" data-wiki="${escapeHtml(target)}">${escapeHtml(label)}</a>`;
        })
        .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1 ↗</a>')
        .replace(/\[([^\]]+)\]\((file:\/\/\/[^)]+)\)/g, '<span class="web-muted" title="本機檔案僅限電腦版開啟">$1 (僅限本機)</span>');
    };
    const dv = {
      pages(query = "") {
        const clauses = String(query || "")
          .split(/\s+or\s+/i)
          .map((s) => s.trim().replace(/^["']|["']$/g, "").replace(/\\/g, "/"))
          .filter(Boolean);
        const arr = new DvArray();
        for (const p of allPaths) {
          if (clauses.length && !clauses.some((q) => p.startsWith(q) || p.includes(q))) continue;
          const raw = getContent(p) || "";
          const { fm } = parseFrontmatter(raw);
          const name = p.split("/").pop() || p;
          const basename = name.replace(/\.md$/i, "");
          const folder = p.includes("/") ? p.slice(0, p.lastIndexOf("/")) : "";
          arr.push({
            tags: [],
            ...fm,
            file: {
              path: p,
              name,
              basename,
              folder,
              link: `[[${p}|${basename}]]`,
            },
          });
        }
        return arr;
      },
      fileLink(path, _embed, display) {
        return display ? `[[${path}|${display}]]` : `[[${path}]]`;
      },
      header(lvl, text) {
        const h = document.createElement(`h${Math.min(6, Math.max(1, Number(lvl) || 3))}`);
        h.innerHTML = fmtCell(text);
        container.appendChild(h);
      },
      paragraph(text) {
        const p = document.createElement("p");
        p.innerHTML = fmtCell(text);
        container.appendChild(p);
      },
      span(text) {
        return String(text ?? "");
      },
      list(items) {
        const ul = document.createElement("ul");
        for (const it of Array.from(items || [])) {
          const li = document.createElement("li");
          li.innerHTML = fmtCell(it);
          ul.appendChild(li);
        }
        container.appendChild(ul);
      },
      table(headers, rows) {
        const tbl = document.createElement("table");
        const thead = document.createElement("thead");
        const hr = document.createElement("tr");
        for (const h of headers || []) {
          const th = document.createElement("th");
          th.innerHTML = fmtCell(h);
          hr.appendChild(th);
        }
        thead.appendChild(hr);
        tbl.appendChild(thead);
        const tbody = document.createElement("tbody");
        for (const row of Array.from(rows || [])) {
          const tr = document.createElement("tr");
          for (const cell of Array.from(row || [])) {
            const td = document.createElement("td");
            td.innerHTML = fmtCell(cell);
            tr.appendChild(td);
          }
          tbody.appendChild(tr);
        }
        tbl.appendChild(tbody);
        container.appendChild(tbl);
      },
    };
    return dv;
  }

  function renderMarkdownHtml(mdBody, resolveWiki, assetBaseMap, dvScriptsOut) {
    let text = String(mdBody || "");
    const codeBlocks = [];
    const mermaidBlocks = [];
    const calloutBlocks = [];
    const dvBlocks = dvScriptsOut || [];

    const calloutIcons = {
      info: "ℹ️", tip: "💡", success: "✅", warning: "⚠️", caution: "⚠️",
      danger: "🚨", error: "❌", note: "📝", abstract: "📌", summary: "📌", important: "🔥", example: "📖", quote: "💬",
    };

    // 1. 保護程式碼區塊 / Mermaid / DataviewJS
    text = text.replace(/```([a-zA-Z0-9_-]*)\r?\n([\s\S]*?)```/g, (full, lang, code) => {
      const l = (lang || "").trim().toLowerCase();
      if (l === "mermaid") {
        const idx = mermaidBlocks.length;
        mermaidBlocks.push(code.trim());
        return `\n\n@@MERMAID_BLOCK_${idx}@@\n\n`;
      }
      if (l === "dataviewjs") {
        const idx = dvBlocks.length;
        dvBlocks.push(code);
        return `\n\n@@DVJS_BLOCK_${idx}@@\n\n`;
      }
      if (l === "dataview") {
        const idx = codeBlocks.length;
        codeBlocks.push(`<div class="web-dv-fallback">📋 Dataview 動態查詢區塊（網頁閱讀器僅支援 dataviewjs 目錄）</div>`);
        return `\n\n@@CODE_BLOCK_${idx}@@\n\n`;
      }
      if (window.marked) return full; // 交由 marked 原生處理語言與高亮
      const idx = codeBlocks.length;
      codeBlocks.push(`<pre><code>${escapeHtml(code.trim())}</code></pre>`);
      return `\n\n@@CODE_BLOCK_${idx}@@\n\n`;
    });

    // 2. 預先抽出 Obsidian Callout (> [!type]-/+ title) 並遞迴渲染內容
    const rawLines = text.split(/\r?\n/);
    const preLines = [];
    for (let i = 0; i < rawLines.length; i++) {
      const ln = rawLines[i];
      const mStart = ln.match(/^\s*>\s*\[!([a-zA-Z0-9_-]+)\]([+-])?\s*(.*)$/);
      if (mStart) {
        const bqLines = [];
        i++;
        while (i < rawLines.length && /^\s*>/.test(rawLines[i])) {
          bqLines.push(rawLines[i].replace(/^\s*>\s?/, ""));
          i++;
        }
        i--;
        const cType = mStart[1].toLowerCase();
        const fold = mStart[2] || "";
        const cTitle = mStart[3] || cType.toUpperCase();
        const icon = calloutIcons[cType] || "ℹ️";
        const innerHtml = bqLines.length ? renderMarkdownHtml(bqLines.join("\n"), resolveWiki, assetBaseMap, dvBlocks) : "";
        const bodyPart = innerHtml ? `<div class="web-callout-body">${innerHtml}</div>` : "";
        const titleHtml = (window.marked && typeof window.marked.parseInline === "function")
          ? window.marked.parseInline(cTitle)
          : escapeHtml(cTitle);
        let coHtml = "";
        if (fold === "-" || fold === "+") {
          const openAttr = fold === "+" ? " open" : "";
          coHtml = `<details class="web-callout is-${escapeHtml(cType)}"${openAttr}><summary class="web-callout-title">${icon} ${titleHtml}</summary>${bodyPart}</details>`;
        } else {
          coHtml = `<div class="web-callout is-${escapeHtml(cType)}"><div class="web-callout-title">${icon} ${titleHtml}</div>${bodyPart}</div>`;
        }
        const idx = calloutBlocks.length;
        calloutBlocks.push(coHtml);
        preLines.push("", `@@CALLOUT_BLOCK_${idx}@@`, "");
      } else {
        preLines.push(ln);
      }
    }
    text = preLines.join("\n");

    // 3. 轉換 Obsidian 語法（圖片嵌入、WikiLink、==高亮==、file:/// 提示、#標籤）
    text = text.replace(/!\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g, (_m, target) => {
      const assetPath = assetBaseMap[target] || assetBaseMap[target.split("/").pop()];
      if (assetPath) return `<img src="${assetPath}" alt="${escapeHtml(target)}" loading="lazy" />`;
      return `<span class="web-muted">[附件: ${escapeHtml(target)}]</span>`;
    });

    text = text.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_m, alt, src) => {
      const resolved = assetBaseMap[src] || assetBaseMap[decodeURIComponent(src)] || src;
      return `<img src="${resolved}" alt="${escapeHtml(alt)}" loading="lazy" />`;
    });

    text = text.replace(/\[\[([^\]|]+)\\\|([^\]]+)\]\]/g, "[[$1|$2]]");
    text = text.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_m, target, alias) => {
      const cleanTarget = target.replace(/\\+$/, "").trim();
      const label = (alias || cleanTarget.split("/").pop()).replace(/\\+$/, "").trim();
      return `<a class="web-wikilink" data-wiki="${escapeHtml(cleanTarget)}">${escapeHtml(label)}</a>`;
    });

    text = text.replace(/==([^=\n]+)==/g, "<mark>$1</mark>");
    text = text.replace(/\[([^\]]+)\]\((file:\/\/\/[^)]+)\)/g, '<span title="本機檔案僅限電腦版開啟">$1 (僅限電腦本機)</span>');

    let html = "";
    if (window.marked && typeof window.marked.parse === "function") {
      html = window.marked.parse(text, { gfm: true, breaks: true });
      // 將 external links 設為開新視窗並讓 task list checkbox 可點擊
      html = html
        .replace(/<a href="(https?:\/\/[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener noreferrer"')
        .replace(/<input([^>]*?)type="checkbox"([^>]*?)disabled=""([^>]*?)>/gi, '<input$1type="checkbox" class="web-task-cb"$2$3>')
        .replace(/<input([^>]*?)disabled=""([^>]*?)type="checkbox"([^>]*?)>/gi, '<input$1$2type="checkbox" class="web-task-cb"$3>');
    } else {
      // 離線 fallback
      html = text.split(/\r?\n/).map((ln) => `<p>${escapeHtml(ln)}</p>`).join("\n");
    }

    html = html
      .replace(/<p>\s*@@CALLOUT_BLOCK_(\d+)@@\s*<\/p>|@@CALLOUT_BLOCK_(\d+)@@/g, (_m, a, b) => calloutBlocks[Number(a ?? b)] || "")
      .replace(/<p>\s*@@MERMAID_BLOCK_(\d+)@@\s*<\/p>|@@MERMAID_BLOCK_(\d+)@@/g, (_m, a, b) => `<div class="mermaid">${escapeHtml(mermaidBlocks[Number(a ?? b)] || "")}</div>`)
      .replace(/<p>\s*@@DVJS_BLOCK_(\d+)@@\s*<\/p>|@@DVJS_BLOCK_(\d+)@@/g, (_m, a, b) => `<div class="web-dv-block" data-dv-idx="${Number(a ?? b)}"></div>`)
      .replace(/<p>\s*@@CODE_BLOCK_(\d+)@@\s*<\/p>|@@CODE_BLOCK_(\d+)@@/g, (_m, a, b) => codeBlocks[Number(a ?? b)] || "");

    return html;
  }

  function renderCanvasViewer(container, jsonText, resolveWiki, assetBaseMap) {
    let data = null;
    try { data = JSON.parse(jsonText); } catch {
      container.innerHTML = `<div class="web-dv-fallback">⚠️ Canvas 格式解析失敗</div>`;
      return;
    }
    const nodes = Array.isArray(data.nodes) ? data.nodes : [];
    const edges = Array.isArray(data.edges) ? data.edges : [];
    if (!nodes.length) {
      container.innerHTML = `<div class="web-dv-fallback">空白 Canvas 畫布</div>`;
      return;
    }
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    const nodeById = new Map();
    for (const n of nodes) {
      nodeById.set(n.id, n);
      const x = Number(n.x || 0), y = Number(n.y || 0);
      const w = Number(n.width || 240), h = Number(n.height || 120);
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x + w > maxX) maxX = x + w;
      if (y + h > maxY) maxY = y + h;
    }
    const pad = 40;
    const stageW = Math.max(800, maxX - minX + pad * 2);
    const stageH = Math.max(600, maxY - minY + pad * 2);

    const wrap = document.createElement("div");
    wrap.className = "web-canvas-wrap";
    const stage = document.createElement("div");
    stage.className = "web-canvas-stage";
    stage.style.width = `${stageW}px`;
    stage.style.height = `${stageH}px`;

    // 繪製底層 SVG 連線
    const edgePaths = [];
    for (const e of edges) {
      const fn = nodeById.get(e.fromNode);
      const tn = nodeById.get(e.toNode);
      if (!fn || !tn) continue;
      const x1 = (fn.x || 0) - minX + pad + (fn.width || 240) / 2;
      const y1 = (fn.y || 0) - minY + pad + (fn.height || 120) / 2;
      const x2 = (tn.x || 0) - minX + pad + (tn.width || 240) / 2;
      const y2 = (tn.y || 0) - minY + pad + (tn.height || 120) / 2;
      edgePaths.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(148,163,184,0.45)" stroke-width="2" />`);
    }
    const svgEl = document.createElement("div");
    svgEl.innerHTML = `<svg width="${stageW}" height="${stageH}" style="position:absolute;left:0;top:0;pointer-events:none;">${edgePaths.join("")}</svg>`;
    stage.appendChild(svgEl);

    for (const n of nodes) {
      const card = document.createElement("div");
      const colCls = n.color ? ` c-${n.color}` : "";
      card.className = `web-canvas-node${colCls}`;
      card.style.left = `${(n.x || 0) - minX + pad}px`;
      card.style.top = `${(n.y || 0) - minY + pad}px`;
      card.style.width = `${n.width || 240}px`;
      card.style.height = `${n.height || 120}px`;
      if (n.type === "file" && n.file) {
        const fname = n.file.split("/").pop().replace(/\.md$/i, "");
        const lnk = document.createElement("a");
        lnk.className = "web-canvas-file-link";
        lnk.textContent = `📄 ${fname}`;
        lnk.onclick = () => resolveWiki(n.file);
        card.appendChild(lnk);
      } else if (n.text) {
        card.innerHTML = renderMarkdownHtml(n.text, resolveWiki, assetBaseMap, []);
      }
      stage.appendChild(card);
    }
    const sizer = document.createElement("div");
    sizer.style.position = "relative";
    sizer.appendChild(stage);
    wrap.appendChild(sizer);
    wrap.style.cursor = "grab";

    const toolbar = document.createElement("div");
    toolbar.style.cssText = "display:flex;gap:6px;align-items:center;margin-bottom:8px;flex-wrap:wrap;";
    let curScale = 1;
    const applyScale = (s) => {
      curScale = Math.min(2.2, Math.max(0.2, s));
      stage.style.transform = `scale(${curScale.toFixed(3)})`;
      sizer.style.width = `${Math.round(stageW * curScale)}px`;
      sizer.style.height = `${Math.round(stageH * curScale)}px`;
      fitBtn.textContent = `適配視窗 (${Math.round(curScale * 100)}%)`;
    };
    const computeFitScale = () => {
      const availW = Math.max(300, (container.clientWidth || window.innerWidth || 900) - 48);
      return Math.min(1, availW / stageW);
    };
    const zoomOut = document.createElement("button");
    zoomOut.className = "web-shell-btn";
    zoomOut.textContent = "－ 縮小";
    zoomOut.onclick = () => applyScale(curScale - 0.15);
    const fitBtn = document.createElement("button");
    fitBtn.className = "web-shell-btn";
    fitBtn.onclick = () => applyScale(computeFitScale());
    const zoomIn = document.createElement("button");
    zoomIn.className = "web-shell-btn";
    zoomIn.textContent = "＋ 放大";
    zoomIn.onclick = () => applyScale(curScale + 0.15);
    const tip = document.createElement("span");
    tip.style.cssText = "font-size:0.76rem;color:var(--text-muted);margin-left:4px;";
    tip.textContent = "滾輪可縮放 · 按住左鍵拖曳";
    toolbar.appendChild(zoomOut);
    toolbar.appendChild(fitBtn);
    toolbar.appendChild(zoomIn);
    toolbar.appendChild(tip);

    // 支援滑鼠滾輪縮放與左鍵拖曳平移
    wrap.addEventListener("wheel", (e) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.1 : -0.1;
      applyScale(curScale + delta);
    }, { passive: false });

    let dragging = false, startX = 0, startY = 0, sl = 0, st = 0;
    wrap.addEventListener("mousedown", (e) => {
      if (e.target && e.target.closest && e.target.closest("a")) return;
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      sl = wrap.scrollLeft;
      st = wrap.scrollTop;
      wrap.style.cursor = "grabbing";
    });
    if (typeof window.addEventListener === "function") {
      const onMove = (e) => {
        if (!dragging) return;
        wrap.scrollLeft = sl - (e.clientX - startX);
        wrap.scrollTop = st - (e.clientY - startY);
      };
      const onUp = () => {
        if (!dragging) return;
        dragging = false;
        wrap.style.cursor = "grab";
      };
      const onResize = () => {
        if (!wrap.isConnected) {
          window.removeEventListener("resize", onResize);
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("mouseup", onUp);
          return;
        }
        applyScale(computeFitScale());
      };
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);
      window.addEventListener("resize", onResize);
    }

    container.appendChild(toolbar);
    container.appendChild(wrap);
    applyScale(computeFitScale());
  }

  const readerHistory = [];

  function openReaderDrawer(file, content, resolveWiki, assetBaseMap, fromBack = false) {
    const old = document.getElementById("web-reader-overlay");
    if (old) {
      if (!fromBack && old.dataset.currentPath && old.dataset.currentPath !== file.path) {
        readerHistory.push(old.dataset.currentPath);
        if (readerHistory.length > 30) readerHistory.shift();
      }
      old.remove();
    }

    const overlay = document.createElement("div");
    overlay.id = "web-reader-overlay";
    overlay.className = "web-reader-overlay";
    overlay.dataset.currentPath = file.path;
    overlay.onclick = (e) => { if (e.target === overlay) { readerHistory.length = 0; overlay.remove(); } };

    const drawer = document.createElement("div");
    drawer.className = "web-reader-drawer";
    const head = document.createElement("div");
    head.className = "web-reader-head";
    const titleWrap = document.createElement("div");
    titleWrap.className = "web-reader-title-wrap";
    const folderPath = file.path.includes("/") ? file.path.slice(0, file.path.lastIndexOf("/")).replace(/\//g, " / ") : "Trading Vault";
    const crumb = document.createElement("div");
    crumb.className = "web-reader-crumb";
    crumb.textContent = folderPath;
    const title = document.createElement("div");
    title.className = "web-reader-title";
    const isCanvas = file.path.endsWith(".canvas");
    title.textContent = `${isCanvas ? "🗺️" : "📄"} ${file.basename}`;
    titleWrap.appendChild(crumb);
    titleWrap.appendChild(title);
    const btnGroup = document.createElement("div");
    btnGroup.style.display = "flex";
    btnGroup.style.gap = "6px";
    btnGroup.style.flexShrink = "0";
    if (readerHistory.length > 0) {
      const backBtn = document.createElement("button");
      backBtn.className = "web-shell-btn";
      backBtn.textContent = "⬅ 返回上一篇";
      backBtn.onclick = () => {
        const prevPath = readerHistory.pop();
        if (prevPath) resolveWiki(prevPath, true);
      };
      btnGroup.appendChild(backBtn);
    }
    const outlineBtn = document.createElement("button");
    outlineBtn.className = "web-shell-btn";
    outlineBtn.textContent = "📑 大綱";
    btnGroup.appendChild(outlineBtn);

    let editBtn = null;
    if (!isCanvas) {
      editBtn = document.createElement("button");
      editBtn.className = "web-shell-btn";
      editBtn.textContent = "✏️ 編輯";
      btnGroup.appendChild(editBtn);
    }

    const fullBtn = document.createElement("button");
    fullBtn.className = "web-shell-btn web-reader-full-btn";
    const syncFullState = (isFull) => {
      drawer.classList.toggle("is-fullwidth", isFull);
      fullBtn.textContent = isFull ? "🗗 還原" : "⛶ 滿版";
    };
    let savedFull = false;
    try { savedFull = localStorage.getItem("tos_web_reader_full") === "1"; } catch {}
    syncFullState(savedFull);
    fullBtn.onclick = () => {
      const next = !drawer.classList.contains("is-fullwidth");
      syncFullState(next);
      try { localStorage.setItem("tos_web_reader_full", next ? "1" : "0"); } catch {}
    };
    btnGroup.appendChild(fullBtn);

    const close = document.createElement("button");
    close.className = "web-shell-btn";
    close.textContent = "✕ 關閉";
    close.onclick = () => { readerHistory.length = 0; overlay.remove(); };
    btnGroup.appendChild(close);
    head.appendChild(titleWrap);
    head.appendChild(btnGroup);

    const mainWrap = document.createElement("div");
    mainWrap.className = "web-reader-main";
    const outlinePanel = document.createElement("aside");
    outlinePanel.className = "web-outline-panel";
    outlineBtn.onclick = () => {
      if (window.innerWidth <= 780) outlinePanel.classList.toggle("is-open");
      else outlinePanel.style.display = outlinePanel.style.display === "none" ? "flex" : "none";
    };

    const contentCol = document.createElement("div");
    contentCol.style.cssText = "flex:1;display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden;";
    const body = document.createElement("div");
    body.className = "web-reader-body";
    const ctx = window.__TOS_DV_CTX__;
    if (editBtn && ctx && typeof ctx.saveNote === "function") {
      editBtn.onclick = () => {
        const curText = ctx.getContent(file.path) ?? content;
        body.innerHTML = "";
        outlinePanel.style.display = "none";
        editBtn.style.display = "none";
        const ta = document.createElement("textarea");
        ta.className = "web-editor-area";
        ta.value = curText;
        const bar = document.createElement("div");
        bar.style.cssText = "display:flex;gap:8px;justify-content:flex-end;max-width:820px;margin:0 auto 10px;";
        const cancelBtn = document.createElement("button");
        cancelBtn.className = "web-shell-btn";
        cancelBtn.textContent = "✖ 取消";
        cancelBtn.onclick = () => openReaderDrawer(file, curText, resolveWiki, assetBaseMap, true);
        const saveBtn = document.createElement("button");
        saveBtn.className = "web-shell-btn is-primary";
        saveBtn.textContent = "💾 儲存修改";
        saveBtn.onclick = async () => {
          await ctx.saveNote(file.path, ta.value);
          new Notice("✅ 已儲存至瀏覽器本地");
          openReaderDrawer(file, ta.value, resolveWiki, assetBaseMap, true);
        };
        bar.appendChild(cancelBtn);
        bar.appendChild(saveBtn);
        body.appendChild(bar);
        body.appendChild(ta);
        ta.focus();
      };
    }
    if (isCanvas) {
      outlinePanel.style.display = "none";
      outlineBtn.style.display = "none";
      renderCanvasViewer(body, content, resolveWiki, assetBaseMap);
    } else {
      const { fm, body: mdBody } = parseFrontmatter(content);
      const dvScripts = [];
      body.innerHTML = renderMarkdownHtml(mdBody, resolveWiki, assetBaseMap, dvScripts);

      // 先執行 DataviewJS 區塊，確保 MOC 動態表格連結可被下方頁內播放器攔截
      if (ctx && dvScripts.length) {
        const paths = ctx.getAllPaths();
        body.querySelectorAll(".web-dv-block").forEach((el) => {
          const idx = Number(el.getAttribute("data-dv-idx"));
          const code = dvScripts[idx] || "";
          const dv = createDvRunner(paths, ctx.getContent, el);
          try {
            new Function("dv", code)(dv);
          } catch (err) {
            console.warn("dataviewjs fallback:", err);
            el.innerHTML = `<div class="web-dv-fallback">📋 此動態查詢區塊不完全支援網頁預覽</div>`;
          }
        });
      }

      /* TOS_SMART_INDEX_TABLE_V1 */
      (function applySmartIndexTables() {
        const isMocPage = /(?:^|\/)moc_[^/]*\.md$/i.test(file?.path || "");
        if (!document.getElementById("tos-web-moc-table-css")) {
          const st = document.createElement("style");
          st.id = "tos-web-moc-table-css";
          st.textContent = `
            .web-dv-block { overflow-x: auto; -webkit-overflow-scrolling: touch; }
            .web-reader-body table.web-moc-table { table-layout: auto !important; width: 100% !important; font-size: 0.98rem !important; }
            .web-reader-body table.web-moc-table :is(th, td) { padding: 9px 12px; line-height: 1.6; }
            .web-reader-body table.web-moc-table :is(th, td).web-moc-col-narrow { width: 1% !important; white-space: nowrap !important; }
            .web-reader-body table.web-moc-table :is(th, td).web-moc-col-center { text-align: center !important; }
            .web-reader-body table.web-moc-table :is(th, td).web-moc-col-title { width: auto !important; white-space: normal !important; min-width: 170px; }
            .web-reader-body table.web-moc-table a.web-wikilink { border-bottom: none !important; text-decoration: none; font-weight: 500; }
            .web-reader-body table.web-moc-table a.web-wikilink:hover { text-decoration: underline; }
            .web-moc-play-btn { display: inline-flex; align-items: center; gap: 4px; padding: 3px 10px; border-radius: 999px; border: 1px solid rgba(59, 130, 246, 0.45); background: rgba(59, 130, 246, 0.14); color: var(--text-accent, #60a5fa) !important; font-size: 12px; font-weight: 600; line-height: 1.4; text-decoration: none !important; white-space: nowrap; transition: background 0.15s ease; }
            .web-moc-play-btn:hover { background: rgba(59, 130, 246, 0.28); text-decoration: none !important; }
            @media (max-width: 600px) {
              .web-reader-body table.web-moc-table { font-size: 0.92rem !important; }
              .web-reader-body table.web-moc-table :is(th, td) { padding: 7px 9px; font-size: 0.92rem !important; }
              .web-reader-body table.web-moc-table :is(th, td).web-moc-col-title { min-width: 135px; }
              .web-moc-play-btn { padding: 4px 10px; min-height: 28px; }
            }
          `;
          document.head.appendChild(st);
        }

        body.querySelectorAll("table").forEach((tbl) => {
          if (tbl.querySelector(".web-ts-jump")) return;
          if (!tbl.querySelector("a.web-wikilink")) return;
          tbl.classList.add("web-moc-table");
          const headerCells = Array.from(tbl.querySelectorAll("thead tr th"));
          const bodyRows = Array.from(tbl.querySelectorAll("tbody tr"));
          if (!bodyRows.length) return;
          const colCount = Math.max(headerCells.length, ...bodyRows.map((r) => r.children.length));

          for (let c = 0; c < colCount; c++) {
            const cells = bodyRows.map((r) => r.children[c]).filter(Boolean);
            const isAllEmpty = cells.length > 0 && cells.every((td) => {
              const hasWidget = td.querySelector("button, input, a, img");
              const txt = (td.textContent || "").replace(/[\s\u00a0]/g, "");
              return !hasWidget && !txt;
            });
            const th = headerCells[c];
            if (isAllEmpty) {
              if (th) th.style.display = "none";
              cells.forEach((td) => { td.style.display = "none"; });
              continue;
            }
            const hasWiki = cells.some((td) => td.querySelector("a.web-wikilink"));
            const cls = hasWiki ? "web-moc-col-title" : "web-moc-col-narrow";
            const headTxt = th ? (th.textContent || "").trim() : "";
            const isCenter = !hasWiki && (/^(節|集數|進度|狀態|類型)$/.test(headTxt) || cells.every((td) => /^[☐☑✓✔]$/.test((td.textContent || "").trim())));
            if (th) {
              th.classList.add(cls);
              if (isCenter) th.classList.add("web-moc-col-center");
            }
            cells.forEach((td) => {
              td.classList.add(cls);
              if (isCenter) td.classList.add("web-moc-col-center");
            });
          }

          if (isMocPage) {
            tbl.querySelectorAll("a.web-wikilink").forEach((a) => {
              const rawLabel = (a.textContent || "").trim();
              const cleanLabel = rawLabel
                .replace(/\s*[（(]整理[)）]\s*$/, "")
                .replace(/_/g, " ")
                .replace(/\s{2,}/g, " ")
                .trim();
              if (cleanLabel) a.textContent = cleanLabel;
            });
          }
        });
      })();

      /* TOS_MOC_PLAYER_V1 */
      // ── 雙端課程影片播放器與 [MM:SS] 動態跳轉（含 MOC 頁面播放器） ──
      (function setupWebCourseVideoDock() {
        const parseSec = (ts) => {
          const clean = String(ts || "").replace(/[\[\]`\s]/g, "");
          const parts = clean.split(":").map((n) => Number(n));
          if (parts.some((n) => Number.isNaN(n))) return null;
          if (parts.length === 2) return parts[0] * 60 + parts[1];
          if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
          return null;
        };

        let fid = fm && fm.drive_id ? String(fm.drive_id).trim() : "";
        const localVid = fm && fm.local_video ? String(fm.local_video).trim() : "";
        if (!fid && localVid && window.__TOS_VIDEO_GDRIVE_MAP__) {
          const gmap = window.__TOS_VIDEO_GDRIVE_MAP__;
          const norm = localVid.replace(/\\/g, "/").replace(/^[A-Za-z]:/, "").toLowerCase();
          const base = norm.split("/").pop() || "";
          fid = (gmap.byPath && gmap.byPath[norm]) || (gmap.byName && gmap.byName[base]) || "";
        }
        const isMocPage = /(?:^|\/)moc_[^/]*\.md$/i.test(file?.path || "");
        const bodyDriveLinks = Array.from(body.querySelectorAll('a[href*="drive.google.com/file/d/"]'));
        const bodyLoomLinks = Array.from(body.querySelectorAll('a[href*="loom.com/share/"]'));
        const uniqueDriveFids = new Set();
        for (const a of bodyDriveLinks) {
          const m = (a.getAttribute("href") || "").match(/\/file\/d\/([A-Za-z0-9_-]+)/);
          if (m) uniqueDriveFids.add(m[1]);
        }
        const isMultiVideoCatalog = isMocPage || (!fid && !localVid && (uniqueDriveFids.size + bodyLoomLinks.length) >= 2);
        if (!fid && uniqueDriveFids.size === 1 && !isMocPage) {
          fid = Array.from(uniqueDriveFids)[0];
        }
        if (!fid && !localVid && !isMultiVideoCatalog) return;

        // 注入精簡響應式樣式（僅一次）
        if (!document.getElementById("tos-web-video-dock-css")) {
          const st = document.createElement("style");
          st.id = "tos-web-video-dock-css";
          st.textContent = `
            .web-video-dock { flex-shrink: 0; width: 100%; max-width: 800px; margin: 0 auto; border: 1px solid var(--background-modifier-border, rgba(148, 163, 184, 0.22)); border-top: 0; border-radius: 0 0 8px 8px; background: var(--background-secondary, #0f172a); box-shadow: 0 4px 12px rgba(0, 0, 0, 0.18); overflow: hidden; z-index: 20; }
            .web-video-dock-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; padding: 4px 10px; }
            .web-video-dock-title { font-size: 12px; font-weight: 500; color: var(--text-muted, #94a3b8); flex: 1 1 160px; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
            .web-video-dock-actions { display: flex; flex-wrap: wrap; gap: 5px; align-items: center; }
            .web-video-dock-btn { min-height: 0; padding: 2px 8px; line-height: 1.35; border-radius: 5px; border: 1px solid var(--background-modifier-border, rgba(148, 163, 184, 0.24)); background: transparent; color: var(--text-muted, #94a3b8); font-size: 12px; cursor: pointer; text-decoration: none; display: inline-flex; align-items: center; gap: 4px; outline: none; }
            .web-video-dock-btn:hover { background: rgba(148, 163, 184, 0.12); color: var(--text-normal, #e2e8f0); }
            .web-video-dock-btn.is-primary { background: rgba(59, 130, 246, 0.16); color: var(--text-normal, #e2e8f0); border-color: rgba(59, 130, 246, 0.42); }
            .web-video-dock-btn.is-active { background: rgba(16, 185, 129, 0.14); color: var(--text-normal, #e2e8f0); border-color: rgba(16, 185, 129, 0.45); }
            .web-video-stage { height: 0; overflow: hidden; border-top: 0; background: #000; position: relative; width: 100%; }
            .web-video-stage.is-open { display: block; width: min(100%, calc(52vh * 16 / 9)); aspect-ratio: 16 / 9; height: auto; max-height: 52vh; margin: 0 auto; overflow: hidden; border-top: 1px solid var(--background-modifier-border, #334155); }
            .web-video-stage iframe, .web-video-stage video { width: 100%; height: 100%; border: 0; display: block; }
            .web-ts-jump { display: inline-flex; align-items: center; gap: 3px; padding: 2px 7px; margin: 0 2px; border-radius: 5px; border: 1px solid rgba(59,130,246,0.45); background: rgba(59,130,246,0.12); color: var(--text-accent, #60a5fa); font-size: 12px; font-family: ui-monospace, monospace; cursor: pointer; vertical-align: baseline; line-height: 1.4; }
            .web-ts-jump:hover { background: rgba(59,130,246,0.25); }
            @media (max-width: 600px) {
              .web-video-dock { border-radius: 0; border-left: 0; border-right: 0; }
              .web-video-dock-bar { padding: 6px 8px; gap: 6px; }
              .web-video-dock-title { flex: 1 1 100%; font-size: 12px; }
              .web-video-dock-actions { width: 100%; gap: 6px; }
              .web-video-dock-btn { min-height: 38px; padding: 6px 10px; line-height: 1.3; flex: 1 1 auto; justify-content: center; }
              .web-video-local-btn { display: none !important; }
              .web-video-stage.is-open { width: 100%; max-width: 100%; aspect-ratio: 16 / 9; height: auto; min-height: 280px; max-height: 68vh; }
              .web-video-stage.is-open iframe, .web-video-stage.is-open video { position: absolute; inset: 0; width: 100%; height: 100%; }
              .web-ts-jump { min-height: 30px; padding: 3px 9px; margin: 2px; }
            }
            tr.web-moc-playing-row td { background: rgba(59, 130, 246, 0.14) !important; }
            .web-video-dock-btn:disabled { opacity: 0.42; cursor: not-allowed; }
          `;
          document.head.appendChild(st);
        }

        const dock = document.createElement("div");
        dock.className = "web-video-dock";
        if (isMultiVideoCatalog && !isMocPage) dock.style.display = "none";
        const bar = document.createElement("div");
        bar.className = "web-video-dock-bar";
        const titleSpan = document.createElement("span");
        titleSpan.className = "web-video-dock-title";
        titleSpan.textContent = isMocPage ? "🎬 MOC 課程頁面播放器（點擊清單任一「觀看」即可頁內連播）" : "🎬 課程影片播放器（點擊下方時間戳即跳轉）";

        const actions = document.createElement("div");
        actions.className = "web-video-dock-actions";
        const prevBtn = document.createElement("button");
        prevBtn.type = "button";
        prevBtn.className = "web-video-dock-btn";
        prevBtn.textContent = "⏮ 上一堂";
        prevBtn.style.display = "none";
        const nextBtn = document.createElement("button");
        nextBtn.type = "button";
        nextBtn.className = "web-video-dock-btn";
        nextBtn.textContent = "⏭ 下一堂";
        nextBtn.style.display = "none";
        const toggleBtn = document.createElement("button");
        toggleBtn.type = "button";
        toggleBtn.className = "web-video-dock-btn is-primary";
        toggleBtn.textContent = "▶ 展開播放器";

        const driveOutLink = document.createElement("a");
        driveOutLink.className = "web-video-dock-btn";
        driveOutLink.target = "_blank";
        driveOutLink.rel = "noopener";
        driveOutLink.textContent = "↗ 在 Drive 開啟";
        driveOutLink.href = fid ? `https://drive.google.com/file/d/${fid}/view` : "#";
        if (!fid) driveOutLink.style.display = "none";

        const localInput = document.createElement("input");
        localInput.type = "file";
        localInput.accept = "video/mp4,video/*";
        localInput.style.display = "none";
        const localPickBtn = document.createElement("button");
        localPickBtn.type = "button";
        localPickBtn.className = "web-video-dock-btn web-video-local-btn";
        localPickBtn.textContent = "📂 本機 .mp4 秒跳";

        const pinBtn = document.createElement("button");
        pinBtn.type = "button";
        pinBtn.className = "web-video-dock-btn";
        pinBtn.title = "切換滑動時是否自動收合停播";
        pinBtn.textContent = "📌 釘選";

        actions.appendChild(prevBtn);
        actions.appendChild(nextBtn);
        actions.appendChild(toggleBtn);
        actions.appendChild(pinBtn);
        actions.appendChild(driveOutLink);
        actions.appendChild(localPickBtn);
        actions.appendChild(localInput);
        bar.appendChild(titleSpan);
        bar.appendChild(actions);

        const stage = document.createElement("div");
        stage.className = "web-video-stage";
        const iframe = document.createElement("iframe");
        iframe.allow = "autoplay; fullscreen";
        iframe.setAttribute("allowfullscreen", "true");
        const localVideoEl = document.createElement("video");
        localVideoEl.controls = true;
        localVideoEl.playsInline = true;
        localVideoEl.style.display = "none";
        stage.appendChild(iframe);
        stage.appendChild(localVideoEl);
        dock.appendChild(bar);
        dock.appendChild(stage);
        contentCol.appendChild(dock);

        let localObjectUrl = "";
        let currentExtUrl = fid ? `https://drive.google.com/file/d/${fid}/view` : "";
        let currentLoomId = "";
        let isOpen = false;
        let isPinned = Boolean(isMocPage);
        if (isPinned) {
          pinBtn.classList.add("is-active");
          pinBtn.textContent = "📌 已釘選";
        }
        let lastSec = 0;
        let lastJumpAt = 0;
        let anchorScrollTop = body.scrollTop || 0;

        const stopPlayback = () => {
          if (localObjectUrl) {
            try { localVideoEl.pause(); } catch {}
          } else if (iframe.src && iframe.src !== "about:blank") {
            iframe.src = "about:blank";
          }
        };

        const setOpen = (open, shouldStop = false) => {
          isOpen = open;
          stage.classList.toggle("is-open", isOpen);
          toggleBtn.textContent = isOpen ? "▾ 收合播放器" : "▶ 展開播放器";
          if (isOpen) {
            anchorScrollTop = body.scrollTop || 0;
          } else if (shouldStop) {
            stopPlayback();
          }
        };

        pinBtn.onclick = () => {
          isPinned = !isPinned;
          pinBtn.classList.toggle("is-active", isPinned);
          pinBtn.textContent = isPinned ? "📌 已釘選" : "📌 釘選";
        };

        body.addEventListener("scroll", () => {
          if (!isOpen || isPinned) return;
          if (Date.now() - lastJumpAt < 800) {
            anchorScrollTop = body.scrollTop || 0;
            return;
          }
          if (Math.abs((body.scrollTop || 0) - anchorScrollTop) > 60) {
            setOpen(false, true);
          }
        }, { passive: true });

        const jumpTo = (sec, overrideFid = "", overrideTitle = "", overrideLoomId = "", rawExtHref = "") => {
          const s = Math.max(0, Math.floor(sec || 0));
          if (overrideFid || overrideLoomId) {
            fid = overrideFid || "";
            currentLoomId = overrideLoomId || "";
            localObjectUrl = "";
            dock.style.display = "";
            driveOutLink.style.display = "";
          }
          if (rawExtHref) currentExtUrl = rawExtHref;
          if (overrideTitle) {
            titleSpan.textContent = "🎬 " + overrideTitle;
          }
          lastSec = s;
          lastJumpAt = Date.now();
          setOpen(true, false);
          if (currentLoomId) {
            driveOutLink.href = currentExtUrl || `https://www.loom.com/share/${currentLoomId}`;
          } else if (fid) {
            driveOutLink.href = s > 0 ? `https://drive.google.com/file/d/${fid}/view?t=${s}` : `https://drive.google.com/file/d/${fid}/view`;
          }
          if (localObjectUrl) {
            iframe.style.display = "none";
            localVideoEl.style.display = "block";
            const seek = () => {
              try { localVideoEl.currentTime = s; } catch {}
              localVideoEl.play().catch(() => {});
            };
            if (localVideoEl.readyState >= 1) seek();
            else localVideoEl.onloadedmetadata = seek;
          } else if (currentLoomId) {
            localVideoEl.style.display = "none";
            iframe.style.display = "block";
            iframe.src = `https://www.loom.com/embed/${currentLoomId}${s > 0 ? "?t=" + s : ""}`;
          } else if (fid) {
            localVideoEl.style.display = "none";
            iframe.style.display = "block";
            iframe.src = s > 0
              ? `https://drive.google.com/file/d/${fid}/preview?_tos_t=${s}#t=${s}s`
              : `https://drive.google.com/file/d/${fid}/preview?_tos_t=0`;
          }
        };

        toggleBtn.onclick = () => {
          if (!isOpen) {
            if (localObjectUrl) {
              lastJumpAt = Date.now();
              setOpen(true, false);
              if (localVideoEl.paused) localVideoEl.play().catch(() => {});
            } else if (fid && (!iframe.src || iframe.src === "about:blank")) {
              jumpTo(lastSec);
            } else {
              setOpen(true, false);
            }
          } else {
            // 釘選狀態下收合僅隱藏畫面、不中斷背景播放；未釘選則收合並停播
            setOpen(false, !isPinned);
          }
        };
        localPickBtn.onclick = () => localInput.click();
        localInput.onchange = () => {
          const f = localInput.files && localInput.files[0];
          if (!f) return;
          if (localObjectUrl) URL.revokeObjectURL(localObjectUrl);
          localObjectUrl = URL.createObjectURL(f);
          localVideoEl.src = localObjectUrl;
          localPickBtn.textContent = "✅ 已載入本機檔";
          jumpTo(0);
        };

        // 1) 將純 [MM:SS] 或 <code>[MM:SS]</code> 轉為秒跳按鈕
        body.querySelectorAll("code").forEach((c) => {
          const t = c.textContent.trim();
          if (/^\[\d{1,2}:\d{2}(?::\d{2})?\]$/.test(t)) {
            const sec = parseSec(t);
            if (sec !== null) {
              const btn = document.createElement("button");
              btn.type = "button";
              btn.className = "web-ts-jump";
              btn.textContent = "▶ " + t.slice(1, -1);
              btn.onclick = () => jumpTo(sec);
              c.replaceWith(btn);
            }
          }
        });

        const walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT, null);
        const textNodes = [];
        let node;
        while ((node = walker.nextNode())) {
          const p = node.parentElement;
          if (!p || p.closest("pre, code, a, button, script, style, .mermaid")) continue;
          if (/\[\d{1,2}:\d{2}(?::\d{2})?\]/.test(node.nodeValue || "")) textNodes.push(node);
        }
        textNodes.forEach((tn) => {
          const frag = document.createDocumentFragment();
          const re = /\[(\d{1,2}:\d{2}(?::\d{2})?)\]/g;
          let last = 0;
          let m;
          const str = tn.nodeValue || "";
          while ((m = re.exec(str))) {
            if (m.index > last) frag.appendChild(document.createTextNode(str.slice(last, m.index)));
            const sec = parseSec(m[1]);
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "web-ts-jump";
            btn.textContent = "▶ " + m[1];
            btn.onclick = () => jumpTo(sec || 0);
            frag.appendChild(btn);
            last = re.lastIndex;
          }
          if (last < str.length) frag.appendChild(document.createTextNode(str.slice(last)));
          tn.parentNode.replaceChild(frag, tn);
        });

        // 2) 攔截頁內 Drive / Loom 連結：時間戳與 MOC 目錄直接頁內播放並支援上一堂／下一堂
        const playlist = [];
        let activeIdx = -1;
        const playByIndex = (idx) => {
          if (idx < 0 || idx >= playlist.length) return;
          activeIdx = idx;
          const item = playlist[idx];
          body.querySelectorAll("tr.web-moc-playing-row").forEach((tr) => tr.classList.remove("web-moc-playing-row"));
          if (item.tr) {
            item.tr.classList.add("web-moc-playing-row");
            item.tr.scrollIntoView({ block: "nearest", behavior: "smooth" });
          }
          prevBtn.disabled = idx <= 0;
          nextBtn.disabled = idx >= playlist.length - 1;
          jumpTo(item.sec, item.fid, item.title, item.loomId, item.href);
        };
        prevBtn.onclick = () => playByIndex(activeIdx - 1);
        nextBtn.onclick = () => playByIndex(activeIdx + 1);

        body.querySelectorAll('a[href*="drive.google.com/file/d/"], a[href*="loom.com/share/"]').forEach((a) => {
          const href = a.getAttribute("href") || "";
          if (a.closest(".web-video-dock")) return;
          const mFid = href.match(/\/file\/d\/([A-Za-z0-9_-]+)/);
          const mLoom = href.match(/loom\.com\/share\/([A-Za-z0-9]+)/);
          const linkFid = mFid ? mFid[1] : "";
          const linkLoom = mLoom ? mLoom[1] : "";
          if (!linkFid && !linkLoom) return;
          const txt = (a.textContent || "").trim();
          const mTs = href.match(/[?&#]t=(\d+)/);
          const txtSec = parseSec(txt);
          if (isMultiVideoCatalog || mTs || txtSec !== null) {
            const sec = mTs ? (Number(mTs[1]) || 0) : (txtSec || 0);
            const tr = a.closest("tr");
            let rowTitle = txt;
            if (tr) {
              const cells = Array.from(tr.querySelectorAll("td")).map((td) => (td.textContent || "").trim()).filter(Boolean);
              rowTitle = cells.slice(0, 2).join(" · ") || txt;
            }
            const itemIdx = playlist.length;
            playlist.push({ sec, fid: linkFid, loomId: linkLoom, title: rowTitle, href, tr });
            a.removeAttribute("target");
            a.setAttribute("data-drive-href", href);
            a.setAttribute("href", "#");
            if (isMocPage && /觀看/.test(txt)) {
              a.textContent = "▶ 播放";
              a.classList.add("web-moc-play-btn");
            }
            a.addEventListener("click", (ev) => {
              ev.preventDefault();
              ev.stopPropagation();
              playByIndex(itemIdx);
            });
          }
        });
        if (playlist.length >= 2) {
          prevBtn.style.display = "";
          nextBtn.style.display = "";
          prevBtn.disabled = true;
          nextBtn.disabled = false;
        }
        toggleBtn.addEventListener("click", () => {
          if (isMocPage && activeIdx === -1 && playlist.length > 0 && !isOpen) {
            playByIndex(0);
          }
        }, true);

      })();

      // 建立 📑 文章大綱 (Outline，含個別折疊與全展開／全收合開關)
      const headings = Array.from(body.querySelectorAll("h1, h2, h3, h4"));
      if (headings.length === 0) {
        outlinePanel.style.display = "none";
        outlineBtn.style.display = "none";
      } else {
        const oHead = document.createElement("div");
        oHead.className = "web-outline-head";
        const oTitle = document.createElement("span");
        oTitle.textContent = `📑 大綱 (${headings.length})`;
        const allBtn = document.createElement("button");
        allBtn.className = "web-outline-all-btn";
        allBtn.textContent = "全收合";
        oHead.appendChild(oTitle);
        oHead.appendChild(allBtn);
        outlinePanel.appendChild(oHead);

        const nodes = headings.map((h, idx) => {
          const lvl = Math.min(4, Math.max(1, Number(h.tagName.slice(1)) || 1));
          h.id = `tos-sec-${idx}`;
          return { el: h, lvl, collapsed: false, itemEl: null, twistEl: null, hasChild: false };
        });
        for (let i = 0; i < nodes.length; i++) {
          if (i + 1 < nodes.length && nodes[i + 1].lvl > nodes[i].lvl) nodes[i].hasChild = true;
        }
        const minLvl = Math.min(...nodes.map((n) => n.lvl));
        const syncVisibility = () => {
          let hideBelow = Infinity;
          for (const n of nodes) {
            if (n.lvl <= hideBelow) hideBelow = Infinity;
            const hidden = n.lvl > hideBelow;
            n.itemEl.classList.toggle("is-hidden", hidden);
            if (!hidden && n.hasChild && n.collapsed) hideBelow = n.lvl;
            if (n.twistEl) n.twistEl.textContent = n.hasChild ? (n.collapsed ? "▸" : "▾") : "";
          }
          const anyExpanded = nodes.some((n) => n.hasChild && !n.collapsed);
          allBtn.textContent = anyExpanded ? "全收合" : "全展開";
        };
        allBtn.onclick = () => {
          const anyExpanded = nodes.some((n) => n.hasChild && !n.collapsed);
          const nextCollapsed = anyExpanded;
          for (const n of nodes) {
            if (n.hasChild && (nextCollapsed ? n.lvl >= minLvl : true)) n.collapsed = nextCollapsed;
          }
          syncVisibility();
        };

        nodes.forEach((n) => {
          const item = document.createElement("div");
          item.className = `web-outline-item lvl-${n.lvl}`;
          const twist = document.createElement("span");
          twist.className = "web-outline-twist";
          twist.textContent = n.hasChild ? "▾" : "";
          if (n.hasChild) {
            twist.onclick = (e) => {
              e.stopPropagation();
              n.collapsed = !n.collapsed;
              syncVisibility();
            };
          }
          const label = document.createElement("span");
          label.textContent = n.el.textContent.trim();
          item.appendChild(twist);
          item.appendChild(label);
          item.onclick = () => {
            outlinePanel.querySelectorAll(".web-outline-item").forEach((x) => x.classList.remove("is-active"));
            item.classList.add("is-active");
            n.el.scrollIntoView({ behavior: "smooth", block: "start" });
            outlinePanel.classList.remove("is-open");
          };
          n.itemEl = item;
          n.twistEl = twist;
          outlinePanel.appendChild(item);
        });
      }
    }

    body.querySelectorAll(".web-wikilink").forEach((a) => {
      a.onclick = () => {
        const target = a.getAttribute("data-wiki");
        resolveWiki(target);
      };
    });

    // 支援閱讀器內 - [ ] / - [x] 互動勾選並暫存於 localStorage overlay
    const taskCbs = body.querySelectorAll(".web-task-cb");
    if (taskCbs.length && ctx && typeof ctx.toggleTask === "function") {
      taskCbs.forEach((cb, idx) => {
        cb.onchange = () => ctx.toggleTask(file.path, idx, cb.checked);
      });
    }

    contentCol.appendChild(body);
    mainWrap.appendChild(outlinePanel);
    mainWrap.appendChild(contentCol);
    drawer.appendChild(head);
    drawer.appendChild(mainWrap);
    overlay.appendChild(drawer);
    document.body.appendChild(overlay);

    // 渲染 Mermaid 圖表
    const mNodes = body.querySelectorAll(".mermaid");
    if (mNodes.length && window.mermaid && typeof window.mermaid.run === "function") {
      try {
        window.mermaid.run({ nodes: mNodes });
      } catch (err) {
        console.warn("mermaid render error:", err);
      }
    }
  }

  // 6. 建立虛擬 App 與啟動主工作台
  window.ObsidianWebShim = { Plugin, ItemView, Notice, TFile, Modal, requestUrl };
  window.module = { exports: null };
  window.require = function (name) {
    if (name === "obsidian") return window.ObsidianWebShim;
    return {};
  };

  window.bootTradingOSWeb = async function (payload) {
    window.__TOS_RAW_CAL_SEED__ = Array.isArray(payload.rawCalSeed) ? payload.rawCalSeed : [];
    window.__TOS_VIDEO_GDRIVE_MAP__ = (payload && payload.videoGdriveMap) ? payload.videoGdriveMap : { byPath: {}, byName: {} };
    const baseFiles = payload.files || {};
    const assetBaseMap = payload.assets || {};
    let overlay = {};
    try {
      overlay = JSON.parse(localStorage.getItem("tos_web_overlay_v1") || "{}");
    } catch { overlay = {}; }

    const saveOverlay = () => {
      localStorage.setItem("tos_web_overlay_v1", JSON.stringify(overlay));
    };

    const getContent = (path) => {
      if (Object.prototype.hasOwnProperty.call(overlay, path)) return overlay[path];
      return baseFiles[path] ?? null;
    };

    const getAllPaths = () => {
      const set = new Set([...Object.keys(baseFiles), ...Object.keys(overlay)]);
      return Array.from(set).filter((p) => getContent(p) !== null && p.endsWith(".md"));
    };
    const toggleTask = (filePath, taskIdx, isChecked) => {
      const cur = getContent(filePath);
      if (cur == null) return;
      let count = 0;
      const updated = cur.replace(/^(\s*[-*]\s+\[)([ xX])(\]\s+)/gm, (full, pre, _mark, post) => {
        const hit = count === taskIdx;
        count++;
        if (!hit) return full;
        return `${pre}${isChecked ? "x" : " "}${post}`;
      });
      overlay[filePath] = updated;
      saveOverlay();
    };
    const saveNote = async (filePath, newText) => {
      overlay[filePath] = newText;
      saveOverlay();
      triggerCache();
      if (window.__TOS_VIEW__ && typeof window.__TOS_VIEW__.render === "function") {
        await window.__TOS_VIEW__.render(true);
      }
    };
    window.__TOS_DV_CTX__ = { getAllPaths, getContent, toggleTask, saveNote };

    const listeners = [];
    const triggerCache = () => listeners.forEach((fn) => { try { fn(); } catch {} });

    const getAllKnownPaths = () => {
      const set = new Set([...Object.keys(baseFiles), ...Object.keys(overlay)]);
      return Array.from(set).filter((p) => getContent(p) !== null && (p.endsWith(".md") || p.endsWith(".canvas")));
    };

    const resolveWiki = (target, fromBack = false) => {
      const clean = String(target || "").split("#")[0].replace(/\\+$/, "").trim();
      const paths = getAllKnownPaths();
      let match = paths.find((p) => p === clean || p === `${clean}.md`);
      if (!match) {
        const base = clean.split("/").pop().replace(/\.md$/i, "");
        match = paths.find((p) => {
          const fn = p.split("/").pop() || "";
          return fn === clean || fn.replace(/\.md$/i, "") === base;
        });
      }
      if (!match) {
        new Notice(`未打包該筆記或屬於隱私排除區：${clean}`);
        return;
      }
      const f = new TFile(match);
      openReaderDrawer(f, getContent(match), resolveWiki, assetBaseMap, fromBack);
    };

    const app = {
      vault: {
        getMarkdownFiles() {
          return getAllPaths().map((p) => new TFile(p));
        },
        getAbstractFileByPath(p) {
          const c = getContent(p);
          if (c === null) return null;
          const f = new TFile(p);
          if (p.toLowerCase().endsWith(".svg") && c.includes("<svg")) {
            f.content = c.replace(/<rect\b[^>]*data-export-bg=["']1["'][^>]*\/?>/gi, "");
          }
          return f;
        },
        async read(file) {
          return getContent(file.path) || "";
        },
        async create(p, content) {
          overlay[p] = content;
          saveOverlay();
          triggerCache();
          return new TFile(p);
        },
        async modify(file, content) {
          overlay[file.path] = content;
          saveOverlay();
          triggerCache();
        },
        adapter: {
          async exists(p) {
            return getContent(p) !== null;
          },
          async read(p) {
            const c = getContent(p);
            if (c === null) throw new Error(`File not found: ${p}`);
            return c;
          },
          async write(p, content) {
            overlay[p] = content;
            saveOverlay();
            triggerCache();
          },
          async mkdir() {},
        },
      },
      metadataCache: {
        getFileCache(file) {
          const c = getContent(file.path);
          if (c === null) return null;
          const { fm } = parseFrontmatter(c);
          return { frontmatter: fm };
        },
        on(_ev, cb) {
          listeners.push(cb);
          return cb;
        },
        offref(ref) {
          const idx = listeners.indexOf(ref);
          if (idx >= 0) listeners.splice(idx, 1);
        },
      },
      fileManager: {
        async processFrontMatter(file, updater) {
          const raw = getContent(file.path) || "";
          const { fm, body } = parseFrontmatter(raw);
          updater(fm);
          overlay[file.path] = dumpFrontmatter(fm, body);
          saveOverlay();
          triggerCache();
        },
      },
      workspace: {
        getLeaf() {
          return {
            async openFile(file) {
              const txt = getContent(file.path);
              if (txt === null) {
                new Notice(`無法開啟筆記：${file.path}`);
                return;
              }
              openReaderDrawer(file, txt, resolveWiki, assetBaseMap);
            },
          };
        },
        getLeavesOfType() { return []; },
        getActiveViewOfType() { return null; },
        revealLeaf() {},
        on(_ev, cb) { return cb; },
        off() {},
        offref() {},
      },
    };

    // 綁定頂部工具列按鈕
    const exportBtn = document.getElementById("web-export-btn");
    if (exportBtn) {
      exportBtn.onclick = () => {
        const blob = new Blob([JSON.stringify({ overlay, settings: JSON.parse(localStorage.getItem("tos_web_settings_v1") || "{}") }, null, 2)], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `trading-os-web-backup-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
      };
    }
    const resetBtn = document.getElementById("web-reset-btn");
    if (resetBtn) {
      resetBtn.onclick = () => {
        if (confirm("確定要清除此瀏覽器本機暫存的練習紀錄與課程已看標記嗎？")) {
          localStorage.removeItem("tos_web_overlay_v1");
          location.reload();
        }
      };
    }

    // 實例化並啟動原版 TradingOSWorkbenchPlugin
    window.__TOS_APP__ = app;
    const rawExp = window.module.exports;
    const PluginClass = (rawExp && typeof rawExp === "object" && rawExp.default) ? rawExp.default : rawExp;
    const plugin = new PluginClass(app, { id: "trading-os-workbench", name: "Trading OS Workbench" });
    await plugin.onload();
    const mainFactory =
      (plugin._viewFactories && (plugin._viewFactories["trading-os-workbench-view"] || Object.values(plugin._viewFactories)[0])) ||
      plugin._viewFactory;
    const view = mainFactory({ app });
    window.__TOS_VIEW__ = view;
    await view.onOpen();
  };
})();
