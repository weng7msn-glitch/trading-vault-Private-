/* eslint-disable */
const fs = require("fs");

const VIEW_TYPE_SRT = "tos-srt-quickfix-view";

const COMMON_FIXES = [
  ["艾倫嘉一倫", "艾倫交易倫"],
  ["嘉一倫", "交易倫"],
  ["動能迴流", "動能回流"],
  ["動能河流", "動能回流"],
  ["動能腿流", "動能回流"],
  ["評價保護", "平價保護"],
  ["銀盔筆", "盈虧比"],
  ["隱虧比", "盈虧比"],
  ["直順", "止損"],
  ["止瞬", "止損"],
  ["入場實況", "入場時框"],
  ["輸走點", "樞紐點"],
  ["稀稠", "吸籌"],
  ["吸酬", "吸籌"],
  ["圖標", "圖表"],
  ["巴仙", "%"],
  ["0.52", "0.5R"],
  ["YMA52", "EMA50"],
  ["YMA50", "EMA50"],
];

function parseSrt(raw) {
  const blocks = raw.replace(/\r\n/g, "\n").trim().split(/\n\s*\n/);
  const cues = [];
  const tsPat = /^(\d{2}:\d{2}:\d{2},\d{3})\s*-->\s*(\d{2}:\d{2}:\d{2},\d{3})(.*)$/;
  for (const b of blocks) {
    const lines = b.split("\n").map((l) => l.trimEnd()).filter((l) => l.trim() !== "");
    if (lines.length < 2) continue;
    let tsIdx = 0;
    if (/^\d+$/.test(lines[0].trim()) && lines.length >= 3) tsIdx = 1;
    const m = lines[tsIdx].match(tsPat);
    if (!m) continue;
    cues.push({
      start: m[1],
      end: m[2],
      extra: m[3] || "",
      text: lines.slice(tsIdx + 1).join("\n"),
    });
  }
  return cues;
}

function serializeSrt(cues) {
  return (
    cues
      .map((c, idx) => `${idx + 1}\n${c.start} --> ${c.end}${c.extra}\n${c.text.trim()}`)
      .join("\n\n") + "\n"
  );
}

function detectSrtFromActiveNote(app) {
  try {
    const file = app.workspace.getActiveFile();
    if (!file) return "";
    const cache = app.metadataCache.getFileCache(file);
    let url = cache?.frontmatter?.url || "";
    if (!url) {
      const leaves = app.workspace.getLeavesOfType("markdown");
      for (const lf of leaves) {
        if (lf.view?.file?.path === file.path) {
          const m = (lf.view.data || "").match(/file:\/\/\/([^\s\)\]]+\.(?:mp4|mkv|mov|srt))/i);
          if (m) {
            url = m[0];
            break;
          }
        }
      }
    }
    if (!url) return "";
    let p = decodeURIComponent(url).replace(/^file:\/\/\//i, "").replace(/\//g, "\\");
    if (/\.(mp4|mkv|mov)$/i.test(p)) {
      p = p.replace(/\.[^.]+$/, ".srt");
    }
    return fs.existsSync(p) ? p : "";
  } catch {
    return "";
  }
}

function initSrtQuickFix(plugin, obsidian) {
  const { ItemView, Notice } = obsidian;

  class SrtQuickFixView extends ItemView {
    constructor(leaf) {
      super(leaf);
      this.srtPath = "";
      this.cues = [];
      this.filterText = "";
      this.onlyLong = false;
      this.dirty = false;
    }

    getViewType() {
      return VIEW_TYPE_SRT;
    }

    getDisplayText() {
      return "字幕快修";
    }

    getIcon() {
      return "subtitles";
    }

    async onOpen() {
      const container = this.containerEl.children[1];
      container.empty();
      container.addClass("tos-srt-sidebar");

      // Header
      const header = container.createDiv({ cls: "tos-srt-header" });
      header.createEl("h4", { text: "🎬 SRT 字幕快修" });

      // File bar
      const fileBar = container.createDiv({ cls: "tos-srt-bar" });
      this.pathInput = fileBar.createEl("input", {
        type: "text",
        cls: "tos-srt-path-input",
        placeholder: ".srt 路徑...",
      });

      const btnRow = container.createDiv({ cls: "tos-srt-bar" });
      const syncNoteBtn = btnRow.createEl("button", { text: "📌 抓目前筆記" });
      syncNoteBtn.onclick = () => {
        const detected = detectSrtFromActiveNote(this.app);
        if (detected) {
          this.pathInput.value = detected;
          this.loadFile(detected);
        } else {
          new Notice("目前開啟的筆記未偵測到對應的本機 .srt 檔");
        }
      };

      const browseBtn = btnRow.createEl("button", { text: "📂 選檔" });
      browseBtn.onclick = async () => {
        try {
          const { remote } = require("electron");
          const dialog = remote?.dialog || require("@electron/remote")?.dialog;
          if (dialog) {
            const res = await dialog.showOpenDialog({
              title: "選擇 SRT 字幕檔",
              filters: [{ name: "SRT Subtitles", extensions: ["srt"] }],
              properties: ["openFile"],
            });
            if (!res.canceled && res.filePaths?.[0]) {
              this.pathInput.value = res.filePaths[0];
              this.loadFile(res.filePaths[0]);
            }
            return;
          }
        } catch {}
        new Notice("請直接貼上 .srt 完整路徑後按「載入」");
      };

      const loadBtn = btnRow.createEl("button", { text: "🔄 載入" });
      loadBtn.onclick = () => this.loadFile(this.pathInput.value.trim());

      this.saveBtn = btnRow.createEl("button", { text: "💾 儲存", cls: "mod-cta" });
      this.saveBtn.onclick = () => this.saveFile();

      // Search & Filter bar
      const toolBar = container.createDiv({ cls: "tos-srt-bar" });
      this.searchInput = toolBar.createEl("input", {
        type: "text",
        cls: "tos-srt-search",
        placeholder: "🔍 搜尋關鍵字...",
      });
      this.searchInput.oninput = () => {
        this.filterText = this.searchInput.value.trim().toLowerCase();
        this.renderList();
      };

      const filterRow = container.createDiv({ cls: "tos-srt-bar" });
      const longLabel = filterRow.createEl("label", { cls: "tos-srt-chk" });
      const longChk = longLabel.createEl("input", { type: "checkbox" });
      longLabel.appendText(" 只看>30字");
      longChk.onchange = () => {
        this.onlyLong = longChk.checked;
        this.renderList();
      };

      const autoFixBtn = filterRow.createEl("button", { text: "✨ 一鍵修錯字" });
      autoFixBtn.onclick = () => this.applyCommonFixes();

      // Find & Replace bar
      const replaceBar = container.createDiv({ cls: "tos-srt-bar" });
      const findIn = replaceBar.createEl("input", { type: "text", placeholder: "尋找...", cls: "tos-srt-rep" });
      const repIn = replaceBar.createEl("input", { type: "text", placeholder: "取代為...", cls: "tos-srt-rep" });
      const repBtn = replaceBar.createEl("button", { text: "🔁 取代" });
      repBtn.onclick = () => {
        const f = findIn.value;
        if (!f) return new Notice("請輸入要尋找的文字");
        let count = 0;
        for (const c of this.cues) {
          if (c.text.includes(f)) {
            c.text = c.text.split(f).join(repIn.value);
            count++;
          }
        }
        if (count > 0) {
          this.dirty = true;
          this.renderList();
          new Notice(`✅ 已取代 ${count} 條字幕中的「${f}」`);
        } else {
          new Notice(`找不到「${f}」`);
        }
      };

      this.statsEl = container.createDiv({ cls: "tos-srt-stats" });
      this.listEl = container.createDiv({ cls: "tos-srt-list" });

      const detected = detectSrtFromActiveNote(this.app);
      if (detected) {
        this.pathInput.value = detected;
        this.loadFile(detected);
      } else {
        this.statsEl.setText("請點「📌 抓目前筆記」或「📂 選檔」載入 .srt");
      }
    }

    loadFile(fp) {
      if (!fp || !fs.existsSync(fp)) {
        new Notice("❌ 找不到指定的 .srt 檔案");
        return;
      }
      try {
        const raw = fs.readFileSync(fp, "utf8");
        this.srtPath = fp;
        this.cues = parseSrt(raw);
        this.dirty = false;
        this.renderList();
        new Notice(`✅ 已載入 ${this.cues.length} 條字幕`);
      } catch (e) {
        new Notice(`❌ 讀取失敗: ${e.message}`);
      }
    }

    applyCommonFixes() {
      if (!this.cues.length) return;
      let hit = 0;
      for (const c of this.cues) {
        let t = c.text;
        for (const [src, dst] of COMMON_FIXES) {
          if (t.includes(src)) t = t.split(src).join(dst);
        }
        if (t !== c.text) {
          c.text = t;
          hit++;
        }
      }
      if (hit > 0) {
        this.dirty = true;
        this.renderList();
        new Notice(`✨ 已自動修正 ${hit} 條常見錯字（記得按儲存）`);
      } else {
        new Notice("👌 沒有偵測到預設清單內的錯字");
      }
    }

    saveFile() {
      if (!this.srtPath || !this.cues.length) return;
      try {
        const bak = this.srtPath + ".quickfix.bak";
        if (!fs.existsSync(bak)) {
          fs.copyFileSync(this.srtPath, bak);
        }
        fs.writeFileSync(this.srtPath, serializeSrt(this.cues), "utf8");
        this.dirty = false;
        this.renderList();
        new Notice(`💾 已儲存字幕（原檔已備份為 .quickfix.bak）`);
      } catch (e) {
        new Notice(`❌ 儲存失敗: ${e.message}`);
      }
    }

    renderList() {
      this.listEl.empty();
      const filtered = [];
      for (let i = 0; i < this.cues.length; i++) {
        const c = this.cues[i];
        const plain = c.text.replace(/\n/g, " ");
        if (this.onlyLong && plain.length <= 30) continue;
        if (this.filterText && !plain.toLowerCase().includes(this.filterText)) continue;
        filtered.push({ idx: i, cue: c });
      }
      const longCnt = this.cues.filter((c) => c.text.replace(/\n/g, " ").length > 30).length;
      this.statsEl.setText(
        `共 ${this.cues.length} 條 ｜ 顯示 ${filtered.length} 條 ｜ >30字: ${longCnt}` +
          (this.dirty ? " ｜ ⚠️未存" : "")
      );

      const maxShow = 250;
      for (const item of filtered.slice(0, maxShow)) {
        const row = this.listEl.createDiv({ cls: "tos-srt-row" });
        const meta = row.createDiv({ cls: "tos-srt-meta" });
        meta.createSpan({ text: `#${item.idx + 1}`, cls: "tos-srt-idx" });

        const sIn = meta.createEl("input", { type: "text", value: item.cue.start, cls: "tos-srt-ts" });
        meta.createSpan({ text: "→" });
        const eIn = meta.createEl("input", { type: "text", value: item.cue.end, cls: "tos-srt-ts" });
        sIn.onchange = () => {
          item.cue.start = sIn.value.trim();
          this.dirty = true;
        };
        eIn.onchange = () => {
          item.cue.end = eIn.value.trim();
          this.dirty = true;
        };

        const lenTag = meta.createSpan({
          text: `${item.cue.text.length}字`,
          cls: item.cue.text.length > 30 ? "tos-srt-len is-long" : "tos-srt-len",
        });

        const ta = row.createEl("textarea", { cls: "tos-srt-text" });
        ta.value = item.cue.text;
        ta.rows = Math.min(4, Math.max(1, item.cue.text.split("\n").length));
        ta.oninput = () => {
          item.cue.text = ta.value;
          this.dirty = true;
          lenTag.setText(`${ta.value.length}字`);
          lenTag.toggleClass("is-long", ta.value.length > 30);
        };
      }
      if (filtered.length > maxShow) {
        this.listEl.createDiv({
          cls: "tos-srt-more",
          text: `（僅顯示前 ${maxShow} 條，請用上方搜尋框縮小範圍）`,
        });
      }
    }

    async onClose() {
      this.containerEl.children[1]?.empty();
    }
  }

  plugin.registerView(VIEW_TYPE_SRT, (leaf) => new SrtQuickFixView(leaf));

  const activateRightView = async () => {
    const { workspace } = plugin.app;
    let leaf = workspace.getLeavesOfType(VIEW_TYPE_SRT)[0];
    if (!leaf) {
      leaf = workspace.getRightLeaf(false);
      await leaf.setViewState({ type: VIEW_TYPE_SRT, active: true });
    }
    workspace.revealLeaf(leaf);
  };

  if (typeof plugin.addRibbonIcon === "function") {
    plugin.addRibbonIcon("subtitles", "打開 SRT 字幕快修面板（右側欄）", activateRightView);
  }
  if (typeof plugin.addCommand === "function") {
    plugin.addCommand({
      id: "open-srt-quickfix-panel",
      name: "打開 SRT 字幕快修面板（右側欄）",
      callback: activateRightView,
    });
  }
}

module.exports = { initSrtQuickFix };
