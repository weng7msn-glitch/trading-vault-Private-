/* Trading OS Workbench v2.0 — Built with TypeScript + esbuild (Hearth-inspired Modular Architecture) */
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => TradingOSWorkbenchPlugin
});
module.exports = __toCommonJS(main_exports);
var Obsidian2 = __toESM(require("obsidian"));
var import_obsidian9 = require("obsidian");

// src/core/defaults.ts
var DEFAULT_PATHS = {
  hwDir: "02_\u5BE6\u6230\u7DF4\u529F\u8207\u4EA4\u6613\u5E33\u672C/3_\u770B\u5716\u4F5C\u696D_HW",
  pbDir: "02_\u5BE6\u6230\u7DF4\u529F\u8207\u4EA4\u6613\u5E33\u672C/4_A+\u5716\u5EAB_PB",
  tradeDir: "02_\u5BE6\u6230\u7DF4\u529F\u8207\u4EA4\u6613\u5E33\u672C/1_\u55AE\u7B46\u4EA4\u6613\u65E5\u8A8C",
  drcDir: "02_\u5BE6\u6230\u7DF4\u529F\u8207\u4EA4\u6613\u5E33\u672C/2_\u6BCF\u65E5\u6210\u7E3E\u55AE_DRC",
  templateDir: "02_\u5BE6\u6230\u7DF4\u529F\u8207\u4EA4\u6613\u5E33\u672C/\u6A21\u677F",
  configPath: "System/trading-os-config.json",
  homeMocPath: "01_\u6211\u7684\u4EA4\u6613\u61B2\u6CD5\u8207SOP/0_\u4EA4\u6613\u54E1\u7E3D\u63A7\u53F0.md",
  vaccineNotePath: "01_\u6211\u7684\u4EA4\u6613\u61B2\u6CD5\u8207SOP/2_\u8667\u640D\u75AB\u82D7\u5EAB(\u932F\u984C\u672C).md"
};
var DEFAULT_THEME = {
  style: "classic",
  accent: "emerald",
  density: "comfortable",
  radius: 12,
  showCommandBar: true,
  showPlaybookWidget: false,
  showArrangeTool: false
};
var DEFAULT_PLUGIN_SETTINGS = {
  symbol: "XAUUSD",
  balance: 1e4,
  riskPct: 1,
  slPips: 20,
  pipVal: 10,
  openOnStartup: false,
  replaceNewTab: false,
  wizardCompleted: true,
  theme: { ...DEFAULT_THEME },
  paths: { ...DEFAULT_PATHS }
};

// src/view/theme-engine.ts
var ACCENT_PALETTES = {
  emerald: {
    accent: "#10b981",
    titleDark: "#34d399",
    titleLight: "#047857",
    soft: "#6ee7b7",
    strong: "#059669",
    ink: "#047857",
    starBg: "#071311",
    starSticky: "rgba(7, 19, 17, 0.90)",
    starGlow: "rgba(16, 185, 129, 0.16)",
    starGrid: "rgba(52, 211, 153, 0.055)",
    starCardTop: "rgba(13, 32, 29, 0.94)",
    starCardBot: "rgba(9, 23, 21, 0.96)",
    starSubBg: "rgba(10, 27, 24, 0.90)",
    starBorder: "rgba(52, 211, 153, 0.22)",
    starBorderHover: "rgba(52, 211, 153, 0.42)",
    starInset: "rgba(110, 231, 183, 0.08)",
    starRuleFrom: "rgba(52, 211, 153, 0.42)",
    starRuleTo: "rgba(52, 211, 153, 0.04)",
    starBarGrad: "linear-gradient(90deg, #10b981, #14b8a6 58%, #38bdf8)",
    starBarGlow: "rgba(16, 185, 129, 0.38)",
    starLightBg: "#f2faf7",
    starLightSticky: "rgba(242, 250, 247, 0.92)",
    starLightGrid: "rgba(16, 185, 129, 0.06)",
    starLightBorder: "rgba(16, 185, 129, 0.20)",
    starLightSubBg: "rgba(246, 253, 250, 0.96)",
    starLightGlow: "rgba(16, 185, 129, 0.12)"
  },
  cyan: {
    accent: "#0ea5e9",
    titleDark: "#38bdf8",
    titleLight: "#0369a1",
    soft: "#7dd3fc",
    strong: "#0284c7",
    ink: "#0369a1",
    starBg: "#090f1d",
    starSticky: "rgba(9, 15, 29, 0.90)",
    starGlow: "rgba(56, 189, 248, 0.15)",
    starGrid: "rgba(148, 163, 184, 0.05)",
    starCardTop: "rgba(17, 26, 48, 0.94)",
    starCardBot: "rgba(12, 19, 36, 0.96)",
    starSubBg: "rgba(15, 23, 44, 0.90)",
    starBorder: "rgba(125, 162, 232, 0.22)",
    starBorderHover: "rgba(125, 196, 255, 0.40)",
    starInset: "rgba(165, 206, 255, 0.08)",
    starRuleFrom: "rgba(125, 174, 240, 0.40)",
    starRuleTo: "rgba(125, 174, 240, 0.04)",
    starBarGrad: "linear-gradient(90deg, #38bdf8, #6366f1 62%, #a855f7)",
    starBarGlow: "rgba(99, 102, 241, 0.38)",
    starLightBg: "#f3f6fc",
    starLightSticky: "rgba(243, 246, 252, 0.92)",
    starLightGrid: "rgba(59, 130, 246, 0.055)",
    starLightBorder: "rgba(59, 130, 246, 0.18)",
    starLightSubBg: "rgba(248, 250, 255, 0.96)",
    starLightGlow: "rgba(56, 189, 248, 0.12)"
  },
  amber: {
    accent: "#f59e0b",
    titleDark: "#fbbf24",
    titleLight: "#b45309",
    soft: "#fcd34d",
    strong: "#d97706",
    ink: "#b45309",
    starBg: "#141008",
    starSticky: "rgba(20, 16, 8, 0.90)",
    starGlow: "rgba(245, 158, 11, 0.16)",
    starGrid: "rgba(251, 191, 36, 0.05)",
    starCardTop: "rgba(33, 26, 14, 0.94)",
    starCardBot: "rgba(24, 18, 10, 0.96)",
    starSubBg: "rgba(28, 22, 12, 0.90)",
    starBorder: "rgba(251, 191, 36, 0.24)",
    starBorderHover: "rgba(252, 211, 77, 0.44)",
    starInset: "rgba(253, 230, 138, 0.08)",
    starRuleFrom: "rgba(251, 191, 36, 0.44)",
    starRuleTo: "rgba(251, 191, 36, 0.04)",
    starBarGrad: "linear-gradient(90deg, #f59e0b, #fb923c 58%, #f43f5e)",
    starBarGlow: "rgba(245, 158, 11, 0.36)",
    starLightBg: "#fcf9f2",
    starLightSticky: "rgba(252, 249, 242, 0.92)",
    starLightGrid: "rgba(217, 119, 6, 0.055)",
    starLightBorder: "rgba(217, 119, 6, 0.22)",
    starLightSubBg: "rgba(255, 252, 245, 0.96)",
    starLightGlow: "rgba(245, 158, 11, 0.12)"
  },
  violet: {
    accent: "#8b5cf6",
    titleDark: "#a78bfa",
    titleLight: "#6d28d9",
    soft: "#c4b5fd",
    strong: "#7c3aed",
    ink: "#6d28d9",
    starBg: "#0f0a1c",
    starSticky: "rgba(15, 10, 28, 0.90)",
    starGlow: "rgba(139, 92, 246, 0.18)",
    starGrid: "rgba(167, 139, 250, 0.055)",
    starCardTop: "rgba(26, 18, 46, 0.94)",
    starCardBot: "rgba(18, 12, 34, 0.96)",
    starSubBg: "rgba(22, 15, 40, 0.90)",
    starBorder: "rgba(167, 139, 250, 0.24)",
    starBorderHover: "rgba(196, 181, 253, 0.44)",
    starInset: "rgba(221, 214, 254, 0.08)",
    starRuleFrom: "rgba(167, 139, 250, 0.44)",
    starRuleTo: "rgba(167, 139, 250, 0.04)",
    starBarGrad: "linear-gradient(90deg, #a855f7, #8b5cf6 55%, #ec4899)",
    starBarGlow: "rgba(139, 92, 246, 0.40)",
    starLightBg: "#f7f4fc",
    starLightSticky: "rgba(247, 244, 252, 0.92)",
    starLightGrid: "rgba(124, 58, 237, 0.055)",
    starLightBorder: "rgba(124, 58, 237, 0.20)",
    starLightSubBg: "rgba(250, 248, 255, 0.96)",
    starLightGlow: "rgba(139, 92, 246, 0.12)"
  }
};
function normalizeTheme(theme) {
  return {
    // 取消磨砂皮膚：僅保留經典戰術 (classic) 與柔和星空 (m3)，舊設定若為 glass 自動安全回落 classic
    style: theme?.style === "m3" ? "m3" : DEFAULT_THEME.style,
    accent: theme?.accent === "cyan" || theme?.accent === "amber" || theme?.accent === "violet" ? theme.accent : DEFAULT_THEME.accent,
    density: theme?.density === "compact" || theme?.density === "spacious" ? theme.density : DEFAULT_THEME.density,
    radius: Number.isFinite(Number(theme?.radius)) ? Math.max(4, Math.min(22, Number(theme?.radius))) : DEFAULT_THEME.radius,
    showCommandBar: theme?.showCommandBar !== void 0 ? Boolean(theme.showCommandBar) : DEFAULT_THEME.showCommandBar,
    showPlaybookWidget: theme?.showPlaybookWidget !== void 0 ? Boolean(theme.showPlaybookWidget) : DEFAULT_THEME.showPlaybookWidget,
    showArrangeTool: theme?.showArrangeTool !== void 0 ? Boolean(theme.showArrangeTool) : DEFAULT_THEME.showArrangeTool
  };
}
function applyThemeToContainer(wrap, rawTheme) {
  const t = normalizeTheme(rawTheme);
  wrap.classList.remove("tos-skin-classic", "tos-skin-m3", "tos-skin-glass");
  wrap.classList.add(`tos-skin-${t.style}`);
  wrap.classList.remove("tos-density-compact", "tos-density-comfortable", "tos-density-spacious");
  wrap.classList.add(`tos-density-${t.density}`);
  const pal = ACCENT_PALETTES[t.accent] || ACCENT_PALETTES.emerald;
  wrap.style.setProperty("--tos-accent-green", pal.accent);
  wrap.style.setProperty("--tos-title-green", pal.titleDark);
  wrap.style.setProperty("--tos-title-green-light", pal.titleLight);
  wrap.style.setProperty("--tos-green-ink", pal.ink);
  wrap.style.setProperty("--tos-hover-border", pal.accent);
  if (t.style === "m3") {
    wrap.style.setProperty("--tos-title-color", pal.titleDark);
    wrap.style.setProperty("--tos-cyan", pal.titleDark);
    wrap.style.setProperty("--tos-cyan-soft", pal.soft);
    wrap.style.setProperty("--tos-cyan-strong", pal.strong);
    wrap.style.setProperty("--tos-cyan-ink", pal.ink);
  } else if (typeof wrap.style.removeProperty === "function") {
    wrap.style.removeProperty("--tos-title-color");
    wrap.style.removeProperty("--tos-cyan");
    wrap.style.removeProperty("--tos-cyan-soft");
    wrap.style.removeProperty("--tos-cyan-strong");
    wrap.style.removeProperty("--tos-cyan-ink");
  }
  wrap.style.setProperty("--tos-star-bg", pal.starBg);
  wrap.style.setProperty("--tos-star-sticky", pal.starSticky);
  wrap.style.setProperty("--tos-star-glow", pal.starGlow);
  wrap.style.setProperty("--tos-star-grid", pal.starGrid);
  wrap.style.setProperty("--tos-star-card-top", pal.starCardTop);
  wrap.style.setProperty("--tos-star-card-bot", pal.starCardBot);
  wrap.style.setProperty("--tos-star-sub-bg", pal.starSubBg);
  wrap.style.setProperty("--tos-star-border", pal.starBorder);
  wrap.style.setProperty("--tos-star-border-hover", pal.starBorderHover);
  wrap.style.setProperty("--tos-star-inset", pal.starInset);
  wrap.style.setProperty("--tos-star-rule-from", pal.starRuleFrom);
  wrap.style.setProperty("--tos-star-rule-to", pal.starRuleTo);
  wrap.style.setProperty("--tos-star-bar-grad", pal.starBarGrad);
  wrap.style.setProperty("--tos-star-bar-glow", pal.starBarGlow);
  wrap.style.setProperty("--tos-star-light-bg", pal.starLightBg);
  wrap.style.setProperty("--tos-star-light-sticky", pal.starLightSticky);
  wrap.style.setProperty("--tos-star-light-grid", pal.starLightGrid);
  wrap.style.setProperty("--tos-star-light-border", pal.starLightBorder);
  wrap.style.setProperty("--tos-star-light-sub-bg", pal.starLightSubBg);
  wrap.style.setProperty("--tos-star-light-glow", pal.starLightGlow);
  const r = t.radius;
  wrap.style.setProperty("--tos-radius-card", `${r}px`);
  wrap.style.setProperty("--tos-radius-block", `${Math.max(4, r - 2)}px`);
  wrap.style.setProperty("--tos-radius-item", `${Math.max(4, r - 4)}px`);
  return t;
}

// src/modals/settings-tab.ts
var Obsidian = __toESM(require("obsidian"));
var BaseSettingTab = Obsidian.PluginSettingTab || class {
};
var SettingCtor = Obsidian.Setting;
var TradingOSSettingTab = class extends BaseSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    __publicField(this, "plugin");
    this.plugin = plugin;
  }
  display() {
    const containerEl = this.containerEl;
    if (!containerEl || !SettingCtor) return;
    containerEl.empty();
    const s = this.plugin.settings;
    if (!s.theme) s.theme = { ...DEFAULT_THEME };
    if (!s.paths) s.paths = { ...DEFAULT_PATHS };
    const saveAndRefresh = async () => {
      await this.plugin.saveSettings(s);
      this.plugin.refreshOpenViews(false);
    };
    containerEl.createEl("h2", { text: "\u2694\uFE0F Trading OS Workbench \u8A2D\u5B9A" });
    containerEl.createEl("h3", { text: "\u{1F3E0} \u555F\u52D5\u8207\u5DE5\u4F5C\u5340\u6574\u5408" });
    new SettingCtor(containerEl).setName("啟用 SRT 字幕快修面板").setDesc("開啟後於左側欄顯示字幕快修按鈕並支援邊看影片邊改字；關閉則隱藏按鈕與面板。").addToggle(
      (t) => t.setValue(s.enableSubtitleEditor !== false).onChange(async (v) => {
        s.enableSubtitleEditor = v;
        if (this.plugin._subtitleRibbonEl) {
          this.plugin._subtitleRibbonEl.style.display = v ? "" : "none";
        }
        if (!v) {
          this.plugin.app.workspace.detachLeavesOfType?.(VIEW_TYPE_SUBTITLE_EDITOR);
        }
        await saveAndRefresh();
      })
    );
    new SettingCtor(containerEl).setName("\u555F\u52D5 Obsidian \u6642\u81EA\u52D5\u958B\u555F\u5DE5\u4F5C\u53F0").setDesc("\u958B\u555F Vault \u5B8C\u6210\u8F09\u5165\u5F8C\uFF0C\u81EA\u52D5\u986F\u793A Trading OS \u5DE5\u4F5C\u53F0\u4F5C\u70BA\u9996\u9801\u3002").addToggle(
      (t) => t.setValue(Boolean(s.openOnStartup)).onChange(async (v) => {
        s.openOnStartup = v;
        await saveAndRefresh();
      })
    );
    new SettingCtor(containerEl).setName("\u53D6\u4EE3\u7A7A\u767D\u65B0\u5206\u9801").setDesc("\u958B\u555F\u7A7A\u767D\u65B0\u5206\u9801\uFF08Ctrl+T\uFF09\u6642\u81EA\u52D5\u8F09\u5165 Trading OS \u5DE5\u4F5C\u53F0\u3002").addToggle(
      (t) => t.setValue(Boolean(s.replaceNewTab)).onChange(async (v) => {
        s.replaceNewTab = v;
        await saveAndRefresh();
      })
    );
    new SettingCtor(containerEl).setName("\u{1F680} \u91CD\u65B0\u57F7\u884C\u5B89\u88DD\u8207\u5206\u4EAB\u7CBE\u9748").setDesc("3 \u6B65\u9A5F\u5F15\u5C0E\u8A2D\u5B9A Vault \u8DEF\u5F91\u3001\u4EA4\u6613\u65E5\u57FA\u6E96\u6642\u5340\u8207\u5916\u89C0\u76AE\u819A\uFF08\u9069\u5408\u65B0 Vault \u6216\u5206\u4EAB\u90E8\u7F72\uFF09\u3002").addButton(
      (b) => b.setButtonText("\u555F\u52D5\u5B89\u88DD\u7CBE\u9748").setCta().onClick(() => {
        this.plugin.openSetupWizard();
      })
    );
    containerEl.createEl("h3", { text: "\u{1F3A8} \u5916\u89C0\u76AE\u819A\u8207\u4E92\u52D5\u5143\u4EF6" });
    new SettingCtor(containerEl).setName("\u8996\u89BA\u76AE\u819A").setDesc("\u5728\u7D93\u5178\u6230\u8853\u8207\u67D4\u548C\u661F\u7A7A\uFF08\u6DF1\u8272\u5FAE\u7DB2\u683C\u3001\u51B7\u5149\u5EF6\u4F38\u7709\u7DDA\u3001\u5168\u8272\u7CFB\u806F\u52D5\uFF09\u9593\u5207\u63DB\uFF0C\u5373\u6642\u751F\u6548\u3002").addDropdown(
      (d) => d.addOption("classic", "\u2694\uFE0F \u7D93\u5178\u6230\u8853\uFF08\u9810\u8A2D\uFF09").addOption("m3", "\u{1F30C} \u67D4\u548C\u661F\u7A7A\uFF08\u5168\u8272\u7CFB\u806F\u52D5\uFF09").setValue(s.theme.style === "m3" ? "m3" : "classic").onChange(async (v) => {
        s.theme.style = v;
        await saveAndRefresh();
      })
    );
    new SettingCtor(containerEl).setName("\u4E3B\u984C\u8272\u7CFB\uFF08Accent\uFF09").setDesc("\u5207\u63DB\u4E3B\u8272\u6642\uFF0C\u67D4\u548C\u661F\u7A7A\u80CC\u666F\u3001\u5361\u9762\u5C64\u6B21\u3001\u51B7\u5149\u908A\u6846\u3001\u7709\u7DDA\u8207\u9032\u5EA6\u689D\u6703\u5168\u8272\u7CFB\u540C\u6B65\u806F\u52D5\u3002").addDropdown(
      (d) => d.addOption("emerald", "\u{1F7E2} \u7FE0\u7DA0\uFF08\u9810\u8A2D\uFF09").addOption("cyan", "\u{1F535} \u9752\u85CD").addOption("amber", "\u{1F7E1} \u7425\u73C0\u91D1").addOption("violet", "\u{1F7E3} \u7D2B\u7F85\u862D").setValue(s.theme.accent || "emerald").onChange(async (v) => {
        s.theme.accent = v;
        await saveAndRefresh();
      })
    );
    new SettingCtor(containerEl).setName("\u7248\u9762\u7DCA\u6E4A\u5EA6").setDesc("\u4F9D\u87A2\u5E55\u5C3A\u5BF8\u5FAE\u8ABF\u5361\u7247\u5167\u8DDD\u8207\u5143\u7D20\u9593\u8DDD\u3002").addDropdown(
      (d) => d.addOption("compact", "\u7DCA\u6E4A\uFF08\u7B46\u96FB\uFF0F\u5206\u5C4F\uFF09").addOption("comfortable", "\u6A19\u6E96\uFF08\u9810\u8A2D\uFF09").addOption("spacious", "\u5BEC\u655E\uFF08\u5927\u87A2\u5E55\uFF09").setValue(s.theme.density || "comfortable").onChange(async (v) => {
        s.theme.density = v;
        await saveAndRefresh();
      })
    );
    new SettingCtor(containerEl).setName("\u5361\u7247\u5713\u89D2\uFF08px\uFF09").setDesc(`\u76EE\u524D\uFF1A${s.theme.radius ?? 12} px\uFF08\u7BC4\u570D 4\uFF5E22 px\uFF09`).addSlider(
      (sl) => sl.setLimits(4, 22, 2).setValue(Number(s.theme.radius ?? 12)).setDynamicTooltip().onChange(async (v) => {
        s.theme.radius = v;
        await saveAndRefresh();
      })
    );
    new SettingCtor(containerEl).setName("\u26A1 \u986F\u793A\u9802\u90E8\u5168\u57DF\u5FEB\u641C\u8207 `>` \u6307\u4EE4\u5217").setDesc("\u652F\u63F4\u6A21\u7CCA\u641C\u7B46\u8A18\u3001#\u932F_ \u9055\u7D00\u6A19\u7C64\u3001symbol:XAUUSD \u8207 > \u5FEB\u901F\u57F7\u884C\u5DE5\u4F5C\u53F0\u52D5\u4F5C\u3002").addToggle(
      (t) => t.setValue(s.theme.showCommandBar !== false).onChange(async (v) => {
        s.theme.showCommandBar = v;
        await saveAndRefresh();
      })
    );
    new SettingCtor(containerEl).setName("\u{1F39B}\uFE0F \u986F\u793A\u9802\u90E8\u300C\u7DE8\u6392\u5DE5\u4F5C\u5BA4\u300D\u6309\u9215").setDesc("\u5E73\u6642\u96B1\u85CF\u4EE5\u4FDD\u6301\u9802\u90E8\u7C21\u6F54\uFF1B\u9700\u8981\u62D6\u66F3\u5361\u7247\u3001\u65B0\u589E\u81EA\u8A02\u6A21\u7D44\u6216\u63DB\u8272\u7968\u6642\u518D\u958B\u555F\u3002").addToggle(
      (t) => t.setValue(Boolean(s.theme.showArrangeTool)).onChange(async (v) => {
        s.theme.showArrangeTool = v;
        await saveAndRefresh();
      })
    );
    new SettingCtor(containerEl).setName("\u{1F5BC}\uFE0F \u4ECA\u65E5\u4F5C\u6230\u986F\u793A\u300CA+ \u6BCF\u65E5\u8996\u89BA\u9328\u5B9A\u8F2A\u64AD\u5361\u300D").setDesc("\u81EA\u52D5\u8F2A\u64AD\u4F60 A+ \u5716\u5EAB (PB) \u7B46\u8A18\u4E2D\u7684\u622A\u5716\uFF0C\u76E4\u524D\u5F37\u5316\u9AD8\u8CEA\u91CF\u5F62\u614B\u8A18\u61B6\u3002").addToggle(
      (t) => t.setValue(Boolean(s.theme.showPlaybookWidget)).onChange(async (v) => {
        s.theme.showPlaybookWidget = v;
        await saveAndRefresh();
      })
    );
    containerEl.createEl("h3", { text: "\u{1F4C1} Vault \u8CC7\u6599\u593E\u8207\u6A94\u6848\u8DEF\u5F91\uFF08\u5206\u4EAB\u89E3\u8026\uFF09" });
    const pathDefs = [
      ["tradeDir", "\u55AE\u7B46\u4EA4\u6613\u65E5\u8A8C\u8CC7\u6599\u593E", DEFAULT_PATHS.tradeDir],
      ["drcDir", "\u6BCF\u65E5\u6210\u7E3E\u55AE (DRC) \u8CC7\u6599\u593E", DEFAULT_PATHS.drcDir],
      ["hwDir", "\u770B\u5716\u4F5C\u696D (HW) \u8CC7\u6599\u593E", DEFAULT_PATHS.hwDir],
      ["pbDir", "A+ \u5716\u5EAB (PB) \u8CC7\u6599\u593E", DEFAULT_PATHS.pbDir],
      ["templateDir", "\u4EA4\u6613\u5361\u7247\u6A21\u677F\u8CC7\u6599\u593E", DEFAULT_PATHS.templateDir],
      ["configPath", "\u5DE5\u4F5C\u53F0\u8A2D\u5B9A\u6A94 JSON \u8DEF\u5F91", DEFAULT_PATHS.configPath],
      ["homeMocPath", "\u5716\u66F8\u9928\u7E3D\u76EE\u9304 MOC \u8DEF\u5F91", DEFAULT_PATHS.homeMocPath],
      ["vaccineNotePath", "\u8667\u640D\u75AB\u82D7\u5EAB\u7B46\u8A18\u8DEF\u5F91", DEFAULT_PATHS.vaccineNotePath]
    ];
    for (const [key, name, ph] of pathDefs) {
      new SettingCtor(containerEl).setName(name).addText(
        (tx) => tx.setPlaceholder(ph).setValue(s.paths[key] || ph).onChange(async (v) => {
          s.paths[key] = v.trim() || ph;
          await this.plugin.saveSettings(s);
          this.plugin.refreshOpenViews(true);
        })
      );
    }
    new SettingCtor(containerEl).setName("\u6062\u5FA9\u5168\u90E8\u9810\u8A2D\u8DEF\u5F91").setDesc("\u5C07\u4E0A\u8FF0\u8CC7\u6599\u593E\u8DEF\u5F91\u91CD\u8A2D\u56DE Trading Vault \u9810\u8A2D\u503C\u3002").addButton(
      (b) => b.setButtonText("\u21BA \u6062\u5FA9\u9810\u8A2D\u8DEF\u5F91").onClick(async () => {
        s.paths = { ...DEFAULT_PATHS };
        await this.plugin.saveSettings(s);
        this.plugin.refreshOpenViews(true);
        this.display();
      })
    );
  }
};

// src/modals/setup-wizard.ts
var import_obsidian = require("obsidian");
var SetupWizardModal = class extends import_obsidian.Modal {
  constructor(deps) {
    super(deps.app);
    __publicField(this, "deps");
    __publicField(this, "step", 1);
    __publicField(this, "paths");
    __publicField(this, "style");
    __publicField(this, "accent");
    __publicField(this, "showCommandBar");
    __publicField(this, "showPlaybookWidget");
    __publicField(this, "dayCutoffMode");
    __publicField(this, "createMissingDirs", true);
    this.deps = deps;
    this.paths = Object.assign({}, DEFAULT_PATHS, deps.currentPaths || {});
    this.style = deps.currentTheme?.style || DEFAULT_THEME.style;
    this.accent = deps.currentTheme?.accent || DEFAULT_THEME.accent;
    this.showCommandBar = deps.currentTheme?.showCommandBar ?? true;
    this.showPlaybookWidget = deps.currentTheme?.showPlaybookWidget ?? false;
    this.dayCutoffMode = deps.currentCutoff || "ny17";
  }
  onOpen() {
    this.renderStep();
  }
  renderStep() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass("tos-wizard");
    contentEl.createEl("h2", { text: "\u{1F680} Trading OS \u5DE5\u4F5C\u53F0\u5B89\u88DD\u7CBE\u9748" });
    const stepper = contentEl.createDiv({ cls: "tos-wizard-steps" });
    for (const [n, label] of [
      [1, "1. Vault \u8DEF\u5F91\u5075\u6E2C"],
      [2, "2. \u6642\u5340\u8207\u5916\u89C0\u76AE\u819A"],
      [3, "3. \u9810\u89BD\u4E26\u5957\u7528"]
    ]) {
      stepper.createSpan({
        cls: `tos-wizard-step${this.step === n ? " active" : this.step > n ? " done" : ""}`,
        text: label
      });
    }
    const body = contentEl.createDiv({ cls: "tos-wizard-body" });
    if (this.step === 1) {
      body.createDiv({
        cls: "tos-editor-hint",
        text: "\u8A2D\u5B9A\u672C Vault \u5B58\u653E\u4EA4\u6613\u65E5\u8A8C\u3001DRC\u3001\u756B\u5716\u4F5C\u696D\u8207 A+ \u5716\u5EAB\u7684\u8CC7\u6599\u593E\u8DEF\u5F91\uFF08\u5206\u4EAB\u7D66\u4E0D\u540C Vault \u6642\u53EF\u81EA\u7531\u4FEE\u6539\uFF0C\u4E0D\u5BEB\u6B7B\u7D50\u69CB\uFF09\u3002"
      });
      const fields = [
        ["tradeDir", "\u55AE\u7B46\u4EA4\u6613\u65E5\u8A8C\u8CC7\u6599\u593E"],
        ["drcDir", "\u6BCF\u65E5\u6210\u7E3E\u55AE DRC \u8CC7\u6599\u593E"],
        ["hwDir", "\u756B\u5716\u4F5C\u696D HW \u8CC7\u6599\u593E"],
        ["pbDir", "A+ \u5716\u5EAB PB \u8CC7\u6599\u593E"],
        ["templateDir", "\u4EA4\u6613\u6A21\u677F\u8CC7\u6599\u593E"],
        ["configPath", "\u5DE5\u4F5C\u53F0\u8A2D\u5B9A\u6A94 JSON \u8DEF\u5F91"]
      ];
      for (const [k, lbl] of fields) {
        const fd = body.createDiv({ cls: "tos-field" });
        const exists = Boolean(this.app.vault.getAbstractFileByPath(this.paths[k]));
        const hdr = fd.createDiv({ cls: "tos-field-hdr" });
        hdr.createSpan({ text: lbl });
        hdr.createSpan({ cls: `tos-badge ${exists ? "good" : "neutral"}`, text: exists ? "\u2705 \u5DF2\u5075\u6E2C" : "\u{1F4C1} \u5F85\u5EFA\u7ACB" });
        const inp = fd.createEl("input", { type: "text" });
        inp.value = this.paths[k] || "";
        inp.oninput = () => {
          this.paths[k] = inp.value.trim();
        };
      }
      const mkLbl = body.createEl("label", { cls: "tos-check" });
      const mkCb = mkLbl.createEl("input", { type: "checkbox" });
      mkCb.checked = this.createMissingDirs;
      mkCb.onchange = () => {
        this.createMissingDirs = mkCb.checked;
      };
      mkLbl.createSpan({ text: "\u5957\u7528\u6642\u81EA\u52D5\u5EFA\u7ACB\u4E0A\u8FF0\u5C1A\u672A\u5B58\u5728\u7684\u8CC7\u6599\u593E" });
    } else if (this.step === 2) {
      const tzFd = body.createDiv({ cls: "tos-field" });
      tzFd.createSpan({ text: "\u{1F552} \u4EA4\u6613\u65E5\u57FA\u6E96\u6642\u5340" });
      const tzSel = tzFd.createEl("select", { cls: "tos-select" });
      for (const [v, t] of [
        ["ny17", "\u7D10\u7D04\u4EA4\u6613\u65E5\uFF08NY 17:00 \u63DB\u65E5\uFF5C\u63A8\u85A6\uFF0C\u5C0D\u9F4A TradingView / FX365 \u65E5\u7DDA\uFF09"],
        ["taipei", "\u53F0\u5317\u81EA\u7136\u65E5\uFF0800:00 \u63DB\u65E5\uFF5CGMT+8 \u672C\u5730\u6642\u9593\uFF09"]
      ]) {
        const o = tzSel.createEl("option", { value: v, text: t });
        if (this.dayCutoffMode === v) o.selected = true;
      }
      tzSel.onchange = () => {
        this.dayCutoffMode = tzSel.value;
      };
      const skinFd = body.createDiv({ cls: "tos-field" });
      skinFd.createSpan({ text: "\u{1F3A8} \u5916\u89C0\u76AE\u819A" });
      const skinGrid = skinFd.createDiv({ cls: "tos-wizard-cards tos-wizard-cards-2" });
      for (const sk of [
        { id: "classic", title: "\u2694\uFE0F \u7D93\u5178\u6230\u8853", desc: "\u9AD8\u5C0D\u6BD4\u4FD0\u843D\u908A\u6846\u3001\u5C08\u696D\u7D42\u7AEF\u98A8\u683C" },
        { id: "m3", title: "\u{1F30C} \u67D4\u548C\u661F\u7A7A", desc: "\u6DF1\u8272\u5FAE\u7DB2\u683C\u3001\u51B7\u5149\u5EF6\u4F38\u7709\u7DDA\u3001\u56DB\u8272\u7CFB\u5168\u540C\u6B65" }
      ]) {
        const c = skinGrid.createDiv({ cls: `tos-wizard-pick${this.style === sk.id ? " active" : ""}` });
        c.createDiv({ cls: "tos-wizard-pick-title", text: sk.title });
        c.createDiv({ cls: "tos-wizard-pick-desc", text: sk.desc });
        c.onclick = () => {
          this.style = sk.id;
          this.renderStep();
        };
      }
      const accFd = body.createDiv({ cls: "tos-field" });
      accFd.createSpan({ text: "\u2728 \u4E3B\u984C\u5F37\u8ABF\u8272\uFF08Accent\uFF09" });
      const accRow = accFd.createDiv({ cls: "tos-row" });
      for (const ac of [
        { id: "emerald", label: "\u{1F7E2} \u7FE0\u7DA0\uFF08\u9810\u8A2D\uFF09" },
        { id: "cyan", label: "\u{1F535} \u9752\u85CD" },
        { id: "amber", label: "\u{1F7E1} \u7425\u73C0\u91D1" },
        { id: "violet", label: "\u{1F7E3} \u7D2B\u7F85\u862D" }
      ]) {
        const b = accRow.createEl("button", {
          cls: `tos-filter-pill${this.accent === ac.id ? " active" : ""}`,
          text: ac.label
        });
        b.onclick = () => {
          this.accent = ac.id;
          this.renderStep();
        };
      }
      const cmdLbl = body.createEl("label", { cls: "tos-check" });
      const cmdCb = cmdLbl.createEl("input", { type: "checkbox" });
      cmdCb.checked = this.showCommandBar;
      cmdCb.onchange = () => {
        this.showCommandBar = cmdCb.checked;
      };
      cmdLbl.createSpan({ text: "\u26A1 \u986F\u793A\u9802\u90E8\u5168\u57DF\u5FEB\u641C\u8207 `>` \u6307\u4EE4\u5217" });
      const pbLbl = body.createEl("label", { cls: "tos-check" });
      const pbCb = pbLbl.createEl("input", { type: "checkbox" });
      pbCb.checked = this.showPlaybookWidget;
      pbCb.onchange = () => {
        this.showPlaybookWidget = pbCb.checked;
      };
      pbLbl.createSpan({ text: "\u{1F5BC}\uFE0F \u5728\u4ECA\u65E5\u4F5C\u6230\u555F\u7528\u300CA+ \u6BCF\u65E5\u8996\u89BA\u9328\u5B9A\u8F2A\u64AD\u5361\u300D" });
    } else {
      body.createDiv({
        cls: "tos-alert-box ok",
        text: "\u2705 \u8A2D\u5B9A\u5DF2\u5C31\u7DD2\uFF01\u6309\u4E0B\u300C\u5957\u7528\u4E26\u555F\u52D5\u5DE5\u4F5C\u53F0\u300D\u624D\u6703\u5BEB\u5165\u8A2D\u5B9A\uFF0C\u7D55\u4E0D\u52D5\u5230\u4EFB\u4F55\u65E2\u6709\u4EA4\u6613\u7B46\u8A18\u3002"
      });
      const summary = body.createDiv({ cls: "tos-wizard-summary" });
      const rows = [
        ["\u4EA4\u6613\u65E5\u8A8C\u8DEF\u5F91", this.paths.tradeDir],
        ["DRC \u8DEF\u5F91", this.paths.drcDir],
        ["\u756B\u5716 / A+ \u8DEF\u5F91", `${this.paths.hwDir} \uFF5C ${this.paths.pbDir}`],
        ["\u8A2D\u5B9A\u6A94 JSON", this.paths.configPath],
        ["\u4EA4\u6613\u65E5\u57FA\u6E96", this.dayCutoffMode === "ny17" ? "\u7D10\u7D04\u4EA4\u6613\u65E5 (NY 17:00)" : "\u53F0\u5317\u81EA\u7136\u65E5 (00:00)"],
        ["\u5916\u89C0\u76AE\u819A / \u4E3B\u8272", `${this.style} / ${this.accent}`],
        ["\u4E92\u52D5\u5143\u4EF6", `\u5FEB\u641C\u5217\uFF1A${this.showCommandBar ? "\u958B" : "\u95DC"} \uFF5C A+ \u8F2A\u64AD\uFF1A${this.showPlaybookWidget ? "\u958B" : "\u95DC"}`]
      ];
      for (const [k, v] of rows) {
        const r = summary.createDiv({ cls: "tos-spec-item" });
        r.createSpan({ cls: "tos-spec-k", text: k });
        r.createSpan({ cls: "tos-spec-v", text: v });
      }
    }
    const foot = contentEl.createDiv({ cls: "tos-row tos-modal-actions" });
    if (this.step > 1) {
      const back = foot.createEl("button", { text: "\u2190 \u4E0A\u4E00\u6B65" });
      back.onclick = () => {
        this.step -= 1;
        this.renderStep();
      };
    }
    const cancel = foot.createEl("button", { text: "\u53D6\u6D88" });
    cancel.onclick = () => this.close();
    if (this.step < 3) {
      const next = foot.createEl("button", { cls: "mod-cta", text: "\u4E0B\u4E00\u6B65 \u2192" });
      next.onclick = () => {
        this.step += 1;
        this.renderStep();
      };
    } else {
      const apply = foot.createEl("button", { cls: "mod-cta", text: "\u{1F680} \u5957\u7528\u4E26\u555F\u52D5\u5DE5\u4F5C\u53F0" });
      apply.onclick = async () => {
        await this.deps.onApply({
          paths: this.paths,
          themePatch: {
            style: this.style,
            accent: this.accent,
            showCommandBar: this.showCommandBar,
            showPlaybookWidget: this.showPlaybookWidget
          },
          dayCutoffMode: this.dayCutoffMode,
          createMissingDirs: this.createMissingDirs
        });
        new import_obsidian.Notice("\u{1F389} Trading OS \u8A2D\u5B9A\u5DF2\u5957\u7528\u5B8C\u6210\uFF01");
        this.close();
      };
    }
  }
};

// src/workbench-runtime.ts
var import_obsidian8 = require("obsidian");

// src/core/layout.ts
var TAB_CARD_REGISTRY = {
  ops: [
    { id: "ops_gate", label: "\u{1F6A6} \u76E4\u4E2D\u958B\u5009\u9598\u9580", titleKey: "card_gate", defaultSpan: "1/3", editorSection: "ops_gate" },
    { id: "ops_sizer", label: "\u{1F9EE} \u624B\u6578\u8A66\u7B97", titleKey: "card_sizer", defaultSpan: "1/3", editorSection: "ops_sizer" },
    {
      id: "ops_drc",
      label: "\u{1F319} \u4ECA\u65E5 DRC \u7D50\u7B97",
      titleKey: "card_drc",
      defaultSpan: "1/3",
      editorSection: "display_only",
      sourceHint: "\u81EA\u52D5\u5C0D\u61C9\u4ECA\u65E5 DRC \u7B46\u8A18\uFF08\u65E5\u671F\u8DDF\u96A8\u300C\u{1F552} \u7D10\u7D04\u57FA\u6E96\u6642\u5340\u8207 Killzones\u300D\u6240\u8A2D\u4E4B\u4EA4\u6613\u65E5\u63DB\u65E5\u57FA\u6E96\uFF09\u3002"
    },
    { id: "ops_rx", label: "\u{1F489} \u75AB\u82D7\u8655\u65B9", titleKey: "card_ops_rx", defaultSpan: "2/3", editorSection: "ops_vaccines" },
    {
      id: "ops_viol",
      label: "\u{1F6A8} \u8FD1\u671F\u9055\u7D00\u6B21\u6578",
      titleKey: "card_ops_viol",
      defaultSpan: "1/3",
      editorSection: "display_only",
      sourceHint: "\u81EA\u52D5\u6383\u63CF\u4EA4\u6613\u55AE\u4E2D\u7684\u9055\u7D00\u6A19\u8A18\u8207\u6B21\u6578\u7D71\u8A08\uFF1B\u5982\u9700\u589E\u522A\u76E3\u63A7\u4E4B #\u932F_ \u6A19\u7C64\uFF0C\u8ACB\u65BC\u300C\u{1F489} \u75AB\u82D7\u8655\u65B9\u300D\u5361\u7247\u7DE8\u8F2F\u3002"
    },
    {
      id: "ops_playbook",
      label: "\u{1F5BC}\uFE0F A+ \u6BCF\u65E5\u8996\u89BA\u9328\u5B9A",
      titleKey: "card_ops_playbook",
      defaultSpan: "full",
      editorSection: "ops_playbook",
      sourceHint: "\u81EA\u52D5\u6383\u63CF A+ \u5716\u5EAB (PB) \u8CC7\u6599\u593E\u5167\u7B46\u8A18\u622A\u5716\u6BCF\u65E5\u8F2A\u64AD\uFF08\u8DEF\u5F91\u53EF\u65BC\u5B89\u88DD\u7CBE\u9748\u6216\u8A2D\u5B9A\u5206\u9801\u4FEE\u6539\uFF09\u3002"
    }
  ],
  intel: [
    {
      id: "intel_ctrl",
      label: "\u{1F4E1} Allen \u6BCF\u65E5\u5373\u6642\u4F5C\u6230\u8CC7\u8A0A",
      titleKey: "card_intel_ctrl",
      defaultSpan: "1/2",
      editorSection: "display_only",
      sourceHint: "\u5373\u6642\u986F\u793A\u540C\u6B65\u6642\u9593\u3001\u4E00\u9375\u8907\u88FD\u76E4\u524D\u7C21\u5831\u8207\u7576\u9031\u4F5C\u6230\u63D0\u9192\uFF08\u7121\u9808\u984D\u5916\u586B\u5BEB\u6B04\u4F4D\uFF09\u3002"
    },
    {
      id: "intel_tz",
      label: "\u{1F552} \u7D10\u7D04\u57FA\u6E96\u6642\u5340\u3001Killzones",
      titleKey: "card_intel_tz",
      defaultSpan: "1/2",
      editorSection: "intel_tz",
      sourceHint: "Killzones \u4F9D\u7D10\u7D04\u5B98\u65B9\u590F\uFF0F\u51AC\u4EE4\u81EA\u52D5\u8A08\u7B97\uFF1B\u4E0B\u65B9\u63DB\u65E5\u57FA\u6E96\u540C\u6B65\u986F\u793A\u65BC\u672C\u5361\u5FBD\u7AE0\u4E26\u806F\u52D5\u4ECA\u65E5 DRC \u8207\u4EA4\u6613\u65E5\u66C6\u3002"
    },
    {
      id: "intel_cal",
      label: "\u{1F4C5} \u6838\u5FC3\u6578\u64DA\u907F\u96F7\u65E5\u66C6",
      titleKey: "card_intel_cal",
      defaultSpan: "full",
      editorSection: "display_only",
      sourceHint: "\u5373\u6642\u540C\u6B65 TradingView \u7D93\u6FDF\u65E5\u66C6\uFF08\u542B\u516C\u5E03\u503C\uFF09\u8207 ForexFactory \u5099\u63F4\u6E90\uFF0C\u81EA\u52D5\u904E\u6FFE USD/EUR/GBP/JPY\u3002"
    },
    {
      id: "intel_mkt",
      label: "\u{1F4CA} 6 \u5927\u54C1\u7A2E\u7D50\u69CB\u4F4D",
      titleKey: "card_intel_mkt",
      defaultSpan: "full",
      editorSection: "display_only",
      sourceHint: "\u5373\u6642\u6383\u63CF XAUUSD / NSXUSD / SPXUSD / EURUSD / GBPUSD / USDJPY \u4E4B PDH/PDL\u3001\u4E9E\u76E4\u8207\u9031\u9AD8\u4F4E\u7D50\u69CB\u4F4D\u3002"
    }
  ],
  strategy: [
    { id: "strat_selector", label: "\u{1F4D0} \u4E09\u8ECC\u7B56\u7565\u5207\u63DB\u3001\u539F\u8AB2\u9435\u5F8B", titleKey: "card_strat_selector", defaultSpan: "full", editorSection: "strat_selector" },
    { id: "strat_left", label: "\u{1F4FA} \u770B\u76E4\u7D50\u69CB\u3001\u5B50\u62DB\u5F0F", titleKey: "card_strat_left", defaultSpan: "1/2", editorSection: "strat_left" },
    { id: "strat_right", label: "\u{1F3AC} \u5168\u5EAB\u5BE6\u6230\u6848\u4F8B\u5EAB", titleKey: "card_strat_right", defaultSpan: "1/2", editorSection: "strat_right" }
  ],
  ledger: [
    {
      id: "ledger_main",
      label: "\u{1F4D2} \u4EA4\u6613\u7E3D\u5E33\u672C",
      titleKey: "card_ledger_main",
      defaultSpan: "full",
      editorSection: "ledger_symbols",
      sourceHint: "\u81EA\u52D5\u5F59\u6574\u4EA4\u6613\u65E5\u8A8C\u8CC7\u6599\u593E\u5167\u4E4B\u6301\u5009\u8207\u5DF2\u5E73\u5009\u55AE\uFF1B\u4E0B\u65B9\u53EF\u81EA\u8A02\u300C\u5168\u90E8\u5546\u54C1\u300D\u4E0B\u62C9\u7BE9\u9078\u7684\u9810\u8A2D\u5546\u54C1\u6E05\u55AE\u3002"
    },
    { id: "ledger_cal", label: "\u{1F4C5} \u4EA4\u6613\u65E5\u66C6", titleKey: "card_ledger_cal", defaultSpan: "2/3", editorSection: "ledger_tz" },
    {
      id: "ledger_drc",
      label: "\u{1F319} \u6700\u8FD1 7 \u5929 DRC",
      titleKey: "card_ledger_drc",
      defaultSpan: "1/3",
      editorSection: "display_only",
      sourceHint: "\u81EA\u52D5\u8B80\u53D6 DRC \u8CC7\u6599\u593E\u4E2D\u6700\u65B0 7 \u4EFD\u6BCF\u65E5\u6210\u7E3E\u55AE\u7684\u5FC3\u6D41\u8A55\u5206\u8207\u660E\u65E5\u552F\u4E00\u76EE\u6A19\u3002"
    }
  ],
  stats: [
    {
      id: "stats_overview",
      label: "\u23F1\uFE0F \u6230\u60C5\u7D71\u8A08\u3001\u5317\u6975\u661F KPI",
      titleKey: "card_stats_overview",
      defaultSpan: "full",
      editorSection: "stats_overview"
    },
    {
      id: "stats_curve",
      label: "\u{1F4C8} \u7D2F\u8A08 R \u6DE8\u503C\u66F2\u7DDA",
      titleKey: "card_stats_curve",
      defaultSpan: "2/3",
      editorSection: "display_only",
      sourceHint: "\u4F9D\u6240\u9078\u7D71\u8A08\u5340\u9593\u5167\u4E4B\u5DF2\u5E73\u5009\u4EA4\u6613\u55AE\u81EA\u52D5\u7E6A\u88FD\u7D2F\u8A08 R \u6DE8\u503C\u8D70\u52E2\u3002"
    },
    {
      id: "stats_donut",
      label: "\u{1F369} \u76C8\u8667\u5206\u4F48\u74B0\u5716",
      titleKey: "card_stats_donut",
      defaultSpan: "1/3",
      editorSection: "display_only",
      sourceHint: "\u4F9D\u5DF2\u5E73\u5009\u4EA4\u6613\u55AE\u81EA\u52D5\u7D71\u8A08 WIN / LOSS / BE \u7B46\u6578\u8207\u52DD\u7387\u6BD4\u4F8B\u3002"
    },
    { id: "stats_left", label: "\u{1F9ED} \u7B56\u7565\uFF0F\u54C1\u7A2E\u8868\u73FE", defaultSpan: "1/2", editorSection: "stats_left" },
    { id: "stats_right", label: "\u{1F3AF} \u8A55\u7D1A\uFF0F\u6642\u6BB5\uFF0F\u5207\u7247", defaultSpan: "1/2", editorSection: "stats_right" }
  ],
  map: [
    { id: "map_gates", label: "\u{1F3C1} \u751F\u6DAF\u4E94\u95DC\u9032\u5EA6\uFF08\u5FC5\u4FEE\u8AB2\uFF0BGate 1\uFF5E4\uFF09", defaultSpan: "full", editorSection: "map_gates" },
    { id: "map_series", label: "\u{1F4DA} Allen \u4E3B\u7DDA\u8AB2\u7A0B\u9032\u5EA6", titleKey: "card_map_series", defaultSpan: "2/3", editorSection: "map_series" },
    { id: "map_links", label: "\u{1F9ED} \u7CFB\u7D71\u5165\u53E3\u3001\u6377\u5F91", titleKey: "card_map_links", defaultSpan: "1/3", editorSection: "map_links" },
    { id: "map_hw", label: "\u270D\uFE0F \u756B\u5716\u4F5C\u696D HW \u8CC7\u6599\u5EAB", titleKey: "card_map_hw", defaultSpan: "1/2", editorSection: "map_hw" },
    { id: "map_pb", label: "\u{1F3AF} A+ \u5716\u5EAB PB \u8CC7\u6599\u5EAB", titleKey: "card_map_pb", defaultSpan: "1/2", editorSection: "map_pb" }
  ]
};
var SPAN_TO_COLS = {
  auto: 4,
  "1/3": 2,
  "1/2": 3,
  "2/3": 4,
  full: 6
};
function getCombinedRegistry(tabId, customModules) {
  const base = TAB_CARD_REGISTRY[tabId] || [];
  const extras = (customModules || []).filter((m) => m && m.tabId === tabId).map((m) => ({
    id: m.id,
    label: m.title || "\u81EA\u8A02\u6A21\u7D44",
    defaultSpan: m.span && m.span !== "auto" ? m.span : "1/2",
    editorSection: "display_only",
    isCustom: true,
    customDef: m
  }));
  return [...base, ...extras];
}
function resolveTabLayout(tabId, saved, customModules) {
  const combined = getCombinedRegistry(tabId, customModules);
  const savedList = Array.isArray(saved?.[tabId]) ? saved[tabId] : [];
  const prefMap = /* @__PURE__ */ new Map();
  savedList.forEach((p, idx) => {
    if (p && p.id) prefMap.set(p.id, { ...p, order: typeof p.order === "number" ? p.order : idx });
  });
  return combined.map((item, idx) => {
    const pref = prefMap.get(item.id);
    return {
      ...item,
      hidden: Boolean(pref?.hidden),
      span: pref?.span && pref.span !== "auto" ? pref.span : item.defaultSpan,
      order: typeof pref?.order === "number" ? pref.order : idx
    };
  }).sort((a, b) => a.order - b.order);
}
function reorderCardInLayout(tabId, fromId, toId, saved, customModules) {
  const list = resolveTabLayout(tabId, saved, customModules);
  const fromIdx = list.findIndex((x) => x.id === fromId);
  const toIdx = list.findIndex((x) => x.id === toId);
  if (fromIdx < 0 || toIdx < 0 || fromIdx === toIdx) {
    return list.map((x, i) => ({ id: x.id, hidden: x.hidden, span: x.span, order: i }));
  }
  const [moved] = list.splice(fromIdx, 1);
  list.splice(toIdx, 0, moved);
  return list.map((x, i) => ({ id: x.id, hidden: x.hidden, span: x.span, order: i }));
}
function updateCardPrefInLayout(tabId, cardId, patch, saved, customModules) {
  const list = resolveTabLayout(tabId, saved, customModules);
  return list.map((x, i) => {
    if (x.id !== cardId) return { id: x.id, hidden: x.hidden, span: x.span, order: i };
    return {
      id: x.id,
      hidden: patch.hidden !== void 0 ? Boolean(patch.hidden) : x.hidden,
      span: patch.span || x.span,
      order: i
    };
  });
}

// src/view/command-bar.ts
function renderCommandBar(parent, deps) {
  const bar = parent.createDiv({ cls: "tos-cmdbar" });
  const inputWrap = bar.createDiv({ cls: "tos-cmdbar-input-wrap" });
  inputWrap.createSpan({ cls: "tos-cmdbar-icon", text: "\u26A1" });
  const input = inputWrap.createEl("input", {
    type: "search",
    cls: "tos-cmdbar-input",
    placeholder: "\u5FEB\u641C\u7B46\u8A18\u3001#\u932F_ \u9055\u7D00\u6A19\u7C64\u3001symbol:XAUUSD\uFF0C\u6216\u8F38\u5165 > \u57F7\u884C\u5DE5\u4F5C\u53F0\u6307\u4EE4..."
  });
  const chips = inputWrap.createDiv({ cls: "tos-cmdbar-chips" });
  for (const ch of [
    { txt: "> \u6307\u4EE4", val: ">" },
    { txt: "#\u932F_", val: "#\u932F_" },
    { txt: "symbol:", val: "symbol:" }
  ]) {
    const b = chips.createEl("button", { cls: "tos-cmdbar-chip", text: ch.txt });
    b.onclick = (ev) => {
      ev.preventDefault();
      input.value = ch.val;
      input.focus();
      updateResults();
    };
  }
  const dropdown = bar.createDiv({ cls: "tos-cmdbar-dropdown is-hidden" });
  let items = [];
  let activeIdx = 0;
  const closeDropdown = () => {
    dropdown.addClass("is-hidden");
    items = [];
    activeIdx = 0;
  };
  const renderDropdown = () => {
    dropdown.empty();
    if (!items.length) {
      if (input.value.trim()) {
        dropdown.removeClass("is-hidden");
        dropdown.createDiv({ cls: "tos-cmdbar-empty", text: "\u627E\u4E0D\u5230\u7B26\u5408\u9805\u76EE\uFF0C\u8A66\u8A66\u8F38\u5165 > \u67E5\u770B\u53EF\u7528\u6307\u4EE4" });
      } else {
        dropdown.addClass("is-hidden");
      }
      return;
    }
    dropdown.removeClass("is-hidden");
    items.forEach((it, idx) => {
      const row = dropdown.createDiv({ cls: `tos-cmdbar-item${idx === activeIdx ? " is-active" : ""}` });
      row.createSpan({ cls: "tos-cmdbar-badge", text: it.badge });
      const body = row.createDiv({ cls: "tos-cmdbar-item-body" });
      body.createSpan({ cls: "tos-cmdbar-item-title", text: it.title });
      if (it.sub) body.createSpan({ cls: "tos-cmdbar-item-sub", text: it.sub });
      row.onmousedown = (ev) => {
        ev.preventDefault();
        closeDropdown();
        input.value = "";
        it.run();
      };
    });
  };
  const updateResults = () => {
    const raw = input.value.trim();
    if (!raw) {
      closeDropdown();
      return;
    }
    const lower = raw.toLowerCase();
    const out = [];
    if (raw.startsWith(">")) {
      const q = raw.slice(1).trim().toLowerCase();
      for (const act of deps.getActions()) {
        const hay = `${act.label} ${act.hint} ${act.keywords}`.toLowerCase();
        if (!q || hay.includes(q)) {
          out.push({
            badge: "\u6307\u4EE4",
            title: act.label,
            sub: act.hint,
            run: () => act.run()
          });
        }
      }
    } else if (raw.startsWith("#")) {
      const tagQ = lower;
      const files = deps.app.vault.getMarkdownFiles();
      for (const f of files) {
        const cache = deps.app.metadataCache.getFileCache(f);
        const fmTags = Array.isArray(cache?.frontmatter?.tags) ? cache.frontmatter.tags.map((t) => String(t).startsWith("#") ? String(t) : `#${t}`) : [];
        const inlineTags = Array.isArray(cache?.tags) ? cache.tags.map((t) => t.tag) : [];
        const allTags = [.../* @__PURE__ */ new Set([...fmTags, ...inlineTags])];
        const hit = allTags.find((t) => t.toLowerCase().includes(tagQ));
        if (hit) {
          out.push({
            badge: hit,
            title: f.basename,
            sub: f.parent?.path || "",
            run: () => deps.openNotePath(f.path)
          });
          if (out.length >= 12) break;
        }
      }
    } else if (lower.startsWith("symbol:")) {
      const symQ = raw.slice(7).trim().toUpperCase();
      const files = deps.app.vault.getMarkdownFiles();
      for (const f of files) {
        const fm = deps.app.metadataCache.getFileCache(f)?.frontmatter || {};
        const sym = String(fm["\u5546\u54C1_Symbol"] || fm.symbol || "").toUpperCase();
        if (sym && (!symQ || sym.includes(symQ))) {
          const r = fm["R\u500D\u6578_R_Multiple"];
          const setup = fm["\u4EA4\u6613\u7B56\u7565_Setup"] || fm.strategy || "";
          out.push({
            badge: sym,
            title: f.basename,
            sub: [setup, r != null ? `${Number(r) >= 0 ? "+" : ""}${r}R` : ""].filter(Boolean).join(" \xB7 "),
            run: () => deps.openNotePath(f.path)
          });
          if (out.length >= 12) break;
        }
      }
    } else {
      const tokens = lower.split(/\s+/).filter(Boolean);
      const files = deps.app.vault.getMarkdownFiles();
      const scored = [];
      for (const f of files) {
        const nameL = f.basename.toLowerCase();
        const pathL = f.path.toLowerCase();
        if (!tokens.every((tk) => pathL.includes(tk))) continue;
        let score = 0;
        for (const tk of tokens) {
          if (nameL.startsWith(tk)) score += 30;
          else if (nameL.includes(tk)) score += 15;
          else score += 5;
        }
        scored.push({ score, f });
      }
      scored.sort((a, b) => b.score - a.score || a.f.basename.localeCompare(b.f.basename));
      for (const { f } of scored.slice(0, 10)) {
        out.push({
          badge: "\u7B46\u8A18",
          title: f.basename,
          sub: f.parent?.path || "",
          run: () => deps.openNotePath(f.path)
        });
      }
      for (const act of deps.getActions()) {
        if (tokens.every((tk) => `${act.label} ${act.keywords}`.toLowerCase().includes(tk))) {
          out.push({
            badge: "\u6307\u4EE4",
            title: act.label,
            sub: act.hint,
            run: () => act.run()
          });
        }
      }
    }
    items = out.slice(0, 12);
    activeIdx = 0;
    renderDropdown();
  };
  input.oninput = updateResults;
  input.onfocus = () => {
    if (input.value.trim()) updateResults();
  };
  input.onblur = () => {
    window.setTimeout(closeDropdown, 160);
  };
  input.onkeydown = (ev) => {
    if (ev.key === "Escape") {
      input.value = "";
      closeDropdown();
      input.blur();
      return;
    }
    if (!items.length) return;
    if (ev.key === "ArrowDown") {
      ev.preventDefault();
      activeIdx = (activeIdx + 1) % items.length;
      renderDropdown();
    } else if (ev.key === "ArrowUp") {
      ev.preventDefault();
      activeIdx = (activeIdx - 1 + items.length) % items.length;
      renderDropdown();
    } else if (ev.key === "Enter") {
      ev.preventDefault();
      const target = items[activeIdx];
      if (target) {
        closeDropdown();
        input.value = "";
        target.run();
      }
    }
  };
  return bar;
}

// src/view/playbook-card.ts
var import_obsidian2 = require("obsidian");
async function renderPlaybookSpotlightCard(container, deps) {
  const card = container.createDiv({ cls: "tos-card tos-pb-spotlight" });
  const hdr = card.createDiv({ cls: "tos-card-hdr" });
  hdr.createDiv({ cls: "tos-card-title", text: deps.titleText });
  const realList = (deps.pbList || []).filter((x) => !x.isExample);
  if (!realList.length) {
    const empty = card.createDiv({ cls: "tos-pb-empty" });
    empty.createSpan({ text: "\u5C1A\u7121 A+ Playbook \u622A\u5716\u5361\u2014\u2014\u5EFA\u7ACB\u4F60\u7684\u7B2C\u4E00\u5F35\u9AD8\u8CEA\u91CF\u7BC4\u672C\uFF0C\u76E4\u524D\u6BCF\u65E5\u81EA\u52D5\u8F2A\u64AD\u5F37\u5316\u773C\u529B\u3002" });
    const btn = empty.createEl("button", { cls: "tos-btn-lesson", text: "\uFF0B \u5EFA\u7ACB\u9996\u5F35 A+ \u5716\u5EAB\u5361" });
    btn.onclick = () => deps.createPbCard();
    return card;
  }
  let hash = 0;
  for (let i = 0; i < deps.todayKey.length; i++) hash = hash * 31 + deps.todayKey.charCodeAt(i) >>> 0;
  let curIdx = hash % realList.length;
  const nav = hdr.createDiv({ cls: "tos-row" });
  const prevBtn = nav.createEl("button", { cls: "tos-ext-btn", text: "\u25C0" });
  const counterEl = nav.createSpan({ cls: "tos-muted tos-pb-counter", text: "" });
  const nextBtn = nav.createEl("button", { cls: "tos-ext-btn", text: "\u25B6" });
  const randBtn = nav.createEl("button", { cls: "tos-ext-btn", text: "\u{1F3B2}" });
  randBtn.title = "\u96A8\u6A5F\u62BD\u4E00\u5F35 A+ \u7BC4\u672C";
  const body = card.createDiv({ cls: "tos-pb-body" });
  const extractFirstImageSrc = async (file) => {
    try {
      const txt = await deps.app.vault.read(file);
      const wiki = txt.match(/!\[\[([^\]|]+?\.(?:png|jpe?g|webp|gif))(?:\|[^\]]+)?\]\]/i);
      const md = txt.match(/!\[[^\]]*\]\(([^)]+?\.(?:png|jpe?g|webp|gif))\)/i);
      const linkTarget = wiki?.[1]?.trim() || md?.[1]?.trim();
      if (!linkTarget) return null;
      if (/^https?:\/\//i.test(linkTarget)) return linkTarget;
      const dest = deps.app.metadataCache.getFirstLinkpathDest(linkTarget, file.path);
      if (dest instanceof import_obsidian2.TFile && typeof deps.app.vault.getResourcePath === "function") {
        return deps.app.vault.getResourcePath(dest);
      }
      return null;
    } catch {
      return null;
    }
  };
  const paint = async () => {
    body.empty();
    const item = realList[curIdx];
    counterEl.textContent = `${curIdx + 1} / ${realList.length}`;
    if (!item) return;
    const metaRow = body.createDiv({ cls: "tos-pb-meta" });
    const titleLink = metaRow.createSpan({ cls: "tos-mistake-link tos-pb-name", text: item.name });
    titleLink.onclick = () => deps.openNotePath(item.file.path);
    const pills = metaRow.createDiv({ cls: "tos-row" });
    if (item.symbol && item.symbol !== "-") pills.createSpan({ cls: "tos-ktag", text: item.symbol });
    if (item.strategy) pills.createSpan({ cls: "tos-ktag", text: item.strategy });
    if (item.direction) pills.createSpan({ cls: "tos-ktag", text: item.direction });
    if (item.rr) pills.createSpan({ cls: "tos-ktag is-ok", text: `1:${Number(item.rr).toFixed(1)}R` });
    const imgSrc = await extractFirstImageSrc(item.file);
    if (imgSrc) {
      const imgWrap = body.createDiv({ cls: "tos-pb-img-wrap" });
      const img = imgWrap.createEl("img", { cls: "tos-pb-img" });
      img.src = imgSrc;
      img.alt = item.name;
      img.onclick = () => deps.openNotePath(item.file.path);
    } else {
      const noImg = body.createDiv({ cls: "tos-pb-noimg" });
      noImg.createSpan({ text: "\u6B64 Playbook \u5361\u7247\u5C1A\u672A\u8CBC\u5165\u622A\u5716\uFF0C\u9EDE\u64CA\u958B\u555F\u7B46\u8A18\u8CBC\u4E0A TradingView \u622A\u5716\u5373\u53EF\u81EA\u52D5\u8F2A\u64AD\u3002" });
      noImg.onclick = () => deps.openNotePath(item.file.path);
    }
  };
  prevBtn.onclick = () => {
    curIdx = (curIdx - 1 + realList.length) % realList.length;
    paint();
  };
  nextBtn.onclick = () => {
    curIdx = (curIdx + 1) % realList.length;
    paint();
  };
  randBtn.onclick = () => {
    if (realList.length > 1) {
      let next = curIdx;
      while (next === curIdx) next = Math.floor(Math.random() * realList.length);
      curIdx = next;
    }
    paint();
  };
  await paint();
  return card;
}

// src/view/layout-host.ts
var COLLAPSE_STORAGE_KEY = "tos_collapsed_cards_v1";
function loadCollapsedMap() {
  try {
    return JSON.parse(window.localStorage.getItem(COLLAPSE_STORAGE_KEY) || "{}") || {};
  } catch {
    return {};
  }
}
function saveCollapsedMap(map) {
  try {
    window.localStorage.setItem(COLLAPSE_STORAGE_KEY, JSON.stringify(map));
  } catch {
  }
}
function createBoardHost(parent, deps) {
  const layout = resolveTabLayout(deps.tabId, deps.cardLayouts, deps.customModules);
  const metaMap = new Map(layout.map((x) => [x.id, x]));
  const hiddenItems = layout.filter((x) => x.hidden);
  const collapsedMap = loadCollapsedMap();
  if (deps.arrangeMode) {
    const studio = parent.createDiv({ cls: "tos-studio-bar" });
    const row1 = studio.createDiv({ cls: "tos-studio-row" });
    row1.createSpan({
      cls: "tos-arrange-msg",
      text: "\u{1F39B}\uFE0F \u7DE8\u6392\u5DE5\u4F5C\u5BA4\uFF5C\u62D6\u66F3\u5361\u7247\u6392\u5E8F\u3001\u9EDE\u6A19\u984C\u539F\u5730\u6539\u540D\u3001\u9EDE \u270F\uFE0F \u540C\u6E90\u7DE8\u8F2F\u55AE\u5361\u6A19\u984C\u8207\u5167\u5BB9"
    });
    const actBtns = row1.createDiv({ cls: "tos-row tos-studio-acts" });
    const addBtn = actBtns.createEl("button", { cls: "tos-btn-lesson", text: "\uFF0B \u65B0\u589E\u6A21\u7D44" });
    addBtn.onclick = () => deps.onOpenModulePicker(deps.tabId);
    const globalBtn = actBtns.createEl("button", { cls: "tos-ext-btn", text: "\u{1F527} \u5168\u57DF\u8A2D\u5B9A\u4E2D\u5FC3" });
    globalBtn.onclick = () => deps.onOpenGlobalEditor(deps.tabId);
    const resetBtn = actBtns.createEl("button", { cls: "tos-ext-btn", text: "\u21BA \u91CD\u8A2D\u672C\u9801" });
    resetBtn.onclick = () => {
      for (const k of Object.keys(collapsedMap)) {
        if (k.startsWith(`${deps.tabId}:`)) delete collapsedMap[k];
      }
      saveCollapsedMap(collapsedMap);
      deps.onResetTabLayout(deps.tabId);
    };
    const doneBtn = actBtns.createEl("button", { cls: "tos-ext-btn is-active-tool", text: "\u2705 \u5B8C\u6210\u7DE8\u6392" });
    doneBtn.onclick = () => deps.onExitArrange();
    const row2 = studio.createDiv({ cls: "tos-studio-row tos-studio-theme-row" });
    const skinGrp = row2.createDiv({ cls: "tos-studio-grp" });
    skinGrp.createSpan({ cls: "tos-studio-lbl", text: "\u76AE\u819A" });
    for (const sk of [
      { id: "classic", label: "\u2694\uFE0F \u7D93\u5178\u6230\u8853" },
      { id: "m3", label: "\u{1F30C} \u67D4\u548C\u661F\u7A7A" }
    ]) {
      const b = skinGrp.createEl("button", {
        cls: `tos-studio-pill${deps.theme.style === sk.id ? " is-on" : ""}`,
        text: sk.label
      });
      b.onclick = () => deps.onUpdateTheme({ style: sk.id });
    }
    const accGrp = row2.createDiv({ cls: "tos-studio-grp" });
    accGrp.createSpan({ cls: "tos-studio-lbl", text: "\u4E3B\u8272\u7CFB" });
    for (const ac of [
      { id: "emerald", hex: "#10b981", title: "\u7FE0\u7DA0\u661F\u7CFB\uFF08\u80CC\u666F\uFF0F\u908A\u6846\uFF0F\u7709\u7DDA\uFF0F\u9032\u5EA6\u689D\u540C\u6B65\uFF09" },
      { id: "cyan", hex: "#38bdf8", title: "\u51B0\u85CD\u661F\u7CFB\uFF08\u53C3\u8003\u5716\u540C\u6B3E\u51B7\u85CD\u5168\u8272\u7CFB\uFF09" },
      { id: "amber", hex: "#f59e0b", title: "\u7425\u73C0\u661F\u7CFB\uFF08\u66DC\u91D1\u5168\u8272\u7CFB\uFF09" },
      { id: "violet", hex: "#8b5cf6", title: "\u661F\u96F2\u7D2B\u7CFB\uFF08\u7D2B\u7F85\u862D\u5168\u8272\u7CFB\uFF09" }
    ]) {
      const dot = accGrp.createEl("button", {
        cls: `tos-swatch-dot${deps.theme.accent === ac.id ? " is-on" : ""}`,
        title: ac.title
      });
      dot.style.background = ac.hex;
      dot.onclick = () => deps.onUpdateTheme({ accent: ac.id });
    }
    const denGrp = row2.createDiv({ cls: "tos-studio-grp" });
    denGrp.createSpan({ cls: "tos-studio-lbl", text: "\u5BC6\u5EA6" });
    for (const dn of [
      { id: "compact", label: "\u7DCA\u6E4A" },
      { id: "comfortable", label: "\u6A19\u6E96" },
      { id: "spacious", label: "\u5BEC\u655E" }
    ]) {
      const b = denGrp.createEl("button", {
        cls: `tos-studio-pill${deps.theme.density === dn.id ? " is-on" : ""}`,
        text: dn.label
      });
      b.onclick = () => deps.onUpdateTheme({ density: dn.id });
    }
    const cmdBtn = row2.createEl("button", {
      cls: `tos-studio-pill${deps.theme.showCommandBar !== false ? " is-on" : ""}`,
      text: deps.theme.showCommandBar !== false ? "\u26A1 \u5FEB\u641C\u5217\uFF1A\u958B" : "\u26A1 \u5FEB\u641C\u5217\uFF1A\u95DC"
    });
    cmdBtn.onclick = () => deps.onUpdateTheme({ showCommandBar: deps.theme.showCommandBar === false });
    if (hiddenItems.length) {
      const row3 = studio.createDiv({ cls: "tos-studio-row tos-studio-hidden-row" });
      row3.createSpan({ cls: "tos-studio-lbl", text: "\u5DF2\u96B1\u85CF\u5361\u7247\uFF1A" });
      for (const h of hiddenItems) {
        const showBtn = row3.createEl("button", { cls: "tos-studio-pill", text: `\uFF0B \u6062\u5FA9\u300C${h.label}\u300D` });
        showBtn.onclick = () => deps.onUpdateCard(deps.tabId, h.id, { hidden: false });
      }
    }
  }
  const gridEl = parent.createDiv({ cls: `tos-board-grid${deps.arrangeMode ? " is-arranging" : ""}` });
  const mounted = /* @__PURE__ */ new Map();
  let dragFromId = "";
  const mountCard = (cardId, cardEl) => {
    const meta = metaMap.get(cardId);
    if (!meta) {
      gridEl.appendChild(cardEl);
      return;
    }
    if (meta.hidden) {
      cardEl.remove();
      return;
    }
    const slot = document.createElement("div");
    slot.className = `tos-board-slot tos-span-${SPAN_TO_COLS[meta.span] || 6}`;
    slot.dataset.cardId = cardId;
    slot.appendChild(cardEl);
    const firstChild = cardEl.firstElementChild;
    const isCardHeader = firstChild && (firstChild.classList.contains("tos-card-title") || firstChild.classList.contains("tos-panel-hdr") || firstChild.classList.contains("tos-card-hdr") || firstChild.classList.contains("tos-cal-head") || firstChild.classList.contains("tos-intel-ctrl-head") || firstChild.classList.contains("tos-ledger-bar") && Boolean(firstChild.querySelector(".tos-sub-title")));
    if (isCardHeader && firstChild) {
      const colKey = `${deps.tabId}:${cardId}`;
      firstChild.classList.add("tos-collapsible-hdr");
      const titleNode = (firstChild.classList.contains("tos-card-title") || firstChild.classList.contains("tos-panel-hdr") ? firstChild : firstChild.querySelector(".tos-card-title, .tos-panel-hdr, .tos-sub-title")) || firstChild;
      const caret = document.createElement("span");
      caret.className = "tos-collapse-caret";
      caret.setAttribute("aria-hidden", "true");
      const firstNode = titleNode.firstChild;
      if (firstNode && firstNode.nodeType === 3) {
        const lead = document.createElement("span");
        lead.className = "tos-title-lead";
        lead.appendChild(caret);
        lead.appendChild(firstNode);
        titleNode.insertBefore(lead, titleNode.firstChild);
      } else if (firstNode && firstNode.nodeType === 1 && firstNode.tagName === "SPAN" && !firstNode.classList.contains("tos-badge")) {
        firstNode.classList.add("tos-title-lead");
        firstNode.insertBefore(caret, firstNode.firstChild);
      } else {
        titleNode.insertBefore(caret, titleNode.firstChild);
      }
      const applyCollapse = (collapsed) => {
        cardEl.classList.toggle("is-collapsed", collapsed);
        slot.classList.toggle("is-slot-collapsed", collapsed);
        caret.textContent = collapsed ? "\u25B8" : "\u25BE";
        firstChild.title = collapsed ? "\u9EDE\u64CA\u5C55\u958B\u6B64\u5361\u7247" : "\u9EDE\u64CA\u6536\u5408\u6B64\u5361\u7247";
      };
      applyCollapse(Boolean(collapsedMap[colKey]));
      firstChild.addEventListener("click", (ev) => {
        const target = ev.target;
        if (target && target.closest("button, a, input, select, label")) return;
        ev.stopPropagation();
        const next = !cardEl.classList.contains("is-collapsed");
        collapsedMap[colKey] = next;
        saveCollapsedMap(collapsedMap);
        applyCollapse(next);
      });
    }
    const openUnifiedEditor = (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      deps.onOpenCardEditor({
        tabId: deps.tabId,
        cardId: meta.id,
        cardLabel: meta.label,
        titleKey: meta.titleKey,
        currentSpan: meta.span,
        currentHidden: meta.hidden,
        editorSection: meta.editorSection,
        sourceHint: meta.sourceHint,
        customDef: meta.customDef
      });
    };
    if (deps.arrangeMode) {
      slot.draggable = true;
      slot.addEventListener("dragstart", (ev) => {
        dragFromId = cardId;
        slot.classList.add("is-dragging");
        ev.dataTransfer?.setData("text/plain", cardId);
      });
      slot.addEventListener("dragend", () => {
        dragFromId = "";
        slot.classList.remove("is-dragging");
        gridEl.querySelectorAll(".is-drag-over").forEach((el) => el.classList.remove("is-drag-over"));
      });
      slot.addEventListener("dragover", (ev) => {
        ev.preventDefault();
        if (dragFromId && dragFromId !== cardId) slot.classList.add("is-drag-over");
      });
      slot.addEventListener("dragleave", () => slot.classList.remove("is-drag-over"));
      slot.addEventListener("drop", (ev) => {
        ev.preventDefault();
        slot.classList.remove("is-drag-over");
        const from = dragFromId || ev.dataTransfer?.getData("text/plain") || "";
        if (from && from !== cardId) {
          deps.onReorder(deps.tabId, from, cardId);
        }
      });
      const handle = slot.createDiv({ cls: "tos-slot-toolbar" });
      const dispLabel = (meta.titleKey && deps.uiTitles && deps.uiTitles[meta.titleKey]) ? deps.uiTitles[meta.titleKey] : meta.label;
      handle.createSpan({ cls: "tos-drag-grip", text: `\u22EE\u22EE ${dispLabel}` });
      const ctrls = handle.createDiv({ cls: "tos-row" });
      const editBtn = ctrls.createEl("button", {
        cls: "tos-slot-btn is-edit",
        text: "\u270F\uFE0F \u7DE8\u8F2F",
        title: "\u7D71\u4E00\u7DE8\u8F2F\u6B64\u5361\u6A19\u984C\u3001\u5BEC\u5EA6\u8207\u5C08\u5C6C\u5167\u5BB9"
      });
      editBtn.onclick = openUnifiedEditor;
      const spans = ["1/3", "1/2", "2/3", "full"];
      const cycleBtn = ctrls.createEl("button", {
        cls: "tos-slot-btn",
        text: `${meta.span === "full" ? "\u5168\u5BEC" : meta.span}`,
        title: "\u9EDE\u64CA\u5FEB\u901F\u5207\u63DB\u5BEC\u5EA6\u6A94\u4F4D"
      });
      cycleBtn.onclick = (ev) => {
        ev.stopPropagation();
        const next = spans[(spans.indexOf(meta.span) + 1) % spans.length];
        deps.onUpdateCard(deps.tabId, meta.id, { span: next });
      };
      if (meta.isCustom) {
        const delBtn = ctrls.createEl("button", { cls: "tos-slot-btn is-del", text: "\u2715", title: "\u79FB\u9664\u6B64\u81EA\u8A02\u6A21\u7D44" });
        delBtn.onclick = (ev) => {
          ev.stopPropagation();
          deps.onDeleteCustomModule(meta.id);
        };
      } else {
        const hideBtn = ctrls.createEl("button", { cls: "tos-slot-btn", text: "\u{1F648}", title: "\u66AB\u6642\u96B1\u85CF" });
        hideBtn.onclick = (ev) => {
          ev.stopPropagation();
          deps.onUpdateCard(deps.tabId, meta.id, { hidden: true });
        };
      }
      slot.insertBefore(handle, cardEl);
    } else {
      const gear = slot.createEl("button", {
        cls: "tos-card-gear-btn",
        text: "\u2699\uFE0F",
        title: `\u7DE8\u8F2F\u300C${meta.label}\u300D\u6A19\u984C\u3001\u7248\u9762\u8207\u5167\u5BB9`
      });
      gear.onclick = openUnifiedEditor;
    }
    mounted.set(cardId, slot);
  };
  const finalize = () => {
    for (const item of layout) {
      const slot = mounted.get(item.id);
      if (slot) gridEl.appendChild(slot);
    }
  };
  return { gridEl, mountCard, finalize };
}

// src/view/strategy-diagrams.ts
var import_obsidian3 = require("obsidian");

// src/view/strategy-diagram-data.ts
var AUTO_IMG_DIR = "02_\u5BE6\u6230\u7DF4\u529F\u8207\u4EA4\u6613\u5E33\u672C/4_A+\u5716\u5EAB_PB/\u7B56\u7565\u5716\u89E3";
var BASE_IMG_DIR = "02_實戰練功與交易帳本/4_A+圖庫_PB/基礎圖解";
var AUTO_IMG_EXTS = [".png", ".jpg", ".jpeg", ".webp"];
var SVG_FONT = `"Microsoft JhengHei", "PingFang TC", "Noto Sans TC", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
function wrapSvg16x9(inner) {
  return `<svg class="tos-diag-svg" viewBox="0 0 1200 675" font-family='${SVG_FONT}' xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
}
function tvBar(x, bodyTop, bodyH, isUp, wickTop, wickBot, w = 26) {
  const cx = x + w / 2;
  const clr = isUp ? "#089981" : "#f23645";
  return `<line x1="${cx}" y1="${wickTop}" x2="${cx}" y2="${wickBot}" stroke="${clr}" stroke-width="3" stroke-linecap="round"/><rect x="${x}" y="${bodyTop}" width="${w}" height="${Math.max(8, bodyH)}" fill="${clr}"/>`;
}
function badgeOk(cx, cy, r = 16) {
  const s = r * 0.46;
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#4caf50"/><polyline points="${cx - s},${cy + s * 0.05} ${cx - s * 0.2},${cy + s * 0.72} ${cx + s * 0.95},${cy - s * 0.68}" fill="none" stroke="#ffffff" stroke-width="${Math.max(2.8, r * 0.24)}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function badgeNo(cx, cy, r = 16) {
  const s = r * 0.42;
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#f23645"/><line x1="${cx - s}" y1="${cy - s}" x2="${cx + s}" y2="${cy + s}" stroke="#ffffff" stroke-width="${Math.max(2.8, r * 0.24)}" stroke-linecap="round"/><line x1="${cx + s}" y1="${cy - s}" x2="${cx - s}" y2="${cy + s}" stroke="#ffffff" stroke-width="${Math.max(2.8, r * 0.24)}" stroke-linecap="round"/>`;
}
var NOTE_29 = "Allen/\u4EA4\u6613\u502B_\u4EA4\u6613\u6E05\u55AE/29_\u52D5\u80FD\u56DE\u6D41_\u6700\u65B0\u66F4\u65B0\uFF08\u6574\u7406\uFF09.md";
var NOTE_V5_D1 = "Allen/Allen_正課/v5.0/v5.0_day1_交易想法萌芽_&_圖表設置（整理）.md";
var NOTE_V5_D2 = "Allen/Allen_\u6B63\u8AB2/v5.0/v5.0_day2_\u52D5\u80FD\u56DE\u6D41\uFF08\u5B8C\u6574\u7248\uFF09\uFF08\u6574\u7406\uFF09.md";
var NOTE_V5_D3 = "Allen/Allen_\u6B63\u8AB2/v5.0/v5.0_day3_\u52D5\u80FD\u58D3\u7E2E\u7834\u4F4D\uFF08\u6574\u7406\uFF09.md";
var NOTE_V5_D4 = "Allen/Allen_正課/v5.0/v5.0_day4_賺大錢的最大秘密_R倍數（R-Multiple）（整理）.md";
var NOTE_0721_RAW = "Allen/\u56DE\u653E\u300A\u76F4\u64AD\u4EA4\u6613\u300B+ \u300A\u4EA4\u6613\u89E3\u5256\u300B/2026 \u7B2C\u4E09\u5B63\u5EA6/\u300A\u4EA4\u6613\u76F4\u64AD\u300B0721 - \u65B0\u898F\u5247 - \u52D5\u80FD\u56DE\u6D41 & \u52D5\u80FD\u58D3\u7E2E\u7834\u58DE(\u6574\u7406).md";
var NOTE_0918 = "Allen/回放《直播交易》+ 《交易解剖》/2026 第三季度/《交易解剖》0918 - 非常棒的交易表現(整理).md";
var NOTE_0724 = "Allen/\u56DE\u653E\u300A\u76F4\u64AD\u4EA4\u6613\u300B+ \u300A\u4EA4\u6613\u89E3\u5256\u300B/2026 \u7B2C\u4E09\u5B63\u5EA6/\u300A\u4EA4\u6613\u89E3\u5256\u300B0724 - A+ \u4EA4\u6613(\u6574\u7406).md";
var NOTE_1030 = "Allen/\u56DE\u653E\u300A\u76F4\u64AD\u4EA4\u6613\u300B+ \u300A\u4EA4\u6613\u89E3\u5256\u300B/2026 \u7B2C\u4E09\u5B63\u5EA6/\u300A\u4EA4\u6613\u89E3\u5256\u300B1030 - \u5927\u5BB6\u90FD\u6709\u5404\u81EA\u7684\u89C0\u9EDE(\u6574\u7406).md";
var NOTE_1103 = "Allen/\u56DE\u653E\u300A\u76F4\u64AD\u4EA4\u6613\u300B+ \u300A\u4EA4\u6613\u89E3\u5256\u300B/2026 \u7B2C\u56DB\u5B63\u5EA6/\u300A\u4EA4\u6613\u76F4\u64AD\u300B1103 - \u770B \u6211\u5982\u4F55\u7BA1\u7406A+\u7D1A\u5225\u7684\u4EA4\u6613(\u6574\u7406).md";
var NOTE_V7_D1 = "Allen/Allen_\u6B63\u8AB2/v7.0/v7.0_day1_\u5167\u90E8 & \u5916\u90E8\u6D41\u52D5\u6027\uFF08\u6574\u7406\uFF09.md";
var NOTE_V7_D2 = "Allen/Allen_\u6B63\u8AB2/v7.0/v7.0_day2_\u4EA4\u6613\u5340\u9593 & \u5224\u65B7\u504F\u5411\uFF08\u6574\u7406\uFF09.md";
var NOTE_V7_D3 = "Allen/Allen_\u6B63\u8AB2/v7.0/v7.0_day3_\u4EA4\u6613\u578B\u614B & \u52A0\u5009\u7CFB\u7D71\uFF08\u6574\u7406\uFF09.md";
var NOTE_V7_D4 = "Allen/Allen_\u6B63\u8AB2/v7.0/v7.0_day4_\u6982\u7387\u7CFB\u7D71\u6846\u67B6\uFF08\u6574\u7406\uFF09.md";
var NOTE_V7_D5 = "Allen/Allen_正課/v7.0/v7.0_day5_流動性簡化（整理）.md";
var NOTE_1030_Q4 = "Allen/\u56DE\u653E\u300A\u76F4\u64AD\u4EA4\u6613\u300B+ \u300A\u4EA4\u6613\u89E3\u5256\u300B/2026 \u7B2C\u56DB\u5B63\u5EA6/\u300A\u4EA4\u6613\u89E3\u5256\u300B1030 - \u5927\u5BB6\u90FD\u6709\u5404\u81EA\u7684\u89C0\u9EDE(\u6574\u7406).md";
var NOTE_CDL_02 = "Allen/交易倫_工具篇/2_蠟燭圖101（整理）.md";
var NOTE_TL_03 = "Allen/交易倫_工具篇/3_趨勢線（整理）.md";
var NOTE_SNR_04 = "Allen/交易倫_工具篇/4_支撐與阻力（整理）.md";
var NOTE_SD_05 = "Allen/交易倫_工具篇/5_供應需求（整理）.md";
var NOTE_SD_06 = "Allen/交易倫_工具篇/6_供需例子（整理）.md";
var NOTE_WV_07 = "Allen/交易倫_工具篇/7_趨勢解析（整理）.md";
var NOTE_WV_08 = "Allen/交易倫_工具篇/8_趨勢解析深入（整理）.md";
var NOTE_LIST_01 = "Allen/交易倫_交易清單/1_日線圖交易訊號（整理）.md";
var NOTE_LIST_02 = "Allen/交易倫_交易清單/2_多時框確認趨勢（整理）.md";
var NOTE_LIST_03 = "Allen/交易倫_交易清單/3_MMXM_趨勢判斷模型（整理）.md";
var NOTE_LIST_04 = "Allen/交易倫_交易清單/4_V_型態（整理）.md";
var NOTE_LIST_05 = "Allen/交易倫_交易清單/5_道氏理論+波浪理論（整理）.md";
var NOTE_LIST_09 = "Allen/交易倫_交易清單/9_交易品種（整理）.md";
var NOTE_NOV_17 = "Allen/交易倫_基礎班(新手村)/1.7_交易的風險（整理）.md";
var NOTE_NOV_23 = "Allen/交易倫_基礎班(新手村)/2.3_什麼時候可以做外匯交易（整理）.md";
var NOTE_NOV_31 = "Allen/交易倫_基礎班(新手村)/3.1_期望值（整理）.md";
var NOTE_SOP_3 = "01_我的交易憲法與SOP/3_頂級交易員養成SOP.md";
var NOTE_CONST_ALLEN = "System/00_AI_最新規則憲法_Allen.md";
var NOTE_VIDEO_MAP = {
  [NOTE_CDL_02]: "G:/我的雲端硬碟/交易倫_課程影音備份/01_Allen_工具篇/12_蠟燭圖101.mp4",
  [NOTE_TL_03]: "G:/我的雲端硬碟/交易倫_課程影音備份/01_Allen_工具篇/13_趨勢線.mp4",
  [NOTE_SNR_04]: "G:/我的雲端硬碟/交易倫_課程影音備份/01_Allen_工具篇/14_支撐與阻力.mp4",
  [NOTE_SD_05]: "G:/我的雲端硬碟/交易倫_課程影音備份/01_Allen_工具篇/15_供應需求.mp4",
  [NOTE_SD_06]: "G:/我的雲端硬碟/交易倫_課程影音備份/01_Allen_工具篇/16_供需例子.mp4",
  [NOTE_WV_07]: "G:/我的雲端硬碟/交易倫_課程影音備份/01_Allen_工具篇/17_趨勢解析.mp4",
  [NOTE_WV_08]: "G:/我的雲端硬碟/交易倫_課程影音備份/01_Allen_工具篇/18_趨勢解析深入.mp4",
  [NOTE_LIST_01]: "G:/我的雲端硬碟/交易倫_課程影音備份/03_Allen_交易清單/111_日線圖交易訊號.mp4",
  [NOTE_LIST_02]: "G:/我的雲端硬碟/交易倫_課程影音備份/03_Allen_交易清單/112_多時框確認趨勢.mp4",
  [NOTE_LIST_03]: "G:/我的雲端硬碟/交易倫_課程影音備份/03_Allen_交易清單/113_MMXM_趨勢判斷模型.mp4",
  [NOTE_LIST_04]: "G:/我的雲端硬碟/交易倫_課程影音備份/03_Allen_交易清單/114_V 型態.mp4",
  [NOTE_LIST_05]: "G:/我的雲端硬碟/交易倫_課程影音備份/03_Allen_交易清單/115_道氏理論+波浪理論.mp4",
  [NOTE_LIST_09]: "G:/我的雲端硬碟/交易倫_課程影音備份/03_Allen_交易清單/119_交易品種.mp4",
  [NOTE_NOV_17]: "G:/我的雲端硬碟/交易倫_課程影音備份/02_Allen_基礎班(新手村)/17_交易的風險.mp4",
  [NOTE_NOV_23]: "G:/我的雲端硬碟/交易倫_課程影音備份/02_Allen_基礎班(新手村)/23_什麼時候可以做外匯交易.mp4",
  [NOTE_NOV_31]: "G:/我的雲端硬碟/交易倫_課程影音備份/02_Allen_基礎班(新手村)/31_期望值.mp4",
  [NOTE_29]: "G:/\u6211\u7684\u96F2\u7AEF\u786C\u789F/\u4EA4\u6613\u502B_\u8AB2\u7A0B\u5F71\u97F3\u5099\u4EFD/03_Allen_\u4EA4\u6613\u6E05\u55AE/139_\u52D5\u80FD\u56DE\u6D41_\u6700\u65B0\u66F4\u65B0.mp4",
  [NOTE_V5_D1]: "G:/我的雲端硬碟/交易倫_課程影音備份/08_v5.0_動能回流/第一天- 交易想法萌芽 & 圖表設置.mp4",
  [NOTE_V5_D2]: "G:/\u6211\u7684\u96F2\u7AEF\u786C\u789F/\u4EA4\u6613\u502B_\u8AB2\u7A0B\u5F71\u97F3\u5099\u4EFD/08_v5.0_\u52D5\u80FD\u56DE\u6D41/\u7B2C\u4E8C\u5929 - \u52D5\u80FD\u56DE\u6D41 \uFF08\u5B8C\u6574\u7248\uFF09.mp4",
  [NOTE_V5_D4]: "G:/我的雲端硬碟/交易倫_課程影音備份/08_v5.0_動能回流/第四天 - 賺大錢的最大秘密 - R倍數 （R- Multiple）.mp4",
  [NOTE_V5_D3]: "G:/\u6211\u7684\u96F2\u7AEF\u786C\u789F/\u4EA4\u6613\u502B_\u8AB2\u7A0B\u5F71\u97F3\u5099\u4EFD/08_v5.0_\u52D5\u80FD\u56DE\u6D41/\u7B2C\u4E09\u5929 - \u52D5\u80FD\u58D3\u7E2E\u7834\u4F4D.mp4",
  [NOTE_0721_RAW]: "G:/\u6211\u7684\u96F2\u7AEF\u786C\u789F/\u4EA4\u6613\u502B_\u8AB2\u7A0B\u5F71\u97F3\u5099\u4EFD/11_\u56DE\u653E\u76F4\u64AD\u4EA4\u6613/04_2026_Q3/\u300A\u4EA4\u6613\u76F4\u64AD\u300B0721 - \u65B0\u898F\u5247 - \u52D5\u80FD\u56DE\u6D41 & \u52D5\u80FD\u58D3\u7E2E\u7834\u58DE.mp4",
  [NOTE_0918]: "G:/我的雲端硬碟/交易倫_課程影音備份/11_回放直播交易/04_2026_Q3/《交易解剖》0918 - 非常棒的交易表現.mp4",
  [NOTE_0724]: "G:/\u6211\u7684\u96F2\u7AEF\u786C\u789F/\u4EA4\u6613\u502B_\u8AB2\u7A0B\u5F71\u97F3\u5099\u4EFD/11_\u56DE\u653E\u76F4\u64AD\u4EA4\u6613/04_2026_Q3/\u300A\u4EA4\u6613\u89E3\u5256\u300B0724 - A+ \u4EA4\u6613.mp4",
  [NOTE_1030]: "G:/\u6211\u7684\u96F2\u7AEF\u786C\u789F/\u4EA4\u6613\u502B_\u8AB2\u7A0B\u5F71\u97F3\u5099\u4EFD/11_\u56DE\u653E\u76F4\u64AD\u4EA4\u6613/05_2026_Q4/\u300A\u4EA4\u6613\u89E3\u5256\u300B1030 - \u5927\u5BB6\u90FD\u6709\u5404\u81EA\u7684\u89C0\u9EDE.mp4",
  [NOTE_1030_Q4]: "G:/\u6211\u7684\u96F2\u7AEF\u786C\u789F/\u4EA4\u6613\u502B_\u8AB2\u7A0B\u5F71\u97F3\u5099\u4EFD/11_\u56DE\u653E\u76F4\u64AD\u4EA4\u6613/05_2026_Q4/\u300A\u4EA4\u6613\u89E3\u5256\u300B1030 - \u5927\u5BB6\u90FD\u6709\u5404\u81EA\u7684\u89C0\u9EDE.mp4",
  [NOTE_1103]: "G:/\u6211\u7684\u96F2\u7AEF\u786C\u789F/\u4EA4\u6613\u502B_\u8AB2\u7A0B\u5F71\u97F3\u5099\u4EFD/11_\u56DE\u653E\u76F4\u64AD\u4EA4\u6613/05_2026_Q4/\u300A\u4EA4\u6613\u76F4\u64AD\u300B1103 - \u770B \u6211\u5982\u4F55\u7BA1\u7406A+\u7D1A\u5225\u7684\u4EA4\u6613.mp4",
  [NOTE_V7_D1]: "G:/\u6211\u7684\u96F2\u7AEF\u786C\u789F/\u4EA4\u6613\u502B_\u8AB2\u7A0B\u5F71\u97F3\u5099\u4EFD/10_v7.0_\u6D41\u52D5\u6027\u7CFB\u7D71/v7.0_day1_\u5167\u90E8 & \u5916\u90E8\u6D41\u52D5\u6027.mp4",
  [NOTE_V7_D2]: "G:/\u6211\u7684\u96F2\u7AEF\u786C\u789F/\u4EA4\u6613\u502B_\u8AB2\u7A0B\u5F71\u97F3\u5099\u4EFD/10_v7.0_\u6D41\u52D5\u6027\u7CFB\u7D71/v7.0_day2_\u4EA4\u6613\u5340\u9593 & \u5224\u65B7\u504F\u5411.mp4",
  [NOTE_V7_D3]: "G:/\u6211\u7684\u96F2\u7AEF\u786C\u789F/\u4EA4\u6613\u502B_\u8AB2\u7A0B\u5F71\u97F3\u5099\u4EFD/10_v7.0_\u6D41\u52D5\u6027\u7CFB\u7D71/v7.0_day3_\u4EA4\u6613\u578B\u614B & \u52A0\u5009\u7CFB\u7D71.mp4",
  [NOTE_V7_D4]: "G:/\u6211\u7684\u96F2\u7AEF\u786C\u789F/\u4EA4\u6613\u502B_\u8AB2\u7A0B\u5F71\u97F3\u5099\u4EFD/10_v7.0_\u6D41\u52D5\u6027\u7CFB\u7D71/v7.0_day4_\u6982\u7387\u7CFB\u7D71\u6846\u67B6.mp4",
  [NOTE_V7_D5]: "G:/我的雲端硬碟/交易倫_課程影音備份/10_v7.0_流動性系統/v7.0_day5_流動性簡化.mp4",
  ["Allen/回放《直播交易》+ 《交易解剖》/2026 第二季度/《交易直播》0504 - 賺了一筆，虧了一筆(整理).md"]: "G:/我的雲端硬碟/交易倫_課程影音備份/11_回放直播交易/03_2026_Q2/《交易直播》0504 - 賺了一筆，虧了一筆.mp4",
  ["Allen/回放《直播交易》+ 《交易解剖》/2025/《交易直播》1117 - 動能回流 完整流程(整理).md"]: "G:/我的雲端硬碟/交易倫_課程影音備份/11_回放直播交易/01_2025/《交易直播》1117 - 動能回流 完整流程.mp4"
};
var SEGMENT_NOTE_HINTS = [
  { kw: "工具篇02", notePath: NOTE_CDL_02, short: "工具篇02" },
  { kw: "工具篇03", notePath: NOTE_TL_03, short: "工具篇03" },
  { kw: "工具篇04", notePath: NOTE_SNR_04, short: "工具篇04" },
  { kw: "工具篇05", notePath: NOTE_SD_05, short: "工具篇05" },
  { kw: "工具篇06", notePath: NOTE_SD_06, short: "工具篇06" },
  { kw: "工具篇07", notePath: NOTE_WV_07, short: "工具篇07" },
  { kw: "工具篇08", notePath: NOTE_WV_08, short: "工具篇08" },
  { kw: "清單01", notePath: NOTE_LIST_01, short: "清單01" },
  { kw: "清單02", notePath: NOTE_LIST_02, short: "清單02" },
  { kw: "清單03", notePath: NOTE_LIST_03, short: "清單03" },
  { kw: "清單04", notePath: NOTE_LIST_04, short: "清單04" },
  { kw: "清單05", notePath: NOTE_LIST_05, short: "清單05" },
  { kw: "清單09", notePath: NOTE_LIST_09, short: "清單09" },
  { kw: "新手村1.7", notePath: NOTE_NOV_17, short: "新手村1.7" },
  { kw: "新手村2.3", notePath: NOTE_NOV_23, short: "新手村2.3" },
  { kw: "新手村3.1", notePath: NOTE_NOV_31, short: "新手村3.1" },
  { kw: "養成SOP", notePath: NOTE_SOP_3, short: "養成SOP" },
  { kw: "L0憲法", notePath: NOTE_CONST_ALLEN, short: "L0憲法" },
  { kw: "29\u8AB2", notePath: NOTE_29, short: "29\u8AB2" },
  { kw: "v5_day1", notePath: NOTE_V5_D1, short: "v5_day1" },
  { kw: "v5_day2", notePath: NOTE_V5_D2, short: "v5_day2" },
  { kw: "v5_day3", notePath: NOTE_V5_D3, short: "v5_day3" },
  { kw: "v5_day4", notePath: NOTE_V5_D4, short: "v5.0 Day4" },
  { kw: "0721", notePath: NOTE_0721_RAW, short: "0721 \u76F4\u64AD" },
  { kw: "0724", notePath: NOTE_0724, short: "0724 \u89E3\u5256" },
  { kw: "0918", notePath: NOTE_0918, short: "0918 解剖" },
  { kw: "1030", notePath: NOTE_1030_Q4, short: "1030 \u89E3\u5256" },
  { kw: "1103", notePath: NOTE_1103, short: "1103 \u76F4\u64AD" },
  { kw: "v7.0_day1", notePath: NOTE_V7_D1, short: "v7.0_day1" },
  { kw: "v7.0_day2", notePath: NOTE_V7_D2, short: "v7.0_day2" },
  { kw: "v7.0_day3", notePath: NOTE_V7_D3, short: "v7.0_day3" },
  { kw: "0504", notePath: "Allen/回放《直播交易》+ 《交易解剖》/2026 第二季度/《交易直播》0504 - 賺了一筆，虧了一筆(整理).md", short: "0504 直播" },
  { kw: "1117", notePath: "Allen/回放《直播交易》+ 《交易解剖》/2025/《交易直播》1117 - 動能回流 完整流程(整理).md", short: "1117 直播" },
  { kw: "v7.0_day4", notePath: NOTE_V7_D4, short: "v7.0_day4" },
  { kw: "v7.0_day5", notePath: NOTE_V7_D5, short: "v7.0_day5" }
];
function parseTimestampToSeconds(ts) {
  const parts = ts.trim().split(":").map((n) => Number(n));
  if (parts.some((n) => !Number.isFinite(n) || n < 0)) return 0;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return 0;
}
function resolveDiagramVideoJumps(source) {
  if (!source || !source.label) return [];
  const rawSegments = source.label.split(/\s+\/\s+/).map((s) => s.trim()).filter(Boolean);
  const results = [];
  const tsRegex = /\b(\d{1,2}:\d{2}(?::\d{2})?)(?:\s*\|\s*([^·/]+))?/g;
  for (const seg of rawSegments) {
    const cleanSeg = seg.replace(/^📺\s*/, "").trim();
    const matchedHint = SEGMENT_NOTE_HINTS.find((h) => cleanSeg.includes(h.kw));
    const notePath = matchedHint ? matchedHint.notePath : source.notePath;
    const videoPath = source.videoPath || NOTE_VIDEO_MAP[notePath] || "";
    if (!videoPath) continue;
    const courseLabel = matchedHint ? matchedHint.short : cleanSeg.split("\xB7")[0].trim() || "\u8AB2\u7A0B\u5F71\u7247";
    let m;
    tsRegex.lastIndex = 0;
    const TIMESTAMP_TOPICS = {
      [`${NOTE_29}#01:09`]: "\u56DB\u5206\u5C4F\u5B9A\u6848\u8207\u79FB\u9664 EMA20",
      [`${NOTE_29}#02:47`]: "\u91CD\u7D44\u65B0\u4E09\u5927\u62DB\u8207\u780D\u9664\u820A\u4E09\u62DB",
      [`${NOTE_29}#06:18`]: "4H/1H \u715E\u8ECA\u529B\u7AED\u8207 OB \u9AD8\u8CEA\u91CF\u5171\u8B58",
      [`${NOTE_V5_D4}#47:49`]: "浮盈 0.8~1.0R 止損砍半原課出處",
      [`${NOTE_29}#01:11`]: "四分屏定案與移除 EMA20",
      [`${NOTE_29}#06:57`]: "4H/1H 煞車力竭與影線/吞噬",
      [`${NOTE_V5_D2}#16:36`]: "1:3 盈虧比底線",
      [`${NOTE_V5_D2}#22:32`]: "平價保護 (BE)",
      [`${NOTE_V5_D2}#24:14`]: "1H EMA50 移動止損",
      [`${NOTE_V5_D2}#1:35:38`]: "實戰案例移動止損",
      [`${NOTE_0724}#10:09`]: "8 小時無動能時間止損",
      [`${NOTE_1030_Q4}#05:40`]: "倫敦盤無動能拖至紐約盤",
      [`${NOTE_0918}#03:45`]: "1D EMA50 與月樞軸線尷尬卡位",
      [`${NOTE_29}#09:30`]: "5M 強動能釋放 BOS、3M 抓 OB 與 OTE",
      [`${NOTE_29}#11:06`]: "\u9032\u5834\u555F\u52D5\u5F8C\u780D\u534A\u6B62\u640D\u81F3 -0.5R",
      [`${NOTE_29}#13:02`]: "亞盤高低點假突破加分共識",
      [`${NOTE_1103}#50:04`]: "\u9023\u4E09\u6B21\u53D7\u963B\u8B66\u8A0A\u2192 \u62C9\u7DCA\u6B62\u640D\u81F3 -0.5R",
      [`${NOTE_29}#08:49`]: "5M \u7834\u7D50\u69CB\u30013M \u6293 OB \u8207 -0.5R",
      [`${NOTE_29}#12:59`]: "\u4E9E\u76E4\u9AD8\u4F4E\u9EDE\u5047\u7A81\u7834\u52A0\u5206\u9805",
      [`${NOTE_V5_D2}#15:01`]: "5M \u5165\u5834\u9435\u5F8B\u8207 1:3R \u5E95\u7DDA",
      [`${NOTE_V5_D2}#21:02`]: "\u7BA1\u7406\u4E09\u76EE\u6A19\u8207\u79FB\u52D5\u6B62\u640D",
      [`${NOTE_V5_D2}#29:21`]: "\u65B0\u7B2C\u4E8C\u62DB 4H \u9806\u52E2\u5074\u63A8\u9032",
      [`${NOTE_V5_D2}#45:03`]: "\u65B0\u7B2C\u4E09\u62DB\u9006\u52E2\u9396 4H EMA50",
      [`${NOTE_V5_D3}#00:07`]: "\u7531\u4E0B\u800C\u4E0A\u56DB\u6642\u6846\u67B6\u69CB\u5206\u5DE5",
      [`${NOTE_V5_D3}#05:46`]: "15\uFF5E100K \u7A84\u7BB1\u8207\u4E09\u6B21\u89F8\u78B0",
      [`${NOTE_V5_D3}#10:39`]: "8/21 EMA \u9806\u6392\u8207\u907F\u958B 200SMA",
      [`${NOTE_V5_D3}#15:42`]: "\u5927\u5BE6\u9AD4\u6495\u88C2\u6700\u9577\u5F71\u7DDA\u7834\u4F4D",
      [`${NOTE_V5_D3}#19:15`]: "\u6578\u64DA\u898F\u907F\u8207 +1.2R \u6E1B\u5009 25%",
      [`${NOTE_V5_D3}#28:45`]: "4R \u6590\u6CE2\u9396\u5229 75% \u8207\u4E3B\u52D5\u7BA1\u7406",
      [`${NOTE_0721_RAW}#03:02`]: "\u8996\u89BA\u4E09\u5206\u6CD5\u9396\u7D14\u5F37\u52D5\u80FD\u65E5 K",
      [`${NOTE_0721_RAW}#09:19`]: "\u5254\u9664\u5305\u8986 K \u8207\u9577\u5F71\u7DDA\u898F\u7BC4",
      [`${NOTE_0721_RAW}#04:59`]: "1H \u6162\u8E29\u7981\u78B0\u6628\u65E5\u9AD8\u4F4E\u4F4D",
      [`${NOTE_0721_RAW}#21:16`]: "\u58D3\u7E2E\u7834\u58DE\u4E09\u5927\u8DEF\u7DDA\u8207 Limit \u639B\u55AE",
      [`${NOTE_0721_RAW}#21:51`]: "\u8DEF\u5F91\u4E00\uFF1A\u6628\u9AD8\u4F4E\u5167\u58D3\u7E2E\u76F4\u7834",
      [`${NOTE_0721_RAW}#23:04`]: "\u8DEF\u5F91\u4E8C\uFF1A\u5916\u5074 3\uFF5E5K \u4E8C\u6B21\u58D3\u7E2E",
      [`${NOTE_0721_RAW}#23:39`]: "\u8DEF\u5F91\u4E09\uFF1A\u5047\u7834\u56DE\u5167\u58D3\u7E2E\u53CD\u8F49 1:4",
      [`${NOTE_0724}#28:20`]: "\u639B\u55AE 2K\uFF0F1:1.2 \u64A4\u55AE\u8207\u9EDE\u5DEE\u5BE6\u52D9",
      [`${NOTE_1030_Q4}#`]: "\u7834\u4F4D\u6B62\u640D\u907F\u958B EMA200 \u7375\u6BBA\u5340",
      [`${NOTE_1103}#46:23`]: "EJ \u5BE6\u6230\uFF1A\u9000\u5316\u901A\u9053\u7E2E\u640D -0.5R",
      [`${NOTE_1103}#50:29`]: "\u9023\u4E09\u6B21\u53D7\u963B\u7ACB\u5373\u58D3\u640D -0.5R",
      [`${NOTE_V7_D1}#23:00`]: "\u5167\u5916\u90E8\u6D41\u52D5\u6027\u908A\u754C\u8207\u5916\u5074\u51FA\u624B",
      [`${NOTE_V7_D3}#00:00`]: "U \u8F49\u7834\u4F4D\u8207\u5B89\u5168\u640D 1:1.3R",
      [`${NOTE_V7_D3}#07:47`]: "QM\uFF0FW \u6383\uFF0F\u5F62\u614B\u56DE\u8ABF\u4F4D\u7F6E",
      [`${NOTE_V7_D3}#14:39`]: "\u982D\u80A9\u96D9\u6383\uFF0FPO3\uFF0F\u6A6B\u76E4\u58D3\u7E2E",
      [`${NOTE_V7_D3}#23:17`]: "1H \u7D93\u5178 K \u7C21\u5316\u8207\u7981\u539F\u5730\u91CD\u9032",
      [`${NOTE_V7_D3}#30:04`]: "\u6628\u65E5\u9AD8\u4F4E\u9EDE\u63A8\u6F14\u8207\u7981\u4E2D\u8EF8\u5167\u8017",
      [`${NOTE_V7_D3}#39:28`]: "50% \u58D3\u7E2E\u7D05\u7DDA\uFF0838.2%\uFF5E48%\uFF09",
      [`${NOTE_V7_D3}#53:44`]: "\u8077\u696D 10/20 EMA \u52A0\u5009\u7CFB\u7D71",
      [`${NOTE_0724}#09:46`]: "8 \u5C0F\u6642\uFF088 \u6839 1H\uFF09\u7121\u52D5\u80FD\u96E2\u5834",
      [`${NOTE_V5_D3}#54:36`]: "15M \u5165\u5834\u8207 4 \u5957\u7248\u9762\u5207\u63DB",
      [`${NOTE_V5_D3}#2:05:55`]: "\u9023\u8667 3/5/10 \u505C\u76E4\u8207\u4E0D\u904E\u591C\u7D05\u7DDA",
      [`${NOTE_V7_D2}#05:42`]: "1D \u5B9A\u5340\u9593\uFF0B1H Order Flow \u96D9\u6642\u6846",
      [`${NOTE_V7_D2}#40:45`]: "4H \u5B9A\u5340\u9593\uFF0B30M Order Flow \u65E5\u5167\u7B49\u50F9",
      [`${NOTE_V7_D2}#26:01`]: "\u9047\u963B\u52D5\u614B\u4FDD\u672C\u8207\u5206\u6279\u9396\u5229",
      [`${NOTE_V7_D4}#00:00`]: "100 \u7B46\u5C0F\u771F\u5009\u8A66\u7149\u8207\u671F\u671B\u503C\u5206\u7D1A"
    };
    while ((m = tsRegex.exec(cleanSeg)) !== null) {
      const timeLabel = m[1];
      const customTopic = m[2] ? m[2].trim() : "";
      const topic = customTopic || TIMESTAMP_TOPICS[`${notePath}#${timeLabel}`] || cleanSeg.split("\xB7")[0].trim() || "\u8AB2\u7A0B\u91CD\u9EDE\u7247\u6BB5";
      results.push({
        courseLabel,
        timeLabel,
        seconds: parseTimestampToSeconds(timeLabel),
        videoPath,
        notePath,
        topic
      });
    }
  }
  return results;
}
function buildNoteJumpHints(courseLabel, jumps, fallbackTitle = "") {
  const matched = Array.isArray(jumps)
    ? jumps.filter((j) => !courseLabel || j.courseLabel === courseLabel)
    : [];
  const list = matched.length > 0 ? matched : (Array.isArray(jumps) ? jumps : []);
  const times = list.map((j) => String(j.timeLabel || "").trim()).filter(Boolean);
  const rawTexts = list.map((j) => String(j.topic || "")).join(" ") || String(fallbackTitle || "");
  const kwSet = new Set();
  const cleanText = rawTexts.replace(/[、，。：；（）()【】「」｜|·/]/g, " ");
  for (const m of cleanText.matchAll(/[+-]?\d+(?:[.:]\d+)+[A-Za-z]?|[A-Za-z0-9]{2,}|[\u4e00-\u9fff]{2,}/g)) {
    const w = m[0];
    if (!["直播", "解剖", "課程", "重點", "片段", "標準", "規範", "規則", "與", "及", "的", "創"].includes(w)) {
      kwSet.add(w);
      if (/^[\u4e00-\u9fff]{4,}$/.test(w)) {
        for (let i = 0; i <= w.length - 2; i += 2) {
          kwSet.add(w.slice(i, i + 2));
        }
      }
    }
  }
  return { times, keywords: Array.from(kwSet).slice(0, 20) };
}
function renderNotesActionBtn(container, notes, onOpenNote, jumps = [], fallbackTitle = "") {
  if (!onOpenNote || !Array.isArray(notes) || notes.length === 0) return;
  if (notes.length === 1) {
    const n = notes[0];
    const btn = container.createEl("button", {
      cls: "tos-diag-action-btn",
      text: "\u{1F4C4} \u7B46\u8A18 \u2197"
    });
    btn.title = n.notePath;
    btn.onclick = (ev) => {
      ev.stopPropagation();
      onOpenNote(n.notePath, buildNoteJumpHints("", jumps, fallbackTitle));
    };
    return;
  }
  const first = notes[0];
  const btn = container.createEl("button", {
    cls: "tos-diag-action-btn",
    text: `\u{1F4C4} ${first.courseLabel} (+${notes.length - 1}) \u2197`
  });
  btn.title = "\u958B\u555F\u539F\u8AB2\u7B46\u8A18\uFF1A\n" + notes.map((n) => `\u2022 ${n.courseLabel}\uFF1A${n.notePath}`).join("\n");
  btn.onclick = (ev) => {
    ev.stopPropagation();
    const menu = new import_obsidian3.Menu();
    for (const n of notes) {
      menu.addItem((item) => {
        item.setTitle(`\u{1F4C4} ${n.courseLabel}`).onClick(() =>
          onOpenNote(n.notePath, buildNoteJumpHints(n.courseLabel, jumps, fallbackTitle))
        );
      });
    }
    menu.showAtMouseEvent(ev);
  };
}

function renderInlineSourceJumps(container, source, title, app, openNotePath) {
  if (!source) return;
  const jumps = resolveDiagramVideoJumps(source);
  const notes = resolveDiagramNotes(source);
  if (jumps.length === 0 && notes.length === 0) return;
  const row = container.createDiv({ cls: "tos-inline-jumps" });
  if (jumps.length > 0) {
    const first = jumps[0];
    const playBtn = row.createEl("button", {
      cls: "tos-diag-action-btn is-inline-jump",
      text: jumps.length > 1 ? `▶ ${first.timeLabel} (+${jumps.length - 1})` : `▶ ${first.timeLabel}`
    });
    playBtn.title = "直跳原課影片定位：\n" + jumps.map((j) => `• ${j.courseLabel} ${j.timeLabel}：${j.topic}`).join("\n");
    playBtn.onclick = (ev) => {
      ev.stopPropagation();
      new VideoJumpModal(app, title || "原課出處", jumps, 0, openNotePath).open();
    };
  }
  renderNotesActionBtn(row, notes, openNotePath, jumps, title || "原課出處");
}
function resolveDiagramNotes(source) {
  if (!source) return [];
  const rawSegments = (source.label || "").split(/\s+\/\s+/).map((s) => s.trim()).filter(Boolean);
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const seg of rawSegments) {
    const cleanSeg = seg.replace(/^📺\s*/, "").trim();
    const matchedHint = SEGMENT_NOTE_HINTS.find((h) => cleanSeg.includes(h.kw));
    const notePath = matchedHint ? matchedHint.notePath : source.notePath;
    if (!notePath || seen.has(notePath)) continue;
    seen.add(notePath);
    const courseLabel = matchedHint ? matchedHint.short : cleanSeg.split("\xB7")[0].trim() || "\u7B46\u8A18";
    out.push({ courseLabel, notePath });
  }
  if (source.notePath && !seen.has(source.notePath)) {
    const fallbackHint = SEGMENT_NOTE_HINTS.find((h) => h.notePath === source.notePath);
    out.push({ courseLabel: fallbackHint?.short || "\u7B46\u8A18", notePath: source.notePath });
  }
  return out;
}
var STRATEGY_DIAGRAMS = {
  rev_tf_4: {
    imgCode: "REV-01",
    title: "\u6A19\u6E96\u56DB\u5206\u5C4F\uFF5C1D / 4H / 1H / 5M \u8207\u552F\u4E00\u7D05 EMA50",
    svg: wrapSvg16x9(
      // 田字型四分屏中軸分隔線 + 頂部標題欄隔線
      `<line x1="600" y1="88" x2="600" y2="594" stroke="#ffffff" stroke-width="3" stroke-opacity="0.75"/><line x1="28" y1="340" x2="1172" y2="340" stroke="#ffffff" stroke-width="3" stroke-opacity="0.75"/><line x1="28" y1="88" x2="1172" y2="88" stroke="#ffffff" stroke-width="2" stroke-opacity="0.45"/><path d="M56 294 Q300 264 560 220" fill="none" stroke="#f23645" stroke-width="4"/>` + tvBar(110, 212, 46, true, 196, 272, 22) + tvBar(148, 174, 40, true, 160, 228, 22) + tvBar(186, 178, 32, false, 164, 224, 22) + tvBar(224, 146, 54, true, 132, 212, 22) + // 4H 格（右上）
      `<path d="M642 294 Q890 264 1144 220" fill="none" stroke="#f23645" stroke-width="4"/>` + tvBar(698, 210, 44, true, 196, 268, 22) + tvBar(736, 174, 38, true, 160, 226, 22) + tvBar(774, 182, 46, false, 168, 244, 22) + tvBar(812, 152, 52, true, 138, 218, 22) + // 1H 格（左下）
      `<path d="M56 544 Q300 516 560 472" fill="none" stroke="#f23645" stroke-width="4"/>` + tvBar(110, 462, 46, true, 448, 522, 22) + tvBar(148, 424, 40, true, 410, 478, 22) + tvBar(186, 434, 48, false, 420, 496, 22) + tvBar(224, 402, 54, true, 388, 470, 22) + // 5M 格（右下：Pivot 僅 P 線＋Killzones 底帶）
      `<rect x="642" y="380" width="128" height="196" fill="rgba(255,255,255,0.04)"/><rect x="820" y="380" width="140" height="196" fill="rgba(8,153,129,0.08)"/><line x1="642" y1="418" x2="1144" y2="418" stroke="#089981" stroke-width="2" stroke-dasharray="8 6"/><path d="M642 544 Q890 516 1144 472" fill="none" stroke="#f23645" stroke-width="4"/>` + tvBar(704, 462, 44, true, 448, 520, 20) + tvBar(738, 440, 36, false, 426, 492, 20) + tvBar(848, 468, 42, true, 452, 526, 20) + tvBar(882, 428, 48, true, 412, 490, 20) + // 第一層圖層：純白/綠/紅無陰影黑體文字＋矢量徽章
      `<text x="600" y="54" fill="#ffffff" font-size="32" font-weight="800" text-anchor="middle">\u6A19\u6E96\u56DB\u5206\u5C4F\u30FB\u7D10\u7D04\u6642\u5340\u30FB\u552F\u4E00\u7D05 EMA50</text><text x="56" y="132" fill="#ffffff" font-size="26" font-weight="800">1D\uFF08\u517C\u770B W1 / MN\uFF09</text><text x="56" y="164" fill="#ffffff" font-size="18" font-weight="600">FX365\uFF1A\u4E0A\u6708 / \u53BB\u5E74\u9AD8\u4F4E</text><text x="560" y="264" fill="#f23645" font-size="19" font-weight="700" text-anchor="end">EMA50</text><text x="642" y="132" fill="#ffffff" font-size="26" font-weight="800">4H</text><text x="642" y="164" fill="#ffffff" font-size="18" font-weight="600">FX365\uFF1A\u4E0A\u9031\u9AD8\u4F4E</text><text x="1144" y="264" fill="#f23645" font-size="19" font-weight="700" text-anchor="end">EMA50</text><text x="56" y="384" fill="#ffffff" font-size="26" font-weight="800">1H</text><text x="56" y="416" fill="#ffffff" font-size="18" font-weight="600">FX365\uFF1A\u6628\u65E5\u9AD8\u4F4E\uFF08PDH/PDL\uFF09</text><text x="560" y="516" fill="#f23645" font-size="19" font-weight="700" text-anchor="end">EMA50</text><text x="642" y="384" fill="#ffffff" font-size="26" font-weight="800">5M \u57F7\u884C\u5716</text><text x="1144" y="406" fill="#089981" font-size="18" font-weight="700" text-anchor="end">\u65E5/\u9031/\u6708 Pivot\uFF08\u50C5 P \u7DDA\uFF0C\u95DC S/R\uFF09</text><text x="1144" y="516" fill="#f23645" font-size="19" font-weight="700" text-anchor="end">EMA50</text><text x="890" y="566" fill="#ffffff" font-size="17" font-weight="700" text-anchor="middle">Killzones \u6642\u6BB5 \uFF0B Weekly Open</text>` + badgeNo(352, 632, 16) + `<text x="378" y="640" fill="#f23645" font-size="22" font-weight="800">\u56B4\u7981\u639B EMA20 \u6216 200 \u5E72\u64FE\u8996\u89BA\u5224\u65B7\uFF08OANDA \u6E90\uFF09</text>`
    ),
    caption: "\u5224\uFF1A1D/4H/1H/5M \u7D71\u4E00\u7D10\u7D04\u6642\u5340\uFF0C\u50C5\u7559\u552F\u4E00\u7D05 EMA50\uFF1B\u505A\uFF1A5M \u958B\u65E5\u9031\u6708\u6A1E\u8EF8\u7DDA\uFF08\u50C5\u7559 P \u7DDA\uFF0C\u95DC S/R\uFF09\u8207 Killzones",
    guardrail: "\u56B4\u7981\u639B EMA20 \u6216 200 \u5E72\u64FE\u8996\u89BA\u5224\u65B7\u3002",
    source: { label: "\u{1F4FA} 29\u8AB2 \u00B7 01:11 | \u7CBE\u7C21\u56DB\u5206\u5C4F\u4ECB\u9762", notePath: NOTE_29 }
  },
  rev_sub_1: {
    imgCode: "REV-06",
    title: "\u65B0\u7B2C\u4E00\u62DB\uFF5C1H\uFF0B4H \u540C\u6642\u56DE\u8ABF EMA50",
    svg: wrapSvg16x9(
      `<line x1="600" y1="18" x2="600" y2="657" stroke="#ffffff" stroke-width="3" stroke-opacity="0.75"/><path d="M48 532 Q300 492 554 416" fill="none" stroke="#f23645" stroke-width="4.5"/>` + tvBar(88, 370, 92, true, 352, 480, 26) + tvBar(128, 250, 120, true, 232, 386, 26) + tvBar(168, 254, 48, false, 240, 316, 24) + tvBar(206, 302, 54, false, 288, 370, 24) + tvBar(244, 356, 60, false, 342, 430, 24) + tvBar(282, 416, 56, false, 402, 496, 24) + tvBar(320, 352, 72, true, 336, 442, 26) + tvBar(360, 258, 94, true, 238, 368, 26) + // 右欄：1H 回調 EMA50 ＋ 等 5M BOS 進場
      `<path d="M646 532 Q900 492 1152 416" fill="none" stroke="#f23645" stroke-width="4.5"/><line x1="754" y1="230" x2="1146" y2="230" stroke="#ffffff" stroke-width="2" stroke-dasharray="8 6"/>` + tvBar(686, 362, 108, true, 348, 488, 26) + tvBar(726, 230, 132, true, 214, 376, 26) + tvBar(768, 232, 34, false, 220, 280, 18) + tvBar(796, 266, 36, false, 254, 316, 18) + tvBar(824, 302, 38, false, 290, 354, 18) + tvBar(852, 340, 40, false, 326, 394, 18) + tvBar(880, 380, 44, false, 366, 438, 18) + tvBar(908, 424, 46, false, 410, 488, 18) + `<line x1="917" y1="448" x2="1055" y2="144" stroke="#089981" stroke-width="2.6" stroke-dasharray="8 6"/><polyline points="1038,156 1055,144 1060,164" fill="none" stroke="#089981" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><text x="275" y="64" fill="#ffffff" font-size="32" font-weight="800" text-anchor="middle">4H \u540C\u6B65\u56DE\u8ABF EMA50</text>` + badgeOk(464, 54, 16) + `<text x="550" y="466" fill="#f23645" font-size="20" font-weight="700" text-anchor="end">4H EMA50</text><line x1="294" y1="484" x2="366" y2="554" stroke="#ffffff" stroke-width="2.2"/><circle cx="294" cy="484" r="6" fill="#ffffff"/><text x="374" y="562" fill="#ffffff" font-size="20" font-weight="700">\u56DE\u8ABF</text><text x="875" y="64" fill="#ffffff" font-size="32" font-weight="800" text-anchor="middle">1H \u540C\u6B65\u56DE\u8ABF EMA50</text>` + badgeOk(1064, 54, 16) + `<text x="1146" y="216" fill="#ffffff" font-size="20" font-weight="700" text-anchor="end">\u7B49 5M BOS \u78BA\u8A8D\u9032\u5834</text><text x="1148" y="466" fill="#f23645" font-size="20" font-weight="700" text-anchor="end">1H EMA50</text><line x1="917" y1="478" x2="962" y2="554" stroke="#ffffff" stroke-width="2.2"/><circle cx="917" cy="478" r="6" fill="#ffffff"/><text x="970" y="562" fill="#ffffff" font-size="20" font-weight="700">\u56DE\u8ABF</text>`
    ),
    caption: "\u5224\uFF1A1H \u56DE\u8ABF EMA50 \u4E14 4H \u540C\u6642\u56DE\u8ABF EMA50\uFF1B\u505A\uFF1A\u7B49 5M \u7834\u7D50\u69CB\uFF08BOS\uFF09\u78BA\u8A8D\u5F8C\u9032\u5834",
    source: { label: "\u{1F4FA} 29\u8AB2 \u00B7 02:47 | \u65B0\u4E09\u5927\u62DB\u6539\u52D5\u7E3D\u89BD", notePath: NOTE_29 }
  },
  rev_sub_2: {
    imgCode: "REV-07",
    title: "\u65B0\u7B2C\u4E8C\u62DB\uFF5C1H \u56DE\u8ABF EMA50\u30014H \u5728\u9806\u52E2\u5074",
    svg: wrapSvg16x9(
      `<line x1="600" y1="18" x2="600" y2="657" stroke="#ffffff" stroke-width="3" stroke-opacity="0.75"/><path d="M48 560 Q300 538 554 476" fill="none" stroke="#f23645" stroke-width="4.5"/>` + tvBar(88, 350, 92, true, 332, 458, 26) + tvBar(128, 240, 110, true, 224, 366, 26) + tvBar(168, 242, 34, false, 228, 290, 24) + tvBar(206, 276, 36, true, 262, 326, 24) + tvBar(244, 280, 32, false, 266, 328, 24) + tvBar(282, 246, 58, true, 228, 318, 26) + tvBar(322, 182, 64, true, 166, 262, 26) + // 右欄：1H 回調 EMA50
      `<path d="M646 532 Q900 492 1152 416" fill="none" stroke="#f23645" stroke-width="4.5"/>` + tvBar(686, 362, 108, true, 348, 488, 26) + tvBar(726, 230, 132, true, 214, 376, 26) + tvBar(768, 232, 34, false, 220, 280, 18) + tvBar(796, 266, 36, false, 254, 316, 18) + tvBar(824, 302, 38, false, 290, 354, 18) + tvBar(852, 340, 40, false, 326, 394, 18) + tvBar(880, 380, 44, false, 366, 438, 18) + tvBar(908, 424, 46, false, 410, 488, 18) + `<line x1="917" y1="448" x2="1055" y2="144" stroke="#089981" stroke-width="2.6" stroke-dasharray="8 6"/><polyline points="1038,156 1055,144 1060,164" fill="none" stroke="#089981" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><text x="275" y="64" fill="#ffffff" font-size="30" font-weight="800" text-anchor="middle">4H \u7DAD\u6301 EMA50 \u9806\u52E2\u5074</text>` + badgeOk(482, 54, 16) + `<text x="550" y="524" fill="#f23645" font-size="20" font-weight="700" text-anchor="end">4H EMA50</text><line x1="256" y1="312" x2="296" y2="394" stroke="#ffffff" stroke-width="2.2"/><circle cx="256" cy="312" r="6" fill="#ffffff"/><text x="304" y="402" fill="#ffffff" font-size="20" font-weight="700">\uFF08\u7BC0\u594F\u653E\u6162\uFF09</text><text x="875" y="64" fill="#ffffff" font-size="30" font-weight="800" text-anchor="middle">1H \u56DE\u8ABF EMA50 \u63A5\u529B</text>` + badgeOk(1062, 54, 16) + `<text x="1148" y="466" fill="#f23645" font-size="20" font-weight="700" text-anchor="end">1H EMA50</text><text x="1065" y="130" fill="#089981" font-size="20" font-weight="800" text-anchor="middle">\u9806\u65E5\u7DDA\u5EF6\u4F38\u5927\u7A7A\u9593</text><line x1="917" y1="478" x2="962" y2="554" stroke="#ffffff" stroke-width="2.2"/><circle cx="917" cy="478" r="6" fill="#ffffff"/><text x="970" y="562" fill="#ffffff" font-size="20" font-weight="700">\u56DE\u8ABF</text>`
    ),
    caption: "\u5224\uFF1A4H \u7DAD\u6301\u5728 EMA50 \u9806\u52E2\u5074\uFF08\u50C5\u7BC0\u594F\u653E\u6162\uFF09\uFF0C1H \u56DE\u8ABF EMA50\uFF1B\u505A\uFF1A\u9806\u65E5\u7DDA\u8DA8\u52E2\u5EF6\u4F38\u76EE\u6A19",
    source: { label: "\u{1F4FA} 29\u8AB2 \u00B7 02:47 | \u65B0\u4E09\u5927\u62DB\u6539\u52D5 / v5_day2 \u00B7 29:21 | \u9806\u8DA8\u52E2 4H \u672A\u78B0\u7DDA\u63A8\u9032", notePath: NOTE_V5_D2 }
  },
  rev_sub_3: {
    imgCode: "REV-08",
    title: "\u65B0\u7B2C\u4E09\u62DB\uFF5C1H \u56DE\u8ABF EMA50\u30014H \u5728\u53CD\u5074\uFF08\u504F\u9006\u52E2\uFF09",
    svg: wrapSvg16x9(
      `<line x1="600" y1="18" x2="600" y2="657" stroke="#ffffff" stroke-width="3" stroke-opacity="0.75"/><path d="M48 168 Q300 186 554 228" fill="none" stroke="#f23645" stroke-width="4.5"/><line x1="48" y1="208" x2="554" y2="208" stroke="#089981" stroke-opacity="0.75" stroke-width="2.4" stroke-dasharray="8 6"/>` + tvBar(78, 390, 96, false, 374, 502, 26) + tvBar(116, 486, 74, false, 470, 578, 26) + tvBar(154, 496, 56, true, 480, 588, 26) + tvBar(192, 412, 84, true, 396, 512, 26) + tvBar(230, 414, 38, false, 400, 468, 24) + tvBar(266, 356, 72, true, 340, 444, 26) + tvBar(304, 296, 60, true, 280, 372, 26) + `<line x1="317" y1="286" x2="380" y2="216" stroke="#089981" stroke-width="2.6" stroke-dasharray="7 5"/><circle cx="380" cy="216" r="6" fill="#089981"/><line x1="646" y1="168" x2="1152" y2="168" stroke="#089981" stroke-width="2.6" stroke-dasharray="9 6"/><path d="M646 538 Q900 502 1152 432" fill="none" stroke="#f23645" stroke-width="4.5"/>` + tvBar(686, 370, 106, true, 356, 494, 26) + tvBar(726, 260, 110, true, 244, 384, 26) + tvBar(768, 262, 34, false, 248, 310, 18) + tvBar(796, 296, 38, false, 282, 348, 18) + tvBar(824, 334, 40, false, 320, 388, 18) + tvBar(852, 374, 44, false, 360, 434, 18) + tvBar(880, 418, 46, false, 404, 486, 18) + `<line x1="889" y1="448" x2="1042" y2="184" stroke="#089981" stroke-width="2.6" stroke-dasharray="8 6"/><polyline points="1024,196 1042,184 1046,204" fill="none" stroke="#089981" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><text x="300" y="64" fill="#ffffff" font-size="30" font-weight="800" text-anchor="middle">4H \u4ECD\u5728 EMA50 \u53CD\u5074\uFF08\u504F\u9006\u52E2\uFF09</text><text x="550" y="152" fill="#f23645" font-size="20" font-weight="700" text-anchor="end">4H EMA50\uFF08\u5728\u4E0A\u65B9\uFF09</text><text x="550" y="244" fill="#089981" font-size="19" font-weight="700" text-anchor="end">\u4FDD\u5B88\u6B62\u76C8\u76EE\u6A19</text><text x="875" y="64" fill="#ffffff" font-size="30" font-weight="800" text-anchor="middle">1H \u56DE\u8ABF EMA50</text>` + badgeOk(1030, 54, 16) + `<text x="1148" y="152" fill="#089981" font-size="20" font-weight="800" text-anchor="end">\u6B62\u76C8\uFF1A4H EMA50 / \u65E5\u7DDA\u7D50\u69CB</text><text x="1148" y="492" fill="#f23645" font-size="20" font-weight="700" text-anchor="end">1H EMA50</text><line x1="889" y1="478" x2="940" y2="568" stroke="#ffffff" stroke-width="2.2"/><circle cx="889" cy="478" r="6" fill="#ffffff"/><text x="948" y="576" fill="#ffffff" font-size="20" font-weight="700">\u56DE\u8ABF</text>`
    ),
    caption: "\u5224\uFF1A1H \u56DE\u8ABF EMA50 \u4F46 4H \u4ECD\u5728 EMA50 \u53CD\u5074\uFF08\u504F\u9006\u52E2\uFF09\uFF1B\u505A\uFF1A\u4FDD\u5B88\u6B62\u76C8\u8A2D\u65BC 4H EMA50 \u6216\u65E5\u7DDA\u7D50\u69CB",
    guardrail: "\u504F\u9006\u52E2\u7D50\u69CB\uFF0C\u62B5 4H EMA50 \u6216\u65E5\u7DDA\u7D50\u69CB\u5B9C\u4FDD\u5B88\u6B62\u76C8\u3002",
    source: { label: "\u{1F4FA} 29\u8AB2 \u00B7 02:47 | \u65B0\u4E09\u5927\u62DB\u6539\u52D5 / v5_day2 \u00B7 45:03 | \u539F\u7B2C\u56DB\u62DB\u905E\u88DC\u70BA\u65B0\u7B2C\u4E09\u62DB", notePath: NOTE_V5_D2 }
  },
  rev_sub_ban: {
    imgCode: "REV-09",
    title: "\u539F\u7B2C\u4E09\u62DB\uFF5C\u6C38\u4E45\u6DD8\u6C70\uFF08\u52DD\u7387 38%\uFF09",
    svg: wrapSvg16x9(
      `<line x1="600" y1="18" x2="600" y2="657" stroke="#ffffff" stroke-width="3" stroke-opacity="0.75"/><path d="M48 492 Q300 468 554 422" fill="none" stroke="#f23645" stroke-width="4.5"/>` + tvBar(110, 320, 88, true, 304, 424, 26) + tvBar(150, 232, 88, true, 214, 336, 26) + tvBar(190, 236, 54, false, 222, 306, 24) + tvBar(228, 290, 64, false, 276, 370, 24) + tvBar(266, 354, 72, false, 340, 442, 24) + tvBar(304, 412, 46, false, 398, 474, 24) + // 右欄：1H 實體已跌破 EMA50
      `<path d="M646 320 Q900 326 1152 338" fill="none" stroke="#f23645" stroke-width="4.5"/>` + tvBar(686, 240, 62, true, 224, 316, 26) + tvBar(726, 200, 46, true, 184, 262, 26) + tvBar(766, 204, 86, false, 190, 306, 26) + tvBar(806, 290, 128, false, 276, 438, 28) + tvBar(846, 418, 96, false, 404, 534, 28) + badgeNo(1042, 440, 32) + // 第一層圖層：純白/綠/紅無陰影黑體文字＋矢量徽章
      `<text x="300" y="64" fill="#ffffff" font-size="32" font-weight="800" text-anchor="middle">4H \u96D6\u56DE\u8ABF\u5747\u7DDA</text><text x="550" y="466" fill="#f23645" font-size="20" font-weight="700" text-anchor="end">4H EMA50</text><line x1="316" y1="468" x2="366" y2="546" stroke="#ffffff" stroke-width="2.2"/><circle cx="316" cy="468" r="6" fill="#ffffff"/><text x="374" y="554" fill="#ffffff" font-size="20" font-weight="700">4H \u56DE\u8ABF\u5747\u7DDA</text><text x="875" y="64" fill="#ffffff" font-size="32" font-weight="800" text-anchor="middle">1H \u5BE6\u9AD4\u5DF2\u8DCC\u7834 EMA50</text>` + badgeNo(1078, 54, 16) + `<text x="1148" y="316" fill="#f23645" font-size="20" font-weight="700" text-anchor="end">1H EMA50</text><line x1="820" y1="396" x2="720" y2="482" stroke="#ffffff" stroke-width="2.5"/><circle cx="820" cy="396" r="6.5" fill="#ffffff"/><text x="650" y="514" fill="#f23645" font-size="21" font-weight="700">\u5BE6\u9AD4\u5DF2\u7A7F\u7834\u6536\u76E4</text><text x="1042" y="510" fill="#f23645" font-size="23" font-weight="800" text-anchor="middle">\u52DD\u7387\u50C5 38%</text><text x="1042" y="544" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">10 \u7B46\u8667 6.5 \u7B46\u30FB\u7121\u689D\u4EF6\u8DF3\u904E</text>`
    ),
    caption: "\u5224\uFF1A4H \u96D6\u78B0 EMA50 \u4F46 1H \u5BE6\u9AD4\u5DF2\u8DCC\u7834 EMA50\uFF08\u52DD\u7387\u7D04 38%\uFF0C10 \u7B46\u8667 6.5 \u7B46\uFF09",
    guardrail: "\u898B 1H \u5BE6\u9AD4\u8DCC\u7834 EMA50\uFF0C\u7121\u689D\u4EF6\u8DF3\u904E\u3002",
    source: { label: "\u{1F4FA} 29\u8AB2 \u00B7 02:47 | \u6DD8\u6C70\u52DD\u7387 38% \u820A\u7B2C\u4E09\u62DB", notePath: NOTE_29 }
  },
  rev_d1: {
    imgCode: "REV-02",
    title: "1D \u7D14\u5F37\u52D5\u80FD K \u7DDA\uFF08\u8996\u89BA\u4E09\u5206\u6CD5\uFF09",
    svg: wrapSvg16x9(
      `<line x1="600" y1="18" x2="600" y2="657" stroke="#ffffff" stroke-width="3" stroke-opacity="0.75"/><line x1="620" y1="365" x2="1180" y2="365" stroke="#ffffff" stroke-opacity="0.25" stroke-width="1.5"/><line x1="56" y1="120" x2="548" y2="120" stroke="#f23645" stroke-opacity="0.55" stroke-width="2" stroke-dasharray="8 6"/><path d="M56 572 Q300 548 548 508" fill="none" stroke="#f23645" stroke-width="4"/>` + tvBar(110, 446, 74, true, 428, 540, 36) + tvBar(166, 384, 62, true, 368, 464, 36) + tvBar(222, 232, 152, true, 220, 412, 44) + `<line x1="210" y1="284" x2="360" y2="284" stroke="#ffffff" stroke-opacity="0.7" stroke-width="2" stroke-dasharray="6 5"/><line x1="210" y1="348" x2="360" y2="348" stroke="#ffffff" stroke-opacity="0.35" stroke-width="1.6" stroke-dasharray="6 5"/><line x1="290" y1="220" x2="290" y2="134" stroke="#089981" stroke-width="2.6" stroke-dasharray="7 5"/><polyline points="278,148 290,134 302,148" fill="none" stroke="#089981" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>` + // 右上格：釘型 / 包覆重疊剔除
      tvBar(695, 224, 32, true, 108, 276, 30) + tvBar(875, 168, 76, false, 148, 268, 28) + tvBar(913, 150, 110, true, 130, 280, 28) + tvBar(951, 174, 72, false, 154, 266, 28) + badgeNo(676, 312, 16) + badgeNo(896, 312, 16) + // 右下格：實畫夾在月樞軸線與 1D EMA50 之間的尷尬卡位
      `<line x1="650" y1="435" x2="1150" y2="435" stroke="#f23645" stroke-width="2.6" stroke-dasharray="8 6"/><path d="M650 608 Q900 594 1150 572" fill="none" stroke="#f23645" stroke-width="4"/>` + tvBar(760, 482, 78, true, 462, 576, 36) + tvBar(818, 474, 72, false, 460, 566, 36) + badgeNo(1035, 512, 24) + // 第一層圖層：純白/綠/紅無陰影黑體文字＋矢量徽章
      `<text x="275" y="64" fill="#ffffff" font-size="32" font-weight="800" text-anchor="middle">\u5408\u683C 1D\uFF08\u524D\u6839\u5DF2\u6536\u76E4\uFF09</text>` + badgeOk(484, 54, 16) + `<text x="546" y="108" fill="#f23645" font-size="18" font-weight="700" text-anchor="end">\u6708\u6A1E\u8EF8\u7DDA\uFF08\u9059\u9060\u7121\u963B\uFF09</text><text x="546" y="556" fill="#f23645" font-size="18" font-weight="700" text-anchor="end">1D EMA50\uFF08\u9806\u52E2\u5728\u5F8C\u65B9\uFF09</text><text x="308" y="182" fill="#089981" font-size="20" font-weight="800">\u524D\u65B9\u7121\u969C\u7919</text><text x="372" y="274" fill="#089981" font-size="22" font-weight="800">\u6536\u76E4\u843D\u524D 1/3</text><line x1="266" y1="252" x2="364" y2="318" stroke="#ffffff" stroke-width="2.2"/><circle cx="266" cy="252" r="6" fill="#ffffff"/><text x="374" y="325" fill="#ffffff" font-size="20" font-weight="700">\u958B\u6536\u50F9\u5DEE\u660E\u986F\u30FB\u7121\u9577\u9006\u5F71</text><text x="875" y="64" fill="#ffffff" font-size="32" font-weight="800" text-anchor="middle">\u5254\u9664\u5F62\u614B\u30FB\u76F4\u63A5\u89C0\u671B</text>` + badgeNo(1068, 54, 16) + `<text x="702" y="319" fill="#ffffff" font-size="19" font-weight="700">\u91D8\u578B/\u9577\u9006\u5F71</text><text x="922" y="319" fill="#ffffff" font-size="19" font-weight="700">\u5305\u8986/\u9AD8\u91CD\u758A</text><text x="1148" y="422" fill="#f23645" font-size="18" font-weight="700" text-anchor="end">\u6708\u6A1E\u8EF8\u7DDA\uFF08P\uFF09</text><text x="1148" y="612" fill="#f23645" font-size="18" font-weight="700" text-anchor="end">1D EMA50</text><text x="1035" y="564" fill="#f23645" font-size="20" font-weight="700" text-anchor="middle">\u593E\u5728\u4E2D\u9593\u5361\u4F4D\u30FB\u89C0\u671B</text>`
    ),
    caption: "\u5224\uFF1A\u524D\u6839\u5DF2\u6536\u76E4\u65E5 K \u6536\u6975\u7AEF\u524D 1/3\uFF08\u62FF\u6389\u91D8\u578B\uFF0F\u541E\u566C\uFF0F\u5305\u8986\uFF0F\u6668\u661F\u591C\u661F\uFF0F\u9AD8\u91CD\u758A\uFF09\uFF1B\u505A\uFF1A\u78BA\u8A8D\u524D\u65B9\u7121 1D EMA50\uFF0F\u6708\u6A1E\u8EF8\u7DDA\u969C\u7919",
    guardrail: "\u593E\u5728 1D EMA50 \u8207\u6708\u6A1E\u8EF8\u7DDA\u9593\u5C6C\u5C37\u5C2C\u5361\u4F4D\uFF0C\u76F4\u63A5\u89C0\u671B\u3002",
    source: { label: "\u{1F4FA} 0721 \u76F4\u64AD\u65B0\u898F \u00B7 03:02 | \u53EA\u505A\u7D14\u5F37\u52D5\u80FD K \u00B7 09:19 | \u6536\u76E4\u6975\u7AEF\u524D 1/3 / 0918 \u89E3\u5256 \u00B7 03:45 | \u907F\u958B\u5747\u7DDA\u8207 Pivot \u5361\u4F4D", notePath: NOTE_0721_RAW }
  },
  rev_1h: {
    imgCode: "REV-03",
    title: "0721 \u65B0\u898F\uFF5C1H \u56DE\u8ABF\u4E0D\u78B0\u6628\u65E5\u9AD8\u4F4E\u4F4D",
    svg: wrapSvg16x9(
      `<line x1="600" y1="18" x2="600" y2="657" stroke="#ffffff" stroke-width="3" stroke-opacity="0.75"/><line x1="48" y1="138" x2="554" y2="138" stroke="#f23645" stroke-width="2.4" stroke-dasharray="10 6"/><line x1="48" y1="588" x2="554" y2="588" stroke="#f23645" stroke-width="2.4" stroke-dasharray="10 6"/><path d="M48 518 Q300 486 554 416" fill="none" stroke="#f23645" stroke-width="4.5"/>` + // 強動能釋放（2根陡峭大陽，留出左側上方純白文字區）
      tvBar(108, 392, 108, true, 380, 514, 28) + tvBar(146, 242, 150, true, 230, 404, 28) + // 低動能慢回調（6根極小實體緩降，第6根精準踩到 1H EMA50 y≈472）
      tvBar(184, 242, 28, false, 232, 284, 18) + tvBar(212, 270, 32, false, 258, 314, 18) + tvBar(240, 302, 28, true, 290, 342, 18) + tvBar(268, 326, 36, false, 314, 376, 18) + tvBar(296, 362, 46, false, 350, 422, 18) + tvBar(324, 408, 52, false, 396, 480, 18) + // 踩線後轉強
      tvBar(358, 352, 76, true, 336, 448, 24) + tvBar(394, 272, 80, true, 254, 368, 24) + // 右欄幾何：PDH + PDL + 先刺穿 PDH 再回調
      `<line x1="646" y1="138" x2="1152" y2="138" stroke="#f23645" stroke-width="2.4" stroke-dasharray="10 6"/><line x1="646" y1="588" x2="1152" y2="588" stroke="#f23645" stroke-width="2.4" stroke-dasharray="10 6"/><path d="M646 518 Q900 486 1152 416" fill="none" stroke="#f23645" stroke-width="4.5"/>` + tvBar(684, 340, 110, true, 324, 464, 26) + tvBar(722, 224, 116, true, 210, 354, 26) + tvBar(760, 118, 106, true, 98, 240, 26) + tvBar(798, 134, 96, false, 116, 248, 26) + tvBar(836, 230, 96, false, 214, 342, 26) + tvBar(874, 326, 98, false, 310, 442, 26) + tvBar(912, 406, 76, false, 390, 498, 26) + tvBar(950, 468, 72, false, 454, 556, 26) + tvBar(988, 520, 62, false, 506, 598, 26) + badgeNo(1082, 278, 28) + // 第一層圖層：純白/綠/紅無陰影黑體文字＋矢量徽章
      `<text x="275" y="64" fill="#ffffff" font-size="32" font-weight="800" text-anchor="middle">1H \u7559\u6628\u65E5\u9AD8\u4F4E\u4F4D\u5167</text>` + badgeOk(464, 54, 16) + `<text x="550" y="124" fill="#f23645" font-size="19" font-weight="700" text-anchor="end">\u6628\u65E5\u9AD8\u9EDE\uFF08PDH\uFF09</text><text x="550" y="618" fill="#f23645" font-size="19" font-weight="700" text-anchor="end">\u6628\u65E5\u4F4E\u9EDE\uFF08PDL\uFF09</text><text x="550" y="462" fill="#f23645" font-size="19" font-weight="700" text-anchor="end">1H EMA50</text><text x="260" y="182" fill="#089981" font-size="20" font-weight="800" text-anchor="middle">\u5168\u7A0B\u672A\u78B0 PDH / PDL</text><line x1="146" y1="300" x2="108" y2="232" stroke="#ffffff" stroke-width="2.2"/><circle cx="146" cy="300" r="5.5" fill="#ffffff"/><text x="48" y="218" fill="#ffffff" font-size="18" font-weight="700">\u5F37\u52D5\u80FD\u91CB\u653E</text><line x1="333" y1="472" x2="368" y2="542" stroke="#ffffff" stroke-width="2.2"/><circle cx="333" cy="472" r="6" fill="#ffffff"/><text x="376" y="550" fill="#ffffff" font-size="19" font-weight="700">\u4F4E\u52D5\u80FD\u56DE\u8ABF</text><text x="875" y="64" fill="#ffffff" font-size="32" font-weight="800" text-anchor="middle">\u5148\u78B0\u6628\u65E5\u9AD8\u4F4E\u4F4D</text>` + badgeNo(1038, 54, 16) + `<text x="1148" y="124" fill="#f23645" font-size="19" font-weight="700" text-anchor="end">\u6628\u65E5\u9AD8\u9EDE\uFF08PDH\uFF09</text><text x="1148" y="618" fill="#f23645" font-size="19" font-weight="700" text-anchor="end">\u6628\u65E5\u4F4E\u9EDE\uFF08PDL\uFF09</text><text x="1148" y="462" fill="#f23645" font-size="19" font-weight="700" text-anchor="end">1H EMA50</text><line x1="773" y1="106" x2="882" y2="188" stroke="#ffffff" stroke-width="2.5"/><circle cx="773" cy="106" r="6" fill="#ffffff"/><text x="892" y="195" fill="#f23645" font-size="20" font-weight="700">\u5148\u523A\u7A7F PDH</text><text x="1082" y="336" fill="#f23645" font-size="21" font-weight="800" text-anchor="middle">\u5047\u7A81\u7834\u98A8\u96AA</text><text x="1082" y="366" fill="#ffffff" font-size="19" font-weight="700" text-anchor="middle">\u4E00\u7968\u5426\u6C7A\u30FB\u8DF3\u904E</text>`
    ),
    caption: "\u5224\uFF1A1H \u5F37\u52D5\u80FD\u91CB\u653E\u5F8C\u4F4E\u52D5\u80FD\u56DE\u8ABF EMA50\uFF0C\u5168\u7A0B\u7559\u5728\u6628\u65E5\u9AD8\u4F4E\u4F4D\uFF08PDH/PDL\uFF09\u5167",
    guardrail: "\u56DE\u8ABF\u524D\u5148\u78B0\u5230\u6216\u7A81\u7834\u6628\u65E5\u9AD8\u4F4E\u4F4D\uFF0C\u76F4\u63A5\u8DF3\u904E\u3002",
    source: { label: "\u{1F4FA} 0721 \u76F4\u64AD\u65B0\u898F \u00B7 04:59 | 1H \u6162\u56DE\u8ABF EMA50 \u4E14\u7981\u78B0\u6628\u65E5\u9AD8\u4F4E", notePath: NOTE_0721_RAW }
  },
  rev_4h: {
    imgCode: "REV-04",
    title: "4H / 1H \u715E\u8ECA\u529B\u7AED\uFF08\u758A\u52A0 OB \u66F4\u4F73\uFF09",
    svg: wrapSvg16x9(
      `<defs><linearGradient id="rev04-ob-grad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#089981" stop-opacity="0.18"/><stop offset="30%" stop-color="#089981" stop-opacity="0.46"/><stop offset="100%" stop-color="#089981" stop-opacity="0.46"/></linearGradient></defs><line x1="600" y1="18" x2="600" y2="657" stroke="#ffffff" stroke-width="3" stroke-opacity="0.75"/><path d="M46 500 Q290 482 548 430" fill="none" stroke="#f23645" stroke-width="4.5"/>` + tvBar(108, 240, 72, false, 220, 336) + tvBar(150, 312, 68, false, 294, 405) + tvBar(192, 380, 48, false, 362, 518) + tvBar(234, 428, 36, false, 405, 536) + tvBar(276, 295, 169, true, 272, 474) + tvBar(318, 210, 85, true, 188, 310) + // 右欄幾何：1H EMA50 + 未測 OB
      `<path d="M645 480 Q900 462 1150 405" fill="none" stroke="#f23645" stroke-width="4.5"/><rect x="759" y="365" width="375" height="122" fill="url(#rev04-ob-grad)"/>` + tvBar(675, 290, 82, false, 268, 405) + tvBar(717, 372, 78, false, 355, 478) + tvBar(759, 365, 95, false, 350, 496) + tvBar(801, 250, 145, true, 226, 408) + tvBar(843, 175, 75, true, 152, 265) + tvBar(885, 200, 74, false, 184, 292) + tvBar(927, 274, 88, false, 258, 388) + tvBar(969, 340, 78, true, 320, 452) + tvBar(1011, 232, 108, true, 208, 355) + // 第一層圖層：FluxCharts 極簡白/綠/紅三色文字＋矢量徽章
      `<text x="300" y="64" fill="#ffffff" font-size="34" font-weight="800" text-anchor="middle">4H \u529B\u7AED\u8868\u614B\uFF081\uFF5E2 \u6839\uFF09</text><text x="546" y="472" fill="#f23645" font-size="20" font-weight="700" text-anchor="end">4H EMA50</text><line x1="247" y1="530" x2="365" y2="572" stroke="#ffffff" stroke-width="2.5"/><circle cx="247" cy="530" r="6" fill="#ffffff"/><text x="374" y="579" fill="#ffffff" font-size="21" font-weight="700">1\uFF5E2 \u6839\u9577\u5F71\u7DDA</text>` + badgeOk(554, 572, 15) + `<line x1="289" y1="322" x2="372" y2="270" stroke="#ffffff" stroke-width="2.5"/><circle cx="289" cy="322" r="6" fill="#ffffff"/><text x="380" y="277" fill="#ffffff" font-size="21" font-weight="700">\u5F37\u541E\u566C\u78BA\u8A8D</text>` + badgeOk(516, 270, 15) + `<text x="900" y="64" fill="#ffffff" font-size="30" font-weight="800" text-anchor="middle">1H EMA50\uFF08\u758A\u52A0 OB \u8CEA\u91CF\u66F4\u9AD8\uFF09</text><text x="1146" y="446" fill="#f23645" font-size="20" font-weight="700" text-anchor="end">1H EMA50</text><text x="1126" y="396" fill="#ffffff" font-size="20" font-weight="700" text-anchor="end">\u672A\u6E2C OB\uFF08\u52A0\u5206\uFF09</text><line x1="982" y1="435" x2="1032" y2="518" stroke="#ffffff" stroke-width="2.5"/><circle cx="982" cy="435" r="6" fill="#ffffff"/><text x="1040" y="525" fill="#ffffff" font-size="21" font-weight="700">\u9AD8\u8CEA\u91CF\u53CD\u8F49\u9EDE</text>` + badgeOk(1172, 518, 15) + badgeNo(738, 609, 15) + `<text x="765" y="616" fill="#f23645" font-size="21" font-weight="700">\u672A\u898B\u715E\u8ECA\u529B\u7AED\u524D\uFF0C\u4E0D\u76F2\u76EE\u9032\u5834</text>`
    ),
    caption: "判：1H 回調 EMA50 時，4H（1～2 根）與 1H 見長影線／釘形／吞噬即屬高勝率（在 1H OB / 4H 結構位反轉質量更高）；禁：未見煞車力竭前不盲目進場",
    source: { label: "\u{1F4FA} 29\u8AB2 \u00B7 06:57 | 4H/1H \u715E\u8ECA\u529B\u7AED\u8207\u7D50\u69CB\u5F62\u614B\u5171\u8B58", notePath: NOTE_29 }
  },
  rev_5m: {
    imgCode: "REV-05",
    title: "5M BOS \u7834\u7D50\u69CB + OB / OTE \u2265 1:3R",
    svg: wrapSvg16x9(
      `<defs><linearGradient id="rev05-ob-grad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#089981" stop-opacity="0.16"/><stop offset="30%" stop-color="#089981" stop-opacity="0.46"/><stop offset="100%" stop-color="#089981" stop-opacity="0.46"/></linearGradient></defs><line x1="48" y1="118" x2="780" y2="118" stroke="#089981" stroke-width="2.8" stroke-dasharray="10 7"/><line x1="150" y1="262" x2="780" y2="262" stroke="#ffffff" stroke-width="2.2" stroke-dasharray="9 6"/><rect x="256" y="392" width="510" height="122" fill="url(#rev05-ob-grad)"/><line x1="256" y1="428" x2="766" y2="428" stroke="#ffffff" stroke-opacity="0.65" stroke-width="1.8" stroke-dasharray="6 5"/><line x1="220" y1="572" x2="766" y2="572" stroke="#f23645" stroke-width="2.8"/>` + tvBar(88, 330, 74, false, 306, 424) + tvBar(130, 262, 68, true, 240, 345) + tvBar(172, 310, 78, false, 290, 412) + tvBar(214, 388, 72, false, 368, 488) + tvBar(256, 392, 98, false, 372, 526) + tvBar(298, 286, 126, true, 265, 428) + tvBar(340, 178, 108, true, 152, 302) + tvBar(382, 200, 68, false, 184, 292) + tvBar(424, 268, 74, false, 248, 365) + tvBar(466, 342, 80, false, 322, 452) + tvBar(508, 360, 74, true, 340, 468) + `<line x1="521" y1="428" x2="640" y2="132" stroke="#089981" stroke-width="2.6" stroke-dasharray="8 6"/><polyline points="622,144 640,132 645,152" fill="none" stroke="#089981" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><line x1="815" y1="18" x2="815" y2="657" stroke="#ffffff" stroke-width="3" stroke-opacity="0.75"/><line x1="836" y1="358" x2="1176" y2="358" stroke="#ffffff" stroke-opacity="0.25" stroke-width="1.5"/><line x1="860" y1="230" x2="1140" y2="230" stroke="#ffffff" stroke-width="1.8" stroke-dasharray="6 5"/>` + tvBar(880, 242, 48, false, 228, 305, 18) + tvBar(914, 198, 62, true, 184, 272, 18) + tvBar(948, 132, 68, true, 118, 212, 18) + tvBar(982, 92, 46, true, 78, 150, 18) + badgeNo(1072, 166, 30) + // 右下小圖：障礙壓頂 < 1:1.2R / 禁縮損 ❌
      `<line x1="860" y1="438" x2="1140" y2="438" stroke="#f23645" stroke-width="2.5" stroke-dasharray="7 5"/>` + tvBar(880, 505, 58, false, 492, 580, 18) + tvBar(914, 462, 66, true, 446, 540, 18) + `<line x1="860" y1="582" x2="1010" y2="582" stroke="#f23645" stroke-width="2.2"/>` + badgeNo(1072, 512, 30) + // 第一層圖層：FluxCharts 極簡白/綠/紅三色文字＋矢量徽章
      `<text x="415" y="62" fill="#ffffff" font-size="34" font-weight="800" text-anchor="middle">5M \u7834\u7D50\u69CB\uFF08BOS\uFF09\u56DE\u8ABF OB / OTE</text><text x="776" y="106" fill="#089981" font-size="20" font-weight="700" text-anchor="end">\u76EE\u6A19 TP \u2265 1:3R</text><text x="776" y="248" fill="#ffffff" font-size="20" font-weight="700" text-anchor="end">5M BOS \u7834\u7D50\u69CB</text><text x="762" y="416" fill="#ffffff" font-size="19" font-weight="700" text-anchor="end">OB\uFF08\u53EF\u5207 3M\uFF09/ OTE 61.8%~79%</text><line x1="521" y1="432" x2="606" y2="486" stroke="#ffffff" stroke-width="2.5"/><circle cx="521" cy="432" r="6.5" fill="#ffffff"/><text x="614" y="493" fill="#ffffff" font-size="21" font-weight="700">\u639B Limit \u9032\u5834</text>` + badgeOk(772, 486, 15) + `<text x="762" y="606" fill="#f23645" font-size="20" font-weight="700" text-anchor="end">\u5916\u5074 SL\uFF08\u56B4\u7981\u7E2E\u7A84\u6E4A\u6578\uFF09</text>` + badgeNo(914, 56, 17) + `<text x="944" y="64" fill="#f23645" font-size="30" font-weight="800">\u4E00\u7968\u5426\u6C7A</text><text x="1008" y="328" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">\u4E0D\u56DE\u8ABF\u8D77\u98DB\u30FB\u4E0D\u8FFD\u9AD8</text><text x="1090" y="424" fill="#f23645" font-size="18" font-weight="700" text-anchor="end">\u969C\u7919 &lt; 1:1.2R</text><text x="1008" y="632" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">\u7A7A\u9593\u4E0D\u8DB3 / \u7981\u7E2E\u640D\u6E4A\u6578</text>`
    ),
    caption: "\u5224\uFF1A5M \u5F37\u52D5\u80FD BOS \u4E14\u524D\u65B9\u7A7A\u9593 \u2265 1:3R\uFF1B\u505A\uFF1A\u6162\u56DE\u8ABF\u9032\u672A\u6E2C OB\uFF08\u53EF\u5207 3M\uFF09\uFF0FOTE 60%\uFF5E79%\uFF0F5M EMA50 \u639B\u9650\u50F9",
    guardrail: "\u4E0D\u56DE\u8ABF\u76F4\u63A5\u8D77\u98DB\u4E0D\u8FFD\u9AD8\uFF1B\u524D\u65B9\u969C\u7919\u62C9\u4E0D\u51FA 1:1~1.2R \u6216\u9760\u7E2E\u7A84\u6B62\u640D\u6E4A\u6578\u4E00\u5F8B\u8DF3\u904E\u3002",
    source: { label: "\u{1F4FA} 29\u8AB2 \u00B7 11:50 | 5M BOS \u6162\u56DE\u8ABF OB/OTE \u00B7 09:30 | \u56DE\u8ABF\u7D50\u69CB\u5B9A\u4F4D / v5_day2 \u00B7 15:40 | M5 \u627E\u5716\u5F62\u627E\u5171\u8B58 \u00B7 16:36 | 1:3 \u76C8\u8667\u6BD4\u5E95\u7DDA", notePath: NOTE_29 }
  },
  rev_tl_entry: {
    imgCode: "REV-10",
    title: "\u4e9e\u76e4\u5047\u7a81\u7834\u52a0\u5206\uff5c\u5f62\u614b\u56de\u8abf\u5c0d ASH/ASL \u5047\u7a81\u7834\u6536\u56de",
    svg: wrapSvg16x9(
      `<defs><linearGradient id="rev07-ob1-grad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#089981" stop-opacity="0.16"/><stop offset="30%" stop-color="#089981" stop-opacity="0.44"/><stop offset="100%" stop-color="#089981" stop-opacity="0.44"/></linearGradient><linearGradient id="rev07-ob2-grad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#089981" stop-opacity="0.16"/><stop offset="30%" stop-color="#089981" stop-opacity="0.44"/><stop offset="100%" stop-color="#089981" stop-opacity="0.44"/></linearGradient></defs><line x1="600" y1="18" x2="600" y2="657" stroke="#ffffff" stroke-width="3" stroke-opacity="0.75"/><line x1="76" y1="252" x2="560" y2="252" stroke="#ffffff" stroke-width="2" stroke-dasharray="8 6"/><rect x="148" y="376" width="390" height="106" fill="url(#rev07-ob1-grad)"/>` + tvBar(88, 316, 66, false, 302, 396, 22) + tvBar(124, 388, 36, false, 372, 514, 22) + tvBar(160, 344, 88, true, 330, 444, 24) + tvBar(198, 266, 78, true, 252, 356, 24) + tvBar(236, 188, 78, true, 172, 278, 24) + tvBar(274, 218, 54, false, 204, 286, 22) + tvBar(310, 272, 60, false, 258, 348, 22) + tvBar(346, 332, 66, false, 318, 416, 22) + `<line x1="357" y1="406" x2="450" y2="170" stroke="#089981" stroke-width="2.6" stroke-dasharray="8 6"/><polyline points="434,182 450,170 455,190" fill="none" stroke="#089981" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><line x1="646" y1="472" x2="1156" y2="472" stroke="#f23645" stroke-width="2.4" stroke-dasharray="9 6"/><line x1="744" y1="242" x2="1156" y2="242" stroke="#ffffff" stroke-width="2" stroke-dasharray="8 6"/><rect x="760" y="356" width="380" height="96" fill="url(#rev07-ob2-grad)"/>` + tvBar(678, 384, 58, false, 370, 456, 22) + tvBar(714, 418, 38, false, 404, 548, 22) + tvBar(750, 344, 96, true, 330, 452, 24) + tvBar(788, 256, 88, true, 242, 356, 24) + tvBar(826, 178, 78, true, 162, 268, 24) + tvBar(864, 210, 54, false, 196, 278, 22) + tvBar(900, 266, 60, false, 252, 342, 22) + tvBar(936, 326, 58, false, 312, 402, 22) + `<line x1="947" y1="392" x2="1044" y2="160" stroke="#089981" stroke-width="2.6" stroke-dasharray="8 6"/><polyline points="1028,172 1044,160 1049,180" fill="none" stroke="#089981" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><text x="275" y="64" fill="#ffffff" font-size="30" font-weight="800" text-anchor="middle">\u5E38\u898F\u9032\u5834\uFF08\u7121\u5047\u7A81\u7834\u4ECD\u505A\uFF09</text>` + badgeOk(486, 54, 16) + `<line x1="135" y1="504" x2="178" y2="592" stroke="#ffffff" stroke-width="2.2"/><circle cx="135" cy="504" r="6" fill="#ffffff"/><text x="186" y="599" fill="#ffffff" font-size="19" font-weight="700">\u2460 4H/1H \u529B\u7AED\u5F71\u7DDA\u6216\u541E\u566C</text><text x="558" y="238" fill="#ffffff" font-size="19" font-weight="700" text-anchor="end">\u2461 5M BOS \u7834\u7D50\u69CB</text><text x="546" y="362" fill="#ffffff" font-size="18" font-weight="700" text-anchor="end">\u672A\u6E2C OB\uFF08\u53EF\u5207 3M\uFF09/ OTE</text><line x1="357" y1="406" x2="386" y2="532" stroke="#ffffff" stroke-width="2.2"/><circle cx="357" cy="406" r="6" fill="#ffffff"/><text x="394" y="539" fill="#ffffff" font-size="19" font-weight="700">\u2462 \u56DE\u8ABF\u639B\u9650\u50F9</text><text x="875" y="64" fill="#ffffff" font-size="30" font-weight="800" text-anchor="middle">\u4E9E\u76E4\u5047\u7A81\u7834\uFF08\u9AD8\u52DD\u7387\u52A0\u5206\uFF09</text>` + badgeOk(1086, 54, 16) + `<text x="1154" y="228" fill="#ffffff" font-size="19" font-weight="700" text-anchor="end">\u2461 5M BOS \u7834\u7D50\u69CB</text><text x="1146" y="342" fill="#ffffff" font-size="18" font-weight="700" text-anchor="end">\u672A\u6E2C OB\uFF08\u53EF\u5207 3M\uFF09/ OTE</text><text x="1154" y="502" fill="#f23645" font-size="19" font-weight="700" text-anchor="end">\u4E9E\u76E4\u4F4E\u9EDE\uFF08\u6216\u9AD8\u9EDE\uFF09</text><line x1="725" y1="540" x2="770" y2="594" stroke="#ffffff" stroke-width="2.2"/><circle cx="725" cy="540" r="6" fill="#ffffff"/><text x="778" y="601" fill="#ffffff" font-size="19" font-weight="700">\u2460 \u4E9E\u76E4\u5047\u7A81\u7834\uFF0B4H/1H \u529B\u7AED\u5F71\u7DDA/\u541E\u566C</text>`
    ),
    caption: "\u5224\uff1a\u53cd\u8f49\u5716\u5f62\uff08\u982d\u80a9\uff0f\u96d9\u9802\u5e95\uff0fW \u5e95\uff0f\u4e09\u89d2\uff0f\u65d7\u5f62\uff09\u56de\u8abf\u6642\u5c0d\u4e9e\u76e4\u9ad8\u4f4e\u9ede\uff08ASH/ASL\uff09\u505a\u5047\u7a81\u7834\u6536\u56de\uff0c\u5c0d\u5f8c\u7e8c\u6240\u6709\u5716\u5f62\u52dd\u7387\u5927\u5e45\u52a0\u5206\uff1b\u505a\uff1a\u6700\u7406\u60f3\u65bc\u7d50\u69cb\u7834\u4f4d\u5f8c\u76f4\u56de\u672a\u6e2c OB\uff08\u53ef\u5207 3M\uff09\u639b Limit \u9032\u5834\uff08\u4e0d\u6df1\u56de\u4ea6\u53ef\u7834\u4f4d\u8ddf\u9032\uff09",
    guardrail: "\u50c5\u70ba\u52dd\u7387\u52a0\u5206\u9805\uff0c\u4e0d\u53ef\u7576\u4f5c\u5fc5\u8981\u689d\u4ef6\u786c\u7b49\uff1b\u672a\u898b\u7d50\u69cb\u7834\u4f4d\u5207\u52ff\u50c5\u6191\u5047\u7a81\u7834\u76f2\u8ffd\u3002",
    source: { label: "\u{1F4FA} 29\u8AB2 \u00B7 11:50 | 5M BOS \u6162\u56DE\u8ABF OB/OTE \u00B7 12:38 | \u5BE6\u76E4\u56DE\u8E29 OB \u9032\u5834 \u00B7 16:12 | \u4E9E\u76E4\u5047\u7A81\u7834\u52A0\u5206 / v5_day2 \u00B7 15:40 | M5 \u627E\u5716\u5F62\u627E\u5171\u8B58", notePath: NOTE_29 }
  },
  rev_tl_pattern: {
    imgCode: "REV-14",
    title: "5M \u5716\u8868\u5f62\u614b\u4e8c\u6b21\u5347\u7d1a\uff5c\u7834\u9838\u7dda\u56de\u8abf OB \u6216 EMA50",
    svg: wrapSvg16x9(`<text x="600" y="340" fill="#94A3B8" font-size="24" text-anchor="middle">REV-14 SVG</text>`),
    caption: "\u5224\uff1a5M \u820a\u5f62\u614b\uff08\u982d\u80a9\uff0f\u96d9\u9802\u5e95\uff0f\u6d77\u9f9c\u6e6f\uff0f\u4e09\u89d2\uff09\u9806 5M EMA50 \u7834\u9838\u7dda\uff1b\u505a\uff1a\u6539\u7b49\u56de\u8abf\u81f3\u300c\u4e0a\u65b9\u5b8c\u6574 OB\u300d\u6216\u8005\uff08OR\uff09\u300c\u9838\u7dda 5M EMA50\u300d\u518d\u639b\u55ae\u9032\u5834\uff08\u66f4\u5feb\u63a8 BE\u3001\u5927\u5e45\u964d\u4f4e\u8667\u640d R \u500d\u6578\uff09",
    guardrail: "\u7834\u9838\u7dda\u5207\u52ff\u76f2\u76ee\u8ffd\u50f9\uff0c\u66f4\u4e0d\u53ef\u70ba\u6e4a 1:3R \u800c\u786c\u62c9\u7a84\u6b62\u640d\uff08SL \u5fc5\u7f6e\u65bc\u5f62\u614b\u5916\u5074\uff09\u3002",
    source: { label: "\ud83d\udcfa v5_day2 \u00b7 15:40 | 5M \u820a\u5f62\u614b\u5165\u5834 / 29\u8ab2 \u00b7 18:20 | \u7834\u4f4d\u6539\u7b49\u56de\u8abf OB \u6216 5M EMA50", notePath: NOTE_29 }
  },
  rev_tl_be: {
    imgCode: "REV-11",
    title: "\u98A8\u96AA\u780D\u534A\u81F3 -0.5R\uFF08\u5009\u4F4D\u4E0D\u8B8A\u30FB\u62C9\u8FD1\u6B62\u640D\uFF09",
    svg: wrapSvg16x9(
      // 全寬演進：進場 → 達 0.8~1.0R / 連三次受阻 / 通道內小通道 → 強力拉近止損至 -0.5R
      `<line x1="60" y1="210" x2="1140" y2="210" stroke="#089981" stroke-opacity="0.7" stroke-width="2.4" stroke-dasharray="10 6"/><line x1="60" y1="340" x2="1140" y2="340" stroke="#ffffff" stroke-opacity="0.55" stroke-width="2" stroke-dasharray="8 6"/><line x1="60" y1="546" x2="520" y2="546" stroke="#f23645" stroke-width="3.2"/><line x1="390" y1="444" x2="1140" y2="444" stroke="#089981" stroke-width="3.2" stroke-dasharray="10 6"/>` + // K 線群組（起漲 → 三次受阻震盪／通道內小通道）
      tvBar(110, 340, 68, true, 326, 424, 30) + tvBar(156, 268, 72, true, 252, 354, 30) + tvBar(202, 224, 44, true, 210, 282, 30) + tvBar(248, 228, 42, false, 212, 286, 28) + tvBar(292, 244, 42, true, 212, 302, 28) + tvBar(336, 248, 40, false, 228, 306, 28) + tvBar(380, 246, 44, true, 212, 306, 28) + tvBar(424, 250, 38, false, 230, 304, 28) + tvBar(468, 248, 42, true, 214, 304, 28) + // 通道內小通道邊界斜虛線
      `<line x1="238" y1="214" x2="510" y2="214" stroke="#f23645" stroke-opacity="0.65" stroke-width="2" stroke-dasharray="6 5"/><line x1="238" y1="304" x2="510" y2="304" stroke="#f23645" stroke-opacity="0.65" stroke-width="2" stroke-dasharray="6 5"/><line x1="306" y1="158" x2="306" y2="202" stroke="#f23645" stroke-width="3"/><polyline points="296,190 306,202 316,190" fill="none" stroke="#f23645" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><line x1="394" y1="158" x2="394" y2="202" stroke="#f23645" stroke-width="3"/><polyline points="384,190 394,202 404,190" fill="none" stroke="#f23645" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><line x1="482" y1="158" x2="482" y2="202" stroke="#f23645" stroke-width="3"/><polyline points="472,190 482,202 492,190" fill="none" stroke="#f23645" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><polyline points="530,256 640,256 640,420" fill="none" stroke="#ffffff" stroke-width="3" stroke-dasharray="8 5"/><polyline points="628,404 640,420 652,404" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><line x1="450" y1="538" x2="450" y2="456" stroke="#089981" stroke-width="5"/><polyline points="434,476 450,456 466,476" fill="none" stroke="#089981" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><text x="600" y="62" fill="#ffffff" font-size="34" font-weight="800" text-anchor="middle">\u98A8\u96AA\u780D\u534A\u81F3 -0.5R\uFF08\u5009\u4F4D\u4E0D\u8B8A\u30FB\u62C9\u8FD1\u6B62\u640D\uFF09</text><text x="1140" y="196" fill="#089981" font-size="21" font-weight="800" text-anchor="end">\u9054 0.8\uFF5E1.0R \u76EE\u6A19\u5340</text><text x="394" y="138" fill="#f23645" font-size="21" font-weight="800" text-anchor="middle">\u9023\u4E09\u6B21\u53D7\u963B \uFF0F \u9000\u5316\u70BA\u901A\u9053\u5167\u5C0F\u901A\u9053</text><text x="664" y="316" fill="#ffffff" font-size="21" font-weight="700">\u6EFF\u8DB3\u4EFB\u4E00\u689D\u4EF6 \u2794 \u7ACB\u523B\u4E0A\u79FB\u6B62\u640D</text><text x="60" y="326" fill="#ffffff" font-size="20" font-weight="700">\u9032\u5834 Entry</text><text x="1140" y="428" fill="#089981" font-size="23" font-weight="800" text-anchor="end">\u65B0\u6B62\u640D -0.5R\uFF08\u98A8\u96AA\u780D\u534A\uFF09</text>` + badgeOk(1162, 420, 14) + `<text x="60" y="580" fill="#f23645" font-size="21" font-weight="700">\u539F\u6B62\u640D SL -1R</text>` + badgeNo(388, 622, 16) + `<text x="414" y="630" fill="#f23645" font-size="22" font-weight="800">\u52D5\u80FD\u56DE\u6D41\u56B4\u7981\u904E\u65E9\u90E8\u5206\u5E73\u5009\uFF08\u907F\u514D\u7A00\u91CB\u5927 R \u500D\u6578\uFF09</text>`
    ),
    caption: "\u505A\uFF1A\u9054 0.8~1.0R\u3001\u9023\u4E09\u6B21\u53D7\u963B\u6216\u9000\u5316\u70BA\u901A\u9053\u5167\u5C0F\u901A\u9053\u6642\u62C9\u8FD1\u6B62\u640D\u780D\u534A\u81F3 -0.5R\uFF08\u5009\u4F4D\u4E0D\u8B8A\uFF09\uFF1B\u7981\uFF1A\u52D5\u80FD\u56DE\u6D41\u56B4\u7981\u904E\u65E9\u90E8\u5206\u5E73\u5009",
    guardrail: "\u52D5\u80FD\u56DE\u6D41\u56B4\u7981\u904E\u65E9\u90E8\u5206\u5E73\u5009\uFF0C\u907F\u514D\u7A00\u91CB\u5927 R \u500D\u6578\u3002",
    source: { label: "\u{1F4FA} v5_day4 \u00B7 47:49 | \u5747\u8667\u63A7\u5236 -0.5R / 29\u8AB2 \u00B7 11:06 | \u76E1\u5FEB\u98A8\u96AA\u780D\u534A\u8207\u63A8 BE / 1103 \u76F4\u64AD \u00B7 50:04 | \u9023\u4E09\u6B21\u53D7\u963B\u58D3\u7E2E\u6B62\u640D", notePath: "Allen/\u56DE\u653E\u300A\u76F4\u64AD\u4EA4\u6613\u300B+ \u300A\u4EA4\u6613\u89E3\u5256\u300B/2026 \u7B2C\u56DB\u5B63\u5EA6/\u300A\u4EA4\u6613\u76F4\u64AD\u300B1103 - \u770B \u6211\u5982\u4F55\u7BA1\u7406A+\u7D1A\u5225\u7684\u4EA4\u6613(\u6574\u7406).md" }
  },
  rev_tl_trail: {
    imgCode: "REV-12",
    title: "\u5E73\u50F9\u4FDD\u8B77\uFF08BE\uFF09\u8207 1H EMA50 \u4E09\u968E\u79FB\u52D5\u6B62\u640D",
    svg: wrapSvg16x9(
      // 嚴格對齊 Allen v5_day2 原意：
      // ① 觸 Pivot 推 BE → ② 沿 1H EMA50「後方（下方）」階梯移損 → ③ 大浮盈升級緊追 1H 結構前低 → 打破 1H 結構鎖利出場
      `<line x1="68" y1="366" x2="420" y2="366" stroke="#089981" stroke-opacity="0.78" stroke-width="2.2" stroke-dasharray="8 6"/><line x1="68" y1="500" x2="302" y2="500" stroke="#ffffff" stroke-opacity="0.55" stroke-width="2" stroke-dasharray="6 6"/><line x1="302" y1="500" x2="456" y2="500" stroke="#089981" stroke-width="2.6" stroke-dasharray="8 5"/><line x1="68" y1="582" x2="338" y2="582" stroke="#f23645" stroke-width="2.6"/><path d="M140 536 Q580 468 1050 264" fill="none" stroke="#f23645" stroke-width="3.6"/><line x1="302" y1="366" x2="302" y2="500" stroke="#ffffff" stroke-opacity="0.7" stroke-width="2" stroke-dasharray="5 4"/><line x1="328" y1="576" x2="328" y2="508" stroke="#089981" stroke-width="4"/><polyline points="317,523 328,508 339,523" fill="none" stroke="#089981" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><polyline points="456,500 456,474 542,474 542,444 645,444" fill="none" stroke="#089981" stroke-width="2.6" stroke-dasharray="7 4"/><line x1="496" y1="496" x2="496" y2="478" stroke="#089981" stroke-width="3.2"/><polyline points="488,487 496,478 504,487" fill="none" stroke="#089981" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><line x1="590" y1="470" x2="590" y2="448" stroke="#089981" stroke-width="3.2"/><polyline points="582,457 590,448 598,457" fill="none" stroke="#089981" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><line x1="662" y1="300" x2="945" y2="300" stroke="#089981" stroke-width="2.8" stroke-dasharray="8 5"/><line x1="742" y1="386" x2="742" y2="308" stroke="#089981" stroke-width="4"/><polyline points="731,323 742,308 753,323" fill="none" stroke="#089981" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + // K 線群組（1H EMA50 回調進場 → 觸 Pivot → 沿 EMA50 創高 → 大浮盈形成 1H 結構前低 → 打破 1H 結構鎖利出場）
      tvBar(210, 496, 56, true, 482, 558, 24) + tvBar(250, 438, 58, true, 424, 506, 24) + tvBar(290, 354, 84, true, 340, 450, 24) + tvBar(330, 360, 42, false, 346, 414, 22) + tvBar(370, 396, 38, false, 382, 446, 22) + tvBar(410, 346, 82, true, 332, 438, 24) + tvBar(450, 278, 68, true, 264, 358, 24) + tvBar(490, 284, 52, false, 270, 348, 22) + tvBar(530, 256, 78, true, 242, 344, 24) + tvBar(570, 188, 68, true, 174, 266, 24) + tvBar(610, 196, 54, false, 182, 264, 22) + tvBar(650, 248, 40, false, 234, 300, 22) + tvBar(690, 208, 80, true, 194, 298, 24) + tvBar(730, 134, 74, true, 120, 218, 24) + tvBar(770, 106, 32, true, 92, 148, 24) + // 後續價格回落打破 1H 結構前低，交由移動止損鎖利出場
      tvBar(836, 122, 52, false, 108, 188, 22) + tvBar(874, 174, 76, false, 160, 264, 22) + tvBar(912, 250, 82, false, 236, 346, 22) + // 關鍵互動節點圓點（進場、觸 Pivot、1H 結構前低、打破 1H 結構出場）
      `<circle cx="222" cy="500" r="6" fill="#ffffff"/><circle cx="302" cy="366" r="6.5" fill="#ffffff"/><circle cx="662" cy="300" r="6.5" fill="#ffffff"/><circle cx="923" cy="300" r="6.5" fill="#ffffff"/><text x="600" y="52" fill="#ffffff" font-size="32" font-weight="800" text-anchor="middle">\u5E73\u50F9\u4FDD\u8B77\uFF08BE\uFF09\u8207 1H EMA50 \u4E09\u968E\u79FB\u52D5\u6B62\u640D</text><text x="48" y="352" fill="#089981" font-size="19" font-weight="800">Pivot \u6A1E\u8EF8\u7DDA</text><text x="48" y="464" fill="#ffffff" font-size="18" font-weight="700">\u2460 \u89F8 Pivot \u77AC\u9593</text><text x="48" y="490" fill="#089981" font-size="19" font-weight="800">\u63A8 BE \u5E73\u50F9\u4FDD\u8B77</text>` + badgeOk(182, 483, 12) + `<text x="48" y="610" fill="#f23645" font-size="18" font-weight="700">\u539F\u6B62\u640D SL</text><line x1="542" y1="474" x2="542" y2="538" stroke="#ffffff" stroke-opacity="0.55" stroke-width="1.8" stroke-dasharray="4 4"/><text x="542" y="562" fill="#ffffff" font-size="19" font-weight="700" text-anchor="middle">\u2461 \u6CBF 1H EMA50 \u5F8C\u65B9\u968E\u68AF\u79FB\u640D</text><line x1="776" y1="300" x2="800" y2="412" stroke="#ffffff" stroke-opacity="0.65" stroke-width="2"/><circle cx="776" cy="300" r="4.5" fill="#ffffff"/><text x="808" y="419" fill="#089981" font-size="19" font-weight="800">\u2462 \u5927\u6D6E\u76C8\u7DCA\u8FFD 1H \u7D50\u69CB\u524D\u4F4E</text><text x="808" y="96" fill="#089981" font-size="19" font-weight="800">\u5927\u6D6E\u76C8\u30FB\u4E0D\u8A2D\u56FA\u5B9A\u6B62\u76C8</text><text x="1056" y="254" fill="#f23645" font-size="19" font-weight="700">1H EMA50</text><line x1="923" y1="300" x2="956" y2="300" stroke="#ffffff" stroke-width="2.2"/><text x="962" y="307" fill="#ffffff" font-size="18" font-weight="800">\u6253\u7834 1H \u7D50\u69CB\u9396\u5229\u51FA\u5834</text>` + badgeOk(1164, 300, 12) + badgeNo(360, 636, 14) + `<text x="384" y="643" fill="#f23645" font-size="19" font-weight="800">\u4E0D\u63D0\u524D\u624B\u52D5\u5E73\u5009\uFF0C\u4EA4\u7D66\u79FB\u52D5\u6B62\u640D\u8B93\u5229\u6F64\u5954\u8DD1</text>`
    ),
    caption: "\u5224\uFF1A1.\u79FB\u98A8\u96AA\u21922.\u6700\u5927\u5316\u21923.\u9396\u5229\u6F64\uFF1B\u505A\uFF1A\u89F8 Pivot \u63A8 BE \u2192 \u8DDF 1H EMA50 \u5F8C\u65B9\u79FB\u640D \u2192 \u812B\u96E2\u6539\u9010\u968E\u9396 1H \u524D\u4F4E\uFF08\u9047 1H \u7834\u7D50\u69CB\u8A2D 5M \u8B66\u5831\uFF0F\u6025\u5674\uFF0F\u8CBC\u7DDA\u5373\u9396\uFF09\uFF1B\u7981\uFF1A\u6C92\u4FE1\u5FC3\u4E5F\u9396\u7DCA\uFF0C\u7D55\u4E0D\u76F4\u63A5\u4E82\u5E73",
    guardrail: "\u6C92\u4FE1\u5FC3\u6642\u53EF\u5C07\u6B62\u640D\u9396\u5F97\u66F4\u7DCA\uFF0C\u7D55\u4E0D\u56E0\u60C5\u7DD2\u7DCA\u5F35\u76F4\u63A5\u624B\u52D5\u5E73\u5009\uFF1B\u6BCF\u6642\u6BB5\u6216\u6BCF\u5929\u770B\u4E00\u6B21\u5373\u53EF\uFF0C\u514D\u76EF\u76E4\u3002",
    source: { label: "\u{1F4FA} v5_day2 \xB7 24:14 \xB7 28:02 \xB7 1:35:38 \xB7 1:37:30", notePath: NOTE_V5_D2 }
  },
  rev_tl_time_exit: {
    imgCode: "REV-13",
    title: "8 \u5C0F\u6642\u6642\u9593\u6B62\u640D\uFF5C\u6A6B\u76E4\u7121\u52D5\u80FD\u4E3B\u52D5\u96E2\u5834",
    svg: wrapSvg16x9(
      `<defs><linearGradient id="rev13-ob" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#089981" stop-opacity="0.16"/><stop offset="100%" stop-color="#089981" stop-opacity="0.34"/></linearGradient></defs><line x1="600" y1="88" x2="600" y2="625" stroke="#ffffff" stroke-width="2.5" stroke-opacity="0.6"/><rect x="66" y="344" width="490" height="72" fill="none" stroke="#ffffff" stroke-opacity="0.45" stroke-width="2" stroke-dasharray="7 5"/><line x1="66" y1="448" x2="556" y2="448" stroke="#f23645" stroke-width="2.4"/>` + tvBar(88, 366, 42, true, 354, 418, 22) + tvBar(132, 372, 34, false, 358, 416, 22) + tvBar(176, 368, 36, true, 356, 412, 22) + tvBar(220, 374, 32, false, 360, 414, 22) + tvBar(264, 366, 38, true, 354, 412, 22) + tvBar(308, 372, 34, false, 358, 414, 22) + tvBar(352, 368, 36, true, 356, 412, 22) + tvBar(396, 374, 34, false, 360, 416, 22) + // 右側掃損後才飛（示意久盤先掃再飛風險）
      tvBar(454, 402, 56, false, 392, 468, 22) + tvBar(496, 290, 128, true, 276, 428, 22) + `<line x1="88" y1="306" x2="88" y2="322" stroke="#ffffff" stroke-opacity="0.85" stroke-width="2"/><line x1="418" y1="306" x2="418" y2="322" stroke="#ffffff" stroke-opacity="0.85" stroke-width="2"/><line x1="88" y1="314" x2="418" y2="314" stroke="#ffffff" stroke-opacity="0.85" stroke-width="2"/><circle cx="407" cy="390" r="6" fill="#ffffff"/><line x1="407" y1="390" x2="310" y2="508" stroke="#ffffff" stroke-width="2"/><rect x="656" y="366" width="470" height="84" fill="url(#rev13-ob)"/><line x1="656" y1="490" x2="1126" y2="490" stroke="#f23645" stroke-width="2.4"/>` + tvBar(688, 292, 74, true, 278, 378, 24) + tvBar(738, 346, 56, false, 332, 416, 24) + tvBar(788, 328, 44, true, 316, 396, 24) + tvBar(838, 352, 52, false, 340, 418, 24) + tvBar(888, 336, 42, true, 324, 398, 24) + tvBar(938, 356, 54, false, 342, 422, 24) + tvBar(998, 404, 102, false, 392, 514, 24) + `<circle cx="950" cy="398" r="6" fill="#ffffff"/><line x1="950" y1="398" x2="890" y2="516" stroke="#ffffff" stroke-width="2"/><text x="600" y="54" fill="#ffffff" font-size="32" font-weight="800" text-anchor="middle">8 \u5C0F\u6642\u6642\u9593\u6B62\u640D\uFF5C\u7121\u52D5\u80FD\u5373\u4E3B\u52D5\u5E73\u5009\u96E2\u5834</text><text x="310" y="138" fill="#ffffff" font-size="24" font-weight="800" text-anchor="middle">\u60C5\u5883 \u2460 \u6A6B\u76E4\u6EFF 8 \u6839 1H \u7121\u52D5\u80FD</text><text x="253" y="298" fill="#ffffff" font-size="19" font-weight="800" text-anchor="middle">\u9023\u8D70 8 \u6839 1H\uFF088 \u5C0F\u6642\uFF09\u6A6B\u76E4\u4E0D\u63A8</text><text x="66" y="472" fill="#f23645" font-size="18" font-weight="800">\u539F\u6B62\u640D SL</text><text x="310" y="532" fill="#ffffff" font-size="20" font-weight="800" text-anchor="middle">\u7B2C 8 \u6839\u6536\u7DDA\u4E3B\u52D5\u4FDD\u672C\u96E2\u5834</text>` + badgeOk(454, 525, 14) + `<text x="310" y="570" fill="#f23645" font-size="18" font-weight="700" text-anchor="middle">\u4E45\u76E4\u300C\u5148\u6383\u640D\u518D\u98DB\u300D\u9060\u9AD8\u65BC\u65E9\u5E73\u76F4\u63A5\u98DB</text><text x="890" y="138" fill="#ffffff" font-size="24" font-weight="800" text-anchor="middle">\u60C5\u5883 \u2461 OB \u5C62\u89F8\u4E0D\u5F48\uFF08\u52D5\u80FD\u6D88\u8017\uFF09</text><text x="890" y="346" fill="#089981" font-size="20" font-weight="800" text-anchor="middle">\u591A\u6B21\u56DE\u8ABF OB \u537B\u7121\u6CD5\u885D\u51FA</text><text x="656" y="514" fill="#f23645" font-size="18" font-weight="800">\u539F\u6B62\u640D SL</text><text x="890" y="538" fill="#ffffff" font-size="20" font-weight="800" text-anchor="middle">\u4E3B\u52D5\u624B\u52D5\u5E73\u5009\uFF08\u512A\u65BC\u6E1B\u534A\u786C\u625B\uFF09</text>` + badgeOk(1062, 531, 14) + badgeNo(340, 636, 14) + `<text x="364" y="643" fill="#f23645" font-size="19" font-weight="800">\u56B4\u7981\u65BC\u6B7B\u5BC2\u6A6B\u76E4\u5C07\u6B62\u640D\u6E1B\u534A\u786C\u625B\uFF0C\u6D88\u8017\u5FC3\u614B\u4E14\u6613\u88AB\u6383\u640D</text>`
    ),
    caption: "\u5224\uFF1A\u9032\u5834\u5F8C\u9023\u8D70 8 \u6839 1H \u7121\u52D5\u80FD\uFF0C\u6216 OB \u5C62\u89F8\u7121\u6CD5\u885D\u51FA\uFF1B\u505A\uFF1A\u7ACB\u5373\u4E3B\u52D5\u624B\u52D5\u5E73\u5009\u4FDD\u672C\u96E2\u5834",
    guardrail: "\u4E45\u76E4\u5148\u6383\u640D\u518D\u98DB\u7684\u6A5F\u7387\u9060\u9AD8\u65BC\u96E2\u5834\u5F8C\u76F4\u63A5\u98DB\uFF0C\u52FF\u6E1B\u534A\u786C\u625B\u3002",
    source: { label: "\u{1F4FA} 0724 \u89E3\u5256 \u00B7 10:09 | \u6A6B\u76E4\u6EFF 8 \u5C0F\u6642\u7121\u52D5\u80FD\u96E2\u5834 / 1030 \u89E3\u5256 \u00B7 05:40 | \u8DE8\u76E4\u6574\u6642\u6BB5\u63A8\u4E0D\u52D5\u624B\u52D5\u5E73\u5009", notePath: NOTE_0724 }
  },
  sq_sub_1: {
    imgCode: "BRK-07",
    title: "\u2460 \u5167\u7E2E\u76F4\u7834\u6628\u9AD8\u4F4E\uFF080721 \u6700\u9AD8\u52DD\u7B97\uFF09",
    svg: wrapSvg16x9(
      // 全寬實盤操作：PDH/PDL 內 15~100K 窄箱（8/21 順排）→ 撕裂最長影線直破 → 回調結構 Limit 進場＋SL 放窄箱底外側＋TP ≥1:2R
      `<line x1="68" y1="260" x2="1132" y2="260" stroke="#f23645" stroke-width="2.4" stroke-dasharray="9 6"/><line x1="68" y1="134" x2="1132" y2="134" stroke="#089981" stroke-width="2.4" stroke-dasharray="8 5"/><line x1="68" y1="546" x2="1132" y2="546" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="8 6"/><rect x="242" y="294" width="420" height="90" fill="none" stroke="#089981" stroke-width="2" stroke-dasharray="7 5"/><line x1="242" y1="396" x2="900" y2="396" stroke="#f23645" stroke-width="2.4"/><line x1="242" y1="296" x2="730" y2="296" stroke="#ffffff" stroke-opacity="0.45" stroke-width="1.6" stroke-dasharray="5 4"/><path d="M80 510 Q380 442 880 326" fill="none" stroke="#ffffff" stroke-width="3"/><path d="M80 546 Q380 478 880 366" fill="none" stroke="#f23645" stroke-width="3"/>` + tvBar(96, 446, 52, true, 434, 510, 22) + tvBar(142, 392, 58, true, 378, 462, 22) + tvBar(188, 338, 56, true, 324, 406, 22) + tvBar(258, 312, 52, true, 296, 376, 22) + tvBar(304, 322, 46, false, 304, 380, 22) + tvBar(350, 310, 54, true, 296, 376, 22) + tvBar(396, 320, 48, false, 304, 380, 22) + tvBar(442, 312, 52, true, 296, 376, 22) + tvBar(488, 324, 46, false, 306, 382, 22) + tvBar(534, 310, 54, true, 296, 376, 22) + tvBar(580, 320, 46, false, 304, 380, 22) + tvBar(626, 312, 50, true, 298, 374, 22) + tvBar(698, 186, 134, true, 172, 334, 24) + tvBar(752, 214, 72, false, 200, 296, 22) + tvBar(804, 146, 86, true, 134, 246, 24) + `<circle cx="763" cy="292" r="6" fill="#ffffff"/><line x1="763" y1="292" x2="880" y2="288" stroke="#ffffff" stroke-width="2"/><circle cx="453" cy="296" r="5.5" fill="#ffffff"/><line x1="453" y1="296" x2="453" y2="196" stroke="#ffffff" stroke-width="2"/><line x1="826" y1="176" x2="926" y2="144" stroke="#089981" stroke-width="3" stroke-dasharray="7 4"/><polyline points="910,139 926,144 915,158" fill="none" stroke="#089981" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><text x="600" y="52" fill="#ffffff" font-size="32" font-weight="800" text-anchor="middle">\u2460 \u5167\u7E2E\u76F4\u7834\u6628\u9AD8\u4F4E\uFF080721 \u6700\u9AD8\u52DD\u7B97\uFF09</text><text x="1128" y="122" fill="#089981" font-size="19" font-weight="800" text-anchor="end">TP \u76EE\u6A19\uFF08\u2265 1:2R\uFF09</text><text x="1128" y="248" fill="#f23645" font-size="18" font-weight="800" text-anchor="end">\u6628\u65E5\u9AD8\u9EDE PDH\uFF08\u6216 PDL\uFF09</text><text x="1128" y="572" fill="#ffffff" font-size="17" font-weight="700" text-anchor="end">\u6628\u65E5\u4F4E\u9EDE PDL</text><text x="453" y="184" fill="#ffffff" font-size="19" font-weight="700" text-anchor="middle">15\uFF5E100K \u7A84\u7BB1\uFF08\u2265 3 \u89F8\uFF0B\u6700\u9577\u5F71\u7DDA\uFF09</text><text x="888" y="294" fill="#089981" font-size="19" font-weight="800">\u7D50\u69CB\u639B Limit \u9032\u5834</text>` + badgeOk(1078, 287, 13) + `<text x="900" y="422" fill="#f23645" font-size="18" font-weight="800" text-anchor="end">SL \u653E\u58D3\u7E2E\u7D50\u69CB\u5916\u5074</text><text x="896" y="338" fill="#ffffff" font-size="17" font-weight="700">8EMA / 21EMA \u9806\u6392</text>`
    ),
    caption: "\u5224\uFF1APDH/PDL \u5167\u5F62\u6210 15\uFF5E100 \u6839\u7A84\u5E45\u58D3\u7E2E\uFF08\u22653 \u89F8\uFF09\uFF1B\u505A\uFF1A\u5F37\u52D5\u80FD\u5927\u5BE6\u9AD4\u6495\u88C2\u6700\u9577\u5F71\u7DDA\u76F4\u63A5\u7834\u51FA",
    source: { label: "\u{1F4FA} 0721 \u76F4\u64AD\u65B0\u898F \xB7 21:36 | \u2460 \u6628\u9AD8\u4F4E\u5167\u5F37\u52D5\u80FD\u76F4\u7834\uFF08\u6700\u9AD8\u8CEA\u91CF\uFF09", notePath: NOTE_0721_RAW }
  },
  sq_sub_2: {
    imgCode: "BRK-08",
    title: "\u2461 \u5916\u5074\u4E8C\u6B21\u58D3\u7E2E\u518D\u7834\u4F4D",
    svg: wrapSvg16x9(
      // 全寬實盤操作：衝出 PDH 外側 → 形成 3~5K 窄箱（貼 8EMA）→ 破位進場＋SL 放窄箱底外側＋TP ≥1:2R
      `<line x1="68" y1="436" x2="1132" y2="436" stroke="#f23645" stroke-width="2.4" stroke-dasharray="9 6"/><line x1="68" y1="126" x2="1132" y2="126" stroke="#089981" stroke-width="2.4" stroke-dasharray="8 5"/><rect x="406" y="266" width="318" height="82" fill="none" stroke="#089981" stroke-width="2" stroke-dasharray="7 5"/><line x1="406" y1="362" x2="960" y2="362" stroke="#f23645" stroke-width="2.4"/><path d="M100 520 Q480 426 960 298" fill="none" stroke="#ffffff" stroke-width="3.2"/><path d="M100 556 Q480 466 960 344" fill="none" stroke="#f23645" stroke-width="3"/>` + tvBar(110, 456, 54, true, 442, 524, 22) + tvBar(162, 396, 64, true, 382, 472, 22) + tvBar(214, 338, 62, true, 324, 412, 22) + tvBar(266, 282, 58, true, 268, 354, 22) + tvBar(318, 296, 42, false, 282, 350, 22) + tvBar(424, 284, 46, true, 270, 344, 22) + tvBar(472, 294, 42, false, 278, 348, 22) + tvBar(520, 282, 46, true, 270, 342, 22) + tvBar(568, 292, 44, false, 276, 346, 22) + tvBar(616, 284, 46, true, 270, 344, 22) + tvBar(664, 294, 42, false, 278, 346, 22) + tvBar(746, 174, 124, true, 160, 310, 24) + tvBar(798, 206, 54, false, 192, 274, 22) + tvBar(850, 138, 76, true, 126, 226, 24) + `<circle cx="227" cy="368" r="5.5" fill="#ffffff"/><line x1="227" y1="368" x2="180" y2="236" stroke="#ffffff" stroke-width="2"/><circle cx="568" cy="270" r="5.5" fill="#ffffff"/><line x1="568" y1="270" x2="568" y2="188" stroke="#ffffff" stroke-width="2"/><circle cx="809" cy="264" r="6" fill="#ffffff"/><line x1="809" y1="264" x2="914" y2="254" stroke="#ffffff" stroke-width="2"/><line x1="872" y1="154" x2="964" y2="134" stroke="#089981" stroke-width="3" stroke-dasharray="7 4"/><text x="600" y="52" fill="#ffffff" font-size="32" font-weight="800" text-anchor="middle">\u2461 \u5916\u5074\u4E8C\u6B21\u58D3\u7E2E\u518D\u7834\u4F4D</text><text x="1128" y="114" fill="#089981" font-size="19" font-weight="800" text-anchor="end">TP \u76EE\u6A19\uFF08\u2265 1:2R\uFF09</text><text x="180" y="222" fill="#ffffff" font-size="19" font-weight="700" text-anchor="middle">\u2460 \u5148\u885D\u51FA\u908A\u754C\u5916\u5074</text><text x="568" y="176" fill="#089981" font-size="19" font-weight="800" text-anchor="middle">\u2461 \u5916\u5074 3\uFF5E5 \u6839\u7A84\u7BB1\uFF08\u8CBC 8EMA\uFF09</text><text x="922" y="260" fill="#089981" font-size="19" font-weight="800">\u2462 \u7D50\u69CB / \u7834\u4F4D\u9032\u5834</text>` + badgeOk(1108, 253, 13) + `<text x="960" y="388" fill="#f23645" font-size="18" font-weight="800" text-anchor="end">SL \u653E\u5916\u5074\u7A84\u7BB1\u5E95\u7AEF</text><text x="1128" y="464" fill="#f23645" font-size="18" font-weight="800" text-anchor="end">\u6628\u65E5\u9AD8\u9EDE PDH\uFF08\u6216 PDL\uFF09</text>` + badgeNo(340, 616, 14) + `<text x="364" y="623" fill="#f23645" font-size="19" font-weight="800">8EMA \u82E5\u9060\u96E2\u812B\u7BC0\u7981\u8FFD\uFF0C\u7D14\u5167\u90E8\u9707\u76EA\u4E00\u5F8B\u8DF3\u904E</text>`
    ),
    caption: "\u5224\uFF1A\u5148\u885D\u51FA PDH/PDL \u5916\u5074\u5F62\u6210 3\uFF5E5 \u6839\u4EE5\u4E0A\u7A84\u7BB1\uFF1B\u505A\uFF1A\u78BA\u8A8D\u7DCA\u8CBC 8EMA \u84C4\u529B\u5F8C\u518D\u7834\u4F4D",
    source: { label: "\u{1F4FA} 0721 \u76F4\u64AD\u65B0\u898F \xB7 23:04 | \u2461 \u6628\u9AD8\u4F4E\u5916\u5074\u4E8C\u6B21\u58D3\u7E2E\u518D\u7834\u4F4D", notePath: NOTE_0721_RAW }
  },
  sq_sub_3: {
    imgCode: "BRK-09",
    title: "\u2462 \u5047\u7834\u56DE\u5167\u58D3\u7E2E\u53CD\u8F49\uFF081:4\uFF09",
    svg: wrapSvg16x9(
      // 全寬實盤操作：衝破 PDH → 跌回區間內縮 → 第1框碰8/21＋第2框貼8EMA → 破位/結構進場＋SL放窄箱頂外側＋TP 1:4
      `<line x1="68" y1="220" x2="1132" y2="220" stroke="#f23645" stroke-width="2.4" stroke-dasharray="9 6"/><line x1="440" y1="274" x2="960" y2="274" stroke="#f23645" stroke-width="2.4"/><line x1="68" y1="574" x2="1132" y2="574" stroke="#089981" stroke-width="2.4" stroke-dasharray="8 5"/><rect x="440" y="290" width="320" height="84" fill="none" stroke="#089981" stroke-width="2" stroke-dasharray="7 5"/><path d="M280 180 Q540 240 940 374" fill="none" stroke="#ffffff" stroke-width="3"/><path d="M280 150 Q540 206 940 332" fill="none" stroke="#f23645" stroke-width="3"/>` + tvBar(110, 290, 68, true, 276, 372, 22) + tvBar(164, 224, 68, true, 210, 304, 22) + tvBar(218, 146, 80, true, 132, 240, 22) + tvBar(272, 154, 96, false, 138, 264, 22) + tvBar(326, 250, 74, false, 236, 338, 22) + tvBar(454, 308, 46, false, 294, 368, 22) + tvBar(502, 316, 42, true, 300, 368, 22) + tvBar(550, 306, 48, false, 294, 368, 22) + tvBar(598, 314, 44, true, 298, 368, 22) + tvBar(646, 308, 46, false, 294, 366, 22) + tvBar(694, 314, 42, true, 298, 366, 22) + tvBar(788, 352, 142, false, 338, 508, 24) + tvBar(842, 462, 74, false, 448, 550, 22) + `<circle cx="284" cy="220" r="6" fill="#ffffff"/><line x1="284" y1="220" x2="352" y2="128" stroke="#ffffff" stroke-width="2"/><circle cx="600" cy="290" r="5.5" fill="#ffffff"/><line x1="600" y1="290" x2="600" y2="438" stroke="#ffffff" stroke-width="2"/><circle cx="799" cy="374" r="6" fill="#ffffff"/><line x1="799" y1="374" x2="902" y2="410" stroke="#ffffff" stroke-width="2"/><line x1="876" y1="510" x2="948" y2="564" stroke="#089981" stroke-width="3" stroke-dasharray="8 5"/><polyline points="932,566 948,564 943,548" fill="none" stroke="#089981" stroke-width="3"/><text x="600" y="52" fill="#ffffff" font-size="32" font-weight="800" text-anchor="middle">\u2462 \u5047\u7834\u56DE\u5167\u58D3\u7E2E\u53CD\u8F49\uFF08\u53EF\u6293 1:4\uFF09</text><text x="1128" y="206" fill="#f23645" font-size="18" font-weight="800" text-anchor="end">\u6628\u65E5\u9AD8\u9EDE PDH\uFF08\u6216 PDL\uFF09</text><text x="360" y="124" fill="#f23645" font-size="18" font-weight="800">\u2460 \u885D\u7834\u6628\u9AD8\u5F8C\u5F37\u52D5\u80FD\u8DCC\u56DE\u5340\u9593\u5167</text><text x="960" y="262" fill="#f23645" font-size="18" font-weight="800" text-anchor="end">SL \u653E\u7A84\u7BB1\u9802\u7AEF\u5916\u5074</text><text x="600" y="462" fill="#ffffff" font-size="18" font-weight="700" text-anchor="middle">\u2461 \u7B2C 1 \u6846\u78B0 8/21\uFF0B\u7B2C 2 \u6846\u8CBC 8EMA \u7121\u969C</text><text x="910" y="416" fill="#089981" font-size="19" font-weight="800">\u2462 \u7834\u4F4D\u7D50\u69CB\u9032\u5834</text>` + badgeOk(1082, 409, 13) + `<text x="1128" y="602" fill="#089981" font-size="19" font-weight="800" text-anchor="end">TP \u76EE\u6A19\uFF1A\u53CD\u8F49\u5927 R\uFF081:4\uFF09</text>`
    ),
    caption: "\u5224\uFF1A\u885D\u7834 PDH/PDL \u5F8C\u5F37\u52D5\u80FD\u8DCC\u56DE\u5167\u90E8\u58D3\u7E2E\uFF0C\u4E14\u7B2C 2 \u6642\u6846\u8CBC 8EMA \u7121\u969C\uFF1B\u505A\uFF1A\u7B2C 1 \u6642\u6846\u78B0 8/21 EMA \u9806\u6392\u6293 1:4 \u53CD\u8F49",
    source: { label: "\u{1F4FA} 0721 \u76F4\u64AD\u65B0\u898F \xB7 23:39 | \u2462 \u5047\u7A81\u7834\u56DE\u5167\u58D3\u7E2E\u53CD\u8F49", notePath: NOTE_0721_RAW }
  },
  sq_sub_4: {
    imgCode: "BRK-10",
    title: "\u9006\u5927\u6846\u77ED\u6253\uFF08\u6B62\u76C8\u9396\u6B7B OB\uFF09",
    svg: wrapSvg16x9(
      // 雙欄對照：左＝空間 ≥ 1:2R 合法短打 ✅ ｜ 右＝空間不足 1:2R 或雙障礙 跳過 ❌
      `<defs><linearGradient id="brk01-l-ob" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#f23645" stop-opacity="0.16"/><stop offset="100%" stop-color="#f23645" stop-opacity="0.44"/></linearGradient><linearGradient id="brk01-r-ob" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#f23645" stop-opacity="0.16"/><stop offset="100%" stop-color="#f23645" stop-opacity="0.44"/></linearGradient></defs><line x1="600" y1="18" x2="600" y2="657" stroke="#ffffff" stroke-width="3" stroke-opacity="0.75"/><rect x="74" y="138" width="460" height="62" fill="url(#brk01-l-ob)"/><line x1="74" y1="200" x2="534" y2="200" stroke="#f23645" stroke-width="2.2" stroke-dasharray="8 6"/><line x1="74" y1="454" x2="496" y2="454" stroke="#ffffff" stroke-width="2" stroke-dasharray="6 5"/><line x1="74" y1="564" x2="410" y2="564" stroke="#f23645" stroke-width="2.4"/>` + tvBar(100, 466, 48, true, 452, 526, 22) + tvBar(140, 456, 44, false, 444, 512, 22) + tvBar(180, 462, 42, true, 448, 514, 22) + tvBar(228, 366, 92, true, 352, 470, 24) + tvBar(276, 282, 84, true, 268, 378, 24) + tvBar(324, 204, 78, true, 194, 294, 24) + `<line x1="418" y1="208" x2="418" y2="446" stroke="#089981" stroke-width="3.2"/><polyline points="408,224 418,208 428,224" fill="none" stroke="#089981" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><line x1="418" y1="462" x2="418" y2="556" stroke="#f23645" stroke-width="3.2"/><rect x="666" y="302" width="460" height="62" fill="url(#brk01-r-ob)"/><line x1="666" y1="364" x2="1126" y2="364" stroke="#f23645" stroke-width="2.2" stroke-dasharray="8 6"/><line x1="666" y1="454" x2="1088" y2="454" stroke="#ffffff" stroke-width="2" stroke-dasharray="6 5"/><line x1="666" y1="564" x2="1002" y2="564" stroke="#f23645" stroke-width="2.4"/>` + tvBar(710, 466, 48, true, 452, 526, 22) + tvBar(750, 456, 44, false, 444, 512, 22) + tvBar(790, 462, 42, true, 448, 514, 22) + tvBar(838, 392, 64, true, 376, 468, 24) + badgeNo(1038, 408, 30) + // 第一層文字
      `<text x="275" y="64" fill="#ffffff" font-size="30" font-weight="800" text-anchor="middle">\u9006\u5927\u6846\u9396 OB \u2265 1:2R</text>` + badgeOk(464, 54, 16) + `<text x="530" y="176" fill="#f23645" font-size="18" font-weight="800" text-anchor="end">\u7B2C 3/4 \u6846\u53CD\u5411\uFF1A\u6700\u8FD1 OB\uFF08\u6B62\u76C8\u76EE\u6A19\uFF09</text><text x="436" y="336" fill="#089981" font-size="22" font-weight="800">\u7A7A\u9593 \u2265 1:2R</text><text x="410" y="592" fill="#f23645" font-size="18" font-weight="700" text-anchor="end">\u5916\u5074 SL</text><text x="875" y="64" fill="#f23645" font-size="30" font-weight="800" text-anchor="middle">\u7A7A\u9593\u4E0D\u8DB3 / \u96D9\u969C\u7919</text>` + badgeNo(1056, 54, 16) + `<text x="1122" y="340" fill="#f23645" font-size="18" font-weight="800" text-anchor="end">\u53CD\u5411 OB \u904E\u8FD1\uFF08&lt; 1:2R\uFF09</text><text x="900" y="608" fill="#f23645" font-size="20" font-weight="800" text-anchor="middle">\u7A7A\u9593\u4E0D\u8DB3\u6216\u96D9\u969C\u7919\u4E00\u5F8B\u8DF3\u904E</text>`
    ),
    caption: "\u5224\uFF1A\u7B2C 3\uFF0F4 \u6642\u6846\u5747\u7DDA\u53CD\u5411\uFF0C\u9032\u5834\u524D\u91CF\u81F3\u6700\u8FD1\u53CD\u5411 OB\uFF1B\u505A\uFF1A\u7A7A\u9593 \u2265 1:2R \u65B9\u53EF\u77ED\u6253",
    guardrail: "\u9006\u5927\u6846\u8DDD\u96E2 OB \u4E0D\u8DB3 1:2R \u4E00\u5F8B\u653E\u68C4\u3002",
    source: { label: "\u{1F4FA} v5_day3_\u52D5\u80FD\u58D3\u7E2E\u7834\u4F4D \xB7 1:10:42 | \u9006\u52E2\u77ED\u6253\u5118\u5FEB\u51FA\u5834 \xB7 1:07:06 | Order Block \u6B62\u76C8", notePath: NOTE_V5_D3 }
  },
  sq_sub_ban: {
    imgCode: "BRK-11",
    title: "\u7D14\u5167\u90E8\u9707\u76EA\uFF08100% \u8DF3\u904E\uFF09",
    svg: wrapSvg16x9(
      // 雙欄對照：左＝全程卡 PDH/PDL 內部震盪（11 根 tvBar）❌ ｜ 右＝遠離 8EMA 貼臉 4H 200EMA ❌
      `<line x1="600" y1="18" x2="600" y2="657" stroke="#ffffff" stroke-width="3" stroke-opacity="0.75"/><line x1="74" y1="210" x2="544" y2="210" stroke="#f23645" stroke-width="2.4" stroke-dasharray="8 6"/><line x1="74" y1="490" x2="544" y2="490" stroke="#f23645" stroke-width="2.4" stroke-dasharray="8 6"/>` + tvBar(96, 330, 82, true, 314, 424, 22) + tvBar(148, 250, 80, true, 236, 344, 22) + tvBar(200, 260, 108, false, 246, 382, 22) + tvBar(252, 368, 86, false, 354, 466, 22) + tvBar(304, 312, 86, true, 298, 412, 22) + tvBar(356, 264, 54, true, 250, 332, 22) + tvBar(408, 290, 96, false, 276, 400, 22) + tvBar(460, 356, 68, false, 342, 438, 22) + badgeNo(310, 350, 30) + // 右欄：遠離 8EMA 貼 4H 200SMA
      `<line x1="656" y1="226" x2="1126" y2="226" stroke="#f23645" stroke-width="3"/><path d="M670 510 Q890 458 1110 388" fill="none" stroke="#ffffff" stroke-width="3"/>` + tvBar(710, 426, 52, true, 412, 492, 22) + tvBar(766, 356, 72, true, 342, 442, 24) + tvBar(822, 286, 72, true, 272, 372, 24) + tvBar(878, 238, 56, true, 228, 308, 24) + tvBar(934, 246, 48, false, 232, 306, 24) + badgeNo(1038, 286, 30) + // 第一層文字
      `<text x="275" y="64" fill="#f23645" font-size="30" font-weight="800" text-anchor="middle">\u7D14\u5167\u90E8\u9707\u76EA\u672A\u7834\u51FA</text>` + badgeNo(454, 54, 16) + `<text x="540" y="196" fill="#f23645" font-size="18" font-weight="700" text-anchor="end">PDH \u6628\u65E5\u9AD8\u9EDE</text><text x="540" y="518" fill="#f23645" font-size="18" font-weight="700" text-anchor="end">PDL \u6628\u65E5\u4F4E\u9EDE</text><text x="310" y="582" fill="#f23645" font-size="20" font-weight="800" text-anchor="middle">\u672A\u7834\u51FA\u908A\u754C\u53EA\u6703\u9707\u76EA\u30FB100% \u8DF3\u904E</text><text x="875" y="64" fill="#f23645" font-size="30" font-weight="800" text-anchor="middle">\u9060\u96E2 8EMA \u8CBC 200SMA</text>` + badgeNo(1090, 54, 16) + `<text x="1122" y="212" fill="#f23645" font-size="19" font-weight="800" text-anchor="end">4H 200SMA \u5F37\u963B\u529B</text><text x="1108" y="424" fill="#ffffff" font-size="18" font-weight="700" text-anchor="end">8EMA \u9060\u9060\u843D\u5F8C</text><text x="900" y="582" fill="#f23645" font-size="20" font-weight="800" text-anchor="middle">\u7A7A\u9593\u5C01\u6B7B\u30FB\u5805\u6C7A\u8DF3\u904E</text>`
    ),
    caption: "\u5224\uFF1A\u5168\u7A0B\u5361\u5728 PDH/PDL \u5167\u4F86\u56DE\u9707\u76EA\uFF0C\u4E14\u9060\u96E2 8EMA \u8CBC\u81C9 4H 200SMA",
    guardrail: "\u56B4\u7981\u5728\u6628\u65E5\u9AD8\u4F4E\u5167\u5C0D\u8CED\u5340\u9593\u908A\u754C\uFF0C100% \u8DF3\u904E\u3002",
    source: { label: "\u{1F4FA} 0721 \u76F4\u64AD\u65B0\u898F \xB7 21:16 | \u58D3\u7E2E\u7834\u4F4D\u9808\u5728\u6628\u9AD8\u4F4E\u5916 / v5_day3_\u52D5\u80FD\u58D3\u7E2E\u7834\u4F4D \xB7 10:39 | \u4E0D\u7B26\u6E05\u55AE\u8DF3\u904E \xB7 1:03:34 | \u8CBC 200SMA \u64CB\u8DEF", notePath: NOTE_0721_RAW }
  },
  sq_path: {
    imgCode: "BRK-03",
    title: "0721 \u4E09\u5927\u5408\u6CD5\u8DEF\u5F91\u6AA2\u6838",
    svg: wrapSvg16x9(
      // 三欄純 K 線波段對比（無文字盒）：① 昨高低內縮直破 ｜ ② 外側二次壓縮再破 ｜ ③ 假破回內反轉 1:4
      `<line x1="400" y1="88" x2="400" y2="610" stroke="#ffffff" stroke-width="2.5" stroke-opacity="0.65"/><line x1="800" y1="88" x2="800" y2="610" stroke="#ffffff" stroke-width="2.5" stroke-opacity="0.65"/><line x1="48" y1="274" x2="366" y2="274" stroke="#f23645" stroke-width="2.2" stroke-dasharray="8 6"/><rect x="74" y="314" width="144" height="68" fill="none" stroke="#089981" stroke-width="2" stroke-dasharray="6 4"/>` + tvBar(88, 326, 42, true, 316, 378, 18) + tvBar(122, 334, 36, false, 322, 378, 18) + tvBar(156, 324, 42, true, 316, 376, 18) + tvBar(190, 332, 36, false, 320, 376, 18) + tvBar(240, 188, 134, true, 174, 332, 22) + `<line x1="252" y1="184" x2="320" y2="146" stroke="#089981" stroke-width="2.8" stroke-dasharray="6 4"/><polyline points="304,142 320,146 312,160" fill="none" stroke="#089981" stroke-width="2.8"/><line x1="434" y1="396" x2="766" y2="396" stroke="#f23645" stroke-width="2.2" stroke-dasharray="8 6"/><rect x="520" y="276" width="130" height="58" fill="none" stroke="#089981" stroke-width="2" stroke-dasharray="6 4"/>` + tvBar(454, 344, 90, true, 330, 446, 20) + tvBar(534, 286, 36, false, 276, 332, 18) + tvBar(568, 284, 36, true, 276, 330, 18) + tvBar(602, 288, 34, false, 278, 332, 18) + tvBar(668, 168, 114, true, 154, 294, 22) + `<line x1="680" y1="166" x2="740" y2="132" stroke="#089981" stroke-width="2.8" stroke-dasharray="6 4"/><polyline points="724,128 740,132 732,146" fill="none" stroke="#089981" stroke-width="2.8"/><line x1="834" y1="264" x2="1152" y2="264" stroke="#f23645" stroke-width="2.2" stroke-dasharray="8 6"/><rect x="936" y="302" width="112" height="54" fill="none" stroke="#089981" stroke-width="2" stroke-dasharray="6 4"/>` + tvBar(850, 210, 82, true, 196, 304, 20) + tvBar(886, 220, 96, false, 204, 330, 20) + tvBar(948, 312, 34, false, 302, 354, 18) + tvBar(982, 314, 32, true, 304, 354, 18) + tvBar(1016, 310, 34, false, 302, 352, 18) + tvBar(1070, 346, 134, false, 332, 492, 22) + `<line x1="1082" y1="484" x2="1138" y2="534" stroke="#089981" stroke-width="2.8" stroke-dasharray="6 4"/><polyline points="1122,534 1138,534 1135,518" fill="none" stroke="#089981" stroke-width="2.8"/><text x="600" y="54" fill="#ffffff" font-size="32" font-weight="800" text-anchor="middle">0721 \u52D5\u80FD\u58D3\u7E2E\u7834\u4F4D\u4E09\u5927\u5408\u6CD5\u8DEF\u5F91</text><text x="180" y="114" fill="#ffffff" font-size="22" font-weight="800" text-anchor="middle">\u2460 \u6628\u9AD8\u4F4E\u5167\u7E2E\u76F4\u7834</text>` + badgeOk(306, 107, 13) + `<text x="200" y="534" fill="#089981" font-size="19" font-weight="800" text-anchor="middle">\u6700\u9AD8\u52DD\u7B97\u8207\u76C8\u8667\u6BD4</text><text x="580" y="114" fill="#ffffff" font-size="22" font-weight="800" text-anchor="middle">\u2461 \u5916\u5074\u4E8C\u6B21\u58D3\u7E2E\u518D\u7834</text>` + badgeOk(718, 107, 13) + `<text x="600" y="534" fill="#089981" font-size="19" font-weight="800" text-anchor="middle">\u5916\u5074 3\uFF5E5K \u7DCA\u8CBC 8EMA</text><text x="980" y="114" fill="#ffffff" font-size="22" font-weight="800" text-anchor="middle">\u2462 \u5047\u7834\u56DE\u5167\u53CD\u8F49 1:4</text>` + badgeOk(1118, 107, 13) + `<text x="1000" y="534" fill="#089981" font-size="19" font-weight="800" text-anchor="middle">\u7B2C 1 \u6846 8/21\uFF0B\u7B2C 2 \u6846 8EMA</text>` + badgeNo(340, 634, 14) + `<text x="364" y="641" fill="#f23645" font-size="19" font-weight="800">\u7D14\u5728\u6628\u65E5\u9AD8\u4F4E\u5167\u58D3\u7E2E\u672A\u7A81\u7834\u8005\uFF0C\u53EA\u6703\u9707\u76EA\u4E00\u5F8B\u8DF3\u904E</text>`
    ),
    caption: "\u5224\uFF1A\u53EA\u505A\u6628\u9AD8\u5167\u76F4\u7834\u3001\u6628\u9AD8\u5916\u4E8C\u6B21\u58D3\u7E2E\u3001\u5047\u7834\u56DE\u5167\u53CD\u8F49\uFF1B\u505A\uFF1A\u9032\u5834\u524D\u5FC5\u5C0D\u9F4A\u4E09\u8DEF\u5F91\u4E4B\u4E00",
    source: { label: "\u{1F4FA} 0721 \u76F4\u64AD\u65B0\u898F \xB7 21:16 | \u6628\u9AD8\u4F4E\u5167\u76F4\u7834 \xB7 23:04 | \u5916\u5074\u4E8C\u6B21\u58D3\u7E2E \xB7 23:39 | \u5047\u7834\u56DE\u5167\u53CD\u8F49", notePath: NOTE_0721_RAW }
  },
  sq_box: {
    imgCode: "BRK-04",
    title: "15\uFF5E100 \u6839\u7A84\u7BB1 \uFF0B 8/21 EMA \u9806\u6392",
    svg: wrapSvg16x9(
      // 雙欄對照：左＝15~100K 影線點觸＋8/21 順排緊貼 ✅ ｜ 右＝超 100K / 8/21 交叉 / 遠離 8EMA ❌
      `<line x1="600" y1="18" x2="600" y2="657" stroke="#ffffff" stroke-width="3" stroke-opacity="0.75"/><rect x="120" y="220" width="380" height="92" fill="none" stroke="#089981" stroke-width="2" stroke-dasharray="7 5"/><path d="M80 480 Q290 425 530 340" fill="none" stroke="#ffffff" stroke-width="3.2"/><path d="M80 526 Q290 472 530 388" fill="none" stroke="#f23645" stroke-width="3"/>` + tvBar(140, 240, 54, true, 222, 304, 22) + tvBar(188, 250, 48, false, 232, 306, 22) + tvBar(236, 242, 52, true, 222, 304, 22) + tvBar(284, 252, 46, false, 234, 306, 22) + tvBar(332, 240, 54, true, 222, 304, 22) + tvBar(380, 250, 46, false, 232, 304, 22) + tvBar(428, 242, 52, true, 222, 302, 22) + `<circle cx="151" cy="222" r="5.5" fill="#089981"/><circle cx="343" cy="222" r="5.5" fill="#089981"/><circle cx="439" cy="222" r="5.5" fill="#089981"/><path d="M670 430 Q840 370 1100 410" fill="none" stroke="#ffffff" stroke-width="3"/><path d="M670 400 Q840 420 1100 375" fill="none" stroke="#f23645" stroke-width="3"/>` + tvBar(690, 256, 98, true, 240, 368, 22) + tvBar(746, 286, 110, false, 270, 412, 22) + tvBar(802, 238, 108, true, 224, 360, 22) + tvBar(858, 274, 118, false, 260, 404, 22) + tvBar(914, 248, 96, true, 232, 358, 22) + tvBar(970, 282, 108, false, 268, 402, 22) + badgeNo(1062, 326, 28) + // 第一層文字
      `<text x="275" y="64" fill="#ffffff" font-size="30" font-weight="800" text-anchor="middle">15\uFF5E100K \uFF0B 8/21 \u9806\u6392</text>` + badgeOk(474, 54, 16) + `<text x="310" y="196" fill="#089981" font-size="20" font-weight="800" text-anchor="middle">15\uFF5E100K \u7D2F\u7A4D\u30FB\u963B\u529B \u00D73 \u89F8\u78B0</text><text x="530" y="330" fill="#ffffff" font-size="18" font-weight="700" text-anchor="end">\u4E0D\u96E2 8EMA \u592A\u9060</text><text x="530" y="418" fill="#f23645" font-size="18" font-weight="700" text-anchor="end">8/21 \u9806\u6392\uFF08\u78B0 21EMA \u66F4\u4F73\uFF09</text><text x="875" y="64" fill="#f23645" font-size="30" font-weight="800" text-anchor="middle">\u5BEC\u5E45 / \u4EA4\u53C9 / \u9060\u96E2 8EMA</text>` + badgeNo(1082, 54, 16) + `<text x="900" y="544" fill="#f23645" font-size="20" font-weight="800" text-anchor="middle">&lt;15K\u3001&gt;100K \u5BEC\u5E45\u6216 8/21 \u4EA4\u53C9 \u2192 \u8DF3\u904E</text>`
    ),
    caption: "\u5224\uFF1A\u5165\u5834\u8207\u7B2C 1/2 \u6846 HH/HL\uFF08\u6216 LL/LH\uFF09\u4E14\u5168 MA \u9806\u6392\u300115\uFF5E100 \u6839\u7D2F\u7A4D\uFF08\u963B\u529B\u00D73\uFF09\uFF1B\u505A\uFF1A\u78BA\u8A8D\u7B2C 1/2 \u6846\u4E0D\u96E2 8EMA \u592A\u9060\uFF08\u78B0 21EMA \u66F4\u4F73\uFF09",
    source: { label: "\u{1F4FA} v5_day3_\u52D5\u80FD\u58D3\u7E2E\u7834\u4F4D \xB7 05:46 | 15\uFF5E100 \u6839\u7A84\u7BB1\u4F11\u606F\u7AD9 \xB7 10:39 | 8/21 EMA \u9806\u6392\u6AA2\u6838", notePath: NOTE_V5_D3 }
  },
  sq_brk: {
    imgCode: "BRK-05",
    title: "大實體撕裂最長影線（突破強度 Gate）",
    svg: wrapSvg16x9(
      // 雙欄對照：左＝0721 大實體超越最長影線收盤掛結構 Limit ✅ ｜ 右＝原版市價進收 Pinbar 秒平 ❌
      `<line x1="600" y1="18" x2="600" y2="657" stroke="#ffffff" stroke-width="3" stroke-opacity="0.75"/><line x1="74" y1="316" x2="544" y2="316" stroke="#f23645" stroke-width="2.2" stroke-dasharray="8 6"/>` + tvBar(96, 360, 56, true, 316, 430, 22) + tvBar(146, 370, 54, false, 336, 438, 22) + tvBar(196, 362, 52, true, 332, 428, 22) + tvBar(256, 198, 162, true, 184, 374, 26) + tvBar(316, 246, 70, false, 232, 326, 22) + tvBar(366, 166, 84, true, 152, 264, 24) + `<circle cx="327" cy="316" r="6" fill="#ffffff"/><line x1="327" y1="316" x2="366" y2="472" stroke="#ffffff" stroke-width="2.2"/><line x1="382" y1="224" x2="480" y2="132" stroke="#089981" stroke-width="3" stroke-dasharray="8 5"/><polyline points="462,129 480,132 476,150" fill="none" stroke="#089981" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><line x1="666" y1="316" x2="1126" y2="316" stroke="#f23645" stroke-width="2.2" stroke-dasharray="8 6"/>` + tvBar(706, 360, 56, true, 316, 430, 22) + tvBar(756, 370, 54, false, 336, 438, 22) + tvBar(806, 362, 52, true, 332, 428, 22) + tvBar(872, 316, 42, false, 186, 372, 26) + tvBar(924, 362, 74, false, 348, 450, 24) + badgeNo(1038, 290, 30) + // 第一層文字
      `<text x="275" y="64" fill="#ffffff" font-size="30" font-weight="800" text-anchor="middle">\u6536\u76E4\u7D50\u69CB\u639B Limit</text>` + badgeOk(454, 54, 16) + `<text x="540" y="304" fill="#f23645" font-size="18" font-weight="800" text-anchor="end">\u5340\u9593\u6700\u9577\u5F71\u7DDA\u908A\u754C</text><text x="374" y="480" fill="#ffffff" font-size="19" font-weight="700">\u639B\u56DE\u8ABF\u7D50\u69CB Limit\uFF08\u975E\u6628\u9AD8\u4F4E\uFF09</text><text x="310" y="566" fill="#089981" font-size="18" font-weight="800" text-anchor="middle">15M+ \u6709 79% \u4E0D\u56DE\u8ABF\u30FB\u8E0F\u7A7A\u7981\u8FFD\u55AE</text><text x="875" y="64" fill="#f23645" font-size="30" font-weight="800" text-anchor="middle">\u53CD\u8F49\u6536 Pinbar \u79D2\u5E73</text>` + badgeNo(1062, 54, 16) + `<text x="900" y="544" fill="#f23645" font-size="20" font-weight="800" text-anchor="middle">\u5E02\u50F9\u9032\u5834\u82E5\u6536\u62D2\u7D55\u9577\u5F71\u7DDA \u2192 \u96F6\u60C5\u7DD2\u79D2\u5E73</text>`
    ),
    caption: "判：突破 K 須以大實體收盤徹底超越區間最長影線；禁：收 Pinbar 或虛破不進場，絕不追單",
    source: { label: "\u{1F4FA} v5_day3_\u52D5\u80FD\u58D3\u7E2E\u7834\u4F4D \xB7 16:12 | \u7834\u58DE\u9808\u8D85\u8D8A\u6700\u9577\u5F71\u7DDA \xB7 1:15:59 | \u6536\u76E4\u7559\u9577\u5F71\u7DDA\u79D2\u51FA", notePath: NOTE_V5_D3 }
  },
  sq_obs: {
    imgCode: "BRK-06",
    title: "\u6578\u64DA\u907F\u96F7 \uFF0B \u907F\u958B 4H 200SMA",
    svg: wrapSvg16x9(
      // 雙欄對照：左＝貼 8EMA＋上方開闊＋0.5~1h 無數據 ✅ ｜ 右＝遠離 8EMA 貼臉 4H 200SMA ❌
      `<line x1="600" y1="18" x2="600" y2="657" stroke="#ffffff" stroke-width="3" stroke-opacity="0.75"/><line x1="74" y1="156" x2="544" y2="156" stroke="#089981" stroke-width="2" stroke-dasharray="8 6"/><path d="M90 500 Q300 436 520 330" fill="none" stroke="#ffffff" stroke-width="3"/>` + tvBar(140, 412, 48, true, 398, 472, 22) + tvBar(190, 418, 42, false, 404, 472, 22) + tvBar(240, 410, 46, true, 396, 468, 22) + tvBar(290, 326, 86, true, 312, 424, 24) + tvBar(342, 246, 82, true, 232, 340, 24) + `<line x1="380" y1="258" x2="466" y2="174" stroke="#089981" stroke-width="3" stroke-dasharray="8 5"/><polyline points="448,174 466,174 463,192" fill="none" stroke="#089981" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><line x1="656" y1="230" x2="1126" y2="230" stroke="#f23645" stroke-width="3"/><path d="M670 510 Q890 458 1110 388" fill="none" stroke="#ffffff" stroke-width="3"/>` + tvBar(710, 434, 48, true, 420, 494, 22) + tvBar(770, 360, 76, true, 346, 448, 24) + tvBar(830, 294, 68, true, 280, 374, 24) + tvBar(890, 244, 56, true, 232, 314, 24) + badgeNo(1038, 286, 30) + // 第一層文字
      `<text x="275" y="64" fill="#ffffff" font-size="30" font-weight="800" text-anchor="middle">\u7121\u6578\u64DA\uFF0B\u7A7A\u9593\u958B\u95CA</text>` + badgeOk(454, 54, 16) + `<text x="540" y="142" fill="#089981" font-size="18" font-weight="800" text-anchor="end">\u4E0A\u65B9\u7121\u963B\u7919\uFF080.5~1h \u7121\u5927\u6578\u64DA\uFF09</text><text x="520" y="366" fill="#ffffff" font-size="18" font-weight="700" text-anchor="end">\u7DCA\u8CBC 8EMA</text><text x="310" y="566" fill="#ffffff" font-size="19" font-weight="700" text-anchor="middle">\u7F8E\u6307\u7B49 09:30 \u5F8C\u30FB\u9AD8\u9EDE\u5DEE\u9285\u9251\u91D1\u5254\u9664</text><text x="875" y="64" fill="#f23645" font-size="30" font-weight="800" text-anchor="middle">\u9060\u96E2 8EMA \u8CBC 200SMA</text>` + badgeNo(1090, 54, 16) + `<text x="1122" y="216" fill="#f23645" font-size="19" font-weight="800" text-anchor="end">4H 200SMA \u5F37\u963B\u529B</text><text x="1108" y="424" fill="#ffffff" font-size="18" font-weight="700" text-anchor="end">8EMA \u9060\u9060\u843D\u5F8C</text><text x="900" y="566" fill="#f23645" font-size="20" font-weight="800" text-anchor="middle">\u6578\u64DA\u5C07\u81F3\u5148\u6E1B\u5E73\u30FB\u96D9\u969C\u7919\u76F4\u63A5\u8DF3\u904E</text>`
    ),
    caption: "\u5224\uFF1A\u9032\u5834\u5F8C 0.5\uFF5E1 \u5C0F\u6642\u9808\u907F\u958B\u91CD\u5927\u6578\u64DA\uFF08\u7F8E\u6307\u7B49 09:30 \u5F8C\uFF09\uFF1B\u7981\uFF1A\u9060\u96E2 8EMA \u537B\u8CBC\u8FD1 4H 200SMA",
    guardrail: "\u7834\u4F4D\u55AE\u6B62\u640D\u9808\u907F\u958B\u6240\u6709 EMA200 \u4E4B\u5916\uFF0C\u9632\u56DE\u8ABF\u6383\u6D41\u52D5\u6027\u3002",
    source: { label: "\u{1F4FA} v5_day3_\u52D5\u80FD\u58D3\u7E2E\u7834\u4F4D \xB7 18:46 | \u907F\u958B\u5927\u6578\u64DA\u8207 9:30 \u5F8C \xB7 1:03:34 | 200SMA \u64CB\u8DEF\u8A55\u4F30 / 1030 \u89E3\u5256 \xB7 38:16 | \u5118\u53EF\u80FD\u907F\u958B 200SMA", notePath: "Allen/\u56DE\u653E\u300A\u76F4\u64AD\u4EA4\u6613\u300B+ \u300A\u4EA4\u6613\u89E3\u5256\u300B/2026 \u7B2C\u56DB\u5B63\u5EA6/\u300A\u4EA4\u6613\u89E3\u5256\u300B1030 - \u5927\u5BB6\u90FD\u6709\u5404\u81EA\u7684\u89C0\u9EDE(\u6574\u7406).md" }
  },
  sq_tl_limit: {
    imgCode: "BRK-12",
    title: "0721 \u639B\u55AE 2K / 1:1.2 \u64A4\u55AE\u9435\u5F8B",
    svg: wrapSvg16x9(
      // 雙欄對照：左＝掛結構 Limit 逾 2K / 先觸 1:1.2 撤單 ❌ ｜ 右＝成交即反向深跌少虧平出 ❌
      `<line x1="600" y1="18" x2="600" y2="657" stroke="#ffffff" stroke-width="3" stroke-opacity="0.75"/><line x1="74" y1="206" x2="544" y2="206" stroke="#089981" stroke-width="2.4" stroke-dasharray="8 6"/><line x1="74" y1="454" x2="544" y2="454" stroke="#ffffff" stroke-width="2.2" stroke-dasharray="8 5"/><line x1="74" y1="546" x2="420" y2="546" stroke="#f23645" stroke-width="2.4"/>` + tvBar(110, 326, 128, true, 312, 468, 24) + tvBar(190, 286, 56, true, 272, 356, 22) + tvBar(270, 244, 54, true, 230, 312, 22) + tvBar(350, 186, 72, true, 172, 272, 24) + badgeNo(480, 320, 28) + // 右欄：成交未 U 轉反向深跌 → 主動少虧平出
      `<line x1="656" y1="420" x2="1126" y2="420" stroke="#ffffff" stroke-width="2.2" stroke-dasharray="8 5"/><line x1="656" y1="546" x2="1050" y2="546" stroke="#f23645" stroke-width="2.4"/>` + tvBar(710, 290, 128, true, 276, 432, 24) + tvBar(790, 336, 94, false, 320, 444, 24) + tvBar(870, 424, 96, false, 410, 534, 24) + `<circle cx="802" cy="420" r="6" fill="#ffffff"/>` + badgeNo(1038, 474, 28) + // 第一層文字
      `<text x="275" y="64" fill="#ffffff" font-size="30" font-weight="800" text-anchor="middle">\u903E 2K / \u5148\u89F8 1:1.2 \u64A4\u55AE</text>` + badgeNo(490, 54, 16) + `<text x="540" y="192" fill="#089981" font-size="18" font-weight="800" text-anchor="end">\u5148\u89F8 1:1.2\uFF08\u672A\u6210\u4EA4\u5373\u64A4\u55AE\uFF09</text><text x="540" y="440" fill="#ffffff" font-size="18" font-weight="700" text-anchor="end">\u56DE\u8ABF\u7D50\u69CB Limit\uFF084 \u7684\u500D\u6578\u624B\u6578\uFF09</text><text x="202" y="264" fill="#ffffff" font-size="17" font-weight="700" text-anchor="middle">1K</text><text x="282" y="220" fill="#ffffff" font-size="17" font-weight="700" text-anchor="middle">2K</text><text x="875" y="64" fill="#f23645" font-size="30" font-weight="800" text-anchor="middle">\u6210\u4EA4\u6DF1\u8DCC\u7ACB\u5373\u5E73\u51FA</text>` + badgeNo(1062, 54, 16) + `<text x="1122" y="406" fill="#ffffff" font-size="18" font-weight="700" text-anchor="end">Limit \u6210\u4EA4\u4F4D</text><text x="900" y="608" fill="#f23645" font-size="19" font-weight="800" text-anchor="middle">\u672A\u8FC5\u901F U \u8F49\u53CD\u6DF1\u8DCC \u2192 \u5C11\u8667\u5373\u4E3B\u52D5\u5E73\u51FA</text>`
    ),
    caption: "\u505A\uFF1A\u6536\u76E4\u639B Limit \u5F8C\u50C5\u7B49 2 \u6839 K \u7DDA\uFF1B\u7981\uFF1A\u672A\u6210\u4EA4\u524D\u5DF2\u5148\u62B5 1:1.2 \u76EE\u6A19\u7ACB\u5373\u64A4\u55AE",
    source: { label: "\u{1F4FA} v5_day3_\u52D5\u80FD\u58D3\u7E2E\u7834\u4F4D \xB7 37:27 | 0.04 / 4 \u7684\u500D\u6578\u624B\u6578 / 0721 \u76F4\u64AD\u65B0\u898F \xB7 22:17 | \u6536\u76E4\u639B Limit \xB7 1:05:01 | \u903E 2K \u672A\u6210\u4EA4\u64A4\u55AE", notePath: NOTE_0724 }
  },
  sq_tl_be: {
    imgCode: "BRK-13",
    title: "+1.2R \u96F6\u98A8\u96AA\u9EDE \uFF0B 4R \u6590\u6CE2\u9396\u5229",
    svg: wrapSvg16x9(
      // 全寬動態移損：進場（未到 1.2R 不減險）→ 觸 +1.2R 平 25%（鎖 +0.3R）移損破位前高低 → 4R 鎖 75%
      `<line x1="68" y1="538" x2="460" y2="538" stroke="#f23645" stroke-width="2.6"/><line x1="360" y1="490" x2="720" y2="490" stroke="#089981" stroke-width="2.4" stroke-dasharray="7 5"/><line x1="68" y1="444" x2="1080" y2="444" stroke="#ffffff" stroke-opacity="0.55" stroke-width="2" stroke-dasharray="6 5"/><line x1="68" y1="316" x2="1080" y2="316" stroke="#089981" stroke-width="2.4" stroke-dasharray="8 5"/><line x1="68" y1="156" x2="1080" y2="156" stroke="#089981" stroke-width="2.8" stroke-dasharray="8 5"/>` + tvBar(140, 408, 42, true, 394, 464, 24) + tvBar(196, 366, 46, true, 352, 424, 24) + tvBar(252, 382, 38, false, 368, 434, 22) + tvBar(308, 314, 72, true, 300, 398, 24) + tvBar(364, 242, 74, true, 228, 328, 24) + tvBar(420, 152, 92, true, 138, 258, 24) + `<circle cx="320" cy="316" r="6" fill="#ffffff"/><line x1="320" y1="316" x2="320" y2="490" stroke="#ffffff" stroke-opacity="0.65" stroke-width="2" stroke-dasharray="5 4"/><line x1="348" y1="532" x2="348" y2="496" stroke="#089981" stroke-width="3.6"/><polyline points="338,510 348,496 358,510" fill="none" stroke="#089981" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/><text x="600" y="54" fill="#ffffff" font-size="32" font-weight="800" text-anchor="middle">+1.2R \u96F6\u98A8\u96AA\u9EDE\uFF08\u5E73 25% \u9396 +0.3R\uFF09\uFF0B 4R \u9396\u5229</text><text x="68" y="568" fill="#f23645" font-size="18" font-weight="700">\u539F\u6B62\u640D SL</text><text x="720" y="518" fill="#089981" font-size="19" font-weight="800" text-anchor="end">\u62C9\u81F3\u7834\u4F4D\u524D\u9AD8\u4F4E\u4F4D\uFF08\u9760\u963B\u529B/\u652F\u6490\uFF0C1 \u624B\u5E73 0.25\uFF09</text><text x="1076" y="430" fill="#ffffff" font-size="18" font-weight="700" text-anchor="end">\u9032\u5834\u50F9\uFF08\u4E0D\u6025\u8457\u62C9 BE \u9632\u88AB\u56DE\u8ABF\u6D17\u6389\uFF09</text><text x="1076" y="302" fill="#089981" font-size="21" font-weight="800" text-anchor="end">\u2460 \u89F8 +1.2R\uFF1A\u5E73 25% \u5165\u888B +0.3R</text><text x="1076" y="142" fill="#089981" font-size="21" font-weight="800" text-anchor="end">\u2461 &gt; 4R\uFF1A\u6590\u6CE2\u9396 75% \u6216\u6E05\u5009</text>` + badgeNo(320, 622, 14) + `<text x="344" y="629" fill="#f23645" font-size="19" font-weight="800">\u672A\u9054 +1.2R \u524D\u4E0D\u96A8\u4FBF\u6E1B\u96AA\u6216\u63A8 BE\uFF080724 \u9435\u5F8B\uFF09</text>`
    ),
    caption: "\u5224\uFF1A\u672A\u9054 +1.2R \u524D\u4E0D\u6E1B\u96AA\uFF08\u98A8\u96AA\u79FB\u9664\u2192\u5229\u6F64\u6700\u5927\u5316\u2192\u9396\u5229\uFF09\uFF1B\u505A\uFF1A\u89F8 +1.2R \u5E73 25%\uFF081 \u624B\u5E73 0.25\uFF09\u4E26\u628A\u6B62\u640D\u62C9\u5230\u7834\u4F4D\u524D\u9AD8\u4F4E\u4F4D\u9644\u8FD1\uFF08\u9760\u963B\u529B/\u652F\u6490\uFF09",
    source: { label: "\u{1F4FA} v5_day3_\u52D5\u80FD\u58D3\u7E2E\u7834\u4F4D \xB7 24:04 | +1.2R \u964D\u98A8\u96AA\u63A8\u6B62\u640D / 0724 A+ \u8986\u76E4 \xB7 25:14 | \u672A\u9054 1:1.2 \u4E0D\u6E1B\u96AA", notePath: NOTE_V5_D3 }
  },
  sq_tf_5m: {
    imgCode: "BRK-01",
    title: "5M \u8D77\u6B65\uFF5C\u7531\u4E0B\u800C\u4E0A 5 \u6642\u6846\u5206\u5DE5",
    svg: wrapSvg16x9(
      `<text x="600" y="56" fill="#ffffff" font-size="32" font-weight="800" text-anchor="middle">\u58D3\u7E2E\u7834\u4F4D 5 \u6642\u6846\uFF085M \u8D77\u6B65\uFF1A\u7531\u4E0B\u800C\u4E0A\uFF09</text><rect x="70" y="138" width="310" height="390" rx="14" fill="#1e222d" stroke="#089981" stroke-width="2.5"/><text x="225" y="192" fill="#089981" font-size="24" font-weight="800" text-anchor="middle">\u2460 \u5165\u5834\u6642\u6846\uFF1A5M</text><text x="225" y="248" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">15\uFF5E100 \u6839\u7A84\u5E45\u58D3\u7E2E</text><text x="225" y="294" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">\u2265 3 \u6B21\u9EDE\u89F8\uFF08\u5F71\u7DDA\u5C0D\u5F71\u7DDA\uFF09</text><text x="225" y="340" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">\u7A81\u7834\u8D85\u8D8A\u6700\u9577\u5F71\u7DDA</text><text x="225" y="404" fill="#089981" font-size="19" font-weight="800" text-anchor="middle">\u6975\u7A84\u6B62\u640D\u30FB\u5FEB\u901F\u5230 1.2R</text><line x1="395" y1="333" x2="435" y2="333" stroke="#ffffff" stroke-width="3"/><polyline points="423,323 435,333 423,343" fill="none" stroke="#ffffff" stroke-width="3"/><rect x="445" y="138" width="310" height="390" rx="14" fill="#1e222d" stroke="#ffffff" stroke-opacity="0.6" stroke-width="2"/><text x="600" y="192" fill="#ffffff" font-size="24" font-weight="800" text-anchor="middle">\u2461 \u7B2C 1/2 \u6846\uFF1A15M \xB7 1H</text><text x="600" y="254" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">8 / 21 EMA \u9806\u6392\u7121\u4EA4\u53C9</text><text x="600" y="302" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">\u50F9\u683C\u7DCA\u8CBC 8EMA\uFF08\u4E0D\u9060\u96E2\uFF09</text><text x="600" y="350" fill="#089981" font-size="20" font-weight="800" text-anchor="middle">\u525B\u5F9E 21EMA \u63A8\u51FA\u6700\u5F37</text><text x="600" y="408" fill="#ffffff" font-size="18" font-weight="700" text-anchor="middle">\u5927\u8D77\u98DB\u53EF\u6539\u8DDF M15 EMA21</text><line x1="770" y1="333" x2="810" y2="333" stroke="#ffffff" stroke-width="3"/><polyline points="798,323 810,333 798,343" fill="none" stroke="#ffffff" stroke-width="3"/><rect x="820" y="138" width="310" height="390" rx="14" fill="#1e222d" stroke="#f23645" stroke-width="2.2"/><text x="975" y="192" fill="#f23645" font-size="24" font-weight="800" text-anchor="middle">\u2462 \u7B2C 3/4 \u6846\uFF1A4H \xB7 1D</text><text x="975" y="254" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">\u6AA2\u67E5\u524D\u65B9\u5927\u6846\u969C\u7919\u8207 OB</text><text x="975" y="302" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">\u8A2D\u5B9A\u4E3B\u8981\u6B62\u76C8\u76EE\u6A19\u4F4D</text><text x="975" y="350" fill="#f23645" font-size="19" font-weight="800" text-anchor="middle">\u53CD\u5411\uFF1D\u9006\u5927\u6846\u9396 OB \u2265 1:2R</text>` + badgeNo(315, 608, 14) + `<text x="340" y="615" fill="#f23645" font-size="20" font-weight="800">5M \u77ED\u7DDA\u56B4\u7981\u904E\u591C\uFF1B98% \u4EBA\u7981\u7528 1M\uFF1B\u9808\u8207\u52D5\u80FD\u56DE\u6D41\u5206\u5E33</text>`
    ),
    caption: "\u505A\uFF1A5M \u627E 15\uFF5E100 \u6839\u7A84\u7BB1 \u2192 15M/1H \u9A57 8/21 EMA \u9806\u6392\u8CBC 8EMA \u2192 4H/1D \u5B9A\u6B62\u76C8\u8207\u969C\u7919",
    guardrail: "5M \u77ED\u7DDA\u56B4\u7981\u904E\u591C\uFF1B98% \u4EBA\u7981\u7528 1M\uFF0C\u5FC5\u8207\u52D5\u80FD\u56DE\u6D41\u7368\u7ACB\u5E33\u6236\u3002",
    source: { label: "\u{1F4FA} v5_day3_\u52D5\u80FD\u58D3\u7E2E\u7834\u4F4D \xB7 01:11 | 5M/1M \u8D77\u6B65 5 \u6642\u6846\u5206\u5DE5 \xB7 54:35 | 3/4 \u6642\u6846\u78BA\u8A8D\u7121\u969C\u7919", notePath: NOTE_V5_D3 }
  },
  sq_tf_15m: {
    imgCode: "BRK-02",
    title: "15M \u8D77\u6B65\uFF5C\u65B0\u624B\u63A8\u85A6 5 \u6642\u6846\u7BC0\u594F",
    svg: wrapSvg16x9(
      `<text x="600" y="56" fill="#ffffff" font-size="32" font-weight="800" text-anchor="middle">\u58D3\u7E2E\u7834\u4F4D 5 \u6642\u6846\uFF0815M \u8D77\u6B65\uFF1A\u65B0\u624B\u63A8\u85A6\uFF09</text><rect x="70" y="138" width="310" height="390" rx="14" fill="#1e222d" stroke="#089981" stroke-width="2.5"/><text x="225" y="192" fill="#089981" font-size="24" font-weight="800" text-anchor="middle">\u2460 \u5165\u5834\u6642\u6846\uFF1A15M</text><text x="225" y="254" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">\u6BCF\u9031\u7D04 1\uFF5E3 \u7B46\u9AD8\u54C1\u8CEA\u6A5F\u6703</text><text x="225" y="302" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">\u502B\u6566\u76E4\u6BCF\u5C0F\u6642\u6574\u9EDE\u8F2A\u8A62\u6383\u76E4</text><text x="225" y="350" fill="#089981" font-size="19" font-weight="800" text-anchor="middle">Shift \u8A08\u6578 15\uFF5E100 \u6839 K</text><line x1="395" y1="333" x2="435" y2="333" stroke="#ffffff" stroke-width="3"/><polyline points="423,323 435,333 423,343" fill="none" stroke="#ffffff" stroke-width="3"/><rect x="445" y="138" width="310" height="390" rx="14" fill="#1e222d" stroke="#ffffff" stroke-opacity="0.6" stroke-width="2"/><text x="600" y="192" fill="#ffffff" font-size="24" font-weight="800" text-anchor="middle">\u2461 \u7B2C 1/2 \u6846\uFF1A1H \xB7 4H</text><text x="600" y="254" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">\u4E09\u6642\u6846 8 / 21 EMA \u9806\u6392</text><text x="600" y="302" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">H H / H L \u6216 L H / L L \u4E00\u81F4</text><text x="600" y="350" fill="#ffffff" font-size="19" font-weight="700" text-anchor="middle">\u672A\u9060\u96E2 8EMA \u624D\u5408\u683C</text><line x1="770" y1="333" x2="810" y2="333" stroke="#ffffff" stroke-width="3"/><polyline points="798,323 810,333 798,343" fill="none" stroke="#ffffff" stroke-width="3"/><rect x="820" y="138" width="310" height="390" rx="14" fill="#1e222d" stroke="#089981" stroke-width="2.2"/><text x="975" y="192" fill="#089981" font-size="24" font-weight="800" text-anchor="middle">\u2462 \u7B2C 3/4 \u6846\uFF1A1D \xB7 1W</text><text x="975" y="254" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">\u78BA\u8A8D\u5927\u6CE2\u6BB5\u6B62\u76C8\u7A7A\u9593</text><text x="975" y="302" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">15M+ \u9650\u50F9 79% \u4E0D\u56DE\u8ABF</text><text x="975" y="350" fill="#089981" font-size="19" font-weight="800" text-anchor="middle">\u8E0F\u7A7A\u5C6C\u5E38\u614B\u30FB\u7D55\u4E0D\u8FFD\u55AE</text>` + badgeOk(295, 608, 14) + `<text x="320" y="615" fill="#089981" font-size="20" font-weight="800">\u65B0\u624B\u5FC5\u5F9E 15M \u8D77\u6B65\uFF0C\u907F\u514D 1M \u9EDE\u5DEE\u8207\u7B97\u624B\u6578\u624B\u5FD9\u8173\u4E82</text>`
    ),
    caption: "\u505A\uFF1A15M \u627E\u58D3\u7E2E \u2192 1H/4H \u9A57 8/21 EMA \u9806\u6392 \u2192 1D/1W \u5B9A\u76EE\u6A19\uFF08\u9650\u50F9 79% \u4E0D\u56DE\u8ABF\u7981\u8FFD\u55AE\uFF09",
    source: { label: "\u{1F4FA} v5_day3_\u52D5\u80FD\u58D3\u7E2E\u7834\u4F4D \xB7 1:00:41 | 15M+1H+4H \u6642\u6846\u793A\u7BC4 \xB7 1:59:13 | \u65B0\u624B\u5EFA\u8B70\u5F9E 15M \u958B\u59CB", notePath: NOTE_V5_D3 }
  },
  sq_tl_4r: {
    imgCode: "BRK-14",
    title: "4R \u6590\u6CE2\u5206\u6BB5\u9396\u5229\u8207\u56DB\u5927\u4E3B\u89C0\u8655\u7F6E",
    svg: wrapSvg16x9(
      // 雙欄實戰：左＝<4R 25% / 超長 K 中點 40%~50% / >4R 75% ｜ 右＝大起飛 M15 EMA21 / 盤整無動能離場 K 線對照
      `<line x1="600" y1="18" x2="600" y2="657" stroke="#ffffff" stroke-width="3" stroke-opacity="0.75"/><line x1="74" y1="510" x2="544" y2="510" stroke="#ffffff" stroke-opacity="0.55" stroke-width="2" stroke-dasharray="6 5"/><line x1="74" y1="350" x2="544" y2="350" stroke="#089981" stroke-width="2.2" stroke-dasharray="8 5"/><line x1="160" y1="256" x2="544" y2="256" stroke="#ffffff" stroke-opacity="0.6" stroke-width="2" stroke-dasharray="5 4"/><line x1="74" y1="168" x2="544" y2="168" stroke="#089981" stroke-width="2.6" stroke-dasharray="8 5"/>` + tvBar(100, 426, 82, true, 412, 518, 22) + tvBar(150, 350, 76, true, 336, 438, 22) + tvBar(200, 174, 174, true, 160, 362, 26) + `<circle cx="213" cy="256" r="6" fill="#ffffff"/><circle cx="213" cy="168" r="6" fill="#089981"/><path d="M666 364 Q870 300 1090 166" fill="none" stroke="#f23645" stroke-width="3"/>` + tvBar(700, 290, 54, true, 276, 356, 20) + tvBar(746, 226, 64, true, 212, 302, 20) + tvBar(792, 162, 64, true, 148, 238, 20) + tvBar(838, 176, 38, false, 162, 226, 20) + tvBar(884, 118, 62, true, 106, 192, 20) + `<line x1="848" y1="322" x2="848" y2="270" stroke="#089981" stroke-width="3"/><polyline points="839,282 848,270 857,282" fill="none" stroke="#089981" stroke-width="3"/><line x1="656" y1="416" x2="1136" y2="416" stroke="#ffffff" stroke-opacity="0.25" stroke-width="1.5"/>` + tvBar(690, 480, 34, true, 468, 526, 20) + tvBar(740, 484, 30, false, 470, 524, 20) + tvBar(790, 480, 34, true, 468, 526, 20) + tvBar(840, 484, 32, false, 470, 526, 20) + badgeNo(940, 496, 22) + // 第一層文字
      `<text x="275" y="64" fill="#ffffff" font-size="30" font-weight="800" text-anchor="middle">4R \u6590\u6CE2\u5206\u6BB5\u9396\u5229</text>` + badgeOk(454, 54, 16) + `<text x="540" y="496" fill="#ffffff" font-size="18" font-weight="700" text-anchor="end">\u9032\u5834\u50F9\uFF08\u5DF2\u904E +1.2R \u6E1B 25%\uFF09</text><text x="540" y="336" fill="#089981" font-size="18" font-weight="800" text-anchor="end">&lt; 4R \u4F9D\u6590\u6CE2\u9396 25%</text><text x="540" y="244" fill="#ffffff" font-size="18" font-weight="700" text-anchor="end">\u6CE2\u52D5\u592A\u5FEB\uFF1A\u51FA 25%\uFF0B\u79FB\u640D 40%</text><text x="540" y="154" fill="#089981" font-size="19" font-weight="800" text-anchor="end">&gt; 4R \u9396 75% \u6D6E\u76C8\u6216\u6E05\u5009</text><text x="875" y="64" fill="#ffffff" font-size="30" font-weight="800" text-anchor="middle">\u5747\u7DDA\u8FFD\u8E64\u8207\u76E4\u6574\u96E2\u5834</text>` + badgeOk(1062, 54, 16) + `<text x="1116" y="154" fill="#f23645" font-size="18" font-weight="800" text-anchor="end">\u8F49\u4E2D\u9577\u7DDA\u8DDF\u7B2C\u4E00\u6642\u6846 EMA21</text><text x="1116" y="346" fill="#ffffff" font-size="17" font-weight="700" text-anchor="end">\u5927\u6578\u64DA\u5FEB\u516C\u5E03\uFF1A\u76F4\u63A5\u51FA\u5B8C\uFF0F\u90E8\u5206</text><text x="900" y="576" fill="#f23645" font-size="19" font-weight="800" text-anchor="middle">\u6C92\u52D5\u80FD\u4E00\u6BB5\u6642\u9593 \u2192 \u4E3B\u52D5\u624B\u52D5\u51FA\u5834</text>`
    ),
    caption: "\u5224\uFF1A< 4R \u79FB\u640D 25%\u3001> 4R \u79FB\u640D 75%\uFF08\u6CE2\u52D5\u592A\u5FEB\u51FA 25%\uFF0B\u79FB\u640D 40%\uFF09\uFF1B\u505A\uFF1A\u8F49\u4E2D\u9577\u7DDA\u8DDF\u7B2C\u4E00\u6642\u6846 EMA21\uFF0C\u5927\u6578\u64DA\u5FEB\u516C\u5E03\u76F4\u63A5\u51FA\u5B8C\uFF0F\u4E00\u90E8\u5206",
    source: { label: "\u{1F4FA} v5_day3_\u52D5\u80FD\u58D3\u7E2E\u7834\u4F4D \xB7 28:25 | < 4R \u9396 25% \xB7 50:20 | \u6590\u6CE2 0.25/0.6/0.75 \xB7 52:17 | > 4R \u9396 75%", notePath: NOTE_V5_D3 }
  },
  sq_tl_rule: {
    imgCode: "BRK-15",
    title: "\u4E0D\u904E\u591C\u3001\u505C\u76E4\u7194\u65B7\u8207\u7368\u7ACB\u5206\u5E33\u7D05\u7DDA",
    svg: wrapSvg16x9(
      `<text x="600" y="56" fill="#ffffff" font-size="32" font-weight="800" text-anchor="middle">\u58D3\u7E2E\u7834\u4F4D\u4E09\u5927\u9435\u8840\u7D05\u7DDA\uFF08\u9055\u898F\u5373\u505C\uFF09</text><rect x="70" y="140" width="330" height="390" rx="14" fill="#1e222d" stroke="#f23645" stroke-width="2.5"/>` + badgeNo(235, 200, 22) + `<text x="235" y="256" fill="#f23645" font-size="24" font-weight="800" text-anchor="middle">1M / 5M \u56B4\u7981\u904E\u591C</text><text x="235" y="314" fill="#ffffff" font-size="19" font-weight="700" text-anchor="middle">\u7576\u65E5\u6536\u76E4\u524D\u5168\u5E73</text><text x="235" y="362" fill="#ffffff" font-size="19" font-weight="700" text-anchor="middle">AXI \u6301\u5009\u9808\u6EFF 3 \u5206\u9418</text><text x="235" y="410" fill="#089981" font-size="18" font-weight="700" text-anchor="middle">\u50C5 1H \u4EE5\u4E0A\u5165\u5834\u53EF\u904E\u591C</text><rect x="435" y="140" width="330" height="390" rx="14" fill="#1e222d" stroke="#f23645" stroke-width="2.5"/>` + badgeNo(600, 200, 22) + `<text x="600" y="256" fill="#f23645" font-size="24" font-weight="800" text-anchor="middle">\u9023\u8667\u5F37\u5236\u505C\u76E4\u7194\u65B7</text><text x="600" y="314" fill="#ffffff" font-size="21" font-weight="800" text-anchor="middle">\u65E5\u9023\u8667 3 \u55AE \u2192 \u505C\u7576\u65E5</text><text x="600" y="362" fill="#ffffff" font-size="21" font-weight="800" text-anchor="middle">\u9031\u9023\u8667 5 \u55AE \u2192 \u505C\u7576\u9031</text><text x="600" y="410" fill="#ffffff" font-size="21" font-weight="800" text-anchor="middle">\u6708\u9023\u8667 10 \u55AE \u2192 \u505C\u6574\u6708</text><text x="600" y="464" fill="#089981" font-size="18" font-weight="700" text-anchor="middle">\uFF08\u5E73\u50F9\u4FDD\u8B77 BE \u4E0D\u7B97\u8667\u640D\uFF09</text><rect x="800" y="140" width="330" height="390" rx="14" fill="#1e222d" stroke="#089981" stroke-width="2.5"/>` + badgeOk(965, 200, 22) + `<text x="965" y="256" fill="#089981" font-size="24" font-weight="800" text-anchor="middle">\u96D9\u7B56\u7565\u7368\u7ACB\u5206\u5E33</text><text x="965" y="314" fill="#ffffff" font-size="19" font-weight="700" text-anchor="middle">\u9577\u7DDA\uFF1A\u52D5\u80FD\u56DE\u6D41\u5E33\u6236</text><text x="965" y="362" fill="#ffffff" font-size="19" font-weight="700" text-anchor="middle">\u77ED\u7DDA\uFF1A\u58D3\u7E2E\u7834\u4F4D\u5E33\u6236</text><text x="965" y="410" fill="#f23645" font-size="19" font-weight="800" text-anchor="middle">\u56B4\u7981\u6DF7\u55AE\u3001\u591A\u7A7A\u885D\u7A81</text><text x="600" y="608" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">\u9EDE\u5DEE\u904E\u9AD8\u54C1\u7A2E\uFF08\u5982\u9285\u3001\u9251\u91D1\uFF09\u76F4\u63A5\u5254\u9664\uFF0C\u4E0D\u6D88\u8017\u7CBE\u529B</text>`
    ),
    caption: "\u7981\uFF1A1M/5M \u56B4\u7981\u904E\u591C\uFF08AXI \u9808\u6EFF 3 \u5206\u9418\uFF09\uFF1B\u7981\uFF1A\u65E5\u9023\u8667 3 / \u9031 5 / \u6708 10 \u5F37\u5236\u505C\u76E4\uFF08BE \u4E0D\u7B97\uFF09\uFF0C\u96D9\u7B56\u7565\u7368\u7ACB\u5206\u5E33",
    source: { label: "\u{1F4FA} v5_day3_\u52D5\u80FD\u58D3\u7E2E\u7834\u4F4D \xB7 2:10:47 | \u9023\u8667\u4E09\u55AE\u505C\u76E4 \xB7 2:12:57 | 5M/1M \u4E0D\u904E\u591C \xB7 2:16:03 | Axi \u6301\u6EFF 3 \u5206\u9418", notePath: NOTE_V5_D3 }
  },
  v7_sub_1: {
    imgCode: "LIQ-07",
    title: "\u516D\u5927\u5FAE\u89C0\u5F62\u614B\uFF08PO3 / \u96D9\u6383\uFF09",
    svg: wrapSvg16x9(
      // 左欄：Allen 最愛 PO3（A→M→D＋50% 生死線＋SL/TP）｜ 右欄：QM / W 掃 / U 轉微觀輪廓＋>50% 必棄
      `<line x1="700" y1="88" x2="700" y2="600" stroke="#ffffff" stroke-width="2.5" stroke-opacity="0.65"/><line x1="60" y1="210" x2="660" y2="210" stroke="#f23645" stroke-width="2.2" stroke-dasharray="8 6"/><line x1="60" y1="138" x2="520" y2="138" stroke="#f23645" stroke-width="2.4"/><rect x="82" y="256" width="150" height="82" fill="none" stroke="#ffffff" stroke-opacity="0.45" stroke-width="1.8" stroke-dasharray="6 4"/>` + tvBar(94, 274, 46, true, 262, 332, 18) + tvBar(124, 282, 42, false, 268, 334, 18) + tvBar(154, 272, 46, true, 260, 330, 18) + tvBar(184, 280, 44, false, 266, 334, 18) + tvBar(240, 212, 68, true, 196, 290, 20) + tvBar(274, 184, 52, true, 156, 248, 20) + tvBar(308, 204, 146, false, 166, 362, 22) + tvBar(344, 344, 72, false, 332, 428, 22) + `<line x1="356" y1="286" x2="660" y2="286" stroke="#ffffff" stroke-opacity="0.6" stroke-width="1.8" stroke-dasharray="5 4"/>` + tvBar(392, 354, 42, true, 340, 408, 20) + tvBar(426, 314, 42, true, 302, 368, 20) + tvBar(460, 326, 38, false, 312, 376, 20) + tvBar(494, 356, 128, false, 342, 496, 22) + `<line x1="60" y1="536" x2="660" y2="536" stroke="#089981" stroke-width="2.4" stroke-dasharray="8 5"/><circle cx="505" cy="364" r="6" fill="#ffffff"/><line x1="505" y1="364" x2="570" y2="394" stroke="#ffffff" stroke-width="2"/><line x1="516" y1="478" x2="600" y2="524" stroke="#089981" stroke-width="2.8" stroke-dasharray="6 4"/><polyline points="586,526 600,524 594,510" fill="none" stroke="#089981" stroke-width="2.8"/><line x1="740" y1="156" x2="1120" y2="156" stroke="#f23645" stroke-opacity="0.6" stroke-width="1.8" stroke-dasharray="5 4"/>` + tvBar(760, 174, 46, true, 156, 232, 16) + tvBar(792, 162, 74, false, 142, 248, 16) + tvBar(824, 214, 52, false, 204, 278, 16) + tvBar(856, 160, 64, true, 152, 236, 16) + tvBar(888, 176, 86, false, 166, 274, 16) + `<circle cx="864" cy="158" r="5" fill="#089981"/><line x1="740" y1="360" x2="1120" y2="360" stroke="#089981" stroke-opacity="0.6" stroke-width="1.8" stroke-dasharray="5 4"/>` + tvBar(760, 294, 62, false, 284, 362, 16) + tvBar(792, 314, 42, true, 304, 368, 16) + tvBar(824, 326, 46, false, 316, 386, 16) + tvBar(856, 286, 74, true, 276, 372, 16) + `<circle cx="864" cy="360" r="5" fill="#089981"/><line x1="740" y1="454" x2="1120" y2="454" stroke="#f23645" stroke-opacity="0.6" stroke-width="1.8" stroke-dasharray="5 4"/>` + tvBar(760, 476, 48, true, 464, 536, 16) + tvBar(792, 434, 46, true, 418, 492, 16) + tvBar(824, 456, 56, false, 444, 524, 16) + tvBar(856, 502, 52, false, 490, 566, 16) + // 第一層文字
      `<text x="600" y="52" fill="#ffffff" font-size="32" font-weight="800" text-anchor="middle">\u516D\u5927\u5FAE\u89C0\u5F62\u614B\uFF08PO3 \u4E3B\u6230\uFF0BQM / W \u6383 / U \u8F49\uFF09</text><text x="60" y="126" fill="#f23645" font-size="18" font-weight="800">SL \u653E M \u9AD8\u9EDE\u5916\u5074\uFF08\u7559\u547C\u5438\u7A7A\u9593\uFF09</text><text x="660" y="198" fill="#f23645" font-size="18" font-weight="700" text-anchor="end">BSL \u6383\u8569\u7DDA</text><text x="157" y="368" fill="#ffffff" font-size="17" font-weight="700" text-anchor="middle">A \u7D2F\u7A4D</text><text x="660" y="274" fill="#ffffff" font-size="17" font-weight="700" text-anchor="end">50% \u7DDA\uFF08\u6700\u4F73 38.2~48%\uFF09</text><text x="576" y="400" fill="#089981" font-size="19" font-weight="800">D \u9032\u5834</text>` + badgeOk(656, 393, 13) + `<text x="660" y="564" fill="#089981" font-size="18" font-weight="800" text-anchor="end">TP\uFF1A\u4E0B\u65B9\u672A\u6E2C SSL\uFF08\u2265 1:2R\uFF09</text><text x="940" y="206" fill="#ffffff" font-size="18" font-weight="800">QM \u56DE\u8ABF\u5DE6\u5074\u5F71\u7DDA</text><text x="940" y="346" fill="#ffffff" font-size="18" font-weight="800">W \u6383\uFF0F\u982D\u80A9\u96D9\u6383\u6536\u56DE</text><text x="940" y="504" fill="#089981" font-size="18" font-weight="800">U \u8F49\uFF0B\u6A6B\u76E4\u58D3\u7E2E\uFF08\u226450%\uFF09</text>` + badgeNo(280, 622, 14) + `<text x="304" y="629" fill="#f23645" font-size="19" font-weight="800">\u58D3\u7E2E\u56DE\u8ABF &gt; 50% \u5FC5\u68C4\u30FB\u5927 K \u8D70\u9060\u4E0D\u8FFD\u30FB\u6253\u640D\u4E0D\u539F\u5730\u91CD\u9032</text>`
    ),
    caption: "\u5224\uFF1AA \u5916\u90E8\u7D2F\u7A4D \u2192 M \u6383\u8569\u6D17\u76E4 \u2192 D \u7834\u4F4D\u78BA\u8A8D\uFF08\u58D3\u7E2E\u56DE\u8ABF\u6700\u4F73 38.2%~48%\uFF0C\u8D85 50% \u5FC5\u68C4\uFF09\uFF1B\u505A\uFF1A\u5EF6\u9072\u5165\u5834\u7B49 D \u6BB5\u7834\u4F4D\uFF0C\u5927 K \u8D70\u9060\u5373\u68C4",
    guardrail: "\u540C\u4F4D\u88AB\u6253\u640D\u56B4\u7981\u539F\u4F4D\u91CD\u9032\uFF0C\u5FC5\u7B49\u65B0\u5F62\u614B\u3002",
    source: { label: "\u{1F4FA} v7.0_day3 \xB7 05:12 | \u7B2C\u4E00\u7A2E\u5F62\u614B\u8D77\u9EDE \xB7 19:13 | PO3 \u5F62\u614B \xB7 23:28 | \u516D\u5927\u5F62\u614B\u7E3D\u7D50", notePath: NOTE_V7_D3 }
  },
  v7_sub_2: {
    imgCode: "LIQ-08",
    title: "\u5927\u5BE6\u9AD4\u771F\u7834\u4F4D\uFF08Breakout\uFF09",
    svg: wrapSvg16x9(
      // 雙欄對照：左＝單根大實體收盤站穩邊界外＋SL 放起點外＋TP 下個流動性池 ✅ ｜ 右＝長上影未站穩（假突破禁追）❌
      `<line x1="600" y1="18" x2="600" y2="657" stroke="#ffffff" stroke-width="3" stroke-opacity="0.75"/><line x1="66" y1="404" x2="546" y2="404" stroke="#ffffff" stroke-width="2.2" stroke-dasharray="8 6"/><line x1="66" y1="534" x2="430" y2="534" stroke="#f23645" stroke-width="2.4"/><line x1="250" y1="158" x2="546" y2="158" stroke="#089981" stroke-width="2.4" stroke-dasharray="8 5"/>` + tvBar(86, 424, 52, true, 412, 488, 22) + tvBar(132, 418, 48, false, 408, 478, 22) + tvBar(178, 422, 50, true, 410, 484, 22) + tvBar(234, 266, 178, true, 254, 456, 26) + tvBar(290, 294, 44, false, 280, 354, 22) + tvBar(342, 230, 74, true, 216, 316, 24) + `<circle cx="301" cy="348" r="6" fill="#ffffff"/><line x1="301" y1="348" x2="354" y2="390" stroke="#ffffff" stroke-width="2"/><line x1="366" y1="226" x2="460" y2="170" stroke="#089981" stroke-width="3" stroke-dasharray="7 4"/><polyline points="444,166 460,170 454,185" fill="none" stroke="#089981" stroke-width="3"/><line x1="656" y1="404" x2="1136" y2="404" stroke="#ffffff" stroke-width="2.2" stroke-dasharray="8 6"/>` + tvBar(686, 424, 52, true, 412, 488, 22) + tvBar(736, 418, 48, false, 408, 478, 22) + tvBar(796, 366, 56, true, 246, 434, 24) + tvBar(848, 408, 92, false, 396, 514, 24) + badgeNo(1038, 340, 28) + // 第一層文字
      `<text x="275" y="64" fill="#ffffff" font-size="30" font-weight="800" text-anchor="middle">\u5927\u5BE6\u9AD4\u7AD9\u7A69\u771F\u7834\u4F4D</text>` + badgeOk(464, 54, 16) + `<text x="542" y="144" fill="#089981" font-size="19" font-weight="800" text-anchor="end">TP\uFF1A\u4E0B\u500B\u672A\u6E2C\u6D41\u52D5\u6027\u6C60\uFF08\u2265 1:2R\uFF09</text><text x="362" y="396" fill="#089981" font-size="18" font-weight="800">\u6536\u76E4\u7AD9\u7A69\uFF0F\u5C0F\u56DE\u8ABF\u9032</text><text x="430" y="562" fill="#f23645" font-size="18" font-weight="700" text-anchor="end">SL \u653E\u7A81\u7834\u5927 K \u8D77\u9EDE\u5916\u5074</text><text x="875" y="64" fill="#f23645" font-size="30" font-weight="800" text-anchor="middle">\u9577\u5F71\u7DDA\u523A\u7834\u672A\u7AD9\u7A69</text>` + badgeNo(1062, 54, 16) + `<text x="900" y="562" fill="#f23645" font-size="20" font-weight="800" text-anchor="middle">\u6536\u76E4\u672A\u7AD9\u7A69\u7DDA\u5916 \u2192 \u5047\u7A81\u7834\u7981\u8FFD\u9AD8</text>`
    ),
    caption: "\u5224\uFF1A\u55AE\u6839\u5F37\u52D5\u80FD\u5927\u5BE6\u9AD4\u885D\u51FA\u6D41\u52D5\u6027\u908A\u754C\u7AD9\u7A69\uFF1B\u505A\uFF1A\u9806\u7834\u4F4D\u65B9\u5411\u770B\u5411\u4E0B\u500B\u672A\u6E2C\u8A66\u6D41\u52D5\u6027\u6C60",
    source: { label: "\u{1F4FA} v7.0_day3 \xB7 07:37 | \u7B49\u5F85\u771F\u7834\u4F4D\u5165\u5834 \xB7 18:41 | \u5927\u5BE6\u9AD4\u7834\u4F4D\u8DDF\u9032", notePath: NOTE_V7_D3 }
  },
  v7_sub_3: {
    imgCode: "LIQ-09",
    title: "1H \u7D93\u5178 K \u7C21\u5316\uFF08\u4E0D\u770B 5M \u5FAE\u89C0\uFF09",
    svg: wrapSvg16x9(
      // 雙欄對照：左＝1H Pin Bar / 吞噬右側進場＋SL 放影線外＋TP 對側 ✅ ｜ 右＝1H 晨星 / 夜星＋止損過大棄單 ❌
      `<line x1="600" y1="18" x2="600" y2="657" stroke="#ffffff" stroke-width="3" stroke-opacity="0.75"/><line x1="66" y1="158" x2="546" y2="158" stroke="#f23645" stroke-width="2.4"/><line x1="66" y1="240" x2="546" y2="240" stroke="#f23645" stroke-width="2" stroke-dasharray="8 6"/><line x1="66" y1="536" x2="546" y2="536" stroke="#089981" stroke-width="2.4" stroke-dasharray="8 5"/>` + tvBar(110, 290, 74, true, 276, 378, 24) + tvBar(166, 250, 46, false, 174, 312, 24) + tvBar(222, 286, 118, false, 272, 418, 24) + tvBar(278, 396, 92, false, 384, 502, 24) + `<circle cx="234" cy="404" r="6" fill="#ffffff"/><line x1="234" y1="404" x2="308" y2="338" stroke="#ffffff" stroke-width="2"/><line x1="308" y1="450" x2="410" y2="526" stroke="#089981" stroke-width="2.8" stroke-dasharray="6 4"/><polyline points="394,528 410,526 404,510" fill="none" stroke="#089981" stroke-width="2.8"/><line x1="656" y1="240" x2="1136" y2="240" stroke="#f23645" stroke-width="2" stroke-dasharray="8 6"/>` + tvBar(710, 276, 72, true, 262, 362, 24) + tvBar(766, 246, 32, true, 192, 292, 24) + tvBar(822, 266, 134, false, 252, 414, 24) + badgeOk(914, 336, 16) + // 第一層文字
      `<text x="275" y="64" fill="#ffffff" font-size="30" font-weight="800" text-anchor="middle">1H Pin Bar / \u541E\u566C</text>` + badgeOk(454, 54, 16) + `<text x="542" y="144" fill="#f23645" font-size="18" font-weight="800" text-anchor="end">SL \u653E 1H \u5F71\u7DDA\u9AD8\u9EDE\u5916\u5074</text><text x="542" y="226" fill="#f23645" font-size="18" font-weight="700" text-anchor="end">1H \u6D41\u52D5\u6027\u5916\u5074</text><text x="316" y="336" fill="#089981" font-size="19" font-weight="800">\u6536\u76E4\u9032\u5834</text><text x="542" y="564" fill="#089981" font-size="19" font-weight="800" text-anchor="end">TP\uFF1A\u5C0D\u5074\u6D41\u52D5\u6027\u6C60\uFF08\u2265 1:2R\uFF09</text><text x="875" y="64" fill="#ffffff" font-size="30" font-weight="800" text-anchor="middle">1H \u6668\u661F / \u591C\u661F\u7C21\u5316</text>` + badgeOk(1062, 54, 16) + `<text x="900" y="486" fill="#ffffff" font-size="19" font-weight="700" text-anchor="middle">3 \u6839\u7D93\u5178 K \u6536\u76E4\u5373\u78BA\u8A8D\uFF08\u514D\u76EF 5M\uFF09</text><text x="900" y="564" fill="#f23645" font-size="19" font-weight="800" text-anchor="middle">\u82E5 1H \u6B62\u640D\u904E\u5927\u6BC0\u8CE0\u7387 \u2192 \u7B49\u56DE\u8ABF\u6216\u68C4\u55AE \u274C</text>`
    ),
    caption: "\u5224\uFF1A\u50F9\u683C\u8655\u65BC 1H \u6D41\u52D5\u6027\u5916\u5074\uFF1B\u505A\uFF1A\u9000\u56DE 1H \u7B49 Pin Bar\u3001\u541E\u566C\u3001\u6668\u661F\u6216\u591C\u661F\u6536\u76E4\u78BA\u8A8D\uFF08\u6B62\u640D\u904E\u5927\u5247\u7B49\u56DE\u8ABF\u6216\u68C4\u55AE\uFF09",
    source: { label: "\u{1F4FA} v7.0_day3 \xB7 20:30 | \u541E\u566C / \u5F37\u52D5\u80FD K \u7DDA / v7.0_day5 \xB7 08:15 | 1H \u91D8\u5F62\u8207\u541E\u566C\u7C21\u5316", notePath: NOTE_V7_D3 }
  },
  v7_sub_4: {
    imgCode: "LIQ-10",
    title: "高階 10/20 EMA 加倉形態（觸發辨識）",
    svg: wrapSvg16x9(
      `<text x="600" y="54" fill="#ffffff" font-size="32" font-weight="800" text-anchor="middle">\u9AD8\u968E 10/20 EMA \u52A0\u5009\uFF08\u50C5\u9650\u7A69\u76C8\u500B\u4EBA\u5E33\uFF09</text><line x1="70" y1="516" x2="540" y2="516" stroke="#089981" stroke-width="2.4" stroke-dasharray="8 5"/><path d="M90 494 Q540 426 980 226" fill="none" stroke="#ffffff" stroke-width="3"/><path d="M90 528 Q540 464 980 274" fill="none" stroke="#f23645" stroke-width="3.5"/>` + tvBar(140, 456, 56, true, 442, 522, 22) + tvBar(240, 416, 26, true, 404, 452, 22) + tvBar(272, 420, 24, false, 408, 454, 22) + tvBar(304, 340, 74, true, 326, 424, 22) + tvBar(440, 316, 24, true, 304, 352, 22) + tvBar(472, 320, 22, false, 308, 354, 22) + tvBar(504, 238, 76, true, 224, 324, 22) + `<circle cx="315" cy="340" r="6" fill="#089981"/><text x="330" y="336" fill="#089981" font-size="19" font-weight="800">\u58D3\u7E2E\u2192\u6536\u76E4\u7834\u4F4D\uFF08\u7368\u7ACB 1:2R\uFF09</text><circle cx="515" cy="238" r="6" fill="#089981"/><text x="530" y="234" fill="#089981" font-size="19" font-weight="800">\u4E8C\u6B21\u58D3\u7E2E\u52A0\u5009\uFF08\u7368\u7ACB 1:2R\uFF09</text><text x="70" y="544" fill="#089981" font-size="18" font-weight="800">\u524D\u63D0\uFF1A\u5E95\u5009\u5DF2\u63A8 BE \u4FDD\u672C</text><text x="988" y="230" fill="#ffffff" font-size="18" font-weight="700">10 EMA</text><text x="988" y="280" fill="#f23645" font-size="18" font-weight="800">20 EMA\uFF08\u5168\u5009\u640D\u79FB\u6B64\u5916\uFF09</text><text x="740" y="450" fill="#f23645" font-size="21" font-weight="800">\u26A1 10 / 20 EMA \u4EA4\u53C9\u5168\u90E8\u624B\u52D5\u5E73\u5009</text>` + badgeNo(300, 622, 14) + `<text x="324" y="629" fill="#f23645" font-size="19" font-weight="800">\u81EA\u71DF\u6A5F\u69CB\u8003\u6838\u56B4\u7981\u540C\u5411\u52A0\u5009\uFF0C\u907F\u514D\u55AE\u908A\u91CD\u5009\u62BC\u6CE8\u9055\u898F</text>`
    ),
    caption: "判：底倉已推 BE 後，出現 10/20 EMA「壓縮 → 收盤破位」觸發條件；做：僅限穩盈個人帳（首選 15M）",
    guardrail: "\u81EA\u71DF\u6A5F\u69CB\u8003\u6838\u56B4\u7981\u540C\u5411\u52A0\u5009\uFF0C\u907F\u514D\u55AE\u908A\u91CD\u5009\u9055\u898F\u3002",
    source: { label: "\u{1F4FA} v7.0_day3 \xB7 1:00:04 | 10/20 EMA \u52A0\u5009\u5F62\u614B\u898F\u5247", notePath: NOTE_V7_D3 }
  },
  v7_sub_ban: {
    imgCode: "LIQ-11",
    title: "\u4E2D\u8EF8\u5167\u8017 / \u55AE\u770B PDH\uFF08\u56B4\u7981\uFF09",
    svg: wrapSvg16x9(
      `<text x="600" y="54" fill="#f23645" font-size="32" font-weight="800" text-anchor="middle">\u56B4\u683C\u7981\u6B62\uFF1A\u7BB1\u9AD4\u4E2D\u8EF8\u5167\u8017 / \u55AE\u770B PDH / \u9031\u7DDA\u5B9A\u504F\u5411</text><line x1="100" y1="168" x2="1100" y2="168" stroke="#089981" stroke-width="2.6" stroke-dasharray="8 6"/><line x1="100" y1="530" x2="1100" y2="530" stroke="#089981" stroke-width="2.6" stroke-dasharray="8 6"/><rect x="140" y="256" width="920" height="190" fill="#f23645" fill-opacity="0.1" stroke="#f23645" stroke-width="2.2" stroke-dasharray="7 5"/><line x1="140" y1="350" x2="1060" y2="350" stroke="#ffffff" stroke-opacity="0.45" stroke-width="2" stroke-dasharray="6 5"/><polyline points="200,360 320,280 440,415 560,295 680,420 800,300 920,390" fill="none" stroke="#ffffff" stroke-opacity="0.7" stroke-width="3.5"/>` + badgeNo(600, 350, 40) + `<text x="1094" y="154" fill="#089981" font-size="20" font-weight="800" text-anchor="end">BSL \u5916\u90E8\u6D41\u52D5\u6027\uFF08\u552F\u4E00\u5408\u6CD5\u505A\u7A7A\u5340\uFF09</text><text x="1094" y="558" fill="#089981" font-size="20" font-weight="800" text-anchor="end">SSL \u5916\u90E8\u6D41\u52D5\u6027\uFF08\u552F\u4E00\u5408\u6CD5\u505A\u591A\u5340\uFF09</text><text x="600" y="236" fill="#f23645" font-size="22" font-weight="800" text-anchor="middle">50% \u7BB1\u9AD4\u4E2D\u8EF8\u771F\u7A7A\u7981\u5340\uFF08\u96D9\u5411\u6D17\u76E4\u7D5E\u8089\u5340\uFF09</text>` + badgeNo(260, 622, 14) + `<text x="284" y="629" fill="#f23645" font-size="19" font-weight="800">\u7981\u65BC\u4E2D\u8EF8\u958B\u706B\u3001\u7981\u55AE\u770B PDH/PDL \u81EA\u88FD\u76F2\u9EDE\u3001\u7981\u62FF\u9031\u7DDA\u5B9A\u65E5\u5167\u504F\u5411</text>`
    ),
    caption: "\u5224\uFF1A\u50C5 BSL/SSL \u6D41\u52D5\u6027\u5916\u5074\u70BA\u5408\u6CD5\u51FA\u624B\u5340",
    guardrail: "\u7981\u65BC 50% \u7BB1\u9AD4\u4E2D\u8EF8\u5167\u8017\u3001\u55AE\u770B PDH/PDL \u6216\u4EE5\u9031\u7DDA\u5B9A\u65E5\u5167\u504F\u5411\u3002",
    source: { label: "\u{1F4FA} v7.0_day1 \xB7 1:00:35 | \u4E0D\u9032\u4E2D\u8EF8\u53EA\u505A\u5916\u5074 / v7.0_day3 \xB7 30:04 | \u5916\u5074\u6D41\u52D5\u6027\u5340\u584A", notePath: NOTE_V7_D1 }
  },
  v7_range: {
    imgCode: "LIQ-03",
    title: "1D \u5916\u90E8\u5340\u9593 \uFF0B 1H Order Flow",
    svg: wrapSvg16x9(
      // 全寬 15 根真實波段：1D 上下轉折＋PMH/PDH ＋ 內部容錯區塊（Zone 非單線）＋ Plan A/B/C 三警報 ＋ 1H 牛流測距
      `<defs><linearGradient id="liq01-zone" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#089981" stop-opacity="0.14"/><stop offset="100%" stop-color="#089981" stop-opacity="0.34"/></linearGradient></defs><line x1="68" y1="146" x2="1132" y2="146" stroke="#f23645" stroke-width="2.4" stroke-dasharray="9 6"/><line x1="68" y1="546" x2="1132" y2="546" stroke="#089981" stroke-width="2.4" stroke-dasharray="9 6"/><rect x="110" y="348" width="660" height="58" fill="url(#liq01-zone)"/>` + tvBar(110, 466, 66, true, 452, 542, 22) + tvBar(156, 396, 72, true, 382, 480, 22) + tvBar(202, 404, 38, false, 390, 456, 20) + tvBar(248, 346, 62, true, 332, 420, 22) + tvBar(294, 360, 42, false, 346, 414, 20) + tvBar(340, 294, 68, true, 280, 376, 22) + tvBar(386, 306, 38, false, 292, 358, 20) + tvBar(432, 244, 64, true, 230, 320, 22) + tvBar(478, 256, 38, false, 242, 308, 20) + tvBar(524, 198, 60, true, 184, 270, 22) + tvBar(570, 210, 42, false, 196, 264, 20) + tvBar(616, 158, 56, true, 144, 226, 22) + `<circle cx="212" cy="456" r="5" fill="#ffffff"/><circle cx="396" cy="358" r="5" fill="#ffffff"/><circle cx="580" cy="264" r="5" fill="#ffffff"/><line x1="654" y1="184" x2="800" y2="156" stroke="#089981" stroke-width="3" stroke-dasharray="7 4"/><polyline points="784,151 800,156 788,170" fill="none" stroke="#089981" stroke-width="3"/><text x="600" y="52" fill="#ffffff" font-size="32" font-weight="800" text-anchor="middle">1D \u5916\u90E8\u5340\u9593 \uFF0B 1H Order Flow\uFF08\u7A7A\u9593\u6E2C\u8DDD\uFF09</text><text x="1128" y="132" fill="#f23645" font-size="19" font-weight="800" text-anchor="end">1D \u4E0A\u65B9\u8F49\u6298 / PMH / PDH\uFF08\u76EE\u6A19\u71C3\u6599\u6C60\uFF09</text><text x="1128" y="574" fill="#089981" font-size="19" font-weight="800" text-anchor="end">1D \u4E0B\u65B9\u8F49\u6298 / PML / PDL</text><text x="780" y="382" fill="#089981" font-size="19" font-weight="800">\u5167\u90E8\u5BB9\u932F\u5340\u584A\uFF08\u756B Zone \u975E\u55AE\u7DDA\uFF09</text><text x="808" y="238" fill="#ffffff" font-size="20" font-weight="800">1H \u55AE\u4E00 Order Flow</text>` + badgeOk(1018, 231, 14) + `<text x="808" y="278" fill="#ffffff" font-size="18" font-weight="700">\u5F37\u63A8\u7DE9\u56DE\uFF1D\u725B\u6D41\uFF08Plan A/B/C \u8A2D\u8B66\u5831\uFF09</text><text x="808" y="316" fill="#ffffff" font-size="18" font-weight="700">\u968E\u68AF\u4F4E\u9EDE\u4E0B\u65B9\uFF1D\u6563\u6236\u6B62\u640D\u71C3\u6599\u6C60</text>` + badgeNo(280, 622, 14) + `<text x="304" y="629" fill="#f23645" font-size="19" font-weight="800">1H \u6DF7\u4E82\u6216\u7A4D\u7D2F\u671F\u8DF3\u904E\u30FB\u7981 5M \u96D9\u5237\u30FB\u7981\u55AE\u770B PDH \u6216\u9031\u7DDA\u5B9A\u504F\u5411</text>`
    ),
    caption: "\u5224\uFF1AD1 \u756B\u5B9A\u73FE\u50F9\u4E0A\u4E0B\u5169\u9EDE\u8207 PMH/PDH \u5340\u9593\uFF1B\u505A\uFF1A\u642D\u914D 1H\uFF08\u6216 4H+30M\uFF09\u55AE\u4E00 Order Flow\uFF08\u6DF7\u4E82\u6216\u7A4D\u7D2F\u671F\u8DF3\u904E\uFF09",
    source: { label: "\u{1F4FA} v7.0_day1 \xB7 23:08 | \u5167\u5916\u90E8\u6D41\u52D5\u6027\u5B9A\u7FA9 / v7.0_day2 \xB7 06:02 | 1D \u5340\u9593 \xB7 10:08 | 1H Order Flow", notePath: NOTE_V7_D1 }
  },
  v7_outer: {
    imgCode: "LIQ-04",
    title: "\u5916\u5074\u9EC3\u91D1\u6CD5\u5247\uFF08\u4E0D\u9032\u4E2D\u8EF8\uFF09",
    svg: wrapSvg16x9(
      // 全寬 14 根真實波段：上方/下方外側容錯區塊（Zone）合法掃蕩收回 ｜ 中軸 50% 禁區喝茶等待
      `<defs><linearGradient id="liq01-topz" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#089981" stop-opacity="0.16"/><stop offset="100%" stop-color="#089981" stop-opacity="0.34"/></linearGradient><linearGradient id="liq01-botz" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#089981" stop-opacity="0.16"/><stop offset="100%" stop-color="#089981" stop-opacity="0.34"/></linearGradient></defs><rect x="74" y="138" width="1052" height="58" fill="url(#liq01-topz)"/><rect x="74" y="488" width="1052" height="58" fill="url(#liq01-botz)"/><rect x="110" y="254" width="980" height="176" fill="#f23645" fill-opacity="0.08" stroke="#f23645" stroke-width="2" stroke-dasharray="7 5"/><line x1="74" y1="196" x2="1126" y2="196" stroke="#089981" stroke-width="2.2" stroke-dasharray="8 6"/><line x1="74" y1="488" x2="1126" y2="488" stroke="#089981" stroke-width="2.2" stroke-dasharray="8 6"/>` + tvBar(120, 326, 62, true, 312, 400, 22) + tvBar(170, 266, 64, true, 252, 344, 22) + tvBar(220, 280, 68, false, 266, 362, 22) + tvBar(270, 336, 76, false, 322, 424, 22) + tvBar(320, 394, 96, false, 380, 526, 22) + tvBar(370, 412, 84, true, 400, 510, 22) + tvBar(420, 344, 72, true, 330, 428, 22) + tvBar(470, 286, 64, true, 272, 364, 22) + tvBar(520, 206, 84, true, 192, 304, 22) + tvBar(570, 152, 58, true, 134, 224, 22) + tvBar(620, 184, 92, false, 162, 290, 22) + `<circle cx="381" cy="488" r="6" fill="#ffffff"/><circle cx="631" cy="196" r="6" fill="#ffffff"/>` + badgeOk(684, 174, 16) + badgeOk(434, 514, 16) + badgeNo(880, 342, 28) + // 第一層文字
      `<text x="600" y="52" fill="#ffffff" font-size="32" font-weight="800" text-anchor="middle">\u5916\u5074\u9EC3\u91D1\u6CD5\u5247\uFF1A\u6D41\u52D5\u6027\u5916\u5074\u51FA\u624B\u30FB\u4E2D\u8EF8\u7981\u5340\u7B49\u5F85</text><text x="1120" y="176" fill="#089981" font-size="20" font-weight="800" text-anchor="end">\u4E0A\u65B9 BSL \u5BB9\u932F\u5340\u584A\uFF08\u6383\u8569\u6536\u56DE\u505A\u7A7A\uFF09</text><text x="1120" y="524" fill="#089981" font-size="20" font-weight="800" text-anchor="end">\u4E0B\u65B9 SSL \u5BB9\u932F\u5340\u584A\uFF08\u6383\u8569\u6536\u56DE\u505A\u591A\uFF09</text><text x="880" y="294" fill="#f23645" font-size="22" font-weight="800" text-anchor="middle">50% \u4E2D\u8EF8\u771F\u7A7A\u7981\u5340</text><text x="880" y="402" fill="#ffffff" font-size="18" font-weight="700" text-anchor="middle">\u8A2D Plan A/B/C \u4E09\u8B66\u5831\u559D\u8336\u7B49\u5F85</text>`
    ),
    caption: "\u5224\uFF1A\u50F9\u683C\u660E\u78BA\u89F8\u53CA BSL/SSL \u6D41\u52D5\u6027\u5916\u5074\uFF1B\u505A\uFF1A\u53EA\u7B49\u53F3\u5074\u62C9\u56DE\u6216\u771F\u7834\u4F4D\uFF0C\u4E2D\u8EF8\u5167\u7981\u5340\u4E0D\u51FA\u624B",
    source: { label: "\u{1F4FA} v7.0_day1 \xB7 1:00:35 | \u53EA\u5728\u6D41\u52D5\u6027\u5916\u5074\u627E\u6A5F\u6703 / v7.0_day3 \xB7 30:04 | \u5916\u5074\u58D3\u5236\u505A\u55AE", notePath: NOTE_V7_D1 }
  },
  v7_pat: {
    imgCode: "LIQ-05",
    title: "右側實體確認（不接飛刀 Gate）",
    svg: wrapSvg16x9(
      // 雙欄實戰對照：左＝右側實體收回（伴掃蕩＋BOS＋OB）＋SL＋TP ✅ ｜ 右＝左側接飛刀／實體未收回 ❌
      `<line x1="600" y1="18" x2="600" y2="657" stroke="#ffffff" stroke-width="3" stroke-opacity="0.75"/><defs><linearGradient id="liq02-ob" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#f23645" stop-opacity="0.16"/><stop offset="100%" stop-color="#f23645" stop-opacity="0.42"/></linearGradient></defs><rect x="190" y="182" width="340" height="58" fill="url(#liq02-ob)"/><line x1="66" y1="240" x2="546" y2="240" stroke="#f23645" stroke-width="2.2" stroke-dasharray="8 6"/><line x1="66" y1="138" x2="480" y2="138" stroke="#f23645" stroke-width="2.4"/><line x1="66" y1="540" x2="546" y2="540" stroke="#089981" stroke-width="2.4" stroke-dasharray="8 5"/>` + tvBar(96, 290, 68, true, 276, 372, 22) + tvBar(144, 246, 52, true, 232, 312, 22) + tvBar(192, 184, 62, true, 162, 258, 22) + tvBar(240, 244, 118, false, 206, 376, 24) + tvBar(288, 344, 64, false, 330, 422, 24) + tvBar(336, 254, 92, true, 240, 358, 22) + tvBar(384, 242, 114, false, 228, 370, 24) + `<circle cx="395" cy="240" r="6" fill="#ffffff"/><line x1="395" y1="240" x2="438" y2="306" stroke="#ffffff" stroke-width="2"/><line x1="406" y1="362" x2="480" y2="526" stroke="#089981" stroke-width="2.8" stroke-dasharray="6 4"/><polyline points="464,520 480,526 482,508" fill="none" stroke="#089981" stroke-width="2.8"/><line x1="656" y1="240" x2="1136" y2="240" stroke="#f23645" stroke-width="2.2" stroke-dasharray="8 6"/>` + tvBar(710, 286, 62, true, 272, 360, 22) + tvBar(764, 226, 64, true, 212, 304, 22) + tvBar(818, 174, 56, true, 160, 244, 22) + `<circle cx="775" cy="240" r="6" fill="#f23645"/>` + badgeNo(940, 210, 28) + // 第一層文字
      `<text x="275" y="64" fill="#ffffff" font-size="30" font-weight="800" text-anchor="middle">\u53F3\u5074\u5BE6\u9AD4\u6536\u56DE\u9032\u5834</text>` + badgeOk(464, 54, 16) + `<text x="480" y="124" fill="#f23645" font-size="18" font-weight="800" text-anchor="end">SL \u653E\u6383\u8569\u9AD8\u9EDE\u5916\u5074</text><text x="530" y="218" fill="#f23645" font-size="17" font-weight="700" text-anchor="end">\u6709\u6548 OB\uFF08\u6383\u8569\uFF0BBOS\uFF09</text><text x="444" y="314" fill="#089981" font-size="18" font-weight="800">\u56DE\u8ABF OB \u9032\u5834</text><text x="542" y="568" fill="#089981" font-size="19" font-weight="800" text-anchor="end">TP\uFF1A\u5C0D\u5074\u6D41\u52D5\u6027</text><text x="875" y="64" fill="#f23645" font-size="30" font-weight="800" text-anchor="middle">\u672A\u6536\u76E4\u5DE6\u5074\u63A5\u98DB\u5200</text>` + badgeNo(1062, 54, 16) + `<text x="900" y="476" fill="#f23645" font-size="20" font-weight="800" text-anchor="middle">\u5BE6\u9AD4\u672A\u6536\u9032\u5340\u9593\uFF0F\u5B64\u7ACB OB \u76F4\u7A7F\u5373\u68C4</text><text x="900" y="520" fill="#ffffff" font-size="18" font-weight="700" text-anchor="middle">\u9047\u592E\u884C\u52A0\u606F\u7B49\u65B0\u805E\u7D55\u4E0D\u9810\u731C\u65B9\u5411</text>`
    ),
    caption: "判：先寫劇本等警報，掃蕩後必等右側實體收回或真破位（形態見子招式）；禁：絕不左側盲猜摸頂底",
    source: { label: "\u{1F4FA} v7.0_day3 \xB7 18:41 | \u7834\u4F4D\u5F8C\u53F3\u5074\u78BA\u8A8D\u5165\u5834 \xB7 23:28 | \u516D\u5927\u5F62\u614B\u7E3D\u7D50", notePath: NOTE_V7_D3 }
  },
  v7_rr: {
    imgCode: "LIQ-06",
    title: "\u5916\u5074\u6B62\u640D\u53CD\u63A8\u5165\u5834 \u2265 1:2R",
    svg: wrapSvg16x9(
      // 雙欄實戰測量：左＝先定外側 SL 與對側 TP 反推出 ≥ 1:2R 入場 ✅ ｜ 右＝入場太深 < 1:1.3R（切激進損/等回調/放棄）❌
      `<line x1="600" y1="18" x2="600" y2="657" stroke="#ffffff" stroke-width="3" stroke-opacity="0.75"/><line x1="70" y1="146" x2="540" y2="146" stroke="#f23645" stroke-width="2.6"/><line x1="70" y1="256" x2="540" y2="256" stroke="#ffffff" stroke-width="2.2" stroke-dasharray="8 5"/><line x1="70" y1="536" x2="540" y2="536" stroke="#089981" stroke-width="2.6" stroke-dasharray="8 5"/>` + tvBar(110, 210, 56, true, 182, 278, 22) + tvBar(154, 246, 84, false, 220, 344, 22) + tvBar(198, 256, 36, true, 242, 306, 20) + tvBar(242, 276, 114, false, 264, 404, 22) + `<circle cx="209" cy="256" r="6" fill="#ffffff"/><line x1="360" y1="152" x2="360" y2="250" stroke="#f23645" stroke-width="3.2"/><line x1="360" y1="262" x2="360" y2="528" stroke="#089981" stroke-width="3.2"/><polyline points="350,512 360,528 370,512" fill="none" stroke="#089981" stroke-width="3.2"/><line x1="660" y1="146" x2="1130" y2="146" stroke="#f23645" stroke-width="2.6"/><line x1="660" y1="412" x2="1130" y2="412" stroke="#ffffff" stroke-width="2.2" stroke-dasharray="8 5"/><line x1="660" y1="536" x2="1130" y2="536" stroke="#089981" stroke-width="2.6" stroke-dasharray="8 5"/>` + tvBar(710, 210, 56, true, 182, 278, 22) + tvBar(754, 256, 152, false, 242, 422, 22) + `<circle cx="765" cy="412" r="6" fill="#f23645"/><line x1="910" y1="152" x2="910" y2="404" stroke="#f23645" stroke-width="3.2"/><line x1="910" y1="420" x2="910" y2="528" stroke="#089981" stroke-width="3.2"/>` + badgeNo(1040, 470, 26) + // 第一層文字
      `<text x="275" y="64" fill="#ffffff" font-size="30" font-weight="800" text-anchor="middle">\u5148\u5B9A\u640D\u53CD\u63A8 \u2265 1:2R</text>` + badgeOk(454, 54, 16) + `<text x="536" y="134" fill="#f23645" font-size="18" font-weight="800" text-anchor="end">\u2460 \u5148\u5B9A\u5916\u5074\u5B89\u5168 SL\uFF08\u7559\u767D\uFF09</text><text x="536" y="244" fill="#ffffff" font-size="18" font-weight="700" text-anchor="end">\u2462 \u53CD\u63A8\u5408\u6CD5\u5165\u5834\u5340</text><text x="378" y="400" fill="#089981" font-size="21" font-weight="800">\u2265 1:2R</text><text x="536" y="564" fill="#089981" font-size="19" font-weight="800" text-anchor="end">\u2461 \u5C0D\u5074\u6D41\u52D5\u6027\u76EE\u6A19</text><text x="875" y="64" fill="#f23645" font-size="30" font-weight="800" text-anchor="middle">\u7A7A\u9593\u4E0D\u8DB3 &lt; 1:1.3R</text>` + badgeNo(1062, 54, 16) + `<text x="1126" y="400" fill="#f23645" font-size="18" font-weight="800" text-anchor="end">\u8FFD\u9032\u592A\u6DF1\uFF08SL \u8DDD\u96E2\u904E\u5927\uFF09</text><text x="900" y="586" fill="#f23645" font-size="19" font-weight="800" text-anchor="middle">\u5207\u5FAE\u89C0\u6FC0\u9032\u640D\uFF0F\u7B49\u6DF1\u56DE\u8ABF\uFF0F\u76F4\u63A5\u68C4\u55AE</text>`
    ),
    caption: "\u5224\uFF1A\u5148\u5B9A\u5916\u5074\u5B89\u5168\u6B62\u640D\uFF0C\u81F3\u5C0D\u5074\u6D41\u52D5\u6027\u9808 \u2265 1:2R\uFF1B\u505A\uFF1A\u5B89\u5168\u640D\u9580\u6ABB \u2265 1:1.3R",
    source: { label: "\u{1F4FA} v7.0_day3 \xB7 07:52 | \u6FC0\u9032 vs \u5B89\u5168\u6B62\u640D / v7.0_day4 \xB7 11:39 | 1:2 \u76C8\u8667\u6BD4\u9580\u6ABB", notePath: NOTE_V7_D3 }
  },
  v7_tl_rr: {
    imgCode: "LIQ-12",
    title: "\u6B62\u640D\u7559\u767D\u9632\u7529\u5C3E\uFF06\u4E0D\u539F\u5730\u91CD\u9032",
    svg: wrapSvg16x9(
      `<text x="600" y="54" fill="#ffffff" font-size="32" font-weight="800" text-anchor="middle">\u5916\u5074\u6B62\u640D\u7559\u767D\u9632\u7529\u5C3E \uFF06 \u6253\u640D\u56B4\u7981\u539F\u5730\u91CD\u9032</text><line x1="600" y1="96" x2="600" y2="610" stroke="#ffffff" stroke-opacity="0.6" stroke-width="2.5"/><line x1="80" y1="210" x2="540" y2="210" stroke="#089981" stroke-width="2.6"/><line x1="80" y1="274" x2="540" y2="274" stroke="#f23645" stroke-opacity="0.6" stroke-width="2" stroke-dasharray="6 5"/>` + tvBar(180, 326, 76, false, 240, 414, 26) + tvBar(250, 356, 108, false, 280, 476, 26) + `<text x="310" y="148" fill="#ffffff" font-size="24" font-weight="800" text-anchor="middle">\u2460 \u5916\u5074\u5B89\u5168\u640D\u7559\u547C\u5438\u7A7A\u9593</text><text x="536" y="196" fill="#089981" font-size="19" font-weight="800" text-anchor="end">\u5B89\u5168\u640D\uFF08\u2265 1:1.3R \u4E0D\u5207\u6FC0\u9032\u640D\uFF09\u2705</text><text x="536" y="260" fill="#f23645" font-size="18" font-weight="700" text-anchor="end">\u6B7B\u8CBC\u5F71\u7DDA\u6975\u9650\uFF08\u6613\u88AB\u7529\u5C3E\u6383\u6389\uFF09\u274C</text><text x="310" y="544" fill="#089981" font-size="20" font-weight="800" text-anchor="middle">\u7559\u8DB3\u7DE9\u885D\u7A7A\u9593\u9632\u5FAE\u89C0\u7529\u5C3E\u6D17\u76E4</text><line x1="660" y1="256" x2="1120" y2="256" stroke="#f23645" stroke-width="2.4" stroke-dasharray="8 6"/>` + tvBar(730, 276, 62, false, 260, 350, 24) + tvBar(800, 174, 108, true, 160, 294, 24) + badgeNo(880, 212, 24) + tvBar(970, 316, 78, false, 300, 408, 24) + badgeOk(1046, 356, 18) + `<text x="890" y="148" fill="#ffffff" font-size="24" font-weight="800" text-anchor="middle">\u2461 \u88AB\u6383\u505C\u624B\uFF0C\u7B49\u5168\u65B0\u5F62\u614B\u518D\u770B</text><text x="1116" y="242" fill="#f23645" font-size="18" font-weight="800" text-anchor="end">\u539F\u4F4D\u6253\u640D\uFF08\u8907\u5408\u91CD\u8907\u6E05\u6383\uFF09</text><text x="890" y="486" fill="#f23645" font-size="21" font-weight="800" text-anchor="middle">\u56B4\u7981\u540C\u4F4D\u6216\u66F4\u9AD8\u8655\u9023\u7E8C\u786C\u88DC\u55AE</text><text x="890" y="544" fill="#089981" font-size="20" font-weight="800" text-anchor="middle">\u8010\u5FC3\u7B49\u5168\u65B0\u7D50\u69CB\u5F62\u614B\u78BA\u7ACB\u624D\u91CD\u65B0\u8A55\u4F30</text>`
    ),
    caption: "\u5224\uFF1A\u5B89\u5168\u640D\u9054 1:1.3R \u4E0D\u5207\u6FC0\u9032\u640D\uFF1B\u505A\uFF1A\u5916\u5074\u6B62\u640D\u7559\u547C\u5438\u7A7A\u9593\u9632\u6383\u8569\uFF0C\u6253\u640D\u505C\u624B\u7B49\u65B0\u5F62\u614B",
    source: { label: "\u{1F4FA} v7.0_day3 \xB7 13:50 | \u6B62\u640D\u7559\u547C\u5438\u7A7A\u9593\u9632\u7529\u5C3E \xB7 39:28 | \u7834\u4F4D\u6B62\u640D\u653E\u6CD5", notePath: NOTE_V7_D3 }
  },
  v7_tf_std: {
    imgCode: "LIQ-01",
    title: "\u6A19\u6E96\u96D9\u6642\u6846\uFF5CD1 \u5340\u9593 \uFF0B 1H \u8A02\u55AE\u6D41",
    svg: wrapSvg16x9(
      `<text x="600" y="56" fill="#ffffff" font-size="32" font-weight="800" text-anchor="middle">v7.0 \u6A19\u6E96\u96D9\u6642\u6846\uFF08\u7D14\u6DE8\u50F9\u683C\u884C\u70BA\u30FB\u7121 EMA50\uFF09</text><rect x="70" y="140" width="330" height="390" rx="14" fill="#1e222d" stroke="#089981" stroke-width="2.5"/><text x="235" y="196" fill="#089981" font-size="24" font-weight="800" text-anchor="middle">\u2460 \u5916\u90E8\u5340\u9593\uFF1AD1</text><text x="235" y="256" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">\u6A19\u5B9A\u73FE\u50F9\u4E0A\u4E0B\u5169\u8F49\u6298\u9EDE</text><text x="235" y="306" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">\u758A\u52A0 PMH/PML\u3001PDH/PDL</text><text x="235" y="356" fill="#ffffff" font-size="19" font-weight="700" text-anchor="middle">\u5167\u90E8\u6D41\u52D5\u6027\u6846\u9078\u5BB9\u932F\u5340\u584A</text><rect x="435" y="140" width="330" height="390" rx="14" fill="#1e222d" stroke="#ffffff" stroke-opacity="0.6" stroke-width="2"/><text x="600" y="196" fill="#ffffff" font-size="24" font-weight="800" text-anchor="middle">\u2461 \u8A02\u55AE\u6D41\uFF1A1H</text><text x="600" y="256" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">\u5224\u5B9A\u55AE\u4E00 Order Flow \u65B9\u5411</text><text x="600" y="306" fill="#089981" font-size="19" font-weight="800" text-anchor="middle">\u76E4\u524D\u8A2D Plan A/B/C \u4E09\u8B66\u5831</text><text x="600" y="356" fill="#f23645" font-size="19" font-weight="800" text-anchor="middle">\u9707\u76EA\u7A4D\u7D2F\u6216\u6DF7\u4E82\u5373\u8DF3\u904E</text><rect x="800" y="140" width="330" height="390" rx="14" fill="#1e222d" stroke="#089981" stroke-width="2.5"/><text x="965" y="196" fill="#089981" font-size="24" font-weight="800" text-anchor="middle">\u2462 \u53F3\u5074\u9032\u5834\uFF1A15M / 5M</text><text x="965" y="256" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">\u5916\u5074\u7B49\u516D\u5927\u5FAE\u89C0\u5F62\u614B</text><text x="965" y="306" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">\u770B\u4E0D\u6E05\u76F4\u9000 1H \u7D93\u5178 K</text><text x="965" y="356" fill="#089981" font-size="19" font-weight="800" text-anchor="middle">\u5916\u5074\u6B62\u640D\u53CD\u63A8 \u2265 1:2R</text>` + badgeNo(260, 608, 14) + `<text x="284" y="615" fill="#f23645" font-size="20" font-weight="800">\u56B4\u7981\u53EA\u770B PDH/PDL\u3001\u62FF\u9031\u7DDA\u5B9A\u65E5\u5167\u504F\u5411\u6216 5M \u81E8\u6642\u96D9\u5237</text>`
    ),
    caption: "\u505A\uFF1AD1 \u5169\u9EDE\u5B9A\u5340\u9593 \u2192 1H \u5B9A\u55AE\u4E00 Order Flow \u2192 15M/5M \u6216 1H \u7D93\u5178 K \u65BC\u5916\u5074\u9032\u5834",
    guardrail: "\u7981\u53EA\u770B PDH/PDL \u6216\u9031\u7DDA\u5B9A\u65E5\u5167\u504F\u5411\uFF1B1H \u6DF7\u4E82\u6216\u7A4D\u7D2F\u671F\u76F4\u63A5\u8DF3\u904E\u3002",
    source: { label: "\u{1F4FA} v7.0_day2 \xB7 06:02 | 1D \u5167\u5916\u90E8\u4EA4\u6613\u5340\u9593 \xB7 17:01 | 1H Order Flow \u5224\u65B7\u504F\u5411", notePath: NOTE_V7_D2 }
  },
  v7_tf_intra: {
    imgCode: "LIQ-02",
    title: "\u65E5\u5167\u7B49\u50F9\uFF5C4H \u5340\u9593 \uFF0B 30M \u8A02\u55AE\u6D41 \uFF0B 5M",
    svg: wrapSvg16x9(
      `<text x="600" y="56" fill="#ffffff" font-size="32" font-weight="800" text-anchor="middle">v7.0 \u65E5\u5167\u7B49\u50F9\u6620\u5C04\uFF084H \uFF0B 30M \uFF0B 5M\uFF09</text><rect x="70" y="140" width="330" height="390" rx="14" fill="#1e222d" stroke="#089981" stroke-width="2.5"/><text x="235" y="196" fill="#089981" font-size="24" font-weight="800" text-anchor="middle">\u2460 \u5916\u90E8\u5340\u9593\uFF1A4H</text><text x="235" y="258" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">\u5708\u5B9A\u65E5\u5167\u6CE2\u6BB5\u6D41\u52D5\u6027\u908A\u754C</text><text x="235" y="310" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">\u9396\u5B9A\u4E0A\u4E0B\u672A\u6E2C\u6D41\u52D5\u6027\u6C60</text><rect x="435" y="140" width="330" height="390" rx="14" fill="#1e222d" stroke="#ffffff" stroke-opacity="0.6" stroke-width="2"/><text x="600" y="196" fill="#ffffff" font-size="24" font-weight="800" text-anchor="middle">\u2461 \u8A02\u55AE\u6D41\uFF1A30M</text><text x="600" y="258" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">\u5F37\u63A8\u7DE9\u56DE\uFF1D\u725B\uFF0F\u6025\u6BBA\u7DE9\u5F48\uFF1D\u718A</text><text x="600" y="310" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">\u55AE\u4E00\u65B9\u5411\u4E0D\u731C\u65B0\u805E\u6578\u64DA</text><rect x="800" y="140" width="330" height="390" rx="14" fill="#1e222d" stroke="#089981" stroke-width="2.5"/><text x="965" y="196" fill="#089981" font-size="24" font-weight="800" text-anchor="middle">\u2462 \u5165\u5834\uFF1A5M\uFF08\u52A0\u5009 15M\uFF09</text><text x="965" y="258" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">\u53F3\u5074\u6383\u8569\u6536\u56DE\u6216\u771F\u7834\u4F4D</text><text x="965" y="310" fill="#089981" font-size="19" font-weight="800" text-anchor="middle">\u500B\u4EBA\u7A69\u76C8\u5E33\u52A0\u5009\u9996\u9078 15M</text>` + badgeOk(295, 608, 14) + `<text x="320" y="615" fill="#089981" font-size="20" font-weight="800">\u517C\u8077\u6216\u75B2\u52DE\u671F\u505C\u4E3B\u529B\u5927\u5E33\uFF0C\u512A\u5148\u5207\u56DE 15M\uFF5E1H \u7A69\u5065\u7BC0\u594F</text>`
    ),
    caption: "\u505A\uFF1A4H \u5B9A\u5340\u9593 \u2192 30M \u5B9A Order Flow \u2192 5M \u53F3\u5074\u9032\u5834\uFF08\u9AD8\u968E EMA \u52A0\u5009\u9996\u9078 15M\uFF09",
    source: { label: "\u{1F4FA} v7.0_day2 \xB7 42:00 | 4H \u914D\u5408 30M \u627E Order Flow \xB7 1:03:23 | \u65E5\u5167\u4EA4\u6613\u6642\u6846\u7BC0\u594F", notePath: NOTE_V7_D2 }
  },
  v7_tl_be: {
    imgCode: "LIQ-13",
    title: "\u52D5\u614B\u4FDD\u672C\uFF08BE\uFF09\u8207\u9047\u963B\u5206\u6279\u843D\u888B",
    svg: wrapSvg16x9(
      // 雙欄實戰操作（零文字盒）：左＝飛離成本/遇 PMH/PML 阻礙推 BE（或先減半倉）✅ ｜ 右＝反側掃蕩不創新高（3R→2.2R）分批落袋 ✅
      `<line x1="600" y1="18" x2="600" y2="657" stroke="#ffffff" stroke-width="3" stroke-opacity="0.75"/><line x1="66" y1="182" x2="546" y2="182" stroke="#f23645" stroke-width="2.2" stroke-dasharray="8 6"/><line x1="66" y1="484" x2="546" y2="484" stroke="#089981" stroke-width="2.4" stroke-dasharray="8 5"/><line x1="66" y1="556" x2="360" y2="556" stroke="#f23645" stroke-width="2.4"/>` + tvBar(100, 424, 58, true, 410, 494, 22) + tvBar(148, 360, 64, true, 346, 436, 22) + tvBar(196, 294, 66, true, 280, 372, 22) + tvBar(244, 226, 68, true, 194, 306, 22) + tvBar(292, 210, 46, false, 186, 270, 22) + `<line x1="255" y1="186" x2="255" y2="480" stroke="#ffffff" stroke-opacity="0.55" stroke-width="2" stroke-dasharray="5 4"/><line x1="112" y1="550" x2="112" y2="492" stroke="#089981" stroke-width="3.6"/><polyline points="102,506 112,492 122,506" fill="none" stroke="#089981" stroke-width="3.6"/><line x1="656" y1="210" x2="1136" y2="210" stroke="#ffffff" stroke-opacity="0.55" stroke-width="2" stroke-dasharray="6 5"/><line x1="656" y1="484" x2="1136" y2="484" stroke="#089981" stroke-width="2.2" stroke-dasharray="8 5"/>` + tvBar(690, 390, 92, true, 376, 496, 22) + tvBar(740, 296, 94, true, 282, 404, 22) + tvBar(790, 212, 84, true, 196, 310, 22) + tvBar(840, 226, 48, false, 206, 290, 22) + tvBar(890, 250, 44, true, 222, 308, 22) + tvBar(940, 278, 74, false, 264, 368, 22) + `<circle cx="951" cy="316" r="6" fill="#ffffff"/><line x1="951" y1="316" x2="1010" y2="366" stroke="#ffffff" stroke-width="2"/><text x="275" y="64" fill="#ffffff" font-size="30" font-weight="800" text-anchor="middle">\u98DB\u96E2\uFF0F\u9047\u963B\u63A8 BE</text>` + badgeOk(454, 54, 16) + `<text x="542" y="168" fill="#f23645" font-size="18" font-weight="800" text-anchor="end">PMH / PML \u95DC\u9375\u963B\u7919</text><text x="542" y="470" fill="#089981" font-size="19" font-weight="800" text-anchor="end">\u63A8 BE \u4FDD\u672C\uFF08\u6216\u5148\u6E1B\u534A\u5009\uFF09</text><text x="360" y="584" fill="#f23645" font-size="18" font-weight="700" text-anchor="end">\u539F SL</text><text x="875" y="64" fill="#ffffff" font-size="30" font-weight="800" text-anchor="middle">\u4E0D\u5275\u65B0\u9AD8\u5206\u6279\u843D\u888B</text>` + badgeOk(1062, 54, 16) + `<text x="1132" y="196" fill="#ffffff" font-size="18" font-weight="700" text-anchor="end">\u524D\u9AD8 3R\uFF08\u53CD\u5074\u6383\u8569\u672A\u7834\uFF09</text><text x="1016" y="374" fill="#089981" font-size="20" font-weight="800">\u56DE\u64A4 2.2R \u843D\u888B</text><text x="900" y="564" fill="#ffffff" font-size="19" font-weight="700" text-anchor="middle">\u9047\u963B\u679C\u65B7\u843D\u888B\u30FB\u4FDD\u8B77\u65E2\u5F97\u5927 R \u5229\u6F64</text>`
    ),
    caption: "\u505A\uFF1A\u98DB\u96E2\u6210\u672C\u6216\u9047 PMH/PML \u963B\u7919\u63A8 BE\uFF1B\u505A\uFF1A\u53CD\u5074\u6383\u8569\u4E0D\u5275\u65B0\u9AD8\uFF08\u5982 3R\u21922.2R\uFF09\u5206\u6279\u843D\u888B",
    source: { label: "\u{1F4FA} v7.0_day2 \xB7 14:19 | \u5206\u6279\u7BA1\u7406\u8207\u5E73\u50F9\u4FDD\u8B77 (BE) \xB7 26:01 | \u9047\u963B\u6383\u8569\u4E0D\u5275\u65B0\u9AD8", notePath: NOTE_V7_D2 }
  },
  v7_tl_add: {
    imgCode: "LIQ-14",
    title: "加倉風控與 10/20 EMA 交叉全平",
    svg: wrapSvg16x9(
      // 全寬時間軸演進：底倉 BE → 加倉 ①/② 獨立 1:2R → 全倉止損沿 20EMA 外階梯抬升 → 右側 10/20 EMA 實際交叉白圓點全平
      `<line x1="68" y1="536" x2="360" y2="536" stroke="#089981" stroke-width="2.4" stroke-dasharray="8 5"/><path d="M90 500 Q540 240 1050 286" fill="none" stroke="#ffffff" stroke-width="3.2"/><path d="M90 540 Q560 320 1050 250" fill="none" stroke="#f23645" stroke-width="3.4"/><polyline points="290,536 290,466 470,466 470,382 690,382" fill="none" stroke="#089981" stroke-width="2.6" stroke-dasharray="7 4"/><line x1="360" y1="528" x2="360" y2="474" stroke="#089981" stroke-width="3.2"/><polyline points="352,484 360,474 368,484" fill="none" stroke="#089981" stroke-width="3.2"/><line x1="560" y1="458" x2="560" y2="390" stroke="#089981" stroke-width="3.2"/><polyline points="552,400 560,390 568,400" fill="none" stroke="#089981" stroke-width="3.2"/>` + tvBar(110, 474, 58, true, 460, 542, 22) + tvBar(210, 412, 28, true, 398, 452, 20) + tvBar(244, 418, 26, false, 404, 456, 20) + tvBar(278, 336, 78, true, 322, 426, 22) + tvBar(410, 306, 26, true, 292, 344, 20) + tvBar(444, 312, 24, false, 298, 348, 20) + tvBar(478, 226, 82, true, 212, 320, 22) + tvBar(620, 210, 48, false, 196, 272, 22) + tvBar(670, 246, 56, false, 232, 316, 22) + tvBar(720, 278, 62, false, 264, 354, 22) + `<circle cx="776" cy="272" r="7" fill="#ffffff"/><circle cx="289" cy="336" r="6" fill="#089981"/><circle cx="489" cy="226" r="6" fill="#089981"/><line x1="776" y1="272" x2="840" y2="366" stroke="#f23645" stroke-width="2.4"/><text x="600" y="52" fill="#ffffff" font-size="32" font-weight="800" text-anchor="middle">\u8077\u696D 10/20 EMA \u6EFE\u52D5\u52A0\u5009\uFF08\u50C5\u7A69\u76C8\u500B\u4EBA\u5E33\u30FB\u9996\u9078 15M\uFF09</text><text x="68" y="564" fill="#089981" font-size="18" font-weight="800">\u524D\u63D0\uFF1A\u5E95\u5009\u5DF2\u63A8 BE</text><text x="298" y="324" fill="#089981" font-size="18" font-weight="800">\u52A0\u5009 \u2460\uFF08\u7368\u7ACB 1:2R\uFF09</text><text x="498" y="214" fill="#089981" font-size="18" font-weight="800">\u52A0\u5009 \u2461\uFF08\u7368\u7ACB 1:2R\uFF09</text><text x="470" y="516" fill="#089981" font-size="18" font-weight="800">\u5168\u5009\u6B62\u640D\u6CBF 20EMA \u5916\u5074\u4E0A\u79FB</text><text x="1056" y="294" fill="#ffffff" font-size="18" font-weight="700">10 EMA</text><text x="1056" y="256" fill="#f23645" font-size="18" font-weight="800">20 EMA</text><text x="846" y="378" fill="#f23645" font-size="21" font-weight="800">10/20 \u4EA4\u53C9 \u2192 \u5168\u90E8\u624B\u52D5\u5E73\u5009</text>` + badgeNo(280, 622, 14) + `<text x="304" y="629" fill="#f23645" font-size="19" font-weight="800">\u81EA\u71DF\u6A5F\u69CB\u8003\u6838\u56B4\u7981\u52A0\u5009\uFF08\u5224\u55AE\u908A\u62BC\u6CE8\u9055\u898F\uFF09\uFF1B\u672A\u6536\u76E4\u7834\u4F4D\u4E0D\u63D0\u524D\u52A0</text>`
    ),
    caption: "做：每筆加倉視為獨立交易（初設 1:2R），止損移動至 20EMA 外；一旦見 10/20 EMA 交叉立即全部平倉",
    guardrail: "\u81EA\u71DF\u8003\u6838\u56B4\u7981\u4F7F\u7528\u52A0\u5009\u7CFB\u7D71\uFF1B\u58D3\u7E2E\u672A\u6536\u76E4\u78BA\u8A8D\u4E0D\u63D0\u524D\u52A0\u3002",
    source: { label: "\u{1F4FA} v7.0_day3 \xB7 1:01:44 | \u52A0\u5009\u98A8\u63A7\u8207\u79FB\u640D \xB7 1:03:12 | 10/20 EMA \u4EA4\u53C9\u5168\u5E73", notePath: NOTE_V7_D3 }
  },
  v7_tl_100: {
    imgCode: "LIQ-15",
    title: "\u767E\u7B46\u5C0F\u771F\u5009\u8A66\u7149\uFF5C\u6A5F\u7387\u5927\u8166\u91CD\u5851",
    svg: wrapSvg16x9(
      `<text x="600" y="56" fill="#ffffff" font-size="32" font-weight="800" text-anchor="middle">\u55AE\u4E00\u7CFB\u7D71 100 \u7B46\u5C0F\u771F\u5009\u8A66\u7149\uFF08\u5EFA\u7ACB\u6A5F\u7387\u601D\u7DAD\uFF09</text><rect x="70" y="140" width="330" height="390" rx="14" fill="#1e222d" stroke="#089981" stroke-width="2.5"/><text x="235" y="196" fill="#089981" font-size="24" font-weight="800" text-anchor="middle">\u2460 \u56FA\u5B9A\u98A8\u96AA\u30FB\u5C0F\u771F\u5009</text><text x="235" y="258" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">\u6BCF\u55AE\u56FA\u5B9A\u98A8\u96AA\uFF08\u5982 1%\uFF09</text><text x="235" y="308" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">\u55AE\u7B46\u76C8\u8667\u5F7C\u6B64\u96A8\u6A5F\u7368\u7ACB</text><text x="235" y="358" fill="#f23645" font-size="19" font-weight="800" text-anchor="middle">\u9023\u8667 10 \u55AE\u98A8\u96AA\u6E1B\u534A</text><rect x="435" y="140" width="330" height="390" rx="14" fill="#1e222d" stroke="#ffffff" stroke-opacity="0.6" stroke-width="2"/><text x="600" y="196" fill="#ffffff" font-size="24" font-weight="800" text-anchor="middle">\u2461 \u904E\u7A0B\u96F6\u9055\u898F\uFF1DA \u7D1A</text><text x="600" y="258" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">\u5206\u6790\u30FB\u7BA1\u7406\u30FB\u8A18\u9304\u4E09\u4F4D\u4E00\u9AD4</text><text x="600" y="308" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">\u7455\u75B5\u55AE\u5B58\u79C1\u4EBA\u5716\u5EAB\u89E3\u8E0F\u7A7A</text><text x="600" y="358" fill="#089981" font-size="19" font-weight="800" text-anchor="middle">1:2 \u50C5\u9700 33% \u52DD\u7387\u6253\u5E73</text><rect x="800" y="140" width="330" height="390" rx="14" fill="#1e222d" stroke="#089981" stroke-width="2.5"/><text x="965" y="196" fill="#089981" font-size="24" font-weight="800" text-anchor="middle">\u2462 \u6EFF\u767E\u7B46\u624D EV \u5206\u7D1A</text><text x="965" y="258" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">\u6EFF 100 \u7B46\u7D71\u8A08\u6B63\u671F\u671B\u503C</text><text x="965" y="308" fill="#ffffff" font-size="20" font-weight="700" text-anchor="middle">\u7BE9\u51FA\u738B\u724C\u5F62\u614B\u518D\u505A\u52A0\u78BC</text><text x="965" y="358" fill="#f23645" font-size="19" font-weight="800" text-anchor="middle">\u4E2D\u9014\u63DB\u7B56\u7565\u9808\u6B78\u96F6\u91CD\u7B97</text>` + badgeNo(315, 608, 14) + `<text x="340" y="615" fill="#f23645" font-size="20" font-weight="800">\u56B4\u7981\u6A21\u64EC\u5009\uFF0F\u91CD\u64AD\u5237\u55AE\u5145\u6578\uFF1B\u5927\u5E33\u6236\u9396\u7DCA\u3001\u6FC0\u9032\u7528\u5C0F\u5E33\u6236</text>`
    ),
    caption: "\u505A\uFF1A\u56FA\u5B9A\u98A8\u96AA\uFF08\u5982 1%\uFF09\u4EE5\u5C0F\u771F\u5009\u8DD1\u6EFF 100 \u7B46\uFF08\u9023\u8667 10 \u55AE\u6E1B\u534A\u3001\u4E2D\u9014\u63DB\u7B56\u7565\u6B78\u96F6\uFF09\uFF1B\u505A\uFF1A\u6EFF\u767E\u7B46\u518D\u505A EV \u5206\u7D1A\u52A0\u78BC",
    guardrail: "\u56B4\u7981\u62FF\u6A21\u64EC\u5009\u6216\u91CD\u64AD\u5237\u55AE\u5145\u6578\u3002",
    source: { label: "\u{1F4FA} v7.0_day4 \xB7 05:22 | \u767E\u7B46\u4EA4\u6613\u5BE6\u8B49 \xB7 27:33 | 100 \u7B46\u6A5F\u7387\u5927\u8166\u6311\u6230\u958B\u59CB", notePath: NOTE_V7_D4 }
  }
};
function applyDiagramsMap(diagramsObj) {
  if (!diagramsObj || typeof diagramsObj !== "object") return;
  for (const [k, v] of Object.entries(diagramsObj)) {
    if (!v || typeof v !== "object" || !STRATEGY_DIAGRAMS[k]) continue;
    if (typeof v.title === "string" && v.title.trim()) STRATEGY_DIAGRAMS[k].title = v.title.trim();
    if (typeof v.caption === "string" && v.caption.trim()) STRATEGY_DIAGRAMS[k].caption = v.caption.trim();
    if (typeof v.guardrail === "string") STRATEGY_DIAGRAMS[k].guardrail = v.guardrail.trim();
    if (v.source && typeof v.source === "object") {
      STRATEGY_DIAGRAMS[k].source = {
        ...(STRATEGY_DIAGRAMS[k].source || {}),
        ...(typeof v.source.label === "string" ? { label: v.source.label } : {}),
        ...(typeof v.source.notePath === "string" ? { notePath: v.source.notePath } : {})
      };
    }
  }
}
var DIAG_META_OVERRIDES = {};
var DIAG_META_LOADED = false;
async function loadGlobalDiagMetaOverrides(app) {
  try {
    const adapter = app?.vault?.adapter;
    if (!adapter || !(await adapter.exists(CONFIG_PATH))) {
      DIAG_META_LOADED = true;
      return;
    }
    const raw = String(await adapter.read(CONFIG_PATH));
    const parsed = raw.trim() ? JSON.parse(raw) : {};
    if (parsed && typeof parsed === "object" && parsed.diagrams && typeof parsed.diagrams === "object") {
      applyDiagramsMap(parsed.diagrams);
    }
    DIAG_META_OVERRIDES = {};
  } catch {
  } finally {
    DIAG_META_LOADED = true;
  }
}
var DIAG_SAVE_QUEUE = Promise.resolve();
function saveGlobalDiagMetaOverride(app, diagramKey, patch) {
  if (!diagramKey) return Promise.resolve({ ok: false, err: "缺少 diagramKey" });
  const base = STRATEGY_DIAGRAMS[diagramKey] || {};
  for (const field of ["title", "caption", "guardrail"]) {
    if (field in patch) {
      const val = typeof patch[field] === "string" ? patch[field].trim() : "";
      if (val || field === "guardrail") {
        base[field] = val;
      }
    }
  }
  if ("sourceLabel" in patch && typeof patch.sourceLabel === "string") {
    base.source = { ...(base.source || {}), label: patch.sourceLabel.trim() };
  }
  STRATEGY_DIAGRAMS[diagramKey] = base;
  try {
    window.dispatchEvent(new CustomEvent("tos:diag-meta-updated", { detail: { diagramKey } }));
  } catch {
  }
  const task = DIAG_SAVE_QUEUE.then(async () => {
    const cfgPath = typeof CONFIG_PATH === "string" && CONFIG_PATH ? CONFIG_PATH : "System/trading-os-config.json";
    try {
      const tf = app?.vault?.getAbstractFileByPath?.(cfgPath);
      const adapter = app?.vault?.adapter;
      let raw = "";
      if (adapter && (await adapter.exists(cfgPath))) {
        raw = String(await adapter.read(cfgPath));
      } else if (tf && typeof app.vault.read === "function") {
        raw = String(await app.vault.read(tf));
      } else {
        throw new Error(`找不到設定檔 ${cfgPath}`);
      }
      const parsed = raw.trim() ? JSON.parse(raw) : {};
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("trading-os-config.json 格式錯誤，取消寫入");
      }
      if (!parsed.diagrams || typeof parsed.diagrams !== "object") parsed.diagrams = {};
      const prev = parsed.diagrams[diagramKey] || {};
      parsed.diagrams[diagramKey] = {
        imgCode: base.imgCode || prev.imgCode || diagramKey,
        title: base.title || prev.title || "",
        caption: base.caption || prev.caption || "",
        guardrail: typeof base.guardrail === "string" ? base.guardrail : (prev.guardrail || ""),
        source: base.source || prev.source || { label: "", notePath: "" }
      };
      const outTxt = JSON.stringify(parsed, null, 2) + "\n";
      if (tf && typeof app.vault.modify === "function") {
        await app.vault.modify(tf, outTxt);
      } else if (adapter) {
        await adapter.write(cfgPath, outTxt);
      } else {
        throw new Error("無法存取 Vault 寫入介面");
      }
      return { ok: true };
    } catch (e) {
      const msg = e?.message || String(e);
      new import_obsidian3.Notice(`寫入 ${cfgPath} 失敗：${msg}`);
      return { ok: false, err: msg };
    }
  });
  DIAG_SAVE_QUEUE = task.catch(() => { });
  return task;
}
function renderVideoSourceEditor(container, opts) {
  const { getValue, setValue, defaultValue = "", notePath = "", onChange, getDefaultTopic } = opts;
  const wrap = container.createDiv({ cls: "tos-vs-editor" });
  const chipsBox = wrap.createDiv({ cls: "tos-vs-rows" });
  const addBar = wrap.createDiv({ cls: "tos-vs-add-bar" });

  const getEffective = () => {
    const v = getValue();
    return (v && String(v).trim()) ? String(v).trim() : defaultValue;
  };

  const parseEntries = (labelStr) => {
    const entries = [];
    const resolved = resolveDiagramVideoJumps({ label: labelStr, notePath });
    const topicByPair = new Map(resolved.map((r) => [`${r.courseLabel}#${r.timeLabel}`, r.topic]));
    for (const seg of String(labelStr || "").split(/\s+\/\s+/).map((s) => s.trim()).filter(Boolean)) {
      const clean = seg.replace(/^📺\s*/, "").trim();
      const rawCourse = clean.replace(/\b\d{1,2}:\d{2}(?::\d{2})?(?:\s*\|\s*[^·/]+)?/g, "").replace(/[·\s]+$/g, "").replace(/^[·\s]+/g, "").trim();
      const matchedHint = SEGMENT_NOTE_HINTS.find((h) => rawCourse.includes(h.kw) || rawCourse === h.short);
      const course = matchedHint ? matchedHint.short : (rawCourse || "29課");
      const rx = /\b(\d{1,2}:\d{2}(?::\d{2})?)(?:\s*\|\s*([^·/]+))?/g;
      let mm;
      let foundAny = false;
      while ((mm = rx.exec(clean)) !== null) {
        foundAny = true;
        const tm = mm[1];
        const explicitTopic = mm[2] ? mm[2].trim() : "";
        const autoTopic = topicByPair.get(`${course}#${tm}`) || "";
        entries.push({
          course,
          time: tm,
          topic: explicitTopic || (autoTopic !== course && autoTopic !== "課程重點片段" ? autoTopic : "")
        });
      }
      if (!foundAny && clean) {
        entries.push({ course, time: "", topic: "" });
      }
    }
    return entries;
  };

  const rebuildLabel = (entries) => {
    if (!entries.length) return "";
    const groups = [];
    for (const e of entries) {
      const token = e.time ? (e.topic ? `${e.time}|${e.topic}` : e.time) : "";
      const last = groups[groups.length - 1];
      if (last && last.course === e.course && token) {
        last.tokens.push(token);
      } else {
        groups.push({ course: e.course, tokens: token ? [token] : [] });
      }
    }
    return "📺 " + groups.map((g) => g.tokens.length ? `${g.course} · ${g.tokens.join(" · ")}` : g.course).join(" / ");
  };

  const commitEntries = (entries) => {
    const next = rebuildLabel(entries);
    setValue(next);
    if (onChange) onChange(next);
  };

  const renderChips = () => {
    chipsBox.empty();
    const curStr = getEffective();
    if (curStr === "__NONE__") {
      chipsBox.createSpan({ cls: "tos-vs-empty", text: "（已清空所有跳轉連結）" });
    } else {
      const entries = parseEntries(curStr);
      if (!entries.length) {
        chipsBox.createSpan({ cls: "tos-vs-empty", text: "（尚無跳轉連結）" });
      } else {
        entries.forEach((ent, idx) => {
          const rowEl = chipsBox.createDiv({ cls: "tos-vs-row" });
          const cSel = rowEl.createEl("select", { cls: "tos-select tos-vs-sel" });
          let hasOpt = false;
          for (const h of SEGMENT_NOTE_HINTS) {
            const opt = cSel.createEl("option", { value: h.short, text: h.short });
            if (h.short === ent.course) { opt.selected = true; hasOpt = true; }
          }
          if (!hasOpt && ent.course) {
            const opt = cSel.createEl("option", { value: ent.course, text: ent.course });
            opt.selected = true;
          }
          const tIn = rowEl.createEl("input", { type: "text", cls: "tos-vs-time", value: ent.time, placeholder: "MM:SS" });
          const topicIn = rowEl.createEl("input", { type: "text", cls: "tos-vs-topic", value: ent.topic || "", placeholder: "主題說明（選填／留空自動生成）" });
          cSel.onchange = () => {
            entries[idx].course = cSel.value;
            commitEntries(entries);
          };
          tIn.oninput = () => {
            entries[idx].time = tIn.value.trim();
            commitEntries(entries);
          };
          topicIn.oninput = () => {
            entries[idx].topic = topicIn.value.trim().replace(/[|·]/g, " ");
            commitEntries(entries);
          };
          const mkMove = (lbl, dir, disabled) => {
            const mb = rowEl.createEl("button", { type: "button", cls: "tos-vs-move", text: lbl });
            mb.title = dir < 0 ? "上移" : "下移";
            mb.disabled = disabled;
            mb.onclick = () => {
              const j = idx + dir;
              if (j < 0 || j >= entries.length) return;
              [entries[idx], entries[j]] = [entries[j], entries[idx]];
              commitEntries(entries);
              renderChips();
            };
          };
          mkMove("↑", -1, idx === 0);
          mkMove("↓", 1, idx === entries.length - 1);
          const delBtn = rowEl.createEl("button", { type: "button", cls: "tos-vs-del", text: "✕" });
          delBtn.title = "移除此跳轉";
          delBtn.onclick = () => {
            entries.splice(idx, 1);
            commitEntries(entries);
            renderChips();
          };
        });
      }
    }
    const rawCur = getValue();
    if (rawCur && defaultValue && rawCur !== defaultValue) {
      const rst = chipsBox.createEl("button", { type: "button", cls: "tos-vs-rst", text: "↩ 還原預設" });
      rst.onclick = () => {
        setValue("");
        if (onChange) onChange("");
        renderChips();
      };
    }
  };

  const courseSel = addBar.createEl("select", { cls: "tos-select tos-vs-sel" });
  for (const h of SEGMENT_NOTE_HINTS) {
    courseSel.createEl("option", { value: h.short, text: h.short });
  }
  const timeIn = addBar.createEl("input", { type: "text", cls: "tos-vs-time", placeholder: "MM:SS" });
  const fallbackTopicHint = typeof getDefaultTopic === "function" ? String(getDefaultTopic() || "").trim() : "";
  const topicAddIn = addBar.createEl("input", {
    type: "text",
    cls: "tos-vs-topic",
    placeholder: fallbackTopicHint ? `主題說明（留空帶入：${fallbackTopicHint}）` : "主題說明（留空帶入目前卡片標題）"
  });
  const addBtn = addBar.createEl("button", { type: "button", cls: "tos-vs-add-btn", text: "+ 加入" });
  const doAdd = () => {
    const tm = timeIn.value.trim();
    if (!/^\d{1,2}:\d{2}(:\d{2})?$/.test(tm)) {
      new import_obsidian3.Notice("請輸入正確時間格式（例如 03:45 或 1:35:38）");
      return;
    }
    const rawTp = topicAddIn.value.trim().replace(/[|·]/g, " ");
    const curCardTopic = (typeof getDefaultTopic === "function" ? String(getDefaultTopic() || "") : "").trim().replace(/[|·]/g, " ");
    const tp = rawTp || curCardTopic || `${courseSel.value} (${tm})`;
    const curStr = getEffective();
    const entries = curStr === "__NONE__" ? [] : parseEntries(curStr);
    entries.push({
      course: courseSel.value,
      time: tm,
      topic: tp
    });
    commitEntries(entries);
    timeIn.value = "";
    topicAddIn.value = "";
    renderChips();
  };
  addBtn.onclick = doAdd;
  timeIn.onkeydown = (ev) => {
    if (ev.key === "Enter") { ev.preventDefault(); doAdd(); }
  };
  topicAddIn.onkeydown = (ev) => {
    if (ev.key === "Enter") { ev.preventDefault(); doAdd(); }
  };

  renderChips();
  return wrap;
}
function buildDiagramsSnapshot() {
  const out = {};
  for (const [dk, dv] of Object.entries(STRATEGY_DIAGRAMS)) {
    out[dk] = {
      imgCode: dv.imgCode || "",
      title: dv.title || "",
      caption: dv.caption || "",
      guardrail: dv.guardrail || "",
      source: dv.source ? { label: dv.source.label || "", notePath: dv.source.notePath || "" } : { label: "", notePath: "" }
    };
  }
  return out;
}
function applyDiagMetaOverride(diagramKey, baseSpec) {
  if (!baseSpec) return baseSpec;
  const ov = diagramKey ? DIAG_META_OVERRIDES[diagramKey] : null;
  if (!ov) return baseSpec;
  return {
    ...baseSpec,
    title: typeof ov.title === "string" && ov.title.trim() ? ov.title : baseSpec.title,
    caption: typeof ov.caption === "string" && ov.caption.trim() ? ov.caption : baseSpec.caption,
    guardrail: typeof ov.guardrail === "string" && ov.guardrail.trim() ? ov.guardrail : baseSpec.guardrail
  };
}
function resolveDiagramSpec(item) {
  if (!item) return null;
  const key = String(item.diagramKey || item.key || "").trim();
  const rawBase = key ? STRATEGY_DIAGRAMS[key] : void 0;
  const base = applyDiagMetaOverride(key, rawBase);
  const customCap = String(item.caption || "").trim();
  const customImg = String(item.image || "").trim();
  if (!base && !customCap && !customImg) return null;
  return {
    imgCode: base?.imgCode || key,
    title: String(item.title || item.name || item.head || base?.title || ""),
    svg: base?.svg || "",
    caption: customCap || base?.caption || "",
    guardrail: base?.guardrail,
    source: base?.source || { label: "", notePath: "" }
  };
}
function isVaultFile(f) {
  return Boolean(f && typeof f === "object" && typeof f.path === "string" && !("children" in f));
}
var SVG_COLOR_LABEL_RE = /^(?:目標|BOS\s*)?(?:紅|綠|紫|青|藍|黃|橙|灰|白)(?:色)?(?:虛線|實線|線|框|箱|區間|區|圓點|點|實體)(?:\s*[A-Z])?$/;
function sanitizeCaptionForCustomImage(caption) {
  return caption.split(/[；]/).map((seg) => seg.trim()).filter(Boolean).map((seg) => {
    const idx = seg.indexOf("\uFF1A");
    if (idx > 0) {
      const prefix = seg.slice(0, idx).trim();
      if (SVG_COLOR_LABEL_RE.test(prefix)) {
        return seg.slice(idx + 1).trim();
      }
    }
    return seg;
  }).filter(Boolean).join("\uFF1B");
}
function countCoveredDiagrams(app) {
  const entries = Object.entries(STRATEGY_DIAGRAMS);
  const total = entries.length;
  if (!app?.vault) return { covered: 0, total };
  let covered = 0;
  for (const [key, spec] of entries) {
    if (resolveAutoImagePath(app, { diagramKey: key }, spec) || findAutoSvgFile(app, { diagramKey: key }, spec)) {
      covered++;
    }
  }
  return { covered, total };
}
function resolveSvgDirs(spec, dirOverride = "") {
  if (dirOverride) return [dirOverride];
  const code = String(spec?.imgCode || "").trim();
  if (/^(?:CDL|SNR|TL|SD|WV|STR|MTF|MMX|ENV|RSK|SYS)-/i.test(code)) return [BASE_IMG_DIR, AUTO_IMG_DIR];
  return [AUTO_IMG_DIR, BASE_IMG_DIR];
}
function findAutoSvgFile(app, item, spec, dirOverride = "") {
  if (!app?.vault) return null;
  const dirs = resolveSvgDirs(spec, dirOverride);
  const diagKey = String(item?.diagramKey || item?.key || "").trim();
  const names = [
    spec.imgCode,
    spec.imgCode && diagKey ? `${spec.imgCode}_${diagKey}` : "",
    diagKey
  ].filter(Boolean);
  for (const dir of dirs) {
    for (const name of names) {
      const f = app.vault.getAbstractFileByPath(`${dir}/${name}.svg`);
      if (isVaultFile(f)) return f;
    }
  }
  return null;
}
function resolveAutoSvgContent(app, item, spec, dirOverride = "") {
  const f = findAutoSvgFile(app, item, spec, dirOverride);
  if (!f) return "";
  if (typeof f.content === "string" && f.content.includes("<svg")) {
    return f.content;
  }
  try {
    const basePath = app?.vault?.adapter?.basePath;
    const req = typeof window !== "undefined" ? window.require : void 0;
    if (basePath && req) {
      const fs = req("fs");
      const path = req("path");
      const fullPath = path.join(basePath, f.path);
      if (fs.existsSync(fullPath)) {
        const txt = String(fs.readFileSync(fullPath, "utf8") || "");
        if (txt.includes("<svg")) {
          const cleaned = txt.replace(/<rect\b[^>]*data-export-bg=["']1["'][^>]*\/?>/gi, "");
          return moveEmaBelowCandles(cleaned);
        }
      }
    }
  } catch {
  }
  return "";
}
function resolveAutoImagePath(app, item, spec, dirOverride = "") {
  const dirs = resolveSvgDirs(spec, dirOverride);
  const manual = String(item?.image || "").trim();
  if (manual && app?.vault) {
    const f = app.vault.getAbstractFileByPath(manual);
    if (isVaultFile(f)) return app.vault.getResourcePath(f);
  }
  if (!app?.vault) return "";
  const diagKey = String(item?.diagramKey || item?.key || "").trim();
  const codes = [spec.imgCode, diagKey].filter(Boolean);
  for (const dir of dirs) {
    for (const code of codes) {
      for (const ext of AUTO_IMG_EXTS) {
        const f = app.vault.getAbstractFileByPath(`${dir}/${code}${ext}`);
        if (isVaultFile(f)) return app.vault.getResourcePath(f);
      }
    }
  }
  return "";
}

// src/view/strategy-diagrams.ts
var ALLOWED_VIDEOS = new Set(Object.values(NOTE_VIDEO_MAP).map((p) => p.replace(/\\/g, "/")));
function isAllowedVideoPath(filePath) {
  const norm = filePath.replace(/\\/g, "/");
  return ALLOWED_VIDEOS.has(norm) || norm.startsWith("G:/\u6211\u7684\u96F2\u7AEF\u786C\u789F/\u4EA4\u6613\u502B_\u8AB2\u7A0B\u5F71\u97F3\u5099\u4EFD/") && norm.endsWith(".mp4");
}
function toObsidianLocalUrl(filePath) {
  const normalized = filePath.replace(/\\/g, "/");
  return `app://local/${encodeURI(normalized).replace(/#/g, "%23")}`;
}
const TOS_VIDEO_DEFAULT_CHUNK = 8 * 1024 * 1024;
const TOS_VIDEO_PREWARM_BYTES = 1024 * 1024;
const TOS_VIDEO_CACHE_MAX_BYTES = 96 * 1024 * 1024;
const _tosVideoMemCache = new Map();
let _tosVideoMemCacheBytes = 0;
const _tosVideoPrewarmedAt = new Map();
const _tosVideoInflightRead = new Set();
let _tosSharedRangeServer = null;
let _tosSharedRangeServerPromise = null;
let _tosPrewarmTimer = null;

function _tosVideoCacheSet(key, buf) {
  if (!buf || !buf.length || buf.length > 16 * 1024 * 1024) return;
  if (_tosVideoMemCache.has(key)) {
    const old = _tosVideoMemCache.get(key);
    _tosVideoMemCacheBytes -= old.length;
    _tosVideoMemCache.delete(key);
  }
  while (_tosVideoMemCacheBytes + buf.length > TOS_VIDEO_CACHE_MAX_BYTES && _tosVideoMemCache.size > 0) {
    const firstKey = _tosVideoMemCache.keys().next().value;
    const oldBuf = _tosVideoMemCache.get(firstKey);
    _tosVideoMemCache.delete(firstKey);
    _tosVideoMemCacheBytes -= oldBuf.length;
  }
  _tosVideoMemCache.set(key, buf);
  _tosVideoMemCacheBytes += buf.length;
}

function _tosVideoCacheGetExact(key) {
  if (!_tosVideoMemCache.has(key)) return null;
  const buf = _tosVideoMemCache.get(key);
  _tosVideoMemCache.delete(key);
  _tosVideoMemCache.set(key, buf);
  return buf;
}

function _tosReadChunkToCache(fs, winPath, fileSize, start, end, etag) {
  const safeStart = Math.max(0, start);
  const safeEnd = Math.min(fileSize - 1, end);
  if (safeStart > safeEnd) return;
  const cacheKey = `${winPath}|${etag}|${safeStart}-${safeEnd}`;
  if (_tosVideoMemCache.has(cacheKey) || _tosVideoInflightRead.has(cacheKey)) return;
  _tosVideoInflightRead.add(cacheKey);
  const len = safeEnd - safeStart + 1;
  fs.open(winPath, "r", (err, fd) => {
    if (err) {
      _tosVideoInflightRead.delete(cacheKey);
      return;
    }
    const buf = Buffer.allocUnsafe(len);
    fs.read(fd, buf, 0, len, safeStart, (rErr, bytesRead) => {
      fs.close(fd, () => {});
      _tosVideoInflightRead.delete(cacheKey);
      if (!rErr && bytesRead > 0) {
        _tosVideoCacheSet(cacheKey, bytesRead === len ? buf : buf.subarray(0, bytesRead));
      }
    });
  });
}

function prewarmVideoFile(filePath) {
  try {
    if (!filePath || !isAllowedVideoPath(filePath)) return;
    const req = window.require;
    if (!req) return;
    const fs = req("fs");
    if (!fs) return;
    const winPath = filePath.replace(/\//g, "\\");
    const now = Date.now();
    const last = _tosVideoPrewarmedAt.get(winPath) || 0;
    if (now - last < 5 * 60 * 1000) return;
    _tosVideoPrewarmedAt.set(winPath, now);
    void startLocalRangeServer();
    fs.stat(winPath, (err, stat) => {
      if (err || !stat || !stat.size) return;
      const fileSize = stat.size;
      const etag = `${fileSize}-${Math.floor(stat.mtimeMs || 0)}`;
      const headEnd = Math.min(TOS_VIDEO_PREWARM_BYTES - 1, fileSize - 1);
      _tosReadChunkToCache(fs, winPath, fileSize, 0, headEnd, etag);
      if (fileSize > TOS_VIDEO_PREWARM_BYTES * 2) {
        const tailStart = Math.max(headEnd + 1, fileSize - TOS_VIDEO_PREWARM_BYTES);
        _tosReadChunkToCache(fs, winPath, fileSize, tailStart, fileSize - 1, etag);
      }
    });
  } catch {
  }
}

function schedulePrewarmVideoJumps(jumps, delayMs = 260) {
  if (_tosPrewarmTimer) {
    clearTimeout(_tosPrewarmTimer);
    _tosPrewarmTimer = null;
  }
  if (!Array.isArray(jumps) || jumps.length === 0) return;
  const targets = [];
  const seen = new Set();
  for (const j of jumps) {
    if (j?.videoPath && !seen.has(j.videoPath)) {
      seen.add(j.videoPath);
      targets.push(j.videoPath);
      if (targets.length >= 2) break;
    }
  }
  if (!targets.length) return;
  if (delayMs <= 0) {
    targets.forEach((p) => prewarmVideoFile(p));
    return;
  }
  _tosPrewarmTimer = setTimeout(() => {
    _tosPrewarmTimer = null;
    targets.forEach((p) => prewarmVideoFile(p));
  }, delayMs);
}

function stopLocalRangeServer() {
  if (_tosPrewarmTimer) {
    clearTimeout(_tosPrewarmTimer);
    _tosPrewarmTimer = null;
  }
  if (_tosSharedRangeServer?.server) {
    try {
      _tosSharedRangeServer.server.close();
    } catch {
    }
  }
  _tosSharedRangeServer = null;
  _tosSharedRangeServerPromise = null;
  _tosVideoMemCache.clear();
  _tosVideoMemCacheBytes = 0;
}

function startLocalRangeServer() {
  if (_tosSharedRangeServer) {
    return Promise.resolve({
      port: _tosSharedRangeServer.port,
      close: () => {}
    });
  }
  if (_tosSharedRangeServerPromise) return _tosSharedRangeServerPromise;
  _tosSharedRangeServerPromise = new Promise((resolve) => {
    try {
      const req = window.require;
      if (!req) {
        _tosSharedRangeServerPromise = null;
        resolve(null);
        return;
      }
      const http = req("http");
      const fs = req("fs");
      if (!http || !fs) {
        _tosSharedRangeServerPromise = null;
        resolve(null);
        return;
      }
      const server = http.createServer((request, response) => {
        try {
          const urlObj = new URL(request.url || "/", "http://127.0.0.1");
          if (urlObj.pathname !== "/video") {
            response.writeHead(404);
            response.end();
            return;
          }
          const rawFile = urlObj.searchParams.get("file") || "";
          if (!rawFile || !isAllowedVideoPath(rawFile)) {
            response.writeHead(403);
            response.end();
            return;
          }
          const winPath = rawFile.replace(/\//g, "\\");
          if (!fs.existsSync(winPath)) {
            response.writeHead(404);
            response.end();
            return;
          }
          const stat = fs.statSync(winPath);
          const fileSize = stat.size;
          const etagVal = `${fileSize}-${Math.floor(stat.mtimeMs || 0)}`;
          const etagHeader = `"${etagVal}"`;
          const range = request.headers?.range;
          const baseHeaders = {
            "Accept-Ranges": "bytes",
            "Content-Type": "video/mp4",
            "Cache-Control": "private, max-age=3600",
            "ETag": etagHeader,
            "Last-Modified": stat.mtime.toUTCString()
          };
          if (!range && request.headers?.["if-none-match"] === etagHeader) {
            response.writeHead(304, baseHeaders);
            response.end();
            return;
          }
          if (range) {
            const parts = String(range).replace(/bytes=/, "").split("-");
            const start = parseInt(parts[0], 10);
            const end = parts[1] ? parseInt(parts[1], 10) : Math.min(start + TOS_VIDEO_DEFAULT_CHUNK - 1, fileSize - 1);
            if (!Number.isFinite(start) || start >= fileSize || end >= fileSize || start > end) {
              response.writeHead(416, { "Content-Range": `bytes */${fileSize}` });
              response.end();
              return;
            }
            const chunkSize = end - start + 1;
            const exactKey = `${winPath}|${etagVal}|${start}-${end}`;
            const cached = _tosVideoCacheGetExact(exactKey);
            response.writeHead(206, {
              ...baseHeaders,
              "Content-Range": `bytes ${start}-${end}/${fileSize}`,
              "Content-Length": chunkSize
            });
            if (end + 1 < fileSize) {
              const aheadStart = end + 1;
              const aheadEnd = Math.min(aheadStart + TOS_VIDEO_DEFAULT_CHUNK - 1, fileSize - 1);
              setTimeout(() => _tosReadChunkToCache(fs, winPath, fileSize, aheadStart, aheadEnd, etagVal), 0);
            }
            if (cached) {
              response.end(cached);
              return;
            }
            const chunks = chunkSize <= 8 * 1024 * 1024 ? [] : null;
            const stream = fs.createReadStream(winPath, { start, end });
            if (chunks) {
              stream.on("data", (c) => chunks.push(c));
              stream.on("end", () => {
                try {
                  _tosVideoCacheSet(exactKey, Buffer.concat(chunks));
                } catch {
                }
              });
            }
            stream.on("error", () => response.destroy());
            request.on("close", () => stream.destroy());
            stream.pipe(response);
          } else {
            response.writeHead(200, {
              ...baseHeaders,
              "Content-Length": fileSize
            });
            const stream = fs.createReadStream(winPath);
            stream.on("error", () => response.destroy());
            request.on("close", () => stream.destroy());
            stream.pipe(response);
          }
        } catch {
          try {
            response.writeHead(500);
            response.end();
          } catch {
          }
        }
      });
      server.on("error", () => {
        _tosSharedRangeServerPromise = null;
        resolve(null);
      });
      server.listen(0, "127.0.0.1", () => {
        const addr = server.address();
        if (addr && typeof addr === "object" && addr.port) {
          _tosSharedRangeServer = { port: addr.port, server };
          resolve({
            port: addr.port,
            close: () => {}
          });
        } else {
          try {
            server.close();
          } catch {
          }
          _tosSharedRangeServerPromise = null;
          resolve(null);
        }
      });
    } catch {
      _tosSharedRangeServerPromise = null;
      resolve(null);
    }
  });
  return _tosSharedRangeServerPromise;
}
function openExternalVideo(filePath) {
  const winPath = filePath.replace(/\//g, "\\");
  try {
    const req = window.require;
    if (req) {
      const electron = req("electron");
      if (electron?.shell?.openPath) {
        electron.shell.openPath(winPath);
        return;
      }
    }
  } catch {
  }
  window.open(`file:///${encodeURI(filePath.replace(/\\/g, "/"))}`);
}
function getVideoDisplayName(videoPath) {
  const base = videoPath.replace(/\\/g, "/").split("/").pop() || videoPath;
  return base.replace(/\.mp4$/i, "");
}
function attachModalDragAndAspectResize(opts) {
  const { modalEl, stageEl, getMediaAspect, ignoreDragSelector, minStageWidth = 320 } = opts;
  let dragX = 0;
  let dragY = 0;
  let dragCleanup = null;
  let resizeCleanup = null;
  modalEl.onmousedown = (ev) => {
    if (ev.button !== 0) return;
    const target = ev.target;
    if (target?.closest(ignoreDragSelector)) return;
    ev.preventDefault();
    const startX = ev.clientX;
    const startY = ev.clientY;
    const baseX = dragX;
    const baseY = dragY;
    modalEl.classList.add("is-dragging");
    const onMove = (mEv) => {
      const dx = mEv.clientX - startX;
      const dy = mEv.clientY - startY;
      dragX = baseX + dx;
      dragY = baseY + dy;
      modalEl.style.transform = `translate3d(${dragX}px, ${dragY}px, 0)`;
    };
    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      dragCleanup = null;
      modalEl.classList.remove("is-dragging");
    };
    dragCleanup?.();
    dragCleanup = onUp;
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };
  modalEl.querySelector(".tos-video-resize-handle")?.remove();
  const resizeHandle = modalEl.createDiv({ cls: "tos-video-resize-handle" });
  resizeHandle.title = "\u62D6\u66F3\u4F9D\u6BD4\u4F8B\u7E2E\u653E\u8996\u7A97\u5927\u5C0F";
  resizeHandle.onmousedown = (ev) => {
    if (ev.button !== 0) return;
    ev.preventDefault();
    ev.stopPropagation();
    const modalRect = modalEl.getBoundingClientRect();
    const stageRect = stageEl.getBoundingClientRect();
    const chromeW = Math.max(0, modalRect.width - stageRect.width);
    const chromeH = Math.max(0, modalRect.height - stageRect.height);
    const aspect = Math.max(0.4, Math.min(3.5, getMediaAspect()));
    const startX = ev.clientX;
    const startY = ev.clientY;
    const startStageW = stageRect.width;
    const startStageH = stageRect.height;
    const onMove = (mEv) => {
      const dx = mEv.clientX - startX;
      const dy = mEv.clientY - startY;
      const candidateFromW = startStageW + dx;
      const candidateFromH = (startStageH + dy) * aspect;
      let nextStageW = Math.abs(dx) >= Math.abs(dy * aspect) ? candidateFromW : candidateFromH;
      const maxStageW = Math.max(minStageWidth, window.innerWidth * 0.96 - chromeW);
      const maxStageH = Math.max(minStageWidth / aspect, window.innerHeight * 0.92 - chromeH);
      nextStageW = Math.max(minStageWidth, Math.min(maxStageW, nextStageW));
      let nextStageH = nextStageW / aspect;
      if (nextStageH > maxStageH) {
        nextStageH = maxStageH;
        nextStageW = nextStageH * aspect;
      }
      modalEl.style.width = `${Math.round(nextStageW + chromeW)}px`;
      modalEl.style.maxWidth = "96vw";
      modalEl.style.height = `${Math.round(nextStageH + chromeH)}px`;
    };
    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      resizeCleanup = null;
    };
    resizeCleanup?.();
    resizeCleanup = onUp;
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };
  return () => {
    dragCleanup?.();
    dragCleanup = null;
    resizeCleanup?.();
    resizeCleanup = null;
    modalEl.onmousedown = null;
    modalEl.classList.remove("is-dragging");
    modalEl.style.transform = "";
    modalEl.style.width = "";
    modalEl.style.maxWidth = "";
    modalEl.style.height = "";
    modalEl.querySelector(".tos-video-resize-handle")?.remove();
  };
}
var VideoJumpModal = class extends import_obsidian3.Modal {
  constructor(app, title, jumps, initialIdx = 0, openNotePath) {
    super(app);
    __publicField(this, "title");
    __publicField(this, "jumps");
    __publicField(this, "activeIdx");
    __publicField(this, "openNotePath");
    __publicField(this, "serverHandle", null);
    __publicField(this, "isClosed", false);
    __publicField(this, "interactCleanup", null);
    this.title = title;
    this.jumps = jumps;
    this.activeIdx = Math.max(0, Math.min(initialIdx, jumps.length - 1));
    this.openNotePath = openNotePath;
  }
  async onOpen() {
    this.isClosed = false;
    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass("tos-video-jump-modal");
    this.modalEl.addClass("tos-video-jump-shell");
    this.modalEl.style.setProperty("padding", "12px 16px 14px", "important");
    contentEl.style.setProperty("padding", "0", "important");
    contentEl.style.setProperty("margin", "0", "important");
    this.containerEl?.addClass?.("tos-modal-nonblocking");
    setTimeout(() => {
      if (!this.isClosed) this.app?.keymap?.popScope?.(this.scope);
    }, 0);
    this.modalEl.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") {
        ev.stopPropagation();
        this.close();
      }
    });
    const cur = this.jumps[this.activeIdx];
    if (!cur) return;
    const head = contentEl.createDiv({ cls: "tos-video-jump-head" });
    const headLeft = head.createDiv({ cls: "tos-video-jump-head-left" });
    const titleEl = headLeft.createEl("h3", { text: `\u{1F3AC} ${getVideoDisplayName(cur.videoPath)}\uFF08${cur.timeLabel}\uFF09` });
    const headActions = head.createDiv({ cls: "tos-video-jump-actions" });
    const subEnabled = this.app?.plugins?.plugins?.["trading-os-workbench"]?.settings?.enableSubtitleEditor !== false;
    let modalSubShow = localStorage.getItem("tos_sub_overlay") !== "false";
    let modalSubBtn = null;
    if (subEnabled) {
      modalSubBtn = headActions.createEl("button", {
        cls: "tos-diag-action-btn",
        text: modalSubShow ? "📺 字幕:開" : "📺 字幕:關"
      });
    }
    const extOpenBtn = headActions.createEl("button", { cls: "tos-diag-action-btn", text: "\u{1F4C2} \u5916\u90E8\u64AD\u653E" });
    extOpenBtn.onclick = () => openExternalVideo(this.jumps[this.activeIdx].videoPath);

    const stage = contentEl.createDiv({ cls: "tos-video-jump-stage" });
    const video = stage.createEl("video", { cls: "tos-video-jump-player" });
    video.controls = true;
    video.preload = "auto";
    this.interactCleanup = attachModalDragAndAspectResize({
      modalEl: this.modalEl,
      stageEl: stage,
      ignoreDragSelector: "video, button, input, .tos-video-overlay-cap, .tos-video-overlay-caption, .modal-close-button, .tos-video-resize-handle",
      getMediaAspect: () => video.videoWidth > 0 && video.videoHeight > 0 ? video.videoWidth / video.videoHeight : 16 / 9,
      minStageWidth: 360
    });
    const fallbackBox = stage.createDiv({ cls: "tos-video-jump-fallback" });
    fallbackBox.style.display = "none";
    const renderFallback = () => {
      video.style.display = "none";
      fallbackBox.style.display = "flex";
      fallbackBox.empty();
      const target = this.jumps[this.activeIdx];
      fallbackBox.createDiv({
        cls: "tos-video-fallback-msg",
        text: `\u7121\u6CD5\u65BC\u5167\u5EFA\u64AD\u653E\u5668\u8F09\u5165\u5F71\u7247\uFF08\u53EF\u80FD\u5C1A\u672A\u96E2\u7DDA\u540C\u6B65\u6216\u70BA\u7279\u6B8A\u7DE8\u78BC\uFF09\uFF1A${target.videoPath}`
      });
      const btns = fallbackBox.createDiv({ cls: "tos-video-fallback-btns" });
      const extBtn = btns.createEl("button", { cls: "tos-diag-action-btn is-primary", text: "\u{1F4C2} \u7528\u7CFB\u7D71\u64AD\u653E\u5668\u958B\u555F" });
      extBtn.onclick = () => openExternalVideo(target.videoPath);
      if (this.openNotePath && target.notePath) {
        const noteBtn = btns.createEl("button", { cls: "tos-diag-action-btn", text: "\u{1F4C4} \u958B\u555F\u539F\u8AB2\u7B46\u8A18 \u2197" });
        noteBtn.onclick = () => {
          this.close();
          this.openNotePath?.(target.notePath);
        };
      }
    };
    const resolvePlayUrl = (filePath) => {
      if (this.serverHandle) {
        return `http://127.0.0.1:${this.serverHandle.port}/video?file=${encodeURIComponent(filePath)}`;
      }
      return toObsidianLocalUrl(filePath);
    };
    let modalCapItems = [];
    let modalCapVaultFile = null;
    let modalCapGdrivePath = null;
    let modalCapActiveIdx = -1;
    let modalCapEl = null;
    let modalCapTimer = null;

    const cleanupModalCap = () => {
      if (modalCapTimer) { clearInterval(modalCapTimer); modalCapTimer = null; }
      video.removeEventListener("timeupdate", tickModalCap);
      video.removeEventListener("seeked", tickModalCap);
      if (modalCapEl) { modalCapEl.remove(); modalCapEl = null; }
      modalCapItems = [];
      modalCapActiveIdx = -1;
    };

    const saveModalCap = async () => {
      if (!modalCapItems.length) return;
      const out = tosBuildSrt(modalCapItems);
      const saved = [];
      if (modalCapVaultFile) {
        await this.app.vault.modify(modalCapVaultFile, out);
        saved.push("Vault");
      }
      if (modalCapGdrivePath) {
        try {
          require("fs").writeFileSync(modalCapGdrivePath, out, "utf8");
          saved.push("G:\\");
        } catch { }
      }
      new import_obsidian3.Notice(`✅ 已同步字幕（${saved.join(" + ")}，共 ${modalCapItems.length} 句）`);
    };

    const renderModalCapText = (idx) => {
      if (!modalCapEl || modalCapEl.dataset.editing === "1") return;
      if (!modalSubShow || idx < 0 || idx >= modalCapItems.length) {
        modalCapEl.style.display = "none";
        return;
      }
      const fsPx = Number(localStorage.getItem("tos_sub_overlay_fs") || 18);
      modalCapEl.textContent = modalCapItems[idx].text;
      modalCapEl.style.setProperty("font-size", `${fsPx}px`, "important");
      modalCapEl.style.display = "block";
    };

    const tickModalCap = () => {
      const n = modalCapItems.length;
      if (!n) return;
      const t = video.currentTime;
      let found = -1;
      // O(1) 鄰近快速路徑
      if (modalCapActiveIdx >= 0 && modalCapActiveIdx < n) {
        const s0 = Math.max(0, modalCapActiveIdx - 2);
        const e0 = Math.min(n - 1, modalCapActiveIdx + 6);
        for (let i = s0; i <= e0; i++) {
          if (t >= modalCapItems[i].startSec && t <= modalCapItems[i].endSec + 0.3) { found = i; break; }
        }
      }
      if (found === -1) {
        let lo = 0, hi = n - 1, cand = 0;
        while (lo <= hi) {
          const mid = (lo + hi) >> 1;
          if (modalCapItems[mid].startSec <= t) { cand = mid; lo = mid + 1; } else { hi = mid - 1; }
        }
        for (let i = Math.max(0, cand - 4); i <= Math.min(n - 1, cand + 4); i++) {
          if (t >= modalCapItems[i].startSec && t <= modalCapItems[i].endSec + 0.3) { found = i; break; }
        }
      }
      if (found !== modalCapActiveIdx) {
        modalCapActiveIdx = found;
        renderModalCapText(found);
      }
    };

    const setupModalCaptions = async (videoPath) => {
      cleanupModalCap();
      if (!subEnabled || !videoPath) return;
      const subLeaf = this.app?.workspace?.getLeavesOfType?.(VIEW_TYPE_SUBTITLE_EDITOR)?.[0];
      if (subLeaf?.view && typeof subLeaf.view.detectAndLoad === "function") {
        await subLeaf.view.detectAndLoad();
        return;
      }
      const fs = require("fs");
      const candSrt = String(videoPath).replace(/\//g, "\\").replace(/\.[^.]+$/, ".srt");
      modalCapGdrivePath = fs.existsSync(candSrt) ? candSrt : null;
      const titleLow = String(videoPath).split("/").pop().split("\\").pop().replace(/\.[^.]+$/, "").toLowerCase();
      modalCapVaultFile = null;
      const mlFiles = this.app.vault.getFiles().filter((f) => f.path.startsWith("System/media-lib/") && f.extension === "md");
      for (const mf of mlFiles) {
        const fm = this.app.metadataCache.getFileCache(mf)?.frontmatter;
        if (!fm?.video) continue;
        let fmVid = "";
        try { fmVid = decodeURIComponent(String(fm.video)).toLowerCase(); } catch { fmVid = String(fm.video).toLowerCase(); }
        if (titleLow && fmVid.endsWith("/" + titleLow + ".mp4")) {
          const caps = Array.isArray(fm.captions) ? fm.captions : (fm.captions ? [fm.captions] : []);
          for (const c of caps) {
            const m = String(c).match(/\[\[([^#\]]+\.srt)/i);
            if (m) {
              const dest = this.app.metadataCache.getFirstLinkpathDest(m[1], mf.path);
              if (dest) { modalCapVaultFile = dest; break; }
            }
          }
          if (modalCapVaultFile) break;
        }
      }
      let raw = "";
      if (modalCapVaultFile) raw = await this.app.vault.read(modalCapVaultFile);
      else if (modalCapGdrivePath) { try { raw = fs.readFileSync(modalCapGdrivePath, "utf8"); } catch { } }
      modalCapItems = raw ? tosParseSrt(raw) : [];
      if (!modalCapItems.length) return;

      const csStage = window.getComputedStyle(stage);
      if (csStage.position === "static") stage.style.position = "relative";
      const el = document.createElement("div");
      el.className = "tos-video-overlay-cap";
      let savedPos = null;
      try { savedPos = JSON.parse(localStorage.getItem("tos_sub_overlay_pos") || "null"); } catch { }
      const posCss = savedPos && typeof savedPos.leftPct === "number" && typeof savedPos.topPct === "number"
        ? `left:${savedPos.leftPct}%;top:${savedPos.topPct}%;transform:translate(-50%,-50%)`
        : "bottom:64px;left:50%;transform:translateX(-50%)";
      el.style.cssText = [
        "display:none",
        "position:absolute",
        posCss,
        "width:fit-content",
        "height:fit-content",
        "max-width:88%",
        "padding:6px 14px",
        "border-radius:6px",
        "background:rgba(0,0,0,0.8)",
        "color:#ffffff",
        "text-align:center",
        "z-index:9999",
        "cursor:grab",
        "line-height:1.45",
        "text-shadow:0 1px 3px rgba(0,0,0,0.95)",
        "box-shadow:0 2px 12px rgba(0,0,0,0.5)",
        "user-select:none"
      ].join(";");
      el.title = "拖曳可自由移動（雙擊還原置中）；點一下改字";
      let dragged = false;
      el.onmousedown = (e) => {
        if (e.button !== 0 || el.dataset.editing === "1") return;
        e.preventDefault();
        e.stopPropagation();
        dragged = false;
        const startX = e.clientX, startY = e.clientY;
        const hostRect = stage.getBoundingClientRect();
        const elRect = el.getBoundingClientRect();
        const origCx = elRect.left + elRect.width / 2 - hostRect.left;
        const origCy = elRect.top + elRect.height / 2 - hostRect.top;
        const onMove = (me) => {
          const dx = me.clientX - startX, dy = me.clientY - startY;
          if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
            dragged = true;
            const leftPct = Math.max(8, Math.min(92, (origCx + dx) / Math.max(1, hostRect.width) * 100));
            const topPct = Math.max(8, Math.min(92, (origCy + dy) / Math.max(1, hostRect.height) * 100));
            el.style.bottom = "auto";
            el.style.left = `${leftPct.toFixed(2)}%`;
            el.style.top = `${topPct.toFixed(2)}%`;
            el.style.transform = "translate(-50%,-50%)";
            localStorage.setItem("tos_sub_overlay_pos", JSON.stringify({ leftPct, topPct }));
          }
        };
        const onUp = () => {
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("mouseup", onUp);
        };
        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseup", onUp);
      };
      el.ondblclick = (e) => {
        if (el.dataset.editing === "1") return;
        e.stopPropagation();
        localStorage.removeItem("tos_sub_overlay_pos");
        el.style.top = "auto";
        el.style.bottom = "64px";
        el.style.left = "50%";
        el.style.transform = "translateX(-50%)";
      };
      el.onclick = (e) => {
        e.stopPropagation();
        if (dragged || el.dataset.editing === "1" || modalCapActiveIdx < 0) return;
        if (!video.paused) video.pause();
        el.dataset.editing = "1";
        el.textContent = "";
        const item = modalCapItems[modalCapActiveIdx];
        const inp = document.createElement("input");
        inp.type = "text";
        inp.className = "tos-video-overlay-input";
        inp.value = item.text.replace(/\n/g, " ");
        inp.onmousedown = (ev) => ev.stopPropagation();
        inp.onclick = (ev) => ev.stopPropagation();
        const finish = async (save) => {
          if (el.dataset.editing !== "1") return;
          el.dataset.editing = "0";
          if (save && inp.value.trim() !== "") {
            item.text = inp.value;
            await saveModalCap();
          }
          renderModalCapText(modalCapActiveIdx);
          void video.play();
        };
        inp.ondblclick = (ev) => { ev.preventDefault(); ev.stopPropagation(); void finish(true); };
        inp.onkeydown = (ev) => {
          ev.stopPropagation();
          if (ev.key === "Enter") { ev.preventDefault(); void finish(true); }
          else if (ev.key === "Escape") { ev.preventDefault(); void finish(false); }
        };
        el.appendChild(inp);
        inp.focus();
      };
      stage.appendChild(el);
      modalCapEl = el;
      // 改用原生 timeupdate / seeked 事件，徹底拔除 50ms 輪詢定時器
      video.addEventListener("timeupdate", tickModalCap);
      video.addEventListener("seeked", tickModalCap);
      tickModalCap();
    };

    if (modalSubBtn) {
      modalSubBtn.onclick = () => {
        modalSubShow = !modalSubShow;
        localStorage.setItem("tos_sub_overlay", String(modalSubShow));
        modalSubBtn.textContent = modalSubShow ? "📺 字幕:開" : "📺 字幕:關";
        renderModalCapText(modalCapActiveIdx);
        const subLeaf = this.app?.workspace?.getLeavesOfType?.(VIEW_TYPE_SUBTITLE_EDITOR)?.[0];
        if (subLeaf?.view) {
          subLeaf.view.showOverlay = modalSubShow;
          subLeaf.view._updateOverlayText?.(subLeaf.view.activeIdx);
        }
      };
    }

    this._cleanupModalCap = cleanupModalCap;
    const loadTarget = (idx) => {
      this.activeIdx = idx;
      const target = this.jumps[idx];
      video.dataset.tosVideoPath = target.videoPath;
      titleEl.textContent = `\u{1F3AC} ${getVideoDisplayName(target.videoPath)}\uFF08${target.timeLabel}\uFF09`;
      fallbackBox.style.display = "none";
      video.style.display = "block";
      const nextSrc = resolvePlayUrl(target.videoPath);
      const seekAndPlay = () => {
        try {
          if (Math.abs(video.currentTime - target.seconds) > 1.5) {
            video.currentTime = target.seconds;
          }
        } catch {
        }
        void setupModalCaptions(target.videoPath);
        video.play().catch(() => {
        });
      };
      if (video.src !== nextSrc) {
        video.onloadedmetadata = seekAndPlay;
        video.onerror = renderFallback;
        video.src = nextSrc;
      } else {
        seekAndPlay();
      }
    };
    const foot = contentEl.createDiv({ cls: "tos-video-jump-foot" });
    const chipsWrap = foot.createDiv({ cls: "tos-video-jump-chips" });
    this.jumps.forEach((j, idx) => {
      const chip = chipsWrap.createEl("button", {
        cls: idx === this.activeIdx ? "tos-video-chip is-active" : "tos-video-chip",
        text: `\u25B6 ${j.courseLabel} ${j.timeLabel}\uFF5C${j.topic}`
      });
      chip.onclick = () => {
        chipsWrap.querySelectorAll(".tos-video-chip").forEach((el, k) => el.classList.toggle("is-active", k === idx));
        loadTarget(idx);
      };
    });
    this.serverHandle = await startLocalRangeServer();
    if (this.isClosed) {
      this.serverHandle?.close();
      this.serverHandle = null;
      return;
    }
    loadTarget(this.activeIdx);
    schedulePrewarmVideoJumps(this.jumps, 120);
  }
  onClose() {
    this.isClosed = true;
    this._cleanupModalCap?.();
    this.interactCleanup?.();
    this.interactCleanup = null;
    const video = this.contentEl.querySelector("video");
    if (video) {
      video.pause();
      video.removeAttribute("src");
      video.load();
    }
    if (this.serverHandle) {
      this.serverHandle.close();
      this.serverHandle = null;
    }
    this.contentEl.empty();
  }
};
function buildTrackDiagramSeries(activeSpec, fallbackKey = "") {
  const code = String(activeSpec.imgCode || "").trim();
  const prefixMatch = code.match(/^([A-Z]+-)\d+$/);
  if (!prefixMatch) {
    return [{ diagramKey: fallbackKey, spec: activeSpec }];
  }
  const prefix = prefixMatch[1];
  const list = [];
  for (const [key, spec] of Object.entries(STRATEGY_DIAGRAMS)) {
    if (String(spec.imgCode || "").startsWith(prefix)) {
      list.push({ diagramKey: key, spec });
    }
  }
  list.sort((a, b) => {
    const na = Number(String(a.spec.imgCode || "").replace(/^\D+/, "")) || 999;
    const nb = Number(String(b.spec.imgCode || "").replace(/^\D+/, "")) || 999;
    return na - nb;
  });
  return list.length > 0 ? list : [{ diagramKey: fallbackKey, spec: activeSpec }];
}
function stripDiagFmt(s) {
  return String(s || "").replace(/\{(?:red|green|amber|white|cyan|purple):([^}]*)\}/g, "$1").replace(/\*\*/g, "").trim();
}
function wrapInputSelection(el, prefix, suffix) {
  if (!el || typeof el.value !== "string") return false;
  const start = Number(el.selectionStart ?? el.value.length);
  const end = Number(el.selectionEnd ?? el.value.length);
  const sel = el.value.slice(start, end);
  const inner = sel || "\u6587\u5B57";
  const next = el.value.slice(0, start) + prefix + inner + suffix + el.value.slice(end);
  el.value = next;
  const caretStart = start + prefix.length;
  const caretEnd = caretStart + inner.length;
  el.focus();
  el.setSelectionRange(caretStart, caretEnd);
  el.dispatchEvent(new Event("input", { bubbles: true }));
  return true;
}
function checkFormatIssues(text) {
  const s = String(text || "");
  let depth = 0;
  for (const ch of s) {
    if (ch === "{") depth++;
    else if (ch === "}") depth--;
    if (depth < 0) return "括號不對稱";
  }
  if (depth !== 0) return "大括號未閉合";
  if (/\bD1\b/.test(s)) return "含舊寫法 D1";
  return "";
}
function auditDiagramConsistency(imgCode, svgText, judgeText, actText, banText, isEditing = false) {
  const issues = [];
  const code = String(imgCode || "").toUpperCase();
  const svgPlain = String(svgText || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  const jPlain = stripDiagFmt(judgeText);
  const aPlain = stripDiagFmt(actText);
  const bPlain = stripDiagFmt(banText);
  const allCapPlain = `${jPlain} ${aPlain} ${bPlain}`;
  if (/\bD1\b/.test(allCapPlain) || /\bD1\b/.test(svgPlain)) {
    issues.push("含舊寫法 D1（應統一為 1D）");
  }
  if (code.startsWith("REV-") && /\bEMA\s*20\b|\b200\s*SMA\b|\bEMA\s*200\b/i.test(`${jPlain} ${aPlain}`)) {
    issues.push("REV 判/做欄不可混入 EMA20 或 200均線");
  }
  if (code.startsWith("BRK-") && /\bEMA\s*50\b/i.test(`${jPlain} ${aPlain}`) && !/200SMA|8\/21/i.test(`${jPlain} ${aPlain}`)) {
    issues.push("BRK 圖說疑似誤植 EMA50（應為 8/21 EMA 或 200SMA）");
  }
  if (isEditing) {
    const segChecks = [
      ["判", jPlain],
      ["做", aPlain],
      ["禁", bPlain]
    ];
    for (const [lbl, txt] of segChecks) {
      if (txt.length > 52) {
        issues.push(`「${lbl}」偏長 (${txt.length}字)，實戰恐難 3 秒掃讀`);
      }
    }
  }
  return issues;
}
function renderSmartFormatBar(host, getTargetEl, onAfterEdit, opts = {}) {
  const bar = host.createDiv({ cls: "tos-fmt-bar" });
  const btns = [
    { label: "\u{1F534} \u7D05", pre: "{red:", suf: "}", title: "\u9078\u5B57\u4E0A\u7D05\u8272\uFF08\u8B66\u793A / EMA50\uFF09" },
    { label: "\u{1F7E2} \u7DA0", pre: "{green:", suf: "}", title: "\u9078\u5B57\u4E0A\u7DA0\u8272\uFF08\u901A\u904E / \u6B62\u76C8\uFF09" },
    { label: "\u{1F7E1} \u7425\u73C0", pre: "{amber:", suf: "}", title: "\u9078\u5B57\u4E0A\u7425\u73C0\u8272\uFF08\u91CD\u9EDE\u63D0\u9192\uFF09" },
    { label: "\u{1F535} \u9752", pre: "{cyan:", suf: "}", title: "\u9078\u5B57\u4E0A\u9752\u8272\uFF08\u6642\u6846 / \u7D50\u69CB\uFF09" },
    { label: "\u{1F7E3} \u7D2B", pre: "{purple:", suf: "}", title: "\u9078\u5B57\u4E0A\u7D2B\u8272\uFF08Pivot / \u6A1E\u8EF8\uFF09" },
    { label: "B \u7C97\u9AD4", pre: "**", suf: "**", title: "\u9078\u5B57\u52A0\u7C97" }
  ];
  for (const b of btns) {
    const btn = bar.createEl("button", { cls: "tos-fmt-btn", text: b.label, title: b.title });
    btn.type = "button";
    btn.onmousedown = (ev) => ev.preventDefault();
    btn.onclick = (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      const target = getTargetEl();
      if (target && wrapInputSelection(target, b.pre, b.suf)) {
        onAfterEdit?.(target);
      }
    };
  }
  if (opts.showTfQuick) {
    for (const tf of ["1D", "4H", "1H", "5M"]) {
      const tb = bar.createEl("button", { cls: "tos-fmt-btn is-tf", text: `[${tf}]`, title: `\u63D2\u5165 [${tf}] \u6A19\u7C64` });
      tb.type = "button";
      tb.onmousedown = (ev) => ev.preventDefault();
      tb.onclick = (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        const target = getTargetEl();
        if (target && wrapInputSelection(target, `[${tf}] `, "")) {
          onAfterEdit?.(target);
        }
      };
    }
  }
  const fixD1Btn = bar.createEl("button", { cls: "tos-fmt-btn", text: "\u2728 D1\u21921D", title: "\u4E00\u9375\u5C07 D1 \u898F\u7BC4\u70BA 1D" });
  fixD1Btn.type = "button";
  fixD1Btn.onmousedown = (ev) => ev.preventDefault();
  fixD1Btn.onclick = (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    const target = getTargetEl();
    if (target && typeof target.value === "string") {
      target.value = target.value.replace(/\bD1\b/g, "1D");
      target.dispatchEvent(new Event("input", { bubbles: true }));
      onAfterEdit?.(target);
    }
  };
  const warnEl = bar.createSpan({ cls: "tos-fmt-warn" });
  warnEl.style.display = "none";
  const savePill = bar.createSpan({ cls: "tos-fmt-save-pill is-saved", text: "\u2713 \u5DF2\u540C\u6B65\u5B58\u6A94" });
  return {
    bar,
    setWarn: (msg) => {
      if (msg) {
        warnEl.textContent = `\u26A0\uFE0F ${msg}`;
        warnEl.style.display = "";
      } else {
        warnEl.style.display = "none";
      }
    },
    setSaveState: (saving, errMsg = "") => {
      if (errMsg) {
        savePill.textContent = `\u2715 \u5B58\u6A94\u5931\u6557\uFF1A${errMsg}`;
        savePill.classList.remove("is-saving", "is-saved");
        return;
      }
      savePill.textContent = saving ? "\u25CF \u5132\u5B58\u4E2D..." : "\u2713 \u5DF2\u540C\u6B65\u5B58\u6A94";
      savePill.classList.toggle("is-saving", saving);
      savePill.classList.toggle("is-saved", !saving);
    }
  };
}

var SRT_GLOSSARY_PATH = "System/srt-glossary.json";
var SRT_GLOSSARY_COMMON_PATH = "System/srt-glossary-common.json";
var SRT_GLOSSARY_SCOPES = {
  allen: { path: "System/srt-glossary.json", label: "Allen 交易倫" },
  vesper: { path: "System/srt-glossary-vesper.json", label: "Vesper 遮住右邊" },
  jeafx: { path: "System/srt-glossary-jeafx.json", label: "JeaFx" },
  jlaw: { path: "System/srt-glossary-jlaw.json", label: "JLaw" }
};
var SRT_GLOSSARY_CACHE = {};
function getSrtGlossaryScopeMeta(scope) {
  const key = scope && SRT_GLOSSARY_SCOPES[scope] ? scope : "allen";
  return { scope: key, ...SRT_GLOSSARY_SCOPES[key] };
}
function detectSrtGlossaryScope(editorView) {
  try {
    const raw = [
      editorView?.gdriveSrtPath || "",
      editorView?.videoName || "",
      editorView?.vaultSrtFile?.path || "",
      decodeURIComponent(String(editorView?.videoEl?.currentSrc || editorView?.videoEl?.src || ""))
    ].join(" ");
    if (/vesper|遮住右邊|遮住右边|(?:^|[\s/\\])EP\d{2}_/i.test(raw)) return "vesper";
    if (/jeafx/i.test(raw)) return "jeafx";
    if (/j\s*law|jlaw/i.test(raw)) return "jlaw";
  } catch {
  }
  return "allen";
}
async function _readSingleGlossaryDoc(adapter, path) {
  try {
    if (adapter && (await adapter.exists(path))) {
      const parsed = JSON.parse(String(await adapter.read(path)));
      if (parsed && typeof parsed === "object") {
        return {
          safe: Array.isArray(parsed.safe) ? parsed.safe : [],
          context: Array.isArray(parsed.context) ? parsed.context : [],
          synonyms: Array.isArray(parsed.synonyms) ? parsed.synonyms : []
        };
      }
    }
  } catch {
  }
  return { safe: [], context: [], synonyms: [] };
}
async function loadSrtGlossary(app, forceReload = false, scope = "allen") {
  const meta = getSrtGlossaryScopeMeta(scope);
  if (SRT_GLOSSARY_CACHE[meta.scope] && !forceReload) return SRT_GLOSSARY_CACHE[meta.scope];
  const adapter = app?.vault?.adapter;
  const commonDoc = await _readSingleGlossaryDoc(adapter, SRT_GLOSSARY_COMMON_PATH);
  const scopeDoc = await _readSingleGlossaryDoc(adapter, meta.path);
  const seenSafe = new Set();
  const mergedSafe = [];
  for (const r of scopeDoc.safe) {
    const w = String(r?.wrong || "").trim();
    if (w && !seenSafe.has(w)) { seenSafe.add(w); mergedSafe.push({ ...r, _fromScope: meta.scope }); }
  }
  for (const r of commonDoc.safe) {
    const w = String(r?.wrong || "").trim();
    if (w && !seenSafe.has(w)) { seenSafe.add(w); mergedSafe.push({ ...r, _fromScope: "common" }); }
  }
  const seenCtx = new Set();
  const mergedCtx = [];
  for (const r of scopeDoc.context) {
    const w = String(r?.wrong || "").trim();
    if (w && !seenCtx.has(w)) { seenCtx.add(w); mergedCtx.push({ ...r, _fromScope: meta.scope }); }
  }
  for (const r of commonDoc.context) {
    const w = String(r?.wrong || "").trim();
    if (w && !seenCtx.has(w)) { seenCtx.add(w); mergedCtx.push({ ...r, _fromScope: "common" }); }
  }
  const res = {
    scope: meta.scope,
    scopeLabel: meta.label,
    scopePath: meta.path,
    safe: mergedSafe,
    context: mergedCtx,
    synonyms: [...scopeDoc.synonyms, ...commonDoc.synonyms]
  };
  SRT_GLOSSARY_CACHE[meta.scope] = res;
  return res;
}
function expandQueryWithGlossary(query, glossary) {
  const baseTerms = String(query || "").split("|").map((s) => s.trim()).filter(Boolean);
  if (!glossary || !Array.isArray(glossary.synonyms) || baseTerms.length === 0) {
    return { terms: baseTerms, expanded: [] };
  }
  const termSet = new Set(baseTerms.map((t) => t.toLowerCase()));
  const added = [];
  for (const t of baseTerms) {
    const tl = t.toLowerCase();
    for (const grp of glossary.synonyms) {
      if (!Array.isArray(grp)) continue;
      const hit = grp.some((w) => String(w || "").toLowerCase() === tl);
      if (hit) {
        for (const w of grp) {
          const wl = String(w || "").trim().toLowerCase();
          if (wl && !termSet.has(wl)) {
            termSet.add(wl);
            added.push(String(w).trim());
          }
        }
      }
    }
  }
  return { terms: Array.from(termSet), expanded: added };
}
var MEDIA_SRT_INDEX_CACHE = null;
async function loadMediaSrtIndex(app) {
  if (MEDIA_SRT_INDEX_CACHE) return MEDIA_SRT_INDEX_CACHE;
  const files = app.vault.getFiles ? app.vault.getFiles() : [];
  const mdFiles = files.filter((f) => f.path.startsWith("System/media-lib/") && f.extension === "md");
  const srtFiles = files.filter((f) => f.path.startsWith("System/media-lib/") && f.extension === "srt");
  const srtByBase = new Map(srtFiles.map((f) => [f.name.replace(/\.zh-TW\.srt$|\.srt$/i, ""), f]));
  const items = [];
  const usedSrt = new Set();
  for (const md of mdFiles) {
    try {
      const txt = await app.vault.cachedRead(md);
      const subM = txt.match(/subtitle:\s*"?([^"\r\n]+)"?/i) || txt.match(/([a-f0-9]{16,}\.zh-TW\.srt)/i);
      const vidM = txt.match(/video:\s*"?([^"\r\n]+)"?/i) || txt.match(/src:\s*"?([^"\r\n]+)"?/i);
      const title = md.basename;
      let srtFile = null;
      if (subM) {
        const key = subM[1].split("/").pop().replace(/\.zh-TW\.srt$|\.srt$/i, "");
        srtFile = srtByBase.get(key) || files.find((f) => f.path.endsWith(subM[1].split("/").pop()));
      }
      if (srtFile) {
        usedSrt.add(srtFile.path);
        items.push({
          title,
          notePath: md.path,
          videoPath: vidM ? vidM[1].trim() : "",
          srtFile
        });
      }
    } catch {
    }
  }
  for (const sf of srtFiles) {
    if (!usedSrt.has(sf.path)) {
      items.push({ title: sf.basename, notePath: "", videoPath: "", srtFile: sf });
    }
  }
  MEDIA_SRT_INDEX_CACHE = items;
  return items;
}

function fmtSecClock(sec) {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = s % 60;
  return h > 0
    ? `${h}:${String(m).padStart(2, "0")}:${String(ss).padStart(2, "0")}`
    : `${String(m).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
}

var MediaLibrarySearchModal = class extends import_obsidian3.Modal {
  constructor(app, openNoteFn) {
    super(app);
    this.openNoteFn = openNoteFn;
    this.scopeMode = "srt"; // "srt" | "notes"
    this.searchTimer = null;
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass("tos-media-search-modal");
    this.modalEl.style.width = "min(860px, 92vw)";
    this.setTitle("🔍 原課字幕與筆記快搜（支援多詞或 | 分隔）");

    const topBar = contentEl.createDiv({ cls: "tos-ms-topbar" });
    topBar.style.display = "flex";
    topBar.style.gap = "8px";
    topBar.style.marginBottom = "10px";
    topBar.style.alignItems = "center";

    const tabSrt = topBar.createEl("button", { text: "🎬 原課字幕 (.srt)", cls: "tos-diag-action-btn is-primary" });
    const tabNotes = topBar.createEl("button", { text: "📄 整理筆記 (.md)", cls: "tos-diag-action-btn" });
    const inp = topBar.createEl("input", {
      type: "text",
      placeholder: "輸入關鍵字（例：1.272、5個點|5 pips、200SMA、亞盤假突破）..."
    });
    inp.style.flex = "1";
    inp.style.padding = "7px 10px";
    inp.style.borderRadius = "6px";

    const statusEl = contentEl.createDiv({ cls: "tos-muted" });
    statusEl.style.fontSize = "12px";
    statusEl.style.marginBottom = "8px";
    statusEl.textContent = "請輸入至少 2 個字元開始搜尋本機字幕庫 / Allen 整理筆記。";

    const resultsEl = contentEl.createDiv({ cls: "tos-ms-results" });
    resultsEl.style.maxHeight = "62vh";
    resultsEl.style.overflowY = "auto";
    resultsEl.style.display = "flex";
    resultsEl.style.flexDirection = "column";
    resultsEl.style.gap = "6px";

    const syncTabs = () => {
      tabSrt.classList.toggle("is-primary", this.scopeMode === "srt");
      tabNotes.classList.toggle("is-primary", this.scopeMode === "notes");
    };

    const runSearch = async () => {
      const q = inp.value.trim();
      resultsEl.empty();
      if (q.length < 2) {
        statusEl.textContent = "請輸入至少 2 個字元開始搜尋。";
        return;
      }
      const glossary = await loadSrtGlossary(this.app);
      const { terms: orTerms, expanded: expandedWords } = expandQueryWithGlossary(q, glossary);
      const matchLine = (txt) => {
        const low = txt.toLowerCase();
        return orTerms.some((term) => term.split(/\s+/).filter(Boolean).every((w) => low.includes(w)));
      };

      statusEl.textContent = "搜尋中...";
      const hits = [];

      if (this.scopeMode === "srt") {
        const index = await loadMediaSrtIndex(this.app);
        for (const item of index) {
          if (hits.length >= 60) break;
          const raw = await this.app.vault.cachedRead(item.srtFile);
          if (!orTerms.some((term) => term.split(/\s+/).filter(Boolean).every((w) => raw.toLowerCase().includes(w)))) {
            continue;
          }
          const blocks = raw.trim().split(/\r?\n\r?\n+/);
          let lastHitSec = -999;
          for (let bi = 0; bi < blocks.length; bi++) {
            const bl = blocks[bi].splitlines ? blocks[bi].splitlines() : blocks[bi].split(/\r?\n/);
            if (bl.length < 3) continue;
            const tm = bl[1].match(/(\d{2}):(\d{2}):(\d{2})[,.](\d{3})/);
            if (!tm) continue;
            const sec = Number(tm[1]) * 3600 + Number(tm[2]) * 60 + Number(tm[3]);
            const cueTxt = bl.slice(2).join(" ").trim();
            if (matchLine(cueTxt) && sec - lastHitSec > 15) {
              lastHitSec = sec;
              const prevTxt = bi > 0 ? (blocks[bi - 1].split(/\r?\n/).slice(2).join(" ").trim()) : "";
              const nextTxt = bi + 1 < blocks.length ? (blocks[bi + 1].split(/\r?\n/).slice(2).join(" ").trim()) : "";
              hits.push({
                kind: "srt",
                title: item.title,
                sec,
                timeLabel: fmtSecClock(sec),
                snippet: [prevTxt, cueTxt, nextTxt].filter(Boolean).join(" / "),
                item
              });
              if (hits.length >= 60) break;
            }
          }
        }
        const expHint = expandedWords.length > 0 ? ` ｜ 🧠 已連動字庫擴展：${expandedWords.slice(0, 6).join(" / ")}${expandedWords.length > 6 ? "…" : ""}` : "";
        statusEl.textContent = `在 ${index.length} 支本機字幕中找到 ${hits.length}${hits.length >= 60 ? "+" : ""} 筆片段（點擊直接播片）${expHint}`;
      } else {
        const mdFiles = (this.app.vault.getFiles ? this.app.vault.getFiles() : []).filter(
          (f) => f.extension === "md" && (f.path.startsWith("Allen/") || f.path.startsWith("01_"))
        );
        for (const mf of mdFiles) {
          if (hits.length >= 60) break;
          const raw = await this.app.vault.cachedRead(mf);
          if (!orTerms.some((term) => term.split(/\s+/).filter(Boolean).every((w) => raw.toLowerCase().includes(w)))) {
            continue;
          }
          const lines = raw.split(/\r?\n/);
          for (let li = 0; li < lines.length; li++) {
            if (matchLine(lines[li])) {
              hits.push({
                kind: "note",
                title: mf.basename,
                path: mf.path,
                line: li,
                snippet: lines[li].trim()
              });
              if (hits.length >= 60) break;
            }
          }
        }
        const expHintN = expandedWords.length > 0 ? ` ｜ 🧠 已連動字庫擴展：${expandedWords.slice(0, 6).join(" / ")}${expandedWords.length > 6 ? "…" : ""}` : "";
        statusEl.textContent = `在整理筆記中找到 ${hits.length}${hits.length >= 60 ? "+" : ""} 筆段落（點擊直接跳轉該行）${expHintN}`;
      }

      if (hits.length === 0) {
        resultsEl.createDiv({ cls: "tos-muted", text: "找不到符合的內容，請嘗試換個關鍵字或用 | 分隔同義詞。" });
        return;
      }

      for (const h of hits) {
        const row = resultsEl.createDiv({ cls: "tos-ms-row" });
        row.style.padding = "8px 10px";
        row.style.borderRadius = "6px";
        row.style.border = "1px solid var(--background-modifier-border)";
        row.style.cursor = "pointer";
        row.style.background = "var(--background-secondary)";

        const hdr = row.createDiv();
        hdr.style.display = "flex";
        hdr.style.justifyContent = "space-between";
        hdr.style.fontWeight = "600";
        hdr.style.marginBottom = "4px";
        hdr.createSpan({ text: h.kind === "srt" ? `🎬 ${h.title}` : `📄 ${h.title} (L${h.line + 1})` });
        if (h.kind === "srt") {
          const badge = hdr.createSpan({ text: `▶ ${h.timeLabel}` });
          badge.style.color = "var(--text-accent)";
        }

        const sn = row.createDiv();
        sn.style.fontSize = "12.5px";
        sn.style.opacity = "0.9";
        sn.textContent = h.snippet.slice(0, 180);

        row.onclick = async () => {
          if (h.kind === "srt") {
            const matchedHint = SEGMENT_NOTE_HINTS.find((nh) => h.title.includes(nh.kw));
            const jumpObj = {
              courseLabel: matchedHint ? matchedHint.short : h.title,
              timeLabel: h.timeLabel,
              seconds: h.sec,
              topic: h.snippet.slice(0, 48),
              notePath: matchedHint ? matchedHint.notePath : h.item.notePath,
              videoOverride: h.item.videoPath || h.title
            };
            new VideoJumpModal(this.app, h.title, [jumpObj], 0, this.openNoteFn).open();
          } else {
            this.close();
            const f = this.app.vault.getAbstractFileByPath(h.path);
            if (f) {
              const leaf = this.app.workspace.getLeaf("tab");
              await leaf.openFile(f, { eState: { line: h.line, focus: true } });
            }
          }
        };
      }
    };

    const scheduleSearch = () => {
      if (this.searchTimer) window.clearTimeout(this.searchTimer);
      this.searchTimer = window.setTimeout(() => void runSearch(), 180);
    };

    tabSrt.onclick = () => { this.scopeMode = "srt"; syncTabs(); void runSearch(); };
    tabNotes.onclick = () => { this.scopeMode = "notes"; syncTabs(); void runSearch(); };
    inp.oninput = scheduleSearch;
    inp.onkeydown = (ev) => {
      if (ev.key === "Enter") { ev.preventDefault(); void runSearch(); }
    };
    setTimeout(() => inp.focus(), 50);
  }
};

// 共用視窗控制鈕隱藏狀態同步：避免子彈窗（圖說放大）關閉時誤把底層實戰拆解模式的隱藏狀態移除
function syncHideWinBtns(modalEl, open) {
  if (open) {
    document.body.classList.add("tos-hide-win-btns");
    return;
  }
  const stillOpen = Array.from(
    document.querySelectorAll(".modal.tos-diag-zoom-shell, .modal.tos-stepper-modal")
  ).some((el) => el !== modalEl && el.isConnected);
  if (!stillOpen) {
    document.body.classList.remove("tos-hide-win-btns");
  }
}

var TOS_CHART_THEME_KEY = "tos_chart_theme_mode";
var TOS_CHART_THEMES = [
  { id: "dark", label: "\u{1F3A8} \u6DF1\u7070", title: "K \u7DDA\u6A21\u5F0F\uFF1A\u9810\u8A2D\u6DF1\u7070\uFF08\u9EDE\u64CA\u5207\u63DB\u6DF1\u5E95\u7D05\u7DA0\uFF09" },
  { id: "rg", label: "\u{1F7E2} \u6DF1\u5E95\u7D05\u7DA0", title: "K \u7DDA\u6A21\u5F0F\uFF1A\u6DF1\u5E95\u718A\u7D05\u725B\u7DA0\uFF08\u9EDE\u64CA\u5207\u63DB\u6DFA\u5E95\u9ED1\u767D\uFF09" },
  { id: "bw", label: "\u2B1C \u6DFA\u5E95\u9ED1\u767D", title: "K \u7DDA\u6A21\u5F0F\uFF1A\u6DFA\u5E95\u9ED1\u767D\uFF08\u9EDE\u64CA\u5207\u63DB\u6DFA\u5E95\u7D05\u7DA0\uFF09" },
  { id: "lrg", label: "\u{1F324}\uFE0F \u6DFA\u5E95\u7D05\u7DA0", title: "K \u7DDA\u6A21\u5F0F\uFF1A\u6DFA\u5E95\u718A\u7D05\u725B\u7DA0\uFF08\u9EDE\u64CA\u5207\u56DE\u9810\u8A2D\u6DF1\u7070\uFF09" }
];
function moveEmaBelowCandles(svgTxt) {
  if (typeof DOMParser === "undefined" || typeof XMLSerializer === "undefined") return svgTxt;
  try {
    const doc = new DOMParser().parseFromString(svgTxt, "image/svg+xml");
    const svg = doc.documentElement;
    if (!svg || svg.nodeName.toLowerCase() !== "svg") return svgTxt;
    const isCandleRect = (el) => {
      if (!el || el.nodeName.toLowerCase() !== "rect") return false;
      const f = String(el.getAttribute("fill") || "").trim().toUpperCase();
      return f === "#8B9BB4" || f === "#161A23";
    };
    const isEmaPath = (el) => {
      const tag = el.nodeName.toLowerCase();
      if (tag !== "polyline" && tag !== "path") return false;
      const s = String(el.getAttribute("stroke") || "").trim().toUpperCase();
      const f = String(el.getAttribute("fill") || "none").trim().toLowerCase();
      if (s !== "#F23645" || (f !== "none" && f !== "")) return false;
      if (tag === "polyline") return true;
      const d = String(el.getAttribute("d") || "");
      return /[QCST]/i.test(d) || (d.match(/[LM]/gi) || []).length >= 3;
    };
    const containers = [svg, ...Array.from(svg.querySelectorAll("g"))];
    for (const parent of containers) {
      const kids = Array.from(parent.children);
      let firstAnchor = null;
      for (let i = 0; i < kids.length; i++) {
        if (isCandleRect(kids[i])) {
          const prev = kids[i - 1];
          firstAnchor = prev && prev.nodeName.toLowerCase() === "line" ? prev : kids[i];
          break;
        }
      }
      if (!firstAnchor) continue;
      for (const el of kids) {
        if (isEmaPath(el)) {
          parent.insertBefore(el, firstAnchor);
        }
      }
    }
    return new XMLSerializer().serializeToString(svg);
  } catch {
    return svgTxt;
  }
}
function getChartThemeMode() {
  try {
    const v = window.localStorage?.getItem(TOS_CHART_THEME_KEY);
    if (v === "rg" || v === "bw" || v === "lrg" || v === "dark") return v;
  } catch {
  }
  return "dark";
}
function applyChartThemeMode(mode, persist = true) {
  const m = mode === "rg" || mode === "bw" || mode === "lrg" ? mode : "dark";
  if (typeof document !== "undefined" && document.body) {
    document.body.classList.toggle("tos-chart-theme-rg", m === "rg" || m === "lrg");
    document.body.classList.toggle("tos-chart-theme-bw", m === "bw");
    document.body.classList.toggle("tos-chart-theme-light", m === "bw" || m === "lrg");
    const meta = TOS_CHART_THEMES.find((t) => t.id === m) || TOS_CHART_THEMES[0];
    document.querySelectorAll(".tos-chart-theme-btn").forEach((btn) => {
      btn.textContent = meta.label;
      btn.setAttribute("title", meta.title);
      btn.classList.toggle("is-active", m !== "dark");
    });
  }
  if (persist) {
    try {
      window.localStorage?.setItem(TOS_CHART_THEME_KEY, m);
    } catch {
    }
  }
  return m;
}
function cycleChartThemeMode() {
  const cur = getChartThemeMode();
  const idx = TOS_CHART_THEMES.findIndex((t) => t.id === cur);
  const next = TOS_CHART_THEMES[(idx + 1) % TOS_CHART_THEMES.length];
  return applyChartThemeMode(next.id, true);
}
if (typeof document !== "undefined" && document.body) {
  applyChartThemeMode(getChartThemeMode(), false);
}

var DiagramZoomModal = class extends import_obsidian3.Modal {
  constructor(app, title, spec, imgSrc = "", openNotePath, displayCaption, series, initialIdx = 0) {
    super(app);
    __publicField(this, "title");
    __publicField(this, "spec");
    __publicField(this, "imgSrc");
    __publicField(this, "openNotePath");
    __publicField(this, "displayCaption");
    __publicField(this, "series");
    __publicField(this, "activeIdx");
    __publicField(this, "outsideClickHandler", null);
    __publicField(this, "keydownHandler", null);
    __publicField(this, "isFullscreen", false);
    __publicField(this, "isEditing", false);
    __publicField(this, "saveTimer", null);
    this.title = title;
    this.spec = spec;
    this.imgSrc = imgSrc;
    this.openNotePath = openNotePath;
    this.displayCaption = displayCaption ?? spec?.caption ?? "";
    this.series = series && series.length > 0 ? series : spec ? [{ diagramKey: "", spec }] : [];
    this.activeIdx = Math.max(0, Math.min(initialIdx, Math.max(0, this.series.length - 1)));
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass("tos-diag-zoom-modal");
    this.modalEl.addClass("tos-diag-zoom-shell");
    this.containerEl?.addClass("tos-diag-zoom-backdrop");
    syncHideWinBtns(this.modalEl, true);
    const stage = contentEl.createDiv({ cls: "tos-diag-zoom-stage" });
    const mediaBox = stage.createDiv({ cls: "tos-diag-zoom-media" });
    const v2Side = stage.createDiv({ cls: "tos-diag-v2-side" });
    v2Side.style.display = "none";
    const body = contentEl.createDiv({ cls: "tos-diag-body" });
    const capEl = body.createDiv({ cls: "tos-diag-caption" });
    const fsStorageKey = "tos_diag_zoom_fullscreen";
    try {
      this.isFullscreen = window.localStorage?.getItem(fsStorageKey) === "1";
    } catch {
      this.isFullscreen = false;
    }
    const capStorageKey = "tos_diag_zoom_show_cap";
    try {
      this.showV2Caption = window.localStorage?.getItem(capStorageKey) === "1";
    } catch {
      this.showV2Caption = false;
    }
    const saveShowV2Caption = (on) => {
      this.showV2Caption = Boolean(on);
      try {
        window.localStorage?.setItem(capStorageKey, this.showV2Caption ? "1" : "0");
      } catch {
      }
    };
    const actionsBar = this.modalEl.createDiv({ cls: "tos-diag-zoom-actions" });
    const capBtn = actionsBar.createEl("button", { cls: "tos-diag-cap-btn", text: "\u{1F4DD} \u5716\u8AAA" });
    capBtn.type = "button";
    capBtn.title = "\u5C55\u958B / \u6536\u5408\u4E0B\u65B9\u5224/\u505A/\u7981\u5716\u8AAA\uFF08C\uFF09";
    capBtn.style.display = "none";
    const resetBtn = actionsBar.createEl("button", { cls: "tos-diag-reset-btn", text: "\u21BA \u9084\u539F" });
    resetBtn.type = "button";
    resetBtn.title = "\u9084\u539F\u6B64\u5716\u8AAA\u70BA\u7A0B\u5F0F\u9810\u8A2D\u5167\u5BB9";
    const themeBtn = actionsBar.createEl("button", { cls: "tos-diag-theme-btn tos-chart-theme-btn" });
    themeBtn.type = "button";
    themeBtn.onclick = (ev) => {
      ev.stopPropagation();
      cycleChartThemeMode();
    };
    applyChartThemeMode(getChartThemeMode(), false);
    const editBtn = actionsBar.createEl("button", { cls: "tos-diag-edit-btn" });
    editBtn.type = "button";
    const fsBtn = actionsBar.createEl("button", { cls: "tos-diag-fs-btn" });
    fsBtn.type = "button";
    const applyFullscreen = (on, persist = true) => {
      this.isFullscreen = on;
      this.modalEl.classList.toggle("is-fullscreen", on);
      if (on) {
        this.modalEl.style.transform = "";
        this.modalEl.style.width = "";
        this.modalEl.style.maxWidth = "";
        this.modalEl.style.height = "";
      }
      fsBtn.textContent = on ? "\u{1F5D7} \u9084\u539F" : "⛶ 放大";
      fsBtn.title = on ? "\u9084\u539F\u8996\u7A97\u5927\u5C0F\uFF08F\uFF09" : "展開放大檢視（F）";
      if (persist) {
        try {
          window.localStorage?.setItem(fsStorageKey, on ? "1" : "0");
        } catch {
        }
      }
    };
    fsBtn.onclick = (ev) => {
      ev.stopPropagation();
      applyFullscreen(!this.isFullscreen);
    };
    applyFullscreen(this.isFullscreen, false);
    const updateHeaderBtns = (entry) => {
      const hasKey = Boolean(entry?.diagramKey && STRATEGY_DIAGRAMS[entry.diagramKey]);
      editBtn.style.display = hasKey ? "" : "none";
      editBtn.classList.toggle("is-active", this.isEditing);
      editBtn.textContent = this.isEditing ? "\u2713 \u5B8C\u6210" : "\u270F\uFE0F \u7DE8\u8F2F";
      editBtn.title = this.isEditing ? "\u5B8C\u6210\u7DE8\u8F2F\u4E26\u540C\u6B65\u5132\u5B58" : "\u7DE8\u8F2F\u6A19\u984C\u8207\u5224/\u505A/\u7981\u4E0B\u6587\uFF08\u4E09\u7AEF\u540C\u6B65\uFF09";
      const hasOv = Boolean(hasKey && DIAG_META_OVERRIDES[entry.diagramKey]);
      resetBtn.style.display = this.isEditing && hasOv ? "" : "none";
      this.modalEl.classList.toggle("is-editing", this.isEditing);
    };
    let imgEl = null;
    const renderCurrent = (idx) => {
      const len = this.series.length;
      if (len === 0) return;
      this.activeIdx = (idx % len + len) % len;
      const entry = this.series[this.activeIdx];
      const baseSpecRaw = entry.diagramKey && STRATEGY_DIAGRAMS[entry.diagramKey] ? STRATEGY_DIAGRAMS[entry.diagramKey] : entry.spec;
      const baseSpec = entry.diagramKey ? applyDiagMetaOverride(entry.diagramKey, baseSpecRaw) : entry.spec;
      entry.spec = baseSpec;
      const itemStub = entry.diagramKey ? { diagramKey: entry.diagramKey } : void 0;
      const resolvedImg = this.activeIdx === 0 && !entry.diagramKey ? this.imgSrc : resolveAutoImagePath(this.app, itemStub, baseSpec);
      const resolvedSvg = !resolvedImg ? resolveAutoSvgContent(this.app, itemStub, baseSpec) : "";
      const activeSpec = resolvedSvg ? { ...baseSpec, svg: resolvedSvg } : baseSpec;
      this.spec = activeSpec;
      this.title = activeSpec.title;
      const codePrefix = "";
      const posSuffix = "";
      this.setTitle(`${codePrefix}${activeSpec.title}${posSuffix}`);
      updateHeaderBtns(entry);
      mediaBox.empty();
      imgEl = null;
      if (resolvedImg) {
        imgEl = mediaBox.createEl("img", { cls: "tos-diag-zoom-img" });
        imgEl.src = resolvedImg;
        imgEl.alt = activeSpec.title;
      } else if (activeSpec.svg) {
        mediaBox.innerHTML = activeSpec.svg;
      }
      const rawCap = entry.diagramKey ? resolvedImg ? sanitizeCaptionForCustomImage(activeSpec.caption) : activeSpec.caption : this.displayCaption || activeSpec.caption;
      const capLines = String(rawCap || "").split(/[；]/).map((s) => s.trim()).filter(Boolean);
      const guardrailText = activeSpec.guardrail ? String(activeSpec.guardrail).replace(/[；]+/g, " \uFF5C ").trim() : "";
      const isV2Svg = !resolvedImg && Boolean(activeSpec.svg && /data-tos-v2=["']1["']/.test(activeSpec.svg));
      capEl.empty();
      v2Side.empty();
      if (this.isEditing && entry.diagramKey) {
        this.modalEl.classList.remove("is-v2-split");
        stage.classList.remove("is-v2-split");
        v2Side.style.display = "none";
        capBtn.style.display = "none";
        body.style.display = "";
        const panel = capEl.createDiv({ cls: "tos-diag-edit-panel" });
        let lastInp = null;
        const previewBox = panel.createDiv({ cls: "tos-diag-edit-preview" });
        const fmtCtrl = renderSmartFormatBar(panel, () => lastInp);
        panel.insertBefore(fmtCtrl.bar, previewBox);
        let judgeVal = "";
        let actVal = "";
        let banVal = guardrailText;
        const extraSegs = [];
        for (const seg of capLines) {
          if (seg.startsWith("\u5224\uFF1A") || seg.startsWith("\u5224:")) {
            const v = seg.replace(/^\u5224[:\uFF1A]\s*/, "").trim();
            judgeVal = judgeVal ? `${judgeVal}\uFF1B${v}` : v;
          } else if (seg.startsWith("\u505A\uFF1A") || seg.startsWith("\u505A:")) {
            const v = seg.replace(/^\u505A[:\uFF1A]\s*/, "").trim();
            actVal = actVal ? `${actVal}\uFF1B${v}` : v;
          } else if (seg.startsWith("\u7981\uFF1A") || seg.startsWith("\u7981:")) {
            const v = seg.replace(/^\u7981[:\uFF1A]\s*/, "").trim();
            if (!banVal) banVal = v;
          } else {
            extraSegs.push(seg);
          }
        }
        if (extraSegs.length > 0 && !judgeVal) {
          judgeVal = extraSegs.join("\uFF1B");
        }
        const tRow = panel.createDiv({ cls: "tos-diag-edit-row" });
        tRow.createSpan({ cls: "tos-diag-edit-lbl is-title", text: "\u6A19\u984C" });
        const titleInp = tRow.createEl("input", { cls: "tos-diag-edit-input", type: "text" });
        titleInp.value = activeSpec.title || "";
        titleInp.placeholder = "\u8F38\u5165\u5716\u8AAA\u6A19\u984C...";
        const jRow = panel.createDiv({ cls: "tos-diag-edit-row" });
        jRow.createSpan({ cls: "tos-diag-edit-lbl is-judge", text: "\u5224" });
        const jInp = jRow.createEl("input", { cls: "tos-diag-edit-input", type: "text" });
        jInp.value = judgeVal;
        jInp.placeholder = "\u5224\u65B7\u689D\u4EF6\uFF08\u7559\u7A7A\u5247\u4E0D\u986F\u793A\u300C\u5224\u300D\u6B04\uFF09...";
        const aRow = panel.createDiv({ cls: "tos-diag-edit-row" });
        aRow.createSpan({ cls: "tos-diag-edit-lbl is-act", text: "\u505A" });
        const aInp = aRow.createEl("input", { cls: "tos-diag-edit-input", type: "text" });
        aInp.value = actVal;
        aInp.placeholder = "\u57F7\u884C\u52D5\u4F5C\uFF08\u7559\u7A7A\u5247\u4E0D\u986F\u793A\u300C\u505A\u300D\u6B04\uFF09...";
        const bRow = panel.createDiv({ cls: "tos-diag-edit-row" });
        bRow.createSpan({ cls: "tos-diag-edit-lbl is-ban", text: "\u7981" });
        const bInp = bRow.createEl("input", { cls: "tos-diag-edit-input", type: "text" });
        bInp.value = banVal;
        bInp.placeholder = "\u7D05\u7DDA\u7981\u5C65\uFF08\u7559\u7A7A\u5247\u4E0D\u986F\u793A\u300C\u7981\u300D\u6B04\uFF09...";
        lastInp = jInp;
        const refreshLivePreview = () => {
          const segs = [];
          if (jInp.value.trim()) segs.push(`\u5224\uFF1A${jInp.value.trim()}`);
          if (aInp.value.trim()) segs.push(`\u505A\uFF1A${aInp.value.trim()}`);
          if (bInp.value.trim()) segs.push(`\u7981\uFF1A${bInp.value.trim()}`);
          previewBox.empty();
          if (segs.length) {
            renderHighlightedCaption(previewBox, segs.join("\uFF1B"));
          } else {
            previewBox.createSpan({ cls: "tos-muted", text: "\u5373\u6642\u9810\u89BD\u5340" });
          }
          const fmtIssue = [titleInp.value, jInp.value, aInp.value, bInp.value].map(checkFormatIssues).find(Boolean) || "";
          const auditIssues = auditDiagramConsistency(activeSpec.imgCode, activeSpec.svg, jInp.value, aInp.value, bInp.value, true);
          fmtCtrl.setWarn(fmtIssue || auditIssues[0] || "");
        };
        refreshLivePreview();
        const commitEdit = (immediate = false) => {
          const capSegs = [];
          if (jInp.value.trim()) capSegs.push(`\u5224\uFF1A${jInp.value.trim()}`);
          if (aInp.value.trim()) capSegs.push(`\u505A\uFF1A${aInp.value.trim()}`);
          const patch = {
            title: titleInp.value.trim(),
            caption: capSegs.join("\uFF1B"),
            guardrail: bInp.value.trim()
          };
          this.setTitle(`${codePrefix}${patch.title || activeSpec.title}${posSuffix}`);
          refreshLivePreview();
          if (this.saveTimer !== null) window.clearTimeout(this.saveTimer);
          fmtCtrl.setSaveState(true);
          if (immediate) {
            this.saveTimer = null;
            return saveGlobalDiagMetaOverride(this.app, entry.diagramKey, patch).then((res) => {
              fmtCtrl.setSaveState(false, res && !res.ok ? res.err : "");
              updateHeaderBtns(entry);
            });
          } else {
            this.saveTimer = window.setTimeout(() => {
              this.saveTimer = null;
              void saveGlobalDiagMetaOverride(this.app, entry.diagramKey, patch).then((res) => {
                fmtCtrl.setSaveState(false, res && !res.ok ? res.err : "");
                updateHeaderBtns(entry);
              });
            }, 350);
          }
        };
        this._commitActiveEdit = () => commitEdit(true);
        [titleInp, jInp, aInp, bInp].forEach((inp) => {
          inp.onfocus = () => {
            lastInp = inp;
          };
          inp.oninput = () => commitEdit(false);
          inp.onblur = () => commitEdit(true);
          inp.onkeydown = (ev) => {
            if ((ev.ctrlKey || ev.metaKey) && ev.key === "Enter") {
              ev.preventDefault();
              commitEdit(true);
              this.isEditing = false;
              renderCurrent(this.activeIdx);
            }
          };
        });
        panel.appendChild(previewBox);
      } else {
        let triLines;
        if (guardrailText && !capLines.some((l) => l.startsWith("\u7981\uFF1A"))) {
          triLines = [...capLines.slice(0, 2), `\u7981\uFF1A${guardrailText}`];
        } else {
          triLines = capLines.slice(0, 3);
        }
        const rawAll = `${activeSpec.title || ""} ${triLines.join(" ")}`;
        const fmtIssue = checkFormatIssues(rawAll);
        const jSeg = triLines.find((l) => l.startsWith("\u5224\uFF1A"))?.replace(/^\u5224\uFF1A/, "").trim() || "";
        const aSeg = triLines.find((l) => l.startsWith("\u505A\uFF1A"))?.replace(/^\u505A\uFF1A/, "").trim() || "";
        const bSeg = triLines.find((l) => l.startsWith("\u7981\uFF1A"))?.replace(/^\u7981\uFF1A/, "").trim() || "";
        const auditIssues = auditDiagramConsistency(activeSpec.imgCode, activeSpec.svg, jSeg, aSeg, bSeg, false);
        const hintMsg = fmtIssue || auditIssues[0] || "";
        if (isV2Svg && triLines.length > 0) {
          // v2 純圖表模式：與手冊主畫面 100% 統一為極簡三欄條（只讀 SSOT，圖說開關持久記憶）
          this.modalEl.classList.add("is-v2-split");
          stage.classList.add("is-v2-split");
          body.style.display = "none";
          const shouldShowV2 = Boolean(this.showV2Caption || hintMsg);
          v2Side.style.display = shouldShowV2 ? "" : "none";
          capBtn.style.display = "";
          capBtn.classList.toggle("is-active", shouldShowV2);
          capBtn.onclick = (ev) => {
            ev.stopPropagation();
            saveShowV2Caption(!shouldShowV2);
            renderCurrent(this.activeIdx);
          };
          const triBar = v2Side.createDiv({ cls: "tos-stepper-tri-bar" });
          renderHighlightedCaption(triBar, triLines.join("\uFF1B"));
          if (hintMsg) {
            const hint = v2Side.createDiv({ cls: "tos-diag-audit-hint" });
            hint.textContent = `\u26A0\uFE0F \u5716\u6587\u5FAE\u9632\u5446\uFF1A${hintMsg}${entry.diagramKey ? "\uFF08\u9EDE\u53F3\u4E0A \u270F\uFE0F \u53EF\u5FEB\u901F\u4FEE\u6B63\uFF09" : ""}`;
          }
        } else {
          this.modalEl.classList.remove("is-v2-split");
          stage.classList.remove("is-v2-split");
          v2Side.style.display = "none";
          capBtn.style.display = "none";
          if (triLines.length > 0) {
            body.style.display = "";
            renderHighlightedCaption(capEl, triLines.join("\uFF1B"));
            if (hintMsg) {
              const hint = capEl.createDiv({ cls: "tos-diag-audit-hint" });
              hint.textContent = `\u26A0\uFE0F \u5716\u6587\u5FAE\u9632\u5446\uFF1A${hintMsg}${entry.diagramKey ? "\uFF08\u9EDE\u53F3\u4E0A \u270F\uFE0F \u53EF\u5FEB\u901F\u4FEE\u6B63\uFF09" : ""}`;
            }
          } else {
            body.style.display = "none";
          }
        }
      }
    };
    editBtn.onclick = async (ev) => {
      ev.stopPropagation();
      if (this.isEditing && typeof this._commitActiveEdit === "function") {
        await this._commitActiveEdit();
      }
      this.isEditing = !this.isEditing;
      if (this.isEditing && this.isFullscreen) {
        applyFullscreen(false, false);
      }
      renderCurrent(this.activeIdx);
    };
    resetBtn.onclick = (ev) => {
      ev.stopPropagation();
      const entry = this.series[this.activeIdx];
      if (!entry?.diagramKey) return;
      if (this.saveTimer !== null) {
        window.clearTimeout(this.saveTimer);
        this.saveTimer = null;
      }
      void saveGlobalDiagMetaOverride(this.app, entry.diagramKey, {
        title: "",
        caption: "",
        guardrail: ""
      }).then(() => {
        renderCurrent(this.activeIdx);
      });
    };
    if (this.series.length > 1) {
      const prevBtn = stage.createEl("button", { cls: "tos-diag-nav-btn is-prev", text: "\u2039" });
      prevBtn.type = "button";
      prevBtn.title = "\u4E0A\u4E00\u5F35\u5716\u8AAA\uFF08\u2190\uFF09";
      prevBtn.onclick = (ev) => {
        ev.stopPropagation();
        renderCurrent(this.activeIdx - 1);
      };
      const nextBtn = stage.createEl("button", { cls: "tos-diag-nav-btn is-next", text: "\u203A" });
      nextBtn.type = "button";
      nextBtn.title = "\u4E0B\u4E00\u5F35\u5716\u8AAA\uFF08\u2192\uFF09";
      nextBtn.onclick = (ev) => {
        ev.stopPropagation();
        renderCurrent(this.activeIdx + 1);
      };
    }
    this.keydownHandler = (ev) => {
      const tag = ev.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (this.series.length > 1 && ev.key === "ArrowLeft") {
        ev.preventDefault();
        renderCurrent(this.activeIdx - 1);
      } else if (this.series.length > 1 && ev.key === "ArrowRight") {
        ev.preventDefault();
        renderCurrent(this.activeIdx + 1);
      } else if ((ev.key === "f" || ev.key === "F") && !ev.ctrlKey && !ev.metaKey && !ev.altKey) {
        ev.preventDefault();
        applyFullscreen(!this.isFullscreen);
      } else if ((ev.key === "c" || ev.key === "C") && !ev.ctrlKey && !ev.metaKey && !ev.altKey && !this.isEditing && capBtn.style.display !== "none") {
        ev.preventDefault();
        saveShowV2Caption(!this.showV2Caption);
        renderCurrent(this.activeIdx);
      }
    };
    window.addEventListener("keydown", this.keydownHandler);
    renderCurrent(this.activeIdx);
    mediaBox.onclick = (ev) => {
      const target = ev.target;
      if (target && (target.closest(".tos-diag-zoom-media, svg, img.tos-diag-zoom-img") || mediaBox.contains(target))) {
        ev.stopPropagation();
        applyFullscreen(!this.isFullscreen);
      }
    };
    this.outsideClickHandler = (ev) => {
      const target = ev.target;
      if (!target) return;
      if (window.getSelection()?.toString()) {
        return;
      }
      if (target.closest(".tos-diag-zoom-media, .tos-diag-v2-side, svg, img.tos-diag-zoom-img") || target.closest("button") || target.closest(".modal-title") || target.closest(".tos-diag-edit-panel, input, textarea")) {
        return;
      }
      this.close();
    };
    this.modalEl.addEventListener("click", this.outsideClickHandler);
  }
  onClose() {
    syncHideWinBtns(this.modalEl, false);
    if (this.isEditing && typeof this._commitActiveEdit === "function") {
      this._commitActiveEdit();
    }
    if (this.saveTimer !== null) {
      window.clearTimeout(this.saveTimer);
      this.saveTimer = null;
    }
    if (this.keydownHandler) {
      window.removeEventListener("keydown", this.keydownHandler);
      this.keydownHandler = null;
    }
    if (this.outsideClickHandler) {
      this.modalEl.removeEventListener("click", this.outsideClickHandler);
      this.outsideClickHandler = null;
    }
    this.modalEl.querySelector(".tos-diag-zoom-actions")?.remove();
    this.modalEl.querySelector(".tos-diag-cap-btn")?.remove();
    this.modalEl.querySelector(".tos-diag-edit-btn")?.remove();
    this.modalEl.querySelector(".tos-diag-reset-btn")?.remove();
    this.modalEl.querySelector(".tos-diag-fs-btn")?.remove();
    this.modalEl.classList.remove("is-fullscreen", "is-editing");
    this.containerEl?.removeClass("tos-diag-zoom-backdrop");
    this.contentEl.empty();
  }
};
var DIAG_KW_RE = /(≥\s*1:\d+(?:\.\d+)?R?|(?<!\d)1:(?!00\b|15\b|30\b|45\b)\d+(?:\.\d+)?(?:[~～]\d+(?:\.\d+)?)?R?|\d+(?:\.\d+)?[~～]\d+(?:\.\d+)?R|[+-]?\d+(?:\.\d+)?R|\b(?:1D|4H|1H|30M|15M|5M|3M|1M|EMA50|EMA20|50EMA|200EMA|200SMA|8EMA|21EMA|10\/20\s*EMA|BOS\/MSS|BOS|MSS|OB\/FVG|OB\/OTE|OB|OTE|FVG|Sweep|Fakeout|Limit|Pinbar|Pin\s*Bar|PO3|QM|BE|SL|PDH\/PDL|PDH|PDL|PMH\/PML|ASH\/ASL|ASH|ASL|Pivot|Order\s*Flow|BSL|SSL)\b|\d+(?:\.\d+)?%[~～]\d+(?:\.\d+)?%|\d+(?:\.\d+)?%)/g;
function diagKwClass(tok) {
  if (/^(?:1D|4H|1H|30M|15M|5M|3M|1M)$/.test(tok)) return "tos-diag-kw tos-kw-tf";
  if (/^(?:EMA50|50EMA|SL|-0\.5R|-1R)$/.test(tok)) return "tos-diag-kw tos-kw-ema";
  if (/^(?:OB\/OTE|OB\/FVG|OB|OTE|FVG|\d+(?:\.\d+)?%[~～]\d+(?:\.\d+)?%)$/.test(tok)) return "tos-diag-kw tos-kw-ob";
  if (/^(?:Limit|BE|BOS\/MSS|BOS|MSS|≥\s*1:\d+(?:\.\d+)?R?|1:\d+(?:\.\d+)?(?:[~～]\d+(?:\.\d+)?)?R?|\+?\d+(?:\.\d+)?R)$/.test(tok)) return "tos-diag-kw tos-kw-tp";
  if (/^(?:Pivot|PMH\/PML)$/.test(tok)) return "tos-diag-kw tos-kw-month";
  if (/^(?:PDH\/PDL|PDH|PDL)$/.test(tok)) return "tos-diag-kw tos-kw-pdh";
  if (/^(?:ASH\/ASL|ASH|ASL)$/.test(tok)) return "tos-diag-kw tos-kw-asia";
  return "tos-diag-kw";
}
function highlightPlainTextNodes(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  let cur;
  while (cur = walker.nextNode()) {
    const parent = cur.parentElement;
    if (!parent || parent.classList.contains("tos-diag-kw") || parent.closest("[class*='tos-r-']")) {
      continue;
    }
    if (cur.nodeValue && DIAG_KW_RE.test(cur.nodeValue)) {
      nodes.push(cur);
    }
    DIAG_KW_RE.lastIndex = 0;
  }
  for (const textNode of nodes) {
    const frag = document.createDocumentFragment();
    const txt = textNode.nodeValue || "";
    let lastIdx = 0;
    let m;
    DIAG_KW_RE.lastIndex = 0;
    while ((m = DIAG_KW_RE.exec(txt)) !== null) {
      if (m.index > lastIdx) frag.appendChild(document.createTextNode(txt.slice(lastIdx, m.index)));
      const span = document.createElement("span");
      span.className = diagKwClass(m[0]);
      span.textContent = m[0];
      frag.appendChild(span);
      lastIdx = m.index + m[0].length;
    }
    if (lastIdx < txt.length) frag.appendChild(document.createTextNode(txt.slice(lastIdx)));
    textNode.parentNode?.replaceChild(frag, textNode);
  }
}
function appendHighlightedText(container, text) {
  let lastIdx = 0;
  let m;
  DIAG_KW_RE.lastIndex = 0;
  while ((m = DIAG_KW_RE.exec(text)) !== null) {
    if (m.index > lastIdx) {
      container.appendText(text.slice(lastIdx, m.index));
    }
    container.createSpan({ cls: diagKwClass(m[0]), text: m[0] });
    lastIdx = m.index + m[0].length;
  }
  if (lastIdx < text.length) {
    container.appendText(text.slice(lastIdx));
  }
}
function renderHighlightedCaption(container, text) {
  const lines = text.split(/[；]/).map((s) => s.trim()).filter(Boolean);
  for (const line of lines) {
    const colonIdx = line.indexOf("\uFF1A");
    if (colonIdx > 0 && colonIdx <= 10) {
      const keyTxt = line.slice(0, colonIdx).trim();
      const roleCls = keyTxt === "\u7981" ? " is-veto-row" : keyTxt === "\u5224" ? " is-judge-row" : keyTxt === "\u505A" ? " is-act-row" : "";
      const row = container.createDiv({ cls: `tos-diag-cap-pair${roleCls}` });
      row.createSpan({ cls: "tos-diag-cap-k", text: keyTxt });
      const valEl = row.createSpan({ cls: "tos-diag-cap-v" });
      appendHighlightedText(valEl, line.slice(colonIdx + 1).trim());
    } else {
      const lineEl = container.createDiv({ cls: "tos-diag-cap-line" });
      appendHighlightedText(lineEl, line);
    }
  }
}
function renderDiagramDrawer(parent, app, item, openNotePath, onCloseDrawer) {
  const spec = resolveDiagramSpec(item);
  if (!spec) return null;
  const drawer = parent.createDiv({ cls: "tos-diag-drawer" });
  if (onCloseDrawer) {
    drawer.title = "\u9EDE\u64CA\u7A7A\u767D\u8655\u95DC\u9589\u5716\u8AAA";
    drawer.onclick = (ev) => {
      const target = ev.target;
      if (!target || target.closest("button, .tos-diag-visual, a")) return;
      if (window.getSelection()?.toString()) return;
      ev.stopPropagation();
      onCloseDrawer();
    };
  }
  const resolvedImgSrc = resolveAutoImagePath(app, item, spec);
  const resolvedSvg = !resolvedImgSrc ? resolveAutoSvgContent(app, item, spec) : "";
  const rawVs = item?.videoSource ? String(item.videoSource).trim() : "";
  const customSource = rawVs === "__NONE__"
    ? null
    : (rawVs ? { ...(spec.source || {}), label: rawVs } : spec.source);
  const activeSpec = {
    ...(resolvedSvg ? { ...spec, svg: resolvedSvg } : spec),
    ...(customSource ? { source: customSource } : {})
  };
  const jumps = resolveDiagramVideoJumps(activeSpec.source);
  const head = drawer.createDiv({ cls: "tos-diag-head" });
  const headLeft = head.createDiv({ cls: "tos-diag-head-left" });
  if (activeSpec.imgCode) {
    headLeft.createSpan({ cls: "tos-diag-code-pill", text: activeSpec.imgCode });
  }
  headLeft.createSpan({
    cls: `tos-diag-src-kind ${resolvedImgSrc || resolvedSvg ? "is-custom" : "is-svg"}`,
    text: resolvedImgSrc ? "\u81EA\u8A02\u5716" : resolvedSvg ? "SVG (\u6A94\u6848)" : "SVG",
    title: resolvedImgSrc ? "\u76EE\u524D\u5DF2\u5957\u7528 Vault \u7B56\u7565\u5716\u5EAB\uFF0F\u81EA\u8A02\u622A\u5716" : resolvedSvg ? `\u5DF2\u540C\u6B65\u8B80\u53D6 4_A+\u5716\u5EAB_PB/\u7B56\u7565\u5716\u89E3/ \u5167\u4E4B ${activeSpec.imgCode} SVG \u6A94\u6848` : `\u5167\u5EFA\u5411\u91CF\u793A\u610F\u5716\uFF08\u53EF\u653E ${activeSpec.imgCode}.svg \u6216 .png \u81F3 4_A+\u5716\u5EAB_PB/\u7B56\u7565\u5716\u89E3/ \u81EA\u52D5\u8986\u84CB\uFF09`
  });
  const headActions = head.createDiv({ cls: "tos-diag-head-actions" });
  if (jumps.length > 0) {
    const first = jumps[0];
    const playBtn = headActions.createEl("button", {
      cls: "tos-diag-action-btn is-primary",
      text: jumps.length > 1 ? `\u25B6 ${first.timeLabel} (+${jumps.length - 1})` : `\u25B6 ${first.timeLabel}`
    });
    playBtn.title = `\u76F4\u8DF3\u539F\u8AB2\u5F71\u7247\u5B9A\u4F4D\uFF1A
${jumps.map((j) => `\u2022 ${j.courseLabel} ${j.timeLabel}\uFF1A${j.topic}`).join("\n")}`;
    playBtn.onclick = (ev) => {
      ev.stopPropagation();
      new VideoJumpModal(app, spec.title, jumps, 0, openNotePath).open();
    };
  }
  const notes = resolveDiagramNotes(spec.source);
  renderNotesActionBtn(headActions, notes, openNotePath, jumps, activeSpec.title);
  const main = drawer.createDiv({ cls: "tos-diag-main" });
  const media = main.createDiv({ cls: "tos-diag-visual" });
  if (resolvedImgSrc) {
    const img = media.createEl("img", { cls: "tos-diag-img" });
    img.src = resolvedImgSrc;
    img.alt = activeSpec.title;
    media.title = "\u9EDE\u64CA\u653E\u5927\u6AA2\u8996\u5716\u89E3";
  } else if (activeSpec.svg) {
    media.innerHTML = activeSpec.svg;
    media.title = "\u9EDE\u64CA\u653E\u5927\u6AA2\u8996\u7D50\u69CB\u5716\u89E3";
  } else {
    media.remove();
  }
  const hasCustomCaption = Boolean(String(item?.caption || "").trim());
  const displayCaption = activeSpec.caption ? resolvedImgSrc && !hasCustomCaption ? sanitizeCaptionForCustomImage(activeSpec.caption) : activeSpec.caption : "";
  if (media.parentElement === main) {
    media.onclick = (ev) => {
      ev.stopPropagation();
      const series = buildTrackDiagramSeries(activeSpec, String(item?.diagramKey || item?.key || ""));
      const initIdx = Math.max(
        0,
        series.findIndex((s) => s.spec.imgCode === activeSpec.imgCode || item?.diagramKey && s.diagramKey === item.diagramKey)
      );
      new DiagramZoomModal(app, activeSpec.title, activeSpec, resolvedImgSrc, openNotePath, displayCaption, series, initIdx).open();
    };
  }
  const dk = String(item?.diagramKey || item?.key || "").trim();
  if (dk) {
    const onMetaUpdated = (ev) => {
      if (!drawer.isConnected) {
        window.removeEventListener("tos:diag-meta-updated", onMetaUpdated);
        return;
      }
      if (ev?.detail?.diagramKey && ev.detail.diagramKey !== dk) return;
      const latestSpec = resolveDiagramSpec(item);
      if (!latestSpec) return;
      const capWrap = drawer.querySelector(".tos-diag-caption");
      if (capWrap) {
        capWrap.empty();
        const rawC = resolvedImgSrc ? sanitizeCaptionForCustomImage(latestSpec.caption) : latestSpec.caption;
        const cLines = String(rawC || "").split(/[；]/).map((s) => s.trim()).filter(Boolean);
        const grTxt = latestSpec.guardrail ? String(latestSpec.guardrail).replace(/[；]+/g, " \uFF5C ").trim() : "";
        const tri = (grTxt && !cLines.some((l) => l.startsWith("\u7981\uFF1A")))
          ? [...cLines.slice(0, 2), `\u7981\uFF1A${grTxt}`]
          : cLines.slice(0, 3);
        if (tri.length > 0) {
          capWrap.style.display = "";
          renderHighlightedCaption(capWrap, tri.join("；"));
        }
      }
    };
    window.addEventListener("tos:diag-meta-updated", onMetaUpdated);
  }
  return drawer;
}

// src/view/strategy-replay-canvas.ts
var import_obsidian4 = require("obsidian");

// src/view/strategy-stepper-data.ts
var STEPPER_EXTRA_DIAGRAMS = {
  rev_1d_bias: {
    title: "\u65E5\u7DDA\u504F\u5411\u8207\u7D50\u69CB",
    caption: "\u5224\uFF1A\u524D\u6839\u5DF2\u6536\u76E4\u65E5 K \u6536\u6975\u7AEF\u524D 1/3\uFF0C\u63A8\u96E2\u7D05 EMA50\uFF1B\u505A\uFF1A\u78BA\u8A8D\u65E5\u7DDA\u504F\u5411\u8207\u7D50\u69CB\u518D\u5F80\u4E0B\u770B",
    fallback: "rev_d1"
  },
  rev_1d_rr: {
    title: "\u4EE5\u7D42\u70BA\u59CB\u8207\u7A7A\u9593",
    caption: "\u5224\uFF1A\u5148\u91CF\u524D\u65B9\u969C\u7919\u8207\u7A7A\u9593\uFF0C\u9810\u7559 \u2265 1:3R \u624D\u503C\u5F97\u5F80\u5C0F\u6642\u6846\u627E\u9032\u5834",
    fallback: "rev_5m"
  },
  rev_5m_entry: {
    title: "5M \u7834\u4F4D\u9032\u5834\u9435\u5F8B",
    caption: "\u505A\uFF1A5M \u78B4\u7D50\u69CB\uFF08BOS\uFF09\u5F8C\uFF0C\u56DE\u8ABF\u672A\u6E2C OB\uFF08\u53EF\u5207 3M\uFF09\u6216 OTE 61.8%\uFF5E79% \u639B\u9650\u50F9",
    fallback: "rev_5m"
  },
  rev_5m_bonus: {
    title: "\u9AD8\u52DD\u7387\u52A0\u5206\u6FFE\u7DB2",
    caption: "\u5224\uFF1A\u5148\u898B 4H/1H \u9577\u5F71\u7DDA\u6216\u541E\u566C\uFF1B\u6709\u4E9E\u76E4\u5047\u7A81\u7834\u70BA\u9AD8\u52DD\u7387\u52A0\u5206\uFF0C\u7121\u4ECD\u5E38\u898F\u505A",
    fallback: "rev_tl_entry"
  },
  rev_5m_risk: {
    title: "0.5R \u780D\u534A\u8207\u9632\u79A6",
    caption: "\u505A\uFF1A\u9054 0.8~1.0R \u62C9\u8FD1\u6B62\u640D\u780D\u534A\u81F3 -0.5R\uFF08\u5009\u4F4D\u4E0D\u8B8A\uFF09\uFF1B\u7981\uFF1A\u52D5\u80FD\u56DE\u6D41\u56B4\u7981\u904E\u65E9\u90E8\u5206\u5E73\u5009",
    fallback: "rev_tl_be"
  },
  rev_5m_trail: {
    title: "\u79FB\u52D5\u6B62\u640D\u6700\u5927\u5316",
    caption: "\u505A\uFF1A\u9996\u500B Pivot \u63A8\u5E73\u50F9\u4FDD\u8B77\uFF08BE\uFF09\uFF0C\u518D\u6CBF 1H EMA50 \u5F8C\u65B9\u79FB\u640D\uFF0C\u4E0D\u8A2D\u56FA\u5B9A\u6B62\u76C8\u5929\u82B1\u677F",
    fallback: "rev_tl_trail"
  },
  sq_5m_main: {
    title: "5M \u8D77\u6B65\u7531\u4E0B\u800C\u4E0A",
    caption: "\u505A\uFF1A5M \u627E 15\uFF5E100 \u6839\u7A84\u7BB1 \u2192 15M/1H \u9A57 8/21 EMA \u9806\u6392\u8CBC 8EMA \u2192 4H/1D \u5B9A\u6B62\u76C8\u8207\u969C\u7919",
    fallback: "sq_tf_5m"
  },
  sq_mgmt: {
    title: "1.2R \u6E1B\u5009\u8207\u56DB\u968E\u9396\u5229",
    caption: "\u505A\uFF1A\u89F8 +1.2R \u5148\u5E73 25% \u4E26\u79FB\u640D\u9396 +0.3R\uFF1B4R \u6590\u6CE2\u9396 75%\uFF0C\u5927\u8D77\u98DB\u6539\u8DDF M15 EMA21",
    fallback: "sq_tl_be"
  }
};
function buildReversionStages(setupId, setupName, badgeDesc, overviewDiagLabel, d4Watch, d4Summary) {
  return [
    {
      id: "result",
      pill: "\u6210\u679C",
      tfTag: "1:3R \u9589\u74B0",
      headline: `${setupName}\u6210\u679C\uFF1A\u5C0D\u9F4A\u6A19\u6E96\u56DB\u6642\u6846\uFF0C\u7A69\u5065\u57F7\u884C 1:3R \u9589\u74B0`,
      summary: `${badgeDesc}\u3002\u5168\u7A0B\u53EA\u770B\u7D05 EMA50\uFF0C\u78BA\u4FDD 1D \u6DE8\u7A7A\u9593\u8207 4H/1H \u715E\u8ECA\u529B\u7AED\u5F8C\uFF0C5M BOS \u9032\u5834\u76F4\u62FF 1:3R\u3002`,
      diagrams: [
        { id: setupId, label: setupName },
        { id: "rev_tl_trail", label: "\u4E09\u968E\u79FB\u52D5\u6B62\u640D" }
      ],
      watch: [
        "1D \u7D14\u5F37\u52D5\u80FD\u63A8\u96E2\u7D05 EMA50\uFF0C\u56DE\u8ABF\u5168\u7A0B\u672A\u78B0\u6628\u9AD8\u4F4E\uFF08PDH/PDL\uFF09",
        ...d4Watch,
        "5M BOS \u56DE\u8ABF\u672A\u6E2C OB\uFF08\u53EF\u5207 3M\uFF09\uFF0FOTE\uFF0861.8%\u201379%\uFF09\u9032\u5834"
      ],
      action: [
        "\u6D6E\u76C8 +0.8R\uFF5E+1.0R \u5148\u5C07\u6B62\u640D\u7E2E\u81F3 -0.5R\uFF08\u98A8\u96AA\u780D\u534A\uFF09",
        "\u9996\u500B 5M Pivot \u5F62\u6210\u5F8C\u63A8\u9032\u81F3 BE\uFF08\u4FDD\u672C\uFF09\uFF0C\u4E26\u4F9D 1H EMA50 \u4E09\u968E\u79FB\u640D\u8FFD\u8E64",
        "\u76EE\u6A19 \u2265 1:3R\uFF0C\u4E0D\u5206\u6279\u5E73\u5009\uFF0C\u4EA4\u7531\u79FB\u52D5\u6B62\u640D\u76F4\u5230\u6253\u7834 1H \u7D50\u69CB\u624D\u96E2\u5834"
      ],
      veto: [
        "\u4EFB\u4E00\u6642\u6846\u56DE\u8ABF\u5148\u6383\u904E\u6628\u65E5\u9AD8\u4F4E\u9EDE\uFF08PDH/PDL\uFF09\u76F4\u63A5\u653E\u68C4",
        "\u524D\u65B9 1:1\uFF5E1:1.2 \u6DE8\u7A7A\u9593\u5167\u7DCA\u8CBC\u5927\u7D50\u69CB\u969C\u7919\u7269"
      ]
    },
    {
      id: "overview",
      pill: "\u7E3D\u89BD",
      tfTag: "\u6A19\u6E96\u56DB\u5206\u5C4F",
      headline: "\u7E3D\u89BD\uFF1A1D \u5B9A\u52E2 \u2192 1H \u6162\u8ABF \u2192 4H \u5B9A\u62DB\u529B\u7AED \u2192 5M \u7CBE\u6E96\u5207\u5165",
      summary: "\u6253\u958B\u6A19\u6E96\u56DB\u5206\u5C4F\uFF081D / 4H / 1H / 5M\uFF09\u8207\u552F\u4E00\u7D05 EMA50\uFF0C\u81EA\u4E0A\u800C\u4E0B\u5B8C\u6210\u904E\u6FFE\u3002",
      diagrams: [
        { id: "rev_tf_4", label: "REV-01 \u56DB\u5206\u5C4F" },
        { id: setupId, label: overviewDiagLabel }
      ],
      watch: [
        "\u5168\u7A0B\u53EA\u4F7F\u7528\u7D05\u8272 EMA50 \u4F5C\u70BA\u52D5\u80FD\u56DE\u6D41\u4E3B\u8EF8\uFF08\u4E0D\u7528\u85CD EMA20\uFF09",
        "\u5148\u78BA\u8A8D 1D \u7A7A\u9593\u8207\u7981\u78B0\u6628\u9AD8\u4F4E\uFF0C\u518D\u5C0D\u9F4A 1H/4H \u56DE\u8ABF\u578B\u614B"
      ],
      action: [
        "\u65BC 1D \u6A19\u8A18 PDH/PDL \u7D05\u7DDA\u8207\u524D\u65B9\u7B2C\u4E00\u969C\u7919\u8DDD\u96E2",
        "4H/1H \u5230\u4F4D\u4E26\u51FA\u73FE\u715E\u8ECA\u529B\u7AED\u5F8C\uFF0C\u5207\u5165 5M \u7B49\u5F85\u53CD\u8F49 BOS"
      ],
      veto: [
        "\u5927\u6642\u6846\u5C1A\u672A\u6536\u51FA\u715E\u8ECA\u529B\u7AED\u524D\uFF0C\u56B4\u7981\u5DE6\u5074\u63D0\u524D\u639B\u55AE\u63A5\u5200",
        "\u539F\u7B2C\u4E09\u62DB\uFF08\u7121\u529B\u7AED\u88F8 K\uFF09\u5DF2\u6C38\u4E45\u6DD8\u6C70\uFF08\u52DD\u7387 38%\uFF09\uFF0C\u4E0D\u5F97\u4F7F\u7528"
      ]
    },
    {
      id: "1d",
      common: true,
      pill: "1D \u5B9A\u52E2",
      tfTag: "1D",
      headline: "1D \u5B9A\u52E2\uFF1A\u7D14\u5F37\u52D5\u80FD K \u6536\u6975\u7AEF\u524D 1/3\uFF0C\u524D\u65B9\u6DE8\u7A7A\u9593\u5145\u8DB3",
      summary: "\u8996\u89BA\u4E09\u5206\u6CD5\u78BA\u8A8D\u65E5\u7DDA\u55AE\u908A\u52D5\u80FD\u63A8\u96E2\u7D05 EMA50\uFF0C\u4E14\u524D\u65B9\u7121\u7DCA\u8CBC\u969C\u7919\u963B\u64CB\u3002",
      diagrams: [
        { id: "rev_1d_bias", label: "REV-01 \u65E5\u7DDA\u504F\u5411\u8207\u7D50\u69CB" },
        { id: "rev_1d_rr", label: "REV-02 \u4EE5\u7D42\u70BA\u59CB\u8207\u7A7A\u9593" }
      ],
      watch: [
        "\u57FA\u6E96 K \u7DDA\u5BE6\u9AD4\u98FD\u6EFF\uFF0C\u6536\u76E4\u843D\u5728\u6975\u7AEF\u524D 1/3",
        "\u50F9\u683C\u56DE\u8ABF\u6642\uFF0C\u672A\u66FE\u89F8\u53CA\u6628\u65E5\u9AD8\u9EDE\uFF08\u591A\uFF09\uFF0F\u4F4E\u9EDE\uFF08\u7A7A\uFF09"
      ],
      action: [
        "\u756B\u51FA PDH / PDL \u7981\u78B0\u7DDA\uFF0C\u78BA\u8A8D \u2265 1:1~1:1.2 \u6DE8\u7A7A\u9593"
      ],
      veto: [
        "\u65E5\u7DDA\u5448\u5341\u5B57\u661F\u9707\u76EA\u6216\u56DE\u8ABF\u5DF2\u5148\u78B0\u89F8 PDH / PDL"
      ]
    },
    {
      id: "1h",
      pill: "1H \u56DE\u8ABF",
      tfTag: "1H",
      headline: "1H \u56DE\u8ABF\uFF1A0721 \u65B0\u898F \u2014 \u6162\u901F\u7E2E\u91CF\u8CBC\u7D05 EMA50 \u4E14\u4E0D\u78B0\u6628\u9AD8\u4F4E",
      summary: "1H \u7DE9\u6B65\u968E\u68AF\u5F0F\u56DE\u8ABF\u4EE3\u8868\u539F\u8DA8\u52E2\u7A69\u5065\uFF1B\u82E5\u6025\u6BBA V \u53CD\u7121\u6E1B\u901F\u5247\u76F4\u63A5\u5426\u6C7A\u3002",
      diagrams: [{ id: "rev_1h", label: "REV-03 1H \u56DE\u8ABF" }],
      watch: [
        "1H \u7DE9\u5761\u968E\u68AF\u56DE\u8ABF\u8CBC\u8FD1\u7D05 EMA50\uFF0C\u672A\u8DCC\u7834\uFF0F\u7A81\u7834 1D \u8D77\u6F32\u8D77\u8DCC\u9EDE",
        "\u56B4\u683C\u9075\u5B88 0721 \u65B0\u898F\uFF1A\u56DE\u8ABF\u904E\u7A0B\u4E0D\u78B0\u6628\u65E5\u9AD8\u4F4E\u4F4D"
      ],
      action: [
        "\u89C0\u5BDF 1H \u8CBC\u7DDA\u5F8C\u662F\u5426\u51FA\u73FE\u9577\u5F71\u7DDA\uFF0F\u541E\u566C\u6E1B\u901F\u8A0A\u865F"
      ],
      veto: [
        "1H \u9023\u7E8C\u5927\u5BE6\u9AD4\u6025\u6BBA\u8CAB\u7A7F\u7D05 EMA50 \u4E14\u7121\u715E\u8ECA\u8DE1\u8C61"
      ]
    },
    {
      id: "4h",
      pill: "4H \u5B9A\u62DB",
      tfTag: "4H",
      headline: `4H \u5B9A\u62DB\uFF08${setupName}\uFF09\uFF1A\u715E\u8ECA\u529B\u7AED\u78BA\u8A8D\uFF08\u758A\u52A0\u672A\u6E2C OB \u66F4\u4F73\uFF09`,
      summary: d4Summary,
      diagrams: [
        { id: "rev_4h", label: "REV-04 \u715E\u8ECA\u529B\u7AED" },
        { id: setupId, label: setupName },
        { id: "rev_sub_ban", label: "REV-09 \u6DD8\u6C70\u8B66\u793A" }
      ],
      watch: [
        ...d4Watch,
        "4H\uFF081~2 \u6839\uFF09\u51FA\u73FE\u9577\u5F71\u7DDA\u3001\u91D8\u5F62\u6216\u541E\u566C K \u715E\u8ECA\u529B\u7AED\uFF08\u758A\u52A0\u672A\u6E2C OB \u70BA\u8CEA\u91CF\u52A0\u5206\uFF09"
      ],
      action: [
        "\u78BA\u8A8D 4H \u6536\u76E4\u5B8C\u6210\u715E\u8ECA\u529B\u7AED\u5F8C\uFF0C\u6A19\u8A18 OB\uFF0F\u95DC\u9375\u5340\u9593\uFF0C\u5207\u63DB\u81F3 5M"
      ],
      veto: [
        "\u672A\u898B\u529B\u7AED\u524D\u4E0D\u639B\u55AE\uFF1B\u539F\u7B2C\u4E09\u62DB\u5DF2\u6C38\u4E45\u6DD8\u6C70\uFF0C\u7D55\u4E0D\u786C\u505A"
      ]
    },
    {
      id: "5m",
      common: true,
      pill: "5M \u9032\u5834",
      tfTag: "5M / 3M",
      headline: "5M \u9032\u5834\uFF1A\u7B49 BOS \u7834\u58DE\u7D50\u69CB\uFF0C\u56DE\u8ABF\u672A\u6E2C OB\uFF08\u53EF\u5207 3M\uFF09\uFF0FOTE \u2265 1:3R",
      summary: "\u53EA\u5728\u53F3\u5074 BOS \u78BA\u8A8D\u5F8C\u639B\u9650\u50F9\u55AE\u65BC\u672A\u6E2C OB \u6216 OTE 61.8%\u201379%\uFF0C\u78BA\u4FDD\u6B62\u640D\u5C0F\u3001\u76EE\u6A19\u9054 1:3R\u3002",
      diagrams: [
        { id: "rev_5m_entry", label: "REV-05 5M \u7834\u4F4D\u9032\u5834\u9435\u5F8B" },
        { id: "rev_5m_bonus", label: "REV-06 \u9AD8\u52DD\u7387\u52A0\u5206\u6FFE\u7DB2" },
        { id: "rev_5m_risk", label: "REV-07 0.5R \u780D\u534A\u8207\u9632\u79A6" },
        { id: "rev_5m_trail", label: "REV-08 \u79FB\u52D5\u6B62\u640D\u6700\u5927\u5316" }
      ],
      watch: [
        "5M \u51FA\u73FE\u660E\u78BA\u53CD\u65B9\u5411 BOS \u7D50\u69CB\u7834\u58DE",
        "\u56DE\u8ABF\u5340\u9593\u4FDD\u7559\u4E7E\u6DE8\u672A\u6E2C OB\uFF08\u5FC5\u8981\u6642\u5207 3M \u7CBE\u6E96\u5316\uFF09\u8207 OTE 61.8%\u201379%",
        "\u52A0\u5206\u9805\uFF1A\u5148\u898B 4H/1H \u9577\u5F71\u7DDA\u6216\u541E\u566C\uFF0C\u6709\u4E9E\u76E4\u5047\u7A81\u7834\u70BA\u9AD8\u52DD\u7387\u52A0\u5206\uFF0C\u7121\u4ECD\u5E38\u898F\u505A"
      ],
      action: [
        "\u65BC OB \u908A\u7DE3\u6216 OTE \u639B Limit \u55AE\uFF0C\u6B62\u640D\u7F6E\u65BC\u7D50\u69CB\u6975\u7AEF\u5916\u5074\uFF08-1R\uFF09",
        "\u9032\u5834\u5F8C\uFF1A+0.8~1.0R \u780D\u534A\u81F3 -0.5R\uFF0C\u9996\u500B Pivot \u63A8 BE\uFF0C\u6CBF 1H EMA50 \u79FB\u640D\uFF08\u8A73\u898B\u300C\u5728\u9014\u98A8\u63A7\u300D\uFF09"
      ],
      veto: [
        "\u672A\u51FA BOS \u524D\u6436\u5148\u5E02\u50F9\u8FFD\u9032\uFF0C\u6216 1:3R \u76EE\u6A19\u649E\u4E0A\u5927\u7D50\u69CB\u969C\u7919"
      ]
    },
    {
      id: "risk",
      pill: "\u5728\u9014\u98A8\u63A7",
      tfTag: "\u98A8\u63A7\u7BA1\u7406",
      headline: "\u5728\u9014\u98A8\u63A7\uFF1A+0.8~1.0R \u780D\u534A\u81F3 -0.5R \u2192 \u9996 Pivot \u63A8 BE \u2192 8H \u6642\u9593\u6B62\u640D",
      summary: "\u98A8\u96AA\u5148\u780D\u534A\u518D\u4FDD\u672C\uFF0C\u914D\u5408 1H EMA50 \u4E09\u968E\u8FFD\u8E64\uFF1B\u82E5\u6A6B\u76E4 8 \u5C0F\u6642\u7121\u52D5\u80FD\u5247\u4E3B\u52D5\u96E2\u5834\u3002",
      diagrams: [
        { id: "rev_tl_be", label: "REV-11 \u780D\u534A-0.5R" },
        { id: "rev_tl_trail", label: "REV-12 BE\u8207\u79FB\u52D5\u6B62\u640D" },
        { id: "rev_tl_time_exit", label: "REV-13 8H\u6642\u9593\u96E2\u5834" }
      ],
      watch: [
        "\u6D6E\u76C8\u9054 +0.8R ~ +1.0R\uFF08\u812B\u96E2\u6210\u672C\u5340\uFF09",
        "\u9996\u500B 5M Pivot \u6210\u7ACB\uFF1B\u6216\u6301\u5009\u8D85\u904E 8 \u5C0F\u6642\u4ECD\u5728\u6A6B\u76E4\u7121\u52D5\u80FD"
      ],
      action: [
        "+0.8~1.0R \u62C9\u8FD1\u6B62\u640D\u81F3 -0.5R\uFF08\u5009\u4F4D\u4E0D\u8B8A\u3001\u98A8\u96AA\u780D\u534A\uFF09",
        "\u9996\u500B Pivot \u63A8 BE\uFF08\u4FDD\u672C\uFF09\u4E26\u4F9D 1H EMA50 \u8FFD\u8E64\u81F3 1:3R\uFF1B\u6A6B\u76E4\u903E 8 \u5C0F\u6642\u4E3B\u52D5\u5E73\u5009"
      ],
      veto: [
        "\u672A\u9054 +0.8R \u5C31\u6025\u8457\u63A8 BE \u88AB\u6D17\u76E4\u6383\u51FA\uFF0C\u6216\u63D0\u65E9\u5206\u6279\u6E1B\u5009\u7834\u58DE 1:3R \u671F\u671B\u503C"
      ]
    }
  ];
}
var STEPPER_PLAYBOOKS = [
  // =========================================================================
  // 軌 A：動能回流 (REV-01 .. REV-13)
  // =========================================================================
  {
    id: "rev_new1",
    trackId: "reversion",
    commonKey: "rev_common",
    trackLabel: "\u{1F30A} \u8ECC A\uFF5C\u52D5\u80FD\u56DE\u6D41",
    tabLabel: "\u{1F30A}\u52D5\u80FD\u56DE\u6D41.1\uFF5C\u96D9\u6642\u6846\u5171\u632F",
    badge: "\u52DD\u7387\u6700\u9AD8",
    stages: buildReversionStages(
      "rev_sub_1",
      "\u65B0\u7B2C\u4E00\u62DB",
      "1H \u8207 4H \u540C\u6642\u56DE\u8ABF\u8CBC\u8FD1\u7D05 EMA50\uFF0C\u96D9\u6642\u6846\u5171\u632F\u52DD\u7387\u6700\u9AD8",
      "REV-06 \u65B0\u7B2C\u4E00\u62DB",
      ["1H \u8207 4H \u540C\u6B65\u56DE\u8ABF\u8CBC\u8FD1\u7D05 EMA50\uFF0C\u5F62\u6210\u6642\u9593\u8207\u7A7A\u9593\u96D9\u91CD\u5171\u632F"],
      "1H \u8207 4H \u96D9\u78B0\u7D05 EMA50 \u4E26\u51FA\u73FE\u715E\u8ECA\u529B\u7AED\uFF0C\u662F\u52D5\u80FD\u56DE\u6D41\u6700\u512A\u5148\u57F7\u884C\u7684\u6A19\u6E96\u578B\u614B\u3002"
    )
  },
  {
    id: "rev_new2",
    trackId: "reversion",
    commonKey: "rev_common",
    trackLabel: "\u{1F30A} \u8ECC A\uFF5C\u52D5\u80FD\u56DE\u6D41",
    tabLabel: "\u{1F30A}\u52D5\u80FD\u56DE\u6D41.2\uFF5C\u9806\u52E2\u5074\u672A\u78B0\u7DDA",
    badge: "\u5F37\u52E2\u9AD8\u8CEA",
    stages: buildReversionStages(
      "rev_sub_2",
      "\u65B0\u7B2C\u4E8C\u62DB",
      "1H \u56DE\u8ABF EMA50\u30014H \u7DAD\u6301\u5728\u9806\u52E2\u5074\u672A\u78B0\u7DDA\u5373\u715E\u8ECA\u529B\u7AED",
      "REV-07 \u65B0\u7B2C\u4E8C\u62DB",
      ["1H \u56DE\u8ABF\u8CBC\u8FD1\u7D05 EMA50\uFF0C4H \u4F4D\u65BC\u7D05 EMA50 \u9806\u52E2\u5074\uFF08\u4E0D\u786C\u7B49\u78B0\u7DDA\uFF09"],
      "\u5F37\u52E2\u8DA8\u52E2\u5E38\u4E0D\u7D66 4H \u78B0\u7DDA\u6A5F\u6703\uFF1B\u53EA\u8981 4H \u5728\u9806\u52E2\u5074\u63D0\u524D\u715E\u8ECA\u529B\u7AED\uFF0B1H \u8CBC\u7DDA\u5373\u53EF\u5207\u5165\u3002"
    )
  },
  {
    id: "rev_new3",
    trackId: "reversion",
    commonKey: "rev_common",
    trackLabel: "\u{1F30A} \u8ECC A\uFF5C\u52D5\u80FD\u56DE\u6D41",
    tabLabel: "\u{1F30A}\u52D5\u80FD\u56DE\u6D41.3\uFF5C\u55AE\u6642\u6846\u53CD\u5074",
    badge: "\u56B4\u63A7\u7A7A\u9593",
    stages: buildReversionStages(
      "rev_sub_3",
      "\u65B0\u7B2C\u4E09\u62DB",
      "1H \u56DE\u8ABF EMA50\u30014H \u5728\u53CD\u5074\uFF08\u504F\u9006\u52E2\uFF09\uFF0C\u9700\u56B4\u683C\u7BE9\u9078 1D \u7A7A\u9593",
      "REV-08 \u65B0\u7B2C\u4E09\u62DB",
      ["1H \u56DE\u8ABF\u8CBC\u8FD1\u7D05 EMA50 \u715E\u8ECA\u529B\u7AED\uFF0C4H \u8655\u65BC\u53CD\u5074\uFF08\u9700\u66F4\u56B4\u683C\u6AA2\u8996 1D \u6DE8\u7A7A\u9593\uFF09"],
      "\u5C11\u4E86 4H \u9806\u52E2\u4FDD\u8B77\uFF0C\u5FC5\u9808\u78BA\u8A8D 1D \u52D5\u80FD\u8207\u524D\u65B9\u6DE8\u7A7A\u9593\u6975\u5EA6\u958B\u95CA\u4E14 1H \u529B\u7AED\u8A0A\u865F\u5920\u4E7E\u6DE8\u3002"
    )
  },
  // =========================================================================
  // 軌 B：動能壓縮破位 (BRK-01 .. BRK-15)
  // =========================================================================
  {
    id: "sq_main",
    trackId: "squeeze",
    trackLabel: "\u26A1 \u8ECC B\uFF5C\u58D3\u7E2E\u7834\u4F4D",
    tabLabel: "\u26A1\u52D5\u80FD\u58D3\u7E2E\u7834\u4F4D",
    badge: "1:4 \u6590\u6CE2\u9396\u5229",
    stages: [
      {
        id: "result",
        pill: "\u6210\u679C",
        tfTag: "4R \u9589\u74B0",
        headline: "\u58D3\u7E2E\u7834\u4F4D\u6210\u679C\uFF1A\u6293\u6E96 0721 \u5408\u6CD5\u7834\u4F4D\u8DEF\u5F91\uFF0C\u9396\u5B9A 4R \u6590\u6CE2\u76EE\u6A19",
        summary: "\u6DB5\u84CB\u300C\u2460 \u5167\u7E2E\u76F4\u7834\u6628\u9AD8\u4F4E\u300D\u300C\u2461 \u5916\u5074\u4E8C\u6B21\u58D3\u7E2E\u300D\u300C\u2462 \u5047\u7834\u56DE\u5167\u53CD\u8F49\u300D\u8207\u300C\u9006\u5927\u6846\u77ED\u6253\u300D\uFF0C\u4EE5 4R \u70BA\u7D42\u6975\u9396\u5229\u76EE\u6A19\u3002",
        diagrams: [
          { id: "sq_sub_1", label: "BRK-07 \u2460\u5167\u7E2E\u76F4\u7834" },
          { id: "sq_sub_2", label: "BRK-08 \u2461\u4E8C\u6B21\u58D3\u7E2E" },
          { id: "sq_sub_3", label: "BRK-09 \u2462\u5047\u7834\u53CD\u8F49" },
          { id: "sq_sub_4", label: "BRK-10 \u9006\u5927\u6846\u77ED\u6253" }
        ],
        watch: [
          "15\uFF5E100 \u6839\u7A84\u5E45\u7BB1\u9AD4\u6536\u6582\uFF0C8/21 EMA \u9806\u5411\u6392\u5217\u84C4\u52E2",
          "\u78BA\u8A8D\u5C6C\u65BC 0721 \u4E09\u5927\u5408\u6CD5\u7834\u4F4D\u8DEF\u5F91\u4E4B\u4E00\uFF08\u6216\u9006\u5927\u6846\u77ED\u6253\u81F3 OB\uFF09"
        ],
        action: [
          "\u7834\u4F4D K \u6495\u88C2\u6700\u9577\u5F71\u7DDA\u4E26\u6536\u76E4\u65BC\u5916\u5074\u5F8C\uFF0C\u639B Limit \u55AE\u9032\u5834",
          "+1.2R \u63A8\u81F3\u96F6\u98A8\u96AA\u4FDD\u672C\uFF0C4R \u6590\u6CE2\u5206\u6BB5\u9396\u5229"
        ],
        veto: [
          "\u7D14\u5167\u90E8\u9707\u76EA\u672A\u7834\u95DC\u9375\u908A\u754C\uFF08BRK-11\uFF1A100% \u8DF3\u904E\uFF09",
          "\u91CD\u5927\u6578\u64DA\u516C\u5E03\u524D\u6216\u7DCA\u8CBC 4H 200SMA \u969C\u7919\u4F4D"
        ]
      },
      {
        id: "overview",
        pill: "\u6642\u6846\u8207\u8DEF\u5F91",
        tfTag: "5 \u6642\u6846\u806F\u52D5",
        headline: "\u7E3D\u89BD\uFF1A5M / 15M \u8D77\u6B65 5 \u6642\u6846\u5206\u5DE5 \uFF0B 0721 \u4E09\u5927\u5408\u6CD5\u8DEF\u5F91",
        summary: "\u719F\u7DF4\u8005\u53EF\u7528 5M \u8D77\u6B65\u3001\u65B0\u624B\u63A8\u85A6 15M \u8D77\u6B65\uFF1B\u6240\u6709\u9032\u5834\u5FC5\u9808\u5C0D\u4E0A 0721 \u4E09\u5927\u5408\u6CD5\u7834\u4F4D\u8DEF\u5F91\u3002",
        diagrams: [
          { id: "sq_tf_5m", label: "BRK-01 5M\u8D77\u6B65" },
          { id: "sq_tf_15m", label: "BRK-02 15M\u8D77\u6B65" },
          { id: "sq_path", label: "BRK-03 \u5408\u6CD5\u8DEF\u5F91" }
        ],
        watch: [
          "\u7531\u4E0B\u800C\u4E0A 5 \u6642\u6846\u806F\u52D5\u78BA\u8A8D\u5927\u6846\u6C92\u6709\u7DCA\u8CBC\u9006\u5411\u969C\u7919",
          "\u660E\u78BA\u5C0D\u9F4A\u8DEF\u5F91 \u2460 \u5167\u7E2E\u76F4\u7834\u3001\u2461 \u4E8C\u6B21\u58D3\u7E2E\u3001\u6216 \u2462 \u5047\u7834\u53CD\u8F49"
        ],
        action: [
          "\u4F9D\u81EA\u8EAB\u7BC0\u594F\u9078\u64C7 5M \u6216 15M \u4F5C\u70BA\u7BB1\u9AD4\u57F7\u884C\u57FA\u6E96\u6642\u6846"
        ],
        veto: [
          "\u627E\u4E0D\u5230\u660E\u78BA\u6B78\u5C6C\u8DEF\u5F91\u5C31\u6191\u611F\u89BA\u8FFD\u7A81\u7834"
        ]
      },
      {
        id: "5m",
        pill: "5M \u8D77\u6B65",
        tfTag: "5M \u8D77\u6B65",
        headline: "5M \u8D77\u6B65\uFF1A\u7531\u4E0B\u800C\u4E0A\u627E\u7A84\u7BB1\uFF0C+1.2R \u6E1B\u5009\u5F8C\u4F9D 4R \u6590\u6CE2\u9396\u5229",
        summary: "5M \u627E\u7A84\u7BB1\u3001\u5927\u6846\u9A57\u8B49\u518D\u5B9A\u969C\u7919\uFF1B\u89F8 +1.2R \u5148\u6E1B\u5009\u3002",
        diagrams: [
          { id: "sq_5m_main", label: "BRK-01 5M \u8D77\u6B65\u7531\u4E0B\u800C\u4E0A" },
          { id: "sq_mgmt", label: "BRK-02 1.2R \u6E1B\u5009\u8207\u56DB\u968E\u9396\u5229" }
        ],
        watch: [
          "5M \u627E 15\uFF5E100 \u6839\u7A84\u7BB1\uFF0C15M/1H \u9A57 8/21 EMA \u9806\u6392\u4E14\u8CBC 8EMA",
          "4H/1D \u78BA\u8A8D\u6B62\u76C8\u7A7A\u9593\u8207\u524D\u65B9\u969C\u7919"
        ],
        action: [
          "\u89F8 +1.2R \u5148\u5E73 25% \u4E26\u79FB\u640D\u9396 +0.3R",
          "4R \u6590\u6CE2\u9396 75%\uFF0C\u5927\u8D77\u98DB\u6539\u8DDF M15 EMA21"
        ],
        veto: [
          "5M \u77ED\u7DDA\u56B4\u7981\u904E\u591C\uFF1B98% \u4EBA\u7981\u7528 1M\uFF0C\u5FC5\u8207\u52D5\u80FD\u56DE\u6D41\u7368\u7ACB\u5E33\u6236"
        ]
      },
      {
        id: "box",
        pill: "\u7A84\u7BB1\u8B58\u5225",
        tfTag: "\u7BB1\u9AD4\u6536\u6582",
        headline: "\u7BB1\u9AD4\u8B58\u5225\uFF1A15\uFF5E100 \u6839 K \u7DDA\u7A84\u7BB1\u6536\u6582 \uFF0B 8/21 EMA \u9806\u6392",
        summary: "\u7A84\u7BB1\u7D2F\u7A4D\u6642\u9593\u5920\u9577\uFF0815~100 \u6839\uFF09\u4E14 8/21 EMA \u5448\u9806\u52E2\u8CBC\u5408\u6392\u5217\uFF0C\u7834\u4F4D\u624D\u5177\u7206\u767C\u529B\u3002",
        diagrams: [{ id: "sq_box", label: "BRK-04 \u7A84\u7BB1+EMA" }],
        watch: [
          "\u7BB1\u9AD4\u6CE2\u52D5\u9010\u6B65\u6536\u7A84\uFF0CK \u7DDA\u6578\u91CF\u843D\u5728 15\uFF5E100 \u6839\u5340\u9593",
          "8/21 EMA \u7DCA\u8CBC\u7BB1\u9AD4\u4E26\u5448\u9806\u5411\u64F4\u6563\u6E96\u5099"
        ],
        action: [
          "\u7CBE\u6E96\u756B\u51FA\u7BB1\u9AD4\u4E0A\u4E0B\u6CBF\u8207\u6700\u9577\u5F71\u7DDA\u908A\u754C\uFF0C\u7B49\u5F85\u6536\u76E4\u7A81\u7834"
        ],
        veto: [
          "\u7BB1\u9AD4\u904E\u5BEC\u6216 K \u7DDA\u6578\u4E0D\u8DB3 15 \u6839\u7684\u5047\u6536\u6582"
        ]
      },
      {
        id: "entry",
        pill: "\u7834\u4F4D\u639B\u55AE",
        tfTag: "\u89F8\u767C\u57F7\u884C",
        headline: "\u7834\u4F4D\u639B\u55AE\uFF1A\u6495\u88C2\u6700\u9577\u5F71\u7DDA\u6536\u76E4 \u2192 \u639B Limit \uFF0B 2K / 1:1.2 \u64A4\u55AE\u9435\u5F8B",
        summary: "\u5FC5\u9808\u6536\u76E4\u6495\u88C2\u7BB1\u9AD4\u6700\u9577\u5F71\u7DDA\u624D\u639B Limit \u55AE\uFF1B\u82E5 2 \u6839 K \u6C92\u6210\u4EA4\u6216\u5148\u8DD1\u51FA 1:1.2 \u7ACB\u523B\u64A4\u55AE\u3002",
        diagrams: [
          { id: "sq_brk", label: "BRK-05 \u6495\u88C2+Limit" },
          { id: "sq_tl_limit", label: "BRK-12 2K\u64A4\u55AE\u9435\u5F8B" }
        ],
        watch: [
          "\u7834\u4F4D K \u6536\u76E4\u5BE6\u9AD4\u660E\u78BA\u7AD9\u4E0A\uFF0F\u8DCC\u7834\u7BB1\u9AD4\u6700\u9577\u5F71\u7DDA\u6975\u7AEF",
          "\u639B Limit \u55AE\u5F8C\u8A08\u7B97\u5F8C\u7E8C 2 \u6839 K \u7DDA\u53CD\u61C9\u8207\u904B\u884C\u8DDD\u96E2"
        ],
        action: [
          "\u6536\u76E4\u78BA\u8A8D\u5F8C\u7ACB\u5373\u65BC\u56DE\u6E2C\u4F4D\u7F6E\u639B Limit \u55AE",
          "\u8D85\u904E 2 \u6839 K \u7DDA\u672A\u6210\u4EA4\u6216\u50F9\u683C\u5DF2\u5148\u5954\u51FA 1:1.2\uFF0C\u679C\u65B7\u64A4\u55AE\u4E0D\u8FFD"
        ],
        veto: [
          "\u76E4\u4E2D\u672A\u6536\u76E4\u5C31\u6436\u5148\u5E02\u50F9\u8FFD\u55AE\uFF0C\u6216\u64A4\u55AE\u9435\u5F8B\u89F8\u767C\u5F8C\u786C\u8FFD"
        ]
      },
      {
        id: "veto",
        pill: "\u969C\u7919\u8207\u7981\u505A",
        tfTag: "\u7D05\u7DDA\u6FFE\u7DB2",
        headline: "\u969C\u7919\u8207\u7981\u505A\uFF1A\u6578\u64DA\u907F\u96F7\u3001\u907F\u958B 4H 200SMA\u3001\u7D14\u5167\u90E8\u9707\u76EA 100% \u8DF3\u904E",
        summary: "\u7834\u4F4D\u6700\u6015\u649E\u7246\u8207\u6D88\u606F\u9762\u6383\u76E4\uFF0C4H 200SMA \u8207\u7D14\u5167\u90E8\u9707\u76EA\u662F\u7D55\u5C0D\u7981\u5340\u3002",
        diagrams: [
          { id: "sq_obs", label: "BRK-06 \u969C\u7919\u907F\u96F7" },
          { id: "sq_sub_ban", label: "BRK-11 \u5167\u90E8\u9707\u76EA\u7981\u505A" }
        ],
        watch: [
          "\u524D\u65B9\u662F\u5426\u6709 4H 200SMA \u7DCA\u8CBC\u963B\u64CB\u7834\u4F4D\u7A7A\u9593",
          "\u662F\u5426\u8655\u65BC\u6628\u65E5\u9AD8\u4F4E\u9EDE\u7D14\u5167\u90E8\u4F86\u56DE\u9707\u76EA\uFF08\u7121\u5BE6\u8CEA\u7834\u4F4D\uFF09"
        ],
        action: [
          "\u9AD8\u885D\u64CA\u6578\u64DA\u524D\u7A7A\u5009\u89C0\u671B\uFF0C\u907F\u958B\u96D9\u5411\u6D41\u52D5\u6027\u6383\u76E4"
        ],
        veto: [
          "\u7D14\u5167\u90E8\u9707\u76EA\u7121\u689D\u4EF6\u8DF3\u904E\uFF08100% \u4E0D\u505A\uFF09"
        ]
      },
      {
        id: "risk",
        pill: "\u4FDD\u672C\u8207\u9396\u5229",
        tfTag: "\u5728\u9014\u98A8\u63A7",
        headline: "\u4FDD\u672C\u9396\u5229\uFF1A+1.2R \u63A8\u96F6\u98A8\u96AA\u9EDE \u2192 4R \u6590\u6CE2\u5206\u6BB5\u9396\u5229\u8207\u56DB\u5927\u4E3B\u89C0\u8655\u7F6E",
        summary: "\u7A81\u7834\u55AE\u7BC0\u594F\u6975\u5FEB\uFF0C+1.2R \u5373\u9396\u5B9A\u96F6\u98A8\u96AA\uFF0C\u4E26\u4F9D 4R \u6590\u6CE2\u7D50\u69CB\u5206\u6BB5\u514C\u73FE\u5229\u6F64\u3002",
        diagrams: [
          { id: "sq_tl_be", label: "BRK-13 +1.2R\u4FDD\u672C" },
          { id: "sq_tl_4r", label: "BRK-14 4R\u5206\u6BB5\u9396\u5229" }
        ],
        watch: [
          "\u7834\u4F4D\u5F8C\u9806\u5229\u63A8\u9032\u81F3 +1.2R \u96F6\u98A8\u96AA\u81E8\u754C\u9EDE",
          "\u89C0\u5BDF 4R \u6590\u6CE2\u76EE\u6A19\u4F4D\u8207\u6CBF\u9014\u52D5\u80FD\u8870\u6E1B\u8A0A\u865F"
        ],
        action: [
          "+1.2R \u7ACB\u5373\u63A8 BE \u9396\u6B7B\u96F6\u98A8\u96AA",
          "\u4F9D 4R \u6590\u6CE2\u5206\u6BB5\u9396\u5229\uFF0C\u9047\u56DB\u5927\u4E3B\u89C0\u64A4\u9000\u8A0A\u865F\u679C\u65B7\u6E1B\u5009\uFF0F\u96E2\u5834"
        ],
        veto: [
          "\u5DF2\u7D93\u904E +1.2R \u537B\u672A\u4FDD\u8B77\u5C0E\u81F4\u539F\u672C\u7372\u5229\u55AE\u6253\u56DE\u6B62\u640D"
        ]
      },
      {
        id: "rules",
        pill: "\u5E33\u6236\u9435\u5F8B",
        tfTag: "\u505C\u76E4\u8207\u5206\u5E33",
        headline: "\u7D00\u5F8B\u7D05\u7DDA\uFF1A\u4E0D\u904E\u591C\u3001\u505C\u76E4\u7194\u65B7\u8207\u7368\u7ACB\u5206\u5E33\u7BA1\u7406",
        summary: "\u58D3\u7E2E\u7834\u4F4D\u5C6C\u9AD8\u7206\u767C\u65E5\u5167\u7B56\u7565\uFF0C\u5FC5\u9808\u56B4\u5B88\u4E0D\u904E\u591C\u8207\u7368\u7ACB\u5206\u5E33\u98A8\u63A7\uFF0C\u7D55\u4E0D\u6DF7\u5E33\u625B\u55AE\u3002",
        diagrams: [{ id: "sq_tl_rule", label: "BRK-15 \u5206\u5E33\u8207\u7194\u65B7" }],
        watch: [
          "\u63A5\u8FD1\u6536\u76E4\uFF0F\u63DB\u65E5\u7DDA\u52D5\u80FD\u505C\u6EEF\uFF0C\u6216\u55AE\u65E5\u89F8\u53CA\u9023\u8667\u7194\u65B7\u7DDA"
        ],
        action: [
          "\u56B4\u683C\u57F7\u884C\u65E5\u5167\u4E0D\u904E\u591C\uFF0C\u89F8\u767C\u505C\u76E4\u7DDA\u7ACB\u523B\u95DC\u8EDF\u9AD4\u96E2\u5834",
          "\u8207\u52D5\u80FD\u56DE\u6D41\u5E33\u6236\u7368\u7ACB\u5206\u5E33\uFF0C\u907F\u514D\u5FC3\u7406\u8207\u6DE8\u503C\u4E92\u76F8\u5E72\u64FE"
        ],
        veto: [
          "\u8667\u640D\u55AE\u786C\u7559\u904E\u591C\u671F\u5F85\u5947\u8E5F\uFF0C\u6216\u8DE8\u7B56\u7565\u6DF7\u7528\u5009\u4F4D\u984D\u5EA6"
        ]
      }
    ]
  },
  // =========================================================================
  // 軌 C：流動性雙向系統 (LIQ-01 .. LIQ-15)
  // =========================================================================
  {
    id: "liq_main",
    trackId: "liquidity",
    trackLabel: "\u{1F4A7} \u8ECC C\uFF5C\u6D41\u52D5\u6027",
    tabLabel: "\u{1F4A7} \u6D41\u52D5\u6027\u96D9\u5411",
    badge: "\u5916\u5074\u6383\u8569 \u22651:2R",
    stages: [
      {
        id: "result",
        pill: "\u6210\u679C",
        tfTag: "\u22651:2R \u9589\u74B0",
        headline: "\u6D41\u52D5\u6027\u6210\u679C\uFF1A\u53EA\u5728\u5916\u5074\u505A\u9AD8\u76C8\u8667\u6BD4\u6383\u8569\uFF0F\u771F\u7834\u4F4D\uFF0C\u91CD\u5851\u6A5F\u7387\u5927\u8166",
        summary: "\u7D50\u5408 1D \u5916\u90E8\u5340\u9593\u8207 1H \u8A02\u55AE\u6D41\uFF0C\u5728\u5340\u9593\u5916\u5074\u6355\u6349 PO3/\u96D9\u6383/\u771F\u7834\u4F4D\uFF0C\u4E26\u56B4\u5B88\u6B62\u640D\u7559\u767D\u8207\u52D5\u614B\u4FDD\u672C\u3002",
        diagrams: [
          { id: "v7_sub_1", label: "LIQ-07 \u516D\u5927\u5FAE\u89C0" },
          { id: "v7_sub_2", label: "LIQ-08 \u771F\u7834\u4F4D" },
          { id: "v7_sub_3", label: "LIQ-09 1H\u7C21\u5316" },
          { id: "v7_sub_4", label: "LIQ-10 EMA\u52A0\u5009" }
        ],
        watch: [
          "1D \u5916\u90E8\u9AD8\u4F4E\u5340\u9593\u6E05\u695A\uFF0C\u50F9\u683C\u660E\u78BA\u4F86\u5230\u5340\u9593\u5916\u5074\u6D41\u52D5\u6027\u6C60",
          "\u51FA\u73FE\u53F3\u5074\u6383\u8569\u6536\u56DE\uFF08PO3/\u96D9\u6383\uFF09\u6216\u5927\u5BE6\u9AD4\u771F\u7834\u4F4D\u78BA\u8A8D"
        ],
        action: [
          "\u4EE5\u5916\u5074\u6B62\u640D\u53CD\u63A8\u5165\u5834\u9EDE\uFF0C\u78BA\u4FDD\u76C8\u8667\u6BD4 \u2265 1:2R",
          "\u4F9D\u52D5\u614B\u4FDD\u672C\uFF08BE\uFF09\u8207\u9047\u963B\u5206\u6279\u843D\u888B\u57F7\u884C\uFF0C\u500B\u4EBA\u5E33\u53EF\u63A1 10/20 EMA \u52A0\u5009"
        ],
        veto: [
          "\u5728\u4E2D\u8EF8\u5340\u9593\u4F86\u56DE\u5167\u8017\u3001\u6216\u50C5\u6191\u55AE\u4E00 PDH \u76F2\u76EE\u9006\u52E2\u6478\u9802"
        ]
      },
      {
        id: "overview",
        pill: "\u96D9\u6642\u6846\u7E3D\u89BD",
        tfTag: "\u6A19\u6E96 / \u65E5\u5167",
        headline: "\u7E3D\u89BD\uFF1A\u6A19\u6E96\u96D9\u6642\u6846\uFF08D1+1H\uFF09\u8207\u65E5\u5167\u7B49\u50F9\uFF084H+30M+5M\uFF09",
        summary: "\u5927\u67B6\u69CB\u770B 1D \u5340\u9593\u914D 1H Order Flow\uFF1B\u65E5\u5167\u9AD8\u983B\u53EF\u7B49\u50F9\u5207\u63DB\u81F3 4H \u5340\u9593\uFF0B30M \u8A02\u55AE\u6D41\uFF0B5M \u89F8\u767C\u3002",
        diagrams: [
          { id: "v7_tf_std", label: "LIQ-01 \u6A19\u6E96\u96D9\u6642\u6846" },
          { id: "v7_tf_intra", label: "LIQ-02 \u65E5\u5167\u7B49\u50F9" }
        ],
        watch: [
          "\u5148\u5B9A\u7FA9\u6E05\u695A\u672C\u7B46\u4EA4\u6613\u63A1\u7528\u300C\u6A19\u6E96\u96D9\u6642\u6846\u300D\u9084\u662F\u300C\u65E5\u5167\u7B49\u50F9\u300D"
        ],
        action: [
          "\u6A19\u6E96\u6D41\uFF1AD1 \u5283\u5B9A\u5916\u90E8\u5340\u9593 \u2192 1H \u8FFD\u8E64\u8A02\u55AE\u6D41\u65B9\u5411\u8207\u6D41\u52D5\u6027\u76EE\u6A19"
        ],
        veto: [
          "\u4EA4\u6613\u4E2D\u9014\u96A8\u610F\u5207\u63DB\u6642\u6846\u6A19\u6E96\uFF08\u4F8B\u5982 5M \u9032\u5834\u537B\u7528 1D \u625B\u55AE\uFF09"
        ]
      },
      {
        id: "range",
        pill: "\u5340\u9593\u5B9A\u4F4D",
        tfTag: "1D + 1H",
        headline: "\u5340\u9593\u5B9A\u4F4D\uFF1AD1 \u5916\u90E8\u9AD8\u4F4E\u5340\u9593 \uFF0B 1H Order Flow \u6307\u5411",
        summary: "\u78BA\u5B9A\u5E02\u5834\u6B63\u5728\u7375\u6BBA\u54EA\u4E00\u5074\u7684\u5916\u90E8\u6D41\u52D5\u6027\uFF0C\u4EE5\u53CA 1H \u8A02\u55AE\u6D41\u4E3B\u5C0E\u65B9\u5411\u3002",
        diagrams: [{ id: "v7_range", label: "LIQ-03 \u5340\u9593\u8207\u8A02\u55AE\u6D41" }],
        watch: [
          "1D \u660E\u986F\u5916\u90E8\u9AD8\u9EDE\uFF08BSL\uFF09\u8207\u5916\u90E8\u4F4E\u9EDE\uFF08SSL\uFF09\u908A\u754C",
          "1H Order Flow \u7D50\u69CB\u5EF6\u7E8C\u6216\u8F49\u6298\u610F\u5716"
        ],
        action: [
          "\u53EA\u6A19\u8A3B\u5340\u9593\u300C\u6700\u5916\u5074\u300D\u6D41\u52D5\u6027\u6C60\uFF0C\u8010\u5FC3\u7B49\u5F85\u50F9\u683C\u5230\u4F4D"
        ],
        veto: [
          "\u5340\u9593\u908A\u754C\u6A21\u7CCA\u3001\u9AD8\u4F4E\u9EDE\u91CD\u758A\u7121\u6CD5\u8FA8\u8B58\u5916\u90E8\u76EE\u6A19"
        ]
      },
      {
        id: "outer",
        pill: "\u5916\u5074\u9EC3\u91D1\u6CD5\u5247",
        tfTag: "\u7D55\u4E0D\u9032\u4E2D\u8EF8",
        headline: "\u5916\u5074\u6CD5\u5247\uFF1A\u53EA\u5728\u5340\u9593\u5916\u5074\u7375\u6BBA\u9032\u5834\uFF0C\u56B4\u7981\u4E2D\u8EF8\u5167\u8017\u8207\u55AE\u770B PDH",
        summary: "\u4E2D\u8EF8\u662F\u6563\u6236\u88AB\u96D9\u5DF4\u7684\u7D5E\u8089\u6A5F\uFF1B\u6D41\u52D5\u6027\u7CFB\u7D71 90% \u7684\u52DD\u7B97\u4F86\u81EA\u300C\u53EA\u505A\u5916\u5074\u300D\u3002",
        diagrams: [
          { id: "v7_outer", label: "LIQ-04 \u5916\u5074\u9EC3\u91D1\u6CD5\u5247" },
          { id: "v7_sub_ban", label: "LIQ-11 \u4E2D\u8EF8\u7981\u505A" }
        ],
        watch: [
          "\u50F9\u683C\u5FC5\u9808\u771F\u5BE6\u89F8\u53CA\u6216\u523A\u7A7F\u5916\u90E8\u6D41\u52D5\u6027\u908A\u754C"
        ],
        action: [
          "\u50F9\u683C\u9084\u5728\u5340\u9593 30%\u201370% \u4E2D\u8EF8\u5730\u5E36\u6642\uFF0C\u96D9\u624B\u96E2\u958B\u6ED1\u9F20\u7D14\u89C0\u5BDF"
        ],
        veto: [
          "\u5728\u4E2D\u8EF8\u731C\u65B9\u5411\u958B\u55AE\uFF0C\u6216\u53EA\u770B\u55AE\u4E00 PDH \u4E0D\u770B\u6574\u9AD4\u5340\u9593\u8A02\u55AE\u6D41\uFF08\u56B4\u7981\uFF09"
        ]
      },
      {
        id: "pattern",
        pill: "\u53F3\u5074\u578B\u614B",
        tfTag: "\u6383\u8569 / \u7834\u4F4D",
        headline: "\u53F3\u5074\u78BA\u8A8D\uFF1A\u6383\u8569\u6536\u56DE\uFF08PO3/\u96D9\u6383/1H\u7D93\u5178K\uFF09\u6216\u5927\u5BE6\u9AD4\u771F\u7834\u4F4D",
        summary: "\u4E0D\u505A\u5DE6\u5074\u76F2\u76EE\u731C\u9802\u5E95\uFF0C\u4E00\u5F8B\u7B49\u53F3\u5074\u51FA\u73FE\u6D41\u52D5\u6027\u6536\u56DE\u6216\u771F\u7834\u4F4D\u5BE6\u9AD4\u78BA\u8A8D\u3002",
        diagrams: [
          { id: "v7_pat", label: "LIQ-05 \u53F3\u5074\u78BA\u8A8D" },
          { id: "v7_sub_1", label: "LIQ-07 \u516D\u5927\u5FAE\u89C0" },
          { id: "v7_sub_2", label: "LIQ-08 \u771F\u7834\u4F4D" },
          { id: "v7_sub_3", label: "LIQ-09 1H\u7D93\u5178K" }
        ],
        watch: [
          "\u53CD\u8F49\u578B\uFF1A\u6383\u8569\u5916\u5074\u5F8C\u5FEB\u901F\u6536\u56DE\u5340\u9593\u5167\uFF08PO3 / \u96D9\u6383 / 1H \u541E\u566C\u9577\u5F71\uFF09",
          "\u5EF6\u7E8C\u578B\uFF1A\u5927\u5BE6\u9AD4\u5F37\u52D5\u80FD\u771F\u7834\u4F4D\u4E26\u7AD9\u7A69\u5916\u5074"
        ],
        action: [
          "\u4F9D\u6642\u9593\u8207\u5C08\u6CE8\u5EA6\u9078\u64C7 5M \u5FAE\u89C0\u5F62\u614B\u6216 1H \u7D93\u5178 K \u7C21\u5316\u9032\u5834"
        ],
        veto: [
          "\u5916\u5074\u5C1A\u672A\u51FA\u73FE\u6536\u56DE\u6216\u7AD9\u7A69\u8A0A\u865F\u5C31\u6436\u5148\u5DE6\u5074\u9006\u52E2\u6478\u9802\uFF0F\u6284\u5E95"
        ]
      },
      {
        id: "rr",
        pill: "\u6B62\u640D\u8207 RR",
        tfTag: "\u2265 1:2R \u53CD\u63A8",
        headline: "\u6B62\u640D\u8207 RR\uFF1A\u5916\u5074\u6B62\u640D\u7559\u767D\u9632\u7529\u5C3E\uFF0C\u53CD\u63A8\u5165\u5834\u78BA\u4FDD \u2265 1:2R",
        summary: "\u6B62\u640D\u5FC5\u9808\u653E\u5728\u6D41\u52D5\u6027\u6975\u7AEF\u5916\u5074\u4E26\u7559\u51FA\u9EDE\u5DEE\u7DE9\u885D\uFF1B\u82E5\u53CD\u63A8\u76C8\u8667\u6BD4\u4E0D\u5230 1:2R \u5247\u653E\u68C4\u3002",
        diagrams: [
          { id: "v7_rr", label: "LIQ-06 \u6B62\u640D\u53CD\u63A8RR" },
          { id: "v7_tl_rr", label: "LIQ-12 \u7559\u767D\u8207\u4E0D\u91CD\u9032" }
        ],
        watch: [
          "\u7D50\u69CB\u6B62\u640D\u8DDD\u96E2\u5C0D\u6BD4\u5340\u9593\u5C0D\u5074\u76EE\u6A19\uFF0C\u662F\u5426\u6EFF\u8DB3 \u2265 1:2R\uFF08\u5B89\u5168\u640D\u9580\u6ABB \u2265 1:1.3R\uFF09"
        ],
        action: [
          "\u6B62\u640D\u5916\u5074\u9069\u5EA6\u7559\u767D\u9632\u4E8C\u6B21\u7529\u5C3E\u6383\u640D",
          "\u82E5\u4E0D\u5E78\u88AB\u6383\u640D\uFF0C\u56B4\u683C\u57F7\u884C\u300C\u4E0D\u539F\u5730\u7ACB\u523B\u91CD\u9032\u300D\u51B7\u975C\u898F\u5247"
        ],
        veto: [
          "\u76C8\u8667\u6BD4\u4F4E\u65BC 1:2R \u4ECD\u786C\u505A\uFF0C\u6216\u88AB\u6383\u5F8C\u60C5\u7DD2\u5316\u539F\u5730\u52A0\u500D\u91CD\u9032"
        ]
      },
      {
        id: "manage",
        pill: "\u4FDD\u672C\u8207\u8A66\u7149",
        tfTag: "\u98A8\u63A7\u8207\u767E\u55AE",
        headline: "\u98A8\u63A7\u8207\u8A66\u7149\uFF1A\u52D5\u614B BE\uFF0B\u9047\u963B\u5206\u6279\u300110/20 EMA \u52A0\u5009\u3001\u767E\u7B46\u5C0F\u771F\u5009\u91CD\u5851\u5927\u8166",
        summary: "\u9047\u524D\u65B9\u95DC\u9375\u963B\u529B\u9069\u6642\u5206\u6279\u9396\u5229\uFF0B\u63A8 BE\uFF1B\u9AD8\u968E\u500B\u4EBA\u5E33\u53EF\u642D 10/20 EMA \u52A0\u5009\uFF0C\u4E26\u4EE5\u767E\u7B46\u5C0F\u771F\u5009\u5EFA\u7ACB\u6A5F\u7387\u601D\u7DAD\u3002",
        diagrams: [
          { id: "v7_tl_be", label: "LIQ-13 \u52D5\u614B\u4FDD\u672C\u5206\u6279" },
          { id: "v7_tl_add", label: "LIQ-14 EMA\u52A0\u5009" },
          { id: "v7_tl_100", label: "LIQ-15 \u767E\u7B46\u8A66\u7149" }
        ],
        watch: [
          "\u63A8\u9032\u9014\u4E2D\u9047\u95DC\u9375\u7D50\u69CB\u963B\u529B\u6216\u5167\u90E8\u9AD8\uFF0F\u4F4E\u9EDE",
          "\u500B\u4EBA\u5E33\u9806\u52E2\u56DE\u8ABF 10/20 EMA \u518D\u6B21\u8F49\u5F37\u8A0A\u865F\uFF08\u50C5\u9650\u500B\u4EBA\u5E33\uFF09"
        ],
        action: [
          "\u9047\u963B\u5148\u5206\u6279\u843D\u888B\u4E26\u63A8\u9032\u52D5\u614B BE\uFF0C\u9918\u5009\u770B\u5C0D\u5074\u6D41\u52D5\u6027\u76EE\u6A19",
          "\u4EE5 100 \u7B46\u56FA\u5B9A\u5C0F\u98A8\u96AA\u771F\u5009\u7D2F\u7A4D\u7D71\u8A08\u6A23\u672C\uFF0C\u6212\u6389\u55AE\u7B46\u5F97\u5931\u5FC3"
        ],
        veto: [
          "\u81EA\u71DF\u8003\u8A66\uFF0F\u8003\u6838\u5E33\u9055\u898F\u4F7F\u7528\u9AD8\u968E\u52A0\u5009\uFF0C\u6216\u56E0 1~2 \u7B46\u9023\u8667\u5C31\u64C5\u81EA\u6539\u7CFB\u7D71"
        ]
      }
    ]
  }
];

// src/view/strategy-replay-canvas.ts
var STORAGE_KEY = "tos-stepper-alltracks-v1";
var STEPPER_CONFIG_PATH = "System/stepper-config.json";
var VETO_RE = /(直接放棄|放棄該單|直接跳過|100% 跳過|無條件跳過|永久淘汰|已淘汰|嚴禁|絕不|不得使用|不得進場)/g;
function appendVetoText(parent, text) {
  let last = 0;
  let m;
  VETO_RE.lastIndex = 0;
  while ((m = VETO_RE.exec(text)) !== null) {
    if (m.index > last) parent.appendText(text.slice(last, m.index));
    parent.createSpan({ cls: "tos-stepper-red", text: m[0] });
    last = m.index + m[0].length;
  }
  if (last < text.length) parent.appendText(text.slice(last));
}

function stripRichForStepper(s) {
  return String(s || "")
    .replace(/\{(?:red|green|amber|white|cyan|purple):([^}]*)\}/g, "$1")
    .replace(/\*\*/g, "")
    .replace(/•\s*→\s*/g, "")
    .replace(/^看圖：\s*/, "")
    .trim();
}
function splitRichLines(s) {
  return String(s || "")
    .split(/\r?\n/)
    .map((l) => stripRichForStepper(l))
    .filter(Boolean);
}
function getDiagMeta(diagKey) {
  return (diagKey && STRATEGY_DIAGRAMS[diagKey]) ? STRATEGY_DIAGRAMS[diagKey] : null;
}
function buildStageFromItems(id, pill, tfTag, headline, watchArr, actionArr, vetoArr, diagRefs, common = false) {
  return {
    id,
    pill,
    tfTag,
    common,
    headline,
    summary: headline,
    watch: watchArr.filter(Boolean),
    action: actionArr.filter(Boolean),
    veto: vetoArr.filter(Boolean),
    diagrams: diagRefs.filter((d) => d && d.id)
  };
}
function buildLiveStepperPlaybooks() {
  const list = Array.isArray(ACTIVE_STRATEGIES) ? ACTIVE_STRATEGIES : [];
  const byId = {};
  for (const s of list) byId[s.id] = s;

  const diagLabel = (dk, fallback) => {
    const d = getDiagMeta(dk);
    if (!d) return fallback || dk;
    return `${d.imgCode || dk} ${String(d.title || "").split("｜")[0].trim()}`;
  };
  const collectGuardrails = (keys) => {
    const out = [];
    for (const k of keys) {
      const gr = getDiagMeta(k)?.guardrail;
      if (gr && !out.includes(gr)) out.push(gr);
    }
    return out;
  };
  const makeRevPlaybook = (id, tabLabel, badge, subIdx, diagKey) => {
    const rev = byId.reversion || { checks: [], subSetups: [], timeline: [] };
    const checks = rev.checks || [];
    const subs = rev.subSetups || [];
    const tl = rev.timeline || [];
    const sub = subs[subIdx] || subs[0] || {};
    const banSub = subs.find((x) => x.ban) || null;
    const subLines = splitRichLines(sub.desc);
    return {
      id,
      trackId: "reversion",
      commonKey: "rev_common",
      trackLabel: "🌊 軌 A｜動能回流",
      tabLabel,
      badge,
      stages: [
        buildStageFromItems(
          "pre", "盤前濾網", "1D → 1H → 4H",
          "先過左欄必要條件，缺一直接跳過",
          checks.slice(0, 3).map((c) => `[${c.tag || "檢核"}] ${c.title}`),
          checks.slice(0, 3).flatMap((c) => splitRichLines(c.txt).slice(0, 1)),
          collectGuardrails(["rev_d1", "rev_1h", "rev_4h"]),
          [
            { id: "rev_tf_4", label: diagLabel("rev_tf_4", "REV-01 四分屏") },
            { id: "rev_d1", label: diagLabel("rev_d1", "REV-02 1D空間") },
            { id: "rev_1h", label: diagLabel("rev_1h", "REV-03 1H慢踩") },
            { id: "rev_4h", label: diagLabel("rev_4h", "REV-04 力竭") }
          ],
          true
        ),
        buildStageFromItems(
          "in", "本式進場", "5M BOS / OB",
          `${sub.name || "動能回流"}｜${stripRichForStepper(subLines[0] || "")}`,
          subLines.length ? subLines : [String(sub.name || "")],
          [
            ...(checks[3] ? splitRichLines(checks[3].txt) : []),
            ...(tl[0] ? [`【加分】${stripRichForStepper(tl[0].head)}：${splitRichLines(tl[0].desc)[0] || ""}`] : [])
          ],
          collectGuardrails([diagKey, "rev_5m", "rev_tl_entry", "rev_tl_pattern"]),
          [
            { id: diagKey, label: diagLabel(diagKey, sub.name) },
            { id: "rev_5m", label: diagLabel("rev_5m", "REV-05 5M進場") },
            { id: "rev_tl_entry", label: diagLabel("rev_tl_entry", "REV-10 亞盤假突破") },
            { id: "rev_tl_pattern", label: diagLabel("rev_tl_pattern", "REV-14 舊形態升級") }
          ],
          false
        ),
        buildStageFromItems(
          "hold", "持倉管理", "-0.5R → BE → 移損",
          "啟動後先縮風險，再沿 1H EMA50 讓利潤奔跑",
          tl.slice(1, 3).map((t) => t.head),
          tl.slice(1, 3).flatMap((t) => splitRichLines(t.desc)),
          collectGuardrails(["rev_tl_be", "rev_tl_trail"]),
          [
            { id: "rev_tl_be", label: diagLabel("rev_tl_be", "REV-11 砍半-0.5R") },
            { id: "rev_tl_trail", label: diagLabel("rev_tl_trail", "REV-12 移動止損") }
          ],
          true
        ),
        buildStageFromItems(
          "post", "離場與紅線", "8H / 淘汰禁區",
          "跨時段無動能即主動離場，嚴守淘汰禁區",
          tl[3] ? [tl[3].head] : ["跨時段無動能離場"],
          tl[3] ? splitRichLines(tl[3].desc) : [],
          [
            ...(banSub ? [`【淘汰】${banSub.name}：${splitRichLines(banSub.desc).join(" ")}`] : []),
            ...collectGuardrails(["rev_tl_time_exit", "rev_sub_ban"])
          ],
          [
            { id: "rev_tl_time_exit", label: diagLabel("rev_tl_time_exit", "REV-13 時間止損") },
            { id: "rev_sub_ban", label: diagLabel("rev_sub_ban", "REV-09 淘汰舊三招") }
          ],
          true
        )
      ]
    };
  };

  const sq = byId.squeeze || { checks: [], subSetups: [], timeline: [] };
  const sqChecks = sq.checks || [];
  const sqSubs = sq.subSetups || [];
  const sqTl = sq.timeline || [];
  const sqBan = sqSubs.find((x) => x.ban) || null;
  const sqPlaybook = {
    id: "sq_main",
    trackId: "squeeze",
    trackLabel: "⚡ 軌 B｜壓縮破位",
    tabLabel: "⚡ 壓縮破位",
    badge: "0721 三路徑",
    stages: [
      buildStageFromItems(
        "pre", "盤前濾網", "昨高低 / 窄箱",
        "確認合法路徑、15～100 根窄箱與 8/21 EMA 順排",
        sqChecks.map((c) => `[${c.tag || "檢核"}] ${c.title}`),
        sqChecks.flatMap((c) => splitRichLines(c.txt).slice(0, 1)),
        collectGuardrails(["sq_path", "sq_box", "sq_brk", "sq_obs"]),
        [
          { id: "sq_tf_5m", label: diagLabel("sq_tf_5m", "BRK-01 5M起步") },
          { id: "sq_tf_15m", label: diagLabel("sq_tf_15m", "BRK-02 15M起步") },
          { id: "sq_path", label: diagLabel("sq_path", "BRK-03 合法路徑") },
          { id: "sq_box", label: diagLabel("sq_box", "BRK-04 窄箱EMA") }
        ]
      ),
      buildStageFromItems(
        "in", "本式進場", "三大路徑 + 掛單",
        "只做 0721 三大合法路徑，突破收盤掛 Limit",
        sqSubs.filter((x) => !x.ban).map((x) => `${x.name}：${splitRichLines(x.desc)[0] || ""}`),
        sqTl[0] ? splitRichLines(sqTl[0].desc) : [],
        collectGuardrails(["sq_sub_1", "sq_sub_2", "sq_sub_3", "sq_tl_limit"]),
        [
          { id: "sq_sub_1", label: diagLabel("sq_sub_1", "BRK-07 內縮直破") },
          { id: "sq_sub_2", label: diagLabel("sq_sub_2", "BRK-08 二次壓縮") },
          { id: "sq_sub_3", label: diagLabel("sq_sub_3", "BRK-09 假破反轉") },
          { id: "sq_brk", label: diagLabel("sq_brk", "BRK-05 撕裂影線") },
          { id: "sq_tl_limit", label: diagLabel("sq_tl_limit", "BRK-12 2K撤單") }
        ]
      ),
      buildStageFromItems(
        "hold", "持倉管理", "+1.2R → 4R 鎖利",
        "觸 +1.2R 先減險推止損，4R 斐波分段鎖利",
        sqTl.slice(1, 3).map((t) => t.head),
        sqTl.slice(1, 3).flatMap((t) => splitRichLines(t.desc)),
        collectGuardrails(["sq_tl_be", "sq_tl_4r"]),
        [
          { id: "sq_tl_be", label: diagLabel("sq_tl_be", "BRK-13 +1.2R") },
          { id: "sq_tl_4r", label: diagLabel("sq_tl_4r", "BRK-14 4R鎖利") }
        ]
      ),
      buildStageFromItems(
        "post", "離場與紅線", "不過夜 / 熔斷",
        "1M/5M 不過夜、連虧熔斷停盤、避內部震盪",
        sqTl[3] ? [sqTl[3].head] : ["不過夜與停盤紅線"],
        sqTl[3] ? splitRichLines(sqTl[3].desc) : [],
        [
          ...(sqBan ? [`【禁止】${sqBan.name}：${splitRichLines(sqBan.desc).join(" ")}`] : []),
          ...collectGuardrails(["sq_tl_rule", "sq_sub_ban", "sq_obs"])
        ],
        [
          { id: "sq_tl_rule", label: diagLabel("sq_tl_rule", "BRK-15 停盤紅線") },
          { id: "sq_sub_ban", label: diagLabel("sq_sub_ban", "BRK-11 內部震盪禁做") },
          { id: "sq_obs", label: diagLabel("sq_obs", "BRK-06 數據與200SMA") }
        ]
      )
    ]
  };

  const v7 = byId.v7 || { checks: [], subSetups: [], timeline: [] };
  const v7Checks = v7.checks || [];
  const v7Subs = v7.subSetups || [];
  const v7Tl = v7.timeline || [];
  const v7Ban = v7Subs.find((x) => x.ban) || null;
  const liqPlaybook = {
    id: "liq_main",
    trackId: "v7",
    trackLabel: "💧 軌 C｜流動性",
    tabLabel: "💧 流動性雙向",
    badge: "純價格行為",
    stages: [
      buildStageFromItems(
        "pre", "盤前濾網", "1D 區間 + 1H 流",
        "對齊外部區間與單一 Order Flow，只做流動性外側",
        v7Checks.map((c) => `[${c.tag || "檢核"}] ${c.title}`),
        v7Checks.flatMap((c) => splitRichLines(c.txt).slice(0, 1)),
        collectGuardrails(["v7_range", "v7_outer", "v7_pat", "v7_rr"]),
        [
          { id: "v7_tf_std", label: diagLabel("v7_tf_std", "LIQ-01 雙時框") },
          { id: "v7_tf_intra", label: diagLabel("v7_tf_intra", "LIQ-02 日內等價") },
          { id: "v7_range", label: diagLabel("v7_range", "LIQ-03 外部區間") },
          { id: "v7_outer", label: diagLabel("v7_outer", "LIQ-04 外側法則") }
        ]
      ),
      buildStageFromItems(
        "in", "本式進場", "右側確認 ≥ 1:2R",
        "等掃蕩收回或真破位（六形態 / 大實體 / 1H 經典 K）",
        v7Subs.filter((x) => !x.ban).slice(0, 3).map((x) => `${x.name}：${splitRichLines(x.desc)[0] || ""}`),
        v7Tl[0] ? splitRichLines(v7Tl[0].desc) : [],
        collectGuardrails(["v7_sub_1", "v7_sub_2", "v7_sub_3", "v7_tl_rr"]),
        [
          { id: "v7_sub_1", label: diagLabel("v7_sub_1", "LIQ-07 六大形態") },
          { id: "v7_sub_2", label: diagLabel("v7_sub_2", "LIQ-08 大實體真破") },
          { id: "v7_sub_3", label: diagLabel("v7_sub_3", "LIQ-09 1H經典K") },
          { id: "v7_pat", label: diagLabel("v7_pat", "LIQ-05 右側確認") },
          { id: "v7_rr", label: diagLabel("v7_rr", "LIQ-06 1:2R門檻") }
        ]
      ),
      buildStageFromItems(
        "hold", "持倉管理", "BE / 分批 / 加倉",
        "遇阻推 BE 分批落袋；高階 10/20 EMA 加倉僅限個人帳",
        v7Tl.slice(1, 3).map((t) => t.head),
        v7Tl.slice(1, 3).flatMap((t) => splitRichLines(t.desc)),
        collectGuardrails(["v7_tl_be", "v7_sub_4", "v7_tl_add"]),
        [
          { id: "v7_tl_be", label: diagLabel("v7_tl_be", "LIQ-13 動態保本") },
          { id: "v7_sub_4", label: diagLabel("v7_sub_4", "LIQ-10 加倉形態") },
          { id: "v7_tl_add", label: diagLabel("v7_tl_add", "LIQ-14 加倉風控") }
        ]
      ),
      buildStageFromItems(
        "post", "離場與紅線", "百筆試煉 / 禁區",
        "百筆小真倉重塑機率大腦，嚴禁中軸內耗與原地重進",
        v7Tl[3] ? [v7Tl[3].head] : ["百筆小真倉試煉"],
        v7Tl[3] ? splitRichLines(v7Tl[3].desc) : [],
        [
          ...(v7Ban ? [`【禁止】${v7Ban.name}：${splitRichLines(v7Ban.desc).join(" ")}`] : []),
          ...collectGuardrails(["v7_tl_100", "v7_sub_ban"])
        ],
        [
          { id: "v7_tl_100", label: diagLabel("v7_tl_100", "LIQ-15 百筆試煉") },
          { id: "v7_sub_ban", label: diagLabel("v7_sub_ban", "LIQ-11 中軸禁區") }
        ]
      )
    ]
  };

  return [
    makeRevPlaybook("rev_new1", "🌊 回流.1｜雙時框共振", "勝率最高", 0, "rev_sub_1"),
    makeRevPlaybook("rev_new2", "🌊 回流.2｜順勢未碰線", "強勢順跑", 1, "rev_sub_2"),
    makeRevPlaybook("rev_new3", "🌊 回流.3｜單時框反側", "嚴控空間", 2, "rev_sub_3"),
    sqPlaybook,
    liqPlaybook
  ];
}

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      const livePbs = buildLiveStepperPlaybooks();
      const validPb = livePbs.find((x) => x.id === p?.playbookId);
      if (validPb) {
        const activeStage = Number.isFinite(p?.activeStage) ? Math.max(0, Math.min(validPb.stages.length - 1, Math.trunc(p.activeStage))) : 0;
        return { playbookId: validPb.id, activeStage };
      }
    }
  } catch {
  }
  return { playbookId: buildLiveStepperPlaybooks()[0].id, activeStage: 0 };
}
function saveState(st) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
  } catch {
  }
}
function extraBaseSpec(key, extra) {
  return {
    imgCode: key,
    title: extra.title,
    svg: "",
    caption: extra.caption,
    source: { label: "", notePath: "" }
  };
}
function chipCode(ref) {
  if (STEPPER_EXTRA_DIAGRAMS[ref.id]) {
    return ref.label.trim().split(/\s+/)[0] || ref.id;
  }
  return resolveDiagramSpec({ diagramKey: ref.id })?.imgCode || ref.label;
}
function getCatalogOptions() {
  const base = Object.entries(STRATEGY_DIAGRAMS).map(([key, spec]) => ({ key, code: String(spec.imgCode || key), text: `${spec.imgCode}\uFF5C${spec.title}` })).sort((a, b) => a.code.localeCompare(b.code));
  const extras = Object.entries(STEPPER_EXTRA_DIAGRAMS).map(([key, ex]) => ({
    key,
    code: key,
    text: `${key}\uFF5C${ex.title}\uFF08\u65B0\u5716\uFF09`
  }));
  return [...base, ...extras].map(({ key, text }) => ({ key, text }));
}

// ============================================================================
// 策略聖經：📘 基礎手冊（規格對齊實戰手冊：1200x675 K棒數據引擎 ＋ 影片來源直跳）
// ============================================================================
var BASE_MANUAL_CHECKS_KEY = "tos_base_manual_checks_v1";

function baseZone(x, y, w, h, clr, op = 0.16, stroke = true) {
  const st = stroke ? ` stroke="${clr}" stroke-width="1.6"` : "";
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${clr}" fill-opacity="${op}"${st}/>`;
}
function baseBar(x, bodyTop, bodyH, isUp, wickTop, wickBot, w = 24) {
  const cx = x + w / 2;
  const fill = isUp ? "#8B9BB4" : "#161A23";
  const stroke = isUp ? "#CBD5E1" : "#64748B";
  return `<line x1="${cx}" y1="${wickTop}" x2="${cx}" y2="${wickBot}" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round"/><rect x="${x}" y="${bodyTop}" width="${w}" height="${Math.max(8, bodyH)}" rx="1.5" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
}

var BASE_MANUAL_SECTIONS = [
  {
    id: "candle",
    tab: "🕯️ 01 K 線語言",
    title: "四大核心 K 線形態與收盤確認",
    sub: "工具篇 02｜釘型、吞噬、內含線、晨星夜星",
    items: [
      {
        id: "cdl_pin_engulf",
        code: "CDL-01",
        title: "釘型 Pin Bar 與吞噬 Engulfing 雙核心反轉",
        badge: "核心訊號",
        judge: "關鍵支撐阻力位收出長影釘型或右陽吃光左陰吞噬（4H 吞噬等同 8H 釘型）",
        action: "等該時框完全收盤確認後，切 15M/5M 等破微觀結構並站穩 EMA50 回踩進場",
        ban: "禁止 K 線尚未收盤提前搶跑，禁止在半空中無關鍵位時交易孤立形態",
        source: { label: "📺 工具篇02 · 03:09 | 釘型 Pin Bar / 07:42 | 吞噬 Engulfing", notePath: NOTE_CDL_02 },
        svg: ""
      },
      {
        id: "cdl_ib_star",
        code: "CDL-02",
        title: "內含線母子箱與晨星／夜星反轉確認",
        badge: "蓄力反轉",
        judge: "內含線代表多空蓄力母子箱，晨星／夜星為強 K → 小星體 → 反向強 K 三步動能反轉",
        action: "內含線切小圖等實體破母線高低順跟，晨星必等第 3 根反向強 K 收盤確認",
        ban: "禁止在內含線母子箱內部猜邊賭方向，禁止只見單根十字星不等第 3 根就抄底",
        source: { label: "📺 工具篇02 · 10:55 | 內含線 Inside Bar / 12:52 | 晨星與夜星", notePath: NOTE_CDL_02 },
        svg: ""
      }
    ]
  },
  {
    id: "trendline",
    tab: "📈 02 趨勢線",
    title: "趨勢線畫法鐵律（嚴禁切實體）",
    sub: "工具篇 03｜對齊 U/M 轉拐點，前兩點拉開・第 3 次觸碰高價值",
    items: [
      {
        id: "tl_body",
        code: "TL-01",
        title: "可穿影線・嚴禁切過 K 線實體",
        badge: "絕對紅線",
        judge: "趨勢線連結兩個以上明顯 U 轉／M 轉拐點，貼合波段主要斜率結構",
        action: "優先連影線極點，必要時可略微穿過尖刺影線以貼合多數波段起點",
        ban: "絕對禁止斜線從任何 K 線實體中間切過去，禁止為了湊點位強行微調斜率",
        source: { label: "📺 工具篇03 · 00:07 | U/M 轉趨勢線畫法（嚴禁切實體）", notePath: NOTE_TL_03 },
        svg: wrapSvg16x9(
          `<text x="600" y="50" fill="#E2E8F0" font-size="30" font-weight="800" text-anchor="middle">趨勢線鐵律：可穿影線・絕對禁止切過 K 線實體</text>` +
          `<line x1="600" y1="86" x2="600" y2="630" stroke="#ffffff" stroke-width="2.5" stroke-opacity="0.45" stroke-dasharray="8 6"/>` +
          badgeOk(110, 120, 16) +
          `<text x="138" y="128" fill="#089981" font-size="22" font-weight="800">正確：貼合 U 轉低點・僅碰影線</text>` +
          baseBar(110, 420, 74, false, 404, 528, 24) +
          baseBar(150, 360, 62, true, 344, 438, 24) +
          baseBar(190, 330, 54, true, 314, 402, 24) +
          baseBar(230, 342, 68, false, 326, 444, 24) +
          baseBar(270, 290, 64, true, 274, 370, 24) +
          baseBar(310, 240, 68, true, 224, 322, 24) +
          baseBar(350, 252, 66, false, 238, 358, 24) +
          baseBar(390, 184, 84, true, 166, 282, 24) +
          `<line x1="80" y1="548" x2="480" y2="288" stroke="#089981" stroke-width="3.2"/>` +
          `<circle cx="122" cy="521" r="10" fill="#089981" fill-opacity="0.28" stroke="#089981" stroke-width="2.2"/>` +
          `<circle cx="242" cy="442" r="10" fill="#089981" fill-opacity="0.28" stroke="#089981" stroke-width="2.2"/>` +
          `<circle cx="362" cy="364" r="11" fill="#38bdf8" fill-opacity="0.28" stroke="#38bdf8" stroke-width="2.4"/>` +
          badgeNo(680, 120, 16) +
          `<text x="708" y="128" fill="#f23645" font-size="22" font-weight="800">違規：趨勢線穿過 K 線實體</text>` +
          baseBar(700, 410, 82, false, 394, 514, 24) +
          baseBar(745, 350, 64, true, 336, 430, 24) +
          baseBar(790, 320, 96, false, 304, 436, 24) +
          baseBar(835, 310, 74, true, 294, 400, 24) +
          baseBar(880, 260, 84, true, 244, 360, 24) +
          baseBar(925, 224, 90, false, 208, 334, 24) +
          `<line x1="660" y1="510" x2="1060" y2="250" stroke="#f23645" stroke-width="3.2"/>` +
          `<circle cx="802" cy="416" r="24" fill="none" stroke="#f23645" stroke-width="2.4" stroke-dasharray="6 4"/>` +
          `<text x="802" y="478" fill="#f23645" font-size="18" font-weight="700" text-anchor="middle">切穿實體＝無效斜線！</text>`
        )
      },
      {
        id: "tl_3rd",
        code: "TL-02",
        title: "前兩點拉開距離・第 3 觸碰才具價值",
        badge: "節奏過濾",
        judge: "兩點決定一條線（畫線用），第 3 點回踩反應才是市場共識驗證，破線若未破水平不算真反轉",
        action: "確認 1、2 點間距充分拉開後，於第 3 次觸碰搭配反轉訊號進場，假突破後動態調整斜率",
        ban: "禁止拿緊鄰幾根 K 線連出一條陡峭短線，禁止只因斜線微破就盲目反手",
        source: { label: "📺 工具篇03 · 01:51 | 第 3 次有效觸碰 / 03:08 | 假突破與斜率調整", notePath: NOTE_TL_03 },
        svg: wrapSvg16x9(
          `<text x="600" y="50" fill="#E2E8F0" font-size="30" font-weight="800" text-anchor="middle">前兩點拉開距離 → 第 3 次觸碰才是高價值進場點</text>` +
          `<line x1="90" y1="540" x2="1080" y2="175" stroke="#089981" stroke-width="3"/>` +
          baseBar(140, 440, 68, false, 422, 520, 24) +
          baseBar(180, 386, 62, true, 368, 464, 24) +
          baseBar(220, 356, 56, true, 340, 428, 24) +
          baseBar(260, 336, 52, true, 320, 404, 24) +
          baseBar(300, 346, 70, false, 330, 434, 24) +
          baseBar(340, 376, 66, false, 360, 448, 24) +
          baseBar(380, 320, 64, true, 304, 398, 24) +
          baseBar(420, 286, 66, true, 270, 368, 24) +
          baseBar(460, 250, 68, true, 234, 334, 24) +
          baseBar(500, 260, 66, false, 246, 344, 24) +
          baseBar(540, 302, 74, false, 288, 392, 24) +
          baseBar(580, 326, 62, false, 312, 396, 24) +
          baseBar(620, 268, 66, true, 252, 350, 24) +
          baseBar(660, 224, 68, true, 208, 308, 24) +
          baseBar(700, 186, 64, true, 170, 266, 24) +
          baseBar(740, 198, 68, false, 182, 284, 24) +
          baseBar(780, 232, 64, false, 218, 304, 24) +
          baseBar(820, 188, 72, true, 170, 276, 24) +
          baseBar(860, 132, 78, true, 112, 226, 24) +
          `<circle cx="152" cy="517" r="12" fill="#94a3b8" fill-opacity="0.25" stroke="#ffffff" stroke-width="2"/>` +
          `<text x="152" y="575" fill="#E2E8F0" font-size="18" font-weight="700" text-anchor="middle">① 起點</text>` +
          `<circle cx="592" cy="355" r="12" fill="#94a3b8" fill-opacity="0.25" stroke="#ffffff" stroke-width="2"/>` +
          `<text x="592" y="438" fill="#E2E8F0" font-size="18" font-weight="700" text-anchor="middle">② 確認斜率（間距拉開）</text>` +
          `<circle cx="792" cy="281" r="15" fill="#38bdf8" fill-opacity="0.28" stroke="#38bdf8" stroke-width="2.5"/>` +
          badgeOk(792, 344, 15) +
          `<text x="820" y="352" fill="#38bdf8" font-size="20" font-weight="800">③ 第 3 觸碰見反轉訊號：高勝率順勢</text>`
        )
      }
    ]
  },
  {
    id: "snr",
    tab: "📐 03 支撐阻力",
    title: "水平支撐與阻力（SNR）四大鐵律",
    sub: "工具篇 04｜先畫近場 2+2 戰場邊界，再談進場策略",
    items: [
      {
        id: "snr_2plus2",
        code: "SNR-01",
        title: "近場只留 2 支撐 ＋ 2 阻力",
        badge: "畫面降噪",
        judge: "只標記離現價最近、最顯眼的 2 條阻力與 2 條支撐（遠處歷史線先隱藏）",
        action: "畫水平線必按住 Shift 或用 Alt+H 鎖平，找不到轉折點就切換線圖（Line Chart）鎖定近場防線",
        ban: "禁止畫滿十幾條蜘蛛網水平線干擾判斷，禁止斜歪手畫水平線",
        source: { label: "📺 工具篇04 · 07:41 | 極簡線位原則：近場 2 支撐＋2 阻力", notePath: NOTE_SNR_04 },
        svg: wrapSvg16x9(
          `<text x="600" y="50" fill="#E2E8F0" font-size="30" font-weight="800" text-anchor="middle">近場只留 2 支撐 ＋ 2 阻力（其餘遠處線全數隱藏）</text>` +
          baseZone(54, 96, 1092, 34, "#f23645", 0.14) +
          `<line x1="54" y1="113" x2="1146" y2="113" stroke="#f23645" stroke-width="2" stroke-dasharray="8 6"/>` +
          `<text x="72" y="88" fill="#f23645" font-size="18" font-weight="700">R2 近場第二阻力（Shift / Alt+H 鎖平）</text>` +
          baseZone(54, 198, 1092, 38, "#f23645", 0.18) +
          `<line x1="54" y1="217" x2="1146" y2="217" stroke="#f23645" stroke-width="2.6"/>` +
          `<text x="72" y="190" fill="#f23645" font-size="18" font-weight="700">R1 近場第一阻力（緩衝區）</text>` +
          baseZone(54, 434, 1092, 38, "#089981", 0.18) +
          `<line x1="54" y1="453" x2="1146" y2="453" stroke="#089981" stroke-width="2.6"/>` +
          `<text x="72" y="494" fill="#089981" font-size="18" font-weight="700">S1 近場第一支撐（緩衝區）</text>` +
          baseZone(54, 540, 1092, 34, "#089981", 0.14) +
          `<line x1="54" y1="557" x2="1146" y2="557" stroke="#089981" stroke-width="2" stroke-dasharray="8 6"/>` +
          `<text x="72" y="596" fill="#089981" font-size="18" font-weight="700">S2 近場第二支撐（維持 2+2，禁止蜘蛛網多線）</text>` +
          baseBar(120, 340, 96, true, 322, 452, 24) +
          baseBar(158, 250, 90, true, 232, 356, 24) +
          baseBar(196, 214, 44, true, 198, 272, 24) +
          baseBar(234, 218, 62, false, 206, 298, 24) +
          baseBar(272, 280, 76, false, 266, 374, 24) +
          baseBar(310, 356, 78, false, 342, 456, 24) +
          baseBar(348, 382, 54, true, 366, 454, 24) +
          baseBar(386, 314, 68, true, 298, 398, 24) +
          baseBar(424, 252, 62, true, 234, 330, 24) +
          baseBar(462, 216, 44, false, 202, 276, 24) +
          baseBar(500, 260, 74, false, 246, 350, 24) +
          baseBar(538, 334, 84, false, 320, 448, 24) +
          baseBar(576, 376, 58, true, 358, 456, 24) +
          baseBar(614, 310, 66, true, 296, 390, 24) +
          baseBar(652, 246, 64, true, 228, 326, 24) +
          baseBar(690, 216, 42, false, 200, 272, 24) +
          baseBar(728, 258, 66, false, 244, 342, 24) +
          baseBar(766, 324, 62, false, 310, 404, 24) +
          baseBar(804, 340, 48, true, 324, 402, 24) +
          baseBar(842, 286, 54, true, 272, 356, 24) +
          baseBar(880, 290, 60, false, 276, 368, 24) +
          badgeOk(980, 632, 15) +
          `<text x="1006" y="639" fill="#089981" font-size="19" font-weight="700">圖面極簡 2+2</text>`
        )
      },
      {
        id: "snr_second_test",
        code: "SNR-02",
        title: "初次 U 轉零交易價值（必等二次測試）",
        badge: "最高優先",
        judge: "一次形成 → 二次確認 → 三次交易，首次走出倒 U 轉或 V 反尚未證明主力防守存在",
        action: "先畫出區域靜待觀察，等價格脫離後回來「第二次測試並再次出現 U 轉反應」才確認有效",
        ban: "禁止看到第一次 U 轉就左側盲接，同時警惕碰太多次反而越來越弱",
        source: { label: "📺 工具篇04 · 02:08 | 一次形成 → 二次確認 / 02:23 | 測試越多越弱律", notePath: NOTE_SNR_04 },
        svg: wrapSvg16x9(
          `<text x="600" y="50" fill="#E2E8F0" font-size="30" font-weight="800" text-anchor="middle">初次 U 轉零交易價值｜必等「第二次測試確認」才算數</text>` +
          baseZone(60, 128, 1080, 52, "#f59e0b", 0.16) +
          `<text x="76" y="114" fill="#fbbf24" font-size="19" font-weight="700">阻力緩衝區（最高影線 ↔ 實體收盤價）</text>` +
          baseBar(120, 390, 90, true, 376, 496, 24) +
          baseBar(160, 290, 100, true, 274, 404, 24) +
          baseBar(200, 180, 110, true, 134, 304, 24) +
          baseBar(240, 178, 86, false, 144, 282, 24) +
          baseBar(280, 264, 96, false, 248, 378, 24) +
          baseBar(320, 360, 88, false, 344, 466, 24) +
          badgeNo(220, 106, 16) +
          `<text x="246" y="113" fill="#f23645" font-size="20" font-weight="800">① 首次 U 轉：零交易價值（只畫線・不進場）</text>` +
          baseBar(390, 420, 52, true, 402, 488, 24) +
          baseBar(430, 400, 48, false, 386, 468, 24) +
          baseBar(470, 412, 50, true, 396, 478, 24) +
          baseBar(510, 376, 58, true, 360, 450, 24) +
          `<path d="M 340 486 Q 450 546 565 444" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-dasharray="8 6"/>` +
          `<text x="450" y="566" fill="#38bdf8" font-size="19" font-weight="700" text-anchor="middle">徹底脫離該區・拉開時間與空間回調</text>` +
          baseBar(575, 290, 86, true, 274, 392, 24) +
          baseBar(615, 198, 92, true, 174, 306, 24) +
          baseBar(655, 168, 36, true, 136, 224, 24) +
          baseBar(695, 172, 92, false, 150, 280, 24) +
          baseBar(735, 264, 96, false, 248, 378, 24) +
          badgeOk(675, 106, 16) +
          `<text x="702" y="113" fill="#089981" font-size="20" font-weight="800">② 第二次測試確認：正式生效！</text>` +
          baseBar(835, 296, 66, true, 282, 378, 24) +
          baseBar(875, 226, 70, true, 210, 312, 24) +
          baseBar(915, 168, 58, true, 142, 242, 24) +
          baseBar(955, 174, 98, false, 156, 288, 24) +
          baseBar(995, 272, 114, false, 256, 404, 24) +
          baseBar(1035, 386, 98, false, 370, 502, 24) +
          `<text x="955" y="113" fill="#38bdf8" font-size="19" font-weight="800" text-anchor="middle">③ 第三次測試＋反轉訊號：高勝率出手</text>`
        )
      },
      {
        id: "snr_buffer",
        code: "SNR-03",
        title: "緩衝區域畫法 ＋ 時間隔離原則",
        badge: "區域思維",
        judge: "支撐阻力是「從波段極端高低價到實體收盤價」的緩衝區域，非單一死板細線",
        action: "用矩形框出影線極值到實體收盤，必須徹底脫離該區拉開時間與空間後再回來才算次測",
        ban: "禁止把相鄰 3～5 根緊挨著觸碰同一水平的 K 線當成「多次測試確認」",
        source: { label: "📺 工具篇04 · 00:00 | 緩衝區域定義 / 03:00 | 兩種客觀畫法", notePath: NOTE_SNR_04 },
        svg: wrapSvg16x9(
          `<text x="600" y="50" fill="#E2E8F0" font-size="30" font-weight="800" text-anchor="middle">緩衝區域畫法（影線↔實體）＋ 時間隔離原則</text>` +
          baseZone(60, 128, 1080, 58, "#38bdf8", 0.14) +
          `<line x1="60" y1="128" x2="1140" y2="128" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="6 4"/>` +
          `<line x1="60" y1="186" x2="1140" y2="186" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="6 4"/>` +
          `<text x="76" y="114" fill="#7dd3fc" font-size="18" font-weight="700">緩衝區上緣＝最高影線｜下緣＝K 線實體收盤價</text>` +
          baseBar(110, 320, 96, true, 304, 434, 24) +
          baseBar(150, 190, 130, true, 146, 336, 24) +
          baseBar(190, 186, 52, false, 140, 256, 24) +
          baseBar(230, 188, 48, true, 148, 252, 24) +
          baseBar(270, 186, 54, false, 138, 260, 24) +
          baseBar(310, 240, 92, false, 224, 348, 24) +
          `<rect x="138" y="122" width="170" height="148" rx="8" fill="none" stroke="#f23645" stroke-width="2.4" stroke-dasharray="8 6"/>` +
          badgeNo(158, 298, 14) +
          `<text x="180" y="305" fill="#f23645" font-size="18" font-weight="800">相鄰 3~5 根連碰＝只算「同一次測試」</text>` +
          baseBar(420, 376, 86, false, 360, 480, 24) +
          baseBar(460, 432, 54, true, 416, 502, 24) +
          baseBar(500, 410, 48, false, 396, 476, 24) +
          baseBar(540, 424, 58, true, 408, 498, 24) +
          baseBar(580, 354, 70, true, 338, 440, 24) +
          `<path d="M 350 492 Q 490 554 640 444" fill="none" stroke="#38bdf8" stroke-width="2.4" stroke-dasharray="6 5"/>` +
          `<text x="495" y="576" fill="#38bdf8" font-size="18" font-weight="700" text-anchor="middle">徹底脫離緩衝區・拉開時間與空間距離</text>` +
          baseBar(720, 264, 90, true, 248, 370, 24) +
          baseBar(760, 186, 78, true, 140, 282, 24) +
          baseBar(800, 188, 96, false, 144, 302, 24) +
          baseBar(840, 284, 112, false, 268, 414, 24) +
          badgeOk(778, 102, 15) +
          `<text x="804" y="109" fill="#089981" font-size="19" font-weight="800">時間隔離後再回來＝有效第二次測試</text>`
        )
      },
      {
        id: "snr_break",
        code: "SNR-04",
        title: "實體站穩真破位 ＆ 頂底互換",
        badge: "角色轉換",
        judge: "必須等到該時框 K 線完全收盤，且以「長實體」明確站穩區域外側才算真破位",
        action: "強勢實體突破後，原阻力轉為未來潛在支撐（極性轉換），回踩配合形態再順勢",
        ban: "禁止把上影線刺穿、但實體仍收在區域內的假刺穿誤判為真破位",
        source: { label: "📺 工具篇04 · 06:38 | 真假突破驗證 / 04:39 | 破位順勢與極性轉換", notePath: NOTE_SNR_04 },
        svg: wrapSvg16x9(
          `<text x="600" y="50" fill="#E2E8F0" font-size="30" font-weight="800" text-anchor="middle">收盤實體站穩線外才算真破位｜影線刺穿不算突破</text>` +
          `<line x1="600" y1="86" x2="600" y2="630" stroke="#ffffff" stroke-width="2.5" stroke-opacity="0.45" stroke-dasharray="8 6"/>` +
          baseZone(54, 280, 496, 46, "#f59e0b", 0.16) +
          baseBar(120, 380, 74, true, 364, 470, 26) +
          baseBar(170, 336, 56, true, 320, 408, 26) +
          baseBar(220, 326, 62, false, 206, 406, 26) +
          baseBar(270, 388, 92, false, 372, 498, 26) +
          badgeNo(180, 134, 16) +
          `<text x="206" y="142" fill="#f23645" font-size="22" font-weight="800">假突破：僅影線刺穿</text>` +
          `<text x="234" y="182" fill="#cbd5e1" font-size="18" text-anchor="middle">K 線收盤實體仍在緩衝區內側 → 無效</text>` +
          baseZone(646, 280, 500, 46, "#089981", 0.16) +
          baseBar(690, 380, 76, true, 366, 472, 26) +
          baseBar(740, 204, 176, true, 184, 396, 28) +
          baseBar(794, 210, 58, false, 194, 284, 24) +
          baseBar(844, 250, 44, true, 234, 310, 24) +
          baseBar(894, 162, 88, true, 142, 264, 26) +
          baseBar(946, 108, 66, true, 90, 190, 26) +
          badgeOk(770, 134, 16) +
          `<text x="796" y="142" fill="#089981" font-size="22" font-weight="800">真破位：實體飽滿站穩外側</text>` +
          `<text x="868" y="364" fill="#38bdf8" font-size="18" font-weight="700" text-anchor="middle">原阻力 → 極性轉換成支撐回踩</text>`
        )
      }
    ]
  },
  {
    id: "sd",
    tab: "🧱 04 供需區 SD",
    title: "供應與需求區（只做首次新鮮回測）",
    sub: "工具篇 05 / 06｜抓強動能爆發底座，破前結構才算有效",
    items: [
      {
        id: "sd_origin",
        code: "SD-01",
        title: "垂直爆發前最後反向 K / <10 根窄基地",
        badge: "有效底座",
        judge: "上漲需求區必須真正打破前高（BOS），下跌供應區必須打破前低，且離場動能具壓倒性",
        action: "框選強動能垂直起爆前最後一根反向 K 線（或 <10 根緊密盤整基地）",
        ban: "禁止框選超過 10 根的寬大橫盤區，沒有破高／破低的起漲不算有效需求區",
        source: { label: "📺 工具篇05 · 04:58 | 基地框選 vs 最後一根反向 K / 11:38 | 少於 10 根窄基地", notePath: NOTE_SD_05 },
        svg: wrapSvg16x9(
          `<text x="600" y="50" fill="#E2E8F0" font-size="30" font-weight="800" text-anchor="middle">供需區畫法：破結構（BOS）前最後反向 K / &lt;10 根窄基地</text>` +
          `<line x1="80" y1="240" x2="720" y2="240" stroke="#ffffff" stroke-width="2" stroke-dasharray="8 6" stroke-opacity="0.7"/>` +
          `<text x="94" y="226" fill="#cbd5e1" font-size="18" font-weight="700">前波高點（必須強勢實體突破 BOS）</text>` +
          baseBar(120, 290, 62, false, 274, 368, 24) +
          baseBar(160, 250, 52, true, 238, 318, 24) +
          baseBar(200, 298, 56, false, 282, 370, 24) +
          baseBar(240, 354, 68, false, 338, 438, 24) +
          baseBar(280, 422, 64, false, 404, 504, 24) +
          baseZone(270, 412, 820, 88, "#089981", 0.16) +
          `<text x="288" y="532" fill="#089981" font-size="19" font-weight="800">需求區＝強動能垂直爆發前最後一根陰線（&lt;10 根窄基地）</text>` +
          baseBar(324, 310, 128, true, 294, 454, 28) +
          baseBar(370, 178, 132, true, 160, 326, 28) +
          baseBar(416, 136, 56, true, 118, 208, 26) +
          badgeOk(454, 108, 15) +
          `<text x="480" y="115" fill="#089981" font-size="20" font-weight="800">垂直大陽線打破前高（BOS）</text>` +
          baseBar(520, 156, 68, false, 140, 240, 24) +
          baseBar(560, 224, 72, false, 208, 312, 24) +
          baseBar(600, 296, 68, false, 280, 380, 24) +
          baseBar(640, 364, 68, false, 348, 448, 24) +
          baseBar(680, 372, 66, true, 354, 456, 24) +
          baseBar(720, 276, 96, true, 258, 388, 26) +
          baseBar(764, 186, 90, true, 168, 292, 26) +
          `<circle cx="668" cy="434" r="14" fill="#38bdf8" fill-opacity="0.26" stroke="#38bdf8" stroke-width="2.4"/>` +
          `<text x="692" y="458" fill="#38bdf8" font-size="19" font-weight="800">首次回測見反轉＝有效進場！</text>`
        )
      },
      {
        id: "sd_fresh",
        code: "SD-02",
        title: "嚴格只做「首次回測」（新鮮度原則）",
        badge: "一次消耗",
        judge: "機構未成交大單在第一次回測時即被吃掉大半，回測第二次以上訂單已枯竭",
        action: "標記供需區後只關注首次回踩減速破位，回測過即縮短封存，不再二次掛單",
        ban: "禁止重複交易已被回測過 2 次以上的舊供需區，禁止碰邊無腦盲掛限價單",
        source: { label: "📺 工具篇05 · 06:51 | 新鮮度鐵律：只做第一次回測 / 工具篇06 · 02:54 | 舊區假突破", notePath: NOTE_SD_05 },
        svg: wrapSvg16x9(
          `<text x="600" y="50" fill="#E2E8F0" font-size="30" font-weight="800" text-anchor="middle">供需區新鮮度鐵律：只做第一次回測（二次以上＝作廢）</text>` +
          baseZone(80, 404, 1040, 86, "#089981", 0.16) +
          `<text x="98" y="522" fill="#089981" font-size="19" font-weight="700">機構需求區（殘留未成交買單區）</text>` +
          baseBar(120, 412, 68, false, 396, 496, 24) +
          baseBar(160, 294, 126, true, 278, 434, 26) +
          baseBar(204, 194, 100, true, 176, 310, 26) +
          baseBar(256, 212, 74, false, 196, 304, 24) +
          baseBar(296, 286, 78, false, 270, 380, 24) +
          baseBar(336, 364, 68, false, 348, 448, 24) +
          baseBar(376, 340, 84, true, 324, 440, 24) +
          baseBar(416, 234, 106, true, 216, 356, 26) +
          badgeOk(366, 150, 15) +
          `<text x="392" y="158" fill="#089981" font-size="20" font-weight="800">① 首次回測：新鮮大單湧出！</text>` +
          baseBar(520, 250, 74, false, 234, 340, 24) +
          baseBar(560, 324, 82, false, 308, 422, 24) +
          baseBar(600, 386, 44, true, 370, 448, 24) +
          baseBar(640, 340, 56, true, 324, 412, 24) +
          baseBar(680, 354, 70, false, 338, 440, 24) +
          baseBar(720, 418, 96, false, 402, 530, 24) +
          baseBar(760, 496, 86, false, 480, 598, 26) +
          badgeNo(650, 150, 15) +
          `<text x="676" y="158" fill="#f23645" font-size="20" font-weight="800">② 二次以上測試：訂單耗盡・直接穿破止損！</text>`
        )
      }
    ]
  },
  {
    id: "wave",
    tab: "🌊 05 波浪與道氏結構",
    title: "衝動波 vs 修正波（黃金環境篩選）",
    sub: "工具篇 07 / 08｜只做「強動能＋低波動」，避開飛刀與噪音",
    items: [
      {
        id: "wv_start",
        code: "WV-01",
        title: "威科夫箱體・長實體強動能爆破起算",
        badge: "算浪起點",
        judge: "只有帶長實體大陽／大陰線徹底遠離吸籌／派發箱體邊界，才算正式確立第 1 衝動浪",
        action: "第 1 浪起爆後耐心等 2 浪緩慢修正結束，全力鎖定「黃金第 3 主升段」",
        ban: "禁止在吸籌／派發震盪箱體內部熬單，禁止把小碎步猶豫走勢誤數為第 1 浪",
        source: { label: "📺 工具篇07 · 03:03 | 衝動波 vs 修正波 / 工具篇08 · 07:31 | 黃金主升段（第 3 浪）", notePath: NOTE_WV_07 },
        svg: wrapSvg16x9(
          `<text x="600" y="50" fill="#E2E8F0" font-size="30" font-weight="800" text-anchor="middle">算浪起點：箱體爆破長實體＝第 1 浪 → 全力抓第 3 主升段</text>` +
          baseZone(64, 384, 240, 146, "#94a3b8", 0.14) +
          `<text x="184" y="562" fill="#cbd5e1" font-size="18" font-weight="700" text-anchor="middle">吸籌震盪箱體（空倉觀望）</text>` +
          baseBar(90, 440, 42, true, 420, 502, 20) +
          baseBar(124, 426, 46, false, 412, 492, 20) +
          baseBar(158, 434, 44, true, 416, 498, 20) +
          baseBar(192, 420, 48, false, 404, 488, 20) +
          baseBar(226, 430, 42, true, 412, 490, 20) +
          baseBar(260, 416, 46, false, 400, 482, 20) +
          baseBar(316, 300, 128, true, 284, 444, 26) +
          baseBar(356, 186, 114, true, 168, 316, 26) +
          `<text x="345" y="150" fill="#089981" font-size="20" font-weight="800">第 1 浪：長實體爆破遠離箱體</text>` +
          baseBar(416, 198, 48, false, 184, 262, 22) +
          baseBar(450, 246, 52, false, 232, 314, 22) +
          baseBar(484, 298, 48, false, 284, 362, 22) +
          baseBar(518, 332, 44, false, 318, 392, 22) +
          `<text x="480" y="424" fill="#fbbf24" font-size="18" font-weight="700" text-anchor="middle">第 2 浪：低波動慢回調</text>` +
          baseBar(570, 266, 98, true, 250, 380, 26) +
          baseBar(612, 164, 102, true, 146, 282, 26) +
          baseBar(654, 86, 78, true, 70, 180, 26) +
          badgeOk(714, 118, 16) +
          `<text x="742" y="126" fill="#089981" font-size="22" font-weight="800">第 3 浪：黃金主升段（唯一主力戰場！）</text>`
        )
      },
      {
        id: "wv_env",
        code: "WV-02",
        title: "只做「強動能＋低波動」・拒接急跌飛刀",
        badge: "環境過濾",
        judge: "黃金環境具備「推動果斷、回調階梯式縮小且無雙向長影亂掃」特徵",
        action: "看到高波動亂掃或無減速急殺，立刻標記觀望、切換下一個乾淨品種",
        ban: "禁止在無止跌訊號的急殺瀑布中逆勢接飛刀，禁止在建倉洗盤期熬單",
        source: { label: "📺 工具篇07 · 11:26 | 強動能＋低波動黃金環境 / 工具篇08 · 06:18 | 建倉洗盤期觀望", notePath: NOTE_WV_08 },
        svg: wrapSvg16x9(
          `<text x="600" y="50" fill="#E2E8F0" font-size="30" font-weight="800" text-anchor="middle">環境篩選：強動能＋低波動（可做）vs 高波動亂掃飛刀（觀望）</text>` +
          `<line x1="600" y1="86" x2="600" y2="630" stroke="#ffffff" stroke-width="2.5" stroke-opacity="0.45" stroke-dasharray="8 6"/>` +
          badgeOk(90, 114, 16) +
          `<text x="118" y="122" fill="#089981" font-size="22" font-weight="800">黃金環境：強動能＋低波動</text>` +
          baseBar(100, 390, 94, true, 376, 498, 24) +
          baseBar(140, 290, 100, true, 274, 404, 24) +
          baseBar(180, 298, 42, false, 284, 356, 20) +
          baseBar(216, 336, 44, false, 322, 394, 20) +
          baseBar(252, 260, 88, true, 244, 364, 24) +
          baseBar(292, 180, 80, true, 164, 276, 24) +
          baseBar(332, 188, 38, false, 174, 240, 20) +
          baseBar(368, 222, 42, false, 208, 278, 20) +
          baseBar(404, 146, 86, true, 130, 248, 24) +
          `<text x="275" y="558" fill="#cbd5e1" font-size="18" text-anchor="middle">推動乾脆・回調有秩序・低雜訊</text>` +
          badgeNo(660, 114, 16) +
          `<text x="688" y="122" fill="#f23645" font-size="22" font-weight="800">高波動噪音＋無減速飛刀</text>` +
          baseBar(680, 210, 92, false, 140, 410, 24) +
          baseBar(724, 250, 110, true, 170, 460, 24) +
          baseBar(768, 190, 128, false, 130, 440, 24) +
          baseBar(812, 240, 140, true, 150, 490, 24) +
          baseBar(856, 260, 150, false, 210, 520, 24) +
          baseBar(900, 380, 140, false, 340, 560, 24) +
          `<text x="840" y="558" fill="#f23645" font-size="18" font-weight="700" text-anchor="middle">上下長影線雙向掃損 → 100% 觀望換品種</text>`
        )
      },
      {
        id: "str_dow_bos",
        code: "STR-01",
        title: "道氏結構 HH/HL 順勢與 BOS / CHoCH 轉向",
        badge: "結構轉折",
        judge: "持續創高 HH 與墊高 HL 為多頭順勢，最後一個有效低點 HL 是多頭核心防線",
        action: "順著 HH/HL 結構操作，唯有實體收盤打破關鍵 HL（CHoCH）才確認結構反轉",
        ban: "禁止把未破關鍵 HL 的小幅回調誤判為反轉，禁止在上升結構中盲目猜頂摸空",
        source: { label: "📺 清單05 · 02:14 | 道氏理論順逆勢劃分與日線 U 轉高地", notePath: NOTE_LIST_05 },
        svg: ""
      }
    ]
  },
  {
    id: "mtf_model",
    tab: "🔭 06 多時框與趨勢模型",
    title: "由上而下多時框共識、MMXM ＆ V 型態",
    sub: "清單 01-04｜1D 定偏向、4H 濾橫盤、MMXM 籌碼循環、V 反鎖利",
    items: [
      {
        id: "mtf_align",
        code: "MTF-01",
        title: "1D → 4H → 1H 多時框由上而下共識對齊",
        badge: "三層共識",
        judge: "日線 1D 定大局偏向與左側空間，4H 過濾橫盤陷阱，1H/5M 順大局找精準進場",
        action: "由上而下確認三層方向一致才出手，借日線偏向在小圖博取 1:3～1:10 盈虧比",
        ban: "禁止只看單一小時框衝動開單，禁止忽略 4H 橫盤區間而在震盪中心硬做",
        source: { label: "📺 清單01 · 00:05 | 日線訊號與左側空間 / 清單02 · 00:01 | 多時框共識與橫盤過濾", notePath: NOTE_LIST_02 },
        svg: ""
      },
      {
        id: "mmxm_cycle",
        code: "MMX-01",
        title: "MMXM 做市商模型（吸籌 → 操縱 → 擴張）",
        badge: "籌碼循環",
        judge: "源自威科夫籌碼循環，價格由原盤整走賣方曲線下殺掃低吸籌，反轉後走買方曲線直攻原高流動性",
        action: "於底部掃低反轉確認進入買方曲線後順勢進場，目標鎖定原盤整高點",
        ban: "禁止在賣方曲線急跌中途左側接刀，禁止等價格抵達原高派發尾端才追高",
        source: { label: "📺 清單03 · 00:01 | MMXM 威科夫籌碼循環 / 00:46 | MMBM 與 MMSM 辨識轉換", notePath: NOTE_LIST_03 },
        svg: ""
      },
      {
        id: "mmx_v_pattern",
        code: "MMX-02",
        title: "V 型態極端加速鎖利與起跌原點止盈",
        badge: "動能釋放",
        judge: "V 型態本質是極端強動能釋放，價格無橫盤築底直接急拉直指起跌原點",
        action: "持倉若遇極端 V 型加速立即積極鎖緊利潤，抵達起跌原點果斷止盈收割",
        ban: "禁止在 V 型強勢急拉中途擋火車逆勢做空，禁止抵達起跌原點不鎖利導致利潤全吐回",
        source: { label: "📺 清單04 · 00:01 | V 型態強動能釋放 / 02:41 | 極端加速鎖利與起跌原點止盈", notePath: NOTE_LIST_04 },
        svg: ""
      }
    ]
  },
  {
    id: "env_setup",
    tab: "🧭 07 時段選品與盤面設置",
    title: "全球交易時段、品種紅線 ＆ 29 課四分屏",
    sub: "新手村 2.3 ＋ 清單 09 ＋ 29 課｜選對黃金窗口與唯一看盤標準",
    items: [
      {
        id: "env_session_assets",
        code: "ENV-01",
        title: "全球四大時段（夏/冬令對照）與品種活躍紅線",
        badge: "時段選品",
        judge: "圖表統一紐約基準 Killzones（亞 19–23 / 倫 01–05 / 美 09:30–11:00 NY），台北冬令比夏令晚 1 小時（美指夏令 21:30 / 冬令 22:30）",
        action: "日內重兵押注倫敦起勢至歐美重疊黃金窗，睡前主動評估是否將跨越清晨 05:00–07:00 Rollover 展期",
        ban: "禁止美指於 09:30 NY（夏 21:30 / 冬 22:30）前搶跑開單，禁止在清晨 05:00–07:00 展期點差暴寬時扛窄止損",
        source: { label: "📺 清單09 · 00:01 | 核心品種與美指優勢 / 02:32 | 清晨展期與美指開盤鐵律", notePath: NOTE_LIST_09 },
        svg: ""
      },
      {
        id: "sys_ui",
        code: "SYS-01",
        title: "29 課唯一看盤介面標準（已廢止 6 分屏 / EMA20）",
        badge: "憲法基準",
        judge: "四分屏（1D / 4H / 1H / 5M）＋ 紐約時區（America/New_York）＋ OANDA / 盈透源",
        action: "全圖唯一紅 EMA50，5M 掛三層 Traditional Pivot 純 P 軸（月紫/週深綠/日淺綠）＋ Weekly Open ＋ Killzones",
        ban: "嚴禁再掛已廢止的 EMA20 / 200 / 六分屏，先於 4H/1H 畫完 2+2 基礎地圖再切策略",
        source: { label: "📺 29課 · 01:11 | 精簡四分屏介面（對齊 L0 憲法）", notePath: NOTE_29 },
        svg: ""
      }
    ]
  },
  {
    id: "risk_bridge",
    tab: "🛡️ 08 期望值、風控與實戰銜接",
    title: "正期望值數學、倉位防守 ＆ Gate 1→Gate 2 閉環",
    sub: "新手村 1.7/3.1 ＋ v5 Day 4 ＋ 29 課｜光看攻略就能獨立執行",
    items: [
      {
        id: "rsk_ev_r_multiple",
        code: "RSK-01",
        title: "期望值公式、R 倍數爆發與非線性成長",
        badge: "數學底層",
        judge: "正期望值來自高盈虧比（≥ 3R）搭配主動風控（1:1 砍半至 -0.5R 可把 20R 推升至 70R），成長呈指數型而非線性",
        action: "以百筆大數樣本與盈利因子 PF 驗收系統，堅守 1:3R 目標不提前亂平並持續累積 1,000+ 張實戰圖庫",
        ban: "禁止以單筆輸贏否定系統，禁止高估短期暴富而在前期失望低谷放棄",
        source: { label: "📺 新手村3.1 · 00:10 | 期望落差陷阱 / v5_day4 · 41:47 | -0.5R 砍半爆發 70R", notePath: NOTE_V5_D4 },
        svg: ""
      },
      {
        id: "rsk_position_guard",
        code: "RSK-02",
        title: "單筆風險鎖死 0.3%–1% 與利潤墊攻守紀律",
        badge: "生死底線",
        judge: "只用虧得起的閒置資金操作，單筆風險鎖死 0.3%～1%（連虧 10 單仍剩 90% 本金），槓桿 1:30～1:100 已充裕",
        action: "每筆嚴格依止損距離反推手數，走壞即 -0.5R 砍半與連虧降倉，僅在累積利潤墊後適度提檔",
        ban: "禁止重倉滿槓桿（10% 風險連虧即瀕死），禁止借錢交易或虧損後報復性加倍攤平",
        source: { label: "📺 新手村1.7 · 00:00 | 風險本質與閒錢底線 / v5_day4 · 1:04:23 | 利潤墊拉風險鐵律", notePath: NOTE_NOV_17 },
        svg: ""
      },
      {
        id: "sys_bridge",
        code: "SYS-02",
        title: "基礎裸 K（地圖）× 三大策略（扳機）雙層分工",
        badge: "核心心法",
        judge: "基礎手冊（Gate 1）負責畫戰場邊界與障礙，實戰手冊（44 張圖）負責扣動扳機與動態移損",
        action: "① 先用 2+2 SNR / 趨勢線 / 供需區定空間與障礙 → ② 確認有 1:1.2R 空間 → ③ 套用 REV / BRK / LIQ",
        ban: "切勿把兩層混為一談，也切勿跳過地圖與 1:1.2R 障礙檢查直接切 5M 下單",
        source: { label: "📺 工具篇04 · 09:27 | 交易倫體系地位 / 29課 · 02:47 | 新三大招改動總覽", notePath: NOTE_29 },
        svg: ""
      }
    ]
  }
];

for (const _bSec of BASE_MANUAL_SECTIONS) {
  for (const _bIt of _bSec.items) {
    if (!STRATEGY_DIAGRAMS[_bIt.id]) {
      STRATEGY_DIAGRAMS[_bIt.id] = {
        imgCode: _bIt.code,
        title: _bIt.title,
        caption: `判：${String(_bIt.judge || "").replace(/；/g, "，")}；做：${String(_bIt.action || "").replace(/；/g, "，")}`,
        guardrail: String(_bIt.ban || "").replace(/；/g, "，"),
        source: _bIt.source ? { ..._bIt.source } : { label: "", notePath: "" },
        svg: _bIt.svg
      };
    }
  }
}

var BaseManualModal = class extends import_obsidian4.Modal {
  constructor(app, options = {}) {
    super(app);
    this.options = options;
    this.activeSecIdx = 0;
    this.activeItemIdx = 0;
    this.expandedSecs = /* @__PURE__ */ new Set([0]);
    this.editMode = false;
    this.ssotSaveTimer = null;
    this._commitSsotEdit = null;
    this.checkMap = this.loadChecks();
    this._keyHandler = null;
  }
  resolveLiveItem(item) {
    const ov = STRATEGY_DIAGRAMS[item.id] || null;
    const clean = (s) => String(s || "").replace(/；/g, "，").trim();
    let title = item.title;
    let judge = clean(item.judge);
    let action = clean(item.action);
    let ban = clean(item.ban);
    let source = item.source ? { ...item.source } : { label: "", notePath: "" };
    if (ov) {
      if (ov.title) {
        title = String(ov.title).replace(new RegExp(`^${item.code}\\s*[｜|]?\\s*`, "i"), "").trim() || item.title;
      }
      if (ov.caption) {
        const segs = String(ov.caption).split("；").map((x) => x.trim()).filter(Boolean);
        for (const seg of segs) {
          if (seg.startsWith("判：") || seg.startsWith("判:")) judge = clean(seg.replace(/^判[:：]\s*/, ""));
          else if (seg.startsWith("做：") || seg.startsWith("做:")) action = clean(seg.replace(/^做[:：]\s*/, ""));
          else if (seg.startsWith("禁：") || seg.startsWith("禁:")) ban = clean(seg.replace(/^禁[:：]\s*/, ""));
        }
      }
      if (typeof ov.guardrail === "string" && ov.guardrail.trim()) {
        ban = clean(ov.guardrail);
      }
      if (ov.source && (ov.source.label || ov.source.notePath)) {
        source = { ...source, ...ov.source };
      }
    }
    const baseSpec = {
      imgCode: item.code,
      title,
      svg: item.svg,
      caption: `判：${judge}；做：${action}`,
      guardrail: ban,
      source
    };
    const diagRef = { diagramKey: item.id };
    const imgSrc = resolveAutoImagePath(this.app, diagRef, baseSpec, BASE_IMG_DIR);
    const extSvg = !imgSrc ? resolveAutoSvgContent(this.app, diagRef, baseSpec, BASE_IMG_DIR) : "";
    const svg = extSvg || item.svg;
    return {
      ...item,
      title,
      judge,
      action,
      ban,
      source,
      imgSrc,
      svg,
      spec: { ...baseSpec, svg }
    };
  }
  flushEdit() {
    if (this.editMode && typeof this._commitSsotEdit === "function") {
      void this._commitSsotEdit();
      this._commitSsotEdit = null;
    }
    if (this.ssotSaveTimer) {
      window.clearTimeout(this.ssotSaveTimer);
      this.ssotSaveTimer = null;
    }
  }
  loadChecks() {
    try {
      const raw = localStorage.getItem(BASE_MANUAL_CHECKS_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (p && typeof p === "object") return p;
      }
    } catch {}
    return {};
  }
  saveChecks() {
    try {
      localStorage.setItem(BASE_MANUAL_CHECKS_KEY, JSON.stringify(this.checkMap));
    } catch {}
  }
  getCheck(id) {
    return this.checkMap[id] || "none";
  }
  getFlatEntries() {
    const out = [];
    BASE_MANUAL_SECTIONS.forEach((s, secIdx) => {
      s.items.forEach((it, itemIdx) => {
        out.push({ secIdx, itemIdx, sec: s, item: it });
      });
    });
    return out;
  }
  stepFlat(delta) {
    const flat = this.getFlatEntries();
    if (flat.length === 0) return;
    const cur = Math.max(
      0,
      flat.findIndex((e) => e.secIdx === this.activeSecIdx && e.itemIdx === this.activeItemIdx)
    );
    const nxt = flat[(cur + delta + flat.length) % flat.length];
    this.activeSecIdx = nxt.secIdx;
    this.activeItemIdx = nxt.itemIdx;
    this.expandedSecs.add(nxt.secIdx);
    this.render();
  }
  switchSection(idx) {
    const n = BASE_MANUAL_SECTIONS.length;
    if (n === 0) return;
    const target = ((idx % n) + n) % n;
    this.activeSecIdx = target;
    this.activeItemIdx = 0;
    this.expandedSecs.add(target);
    this.render();
  }
  setCheck(id, val, autoAdvance = false) {
    this.checkMap[id] = val;
    this.saveChecks();
    if (autoAdvance && val === "pass") {
      const sec = BASE_MANUAL_SECTIONS[this.activeSecIdx];
      if (sec && this.activeItemIdx < sec.items.length - 1) {
        this.activeItemIdx += 1;
      } else if (this.activeSecIdx < BASE_MANUAL_SECTIONS.length - 1) {
        this.activeSecIdx += 1;
        this.activeItemIdx = 0;
        this.expandedSecs.add(this.activeSecIdx);
      }
    }
    this.render();
  }
  openCurrentZoom(item) {
    const live = this.resolveLiveItem(item);
    const series = BASE_MANUAL_SECTIONS.flatMap((s) =>
      s.items.map((it) => {
        const li = this.resolveLiveItem(it);
        return {
          diagramKey: it.id,
          spec: {
            ...li.spec,
            caption: `判：${li.judge}；做：${li.action}；禁：${li.ban}`
          }
        };
      })
    );
    const initIdx = Math.max(0, series.findIndex((s) => s.diagramKey === item.id));
    new DiagramZoomModal(
      this.app,
      live.spec.title,
      live.spec,
      live.imgSrc || "",
      (p, hints) => {
        this.close();
        this.options.onOpenNote?.(p, hints);
      },
      `判：${live.judge}；做：${live.action}；禁：${live.ban}`,
      series,
      initIdx
    ).open();
  }
  onOpen() {
    this.modalEl.addClass("tos-replay-modal", "tos-stepper-modal", "tos-base-modal");
    syncHideWinBtns(this.modalEl, true);
    this._keyHandler = (ev) => {
      if (this.editMode) return;
      if (ev.target && ["INPUT", "TEXTAREA", "SELECT"].includes(ev.target.tagName)) return;
      if (document.querySelector(".modal.tos-diag-zoom-shell")) return;
      const sec = BASE_MANUAL_SECTIONS[this.activeSecIdx];
      const item = sec?.items?.[this.activeItemIdx];
      if (ev.key === "ArrowDown") {
        ev.preventDefault();
        this.stepFlat(1);
      } else if (ev.key === "ArrowUp") {
        ev.preventDefault();
        this.stepFlat(-1);
      } else if (ev.key === "ArrowRight") {
        ev.preventDefault();
        this.switchSection(this.activeSecIdx + 1);
      } else if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        this.switchSection(this.activeSecIdx - 1);
      } else if ((ev.key === " " || ev.key === "Enter") && item) {
        ev.preventDefault();
        this.setCheck(item.id, "pass", true);
      } else if ((ev.key === "x" || ev.key === "X") && item) {
        ev.preventDefault();
        this.setCheck(item.id, "veto", false);
      } else if (ev.key === "t" || ev.key === "T") {
        ev.preventDefault();
        cycleChartThemeMode();
      } else if ((ev.key === "z" || ev.key === "Z") && item) {
        ev.preventDefault();
        this.openCurrentZoom(item);
      } else if (ev.key === "r" || ev.key === "R") {
        ev.preventDefault();
        this.checkMap = {};
        this.saveChecks();
        this.render();
      } else if (/^[1-9]$/.test(ev.key)) {
        const idx = Number(ev.key) - 1;
        if (idx >= 0 && idx < BASE_MANUAL_SECTIONS.length) {
          ev.preventDefault();
          this.switchSection(idx);
        }
      }
    };
    window.addEventListener("keydown", this._keyHandler);
    this.render();
  }
  onClose() {
    this.flushEdit();
    if (this._keyHandler) {
      window.removeEventListener("keydown", this._keyHandler);
      this._keyHandler = null;
    }
    syncHideWinBtns(this.modalEl, false);
    this.contentEl.empty();
  }
  render() {
    this.flushEdit();
    const { contentEl } = this;
    contentEl.empty();
    const sec = BASE_MANUAL_SECTIONS[this.activeSecIdx] || BASE_MANUAL_SECTIONS[0];
    const safeIdx = Math.max(0, Math.min(sec.items.length - 1, this.activeItemIdx));
    const rawItem = sec.items[safeIdx] || sec.items[0];
    const item = this.resolveLiveItem(rawItem);

    const allItems = BASE_MANUAL_SECTIONS.flatMap((s) => s.items);
    const passCount = allItems.filter((x) => this.getCheck(x.id) === "pass").length;

    const shell = contentEl.createDiv({ cls: "tos-stepper-shell" });

    // 頂部單列極簡工具列（左：麵包屑；右：影片/筆記/放大/配色/編輯）
    const topBar = shell.createDiv({ cls: "tos-stepper-top tos-base-top" });
    const crumb = topBar.createDiv({ cls: "tos-base-crumb" });
    crumb.createSpan({ cls: "tos-base-brand", text: "📘 基礎手冊" });
    crumb.createSpan({ cls: "tos-base-sep", text: "›" });
    crumb.createSpan({ cls: "tos-base-sec-crumb", text: sec.tab });
    crumb.createSpan({ cls: "tos-base-sep", text: "›" });
    crumb.createSpan({ cls: "tos-base-item-crumb", text: item.title });

    const rightGrp = topBar.createDiv({ cls: "tos-stepper-edit-grp" });
    if (item.source) {
      const navTitle = `${item.code}｜${item.title}`;
      const navJumps = resolveDiagramVideoJumps(item.source);
      const navNotes = this.options.onOpenNote ? resolveDiagramNotes(item.source) : [];
      if (navJumps.length > 0) {
        const first = navJumps[0];
        const playBtn = rightGrp.createEl("button", {
          cls: "tos-diag-action-btn is-primary",
          text: navJumps.length > 1 ? `▶ ${first.timeLabel} (+${navJumps.length - 1})` : `▶ ${first.timeLabel}`,
          title: `直跳原課影片定位：\n${navJumps.map((j) => `• ${j.courseLabel} ${j.timeLabel}：${j.topic}`).join("\n")}`
        });
        playBtn.type = "button";
        schedulePrewarmVideoJumps(navJumps, 260);
        playBtn.onmouseenter = () => schedulePrewarmVideoJumps(navJumps, 0);
        playBtn.onclick = (ev) => {
          ev.stopPropagation();
          new VideoJumpModal(this.app, navTitle, navJumps, 0, this.options.onOpenNote).open();
        };
      }
      renderNotesActionBtn(
        rightGrp,
        navNotes,
        (p, hints) => {
          this.close();
          this.options.onOpenNote?.(p, hints);
        },
        navJumps,
        navTitle
      );
    }
    const themeBtn = rightGrp.createEl("button", { cls: "tos-stepper-edit-btn tos-chart-theme-btn" });
    themeBtn.type = "button";
    themeBtn.onclick = () => cycleChartThemeMode();
    applyChartThemeMode(getChartThemeMode(), false);

    const editBtn = rightGrp.createEl("button", {
      cls: `tos-stepper-edit-btn ${this.editMode ? "is-active" : ""}`,
      text: this.editMode ? "✓ 完成" : "✏️ 編輯",
      title: this.editMode ? "結束編輯並同步存檔至 trading-os-config.json" : "編輯目前條目的標題、判/做/禁與跳轉時間戳"
    });
    editBtn.type = "button";
    editBtn.onclick = () => {
      this.flushEdit();
      this.editMode = !this.editMode;
      this.render();
    };

    const zoomBtn = rightGrp.createEl("button", {
      cls: "tos-stepper-edit-btn",
      text: "⛶ 放大",
      title: "放大檢視 (Z)"
    });
    zoomBtn.type = "button";
    zoomBtn.onclick = (ev) => {
      ev.stopPropagation();
      this.openCurrentZoom(rawItem);
    };

    // 主體兩欄（完全複用實戰手冊 .tos-stepper-main / left / right）
    const main = shell.createDiv({ cls: "tos-stepper-main" });
    const leftCol = main.createDiv({ cls: "tos-stepper-left" });

    const outlineHdr = leftCol.createDiv({ cls: "tos-base-outline-hdr" });
    const allExpanded = this.expandedSecs.size >= BASE_MANUAL_SECTIONS.length;
    const allCollapsed = this.expandedSecs.size === 0;
    const isFocusSec = this.expandedSecs.size === 1 && this.expandedSecs.has(this.activeSecIdx);
    const baseSeg = outlineHdr.createDiv({ cls: "tos-outline-lvl-seg" });
    const bUp = baseSeg.createEl("button", {
      cls: "tos-outline-lvl-btn",
      text: "▲",
      title: "收合全部章節"
    });
    bUp.type = "button";
    bUp.disabled = allCollapsed;
    bUp.onclick = () => {
      this.expandedSecs = new Set();
      this.render();
    };
    const bDn = baseSeg.createEl("button", {
      cls: "tos-outline-lvl-btn",
      text: "▼",
      title: "展開全部章節"
    });
    bDn.type = "button";
    bDn.disabled = allExpanded;
    bDn.onclick = () => {
      this.expandedSecs = new Set(BASE_MANUAL_SECTIONS.map((_, i) => i));
      this.render();
    };
    const bCur = baseSeg.createEl("button", {
      cls: `tos-outline-lvl-btn ${isFocusSec ? "is-active" : ""}`,
      text: "◎",
      title: "僅展本章（專注目前章節）"
    });
    bCur.type = "button";
    bCur.onclick = () => {
      this.expandedSecs = new Set([this.activeSecIdx]);
      this.render();
    };

    const outline = leftCol.createDiv({ cls: "tos-stepper-checklist tos-base-outline" });
    let activeRowEl = null;
    BASE_MANUAL_SECTIONS.forEach((s, sIdx) => {
      const isExpanded = this.expandedSecs.has(sIdx);
      const isActiveSec = sIdx === this.activeSecIdx;
      const secPass = s.items.filter((x) => this.getCheck(x.id) === "pass").length;
      const secVeto = s.items.filter((x) => this.getCheck(x.id) === "veto").length;
      const isAllPass = s.items.length > 0 && secPass === s.items.length && secVeto === 0;

      const grp = outline.createDiv({
        cls: `tos-base-sec-group ${isActiveSec ? "is-active-sec" : ""}`
      });
      const secBtn = grp.createEl("button", {
        cls: `tos-base-sec-hdr ${isExpanded ? "is-open" : ""}${isActiveSec ? " is-active" : ""}`
      });
      secBtn.type = "button";
      secBtn.createSpan({ cls: "tos-base-sec-caret", text: isExpanded ? "▾" : "▸" });
      secBtn.createSpan({ cls: "tos-base-sec-name", text: s.tab });
      secBtn.createSpan({
        cls: `tos-base-sec-prog${isAllPass ? " is-done" : ""}${secVeto > 0 ? " is-veto" : ""}`,
        text: secVeto > 0 ? "紅線" : `${secPass}/${s.items.length}`
      });
      secBtn.onclick = () => {
        if (this.expandedSecs.has(sIdx)) {
          this.expandedSecs.delete(sIdx);
        } else {
          this.expandedSecs.add(sIdx);
        }
        this.render();
      };

      if (isExpanded) {
        const itemsWrap = grp.createDiv({ cls: "tos-base-sec-items" });
        s.items.forEach((it, iIdx) => {
          const st = this.getCheck(it.id);
          const isCur = isActiveSec && iIdx === safeIdx;
          const row = itemsWrap.createEl("button", {
            cls: `tos-stepper-check-item tos-base-outline-item ${isCur ? "is-active" : ""}${st === "pass" ? " is-pass" : ""}${st === "veto" ? " is-veto" : ""}`
          });
          row.type = "button";
          const dot = row.createSpan({
            cls: `tos-stepper-check-state${st ? " is-" + st : ""}`,
            text: st === "pass" ? "✓" : st === "veto" ? "✕" : "○",
            title: "點擊切換通過 / 犯規 / 未驗"
          });
          dot.onclick = (ev) => {
            ev.stopPropagation();
            const nxt = st === "none" ? "pass" : st === "pass" ? "veto" : "none";
            this.activeSecIdx = sIdx;
            this.activeItemIdx = iIdx;
            this.setCheck(it.id, nxt, false);
          };
          row.createSpan({ cls: "tos-stepper-check-title", text: this.resolveLiveItem(it).title });
          row.onclick = () => {
            this.activeSecIdx = sIdx;
            this.activeItemIdx = iIdx;
            this.render();
          };
          if (isCur) activeRowEl = row;
        });
      }
    });
    if (activeRowEl) {
      requestAnimationFrame(() => {
        activeRowEl?.scrollIntoView({ block: "nearest" });
      });
    }

    const actBar = leftCol.createDiv({ cls: "tos-stepper-act-bar" });
    const passBtn = actBar.createEl("button", {
      cls: "tos-stepper-act-btn is-pass",
      text: "✓ 通過 (Space)"
    });
    passBtn.type = "button";
    passBtn.onclick = () => this.setCheck(item.id, "pass", true);
    const vetoBtn = actBar.createEl("button", {
      cls: "tos-stepper-act-btn is-veto",
      text: "✕ 犯規 (X)"
    });
    vetoBtn.type = "button";
    vetoBtn.onclick = () => this.setCheck(item.id, "veto", false);
    const rstBtn = actBar.createEl("button", {
      cls: "tos-stepper-act-btn is-reset",
      text: "↺",
      title: "清空基礎手冊全部打勾狀態 (R)"
    });
    rstBtn.type = "button";
    rstBtn.onclick = () => {
      this.checkMap = {};
      this.saveChecks();
      this.render();
    };

    const rightCol = main.createDiv({ cls: "tos-stepper-right" });
    const body = rightCol.createDiv({ cls: "tos-stepper-vis-body" });
    if (item.imgSrc) {
      const img = body.createEl("img", { cls: "tos-stepper-img" });
      img.src = item.imgSrc;
      img.alt = item.title;
      body.title = "點擊放大檢視圖解 (Z)";
    } else {
      body.innerHTML = item.svg;
      body.title = "點擊放大檢視結構圖解 (Z)";
    }
    if (allItems.length > 1) {
      body.style.position = "relative";
      const prevBtn = body.createEl("button", { cls: "tos-diag-nav-btn is-prev", text: "‹" });
      prevBtn.type = "button";
      prevBtn.title = "上一條標準 (↑)";
      prevBtn.onclick = (ev) => {
        ev.stopPropagation();
        this.stepFlat(-1);
      };
      const nextBtn = body.createEl("button", { cls: "tos-diag-nav-btn is-next", text: "›" });
      nextBtn.type = "button";
      nextBtn.title = "下一條標準 (↓)";
      nextBtn.onclick = (ev) => {
        ev.stopPropagation();
        this.stepFlat(1);
      };
    }
    body.onclick = (ev) => {
      ev.stopPropagation();
      this.openCurrentZoom(rawItem);
    };

    if (this.editMode) {
      const panel = rightCol.createDiv({ cls: "tos-stepper-ssot-edit tos-diag-edit-panel" });
      let lastInp = null;
      const fmtCtrl = renderSmartFormatBar(panel, () => lastInp);
      const mkRow = (lblCls, lblText, val, ph) => {
        const r = panel.createDiv({ cls: "tos-diag-edit-row" });
        r.createSpan({ cls: `tos-diag-edit-lbl ${lblCls}`, text: lblText });
        const inp = r.createEl("input", { cls: "tos-diag-edit-input", type: "text" });
        inp.value = val;
        inp.placeholder = ph;
        return inp;
      };
      const tInp = mkRow("is-title", "標題", item.title, "圖解標題...");
      const jInp = mkRow("is-judge", "判", item.judge, "判斷條件...");
      const aInp = mkRow("is-act", "做", item.action, "執行動作...");
      const bInp = mkRow("is-ban", "禁", item.ban, "紅線禁令...");
      const srcRow = panel.createDiv({ cls: "tos-diag-edit-row" });
      srcRow.createSpan({ cls: "tos-diag-edit-lbl is-src", text: "跳轉" });
      const srcHost = srcRow.createDiv({ cls: "tos-diag-edit-input" });
      srcHost.style.padding = "6px 8px";
      renderVideoSourceEditor(srcHost, {
        getValue: () => item.source?.label || "",
        setValue: (next) => {
          const nextVal = next || "";
          item.source.label = nextVal;
          fmtCtrl.setSaveState(true);
          void saveGlobalDiagMetaOverride(this.app, item.id, {
            imgCode: item.code,
            sourceLabel: nextVal
          }).then((res) => {
            fmtCtrl.setSaveState(false, res && !res.ok ? res.err : "");
          });
        },
        defaultValue: "",
        notePath: item.source?.notePath || "",
        getDefaultTopic: () => tInp?.value || item.title || ""
      });
      lastInp = jInp;
      const cleanSeg = (v) => String(v || "").replace(/；/g, "，").trim();
      const commitSsot = (immediate = false) => {
        const capSegs = [];
        if (cleanSeg(jInp.value)) capSegs.push(`判：${cleanSeg(jInp.value)}`);
        if (cleanSeg(aInp.value)) capSegs.push(`做：${cleanSeg(aInp.value)}`);
        const patch = {
          title: tInp.value.trim(),
          caption: capSegs.join("；"),
          guardrail: cleanSeg(bInp.value)
        };
        const fmtIssue = [tInp.value, jInp.value, aInp.value, bInp.value].map(checkFormatIssues).find(Boolean) || "";
        fmtCtrl.setWarn(fmtIssue);
        fmtCtrl.setSaveState(true);
        if (this.ssotSaveTimer) window.clearTimeout(this.ssotSaveTimer);
        if (immediate) {
          this.ssotSaveTimer = null;
          return saveGlobalDiagMetaOverride(this.app, item.id, patch).then((res) => {
            fmtCtrl.setSaveState(false, res && !res.ok ? res.err : "");
          });
        }
        this.ssotSaveTimer = window.setTimeout(() => {
          this.ssotSaveTimer = null;
          void saveGlobalDiagMetaOverride(this.app, item.id, patch).then((res) => {
            fmtCtrl.setSaveState(false, res && !res.ok ? res.err : "");
          });
        }, 350);
      };
      this._commitSsotEdit = () => commitSsot(true);
      [tInp, jInp, aInp, bInp].forEach((inp) => {
        inp.onfocus = () => { lastInp = inp; };
        inp.oninput = () => commitSsot(false);
        inp.onblur = () => commitSsot(true);
      });
    } else {
      const triBar = rightCol.createDiv({ cls: "tos-stepper-tri-bar" });
      renderHighlightedCaption(triBar, `判：${item.judge}；做：${item.action}；禁：${item.ban}`);
    }
  }
};
var StrategyReplayModal = class extends import_obsidian4.Modal {
  constructor(app, options = {}) {
    super(app);
    __publicField(this, "state");
    __publicField(this, "options");
    __publicField(this, "activeDiagramIdx", 0);
    __publicField(this, "editMode", false);
    __publicField(this, "overrides", {});
    __publicField(this, "configBroken", false);
    __publicField(this, "saveTimer", null);
    __publicField(this, "checkMap", {});
    __publicField(this, "calcState", { entry: "", sl: "" });
    __publicField(this, "expandedPlaybooks", new Set());
    __publicField(this, "expandedStages", new Set());
    this.options = options;
    this.state = loadSavedState();
    this.checkMap = this.loadManualChecks();
    this.calcState = this.loadCalcPrices();
    const initPb = this.getPlaybook();
    if (initPb) {
      this.expandedPlaybooks.add(initPb.id);
      const initStage = Math.max(0, Math.min(initPb.stages.length - 1, this.state.activeStage || 0));
      this.expandedStages.add(`${initPb.id}::${initStage}`);
    }
  }
  stageKey(pbId, sIdx) {
    return `${pbId}::${sIdx}`;
  }
  ensureExpanded(pbId, sIdx) {
    this.expandedPlaybooks.add(pbId);
    if (typeof sIdx === "number") this.expandedStages.add(this.stageKey(pbId, sIdx));
  }
  getPlaybookStats(pb) {
    let pass = 0, veto = 0, total = 0;
    for (const st of pb.stages) {
      const s = this.getStageStats(pb, st);
      pass += s.pass;
      veto += s.veto;
      total += s.total;
    }
    return { pass, veto, total };
  }
  loadManualChecks() {
    try {
      const raw = localStorage.getItem("tos_stepper_checks_v1");
      if (raw) {
        const p = JSON.parse(raw);
        if (p && typeof p === "object" && !Array.isArray(p)) return p;
      }
    } catch {
    }
    return {};
  }
  saveManualChecks() {
    try {
      localStorage.setItem("tos_stepper_checks_v1", JSON.stringify(this.checkMap));
    } catch {
    }
  }
  getAvoidCount() {
    try {
      return Math.max(0, Number(localStorage.getItem("tos_stepper_avoid_v1") || 0) || 0);
    } catch {
      return 0;
    }
  }
  incAvoidCount() {
    const next = this.getAvoidCount() + 1;
    try {
      localStorage.setItem("tos_stepper_avoid_v1", String(next));
    } catch {
    }
    return next;
  }
  loadCalcPrices() {
    try {
      const raw = localStorage.getItem("tos_stepper_calc_v1");
      if (raw) {
        const p = JSON.parse(raw);
        if (p && typeof p === "object") return { entry: String(p.entry || ""), sl: String(p.sl || "") };
      }
    } catch {
    }
    return { entry: "", sl: "" };
  }
  saveCalcPrices() {
    try {
      localStorage.setItem("tos_stepper_calc_v1", JSON.stringify(this.calcState));
    } catch {
    }
  }
  checkKey(pb, stage, ref) {
    return `${pb.id}::${stage.id}::${ref.id}`;
  }
  getItemStatus(pb, stage, ref) {
    return this.checkMap[this.checkKey(pb, stage, ref)] || "";
  }
  setItemStatus(pb, stage, ref, st) {
    const k = this.checkKey(pb, stage, ref);
    if (!st) delete this.checkMap[k];
    else this.checkMap[k] = st;
    this.saveManualChecks();
  }
  resetPlaybookChecks(pb) {
    const prefix = `${pb.id}::`;
    for (const k of Object.keys(this.checkMap)) {
      if (k.startsWith(prefix)) delete this.checkMap[k];
    }
    this.saveManualChecks();
    this.activeDiagramIdx = 0;
    this.state.activeStage = 0;
    saveState(this.state);
  }
  getStageStats(pb, stage) {
    const eff = this.getEffectiveStage(pb, stage);
    const refs = eff.diagrams || [];
    let pass = 0, veto = 0;
    for (const r of refs) {
      const st = this.getItemStatus(pb, eff, r);
      if (st === "pass") pass++;
      else if (st === "veto") veto++;
    }
    return { pass, veto, total: refs.length };
  }
  getPlaybookGate(pb) {
    let reqTotal = 0, reqPass = 0, anyVeto = false;
    pb.stages.forEach((st, idx) => {
      const s = this.getStageStats(pb, st);
      if (s.veto > 0) anyVeto = true;
      if (idx <= 1) {
        reqTotal += s.total;
        reqPass += s.pass;
      }
    });
    return { reqTotal, reqPass, anyVeto, approved: !anyVeto && reqTotal > 0 && reqPass >= reqTotal };
  }
  markCurrentAndAdvance(status) {
    const pb = this.getPlaybook();
    const stage = this.getEffectiveStage(pb, this.getRawStage());
    const refs = stage.diagrams || [];
    if (!refs.length) return;
    const safeIdx = Math.max(0, Math.min(refs.length - 1, this.activeDiagramIdx));
    const curRef = refs[safeIdx];
    const curSt = this.getItemStatus(pb, stage, curRef);
    const nextSt = curSt === status ? "" : status;
    this.setItemStatus(pb, stage, curRef, nextSt);
    if (nextSt === "pass") {
      if (safeIdx < refs.length - 1) {
        this.activeDiagramIdx = safeIdx + 1;
      } else if (this.state.activeStage < pb.stages.length - 1) {
        this.state.activeStage += 1;
        this.activeDiagramIdx = 0;
        this.ensureExpanded(pb.id, this.state.activeStage);
        saveState(this.state);
      }
    }
    this.render();
  }
  isTypingInInput() {
    const ae = document.activeElement;
    if (!ae) return false;
    const tag = String(ae.tagName || "").toUpperCase();
    return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || ae.isContentEditable;
  }
  // ---------------------------------------------------------------- 設定檔 I/O
  async loadConfigFile() {
    const adapter = this.app.vault.adapter;
    try {
      if (await adapter.exists(STEPPER_CONFIG_PATH)) {
        const raw = String(await adapter.read(STEPPER_CONFIG_PATH));
        const parsed = raw.trim() ? JSON.parse(raw) : {};
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
          throw new Error("\u9802\u5C64\u5FC5\u9808\u662F\u7269\u4EF6 { }");
        }
        this.overrides = parsed;
      } else {
        this.overrides = {};
        await adapter.write(STEPPER_CONFIG_PATH, "{}\n");
      }
    } catch (e) {
      this.configBroken = true;
      this.overrides = {};
      new import_obsidian4.Notice(`${STEPPER_CONFIG_PATH} \u8B80\u53D6\u5931\u6557\uFF0C\u66AB\u7528\u7A0B\u5F0F\u9810\u8A2D\u503C\uFF08\u4E0D\u6703\u8986\u5BEB\u8A72\u6A94\uFF09\uFF1A${e?.message || e}`, 8e3);
    }
  }
  scheduleSave() {
    if (this.configBroken) return;
    if (this.saveTimer !== null) window.clearTimeout(this.saveTimer);
    this.saveTimer = window.setTimeout(() => {
      this.saveTimer = null;
      void this.flushSave();
    }, 400);
  }
  async flushSave() {
    if (this.configBroken) return;
    try {
      await this.app.vault.adapter.write(STEPPER_CONFIG_PATH, JSON.stringify(this.overrides, null, 2) + "\n");
    } catch (e) {
      new import_obsidian4.Notice(`\u5BEB\u5165 ${STEPPER_CONFIG_PATH} \u5931\u6557\uFF1A${e?.message || e}`);
    }
  }
  // ---------------------------------------------------------------- 資料存取
  getPlaybook() {
    const livePbs = buildLiveStepperPlaybooks();
    return livePbs.find((p) => p.id === this.state.playbookId) || livePbs[0];
  }
  getRawStage() {
    const pb = this.getPlaybook();
    const idx = Math.max(0, Math.min(pb.stages.length - 1, this.state.activeStage));
    return pb.stages[idx];
  }
  /** 共用步驟存到 `<commonKey>::<stageId>`，其餘為 `<playbookId>::<stageId>` */
  overrideKey(pb, st) {
    return st.common && pb.commonKey ? `${pb.commonKey}::${st.id}` : `${pb.id}::${st.id}`;
  }
  getTabLabel(pb) {
    const ov = this.overrides[`pbTab::${pb.id}`];
    return typeof ov?.headline === "string" && ov.headline.trim() ? ov.headline : pb.tabLabel;
  }
  setTabLabel(pbId, val) {
    this.overrides[`pbTab::${pbId}`] = { headline: val };
    this.scheduleSave();
  }
  getEffectiveStage(pb, base) {
    const ov = this.overrides[this.overrideKey(pb, base)];
    if (!ov) return base;
    return {
      ...base,
      pill: typeof ov.pill === "string" && ov.pill.trim() ? ov.pill : base.pill,
      headline: typeof ov.headline === "string" && ov.headline.trim() ? ov.headline : base.headline,
      watch: Array.isArray(ov.watch) ? ov.watch : base.watch,
      action: Array.isArray(ov.action) ? ov.action : base.action,
      veto: Array.isArray(ov.veto) ? ov.veto : base.veto,
      diagrams: Array.isArray(ov.diagrams) ? ov.diagrams : base.diagrams
    };
  }
  updateStageOverride(field, val) {
    const key = this.overrideKey(this.getPlaybook(), this.getRawStage());
    const cur = { ...this.overrides[key] || {} };
    cur[field] = val;
    this.overrides[key] = cur;
    this.scheduleSave();
  }
  resetCurrentStageOverride() {
    const pb = this.getPlaybook();
    let changed = false;
    for (const key of [this.overrideKey(pb, this.getRawStage()), `pbTab::${pb.id}`]) {
      if (this.overrides[key]) {
        delete this.overrides[key];
        changed = true;
      }
    }
    if (changed) {
      this.scheduleSave();
      this.activeDiagramIdx = 0;
      new import_obsidian4.Notice("\u5DF2\u9084\u539F\u6B64\u6B65\u9A5F\u8207\u62DB\u5F0F\u540D\u7A31\u70BA\u9810\u8A2D\u503C");
      this.render();
    }
  }
  copyConfigJson() {
    const json = JSON.stringify(this.overrides, null, 2);
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(json).then(
        () => new import_obsidian4.Notice("\u5DF2\u8907\u88FD\u76EE\u524D\u8A2D\u5B9A JSON"),
        () => new import_obsidian4.Notice("\u8907\u88FD\u5931\u6557\uFF0C\u8ACB\u6AA2\u67E5\u6B0A\u9650")
      );
    } else {
      new import_obsidian4.Notice("\u526A\u8CBC\u7C3F\u4E0D\u53EF\u7528");
    }
  }
  // ---------------------------------------------------------------- 生命週期
  onOpen() {
    this.modalEl.addClass("tos-replay-modal", "tos-stepper-modal");
    syncHideWinBtns(this.modalEl, true);
    const guardKey = () => this.editMode || this.isTypingInInput();
    this.scope.register([], "ArrowLeft", () => {
      if (guardKey()) return true;
      this.switchStage(this.state.activeStage - 1);
      return false;
    });
    this.scope.register([], "ArrowRight", () => {
      if (guardKey()) return true;
      this.switchStage(this.state.activeStage + 1);
      return false;
    });
    this.scope.register([], "ArrowUp", () => {
      if (guardKey()) return true;
      this.stepFlatDiag(-1);
      return false;
    });
    this.scope.register([], "ArrowDown", () => {
      if (guardKey()) return true;
      this.stepFlatDiag(1);
      return false;
    });
    this.scope.register([], " ", () => {
      if (guardKey()) return true;
      this.markCurrentAndAdvance("pass");
      return false;
    });
    this.scope.register([], "Enter", () => {
      if (guardKey()) return true;
      this.markCurrentAndAdvance("pass");
      return false;
    });
    for (const k of ["x", "X"]) {
      this.scope.register([], k, () => {
        if (guardKey()) return true;
        this.markCurrentAndAdvance("veto");
        return false;
      });
    }
    for (const k of ["t", "T"]) {
      this.scope.register([], k, () => {
        if (guardKey()) return true;
        cycleChartThemeMode();
        return false;
      });
    }
    for (const k of ["z", "Z"]) {
      this.scope.register([], k, () => {
        if (guardKey()) return true;
        const vis = this.contentEl.querySelector(".tos-stepper-vis-body");
        if (vis) vis.click();
        return false;
      });
    }
    for (const k of ["r", "R"]) {
      this.scope.register([], k, () => {
        if (guardKey()) return true;
        this.resetPlaybookChecks(this.getPlaybook());
        new import_obsidian4.Notice("\u5DF2\u91CD\u7F6E\u672C\u8F2A\u6AA2\u6838\u9032\u5EA6");
        this.render();
        return false;
      });
    }
    ["1", "2", "3", "4"].forEach((k, idx) => {
      this.scope.register([], k, () => {
        if (guardKey()) return true;
        this.switchStage(idx);
        return false;
      });
    });
    void this.loadConfigFile().then(() => this.render());
  }
  onClose() {
    syncHideWinBtns(this.modalEl, false);
    if (this.editMode && typeof this._commitSsotEdit === "function") {
      void this._commitSsotEdit();
      this._commitSsotEdit = null;
    }
    if (this.ssotSaveTimer) { window.clearTimeout(this.ssotSaveTimer); this.ssotSaveTimer = null; }
    if (this._onDiagMetaUpdated) {
      window.removeEventListener("tos:diag-meta-updated", this._onDiagMetaUpdated);
      this._onDiagMetaUpdated = null;
    }
    if (this.saveTimer !== null) {
      window.clearTimeout(this.saveTimer);
      this.saveTimer = null;
      void this.flushSave();
    }
    this.contentEl.empty();
  }
  switchPlaybook(id) {
    const target = buildLiveStepperPlaybooks().find((p) => p.id === id);
    if (!target) return;
    if (this.editMode && typeof this._commitSsotEdit === "function") { void this._commitSsotEdit(); this._commitSsotEdit = null; }
    this.state.playbookId = target.id;
    this.state.activeStage = Math.max(0, Math.min(target.stages.length - 1, this.state.activeStage));
    this.activeDiagramIdx = 0;
    this.expandedPlaybooks.add(target.id);
    target.stages.forEach((_, i) => this.expandedStages.add(this.stageKey(target.id, i)));
    saveState(this.state);
    this.render();
  }
  stepFlatDiag(delta) {
    const pb = this.getPlaybook();
    const flat = [];
    pb.stages.forEach((rawSt, sIdx) => {
      const eff = this.getEffectiveStage(pb, rawSt);
      (eff.diagrams || []).forEach((_, dIdx) => flat.push({ sIdx, dIdx }));
    });
    if (flat.length === 0) return;
    const cur = Math.max(0, flat.findIndex((e) => e.sIdx === this.state.activeStage && e.dIdx === this.activeDiagramIdx));
    const nxt = flat[(cur + delta + flat.length) % flat.length];
    this.state.activeStage = nxt.sIdx;
    this.activeDiagramIdx = nxt.dIdx;
    this.ensureExpanded(pb.id, nxt.sIdx);
    saveState(this.state);
    this.render();
  }
  switchStage(idx) {
    const pb = this.getPlaybook();
    const clamped = Math.max(0, Math.min(pb.stages.length - 1, idx));
    this.ensureExpanded(pb.id, clamped);
    if (this.editMode && typeof this._commitSsotEdit === "function") { void this._commitSsotEdit(); this._commitSsotEdit = null; }
    this.state.activeStage = clamped;
    this.activeDiagramIdx = 0;
    saveState(this.state);
    this.render();
  }
  // ---------------------------------------------------------------- 圖解
  resolveRef(id) {
    const extra = STEPPER_EXTRA_DIAGRAMS[id];
    if (!extra) {
      const item2 = { diagramKey: id };
      return { spec: resolveDiagramSpec(item2), item: item2, usingFallback: false };
    }
    const base = extraBaseSpec(id, extra);
    const item = { diagramKey: id };
    const own = resolveAutoImagePath(this.app, item, base) || resolveAutoSvgContent(this.app, item, base);
    if (own) return { spec: base, item, extra, usingFallback: false };
    const fbItem = { diagramKey: extra.fallback };
    const fbSpec = resolveDiagramSpec(fbItem);
    if (fbSpec) return { spec: fbSpec, item: fbItem, extra, usingFallback: true };
    return { spec: base, item, extra, usingFallback: false };
  }
  renderDiagramEditor(container, stage) {
    const editor = container.createDiv({ cls: "tos-stepper-vis-edit" });
    editor.createDiv({ cls: "tos-stepper-vis-edit-title", text: "\u{1F5BC}\uFE0F \u5716\u89E3\u6E05\u55AE\u8207\u9806\u5E8F\uFF08\u9EDE\u5217\u53EF\u5207\u63DB\u53F3\u6B04\u7DE8\u8F2F\uFF09" });
    const list = editor.createDiv({ cls: "tos-stepper-vis-edit-list" });
    const refs = stage.diagrams.map((d) => ({ ...d }));
    const safeIdx = Math.max(0, Math.min(refs.length - 1, this.activeDiagramIdx));
    if (refs.length === 0) {
      list.createDiv({ cls: "tos-diag-placeholder", text: "\u5C1A\u672A\u8A2D\u5B9A\u4EFB\u4F55\u5716\u89E3\uFF0C\u8ACB\u5F9E\u4E0B\u65B9\u52A0\u5165" });
    }
    refs.forEach((r, idx) => {
      const { spec } = this.resolveRef(r.id);
      const row = list.createDiv({ cls: `tos-stepper-vis-edit-row ${idx === safeIdx ? "is-active" : ""}` });
      row.onclick = () => {
        this.activeDiagramIdx = idx;
        this.render();
      };
      row.createSpan({ cls: "tos-diag-code-pill", text: chipCode(r) });
      row.createSpan({
        cls: "tos-stepper-check-title",
        text: String(spec?.title || r.label || r.id).split("\uFF5C")[0].trim(),
        title: String(spec?.title || r.label || r.id)
      });
      const upBtn = row.createEl("button", { cls: "tos-stepper-edit-btn", text: "\u2191", title: "\u4E0A\u79FB" });
      upBtn.type = "button";
      upBtn.disabled = idx === 0;
      upBtn.onclick = (ev) => {
        ev.stopPropagation();
        const next = [...refs];
        [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
        this.updateStageOverride("diagrams", next);
        this.activeDiagramIdx = idx - 1;
        this.render();
      };
      const dnBtn = row.createEl("button", { cls: "tos-stepper-edit-btn", text: "\u2193", title: "\u4E0B\u79FB" });
      dnBtn.type = "button";
      dnBtn.disabled = idx === refs.length - 1;
      dnBtn.onclick = (ev) => {
        ev.stopPropagation();
        const next = [...refs];
        [next[idx + 1], next[idx]] = [next[idx], next[idx + 1]];
        this.updateStageOverride("diagrams", next);
        this.activeDiagramIdx = idx + 1;
        this.render();
      };
      const delBtn = row.createEl("button", { cls: "tos-stepper-edit-btn is-danger", text: "\u2715", title: "\u79FB\u9664\u6B64\u5716" });
      delBtn.type = "button";
      delBtn.onclick = (ev) => {
        ev.stopPropagation();
        const next = refs.filter((_, j) => j !== idx);
        this.updateStageOverride("diagrams", next);
        this.activeDiagramIdx = Math.max(0, Math.min(this.activeDiagramIdx, next.length - 1));
        this.render();
      };
    });
    const addRow = editor.createDiv({ cls: "tos-stepper-vis-add-row" });
    const sel = addRow.createEl("select", { cls: "tos-stepper-edit-select" });
    for (const opt of getCatalogOptions()) {
      sel.createEl("option", { value: opt.key, text: opt.text });
    }
    const addBtn = addRow.createEl("button", { cls: "tos-stepper-edit-btn is-active", text: "\uFF0B \u52A0\u5165" });
    addBtn.type = "button";
    addBtn.onclick = () => {
      const key = sel.value;
      const extra = STEPPER_EXTRA_DIAGRAMS[key];
      const spec = extra ? null : resolveDiagramSpec({ diagramKey: key });
      if (!extra && !spec) return;
      const label = extra ? `${key} ${extra.title}` : `${spec.imgCode} ${spec.title.split("\uFF5C")[0]}`;
      const next = [...refs, { id: key, label }];
      this.updateStageOverride("diagrams", next);
      this.activeDiagramIdx = next.length - 1;
      this.render();
    };
  }
  renderDiagramBox(container, stage) {
    const refs = stage.diagrams;

    if (refs.length === 0) {
      const body2 = container.createDiv({ cls: "tos-stepper-vis-body" });
      body2.createDiv({ cls: "tos-diag-placeholder", text: "\u7121\u5716\u89E3\uFF08\u8ACB\u65BC\u4E0A\u65B9\u52A0\u5165\u5716\u89E3\uFF09" });
      return;
    }
    const safeIdx = Math.max(0, Math.min(refs.length - 1, this.activeDiagramIdx));
    const currentRef = refs[safeIdx];
    const { spec, item, extra, usingFallback } = this.resolveRef(currentRef.id);
    const displayTitle = (usingFallback && spec?.title) ? spec.title : (extra?.title || spec?.title || currentRef.label);
    const displayCaptionRaw = (usingFallback && spec?.caption) ? spec.caption : (extra?.caption || spec?.caption || "");
    if (extra && usingFallback && spec) {
      container.createDiv({
        cls: "tos-stepper-vis-hint",
        text: `\u23F3 \u66AB\u4EE5 ${spec.imgCode} \u793A\u610F\uFF1B\u653E\u5165 ${currentRef.id}.svg \u6216 .png \u5230\u300C\u7B56\u7565\u5716\u89E3\u300D\u8CC7\u6599\u593E\u5373\u81EA\u52D5\u63DB\u4E0A`
      });
    }
    const body = container.createDiv({ cls: "tos-stepper-vis-body" });
    if (!spec) {
      body.createDiv({ cls: "tos-diag-placeholder", text: `\u627E\u4E0D\u5230\u5716\u89E3\u7D22\u5F15\uFF1A${currentRef.id}` });
      return;
    }
    const resolvedImgSrc = resolveAutoImagePath(this.app, item, spec);
    const resolvedSvg = !resolvedImgSrc ? resolveAutoSvgContent(this.app, item, spec) : "";
    const activeSpec = resolvedSvg ? { ...spec, svg: resolvedSvg } : spec;
    const zoomSpec = extra ? { ...activeSpec, title: displayTitle, caption: displayCaptionRaw } : activeSpec;
    const displayCaption = displayCaptionRaw ? resolvedImgSrc ? sanitizeCaptionForCustomImage(displayCaptionRaw) : displayCaptionRaw : "";
    if (resolvedImgSrc) {
      const img = body.createEl("img", { cls: "tos-stepper-img" });
      img.src = resolvedImgSrc;
      img.alt = displayTitle;
      body.title = "\u9EDE\u64CA\u653E\u5927\u6AA2\u8996\u5716\u89E3";
    } else if (activeSpec.svg) {
      body.innerHTML = activeSpec.svg;
      body.title = "\u9EDE\u64CA\u653E\u5927\u6AA2\u8996\u7D50\u69CB\u5716\u89E3";
    } else {
      body.createDiv({
        cls: "tos-diag-placeholder",
        text: `\u5C1A\u7121\u5716\u6A94\uFF1A\u8ACB\u653E\u5165 ${currentRef.id}.svg / .png \u5230\u300C\u7B56\u7565\u5716\u89E3\u300D\u8CC7\u6599\u593E`
      });
    }
    if (refs.length > 1) {
      body.style.position = "relative";
      const prevBtn = body.createEl("button", { cls: "tos-diag-nav-btn is-prev", text: "\u2039" });
      prevBtn.type = "button";
      prevBtn.title = "\u4E0A\u4E00\u5F35\u5716\u89E3";
      prevBtn.onclick = (ev) => {
        ev.stopPropagation();
        this.activeDiagramIdx = (safeIdx - 1 + refs.length) % refs.length;
        this.render();
      };
      const nextBtn = body.createEl("button", { cls: "tos-diag-nav-btn is-next", text: "\u203A" });
      nextBtn.type = "button";
      nextBtn.title = "\u4E0B\u4E00\u5F35\u5716\u89E3";
      nextBtn.onclick = (ev) => {
        ev.stopPropagation();
        this.activeDiagramIdx = (safeIdx + 1) % refs.length;
        this.render();
      };
    }
    if (resolvedImgSrc || activeSpec.svg) {
      body.onclick = (ev) => {
        ev.stopPropagation();
        const series = extra ? [{ diagramKey: item.diagramKey, spec: zoomSpec }] : buildTrackDiagramSeries(activeSpec, currentRef.id);
        const initIdx = Math.max(
          0,
          series.findIndex((s) => s.spec.imgCode === zoomSpec.imgCode || s.diagramKey === item.diagramKey)
        );
        new DiagramZoomModal(
          this.app,
          zoomSpec.title,
          zoomSpec,
          resolvedImgSrc,
          (path, hints) => {
            this.close();
            this.options.onOpenNote?.(path, hints);
          },
          displayCaption,
          series,
          initIdx
        ).open();
      };
    }
    const rawCapLines = String(displayCaption || "").split(/[；]/).map((s) => s.trim()).filter(Boolean);
    const grTxt = activeSpec.guardrail ? String(activeSpec.guardrail).replace(/[；]+/g, " \uFF5C ").trim() : "";
    if (this.editMode && item?.diagramKey && STRATEGY_DIAGRAMS[item.diagramKey]) {
      const panel = container.createDiv({ cls: "tos-stepper-ssot-edit tos-diag-edit-panel" });
      let lastInp = null;
      const fmtCtrl = renderSmartFormatBar(panel, () => lastInp);
      let jVal = "";
      let aVal = "";
      let bVal = grTxt;
      const extraSegs = [];
      for (const seg of rawCapLines) {
        if (seg.startsWith("判：") || seg.startsWith("判:")) {
          const v = seg.replace(/^判[:：]\s*/, "").trim();
          jVal = jVal ? `${jVal}；${v}` : v;
        } else if (seg.startsWith("做：") || seg.startsWith("做:")) {
          const v = seg.replace(/^做[:：]\s*/, "").trim();
          aVal = aVal ? `${aVal}；${v}` : v;
        } else if (seg.startsWith("禁：") || seg.startsWith("禁:")) {
          const v = seg.replace(/^禁[:：]\s*/, "").trim();
          if (!bVal) bVal = v;
        } else {
          extraSegs.push(seg);
        }
      }
      if (extraSegs.length > 0 && !jVal) jVal = extraSegs.join("；");
      const mkRow = (lblCls, lblText, val, ph) => {
        const r = panel.createDiv({ cls: "tos-diag-edit-row" });
        r.createSpan({ cls: `tos-diag-edit-lbl ${lblCls}`, text: lblText });
        const inp = r.createEl("input", { cls: "tos-diag-edit-input", type: "text" });
        inp.value = val;
        inp.placeholder = ph;
        return inp;
      };
      const tInp = mkRow("is-title", "標題", activeSpec.title || "", "圖解標題...");
      const jInp = mkRow("is-judge", "判", jVal, "判斷條件...");
      const aInp = mkRow("is-act", "做", aVal, "執行動作...");
      const bInp = mkRow("is-ban", "禁", bVal, "紅線禁令...");
      const srcRow = panel.createDiv({ cls: "tos-diag-edit-row" });
      srcRow.createSpan({ cls: "tos-diag-edit-lbl is-src", text: "跳轉" });
      const srcHost = srcRow.createDiv({ cls: "tos-diag-edit-input" });
      srcHost.style.padding = "6px 8px";
      renderVideoSourceEditor(srcHost, {
        getValue: () => activeSpec.source?.label || "",
        setValue: (next) => {
          const nextVal = next || "";
          if (!activeSpec.source) activeSpec.source = { label: "", notePath: "" };
          activeSpec.source.label = nextVal;
          fmtCtrl.setSaveState(true);
          void saveGlobalDiagMetaOverride(this.app, item.diagramKey, { sourceLabel: nextVal }).then((res) => {
            fmtCtrl.setSaveState(false, res && !res.ok ? res.err : "");
          });
        },
        defaultValue: "",
        notePath: activeSpec.source?.notePath || "",
        getDefaultTopic: () => tInp?.value || activeSpec.title || ""
      });
      lastInp = jInp;
      const commitSsot = (immediate = false) => {
        const capSegs = [];
        if (jInp.value.trim()) capSegs.push(`判：${jInp.value.trim()}`);
        if (aInp.value.trim()) capSegs.push(`做：${aInp.value.trim()}`);
        const patch = {
          title: tInp.value.trim(),
          caption: capSegs.join("；"),
          guardrail: bInp.value.trim()
        };
        const fmtIssue = [tInp.value, jInp.value, aInp.value, bInp.value].map(checkFormatIssues).find(Boolean) || "";
        const auditIssues = auditDiagramConsistency(activeSpec.imgCode, activeSpec.svg, jInp.value, aInp.value, bInp.value, true);
        fmtCtrl.setWarn(fmtIssue || auditIssues[0] || "");
        fmtCtrl.setSaveState(true);
        if (this.ssotSaveTimer) window.clearTimeout(this.ssotSaveTimer);
        if (immediate) {
          this.ssotSaveTimer = null;
          return saveGlobalDiagMetaOverride(this.app, item.diagramKey, patch).then((res) => {
            fmtCtrl.setSaveState(false, res && !res.ok ? res.err : "");
          });
        }
        this.ssotSaveTimer = window.setTimeout(() => {
          this.ssotSaveTimer = null;
          void saveGlobalDiagMetaOverride(this.app, item.diagramKey, patch).then((res) => {
            fmtCtrl.setSaveState(false, res && !res.ok ? res.err : "");
          });
        }, 350);
      };
      this._commitSsotEdit = () => commitSsot(true);
      [tInp, jInp, aInp, bInp].forEach((inp) => {
        inp.onfocus = () => { lastInp = inp; };
        inp.oninput = () => commitSsot(false);
        inp.onblur = () => commitSsot(true);
      });
    } else {
      const triLines = (grTxt && !rawCapLines.some((l) => l.startsWith("\u7981\uFF1A")))
        ? [...rawCapLines.slice(0, 2), `\u7981\uFF1A${grTxt}`]
        : rawCapLines.slice(0, 3);
      if (triLines.length > 0) {
        const triBar = container.createDiv({ cls: "tos-stepper-tri-bar" });
        renderHighlightedCaption(triBar, triLines.join("；"));
      }
    }
  }
  // ---------------------------------------------------------------- 文字清單
  renderCheckGroup(parent, cls, tag, field, items) {
    const box = parent.createDiv({ cls: `tos-stepper-card ${cls}` });
    box.createSpan({ cls: "tos-stepper-tag", text: tag });
    if (this.editMode) {
      const ta = box.createEl("textarea", { cls: "tos-stepper-edit-area" });
      ta.rows = Math.max(2, items.length + 1);
      ta.value = items.join("\n");
      ta.placeholder = "\u6BCF\u884C\u4E00\u689D\u9805\u76EE...";
      ta.ondblclick = (ev) => {
        ev.preventDefault();
        ta.blur();
        void this.saveChanges();
      };
      ta.oninput = () => {
        const lines = ta.value.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
        this.updateStageOverride(field, lines);
      };
      return;
    }
    const ul = box.createDiv({ cls: "tos-stepper-list" });
    for (const line of items) {
      const row = ul.createDiv({ cls: "tos-stepper-li" });
      row.createSpan({ cls: "tos-stepper-dot", text: "\xB7" });
      const txt = row.createSpan({ cls: "tos-stepper-txt" });
      appendVetoText(txt, line);
      highlightPlainTextNodes(txt);
    }
  }
  // ---------------------------------------------------------------- 主畫面
  render() {
    const { contentEl } = this;
    contentEl.empty();
    const pb = this.getPlaybook();
    const rawStage = this.getRawStage();
    const stage = this.getEffectiveStage(pb, rawStage);
    const hasOverride = Boolean(this.overrides[this.overrideKey(pb, rawStage)]) || Boolean(this.overrides[`pbTab::${pb.id}`]);
    const allPbs = buildLiveStepperPlaybooks();
    const shell = contentEl.createDiv({ cls: "tos-stepper-shell" });
    const topBar = shell.createDiv({ cls: "tos-stepper-top tos-base-top" });
    const crumb = topBar.createDiv({ cls: "tos-base-crumb" });
    crumb.createSpan({ cls: "tos-base-brand", text: "📖 實戰手冊" });
    crumb.createSpan({ cls: "tos-base-sep", text: "›" });
    crumb.createSpan({ cls: "tos-base-sec-crumb", text: this.getTabLabel(pb) });
    crumb.createSpan({ cls: "tos-base-sep", text: "›" });
    crumb.createSpan({ cls: "tos-base-sec-crumb", text: `0${this.state.activeStage + 1} ${stage.pill}` });
    if (stage.diagrams && stage.diagrams.length > 0) {
      const cIdx = Math.max(0, Math.min(stage.diagrams.length - 1, this.activeDiagramIdx));
      const cRef = stage.diagrams[cIdx];
      const { spec: cSpec, extra: cExtra, usingFallback: cFb } = this.resolveRef(cRef.id);
      const rawT = (cFb && cSpec?.title) ? cSpec.title : (cExtra?.title || cSpec?.title || cRef.label || cRef.id);
      const cleanT = String(rawT).replace(/^(?:REV|BRK|LIQ)-\d+\s*/i, "").trim();
      crumb.createSpan({ cls: "tos-base-sep", text: "›" });
      crumb.createSpan({ cls: "tos-base-item-crumb", text: cleanT });
    }
    const editGrp = topBar.createDiv({ cls: "tos-stepper-edit-grp" });
    if (stage.diagrams && stage.diagrams.length > 0) {
      const navSafeIdx = Math.max(0, Math.min(stage.diagrams.length - 1, this.activeDiagramIdx));
      const navRef = stage.diagrams[navSafeIdx];
      const { spec: navSpec, extra: navExtra, usingFallback: navFb } = this.resolveRef(navRef.id);
      if (navSpec) {
        const navTitle = (navFb && navSpec.title) ? navSpec.title : (navExtra?.title || navSpec.title || navRef.label);
        const navJumps = resolveDiagramVideoJumps(navSpec.source);
        const navNotes = this.options.onOpenNote ? resolveDiagramNotes(navSpec.source) : [];
        if (navJumps.length > 0) {
          const first = navJumps[0];
          const playBtn = editGrp.createEl("button", {
            cls: "tos-diag-action-btn is-primary",
            text: navJumps.length > 1 ? `\u25B6 ${first.timeLabel} (+${navJumps.length - 1})` : `\u25B6 ${first.timeLabel}`,
            title: `\u76F4\u8DF3\u539F\u8AB2\u5F71\u7247\u5B9A\u4F4D\uFF1A\n${navJumps.map((j) => `\u2022 ${j.courseLabel} ${j.timeLabel}\uFF1A${j.topic}`).join("\n")}`
          });
          playBtn.type = "button";
          schedulePrewarmVideoJumps(navJumps, 260);
          playBtn.onmouseenter = () => schedulePrewarmVideoJumps(navJumps, 0);
          playBtn.onclick = (ev) => {
            ev.stopPropagation();
            new VideoJumpModal(this.app, navTitle, navJumps, 0, this.options.onOpenNote).open();
          };
        }
        renderNotesActionBtn(editGrp, navNotes, (p, hints) => {
          this.close();
          this.options.onOpenNote?.(p, hints);
        }, navJumps, navTitle);
      }
    }
    const stepperThemeBtn = editGrp.createEl("button", { cls: "tos-stepper-edit-btn tos-chart-theme-btn" });
    stepperThemeBtn.type = "button";
    stepperThemeBtn.onclick = () => cycleChartThemeMode();
    applyChartThemeMode(getChartThemeMode(), false);
    if (this.editMode) {
      const expBtn = editGrp.createEl("button", {
        cls: "tos-stepper-edit-btn",
        text: "\u{1F4CB} \u8907\u88FD",
        title: `\u8907\u88FD\u76EE\u524D\u8A2D\u5B9A JSON\uFF08\u8B8A\u66F4\u5DF2\u81EA\u52D5\u5B58\u5230 ${STEPPER_CONFIG_PATH}\uFF09`
      });
      expBtn.onclick = () => this.copyConfigJson();
      if (hasOverride) {
        const resetBtn = editGrp.createEl("button", {
          cls: "tos-stepper-edit-btn",
          text: "\u21BA \u9084\u539F",
          title: "\u9084\u539F\u6B64\u6B65\u9A5F\u8207\u62DB\u5F0F\u540D\u7A31\u70BA\u9810\u8A2D\u503C"
        });
        resetBtn.onclick = () => this.resetCurrentStageOverride();
      }
    }
    const editBtn = editGrp.createEl("button", {
      cls: `tos-stepper-edit-btn ${this.editMode ? "is-active" : ""}`,
      text: this.editMode ? "\u2713 \u5B8C\u6210" : "\u270F\uFE0F \u7DE8\u8F2F",
      title: this.editMode ? `\u7D50\u675F\u7DE8\u8F2F\uFF08\u5DF2\u81EA\u52D5\u5B58\u5230 ${STEPPER_CONFIG_PATH}\uFF09` : "\u9032\u5165\u5168\u5B8C\u6574\u7DE8\u8F2F\u6A21\u5F0F\uFF08\u53EF\u4FEE\u6539\u62DB\u5F0F\u540D\u3001\u6B65\u9A5F\u540D\u3001\u6587\u5B57\u8207\u5716\u89E3\u9806\u5E8F\uFF09"
    });
    editBtn.onclick = async () => {
      if (this.editMode && typeof this._commitSsotEdit === "function") {
        await this._commitSsotEdit();
        this._commitSsotEdit = null;
      }
      this.editMode = !this.editMode;
      this.render();
    };
    const stepperZoomBtn = editGrp.createEl("button", {
      cls: "tos-stepper-edit-btn",
      text: "⛶ 放大",
      title: "放大檢視 (Z)"
    });
    stepperZoomBtn.type = "button";
    stepperZoomBtn.onclick = (ev) => {
      ev.stopPropagation();
      const vis = this.contentEl.querySelector(".tos-stepper-vis-body");
      if (vis) vis.click();
    };
    if (this.editMode) {
      const metaEdit = shell.createDiv({ cls: "tos-stepper-edit-meta" });
      const pbInp = metaEdit.createEl("input", { cls: "tos-stepper-edit-input", type: "text" });
      pbInp.value = this.getTabLabel(pb);
      pbInp.placeholder = "\u62DB\u5F0F\u5206\u9801\u540D\u7A31";
      pbInp.oninput = () => this.setTabLabel(pb.id, pbInp.value);
      const pillInp = metaEdit.createEl("input", { cls: "tos-stepper-edit-input", type: "text" });
      pillInp.value = stage.pill;
      pillInp.placeholder = "\u6B65\u9A5F\u540D\u7A31";
      pillInp.oninput = () => this.updateStageOverride("pill", pillInp.value);
      const headInp = metaEdit.createEl("input", { cls: "tos-stepper-edit-input is-wide", type: "text" });
      headInp.value = stage.headline;
      headInp.placeholder = "\u672C\u6B65\u91CD\u9EDE\u6A19\u984C";
      headInp.oninput = () => this.updateStageOverride("headline", headInp.value);
      if (rawStage.common && pb.commonKey) {
        metaEdit.createDiv({
          cls: "tos-stepper-vis-hint is-wide",
          text: `\u2139\uFE0F \u6B64\u6B65\u9A5F\u70BA\u5171\u7528\u6B65\u9A5F\uFF08${pb.commonKey}::${rawStage.id}\uFF09\uFF0C\u4FEE\u6539\u6703\u540C\u6B65\u5F71\u97FF\u540C\u8ECC\u6240\u6709\u62DB\u5F0F`
        });
      }
    }
    const main = shell.createDiv({ cls: "tos-stepper-main" });
    const leftCol = main.createDiv({ cls: "tos-stepper-left" });
    if (this.editMode) {
      const pbSel = leftCol.createEl("select", { cls: "tos-stepper-edit-select" });
      pbSel.style.width = "100%";
      pbSel.style.marginBottom = "6px";
      for (const item of allPbs) {
        const opt = pbSel.createEl("option", { value: item.id, text: this.getTabLabel(item) });
        if (item.id === pb.id) opt.selected = true;
      }
      pbSel.onchange = () => this.switchPlaybook(pbSel.value);
      const edStages = leftCol.createDiv({ cls: "tos-stepper-steps" });
      edStages.style.marginBottom = "6px";
      pb.stages.forEach((stRaw, sIdx) => {
        const effSt = this.getEffectiveStage(pb, stRaw);
        const sb = edStages.createEl("button", {
          cls: `tos-stepper-step ${sIdx === this.state.activeStage ? "is-active" : ""}`,
          text: `${sIdx + 1}. ${effSt.pill}`
        });
        sb.type = "button";
        sb.onclick = () => this.switchStage(sIdx);
      });
      this.renderDiagramEditor(leftCol, stage);
    } else {
      const outlineHdr = leftCol.createDiv({ cls: "tos-base-outline-hdr" });
      const totalStages = allPbs.reduce((s, p) => s + p.stages.length, 0);
      const isAllCollapsed = this.expandedPlaybooks.size === 0;
      const isAllExpanded = this.expandedPlaybooks.size >= allPbs.length && this.expandedStages.size >= totalStages;
      const curSk = this.stageKey(pb.id, this.state.activeStage);
      const isFocusPb = this.expandedPlaybooks.size === 1 && this.expandedPlaybooks.has(pb.id) && this.expandedStages.size === 1 && this.expandedStages.has(curSk);
      const seg = outlineHdr.createDiv({ cls: "tos-outline-lvl-seg" });
      const upBtn = seg.createEl("button", {
        cls: "tos-outline-lvl-btn",
        text: "▲",
        title: "收合一級（條目 → 階段 → 5 招總覽）"
      });
      upBtn.type = "button";
      upBtn.disabled = isAllCollapsed;
      upBtn.onclick = () => {
        if (this.expandedStages.size > 0) {
          this.expandedStages = new Set();
        } else {
          this.expandedPlaybooks = new Set();
        }
        this.render();
      };
      const dnBtn = seg.createEl("button", {
        cls: "tos-outline-lvl-btn",
        text: "▼",
        title: "展開一級（5 招 → 階段骨架 → 全部條目）"
      });
      dnBtn.type = "button";
      dnBtn.disabled = isAllExpanded;
      dnBtn.onclick = () => {
        if (this.expandedPlaybooks.size === 0) {
          this.expandedPlaybooks = new Set(allPbs.map((p) => p.id));
          this.expandedStages = new Set();
        } else {
          this.expandedPlaybooks = new Set(allPbs.map((p) => p.id));
          const allSk = new Set();
          allPbs.forEach((p) => p.stages.forEach((_, i) => allSk.add(this.stageKey(p.id, i))));
          this.expandedStages = allSk;
        }
        this.render();
      };
      const focusBtn = seg.createEl("button", {
        cls: `tos-outline-lvl-btn ${isFocusPb ? "is-active" : ""}`,
        text: "◎",
        title: "專注目前（僅展目前招式與目前階段）"
      });
      focusBtn.type = "button";
      focusBtn.onclick = () => {
        this.expandedPlaybooks = new Set([pb.id]);
        this.expandedStages = new Set([curSk]);
        this.render();
      };

      const outline = leftCol.createDiv({ cls: "tos-stepper-checklist tos-base-outline" });
      let activeRowEl = null;
      allPbs.forEach((pbItem) => {
        const isActivePb = pbItem.id === pb.id;
        const isPbOpen = this.expandedPlaybooks.has(pbItem.id);
        const pbStats = this.getPlaybookStats(pbItem);
        const isPbDone = pbStats.total > 0 && pbStats.pass === pbStats.total && pbStats.veto === 0;
        const isPbVeto = pbStats.veto > 0;

        const pbGrp = outline.createDiv({ cls: `tos-pb-group ${isActivePb ? "is-active-pb" : ""}` });
        const pbBtn = pbGrp.createEl("button", {
          cls: `tos-base-sec-hdr tos-pb-hdr ${isPbOpen ? "is-open" : ""}${isActivePb ? " is-active" : ""}`
        });
        pbBtn.type = "button";
        pbBtn.createSpan({ cls: "tos-base-sec-caret", text: isPbOpen ? "▾" : "▸" });
        pbBtn.createSpan({ cls: "tos-base-sec-name", text: this.getTabLabel(pbItem) });
        if (pbStats.total > 0) {
          pbBtn.createSpan({
            cls: `tos-base-sec-prog${isPbDone ? " is-done" : ""}${isPbVeto ? " is-veto" : ""}`,
            text: isPbVeto ? "紅線" : `${pbStats.pass}/${pbStats.total}`
          });
        }
        pbBtn.onclick = () => {
          if (this.expandedPlaybooks.has(pbItem.id)) {
            this.expandedPlaybooks.delete(pbItem.id);
          } else {
            this.expandedPlaybooks.add(pbItem.id);
            const hasAnyStageOpen = pbItem.stages.some((_, i) => this.expandedStages.has(this.stageKey(pbItem.id, i)));
            if (!hasAnyStageOpen) {
              pbItem.stages.forEach((_, i) => this.expandedStages.add(this.stageKey(pbItem.id, i)));
            }
          }
          this.render();
        };

        if (isPbOpen) {
          const pbBody = pbGrp.createDiv({ cls: "tos-pb-body" });
          pbItem.stages.forEach((stRaw, sIdx) => {
            const effSt = this.getEffectiveStage(pbItem, stRaw);
            const stats = this.getStageStats(pbItem, stRaw);
            const sk = this.stageKey(pbItem.id, sIdx);
            const isExpanded = this.expandedStages.has(sk);
            const isActiveSec = isActivePb && sIdx === this.state.activeStage;
            const isAllPass = stats.total > 0 && stats.pass === stats.total && stats.veto === 0;
            const isVeto = stats.veto > 0;

            const stGrp = pbBody.createDiv({ cls: `tos-pb-stage-group ${isActiveSec ? "is-active-sec" : ""}` });
            const secBtn = stGrp.createEl("button", {
              cls: `tos-pb-stage-hdr ${isExpanded ? "is-open" : ""}${isActiveSec ? " is-active" : ""}`
            });
            secBtn.type = "button";
            secBtn.createSpan({ cls: "tos-base-sec-caret", text: isExpanded ? "▾" : "▸" });
            secBtn.createSpan({ cls: "tos-base-sec-name", text: `0${sIdx + 1} ${effSt.pill}` });
            if (stats.total > 0) {
              secBtn.createSpan({
                cls: `tos-base-sec-prog${isAllPass ? " is-done" : ""}${isVeto ? " is-veto" : ""}`,
                text: isVeto ? "紅線" : `${stats.pass}/${stats.total}`
              });
            }
            secBtn.onclick = () => {
              if (this.expandedStages.has(sk)) this.expandedStages.delete(sk);
              else this.expandedStages.add(sk);
              this.render();
            };

            if (isExpanded) {
              const itemsWrap = stGrp.createDiv({ cls: "tos-pb-stage-items" });
              const safeIdx = Math.max(0, Math.min(effSt.diagrams.length - 1, this.activeDiagramIdx));
              effSt.diagrams.forEach((ref, idx) => {
                const { spec } = this.resolveRef(ref.id);
                const st = this.getItemStatus(pbItem, effSt, ref);
                const isCur = isActiveSec && idx === safeIdx;
                const btn = itemsWrap.createEl("button", {
                  cls: `tos-stepper-check-item tos-base-outline-item ${isCur ? "is-active" : ""}${st === "pass" ? " is-pass" : ""}${st === "veto" ? " is-veto" : ""}`
                });
                btn.type = "button";
                const dot = btn.createSpan({
                  cls: `tos-stepper-check-state${st ? " is-" + st : ""}`,
                  text: st === "pass" ? "\u2713" : st === "veto" ? "\u2715" : "\u25CB",
                  title: "\u9EDE\u64CA\u5207\u63DB\u901A\u904E / \u672A\u9A57"
                });
                dot.onclick = (ev) => {
                  ev.stopPropagation();
                  this.state.playbookId = pbItem.id;
                  this.state.activeStage = sIdx;
                  this.activeDiagramIdx = idx;
                  this.ensureExpanded(pbItem.id, sIdx);
                  saveState(this.state);
                  this.setItemStatus(pbItem, effSt, ref, st === "pass" ? "" : "pass");
                  this.render();
                };
                const shortTitle = String(spec?.title || ref.label || ref.id)
                  .replace(/^(?:REV|BRK|LIQ)-\d+\s*/i, "")
                  .trim();
                btn.createSpan({ cls: "tos-stepper-check-title", text: shortTitle });
                btn.onclick = () => {
                  this.state.playbookId = pbItem.id;
                  this.state.activeStage = sIdx;
                  this.activeDiagramIdx = idx;
                  this.ensureExpanded(pbItem.id, sIdx);
                  saveState(this.state);
                  this.render();
                };
                if (isCur) activeRowEl = btn;
              });
            }
          });
        }
      });
      if (activeRowEl) {
        requestAnimationFrame(() => {
          activeRowEl?.scrollIntoView({ block: "nearest" });
        });
      }
      // 快速核對雙鍵（Space 通過 / X 犯規 / R 重置）
      const actBar = leftCol.createDiv({ cls: "tos-stepper-act-bar" });
      const passBtn = actBar.createEl("button", { cls: "tos-stepper-act-btn is-pass", text: "\u2713 \u901A\u904E (Space)" });
      passBtn.type = "button";
      passBtn.onclick = () => this.markCurrentAndAdvance("pass");
      const vetoBtn = actBar.createEl("button", { cls: "tos-stepper-act-btn is-veto", text: "\u2715 \u72AF\u898F (X)" });
      vetoBtn.type = "button";
      vetoBtn.onclick = () => this.markCurrentAndAdvance("veto");
      const rstBtn = actBar.createEl("button", { cls: "tos-stepper-act-btn is-reset", text: "\u21BA", title: "\u91CD\u7F6E\u672C\u8F2A\u6AA2\u6838 (R)" });
      rstBtn.type = "button";
      rstBtn.onclick = () => {
        this.resetPlaybookChecks(pb);
        this.render();
      };
      // P1：階段 2（本式進場）與階段 3（持倉管理）內嵌極簡 R 倍數價位計算條
      if (this.state.activeStage === 1 || this.state.activeStage === 2) {
        const calcBox = leftCol.createDiv({ cls: "tos-stepper-calc" });
        calcBox.createDiv({ cls: "tos-stepper-calc-hdr", text: "\u26A1 \u901F\u7B97\u95DC\u9375 R \u50F9\u4F4D" });
        const inpRow = calcBox.createDiv({ cls: "tos-stepper-calc-inputs" });
        const eInp = inpRow.createEl("input", { cls: "tos-stepper-calc-inp", type: "number", attr: { step: "any", placeholder: "\u9032\u5834\u50F9" } });
        eInp.value = this.calcState.entry;
        const sInp = inpRow.createEl("input", { cls: "tos-stepper-calc-inp", type: "number", attr: { step: "any", placeholder: "\u6B62\u640D\u50F9" } });
        sInp.value = this.calcState.sl;
        const outRow = calcBox.createDiv({ cls: "tos-stepper-calc-out" });
        const renderCalcOut = () => {
          outRow.empty();
          const ev = parseFloat(eInp.value);
          const sv = parseFloat(sInp.value);
          if (!Number.isFinite(ev) || !Number.isFinite(sv) || ev === sv) {
            outRow.createSpan({ cls: "tos-stepper-calc-hint", text: "\u8F38\u5165\u9032\u5834 / SL \u79D2\u7B97\u79FB\u640D\u8207\u6B62\u76C8\u50F9" });
            return;
          }
          const risk = ev - sv;
          const dec = Math.max(
            (String(eInp.value).split(".")[1] || "").length,
            (String(sInp.value).split(".")[1] || "").length,
            Math.abs(ev) < 10 ? 4 : 2
          );
          const fmt = (r) => (ev + risk * r).toFixed(Math.min(5, dec));
          const isBrk = String(pb.id || "").includes("sq") || String(pb.id || "").includes("brk");
          const isLiq = String(pb.id || "").includes("v7") || String(pb.id || "").includes("liq");
          const pills = isBrk
            ? [["+1.2R(\u5E7325%)", fmt(1.2), "is-green"], ["+3R", fmt(3), "is-cyan"], ["4R\u93960.6", fmt(2.4), "is-amber"], ["4R\u93960.75", fmt(3.0), "is-green"]]
            : isLiq
              ? [["1:1.3R\u5B89\u5168", fmt(1.3), "is-amber"], ["1:2R\u76EE\u6A19", fmt(2.0), "is-green"], ["1:3R", fmt(3.0), "is-cyan"]]
              : [["-0.5R\u780D\u534A", fmt(-0.5), "is-amber"], ["+1.0R", fmt(1.0), "is-cyan"], ["+3.0R\u76EE\u6A19", fmt(3.0), "is-green"]];
          for (const [lbl, val, cls] of pills) {
            const p = outRow.createSpan({ cls: `tos-stepper-calc-pill ${cls}` });
            p.createSpan({ text: `${lbl} ` });
            p.createEl("strong", { text: val });
          }
        };
        const onCalcInput = () => {
          this.calcState = { entry: eInp.value, sl: sInp.value };
          this.saveCalcPrices();
          renderCalcOut();
        };
        eInp.oninput = onCalcInput;
        sInp.oninput = onCalcInput;
        renderCalcOut();
      }
    }
    const rightCol = main.createDiv({ cls: "tos-stepper-right" });
    this.renderDiagramBox(rightCol, stage);
  }
};

// src/view/custom-modules.ts
var import_obsidian5 = require("obsidian");
function renderCustomModuleCard(parent, mod, deps) {
  if (mod.kind === "playbook") {
    const holder = parent.createDiv({ cls: "tos-card tos-pb-spotlight" });
    holder.createDiv({ cls: "tos-card-title", text: mod.title || "\u{1F5BC}\uFE0F A+ Playbook \u6BCF\u65E5\u8996\u89BA\u9328\u5B9A" });
    renderPlaybookSpotlightCard(parent, {
      app: deps.app,
      pbList: deps.stats?.pbList || [],
      todayKey: deps.todayKey,
      titleText: mod.title || "\u{1F5BC}\uFE0F A+ Playbook \u6BCF\u65E5\u8996\u89BA\u9328\u5B9A",
      openNotePath: deps.openNotePath,
      createPbCard: deps.createPbCard
    }).then((readyCard) => {
      if (holder.parentElement) {
        holder.replaceWith(readyCard);
      }
    });
    return holder;
  }
  const card = parent.createDiv({ cls: `tos-card tos-cmod tos-cmod-${mod.kind}` });
  const head = card.createDiv({ cls: "tos-card-title" });
  head.createSpan({ text: mod.title || "\u{1F9E9} \u81EA\u8A02\u6A21\u7D44" });
  if (mod.kind === "heatmap") {
    renderHeatmapBody(card, head, deps);
  } else if (mod.kind === "mini_kpi") {
    renderMiniKpiBody(card, deps.stats);
  } else if (mod.kind === "timer") {
    renderFocusTimerBody(card, mod);
  } else if (mod.kind === "watchlist") {
    renderWatchlistBody(card, head, mod, deps.todayKey);
  } else if (mod.kind === "memo") {
    renderMemoBody(card, mod);
  } else if (mod.kind === "checklist") {
    renderChecklistBody(card, head, mod, deps.todayKey);
  } else if (mod.kind === "links") {
    renderLinksBody(card, mod, deps.openNotePath);
  } else if (mod.kind === "note_embed") {
    renderNoteEmbedBody(card, head, mod, deps);
  }
  return card;
}
function renderHeatmapBody(card, head, deps) {
  const dayMap = /* @__PURE__ */ new Map();
  const touch = (d) => {
    const k = String(d || "").slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(k)) return null;
    if (!dayMap.has(k)) dayMap.set(k, { trades: 0, drc: 0, hw: 0, pb: 0, r: 0 });
    return dayMap.get(k);
  };
  for (const t of deps.stats?.tradeDetails || []) {
    const b = touch(t.closeStr);
    if (b) {
      b.trades += 1;
      b.r += Number(t.rVal || 0);
    }
  }
  for (const d of deps.stats?.recentDrcs || []) {
    const b = touch(d.date);
    if (b) b.drc += 1;
  }
  for (const h of deps.stats?.hwList || []) {
    if (h.isExample) continue;
    const b = touch(h.date);
    if (b) b.hw += 1;
  }
  for (const p of deps.stats?.pbList || []) {
    if (p.isExample) continue;
    const b = touch(p.date);
    if (b) b.pb += 1;
  }
  const today = /* @__PURE__ */ new Date(`${deps.todayKey}T12:00:00Z`);
  const days = [];
  let activeDays = 0;
  for (let i = 34; i >= 0; i--) {
    const dt = new Date(today.getTime() - i * 864e5);
    const key = dt.toISOString().slice(0, 10);
    const rec = dayMap.get(key);
    const total = rec ? rec.trades + rec.drc + rec.hw + rec.pb : 0;
    if (total > 0) activeDays += 1;
    let level = 0;
    if (total >= 4) level = 4;
    else if (total === 3) level = 3;
    else if (total === 2) level = 2;
    else if (total === 1) level = 1;
    const tone = rec && rec.trades > 0 ? rec.r > 0 ? "win" : rec.r < 0 ? "loss" : "flat" : "act";
    const parts = [];
    if (rec?.trades) parts.push(`\u4EA4\u6613 ${rec.trades} \u55AE (${rec.r >= 0 ? "+" : ""}${rec.r.toFixed(1)}R)`);
    if (rec?.drc) parts.push(`DRC ${rec.drc}`);
    if (rec?.hw) parts.push(`\u756B\u5716 ${rec.hw}`);
    if (rec?.pb) parts.push(`A+ ${rec.pb}`);
    days.push({
      key,
      dayNum: dt.getUTCDate(),
      score: level,
      tone,
      info: parts.length ? `${key}\uFF5C${parts.join(" \xB7 ")}` : `${key}\uFF5C\u7121\u7D00\u9304`
    });
  }
  head.createSpan({ cls: "tos-badge neutral", text: `\u8FD1 35 \u65E5\u6D3B\u8E8D ${activeDays} \u5929` });
  const grid = card.createDiv({ cls: "tos-hm-grid" });
  for (const d of days) {
    const cell = grid.createDiv({
      cls: `tos-hm-cell lv-${d.score} tone-${d.tone}${d.key === deps.todayKey ? " is-today" : ""}`,
      text: String(d.dayNum)
    });
    cell.title = d.info;
  }
  const leg = card.createDiv({ cls: "tos-hm-legend" });
  leg.createSpan({ text: "\u5C11" });
  for (let lv = 0; lv <= 4; lv++) {
    leg.createSpan({ cls: `tos-hm-dot lv-${lv}` });
  }
  leg.createSpan({ text: "\u591A\uFF08\u4EA4\u6613 / DRC / HW / A+\uFF09" });
}
function renderMiniKpiBody(card, stats) {
  const ns = stats?.northStar || { n: 0, winRate: 0, pf: 0, totalR: 0, compRate: 100 };
  const weekR = Number(stats?.weekR || 0);
  const grid = card.createDiv({ cls: "tos-mkpi-grid" });
  const cells = [
    {
      label: "\u672C\u9031\u7D2F\u8A08 R",
      val: `${weekR >= 0 ? "+" : ""}${weekR.toFixed(2)}R`,
      sub: stats?.isWeekBreaker ? "\u26A0\uFE0F \u9031\u7194\u65B7\u534A\u5009" : "\u6B63\u5E38 1.0R \u7BC0\u594F",
      tone: weekR > 0 ? "pos" : weekR < 0 ? "neg" : ""
    },
    {
      label: "\u7E3D\u52DD\u7387 / \u6A23\u672C",
      val: ns.n ? `${ns.winRate.toFixed(1)}%` : "-",
      sub: `\u5DF2\u7D50\u7B97 ${ns.n} \u7B46`,
      tone: ns.winRate >= 50 ? "pos" : ""
    },
    {
      label: "\u7372\u5229\u56E0\u5B50 PF",
      val: ns.n ? Number.isFinite(ns.pf) ? ns.pf.toFixed(2) : "\u221E" : "-",
      sub: `\u7D2F\u8A08 ${ns.totalR >= 0 ? "+" : ""}${ns.totalR.toFixed(1)}R`,
      tone: ns.pf >= 1.5 ? "pos" : ns.n && ns.pf < 1 ? "neg" : ""
    },
    {
      label: "\u884C\u70BA\u5408\u898F\u7387",
      val: ns.n ? `${ns.compRate.toFixed(0)}%` : "100%",
      sub: `\u756B\u5716 ${stats?.hwCount || 0} \xB7 A+ ${stats?.pbCount || 0}`,
      tone: ns.compRate >= 90 ? "pos" : "neg"
    }
  ];
  for (const c of cells) {
    const box = grid.createDiv({ cls: "tos-mkpi-box" });
    box.createDiv({ cls: "tos-mkpi-label", text: c.label });
    box.createDiv({ cls: `tos-mkpi-val ${c.tone}`, text: c.val });
    box.createDiv({ cls: "tos-mkpi-sub", text: c.sub });
  }
}
function renderFocusTimerBody(card, mod) {
  const defaultMin = Math.max(1, Math.min(180, Number(mod.timerMinutes) || 30));
  let durationMs = defaultMin * 60 * 1e3;
  let remainingMs = durationMs;
  let running = false;
  let endAt = 0;
  let iv = null;
  const display = card.createDiv({ cls: "tos-timer-display" });
  const hint = card.createDiv({ cls: "tos-timer-hint", text: "\u9632\u904E\u5EA6\u76EF\u76E4\uFF1A\u6642\u9593\u5230\u5F37\u5236\u8D77\u8EAB\u96E2\u958B\u87A2\u5E55 5 \u5206\u9418\u3002" });
  const fmt = (ms) => {
    const sec = Math.max(0, Math.ceil(ms / 1e3));
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };
  const stopTick = () => {
    if (iv !== null) {
      window.clearInterval(iv);
      iv = null;
    }
  };
  const paint = () => {
    if (!display.isConnected) {
      stopTick();
      return;
    }
    if (running) {
      remainingMs = Math.max(0, endAt - Date.now());
      if (remainingMs <= 0) {
        running = false;
        stopTick();
        display.classList.add("is-done");
        hint.textContent = "\u{1F514} \u5C08\u6CE8\u6642\u6BB5\u7D50\u675F\uFF01\u96E2\u958B\u76E4\u9762\u4F11\u606F 5 \u5206\u9418\uFF0C\u6AA2\u8996\u60C5\u7DD2\u518D\u770B\u5716\u3002";
        new import_obsidian5.Notice("\u23F1\uFE0F \u76E4\u4E2D\u5C08\u6CE8\u5012\u6578\u5B8C\u6210\uFF0C\u8ACB\u8D77\u8EAB\u4F11\u606F 5 \u5206\u9418\uFF01");
      }
    }
    display.textContent = fmt(remainingMs);
  };
  const presets = card.createDiv({ cls: "tos-row tos-timer-presets" });
  for (const mins of [15, 30, 45, 60]) {
    const pb = presets.createEl("button", { cls: "tos-filter-pill", text: `${mins} \u5206` });
    pb.onclick = () => {
      running = false;
      stopTick();
      durationMs = mins * 60 * 1e3;
      remainingMs = durationMs;
      display.classList.remove("is-done");
      hint.textContent = `\u5DF2\u8A2D\u5B9A ${mins} \u5206\u9418\u76E4\u4E2D\u5C08\u6CE8\u7BC0\u594F`;
      paint();
      startBtn.textContent = "\u25B6 \u958B\u59CB\u5C08\u6CE8";
    };
  }
  const ctrl = card.createDiv({ cls: "tos-row tos-timer-ctrl" });
  const startBtn = ctrl.createEl("button", { cls: "tos-btn-lesson", text: "\u25B6 \u958B\u59CB\u5C08\u6CE8" });
  const resetBtn = ctrl.createEl("button", { cls: "tos-ghost-btn", text: "\u21BA \u91CD\u8A2D" });
  startBtn.onclick = () => {
    if (running) {
      remainingMs = Math.max(0, endAt - Date.now());
      running = false;
      stopTick();
      startBtn.textContent = "\u25B6 \u7E7C\u7E8C";
    } else {
      if (remainingMs <= 0) remainingMs = durationMs;
      endAt = Date.now() + remainingMs;
      running = true;
      display.classList.remove("is-done");
      startBtn.textContent = "\u23F8 \u66AB\u505C";
      stopTick();
      iv = window.setInterval(paint, 250);
    }
    paint();
  };
  resetBtn.onclick = () => {
    running = false;
    stopTick();
    remainingMs = durationMs;
    display.classList.remove("is-done");
    startBtn.textContent = "\u25B6 \u958B\u59CB\u5C08\u6CE8";
    hint.textContent = "\u9632\u904E\u5EA6\u76EF\u76E4\uFF1A\u6642\u9593\u5230\u5F37\u5236\u8D77\u8EAB\u96E2\u958B\u87A2\u5E55 5 \u5206\u9418\u3002";
    paint();
  };
  paint();
}
function renderMemoBody(card, mod) {
  const body = card.createDiv({ cls: "tos-cmod-memo-body" });
  const lines = String(mod.content || "\u9EDE\u64CA\u53F3\u4E0A \u270F\uFE0F \u7DE8\u8F2F\u4F60\u7684\u76E4\u524D\u5FC3\u6CD5\u3001\u7D00\u5F8B\u53E3\u865F\u6216\u63D0\u9192\u3002").split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      body.createDiv({ cls: "tos-cmod-memo-gap" });
      continue;
    }
    const p = body.createDiv({ cls: `tos-cmod-memo-line${line.startsWith("- ") || line.startsWith("\u2022 ") ? " is-bullet" : ""}` });
    const clean = line.replace(/^[-•]\s*/, "");
    const parts = clean.split(/(\*\*[^*]+\*\*)/g);
    for (const part of parts) {
      if (part.startsWith("**") && part.endsWith("**")) {
        p.createEl("strong", { text: part.slice(2, -2) });
      } else {
        p.appendText(part);
      }
    }
  }
}
function renderChecklistBody(card, head, mod, todayKey) {
  const items = Array.isArray(mod.items) && mod.items.length ? mod.items : ["\u9EDE\u53F3\u4E0A \u270F\uFE0F \u65B0\u589E\u4F60\u7684\u81EA\u8A02\u6AA2\u6838\u9805\u76EE"];
  const storageKey = `tos_cmod_chk_${mod.id}_${todayKey}`;
  let state = {};
  try {
    state = JSON.parse(window.localStorage.getItem(storageKey) || "{}");
  } catch {
    state = {};
  }
  const badge = head.createSpan({ cls: "tos-badge neutral", text: "" });
  const listEl = card.createDiv({ cls: "tos-cmod-chk-list" });
  const sync = () => {
    let done = 0;
    items.forEach((_, idx) => {
      if (state[String(idx)]) done += 1;
    });
    badge.textContent = `${done} / ${items.length}`;
    badge.className = `tos-badge ${done === items.length && items.length > 0 ? "good" : "neutral"}`;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
    }
  };
  items.forEach((txt, idx) => {
    const row = listEl.createEl("label", { cls: `tos-check tos-cmod-chk-item${state[String(idx)] ? " is-done" : ""}` });
    const cb = row.createEl("input", { type: "checkbox" });
    cb.checked = Boolean(state[String(idx)]);
    cb.onchange = () => {
      state[String(idx)] = cb.checked;
      row.classList.toggle("is-done", cb.checked);
      sync();
    };
    row.createSpan({ text: txt });
  });
  sync();
}
function renderLinksBody(card, mod, openNotePath) {
  const links = Array.isArray(mod.links) ? mod.links : [];
  if (!links.length) {
    card.createDiv({ cls: "tos-muted", text: "\u9EDE\u53F3\u4E0A \u270F\uFE0F \u65B0\u589E\u5FEB\u6377\u6309\u9215\uFF08\u652F\u63F4 Vault \u7B46\u8A18\u6216\u5916\u90E8\u7DB2\u5740\uFF09\u3002" });
    return;
  }
  const grid = card.createDiv({ cls: "tos-cmod-links-grid" });
  for (const lk of links) {
    const target = String(lk.target || "").trim();
    const isExternal = Boolean(lk.isUrl) || /^https?:\/\//i.test(target);
    if (isExternal) {
      const a = grid.createEl("a", {
        cls: "tos-ghost-btn tos-cmod-link-btn",
        text: `${lk.label || target} \u2197`,
        href: target
      });
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    } else {
      const b = grid.createEl("button", {
        cls: "tos-ghost-btn tos-cmod-link-btn",
        text: lk.label || target
      });
      b.onclick = () => openNotePath(target);
    }
  }
}
function renderNoteEmbedBody(card, head, mod, deps) {
  const notePath = String(mod.notePath || "").trim();
  if (!notePath) {
    card.createDiv({ cls: "tos-muted", text: "\u9EDE\u53F3\u4E0A \u270F\uFE0F \u6307\u5B9A\u6B32\u5D4C\u5165\u7684 Vault \u7B46\u8A18\u8DEF\u5F91\uFF08\u4F8B\u5982\uFF1A01_\u6211\u7684\u4EA4\u6613\u61B2\u6CD5\u8207SOP/1_\u6211\u7684L0\u6838\u5FC3\u4EA4\u6613\u61B2\u6CD5.md\uFF09\u3002" });
    return;
  }
  const openBtn = head.createEl("button", { cls: "tos-ext-btn", text: "\u{1F4D6} \u958B\u555F\u539F\u6587" });
  openBtn.onclick = () => deps.openNotePath(notePath);
  const preview = card.createDiv({ cls: "tos-cmod-embed-body", text: "\u8B80\u53D6\u7B46\u8A18\u4E2D..." });
  const file = deps.app.vault.getAbstractFileByPath(notePath);
  if (!(file instanceof import_obsidian5.TFile)) {
    preview.textContent = `\u26A0\uFE0F \u627E\u4E0D\u5230\u7B46\u8A18\uFF1A${notePath}`;
    return;
  }
  deps.app.vault.read(file).then((raw) => {
    if (!preview.isConnected) return;
    const body = raw.replace(/^---[\s\S]*?---\s*/, "").trim();
    const lines = body.split(/\r?\n/).slice(0, 18);
    preview.empty();
    for (const ln of lines) {
      if (!ln.trim()) continue;
      const isH = /^#{1,4}\s/.test(ln);
      preview.createDiv({
        cls: `tos-cmod-embed-line${isH ? " is-heading" : ""}`,
        text: ln.replace(/^#{1,4}\s+/, "").replace(/\*\*/g, "")
      });
    }
    if (body.split(/\r?\n/).length > 18) {
      preview.createDiv({ cls: "tos-muted", text: "\u2026\uFF08\u9EDE\u53F3\u4E0A\u89D2\u300C\u958B\u555F\u539F\u6587\u300D\u6AA2\u8996\u5B8C\u6574\u5167\u5BB9\uFF09" });
    }
  }).catch(() => {
    if (preview.isConnected) preview.textContent = "\u26A0\uFE0F \u7121\u6CD5\u8B80\u53D6\u8A72\u7B46\u8A18\u5167\u5BB9\u3002";
  });
}
var DEFAULT_WATCHLIST_SYMBOLS = ["XAUUSD", "US100", "US30", "EURUSD", "GBPUSD", "USDJPY"];
var WATCH_CYCLE = ["wait", "alert", "skip"];
var WATCH_META = {
  wait: { label: "\u23F3 \u5F85\u770B", cls: "is-wait" },
  alert: { label: "\u{1F3AF} \u7B49\u8B66\u5831", cls: "is-alert" },
  skip: { label: "\u{1F6AB} \u8DF3\u904E", cls: "is-skip" }
};
function renderWatchlistBody(card, head, mod, todayKey) {
  const symbols = Array.isArray(mod.items) && mod.items.length ? mod.items : DEFAULT_WATCHLIST_SYMBOLS;
  const storageKey = `tos_cmod_watchlist_${mod.id}_${todayKey}`;
  let state = {};
  try {
    state = JSON.parse(window.localStorage.getItem(storageKey) || "{}") || {};
  } catch {
    state = {};
  }
  const right = head.createDiv({ cls: "tos-row tos-cmod-wl-head-right" });
  const summaryEl = right.createSpan({ cls: "tos-badge neutral" });
  const resetBtn = right.createEl("button", { cls: "tos-ext-btn", text: "\u21BA \u91CD\u7F6E" });
  resetBtn.title = "\u6E05\u7A7A\u4ECA\u65E5\u5019\u9078\u72C0\u614B\u8207\u5099\u8A3B";
  const listEl = card.createDiv({ cls: "tos-cmod-wl-list" });
  const saveState2 = () => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
    }
  };
  const updateSummary = () => {
    let alerts = 0;
    let skips = 0;
    for (const sym of symbols) {
      const st = state[sym]?.status || "wait";
      if (st === "alert") alerts += 1;
      else if (st === "skip") skips += 1;
    }
    summaryEl.textContent = `\u{1F3AF} ${alerts} \u7B49\u8B66\u5831 \xB7 \u{1F6AB} ${skips} \u8DF3\u904E`;
  };
  const paintRows = () => {
    listEl.empty();
    for (const sym of symbols) {
      const cur = state[sym] || { status: "wait", note: "" };
      const meta = WATCH_META[cur.status] || WATCH_META.wait;
      const row = listEl.createDiv({ cls: `tos-cmod-wl-row ${meta.cls}` });
      row.createSpan({ cls: "tos-cmod-wl-sym", text: sym });
      const statusBtn = row.createEl("button", {
        cls: `tos-cmod-wl-btn ${meta.cls}`,
        text: meta.label
      });
      statusBtn.title = "\u9EDE\u64CA\u5207\u63DB\uFF1A\u5F85\u770B \u2192 \u7B49\u8B66\u5831 \u2192 \u8DF3\u904E";
      statusBtn.onclick = () => {
        const idx = WATCH_CYCLE.indexOf(cur.status);
        const nextStatus = WATCH_CYCLE[(idx + 1) % WATCH_CYCLE.length];
        state[sym] = { status: nextStatus, note: cur.note };
        saveState2();
        updateSummary();
        paintRows();
      };
      const inp = row.createEl("input", {
        type: "text",
        cls: "tos-cmod-wl-note",
        placeholder: cur.status === "skip" ? "\u8DF3\u904E\uFF0F\u6263\u5206\u7406\u7531..." : "\u50F9\u4F4D\u63D0\u9192\u6216\u4E00\u53E5\u5099\u8A3B..."
      });
      inp.value = cur.note || "";
      inp.oninput = () => {
        state[sym] = { status: state[sym]?.status || cur.status, note: inp.value };
        saveState2();
      };
    }
  };
  resetBtn.onclick = (ev) => {
    ev.stopPropagation();
    state = {};
    try {
      window.localStorage.removeItem(storageKey);
    } catch {
    }
    updateSummary();
    paintRows();
  };
  updateSummary();
  paintRows();
}

// src/modals/module-picker.ts
var import_obsidian6 = require("obsidian");
var MODULE_CATALOG = [
  {
    kind: "heatmap",
    group: "builtin",
    icon: "\u{1F525}",
    name: "35 \u65E5\u4EA4\u6613\uFF0F\u7DF4\u529F\u71B1\u529B\u6253\u5361",
    desc: "\u4EFF\u661F\u591C\u5100\u8868\u677F\u71B1\u529B\u77E9\u9663\uFF0C\u986F\u793A\u8FD1 35 \u5929\u6BCF\u65E5\u4EA4\u6613\u3001DRC\u3001\u756B\u5716\u8207 A+ \u6D3B\u8E8D\u5EA6\u3002",
    defaultTitle: "\u{1F525} \u8FD1 35 \u65E5\u4F5C\u6230\u71B1\u529B\u6253\u5361",
    defaultSpan: "1/3",
    needsEditor: false
  },
  {
    kind: "mini_kpi",
    group: "builtin",
    icon: "\u{1F4CA}",
    name: "\u8FF7\u4F60\u5317\u6975\u661F KPI \u6A6B\u689D",
    desc: "\u9802\u90E8 4 \u5927\u7C97\u9AD4\u6307\u6A19\u5361\uFF1A\u672C\u9031 R\u3001\u7E3D\u52DD\u7387\u3001PF \u7372\u5229\u56E0\u5B50\u3001\u884C\u70BA\u5408\u898F\u7387\u3002",
    defaultTitle: "\u{1F4CA} \u5317\u6975\u661F\u6838\u5FC3\u5100\u8868",
    defaultSpan: "full",
    needsEditor: false
  },
  {
    kind: "playbook",
    group: "builtin",
    icon: "\u{1F5BC}\uFE0F",
    name: "A+ Playbook \u8996\u89BA\u9328\u5B9A\u8F2A\u64AD",
    desc: "\u81EA\u52D5\u6293\u53D6 A+ \u5716\u5EAB (PB) \u622A\u5716\u6BCF\u65E5\u8F2A\u64AD\uFF0C\u76E4\u524D\u5F37\u5316\u9AD8\u52DD\u7387\u5F62\u614B\u8A18\u61B6\u3002",
    defaultTitle: "\u{1F5BC}\uFE0F A+ Playbook \u6BCF\u65E5\u8996\u89BA\u9328\u5B9A",
    defaultSpan: "1/2",
    needsEditor: false
  },
  {
    kind: "timer",
    group: "builtin",
    icon: "\u23F1\uFE0F",
    name: "\u76E4\u4E2D\u7D00\u5F8B\u5C08\u6CE8\u5012\u6578\u5668",
    desc: "15 / 30 / 45 / 60 \u5206\u9418\u7CBE\u6E96\u5012\u6578\uFF0C\u6642\u9593\u5230\u63D0\u9192\u96E2\u958B\u76E4\u9762\u9632\u904E\u5EA6\u4EA4\u6613\u3002",
    defaultTitle: "\u23F1\uFE0F \u76E4\u4E2D\u5C08\u6CE8\u7D00\u5F8B\u8A08\u6642\u5668",
    defaultSpan: "1/3",
    needsEditor: false
  },
  {
    kind: "watchlist",
    group: "builtin",
    icon: "\u{1F3AF}",
    name: "\u4ECA\u65E5\u5019\u9078\u54C1\u7A2E\u6C7A\u7B56\u55AE",
    desc: "\u76E4\u524D\u5FEB\u901F\u6A19\u8A3B\u5404\u54C1\u7A2E\u72C0\u614B\uFF08\u5F85\u770B / \u7B49\u8B66\u5831 / \u8DF3\u904E\uFF09\u8207\u4E00\u53E5\u6263\u5206\u7406\u7531\uFF0C\u8DE8\u65E5\u81EA\u52D5\u91CD\u7F6E\u9632\u624B\u7662\u3002",
    defaultTitle: "\u{1F3AF} \u4ECA\u65E5\u5019\u9078\u54C1\u7A2E\u6C7A\u7B56\u55AE",
    defaultSpan: "1/2",
    needsEditor: false
  },
  {
    kind: "memo",
    group: "custom",
    icon: "\u{1F4DD}",
    name: "\u81EA\u8A02\u4FBF\u5229\u8CBC\uFF0F\u5FC3\u6CD5\u5361",
    desc: "\u81EA\u7531\u64B0\u5BEB\u76E4\u524D\u5FC3\u6CD5\u3001\u672C\u9031\u4EA4\u6613\u7126\u9EDE\u3001\u7D05\u7DDA\u63D0\u9192\uFF08\u652F\u63F4 **\u7C97\u9AD4** \u8207\u6E05\u55AE\uFF09\u3002",
    defaultTitle: "\u{1F4DD} \u672C\u9031\u76E4\u524D\u5FC3\u6CD5",
    defaultSpan: "1/3",
    needsEditor: true
  },
  {
    kind: "checklist",
    group: "custom",
    icon: "\u2705",
    name: "\u81EA\u8A02\u6BCF\u65E5\u52FE\u9078\u6E05\u55AE",
    desc: "\u5EFA\u7ACB\u5C08\u5C6C\u76E4\u524D\uFF0F\u76E4\u5F8C\uFF0F\u9031\u672B\u5FA9\u76E4 Checklist\uFF0C\u6BCF\u65E5\u4E92\u52D5\u52FE\u9078\u81EA\u52D5\u8A18\u61B6\u3002",
    defaultTitle: "\u2705 \u76E4\u524D\u5C08\u5C6C\u6AA2\u6838\u6E05\u55AE",
    defaultSpan: "1/3",
    needsEditor: true
  },
  {
    kind: "links",
    group: "custom",
    icon: "\u{1F517}",
    name: "\u81EA\u8A02\u5FEB\u6377\u6309\u9215\u7D44",
    desc: "\u4E00\u9375\u958B\u555F\u5E38\u7528 Vault \u7B46\u8A18\u6216\u5916\u90E8\u7DB2\u7AD9\uFF08TradingView\u3001\u5238\u5546\u3001\u8CA1\u7D93\u65B0\u805E\uFF09\u3002",
    defaultTitle: "\u{1F517} \u4F5C\u6230\u5FEB\u6377\u5165\u53E3",
    defaultSpan: "1/3",
    needsEditor: true
  },
  {
    kind: "note_embed",
    group: "custom",
    icon: "\u{1F4C4}",
    name: "Vault \u7B46\u8A18\u5373\u6642\u5D4C\u5165\u5361",
    desc: "\u6307\u5B9A Vault \u5167\u4EFB\u4E00\u7BC7 Markdown \u7B46\u8A18\uFF0C\u76F4\u63A5\u5C07\u5167\u5BB9\u9810\u89BD\u5D4C\u5728\u5DE5\u4F5C\u53F0\u4E0A\u3002",
    defaultTitle: "\u{1F4C4} \u6838\u5FC3\u61B2\u6CD5\u6458\u8981",
    defaultSpan: "1/2",
    needsEditor: true
  }
];
var ModulePickerModal = class extends import_obsidian6.Modal {
  constructor(app, tabId, onAdd) {
    super(app);
    __publicField(this, "tabId");
    __publicField(this, "onAdd");
    this.tabId = tabId;
    this.onAdd = onAdd;
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass("tos-mod-picker");
    contentEl.createEl("h2", { text: "\u{1F9E9} \u65B0\u589E\u5DE5\u4F5C\u53F0\u6A21\u7D44" });
    contentEl.createDiv({
      cls: "tos-editor-hint",
      text: "\u9078\u64C7\u4EFB\u4E00\u6A21\u7D44\u52A0\u5165\u76EE\u524D\u5206\u9801\uFF0C\u65B0\u589E\u5F8C\u7686\u53EF\u81EA\u7531\u62D6\u66F3\u6392\u5E8F\u3001\u8ABF\u6574\u5BEC\u5EA6\uFF081/3\u30FB1/2\u30FB2/3\u30FB\u5168\u5BEC\uFF09\u6216\u9EDE \u270F\uFE0F \u7DE8\u8F2F\u5167\u5BB9\u3002"
    });
    const renderGroup = (title, items) => {
      contentEl.createEl("h3", { cls: "tos-mod-picker-sec", text: title });
      const grid = contentEl.createDiv({ cls: "tos-mod-picker-grid" });
      for (const it of items) {
        const card = grid.createDiv({ cls: "tos-mod-picker-card" });
        const top = card.createDiv({ cls: "tos-mod-picker-top" });
        top.createSpan({ cls: "tos-mod-picker-icon", text: it.icon });
        top.createSpan({ cls: "tos-mod-picker-name", text: it.name });
        card.createDiv({ cls: "tos-mod-picker-desc", text: it.desc });
        card.onclick = async () => {
          const baseMod = {
            id: `mod_${it.kind}_${Date.now().toString(36)}`,
            tabId: this.tabId,
            kind: it.kind,
            title: it.defaultTitle,
            span: it.defaultSpan,
            content: it.kind === "memo" ? "- **\u53EA\u7B49 A+ \u7D50\u69CB**\uFF0C\u6C92\u89F8\u767C\u4E0D\u958B\u55AE\n- \u9023\u8667 2 \u55AE\u6E1B\u901F\uFF0C\u9023\u8667 3 \u55AE\u5F37\u5236\u95DC\u6A5F" : void 0,
            items: it.kind === "checklist" ? ["\u6AA2\u67E5\u4ECA\u65E5 USD/EUR/GBP/JPY \u7D05\u6A19\u6578\u64DA", "\u78BA\u8A8D NY 17:00 \u65E5\u7DDA\u65B9\u5411\u8207\u95DC\u9375\u6D41\u52D5\u6027\u4F4D", "\u78BA\u8A8D\u672C\u55AE\u98A8\u96AA \u2264 1.0R"] : void 0,
            links: it.kind === "links" ? [
              { label: "TradingView \u770B\u76E4", target: "https://www.tradingview.com/chart/", isUrl: true },
              { label: "L0 \u6838\u5FC3\u61B2\u6CD5", target: "01_\u6211\u7684\u4EA4\u6613\u61B2\u6CD5\u8207SOP/1_\u6211\u7684L0\u6838\u5FC3\u4EA4\u6613\u61B2\u6CD5.md", isUrl: false }
            ] : void 0,
            notePath: it.kind === "note_embed" ? "01_\u6211\u7684\u4EA4\u6613\u61B2\u6CD5\u8207SOP/1_\u6211\u7684L0\u6838\u5FC3\u4EA4\u6613\u61B2\u6CD5.md" : void 0,
            timerMinutes: it.kind === "timer" ? 30 : void 0
          };
          this.close();
          if (it.needsEditor) {
            new CustomModuleEditorModal(this.app, baseMod, async (finalMod) => {
              await this.onAdd(finalMod);
              new import_obsidian6.Notice(`\u2705 \u5DF2\u65B0\u589E\u6A21\u7D44\u300C${finalMod.title}\u300D`);
            }).open();
          } else {
            await this.onAdd(baseMod);
            new import_obsidian6.Notice(`\u2705 \u5DF2\u65B0\u589E\u6A21\u7D44\u300C${baseMod.title}\u300D`);
          }
        };
      }
    };
    renderGroup("\u26A1 \u5167\u5EFA\u5F37\u5316\u6A21\u7D44\uFF08\u4E00\u9375\u5373\u7528\uFF09", MODULE_CATALOG.filter((x) => x.group === "builtin"));
    renderGroup("\u2728 \u81EA\u8A02\u6A21\u7D44\uFF08\u53EF\u7121\u9650\u65B0\u589E\uFF09", MODULE_CATALOG.filter((x) => x.group === "custom"));
  }
};
var CustomModuleEditorModal = class extends import_obsidian6.Modal {
  constructor(app, mod, onSave, onDelete) {
    super(app);
    __publicField(this, "draft");
    __publicField(this, "onSave");
    __publicField(this, "onDelete");
    this.draft = JSON.parse(JSON.stringify(mod));
    this.onSave = onSave;
    this.onDelete = onDelete;
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.addClass("tos-card-cfg-modal");
    contentEl.createEl("h3", { text: `\u270F\uFE0F \u7DE8\u8F2F\u6A21\u7D44\uFF5C${this.draft.title || this.draft.kind}` });
    const titleFd = contentEl.createDiv({ cls: "tos-field" });
    titleFd.createSpan({ text: "\u5361\u7247\u6A19\u984C" });
    const titleInp = titleFd.createEl("input", { type: "text" });
    titleInp.value = this.draft.title || "";
    titleInp.oninput = () => {
      this.draft.title = titleInp.value;
    };
    const spanFd = contentEl.createDiv({ cls: "tos-field" });
    spanFd.createSpan({ text: "\u684C\u9762\u7248\u5BEC\u5EA6\uFF086 \u6B04\u7DB2\u683C\uFF09" });
    const spanRow = spanFd.createDiv({ cls: "tos-row tos-span-pills" });
    const spanBtns = [];
    const syncSpan = () => {
      for (const b of spanBtns) b.el.classList.toggle("active", b.v === (this.draft.span || "1/2"));
    };
    for (const [v, t] of [
      ["1/3", "1/3 \u5BEC"],
      ["1/2", "1/2 \u5BEC"],
      ["2/3", "2/3 \u5BEC"],
      ["full", "\u5168\u5BEC"]
    ]) {
      const btn = spanRow.createEl("button", { cls: "tos-filter-pill", text: t });
      btn.onclick = (ev) => {
        ev.preventDefault();
        this.draft.span = v;
        syncSpan();
      };
      spanBtns.push({ v, el: btn });
    }
    syncSpan();
    if (this.draft.kind === "memo") {
      const fd = contentEl.createDiv({ cls: "tos-field" });
      fd.createSpan({ text: "\u4FBF\u5229\u8CBC\u5167\u5BB9\uFF08\u6BCF\u884C\u4E00\u689D\uFF0C\u652F\u63F4 **\u7C97\u9AD4** \u8207 - \u6E05\u55AE\uFF09" });
      const ta = fd.createEl("textarea", { cls: "tos-cmod-ta" });
      ta.rows = 6;
      ta.value = this.draft.content || "";
      ta.oninput = () => {
        this.draft.content = ta.value;
      };
    } else if (this.draft.kind === "checklist") {
      const fd = contentEl.createDiv({ cls: "tos-field" });
      fd.createSpan({ text: "\u6AA2\u6838\u6E05\u55AE\u9805\u76EE\uFF08\u6BCF\u884C\u4E00\u984C\uFF0C\u6BCF\u65E5\u81EA\u52D5\u8A18\u61B6\u52FE\u9078\uFF09" });
      const ta = fd.createEl("textarea", { cls: "tos-cmod-ta" });
      ta.rows = 6;
      ta.value = (this.draft.items || []).join("\n");
      ta.oninput = () => {
        this.draft.items = ta.value.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
      };
    } else if (this.draft.kind === "links") {
      const fd = contentEl.createDiv({ cls: "tos-field" });
      fd.createSpan({ text: "\u5FEB\u6377\u6309\u9215\uFF08\u6BCF\u884C\u4E00\u7D44\uFF0C\u683C\u5F0F\uFF1A\u6309\u9215\u540D\u7A31 | \u7B46\u8A18\u8DEF\u5F91\u6216 https://\u7DB2\u5740\uFF09" });
      const ta = fd.createEl("textarea", { cls: "tos-cmod-ta" });
      ta.rows = 6;
      ta.value = (this.draft.links || []).map((l) => `${l.label} | ${l.target}`).join("\n");
      ta.oninput = () => {
        this.draft.links = ta.value.split(/\r?\n/).map((s) => s.trim()).filter(Boolean).map((line) => {
          const idx = line.indexOf("|");
          const label = idx >= 0 ? line.slice(0, idx).trim() : line;
          const target = idx >= 0 ? line.slice(idx + 1).trim() : line;
          return { label, target, isUrl: /^https?:\/\//i.test(target) };
        });
      };
    } else if (this.draft.kind === "note_embed") {
      const fd = contentEl.createDiv({ cls: "tos-field" });
      fd.createSpan({ text: "\u6B32\u5D4C\u5165\u4E4B Vault \u7B46\u8A18\u76F8\u5C0D\u8DEF\u5F91\uFF08\u542B .md\uFF09" });
      const inp = fd.createEl("input", { type: "text" });
      inp.value = this.draft.notePath || "";
      inp.placeholder = "01_\u6211\u7684\u4EA4\u6613\u61B2\u6CD5\u8207SOP/1_\u6211\u7684L0\u6838\u5FC3\u4EA4\u6613\u61B2\u6CD5.md";
      inp.oninput = () => {
        this.draft.notePath = inp.value.trim();
      };
    } else if (this.draft.kind === "timer") {
      const fd = contentEl.createDiv({ cls: "tos-field" });
      fd.createSpan({ text: "\u9810\u8A2D\u5012\u6578\u5206\u9418\u6578\uFF081\uFF5E180\uFF09" });
      const inp = fd.createEl("input", { type: "number" });
      inp.value = String(this.draft.timerMinutes || 30);
      inp.oninput = () => {
        this.draft.timerMinutes = Math.max(1, Math.min(180, Number(inp.value) || 30));
      };
    }
    const foot = contentEl.createDiv({ cls: "tos-row tos-modal-actions" });
    if (this.onDelete) {
      const delBtn = foot.createEl("button", { cls: "tos-ext-btn tos-btn-danger-ghost", text: "\u{1F5D1}\uFE0F \u79FB\u9664\u6B64\u6A21\u7D44" });
      delBtn.onclick = async () => {
        await this.onDelete?.();
        new import_obsidian6.Notice("\u5DF2\u79FB\u9664\u81EA\u8A02\u6A21\u7D44");
        this.close();
      };
    }
    const cancelBtn = foot.createEl("button", { text: "\u53D6\u6D88" });
    cancelBtn.onclick = () => this.close();
    const saveBtn = foot.createEl("button", { cls: "mod-cta", text: "\u{1F4BE} \u5957\u7528\u6A21\u7D44" });
    saveBtn.onclick = async () => {
      if (!this.draft.title.trim()) this.draft.title = "\u{1F9E9} \u81EA\u8A02\u6A21\u7D44";
      await this.onSave(this.draft);
      this.close();
    };
  }
};

// src/modals/unified-editor.ts
var import_obsidian7 = require("obsidian");
var LONG_FIELDS = /* @__PURE__ */ new Set(["def", "rx", "desc", "txt", "v", "rule", "text"]);
var WIDE_FIELDS = /* @__PURE__ */ new Set(["def", "rx", "desc", "txt", "v"]);
var NAV_ITEMS = [
  { id: "global", label: "\u{1F310} \u5168\u57DF\u8207\u5916\u89C0" },
  { id: "ops", label: "\u2694\uFE0F \u4ECA\u65E5\u4F5C\u6230" },
  { id: "intel", label: "\u{1F4E1} \u6BCF\u65E5\u8CC7\u8A0A" },
  { id: "strategy", label: "\u{1F4D0} \u7B56\u7565\u8056\u7D93" },
  { id: "ledger", label: "\u{1F4D2} \u6230\u60C5\u7E3D\u5E33" },
  { id: "stats", label: "\u{1F4CA} \u767E\u55AE\u9AD4\u6AA2" },
  { id: "map", label: "\u{1F3AF} \u751F\u6DAF\u5730\u5716" },
  { id: "modules", label: "\u{1F9E9} \u6A21\u7D44\u8207\u5099\u4EFD" }
];
var TAB_NAMES = {
  ops: "\u2694\uFE0F \u4ECA\u65E5\u4F5C\u6230",
  intel: "\u{1F4E1} \u6BCF\u65E5\u8CC7\u8A0A",
  strategy: "\u{1F4D0} \u7B56\u7565\u8056\u7D93",
  ledger: "\u{1F4D2} \u6230\u60C5\u7E3D\u5E33",
  stats: "\u{1F4CA} \u767E\u55AE\u9AD4\u6AA2",
  map: "\u{1F3AF} \u751F\u6DAF\u5730\u5716"
};
var TITLE_PH = {
  appTitle: "\u2694\uFE0F Trading OS \u64CD\u63A7\u5DE5\u4F5C\u53F0",
  tab_ops: "\u2694\uFE0F \u4ECA\u65E5\u4F5C\u6230",
  tab_intel: "\u{1F4E1} \u6BCF\u65E5\u8CC7\u8A0A",
  tab_strategy: "\u{1F4D0} \u7B56\u7565\u8056\u7D93",
  tab_ledger: "\u{1F4D2} \u6230\u60C5\u7E3D\u5E33",
  tab_stats: "\u{1F4CA} \u767E\u55AE\u9AD4\u6AA2",
  tab_map: "\u{1F3AF} \u751F\u6DAF\u5730\u5716",
  card_gate: "\u{1F6A6} \u76E4\u4E2D\u958B\u5009\u9598\u9580",
  card_sizer: "\u{1F9EE} \u624B\u6578\u8A66\u7B97",
  card_drc: "\u{1F319} \u4ECA\u65E5 DRC \u7D50\u7B97",
  card_ops_rx: "\u{1F489} \u75AB\u82D7\u8655\u65B9\uFF08\u884C\u70BA\u5B9A\u7FA9 \xD7 \u8655\u65B9\uFF09",
  card_ops_viol: "\u{1F6A8} \u8FD1\u671F\u9055\u7D00\u3001\u72AF\u932F\u6B21\u6578",
  card_ops_playbook: "\u{1F5BC}\uFE0F A+ Playbook \u6BCF\u65E5\u8996\u89BA\u9328\u5B9A",
  card_intel_ctrl: "\u{1F4E1} Allen \u6BCF\u65E5\u5373\u6642\u4F5C\u6230\u8CC7\u8A0A",
  card_intel_tz: "\u{1F552} \u7D10\u7D04\u57FA\u6E96\u6642\u5340\u3001Killzones",
  card_intel_cal: "\u{1F4C5} \u672C\u9031\u6838\u5FC3\u6578\u64DA\u907F\u96F7\u65E5\u66C6\uFF08USD / EUR / GBP / JPY\uFF09",
  card_intel_mkt: "\u{1F4CA} 6 \u5927\u54C1\u7A2E\u7D50\u69CB\u4F4D\u6383\u63CF",
  card_strat_selector: "\u{1F4D0} \u4E09\u8ECC\u7B56\u7565\u5207\u63DB\u3001\u539F\u8AB2\u9435\u5F8B",
  card_strat_left: "\u{1F4FA} \u770B\u76E4\u7D50\u69CB\u3001\u539F\u8AB2\u786C\u6A19\u6E96",
  card_strat_right: "\u{1F3AF} \u5B50\u62DB\u5F0F\u6230\u7E3E\u3001\u6301\u5009\u6642\u9593\u8EF8",
  sec_strat_tf: "\u6642\u6846\u968E\u68AF",
  sec_strat_checks: "\u9032\u5834\u786C\u6A19\u6E96\u3001\u5426\u6C7A\u7D05\u7DDA\uFF08\u9023\u52D5\u4ECA\u65E5\u4F5C\u6230\uFF09",
  sec_strat_specs: "\u6307\u6A19\u3001\u4ECB\u9762\u898F\u683C",
  sec_strat_subs: "\u5B50\u62DB\u5F0F\u5BE6\u7E3E\uFF08\u81EA\u52D5\u9023\u52D5\u5E33\u672C\uFF09",
  sec_strat_tl: "\u9032\u5834\u3001\u6301\u5009\u7BA1\u7406\u6642\u9593\u8EF8",
  card_ledger_main: "\u{1F4D2} \u4EA4\u6613\u7E3D\u5E33\u672C\uFF08\u9EDE\u64CA\u300C\u270F\uFE0F \u7D50\u7B97/\u7DE8\u8F2F\u300D\u514D\u624B\u6539 YAML\uFF09",
  card_ledger_cal: "\u{1F4C5} \u4EA4\u6613\u65E5\u66C6",
  card_ledger_drc: "\u{1F319} \u6700\u8FD1 7 \u5929 DRC",
  card_stats_overview: "\u23F1\uFE0F \u6230\u60C5\u7D71\u8A08\u5340\u9593",
  card_stats_curve: "\u{1F4C8} \u7D2F\u8A08 R \u6DE8\u503C\u66F2\u7DDA\uFF08Equity Curve\uFF09",
  card_stats_donut: "\u{1F369} \u76C8\u8667\u5206\u4F48\uFF08WIN / LOSS / BE\uFF09",
  card_stats_setup: "\u{1F9ED} \u7B56\u7565\u8868\u73FE",
  card_stats_symbol: "\u{1F4B9} \u5404\u54C1\u7A2E\u8868\u73FE\uFF08\u4F9D\u7D2F\u8A08 R\uFF09",
  card_stats_grade: "\u{1F3AF} A\uFF5EE \u54C1\u8CEA\u7167\u5996\u93E1",
  card_stats_session: "\u{1F552} \u4EA4\u6613\u6642\u6BB5\u8868\u73FE\uFF08\u4E9E\uFF0F\u502B\uFF0F\u7F8E\uFF09",
  card_stats_slice: "\u{1F9EA} \u6BCF 25 \u7B46\u5916\u79D1\u5207\u7247\u9AD4\u6AA2",
  card_map_course: "\u{1F4DA} \u73FE\u4EE3\u5FC5\u4FEE\u8AB2",
  card_map_hw: "\u270D\uFE0F \u756B\u5716\u4F5C\u696D HW",
  card_map_pb: "\u{1F3AF} A+ \u5716\u5EAB PB",
  card_map_series: "\u{1F4DA} Allen \u4E3B\u7DDA\u8AB2\u7A0B\u9032\u5EA6\uFF08\u9EDE\u64CA\u958B\u555F MOC\uFF09",
  card_map_links: "\u{1F9ED} \u7CFB\u7D71\u5165\u53E3"
};
var UnifiedEditorModal = class extends import_obsidian7.Modal {
  constructor(app, view, env, opts) {
    super(app);
    __publicField(this, "view");
    __publicField(this, "env");
    __publicField(this, "opts");
    __publicField(this, "mode");
    __publicField(this, "activeNav");
    __publicField(this, "activeStrategyId");
    __publicField(this, "data", null);
    __publicField(this, "dayCutoffMode", "ny17");
    __publicField(this, "gates", {
      hwGoal: 20,
      pbGoal: 25,
      tradeGoal: 100,
      pfTarget: 2
    });
    __publicField(this, "cardLayouts", {});
    __publicField(this, "customModules", []);
    __publicField(this, "themeDraft");
    // 單卡模式中的卡片外觀草稿
    __publicField(this, "cardSpanDraft", "1/2");
    __publicField(this, "cardHiddenDraft", false);
    __publicField(this, "dirty", false);
    __publicField(this, "savedOnce", false);
    __publicField(this, "dirtyEl", null);
    __publicField(this, "saveBtn", null);
    __publicField(this, "file", null);
    __publicField(this, "_onKeydown", null);
    this.view = view;
    this.env = env;
    this.opts = opts;
    this.mode = opts.mode || "global";
    this.activeNav = opts.initialNav || opts.tabId || "global";
    if (!NAV_ITEMS.some((n) => n.id === this.activeNav)) this.activeNav = "global";
    this.activeStrategyId = opts.activeStrategyId || view?.activeStrategyId || "reversion";
    this.themeDraft = normalizeTheme(view?.plugin?.settings?.theme);
    this.cardSpanDraft = opts.currentSpan || "1/2";
    this.cardHiddenDraft = Boolean(opts.currentHidden);
  }
  markDirty() {
    this.savedOnce = false;
    if (!this.dirty) {
      this.dirty = true;
      if (this.dirtyEl) this.dirtyEl.textContent = "\u25CF \u672A\u5132\u5B58";
      if (this.saveBtn) this.saveBtn.textContent = "\u{1F4BE} \u5132\u5B58\u8B8A\u66F4";
    }
  }
  loadDataFromConfig(cfg) {
    const clone = (v) => JSON.parse(JSON.stringify(v));
    const def = this.env.defaultConfig;
    this.data = {
      constitution: clone(cfg.constitution || def.constitution),
      vaccines: clone(cfg.vaccines || def.vaccines),
      series: clone(cfg.series || def.series),
      links: clone(cfg.links || def.links),
      strategies: clone(cfg.strategies || def.strategies),
      symbols: clone(cfg.symbols || this.env.defaultSymbols),
      ledgerSymbols: (Array.isArray(cfg.ledgerSymbols) ? cfg.ledgerSymbols : Array.isArray(def.ledgerSymbols) ? def.ledgerSymbols : (this.env.defaultSymbols || []).map((x) => x.symbol)).map((x) => ({ symbol: String(x || "").trim().toUpperCase() })).filter((x) => x.symbol),
      killzones: clone(Array.isArray(cfg.killzones) && cfg.killzones.length ? cfg.killzones : def.killzones || []),
      uiTitles: clone(cfg.uiTitles && typeof cfg.uiTitles === "object" ? cfg.uiTitles : {})
    };
    this.dayCutoffMode = cfg.dayCutoffMode === "taipei" ? "taipei" : "ny17";
    this.gates = Object.assign({ hwGoal: 20, pbGoal: 25, tradeGoal: 100, pfTarget: 2 }, cfg.gates || {});
    this.cardLayouts = clone(cfg.cardLayouts && typeof cfg.cardLayouts === "object" ? cfg.cardLayouts : {});
    this.customModules = clone(Array.isArray(cfg.customModules) ? cfg.customModules : []);
  }
  onClose() {
    if (this._onKeydown) {
      window.removeEventListener("keydown", this._onKeydown, true);
      this._onKeydown = null;
    }
    if (this.dirty && !this.savedOnce) new import_obsidian7.Notice("\u26A0\uFE0F \u95DC\u9589\u672A\u5132\u5B58\uFF0C\u4FEE\u6539\u5DF2\u653E\u68C4");
  }
  async onOpen() {
    const cfgPath = this.env.getConfigPath();
    this.file = this.app.vault.getAbstractFileByPath(cfgPath);
    let cfg = this.env.defaultConfig;
    if (this.file instanceof import_obsidian7.TFile) {
      try {
        cfg = Object.assign({}, this.env.defaultConfig, JSON.parse(await this.app.vault.read(this.file)));
      } catch {
        new import_obsidian7.Notice("\u8A2D\u5B9A\u6A94\u683C\u5F0F\u6709\u8AA4\uFF0C\u5148\u8F09\u5165\u9810\u8A2D\u503C");
      }
    }
    this.loadDataFromConfig(cfg);
    this.renderModal();
    this._onKeydown = (ev) => {
      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "s") {
        ev.preventDefault();
        if (this.saveBtn) this.saveBtn.click();
      }
    };
    window.addEventListener("keydown", this._onKeydown, true);
  }
  async saveAll() {
    if (this.contentEl) {
      this.contentEl.querySelectorAll("input[data-ui-title-key]").forEach((el) => {
        const tk = el.dataset.uiTitleKey;
        if (tk) this.data.uiTitles[tk] = el.value;
      });
    }
    const activeEl = document.activeElement;
    if (activeEl && this.contentEl && this.contentEl.contains(activeEl) && (activeEl.tagName === "INPUT" || activeEl.tagName === "TEXTAREA")) {
      activeEl.dispatchEvent(new Event("change", { bubbles: true }));
    }
    const cleanTitles = {};
    for (const [k, v] of Object.entries(this.data.uiTitles || {})) {
      const trimmed = String(v || "").trim();
      if (trimmed) cleanTitles[k] = trimmed;
    }
    let nextLayouts = JSON.parse(JSON.stringify(this.cardLayouts || {}));
    if (this.mode === "card" && this.opts.tabId && this.opts.cardId) {
      const updated = updateCardPrefInLayout(
        this.opts.tabId,
        this.opts.cardId,
        { span: this.cardSpanDraft, hidden: this.cardHiddenDraft },
        nextLayouts,
        this.customModules
      );
      nextLayouts = { ...nextLayouts, [this.opts.tabId]: updated };
      this.cardLayouts = nextLayouts;
    }
    const out = {
      _\u8AAA\u660E: "\u6539\u9019\u500B\u6A94\u6848\u5C31\u80FD\u6539\u5DE5\u4F5C\u53F0\u5167\u5BB9\u3002\u5B58\u6A94\u5F8C\u7ACB\u5373\u751F\u6548\u3002",
      constitution: this.data.constitution.map((x, i) => ({
        key: x.key || `g${i + 1}`,
        title: x.title || "",
        desc: x.desc || ""
      })),
      filters: [],
      vaccines: this.data.vaccines.map((x) => ({ tag: x.tag || "", def: x.def || "", rx: x.rx || "" })),
      gates: {
        hwGoal: Number(this.gates.hwGoal) || 20,
        pbGoal: Number(this.gates.pbGoal) || 25,
        tradeGoal: Number(this.gates.tradeGoal) || 100,
        pfTarget: Number(this.gates.pfTarget) || 2
      },
      series: this.data.series.map((x) => ({ prefix: x.prefix || "", label: x.label || "", moc: x.moc || "" })),
      links: this.data.links.map((x) => ({ label: x.label || "", path: x.path || "" })),
      strategies: this.data.strategies,
      killzones: (Array.isArray(this.data.killzones) ? this.data.killzones : []).map((x) => ({
        name: String(x.name || "").trim() || "\u{1F552} Killzone",
        nyStart: String(x.nyStart || "").trim(),
        nyEnd: String(x.nyEnd || "").trim()
      })).filter((x) => x.nyStart && x.nyEnd),
      dayCutoffMode: this.dayCutoffMode === "taipei" ? "taipei" : "ny17",
      symbols: this.data.symbols.map((x) => ({
        symbol: String(x.symbol || "").trim().toUpperCase(),
        label: String(x.label || "").trim(),
        pipVal: Number(x.pipVal) || 10,
        unitHint: String(x.unitHint || "").trim()
      })).filter((x) => x.symbol),
      ledgerSymbols: (Array.isArray(this.data.ledgerSymbols) ? this.data.ledgerSymbols : []).map((x) => String(typeof x === "string" ? x : x?.symbol || "").trim().toUpperCase()).filter(Boolean),
      uiTitles: cleanTitles,
      cardLayouts: nextLayouts,
      customModules: this.customModules,
      diagrams: (this.data && typeof this.data.diagrams === "object") ? this.data.diagrams : buildDiagramsSnapshot()
    };
    try {
      const text = JSON.stringify(out, null, 2);
      const cfgPath = this.env.getConfigPath();
      if (this.file instanceof import_obsidian7.TFile) await this.app.vault.modify(this.file, text);
      else this.file = await this.app.vault.create(cfgPath, text);
      this.env.applyConfig(out);
      if (this.view) this.view._skipNextLoadConfigUntil = Date.now() + 1800;
      if (this.view?.plugin?.saveSettings) {
        await this.view.plugin.saveSettings({
          ...this.view.plugin.settings,
          theme: normalizeTheme(this.themeDraft)
        });
      }
      this.savedOnce = true;
      this.dirty = false;
      if (this.dirtyEl) this.dirtyEl.textContent = "\u5DF2\u5132\u5B58";
      if (this.saveBtn) this.saveBtn.textContent = "\u{1F4BE} \u5132\u5B58";
      new import_obsidian7.Notice("\u2705 \u8A2D\u5B9A\u8207\u5DE5\u4F5C\u53F0\u5167\u5BB9\u5DF2\u540C\u6B65\u66F4\u65B0");
      this.view.render(true);
      return true;
    } catch (e) {
      new import_obsidian7.Notice(`\u5132\u5B58\u5931\u6557\uFF1A${e?.message || e}`);
      return false;
    }
  }
  renderModal() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.className = `modal-content tos-editor${this.mode === "global" ? " tos-editor-global" : " tos-editor-card"}`;
    if (this.modalEl) {
      this.modalEl.classList.toggle("tos-modal-wide", this.mode === "global");
    }
    const headBar = contentEl.createDiv({ cls: "tos-editor-headbar" });
    headBar.createEl("h3", {
      text: this.mode === "card" ? `\u270F\uFE0F \u7DE8\u8F2F\u5361\u7247\uFF5C${this.opts.cardLabel || this.opts.cardId}` : "\u{1F527} Trading OS \u5168\u57DF\u8A2D\u5B9A\u4E2D\u5FC3"
    });
    const headActs = headBar.createDiv({ cls: "tos-row" });
    if (this.mode === "card") {
      const goGlobal = headActs.createEl("button", { cls: "tos-ext-btn", text: "\u{1F527} \u958B\u555F\u5168\u57DF\u8A2D\u5B9A\u4E2D\u5FC3" });
      goGlobal.onclick = () => {
        if (this.opts.tabId && this.opts.cardId) {
          this.cardLayouts = {
            ...this.cardLayouts,
            [this.opts.tabId]: updateCardPrefInLayout(
              this.opts.tabId,
              this.opts.cardId,
              { span: this.cardSpanDraft, hidden: this.cardHiddenDraft },
              this.cardLayouts,
              this.customModules
            )
          };
        }
        this.mode = "global";
        this.activeNav = this.opts.tabId && NAV_ITEMS.some((n) => n.id === this.opts.tabId) ? this.opts.tabId : "global";
        this.renderModal();
      };
    } else {
      const expAllBtn = headActs.createEl("button", { cls: "tos-ext-btn", text: "\u25BE \u5168\u90E8\u5C55\u958B" });
      expAllBtn.onclick = () => {
        contentEl.querySelectorAll(".tos-ed-main details").forEach((d) => {
          d.open = true;
        });
        requestAnimationFrame(() => {
          contentEl.querySelectorAll(".tos-ed-main textarea").forEach((ta) => this.grow(ta));
        });
      };
      const colAllBtn = headActs.createEl("button", { cls: "tos-ext-btn", text: "\u25B8 \u5168\u90E8\u6536\u95D4" });
      colAllBtn.onclick = () => {
        contentEl.querySelectorAll(".tos-ed-main details").forEach((d) => {
          d.open = false;
        });
      };
      if (this.view?.plugin?.openSetupWizard) {
        const wizBtn = headActs.createEl("button", { cls: "tos-ext-btn", text: "\u{1F680} \u5B89\u88DD\u8207\u5206\u4EAB\u7CBE\u9748" });
        wizBtn.onclick = () => {
          this.close();
          this.view.plugin.openSetupWizard();
        };
      }
    }
    if (this.mode === "card") {
      const body = contentEl.createDiv({ cls: "tos-editor-body" });
      this.renderCardFocusedBody(body);
    } else {
      const shell = contentEl.createDiv({ cls: "tos-ed-shell" });
      const nav = shell.createDiv({ cls: "tos-ed-nav" });
      const main = shell.createDiv({ cls: "tos-ed-main" });
      for (const item of NAV_ITEMS) {
        const nb = nav.createEl("button", {
          cls: `tos-ed-nav-btn${this.activeNav === item.id ? " is-active" : ""}`,
          text: item.label
        });
        nb.onclick = () => {
          this.activeNav = item.id;
          this.renderModal();
        };
      }
      this.renderGlobalSection(main, this.activeNav);
    }
    const foot = contentEl.createDiv({ cls: "tos-editor-foot tos-editor-foot-split" });
    const footLeft = foot.createDiv({ cls: "tos-row" });
    if (this.mode === "card" && this.opts.tabId) {
      const resetTab = footLeft.createEl("button", { cls: "tos-ext-btn", text: "\u21BA \u91CD\u8A2D\u672C\u9801\u4F48\u5C40" });
      resetTab.onclick = () => {
        const next = { ...this.cardLayouts };
        delete next[this.opts.tabId];
        this.cardLayouts = next;
        const reg = (TAB_CARD_REGISTRY[this.opts.tabId] || []).find((c) => c.id === this.opts.cardId);
        if (reg) {
          this.cardSpanDraft = reg.defaultSpan;
          this.cardHiddenDraft = false;
        }
        this.markDirty();
        this.renderModal();
        new import_obsidian7.Notice("\u5DF2\u91CD\u8A2D\u672C\u9801\u4F48\u5C40\uFF08\u6309\u5132\u5B58\u751F\u6548\uFF09");
      };
    } else {
      const openJsonBtn = footLeft.createEl("button", { cls: "tos-ext-btn", text: "\u{1F4C4} \u958B\u555F JSON \u539F\u6A94" });
      openJsonBtn.onclick = () => {
        this.view.openNotePath(this.env.getConfigPath());
        this.close();
      };
    }
    const footRight = foot.createDiv({ cls: "tos-row" });
    this.dirtyEl = footRight.createSpan({ cls: "tos-editor-dirty", text: this.dirty ? "\u25CF \u672A\u5132\u5B58" : "" });
    const saveBtn = footRight.createEl("button", { cls: "mod-cta", text: this.dirty ? "\u{1F4BE} \u5132\u5B58\u8B8A\u66F4" : "\u{1F4BE} \u5132\u5B58" });
    this.saveBtn = saveBtn;
    saveBtn.onclick = () => this.saveAll();
    const closeBtn = footRight.createEl("button", { text: "\u95DC\u9589" });
    closeBtn.onclick = () => {
      if (this.dirty && !this.savedOnce && closeBtn.dataset.armed !== "1") {
        closeBtn.dataset.armed = "1";
        closeBtn.textContent = "\u26A0\uFE0F \u78BA\u8A8D\u653E\u68C4\u4FEE\u6539?";
        closeBtn.classList.add("is-armed");
        window.setTimeout(() => {
          if (closeBtn.isConnected) {
            closeBtn.dataset.armed = "";
            closeBtn.textContent = "\u95DC\u9589";
            closeBtn.classList.remove("is-armed");
          }
        }, 3e3);
        return;
      }
      this.close();
    };
    contentEl.addEventListener("input", () => this.markDirty());
    contentEl.addEventListener("change", () => this.markDirty());
    requestAnimationFrame(() => {
      contentEl.querySelectorAll("textarea").forEach((ta) => this.grow(ta));
    });
  }
  /* ========================================================================
     A. 單卡專注模式（上半部：卡片標題/寬度/顯隱；下半部：100% 真實對應內容）
     ======================================================================== */
  renderCardFocusedBody(body) {
    const dispCard = body.createDiv({ cls: "tos-ed-group" });
    dispCard.createDiv({ cls: "tos-ed-group-title", text: "\u{1F3F7}\uFE0F \u5361\u7247\u986F\u793A\u8207\u7248\u9762" });
    if (this.opts.titleKey) {
      this.textField(
        dispCard,
        "\u81EA\u8A02\u5361\u7247\u6A19\u984C",
        this.data.uiTitles,
        this.opts.titleKey,
        TITLE_PH[this.opts.titleKey] || this.opts.cardLabel || ""
      );
    }
    const spanRow = dispCard.createDiv({ cls: "tos-editor-row" });
    spanRow.createSpan({ cls: "tos-editor-label", text: "\u684C\u9762\u5BEC\u5EA6" });
    const pills = spanRow.createDiv({ cls: "tos-row tos-span-pills" });
    const spanBtns = [];
    const syncSpan = () => {
      for (const b of spanBtns) b.el.classList.toggle("active", b.v === this.cardSpanDraft);
    };
    for (const [v, t] of [
      ["1/3", "1/3 \u5BEC"],
      ["1/2", "1/2 \u5BEC"],
      ["2/3", "2/3 \u5BEC"],
      ["full", "\u5168\u5BEC"]
    ]) {
      const b = pills.createEl("button", { cls: "tos-filter-pill", text: t });
      b.onclick = (ev) => {
        ev.preventDefault();
        this.cardSpanDraft = v;
        syncSpan();
        this.markDirty();
      };
      spanBtns.push({ v, el: b });
    }
    syncSpan();
    const hidLbl = dispCard.createEl("label", { cls: "tos-check tos-card-cfg-hide" });
    const hidCb = hidLbl.createEl("input", { type: "checkbox" });
    hidCb.checked = this.cardHiddenDraft;
    hidCb.onchange = () => {
      this.cardHiddenDraft = hidCb.checked;
      this.markDirty();
    };
    hidLbl.createSpan({ text: "\u66AB\u6642\u96B1\u85CF\u6B64\u5361\u7247\uFF08\u53EF\u65BC\u7DE8\u6392\u5DE5\u4F5C\u5BA4\u96A8\u6642\u4E00\u9375\u6062\u5FA9\uFF09" });
    const sec = this.opts.editorSection || "display_only";
    const curStrat = this.getActiveStrategy();
    if (sec === "ops_gate") {
      this.buildList(
        body,
        "\u{1F6A6} \u901A\u7528\u7D00\u5F8B\uFF083 \u984C\u8DE8\u7B56\u7565\u5FC5\u6AA2\uFF09",
        ["title", "desc"],
        this.data.constitution,
        { title: "\u984C\u76EE", desc: "\u8AAA\u660E\uFF08\u6ED1\u904E\u986F\u793A\uFF09" },
        () => ({ key: "g" + Date.now().toString(36), title: "", desc: "" }),
        {},
        true
      );
      if (curStrat) {
        this.renderStrategyChecksList(body, curStrat, `\u{1F4D0} \u73FE\u884C\u7B56\u7565\u5C08\u5C6C\u984C\uFF08${curStrat.title}\uFF09`, true);
      }
    } else if (sec === "ops_sizer") {
      this.renderSizerGuideBox(body, true);
      this.renderSymbolsList(body, true);
    } else if (sec === "intel_tz" || sec === "ledger_tz") {
      this.renderTimezoneBox(
        body,
        sec === "intel_tz" ? "\u4E0B\u65B9\u63DB\u65E5\u57FA\u6E96\u5C07\u5373\u6642\u986F\u793A\u65BC\u672C\u5361\u53F3\u4E0A\u89D2\u5FBD\u7AE0\uFF0C\u4E26\u540C\u6B65\u5957\u7528\u81F3\u4ECA\u65E5 DRC \u7D50\u7B97\u8207\u4EA4\u6613\u65E5\u66C6\uFF08Killzones \u4F9D\u7D10\u7D04\u5B98\u65B9\u590F\uFF0F\u51AC\u4EE4\u81EA\u52D5\u63A8\u7B97\uFF09\uFF1A" : "\u4E0B\u65B9\u63DB\u65E5\u57FA\u6E96\u76F4\u63A5\u6C7A\u5B9A\u300C\u4EA4\u6613\u65E5\u66C6\u300D\u9802\u90E8\u6642\u5340\u5FBD\u7AE0\u8207\u4ECA\u65E5\u9AD8\u5149\u683C\uFF1A"
      );
      if (sec === "intel_tz") {
        this.renderKillzonesList(body, true);
      }
    } else if (sec === "ledger_symbols") {
      this.renderLedgerSymbolsList(body, true);
    } else if (sec === "ops_vaccines") {
      if (this.opts.sourceHint) {
        const info = body.createDiv({ cls: "tos-ed-info-box" });
        info.createSpan({ text: `\u2139\uFE0F ${this.opts.sourceHint}` });
      }
      this.renderVaccinesList(body, true);
    } else if (sec === "ops_playbook") {
      const info = body.createDiv({ cls: "tos-ed-info-box" });
      info.createSpan({ text: this.opts.sourceHint || "\u6B64\u5361\u7247\u81EA\u52D5\u6383\u63CF A+ \u5716\u5EAB (PB) \u7B46\u8A18\u622A\u5716\u3002" });
      if (this.view?.plugin?.openSetupWizard) {
        const b = info.createEl("button", { cls: "tos-ext-btn", text: "\u{1F4C1} \u8ABF\u6574 PB \u8CC7\u6599\u593E\u8DEF\u5F91" });
        b.onclick = () => {
          this.close();
          this.view.plugin.openSetupWizard();
        };
      }
    } else if (sec === "strat_selector") {
      const box = body.createDiv({ cls: "tos-ed-group" });
      box.createDiv({ cls: "tos-ed-group-title", text: "\u{1F4D0} \u4E09\u8ECC\u7B56\u7565\u5207\u63DB\u5361\uFF08\u6A19\u984C\u3001\u89D2\u6A19\u8207\u5E33\u672C\u914D\u5C0D\u95DC\u9375\u5B57\uFF09" });
      for (const st of this.data.strategies) {
        const sub = box.createDiv({ cls: "tos-ed-subcard" });
        sub.createDiv({ cls: "tos-ed-subcard-title", text: st.title || st.id });
        this.textField(sub, "\u7B56\u7565\u6A19\u984C", st, "title");
        this.textField(sub, "\u526F\u6A19\u6458\u8981", st, "sub");
        this.textField(sub, "\u53F3\u4E0A\u89D2\u6A19", st, "pill");
        const keyRow = sub.createDiv({ cls: "tos-editor-row" });
        keyRow.createSpan({ cls: "tos-editor-label", text: "\u5E33\u672C\u914D\u5C0D\u95DC\u9375\u5B57" });
        const keyInp = keyRow.createDiv({ cls: "tos-editor-field" }).createEl("input", {
          type: "text",
          value: Array.isArray(st.keys) ? st.keys.join(", ") : "",
          placeholder: "\u9017\u865F\u5206\u9694\uFF08\u6C7A\u5B9A\u672C\u5361\u6A23\u672C\uFF0F\u52DD\u7387\uFF0FPF \u7D71\u8A08\uFF09"
        });
        keyInp.oninput = () => {
          st.keys = keyInp.value.split(/[,，、]/).map((s) => s.trim()).filter(Boolean);
          this.markDirty();
        };
        this.textField(sub, "\u9810\u8A2D\u5EFA\u5361 Setup", st, "defaultSetup", "\u4F8B\uFF1A\u52D5\u80FD\u56DE\u6D41 1");
        this.textField(sub, "\u539F\u8AB2\u9435\u5F8B", st, "rule");
      }
    } else if (sec === "strat_rule" && curStrat) {
      const box = body.createDiv({ cls: "tos-ed-group" });
      box.createDiv({ cls: "tos-ed-group-title", text: `\u26D4 \u73FE\u884C\u7B56\u7565\u9435\u5F8B\u6A6B\u5E45\uFF5C${curStrat.title}` });
      this.textField(box, "\u539F\u8AB2\u9435\u5F8B\u6587\u5B57", curStrat, "rule");
    } else if (sec === "strat_left" && curStrat) {
      const subBox = body.createDiv({ cls: "tos-ed-group" });
      subBox.createDiv({ cls: "tos-ed-group-title", text: "\u{1F3F7}\uFE0F \u5DE6\u5361\u5B50\u5340\u584A\u6A19\u984C" });
      this.textField(subBox, "\u6642\u6846\u968E\u68AF\u6A19\u984C", this.data.uiTitles, "sec_strat_tf", TITLE_PH.sec_strat_tf);
      this.textField(subBox, "\u786C\u6A19\u6E96\u6A19\u984C", this.data.uiTitles, "sec_strat_checks", TITLE_PH.sec_strat_checks);
      this.textField(subBox, "\u6307\u6A19\u898F\u683C\u6A19\u984C", this.data.uiTitles, "sec_strat_specs", TITLE_PH.sec_strat_specs);
      this.renderStrategyLadders(body, curStrat);
      this.renderStrategyChecksList(body, curStrat, "\u9032\u5834\u786C\u6A19\u6E96\u3001\u5426\u6C7A\u7D05\u7DDA\uFF08\u9023\u52D5\u4ECA\u65E5\u4F5C\u6230\uFF09", true);
      this.buildList(
        body,
        "\u6307\u6A19\u8207\u4ECB\u9762\u898F\u683C",
        ["k", "v"],
        curStrat.specs || (curStrat.specs = []),
        { k: "\u540D\u7A31", v: "\u5167\u5BB9" },
        () => ({ k: "", v: "" }),
        {},
        true
      );
    } else if (sec === "strat_right" && curStrat) {
      const subBox = body.createDiv({ cls: "tos-ed-group" });
      subBox.createDiv({ cls: "tos-ed-group-title", text: "\u{1F3F7}\uFE0F \u53F3\u5361\u5B50\u5340\u584A\u6A19\u984C" });
      this.textField(subBox, "\u5B50\u62DB\u5F0F\u6A19\u984C", this.data.uiTitles, "sec_strat_subs", TITLE_PH.sec_strat_subs);
      this.textField(subBox, "\u6301\u5009\u6642\u9593\u8EF8\u6A19\u984C", this.data.uiTitles, "sec_strat_tl", TITLE_PH.sec_strat_tl);
      this.renderStrategySubSetups(body, curStrat, true);
      this.renderStrategyTimeline(body, curStrat, true);
      this.buildList(
        body,
        "\u539F\u8AB2\u9023\u7D50",
        ["label", "path"],
        curStrat.links || (curStrat.links = []),
        { label: "\u6309\u9215", path: "\u8DEF\u5F91" },
        () => ({ label: "", path: "" }),
        {},
        true
      );
    } else if (sec === "stats_overview") {
      this.renderGatesBox(body, ["pfTarget"], "\u5317\u6975\u661F\u7372\u5229\u56E0\u5B50 (PF) \u9054\u6A19\u71C8\u865F\u9580\u6ABB\uFF1A");
    } else if (sec === "stats_left") {
      const box = body.createDiv({ cls: "tos-ed-group" });
      box.createDiv({ cls: "tos-ed-group-title", text: "\u{1F9ED} \u5DE6\u5361\u5B50\u5206\u9801\u6A19\u984C\uFF08\u7B56\u7565\u8868\u73FE / \u5404\u54C1\u7A2E\u8868\u73FE\uFF09" });
      this.textField(box, "\u7B56\u7565\u8868\u73FE\u6A19\u984C", this.data.uiTitles, "card_stats_setup", TITLE_PH.card_stats_setup);
      this.textField(box, "\u5404\u54C1\u7A2E\u8868\u73FE\u6A19\u984C", this.data.uiTitles, "card_stats_symbol", TITLE_PH.card_stats_symbol);
    } else if (sec === "stats_right") {
      const box = body.createDiv({ cls: "tos-ed-group" });
      box.createDiv({ cls: "tos-ed-group-title", text: "\u{1F3AF} \u53F3\u5361\u5B50\u5206\u9801\u6A19\u984C\uFF08\u8A55\u7D1A / \u6642\u6BB5 / 25 \u7B46\u5207\u7247\uFF09" });
      this.textField(box, "A\uFF5EE \u8A55\u7D1A\u6A19\u984C", this.data.uiTitles, "card_stats_grade", TITLE_PH.card_stats_grade);
      this.textField(box, "\u4EA4\u6613\u6642\u6BB5\u6A19\u984C", this.data.uiTitles, "card_stats_session", TITLE_PH.card_stats_session);
      this.textField(box, "25 \u7B46\u5207\u7247\u6A19\u984C", this.data.uiTitles, "card_stats_slice", TITLE_PH.card_stats_slice);
    } else if (sec === "map_gates") {
      this.renderGatesBox(body, ["hwGoal", "pbGoal", "tradeGoal", "pfTarget"]);
    } else if (sec === "map_hw") {
      this.renderGatesBox(body, ["hwGoal"], "\u8ABF\u6574\u756B\u5716\u4F5C\u696D HW \u901A\u95DC\u76EE\u6A19\u5F35\u6578\uFF1A");
    } else if (sec === "map_pb") {
      this.renderGatesBox(body, ["pbGoal"], "\u8ABF\u6574 A+ \u5716\u5EAB PB \u901A\u95DC\u76EE\u6A19\u5F35\u6578\uFF1A");
    } else if (sec === "map_series") {
      this.renderSeriesList(body, true);
    } else if (sec === "map_links") {
      this.renderLinksList(body, true);
    } else {
      const info = body.createDiv({ cls: "tos-ed-info-box" });
      info.createSpan({
        text: `\u2139\uFE0F ${this.opts.sourceHint || "\u6B64\u5361\u7247\u5167\u5BB9\u7531\u7CFB\u7D71\u5373\u6642\u6383\u63CF Vault \u6216\u5916\u90E8\u884C\u60C5\u81EA\u52D5\u751F\u6210\uFF0C\u53EF\u65BC\u4E0A\u65B9\u81EA\u7531\u8ABF\u6574\u6A19\u984C\u3001\u5BEC\u5EA6\u8207\u986F\u96B1\u3002"}`
      });
    }
  }
  /* ========================================================================
     B. 雙欄全域設定中心（嚴格依工作台 6 分頁順序，右側寬敞直接展開）
     ======================================================================== */
  renderGlobalSection(main, navId) {
    if (navId === "global") {
      const themeGrp = this.openGroup(main, "\u{1F3A8} \u5916\u89C0\u76AE\u819A\u8207\u56DB\u8272\u7CFB\u540C\u6B65", true);
      const themeBox = themeGrp.body;
      const skRow = themeBox.createDiv({ cls: "tos-editor-row" });
      skRow.createSpan({ cls: "tos-editor-label", text: "\u8996\u89BA\u76AE\u819A" });
      const skPills = skRow.createDiv({ cls: "tos-row" });
      for (const sk of [
        { id: "classic", label: "\u2694\uFE0F \u7D93\u5178\u6230\u8853" },
        { id: "m3", label: "\u{1F30C} \u67D4\u548C\u661F\u7A7A\uFF08\u5168\u8272\u7CFB\u806F\u52D5\uFF09" }
      ]) {
        const b = skPills.createEl("button", {
          cls: `tos-studio-pill${this.themeDraft.style === sk.id ? " is-on" : ""}`,
          text: sk.label
        });
        b.onclick = () => {
          this.themeDraft.style = sk.id;
          this.markDirty();
          this.renderModal();
        };
      }
      const acRow = themeBox.createDiv({ cls: "tos-editor-row" });
      acRow.createSpan({ cls: "tos-editor-label", text: "\u4E3B\u8272\u7CFB" });
      const acPills = acRow.createDiv({ cls: "tos-row" });
      for (const ac of [
        { id: "emerald", hex: "#10b981", label: "\u{1F7E2} \u7FE0\u7DA0\u661F\u7CFB" },
        { id: "cyan", hex: "#38bdf8", label: "\u{1F535} \u51B0\u85CD\u661F\u7CFB" },
        { id: "amber", hex: "#f59e0b", label: "\u{1F7E1} \u7425\u73C0\u661F\u7CFB" },
        { id: "violet", hex: "#8b5cf6", label: "\u{1F7E3} \u661F\u96F2\u7D2B\u7CFB" }
      ]) {
        const b = acPills.createEl("button", {
          cls: `tos-studio-pill${this.themeDraft.accent === ac.id ? " is-on" : ""}`,
          text: ac.label
        });
        b.onclick = () => {
          this.themeDraft.accent = ac.id;
          this.markDirty();
          this.renderModal();
        };
      }
      const dnRow = themeBox.createDiv({ cls: "tos-editor-row" });
      dnRow.createSpan({ cls: "tos-editor-label", text: "\u7248\u9762\u5BC6\u5EA6" });
      const dnPills = dnRow.createDiv({ cls: "tos-row" });
      for (const dn of [
        { id: "compact", label: "\u7DCA\u6E4A" },
        { id: "comfortable", label: "\u6A19\u6E96" },
        { id: "spacious", label: "\u5BEC\u655E" }
      ]) {
        const b = dnPills.createEl("button", {
          cls: `tos-studio-pill${this.themeDraft.density === dn.id ? " is-on" : ""}`,
          text: dn.label
        });
        b.onclick = () => {
          this.themeDraft.density = dn.id;
          this.markDirty();
          this.renderModal();
        };
      }
      const cmdLbl = themeBox.createEl("label", { cls: "tos-check" });
      const cmdCb = cmdLbl.createEl("input", { type: "checkbox" });
      cmdCb.checked = this.themeDraft.showCommandBar !== false;
      cmdCb.onchange = () => {
        this.themeDraft.showCommandBar = cmdCb.checked;
        this.markDirty();
      };
      cmdLbl.createSpan({ text: "\u26A1 \u986F\u793A\u9802\u90E8\u5168\u57DF\u5FEB\u641C\u8207 `>` \u6307\u4EE4\u5217" });
      this.renderTimezoneBox(main, void 0, true);
      const titleGrp = this.openGroup(main, "\u{1F3F7}\uFE0F \u5DE5\u4F5C\u53F0\u4E3B\u6A19\u984C\u8207 6 \u5927\u5206\u9801\u540D\u7A31", false);
      const clr = titleGrp.sum.createEl("button", { cls: "tos-ext-btn", text: "\u21BA \u6E05\u7A7A\u5168\u90E8\u8986\u5BEB" });
      clr.onclick = (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        this.data.uiTitles = {};
        this.markDirty();
        this.renderModal();
        new import_obsidian7.Notice("\u5DF2\u6E05\u7A7A\u6240\u6709\u81EA\u8A02\u6A19\u984C\uFF08\u6309\u5132\u5B58\u751F\u6548\uFF09");
      };
      for (const [k, lbl] of [
        ["appTitle", "\u5DE5\u4F5C\u53F0\u4E3B\u6A19\u984C"],
        ["tab_ops", "\u5206\u9801 1\uFF1A\u4ECA\u65E5\u4F5C\u6230"],
        ["tab_intel", "\u5206\u9801 2\uFF1A\u6BCF\u65E5\u8CC7\u8A0A"],
        ["tab_strategy", "\u5206\u9801 3\uFF1A\u7B56\u7565\u8056\u7D93"],
        ["tab_ledger", "\u5206\u9801 4\uFF1A\u6230\u60C5\u7E3D\u5E33"],
        ["tab_stats", "\u5206\u9801 5\uFF1A\u767E\u55AE\u9AD4\u6AA2"],
        ["tab_map", "\u5206\u9801 6\uFF1A\u751F\u6DAF\u5730\u5716"]
      ]) {
        this.textField(titleGrp.body, lbl, this.data.uiTitles, k, TITLE_PH[k]);
      }
      return;
    }
    if (navId === "ops") {
      this.renderTabCardsOverview(main, "ops", false);
      this.buildList(
        main,
        "\u{1F6A6} \u76E4\u4E2D\u901A\u7528\u7D00\u5F8B\uFF08\u8DE8\u7B56\u7565\uFF09",
        ["title", "desc"],
        this.data.constitution,
        { title: "\u984C\u76EE", desc: "\u8AAA\u660E\uFF08\u6ED1\u904E\u986F\u793A\uFF09" },
        () => ({ key: "g" + Date.now().toString(36), title: "", desc: "" }),
        {},
        true
      );
      this.renderSizerGuideBox(main, false);
      this.renderSymbolsList(main, false);
      this.renderVaccinesList(main, false);
      return;
    }
    if (navId === "intel") {
      this.renderTabCardsOverview(main, "intel", true);
      this.renderTimezoneBox(main, "\u540C\u6B65\u986F\u793A\u65BC\u300C\u{1F552} \u7D10\u7D04\u57FA\u6E96\u6642\u5340\u8207 Killzones\u300D\u5361\u7247\u5FBD\u7AE0\uFF0C\u4E26\u806F\u52D5\u4ECA\u65E5 DRC \u8207\u4EA4\u6613\u65E5\u66C6\uFF1A", true);
      this.renderKillzonesList(main, true);
      return;
    }
    if (navId === "strategy") {
      this.renderTabCardsOverview(main, "strategy", false);
      const tabs = main.createDiv({ cls: "tos-ed-strat-tabs" });
      for (const st2 of this.data.strategies) {
        const b = tabs.createEl("button", {
          cls: `tos-studio-pill${this.activeStrategyId === st2.id ? " is-on" : ""}`,
          text: st2.title || st2.id
        });
        b.onclick = () => {
          this.activeStrategyId = st2.id;
          this.renderModal();
        };
      }
      const st = this.getActiveStrategy();
      if (st) {
        const metaGrp = this.openGroup(main, `\u{1F4D0} \u57FA\u672C\u8A2D\u5B9A\u8207\u539F\u8AB2\u9435\u5F8B\uFF5C${st.title}`, true);
        const metaBox = metaGrp.body;
        this.textField(metaBox, "\u7B56\u7565\u6A19\u984C", st, "title");
        this.textField(metaBox, "\u526F\u6A19", st, "sub");
        this.textField(metaBox, "\u89D2\u6A19", st, "pill");
        this.textField(metaBox, "\u9810\u8A2D\u5EFA\u5361 Setup", st, "defaultSetup", "\u4F8B\uFF1A\u52D5\u80FD\u56DE\u6D41 1");
        this.textField(metaBox, "\u539F\u8AB2\u9435\u5F8B", st, "rule");
        st.ruleSource || (st.ruleSource = { label: "", notePath: "" });
        this.textField(metaBox, "鐵律出處時間戳", st.ruleSource, "label", "例：📺 29課 · 01:14");
        this.renderStrategyLadders(main, st, false);
        this.renderStrategyChecksList(main, st, "\u9032\u5834\u786C\u6A19\u6E96\u3001\u5426\u6C7A\u7D05\u7DDA\uFF08\u9023\u52D5\u4ECA\u65E5\u4F5C\u6230\uFF09", false);
        for (const _sp of (st.specs || [])) {
          if (!_sp.source) _sp.source = { label: "", notePath: "" };
          if (_sp._srcLabel === void 0) _sp._srcLabel = _sp.source.label || "";
        }
        this.buildList(
          main,
          "\u6307\u6A19\u8207\u4ECB\u9762\u898F\u683C",
          ["k", "v", "_srcLabel"],
          st.specs || (st.specs = []),
          { k: "\u540D\u7A31", v: "\u5167\u5BB9", _srcLabel: "出處時間戳" },
          () => ({ k: "", v: "", _srcLabel: "", source: { label: "", notePath: "" } }),
          {
            onChange: () => {
              for (const _sp of (st.specs || [])) {
                if (!_sp.source) _sp.source = { label: "", notePath: "" };
                _sp.source.label = String(_sp._srcLabel || "").trim();
              }
            }
          },
          false
        );
        this.renderStrategySubSetups(main, st, false);
        this.renderStrategyTimeline(main, st, false);
        this.buildList(
          main,
          "\u539F\u8AB2\u9023\u7D50",
          ["label", "path"],
          st.links || (st.links = []),
          { label: "\u6309\u9215", path: "\u8DEF\u5F91" },
          () => ({ label: "", path: "" }),
          {},
          false
        );
      }
      return;
    }
    if (navId === "ledger") {
      this.renderTabCardsOverview(main, "ledger", true);
      this.renderLedgerSymbolsList(main, true);
      this.renderTimezoneBox(main, "\u4EA4\u6613\u65E5\u66C6\uFF08\u{1F4C5} \u4EA4\u6613\u65E5\u66C6\uFF09\u8207\u4ECA\u65E5 DRC \u7D50\u7B97\u5171\u7528\u6B64\u63DB\u65E5\u57FA\u6E96\uFF1A", true);
      return;
    }
    if (navId === "stats") {
      this.renderTabCardsOverview(main, "stats", true);
      this.renderGatesBox(main, ["pfTarget"], "\u5317\u6975\u661F\u7372\u5229\u56E0\u5B50 (PF) \u9054\u6A19\u71C8\u865F\u9580\u6ABB\uFF1A", true);
      const subGrp = this.openGroup(main, "\u{1F3F7}\uFE0F \u767E\u55AE\u9AD4\u6AA2\u5B50\u5206\u9801\u6A19\u984C", false);
      for (const [k, lbl] of [
        ["card_stats_setup", "\u5DE6\u5361\uFF1A\u7B56\u7565\u8868\u73FE"],
        ["card_stats_symbol", "\u5DE6\u5361\uFF1A\u5404\u54C1\u7A2E\u8868\u73FE"],
        ["card_stats_grade", "\u53F3\u5361\uFF1AA\uFF5EE \u8A55\u7D1A"],
        ["card_stats_session", "\u53F3\u5361\uFF1A\u4EA4\u6613\u6642\u6BB5"],
        ["card_stats_slice", "\u53F3\u5361\uFF1A25 \u7B46\u5207\u7247"]
      ]) {
        this.textField(subGrp.body, lbl, this.data.uiTitles, k, TITLE_PH[k]);
      }
      return;
    }
    if (navId === "map") {
      this.renderTabCardsOverview(main, "map", false);
      this.renderGatesBox(main, ["hwGoal", "pbGoal", "tradeGoal", "pfTarget"], void 0, true);
      this.renderSeriesList(main, false);
      this.renderLinksList(main, false);
      return;
    }
    if (navId === "modules") {
      const modGrp = this.openGroup(main, `\u{1F9E9} \u5168\u5DE5\u4F5C\u53F0\u81EA\u8A02\u8207\u5F37\u5316\u6A21\u7D44\uFF08${this.customModules.length}\uFF09`, true);
      const modBox = modGrp.body;
      if (!this.customModules.length) {
        modBox.createDiv({ cls: "tos-muted", text: "\u76EE\u524D\u5C1A\u672A\u65B0\u589E\u81EA\u8A02\u6A21\u7D44\u2014\u2014\u5728\u5DE5\u4F5C\u53F0\u9EDE\u64CA\u300C\u{1F39B}\uFE0F \u7DE8\u6392 \u2192 \uFF0B \u65B0\u589E\u6A21\u7D44\u300D\u5373\u53EF\u81EA\u7531\u7D44\u88DD\u3002" });
      } else {
        for (const mod of this.customModules) {
          const row = modBox.createDiv({ cls: "tos-ed-mod-row" });
          const left = row.createDiv({ cls: "tos-ed-mod-info" });
          left.createSpan({ cls: "tos-badge neutral", text: TAB_NAMES[mod.tabId] || mod.tabId });
          left.createSpan({ cls: "tos-ed-mod-name", text: mod.title || mod.id });
          left.createSpan({ cls: "tos-muted", text: `(${mod.kind} \xB7 ${mod.span || "1/2"})` });
          const acts = row.createDiv({ cls: "tos-row" });
          const editB = acts.createEl("button", { cls: "tos-ext-btn", text: "\u270F\uFE0F \u7DE8\u8F2F" });
          editB.onclick = () => {
            new CustomModuleEditorModal(this.app, mod, async (updated) => {
              const idx = this.customModules.findIndex((m) => m.id === updated.id);
              if (idx >= 0) this.customModules[idx] = updated;
              this.markDirty();
              this.renderModal();
            }).open();
          };
          const delB = acts.createEl("button", { cls: "tos-ext-btn tos-btn-danger-ghost", text: "\u{1F5D1}\uFE0F \u79FB\u9664" });
          delB.onclick = () => {
            this.customModules = this.customModules.filter((m) => m.id !== mod.id);
            this.markDirty();
            this.renderModal();
          };
        }
      }
      const layGrp = this.openGroup(main, "\u{1F4D0} \u5404\u5206\u9801\u5361\u7247\u4F48\u5C40\u4E00\u9375\u91CD\u8A2D", true);
      const layRow = layGrp.body.createDiv({ cls: "tos-row tos-ed-reset-grid" });
      for (const [tId, tName] of Object.entries(TAB_NAMES)) {
        const b = layRow.createEl("button", { cls: "tos-ext-btn", text: `\u21BA \u91CD\u8A2D ${tName}` });
        b.onclick = () => {
          const next = { ...this.cardLayouts };
          delete next[tId];
          this.cardLayouts = next;
          this.markDirty();
          new import_obsidian7.Notice(`\u5DF2\u91CD\u8A2D\u300C${tName}\u300D\u4F48\u5C40\uFF08\u6309\u5132\u5B58\u751F\u6548\uFF09`);
        };
      }
      const bkGrp = this.openGroup(main, "\u{1F6E1}\uFE0F \u5099\u4EFD\u8207\u9084\u539F", true);
      const bkRow = bkGrp.body.createDiv({ cls: "tos-row" });
      const resetDefaultBtn = bkRow.createEl("button", { cls: "tos-ext-btn tos-btn-danger-ghost", text: "\u21BA \u9084\u539F\u539F\u8AB2\u51FA\u5EE0\u9810\u8A2D" });
      resetDefaultBtn.onclick = () => {
        if (resetDefaultBtn.dataset.armed === "1") {
          this.loadDataFromConfig(this.env.defaultConfig);
          this.markDirty();
          this.renderModal();
          new import_obsidian7.Notice("\u21BA \u5DF2\u8F09\u5165\u51FA\u5EE0\u9810\u8A2D\uFF08\u78BA\u8A8D\u7121\u8AA4\u8ACB\u6309\u300C\u5132\u5B58\u8B8A\u66F4\u300D\uFF09");
        } else {
          resetDefaultBtn.dataset.armed = "1";
          resetDefaultBtn.textContent = "\u26A0\uFE0F \u518D\u6B21\u9EDE\u64CA\u78BA\u8A8D\u9084\u539F?";
          resetDefaultBtn.classList.add("is-armed");
          window.setTimeout(() => {
            if (resetDefaultBtn.isConnected) {
              resetDefaultBtn.dataset.armed = "";
              resetDefaultBtn.textContent = "\u21BA \u9084\u539F\u539F\u8AB2\u51FA\u5EE0\u9810\u8A2D";
              resetDefaultBtn.classList.remove("is-armed");
            }
          }, 3e3);
        }
      };
    }
  }
  /* ========================================================================
     共用精簡區塊渲染 Helper（單卡與全域共用，100% 同源）
     ======================================================================== */
  getActiveStrategy() {
    return this.data.strategies.find((s) => s.id === this.activeStrategyId) || this.data.strategies[0];
  }
  openGroup(parent, title, openDefault = true) {
    const el = parent.createEl("details", { cls: "tos-ed-group" });
    if (openDefault) el.open = true;
    this.bindAutoGrow(el);
    const sum = el.createEl("summary", { cls: "tos-ed-group-sum" });
    sum.createSpan({ cls: "tos-ed-group-title", text: title });
    const body = el.createDiv({ cls: "tos-ed-group-body" });
    return { el, sum, body };
  }
  renderTabCardsOverview(parent, tabId, openDefault = true) {
    const items = resolveTabLayout(tabId, this.cardLayouts, this.customModules);
    const grp = this.openGroup(parent, `\u{1F9E9} \u672C\u9801\u5361\u7247\u6A19\u984C\u3001\u5BEC\u5EA6\u8207\u986F\u96B1\uFF08\u4F9D\u76EE\u524D\u9806\u5E8F\uFF0C\u5171 ${items.length} \u5F35\uFF09`, openDefault);
    const box = grp.body;
    for (const it of items) {
      const row = box.createDiv({ cls: "tos-ed-card-bar" });
      const left = row.createDiv({ cls: "tos-ed-card-bar-left" });
      if (it.titleKey) {
        const inp = left.createEl("input", {
          type: "text",
          cls: "tos-ed-card-title-inp",
          value: this.data.uiTitles[it.titleKey] || "",
          placeholder: TITLE_PH[it.titleKey] || it.label
        });
        inp.oninput = () => {
          this.data.uiTitles[it.titleKey] = inp.value;
          this.markDirty();
        };
      } else {
        left.createSpan({ cls: "tos-ed-card-static-lbl", text: it.label });
      }
      const right = row.createDiv({ cls: "tos-row" });
      const spanSel = right.createEl("select", { cls: "tos-select tos-ed-mini-sel" });
      for (const [v, t] of [
        ["1/3", "1/3 \u5BEC"],
        ["1/2", "1/2 \u5BEC"],
        ["2/3", "2/3 \u5BEC"],
        ["full", "\u5168\u5BEC"]
      ]) {
        const o = spanSel.createEl("option", { value: v, text: t });
        if (it.span === v) o.selected = true;
      }
      spanSel.onchange = () => {
        this.cardLayouts = {
          ...this.cardLayouts,
          [tabId]: updateCardPrefInLayout(tabId, it.id, { span: spanSel.value }, this.cardLayouts, this.customModules)
        };
        if (it.isCustom) {
          const cm = this.customModules.find((m) => m.id === it.id);
          if (cm) cm.span = spanSel.value;
        }
        this.markDirty();
      };
      const visBtn = right.createEl("button", {
        cls: `tos-studio-pill${it.hidden ? "" : " is-on"}`,
        text: it.hidden ? "\u{1F648} \u5DF2\u96B1\u85CF" : "\u{1F441}\uFE0F \u986F\u793A"
      });
      visBtn.onclick = () => {
        this.cardLayouts = {
          ...this.cardLayouts,
          [tabId]: updateCardPrefInLayout(tabId, it.id, { hidden: !it.hidden }, this.cardLayouts, this.customModules)
        };
        this.markDirty();
        this.renderModal();
      };
    }
  }
  renderTimezoneBox(parent, hintText, openDefault = true) {
    const grp = this.openGroup(parent, "\u{1F552} \u4EA4\u6613\u65E5\u57FA\u6E96\u6642\u5340\uFF08\u5C0D\u9F4A\u65E5\u66C6\uFF0FDRC\uFF0F\u65E5\u7194\u65B7\uFF09", openDefault);
    const box = grp.body;
    if (hintText) box.createDiv({ cls: "tos-muted", text: hintText });
    const row = box.createDiv({ cls: "tos-editor-row" });
    row.createSpan({ cls: "tos-editor-label", text: "\u63DB\u65E5\u57FA\u6E96" });
    const sel = row.createDiv({ cls: "tos-editor-field" }).createEl("select", { cls: "tos-select" });
    for (const optDef of [
      { v: "ny17", t: "\u7D10\u7D04\u4EA4\u6613\u65E5\uFF08NY 17:00 \u63DB\u65E5\uFF5C\u63A8\u85A6\uFF0C\u5C0D\u9F4A TV / FX365 \u65E5\u7DDA\uFF09" },
      { v: "taipei", t: "\u53F0\u5317\u81EA\u7136\u65E5\uFF0800:00 \u63DB\u65E5\uFF5CGMT+8 \u672C\u5730\u6642\u9593\uFF09" }
    ]) {
      const o = sel.createEl("option", { value: optDef.v, text: optDef.t });
      if (this.dayCutoffMode === optDef.v) o.selected = true;
    }
    sel.onchange = () => {
      this.dayCutoffMode = sel.value === "taipei" ? "taipei" : "ny17";
      this.markDirty();
    };
  }
  renderGatesBox(parent, keys, hintText, openDefault = true) {
    const grp = this.openGroup(parent, "\u{1F3C1} Gate \u76EE\u6A19\u6578\u5B57", openDefault);
    const box = grp.body;
    if (hintText) box.createDiv({ cls: "tos-ed-sizer-hint", text: hintText });
    const grid = box.createDiv({ cls: "tos-ed-gates-grid" });
    const defs = {
      hwGoal: "\u270D\uFE0F HW \u5F35\u6578\u76EE\u6A19",
      pbGoal: "\u{1F3AF} PB \u5F35\u6578\u76EE\u6A19",
      tradeGoal: "\u{1F4DD} \u6A21\u64EC\u55AE\u7B46\u6578",
      pfTarget: "\u2B50 PF \u9054\u6A19\u9580\u6ABB"
    };
    for (const key of keys) {
      const cell = grid.createDiv({ cls: "tos-editor-cell tos-ed-gate-cell" });
      cell.createSpan({ text: defs[key] });
      const inp = cell.createEl("input", { type: "number", value: String(this.gates[key] ?? "") });
      inp.step = "any";
      inp.oninput = () => {
        this.gates[key] = Number(inp.value) || 0;
        this.markDirty();
      };
    }
  }
  renderSizerGuideBox(parent, openDefault) {
    const activeId = this.activeStrategyId || this.view?.activeStrategyId || "reversion";
    const st = (this.data.strategies || []).find((x) => x.id === activeId) || (this.data.strategies || [])[0];
    if (!st) return;
    const defaultsByStrat = {
      reversion: {
        leftLabel: "\u{1F6E1}\uFE0F \u6D6E\u76C8 +1R\uFF08\u6B62\u640D\u63A8\u4E00\u534A\uFF09",
        leftR: 1,
        leftRiskMult: -0.5,
        leftDesc: "\u6700\u591A\u53EA\u8667 {usd}",
        rightLabel: "\u{1F3AF} \u76EE\u6A19 1:3R\uFF08\u5168\u90E8\u6B62\u76C8\uFF09",
        rightR: 3,
        rightDesc: "\u5168\u5E73\u8CFA {usd}",
        ruleNote: "\u{1F4CC} \u5165\u5834\uFF1A5M BOS \u56DE\u8E29\u672A\u6E2C OB / OTE 60%~79% / 5M EMA50\uFF5C\u89F8\u9996\u500B Pivot \u63A8 BE\uFF1B\u56B4\u7981\u63D0\u524D\u90E8\u5206\u5E73\u5009"
      },
      squeeze: {
        leftLabel: "\u{1F4B0} \u6D6E\u76C8 +1.2R\uFF08\u5148\u5E73 25%\uFF09",
        leftR: 1.2,
        leftRiskMult: 0.3,
        leftDesc: "\u5148\u5165\u888B {usd}",
        rightLabel: "\u{1F3AF} >4R \u9396\u5229\uFF08\u79FB\u52D5\u6B62\u640D 75%\uFF09",
        rightR: 4,
        rightDesc: "\u9396\u5229 75% \u8CFA {usd}",
        ruleNote: "\u{1F4CC} \u78BA\u8A8D\u7121\u5927\u6578\u64DA\u3001\u76C8\u8667\u6BD4 \u2265 1:2R\uFF5C+1.2R \u5E73 25% \u79FB\u640D\u7834\u4F4D\u524D\u9AD8\u4F4E\uFF08\u9760\u963B/\u652F\uFF09\uFF1B\u5927\u6578\u64DA\u5FEB\u516C\u5E03\u76F4\u63A5\u51FA\u5B8C/\u90E8\u5206"
      },
      v7: {
        leftLabel: "\u{1F6E1}\uFE0F 1:1.3R\uFF08\u5B89\u5168\u505C\u640D\u9580\u6ABB\uFF09",
        leftR: 1.3,
        leftRiskMult: 1.3,
        leftDesc: "\u9054\u6A19 ({usd}) \u624D\u958B\u55AE",
        rightLabel: "\u{1F3AF} \u76EE\u6A19 1:2R \uFF5E 1:3R \u6B62\u76C8",
        rightR: 3,
        rightDesc: "\u8CFA {usd}",
        ruleNote: "\u{1F4CC} \u6B62\u640D\u653E\u7D50\u69CB\u5916\u5074\u7559\u7A7A\u9593\uFF5C\u56B4\u7981\u5728\u7BB1\u9AD4\u4E2D\u9593\u958B\u55AE\u5167\u8017"
      }
    };
    const base = defaultsByStrat[st.id] || defaultsByStrat.reversion;
    if (!st.sizerGuide || typeof st.sizerGuide !== "object") {
      st.sizerGuide = { ...base };
    }
    const g = st.sizerGuide;
    const grp = this.openGroup(parent, `\u{1F3AF} \u7BA1\u7406\u9EDE\u4F4D\u8207\u9435\u5F8B\u6587\u5B57\uFF08${st.title}\uFF09`, openDefault);
    const box = grp.body;
    if ((this.data.strategies || []).length > 1) {
      const sw = box.createDiv({ cls: "tos-ed-strat-tabs" });
      for (const s of this.data.strategies) {
        const b = sw.createEl("button", {
          cls: `tos-studio-pill${st.id === s.id ? " is-on" : ""}`,
          text: s.title || s.id
        });
        b.onclick = () => {
          this.activeStrategyId = s.id;
          this.renderModal();
        };
      }
    }
    box.createDiv({
      cls: "tos-ed-sizer-hint",
      text: "\u{1F4A1} \u8AAA\u660E\u6A21\u677F\u652F\u63F4 {usd} \u81EA\u52D5\u4EE3\u5165\u5373\u6642\u8A66\u7B97\u7F8E\u91D1\uFF08\u4F8B\u5982\uFF1A\u6700\u591A\u53EA\u8667 {usd}\u3001\u5168\u5E73\u8CFA {usd}\uFF09\u3002"
    });
    const addField = (host, label, key, isNum = false) => {
      const cell = host.createDiv({ cls: "tos-editor-cell" });
      cell.createSpan({ text: label });
      const inp = cell.createEl("input", {
        type: isNum ? "number" : "text",
        value: String(g[key] ?? base[key] ?? "")
      });
      if (isNum) inp.step = "any";
      inp.oninput = () => {
        g[key] = isNum ? Number(inp.value) || 0 : inp.value;
        this.markDirty();
      };
    };
    const cols = box.createDiv({ cls: "tos-ed-sizer-cols" });
    const leftBox = cols.createDiv({ cls: "tos-ed-sizer-box is-risk" });
    leftBox.createDiv({ cls: "tos-ed-sizer-box-hdr", text: "\u{1F6E1}\uFE0F \u5DE6\u683C\uFF1A\u98A8\u63A7\uFF0F\u6E1B\u534A\u9EDE\u4F4D" });
    addField(leftBox, "\u5DE6\u683C\u6A19\u984C", "leftLabel");
    const leftNumRow = leftBox.createDiv({ cls: "tos-ed-sizer-num-row" });
    addField(leftNumRow, "\u89F8\u767C\u500D\u7387 (R)", "leftR", true);
    addField(leftNumRow, "\u7F8E\u91D1\u4FC2\u6578 (\u4F8B -0.5 / 0.3)", "leftRiskMult", true);
    addField(leftBox, "\u5DE6\u683C\u8AAA\u660E\u6A21\u677F", "leftDesc");
    const rightBox = cols.createDiv({ cls: "tos-ed-sizer-box is-target" });
    rightBox.createDiv({ cls: "tos-ed-sizer-box-hdr", text: "\u{1F3AF} \u53F3\u683C\uFF1A\u6B62\u76C8\uFF0F\u76EE\u6A19\u9EDE\u4F4D" });
    addField(rightBox, "\u53F3\u683C\u6A19\u984C", "rightLabel");
    addField(rightBox, "\u76EE\u6A19\u500D\u7387 (R)", "rightR", true);
    addField(rightBox, "\u53F3\u683C\u8AAA\u660E\u6A21\u677F", "rightDesc");
    const ruleBox = box.createDiv({ cls: "tos-ed-sizer-box is-rule" });
    ruleBox.createDiv({ cls: "tos-ed-sizer-box-hdr", text: "\u{1F4CC} \u5E95\u90E8\u57F7\u884C\u9435\u5F8B\u6587\u5B57" });
    const noteCell = ruleBox.createDiv({ cls: "tos-editor-cell" });
    const noteInp = noteCell.createEl("input", { type: "text", value: String(g.ruleNote ?? base.ruleNote ?? "") });
    noteInp.oninput = () => {
      g.ruleNote = noteInp.value;
      this.markDirty();
    };
  }
  renderSymbolsList(parent, openDefault) {
    this.buildList(
      parent,
      "\u{1F9EE} \u624B\u6578\u8A66\u7B97\u9810\u8A2D\u5546\u54C1\uFF08\u516D\u5927\u4E3B\u529B\uFF09",
      ["symbol", "label", "pipVal", "unitHint"],
      this.data.symbols,
      { symbol: "\u4EE3\u865F", label: "\u77ED\u7A31", pipVal: "\u9810\u8A2D\u9EDE\u503C($)", unitHint: "\u9EDE\u503C\u8AAA\u660E" },
      () => ({ symbol: "", label: "", pipVal: 10, unitHint: "" }),
      { pipVal: { type: "number" } },
      openDefault
    );
  }
  renderKillzonesList(parent, openDefault) {
    this.buildList(
      parent,
      "\u23F1\uFE0F Killzones \u4EA4\u6613\u6642\u6BB5\uFF08\u7D10\u7D04\u6642\u9593 HH:MM\uFF0C\u81EA\u52D5\u63DB\u7B97\u53F0\u5317\u590F\uFF0F\u51AC\u4EE4\uFF09",
      ["name", "nyStart", "nyEnd"],
      this.data.killzones,
      { name: "\u6642\u6BB5\u540D\u7A31", nyStart: "\u7D10\u7D04\u958B\u59CB (HH:MM)", nyEnd: "\u7D10\u7D04\u7D50\u675F (HH:MM)" },
      () => ({ name: "\u{1F552} \u81EA\u8A02 Killzone", nyStart: "08:00", nyEnd: "12:00" }),
      {},
      openDefault
    );
  }
  renderLedgerSymbolsList(parent, openDefault) {
    this.buildList(
      parent,
      "\u{1F4D2} \u4EA4\u6613\u7E3D\u5E33\u672C\u300C\u5168\u90E8\u5546\u54C1\u300D\u9810\u8A2D\u7BE9\u9078\u6E05\u55AE\uFF08\u5E33\u672C\u5DF2\u6709\u7D00\u9304\u4E4B\u5546\u54C1\u4EA6\u6703\u81EA\u52D5\u5217\u5165\uFF09",
      ["symbol"],
      this.data.ledgerSymbols,
      { symbol: "\u5546\u54C1\u4EE3\u865F" },
      () => ({ symbol: "" }),
      {},
      openDefault
    );
  }
  renderVaccinesList(parent, openDefault) {
    this.buildList(
      parent,
      "\u{1F489} \u8667\u640D\u75AB\u82D7\u6A19\u7C64\u8207\u8655\u65B9",
      ["tag", "def", "rx"],
      this.data.vaccines,
      { tag: "#\u932F_\u6A19\u7C64", def: "\u884C\u70BA\u5B9A\u7FA9", rx: "\u75AB\u82D7\u8655\u65B9" },
      () => ({ tag: "#\u932F_", def: "", rx: "" }),
      {},
      openDefault
    );
  }
  renderSeriesList(parent, openDefault) {
    this.buildList(
      parent,
      "\u{1F4DA} \u4E3B\u7DDA\u8AB2\u7A0B\u7CFB\u5217",
      ["label", "prefix", "moc"],
      this.data.series,
      { label: "\u7CFB\u5217\u540D\u7A31", prefix: "\u8CC7\u6599\u593E\u524D\u7DB4", moc: "MOC \u8DEF\u5F91" },
      () => ({ label: "", prefix: "", moc: "" }),
      {},
      openDefault
    );
  }
  renderLinksList(parent, openDefault) {
    this.buildList(
      parent,
      "\u{1F9ED} \u7CFB\u7D71\u5165\u53E3\u5FEB\u6377\u6309\u9215",
      ["label", "path"],
      this.data.links,
      { label: "\u6309\u9215\u6587\u5B57", path: "\u6A94\u6848\u8DEF\u5F91" },
      () => ({ label: "", path: "" }),
      {},
      openDefault
    );
  }
  renderStrategyLadders(parent, st, openDefault = true) {
    st.ladders = Array.isArray(st.ladders) ? st.ladders : [];
    const sec = this.openSection(parent, `\u6642\u6846\u968E\u68AF\uFF08${st.ladders.length}\uFF09`, "", openDefault);
    const addBtn = sec.sum.createEl("button", { cls: "tos-ext-btn", text: "\uFF0B \u65B0\u589E\u968E\u68AF" });
    const rows = sec.body.createDiv({ cls: "tos-editor-rows" });
    const renderRows = () => {
      rows.empty();
      sec.label.textContent = `\u6642\u6846\u968E\u68AF\uFF08${st.ladders.length}\uFF09`;
      st.ladders.forEach((lad, idx) => {
        const row = rows.createDiv({ cls: "tos-editor-row is-card-row" });
        const bar = row.createDiv({ cls: "tos-ed-card-bar" });
        const barTitle = bar.createDiv({ cls: "tos-ed-card-bar-title" });
        barTitle.createSpan({ cls: "tos-ed-card-idx", text: `#${idx + 1}` });
        const summarySpan = barTitle.createSpan({
          cls: "tos-ed-card-summary",
          text: lad.lbl || "\u672A\u547D\u540D\u968E\u68AF"
        });
        const actionsEl = bar.createDiv({ cls: "tos-ed-card-actions" });
        const move = (dir) => (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          const j = idx + dir;
          if (j < 0 || j >= st.ladders.length) return;
          [st.ladders[idx], st.ladders[j]] = [st.ladders[j], st.ladders[idx]];
          this.markDirty();
          renderRows();
        };
        const upBtn = actionsEl.createEl("button", { cls: "tos-editor-move", text: "\u2191" });
        upBtn.title = "\u4E0A\u79FB";
        upBtn.onclick = move(-1);
        const downBtn = actionsEl.createEl("button", { cls: "tos-editor-move", text: "\u2193" });
        downBtn.title = "\u4E0B\u79FB";
        downBtn.onclick = move(1);
        const del = actionsEl.createEl("button", { cls: "tos-editor-del", text: "\u2715" });
        del.title = "\u522A\u9664\u9019\u5217";
        del.onclick = (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          st.ladders.splice(idx, 1);
          this.markDirty();
          renderRows();
        };
        const fieldsWrap = row.createDiv({ cls: "tos-ed-card-top-fields" });
        const lblCell = fieldsWrap.createDiv({ cls: "tos-editor-field tos-f-lad-lbl" });
        lblCell.createEl("small", { cls: "tos-editor-field-label", text: "\u968E\u68AF\u540D\u7A31" });
        const lblInp = lblCell.createEl("input", { type: "text", value: lad.lbl || "", placeholder: "\u968E\u68AF\u540D\u7A31" });
        lblInp.oninput = () => {
          lad.lbl = lblInp.value;
          summarySpan.textContent = lad.lbl || "\u672A\u547D\u540D\u968E\u68AF";
          this.markDirty();
        };
        const stepCell = fieldsWrap.createDiv({ cls: "tos-editor-field tos-f-lad-steps" });
        stepCell.createEl("small", { cls: "tos-editor-field-label", text: "\u6642\u6846\u7BC0\u9EDE\uFF08\u2192 \u5206\u9694\uFF09" });
        const stepInp = stepCell.createEl("input", {
          type: "text",
          value: (lad.steps || []).map((x) => x.join(":")).join(" \u2192 "),
          placeholder: "1D:\u5B9A\u52E2 \u2192 4H:\u5B9A\u4E09\u62DB \u2192 1H:\u6162\u56DE\u8ABF \u2192 5M:\u9032\u5834"
        });
        stepInp.oninput = () => {
          lad.steps = stepInp.value.split("\u2192").map((x) => x.trim()).filter(Boolean).map((x) => {
            const i = x.indexOf(":");
            return i >= 0 ? [x.slice(0, i).trim(), x.slice(i + 1).trim()] : [x, ""];
          });
          this.markDirty();
        };
      });
    };
    addBtn.onclick = (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      st.ladders.push({ lbl: "\u65B0\u968E\u68AF", steps: [["1D", "\u5B9A\u52E2"], ["1H", "\u7D50\u69CB"], ["5M", "\u9032\u5834"]] });
      sec.el.open = true;
      this.markDirty();
      renderRows();
    };
    renderRows();
  }
  renderStrategyChecksList(parent, st, title, openDefault) {
    this.buildList(
      parent,
      title,
      ["tag", "cls", "title", "txt", "caption", "image", "videoSource"],
      st.checks || (st.checks = []),
      { tag: "\u6A19\u7C64", cls: "\u5C64\u7D1A\u8272\u8ABF", title: "\u4ECA\u65E5\u4F5C\u6230\u7CBE\u7C21\u554F\u53E5", txt: "\u8056\u7D93\u539F\u8AB2\u8AAA\u660E", caption: "\u81EA\u8A02\u5716\u8AAA(\u9078\u586B)", image: "Vault\u622A\u5716\u8DEF\u5F91(\u9078\u586B)", videoSource: "編輯跳轉連結（可增減時間戳／留空用預設）" },
      () => ({ key: "ck_" + Date.now().toString(36), tag: "\u898F\u5247", title: "", txt: "", cls: "" }),
      {
        cls: {
          type: "select",
          options: [
            { v: "", t: "\u4E00\u822C\uFF08\u9752\u85CD\uFF09" },
            { v: "veto", t: "\u5426\u6C7A\u7D05\u7DDA\uFF08\u7D05\uFF09" },
            { v: "bonus", t: "\u52A0\u5206\uFF0F0721\uFF08\u7DA0\uFF09" }
          ]
        }
      },
      openDefault
    );
  }
  renderStrategySubSetups(parent, st, openDefault) {
    this.buildList(
      parent,
      "\u5B50\u62DB\u5F0F\uFF08\u9023\u52D5\u5E33\u672C\u6230\u7E3E\uFF09",
      ["name", "keys", "ban", "desc", "caption", "image", "videoSource"],
      st.subSetups || (st.subSetups = []),
      { name: "\u62DB\u5F0F\u540D\u7A31", keys: "\u5E33\u672C\u914D\u5C0D\u95DC\u9375\u5B57(\u9017\u865F\u5206)", ban: "\u7981\u505A", desc: "\u7D50\u69CB\u91CD\u9EDE\u8AAA\u660E", caption: "\u81EA\u8A02\u5716\u8AAA(\u9078\u586B)", image: "Vault\u622A\u5716\u8DEF\u5F91(\u9078\u586B)", videoSource: "編輯跳轉連結（可增減時間戳／留空用預設）" },
      () => ({ name: "", desc: "", keys: [], ban: false }),
      { keys: { type: "csv" }, ban: { type: "checkbox" } },
      openDefault
    );
  }
  renderStrategyTimeline(parent, st, openDefault) {
    this.buildList(
      parent,
      "\u6301\u5009\u6642\u9593\u8EF8",
      ["head", "cls", "desc", "caption", "image", "videoSource"],
      st.timeline || (st.timeline = []),
      { head: "\u7BC0\u9EDE", cls: "\u968E\u6BB5\u8272\u8ABF", desc: "\u8AAA\u660E\uFF08\u5206\u865F \uFF1B \u81EA\u52D5\u5206\u6BB5\uFF09", caption: "\u81EA\u8A02\u5716\u8AAA(\u9078\u586B)", image: "Vault\u622A\u5716\u8DEF\u5F91(\u9078\u586B)", videoSource: "編輯跳轉連結（可增減時間戳／留空用預設）" },
      () => ({ head: "", desc: "", cls: "" }),
      {
        cls: {
          type: "select",
          options: [
            { v: "", t: "\u9032\u5834\uFF08\u9752\u85CD\uFF09" },
            { v: "guard", t: "\u9632\u5B88\u9396\u5229\uFF08\u7425\u73C0\uFF09" },
            { v: "exit", t: "\u7D05\u7DDA\u96E2\u5834\uFF08\u7D05\uFF09" }
          ]
        }
      },
      openDefault
    );
  }
  /* ========================================================================
     基礎表單元件
     ======================================================================== */
  bindAutoGrow(detailsEl) {
    detailsEl.addEventListener("toggle", () => {
      if (detailsEl.open) {
        requestAnimationFrame(() => {
          detailsEl.querySelectorAll("textarea").forEach((ta) => this.grow(ta));
        });
      }
    });
  }
  grow(ta) {
    if (!ta || !ta.isConnected || ta.offsetParent === null) return;
    const MAX = Math.min(84, Math.max(54, window.innerHeight * 0.11));
    ta.style.height = "auto";
    ta.style.height = `${Math.min(ta.scrollHeight, MAX)}px`;
    const capped = ta.scrollHeight > MAX + 2;
    ta.style.overflowY = capped ? "auto" : "hidden";
    ta.classList.toggle("tos-ta-capped", capped);
  }
  openSection(parent, title, extraCls = "", openDefault = false) {
    const el = parent.createEl("details", { cls: `tos-editor-section${extraCls}` });
    if (openDefault) el.open = true;
    this.bindAutoGrow(el);
    const sum = el.createEl("summary", { cls: "tos-editor-head" });
    const label = sum.createSpan({ text: title });
    const secBody = el.createDiv({ cls: "tos-editor-sec-body" });
    return { el, sum, label, body: secBody };
  }
  textField(parent, label, obj, key, placeholder = "", onChange) {
    const row = parent.createDiv({ cls: "tos-editor-row" });
    row.createSpan({ cls: "tos-editor-label", text: label });
    const cell = row.createDiv({ cls: "tos-editor-field" });
    if (LONG_FIELDS.has(key)) {
      const ta = cell.createEl("textarea");
      ta.rows = 1;
      ta.value = obj[key] ?? "";
      ta.placeholder = placeholder || label;
      const syncTa = () => {
        obj[key] = ta.value;
        this.grow(ta);
        this.markDirty();
        if (onChange) onChange(ta.value);
      };
      ta.oninput = syncTa;
      ta.onchange = syncTa;
      ta.addEventListener("compositionend", syncTa);
      setTimeout(() => this.grow(ta), 0);
      return;
    }
    const inp = cell.createEl("input", {
      type: "text",
      attr: { placeholder: placeholder || label }
    });
    inp.value = obj[key] ?? "";
    if (obj === this.data?.uiTitles) {
      inp.dataset.uiTitleKey = String(key);
    }
    const syncInp = () => {
      obj[key] = inp.value;
      this.markDirty();
      if (onChange) onChange(inp.value);
    };
    inp.oninput = syncInp;
    inp.onchange = syncInp;
    inp.addEventListener("compositionend", syncInp);
  }
  buildList(parent, title, fields, arr, labels, makeNew, fieldTypes = {}, openDefault = false) {
    const isCardList = fields.length >= 5 || fields.length >= 4 && fields.some((f) => LONG_FIELDS.has(f));
    const cls = !isCardList && fields.some((f) => WIDE_FIELDS.has(f)) ? " tos-list-wide" : "";
    const { el, sum, label, body } = this.openSection(parent, `${title}\uFF08${arr.length}\uFF09`, cls, openDefault);
    const rows = body.createDiv({ cls: "tos-editor-rows" });
    const renderCell = (container, obj, f) => {
      const ft = fieldTypes[f] || {};
      const cell = container.createDiv({ cls: `tos-editor-field tos-f-${f}` });
      cell.createEl("small", { cls: "tos-editor-field-label", text: labels[f] || f });
      if (f === "videoSource") {
        const diagKey = String(obj.diagramKey || obj.key || "").trim();
        const defSpec = (diagKey && STRATEGY_DIAGRAMS[diagKey]) || (obj.name ? Object.values(STRATEGY_DIAGRAMS).find((s) => s.title && s.title.includes(obj.name)) : null);
        const defLabel = defSpec?.source?.label || "";
        cell.createEl("small", { cls: "tos-vs-hint", text: "💡 留空或按「還原預設」即使用系統預設跳轉連結；新增／修改後請按右下角「儲存」。" });
        renderVideoSourceEditor(cell, {
          getValue: () => obj[f] || "",
          setValue: (next) => {
            if (!next) {
              obj[f] = "__NONE__";
            } else if (defLabel && next === defLabel) {
              delete obj[f];
            } else {
              obj[f] = next;
            }
          },
          defaultValue: defLabel,
          notePath: defSpec?.source?.notePath || "",
          getDefaultTopic: () => obj.title || obj.name || obj.head || obj.lbl || defSpec?.title || ""
        });
      } else if (ft.type === "select") {
        const sel = cell.createEl("select", { cls: "tos-select" });
        for (const op of ft.options || []) {
          const o = sel.createEl("option", { value: op.v, text: op.t });
          if ((obj[f] || "") === op.v) o.selected = true;
        }
        sel.onchange = () => {
          obj[f] = sel.value;
        };
      } else if (ft.type === "checkbox") {
        const wrapCb = cell.createEl("label", { cls: "tos-ed-cb-wrap" });
        const cb = wrapCb.createEl("input", { type: "checkbox" });
        cb.checked = Boolean(obj[f]);
        cb.onchange = () => {
          obj[f] = cb.checked;
          if (cb.checked && !obj.staticKpi) obj.staticKpi = "\u56B4\u683C\u7981\u6B62";
          if (!cb.checked && obj.staticKpi === "\u56B4\u683C\u7981\u6B62") delete obj.staticKpi;
        };
        wrapCb.createSpan({ text: "\u7981" });
      } else if (ft.type === "csv") {
        const inp = cell.createEl("input", {
          type: "text",
          value: Array.isArray(obj[f]) ? obj[f].join(", ") : obj[f] ?? "",
          placeholder: labels[f] || f
        });
        inp.oninput = () => {
          obj[f] = inp.value.split(/[,，、]/).map((s) => s.trim()).filter(Boolean);
        };
      } else if (ft.type === "number") {
        const inp = cell.createEl("input", {
          type: "number",
          value: obj[f] ?? "",
          placeholder: labels[f] || f
        });
        inp.step = "any";
        inp.oninput = () => {
          obj[f] = Number(inp.value) || 0;
        };
      } else if (LONG_FIELDS.has(f)) {
        const ta = cell.createEl("textarea");
        ta.rows = isCardList ? 2 : 1;
        ta.value = obj[f] ?? "";
        ta.placeholder = labels[f] || f;
        ta.oninput = () => {
          obj[f] = ta.value;
          this.grow(ta);
        };
        setTimeout(() => this.grow(ta), 0);
      } else {
        const inp = cell.createEl("input", {
          type: "text",
          value: obj[f] ?? "",
          placeholder: labels[f] || f
        });
        inp.oninput = () => {
          obj[f] = inp.value;
        };
      }
    };
    const renderRows = () => {
      rows.empty();
      arr.forEach((obj, idx) => {
        const row = rows.createDiv({ cls: isCardList ? "tos-editor-row is-card-row" : "tos-editor-row" });
        const move = (dir) => (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          const j = idx + dir;
          if (j < 0 || j >= arr.length) return;
          [arr[idx], arr[j]] = [arr[j], arr[idx]];
          this.markDirty();
          renderRows();
        };
        const appendActions = (target) => {
          const upBtn = target.createEl("button", { cls: "tos-editor-move", text: "\u2191" });
          upBtn.title = "\u4E0A\u79FB";
          upBtn.onclick = move(-1);
          const downBtn = target.createEl("button", { cls: "tos-editor-move", text: "\u2193" });
          downBtn.title = "\u4E0B\u79FB";
          downBtn.onclick = move(1);
          const del = target.createEl("button", { cls: "tos-editor-del", text: "\u2715" });
          del.title = "\u522A\u9664\u9019\u5217";
          del.onclick = (ev) => {
            ev.preventDefault();
            ev.stopPropagation();
            if (del.dataset.armed === "1") {
              arr.splice(idx, 1);
              this.markDirty();
              renderRows();
              label.textContent = `${title}\uFF08${arr.length}\uFF09`;
            } else {
              del.dataset.armed = "1";
              del.textContent = "\u78BA\u8A8D?";
              del.classList.add("is-armed");
              window.setTimeout(() => {
                if (del.isConnected) {
                  del.dataset.armed = "";
                  del.textContent = "\u2715";
                  del.classList.remove("is-armed");
                }
              }, 2500);
            }
          };
        };
        if (isCardList) {
          const isBanRow = obj.cls === "veto" || obj.cls === "exit" || obj.cls === "is-ban" || obj.ban === true;
          const isGuardRow = obj.cls === "guard";
          const isBonusRow = obj.cls === "bonus";
          if (isBanRow) row.addClass("is-ban-card");
          else if (isGuardRow) row.addClass("is-guard-card");
          else if (isBonusRow) row.addClass("is-bonus-card");
          const bar = row.createDiv({ cls: "tos-ed-card-bar" });
          const barTitle = bar.createDiv({ cls: "tos-ed-card-bar-title" });
          barTitle.createSpan({ cls: "tos-ed-card-idx", text: `#${idx + 1}` });
          const summaryTxt = [obj.tag || obj.head || obj.name, obj.title].filter(Boolean).join(" \xB7 ");
          if (summaryTxt) {
            barTitle.createSpan({ cls: "tos-ed-card-summary", text: summaryTxt });
          }
          const actionsEl = bar.createDiv({ cls: "tos-ed-card-actions" });
          appendActions(actionsEl);
          const mediaFields = ["videoSource", "caption", "image"].filter((f) => fields.includes(f));
          const longFields = fields.filter((f) => LONG_FIELDS.has(f));
          const topFields = fields.filter((f) => !LONG_FIELDS.has(f) && f !== "caption" && f !== "image" && f !== "videoSource");
          if (topFields.length > 0) {
            const topFieldsEl = row.createDiv({ cls: "tos-ed-card-top-fields" });
            for (const f of topFields) renderCell(topFieldsEl, obj, f);
          }
          for (const f of longFields) {
            const fullWrap = row.createDiv({ cls: "tos-ed-card-full" });
            renderCell(fullWrap, obj, f);
          }
          if (mediaFields.length > 0) {
            const mediaWrap = row.createDiv({
              cls: mediaFields.length > 1 ? "tos-ed-card-pair tos-ed-card-media" : "tos-ed-card-full tos-ed-card-media"
            });
            for (const f of mediaFields) renderCell(mediaWrap, obj, f);
          }
        } else {
          for (const f of fields) renderCell(row, obj, f);
          appendActions(row);
        }
      });
    };
    const addBtn = sum.createEl("button", { cls: "tos-ext-btn", text: "\uFF0B \u65B0\u589E" });
    addBtn.onclick = (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      arr.push(makeNew());
      this.markDirty();
      el.open = true;
      renderRows();
      label.textContent = `${title}\uFF08${arr.length}\uFF09`;
      const last = rows.lastElementChild;
      if (last) {
        last.scrollIntoView({ block: "center" });
        const f = last.querySelector("input, textarea, select");
        if (f) f.focus();
      }
    };
    renderRows();
  }
};

// src/workbench-runtime.ts
var VIEW_TYPE_TOS = "trading-os-workbench-view";
var ALLEN_SERIES = [
  { prefix: "Allen/\u4EA4\u6613\u502B_\u57FA\u790E\u73ED(\u65B0\u624B\u6751)/", label: "\u57FA\u790E\u73ED (\u65B0\u624B\u6751)", moc: "Allen/\u4EA4\u6613\u502B_\u57FA\u790E\u73ED(\u65B0\u624B\u6751)/MOC_AL_Basic.md" },
  { prefix: "Allen/\u4EA4\u6613\u502B_\u5DE5\u5177\u7BC7/", label: "\u5DE5\u5177\u7BC7 (\u88F8 K 8 \u96C6)", moc: "Allen/\u4EA4\u6613\u502B_\u5DE5\u5177\u7BC7/MOC_AL_Tools.md" },
  { prefix: "Allen/Allen_\u6B63\u8AB2/v1_0/", label: "v1.0 \u57FA\u790E\u73ED (\u6838\u5FC3\u8DA8\u52E2)", moc: "Allen/Allen_\u6B63\u8AB2/v1_0/MOC_AL_v1_0.md" },
  { prefix: "Allen/Allen_\u6B63\u8AB2/v5.0/", label: "v5.0 \u52D5\u80FD\u56DE\u6D41\u6838\u5FC3", moc: "Allen/Allen_\u6B63\u8AB2/v5.0/MOC_AL_v5.0.md" },
  { prefix: "Allen/\u4EA4\u6613\u502B_\u4EA4\u6613\u6E05\u55AE/", label: "\u4EA4\u6613\u6E05\u55AE (29 \u8AB2\u66F4\u65B0)", moc: "Allen/\u4EA4\u6613\u502B_\u4EA4\u6613\u6E05\u55AE/MOC_AL_TL.md" },
  { prefix: "Allen/Allen_\u6B63\u8AB2/v4.0_\u4EA4\u6613\u5FC3\u7406\u5B78/", label: "v4.0 \u4EA4\u6613\u5FC3\u7406\u5B78", moc: "Allen/Allen_\u6B63\u8AB2/v4.0_\u4EA4\u6613\u5FC3\u7406\u5B78/MOC_AL_v4.0.md" },
  { prefix: "Allen/Allen_\u6B63\u8AB2/v6.0/", label: "v6.0 \u9AD8\u968E\u8207\u52A0\u5009", moc: "Allen/Allen_\u6B63\u8AB2/v6.0/MOC_AL_v6.0.md" },
  { prefix: "Allen/Allen_\u6B63\u8AB2/v7.0/", label: "v7.0 \u6D41\u52D5\u6027\u7CFB\u7D71", moc: "Allen/Allen_\u6B63\u8AB2/v7.0/MOC_AL_v7.0.md" }
];
var EXCLUDED_COURSE_PARTS = ["\u9010\u5B57\u7A3F", "\u8A73\u9304", "v3.0_ICT", "archive", "\u66AB\u5B58", "backups"];
var HW_DIR = "02_\u5BE6\u6230\u7DF4\u529F\u8207\u4EA4\u6613\u5E33\u672C/3_\u770B\u5716\u4F5C\u696D_HW";
var PB_DIR = "02_\u5BE6\u6230\u7DF4\u529F\u8207\u4EA4\u6613\u5E33\u672C/4_A+\u5716\u5EAB_PB";
var TRADE_DIR = "02_\u5BE6\u6230\u7DF4\u529F\u8207\u4EA4\u6613\u5E33\u672C/1_\u55AE\u7B46\u4EA4\u6613\u65E5\u8A8C";
var DRC_DIR = "02_\u5BE6\u6230\u7DF4\u529F\u8207\u4EA4\u6613\u5E33\u672C/2_\u6BCF\u65E5\u6210\u7E3E\u55AE_DRC";
var TEMPLATE_DIR = "02_\u5BE6\u6230\u7DF4\u529F\u8207\u4EA4\u6613\u5E33\u672C/\u6A21\u677F";
var HOME_MOC_PATH = "01_\u6211\u7684\u4EA4\u6613\u61B2\u6CD5\u8207SOP/0_\u4EA4\u6613\u54E1\u7E3D\u63A7\u53F0.md";
var VACCINE_NOTE_PATH = "01_\u6211\u7684\u4EA4\u6613\u61B2\u6CD5\u8207SOP/2_\u8667\u640D\u75AB\u82D7\u5EAB(\u932F\u984C\u672C).md";
var SYMBOL_MARKET_MAP = {
  XAUUSD: "COMMODITIES",
  NSXUSD: "INDICES",
  SPXUSD: "INDICES",
  EURUSD: "FOREX",
  GBPUSD: "FOREX",
  USDJPY: "FOREX"
};
var INTEL_SYMBOL_MAP = [
  { symbol: "XAUUSD", flags: ["XAU", "USD"], tvTicker: "OANDA:XAUUSD", ticker: "GC=F", label: "\u9EC3\u91D1\u73FE\u8CA8/\u7F8E\u5143", dec: 2, isFuturesStruct: true },
  { symbol: "NSXUSD", flags: ["NSX", "USD"], tvTicker: null, ticker: "NQ=F", label: "\u7D0D\u6307100/\u7F8E\u5143", dec: 2, isFuturesStruct: true },
  { symbol: "SPXUSD", flags: ["SPX", "USD"], tvTicker: null, ticker: "ES=F", label: "\u6A19\u666E500/\u7F8E\u5143", dec: 2, isFuturesStruct: true },
  { symbol: "EURUSD", flags: ["EUR", "USD"], tvTicker: "OANDA:EURUSD", ticker: "EURUSD=X", label: "\u6B50\u5143/\u7F8E\u5143", dec: 5, isFuturesStruct: false },
  { symbol: "GBPUSD", flags: ["GBP", "USD"], tvTicker: "OANDA:GBPUSD", ticker: "GBPUSD=X", label: "\u82F1\u938A/\u7F8E\u5143", dec: 5, isFuturesStruct: false },
  { symbol: "USDJPY", flags: ["USD", "JPY"], tvTicker: "OANDA:USDJPY", ticker: "USDJPY=X", label: "\u7F8E\u5143/\u65E5\u5143", dec: 3, isFuturesStruct: false }
];
var INTEL_BTC_SPEC = {
  symbol: "BTCUSD",
  flags: ["BTC", "USD"],
  tvTicker: "COINBASE:BTCUSD",
  ticker: "BTC-USD",
  label: "\u6BD4\u7279\u5E63/\u7F8E\u5143 (24/7)",
  dec: 2,
  isFuturesStruct: false,
  isOptionalBtc: true
};
var INTEL_CURRENCIES = /* @__PURE__ */ new Set(["USD", "EUR", "GBP", "JPY"]);
var INTEL_CCY_BADGE = {
  USD: "USD",
  EUR: "EUR",
  GBP: "GBP",
  JPY: "JPY"
};
function getFlagSvgMarkup(code) {
  switch (code) {
    case "USD":
      return `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#fff"/><rect y="0" width="24" height="3.4" fill="#d93025"/><rect y="6.8" width="24" height="3.4" fill="#d93025"/><rect y="13.6" width="24" height="3.4" fill="#d93025"/><rect y="20.4" width="24" height="3.6" fill="#d93025"/><rect width="12" height="13.6" fill="#1a4789"/><circle cx="3.2" cy="3.4" r="0.9" fill="#fff"/><circle cx="6.2" cy="3.4" r="0.9" fill="#fff"/><circle cx="9.2" cy="3.4" r="0.9" fill="#fff"/><circle cx="4.7" cy="6.6" r="0.9" fill="#fff"/><circle cx="7.7" cy="6.6" r="0.9" fill="#fff"/><circle cx="3.2" cy="9.8" r="0.9" fill="#fff"/><circle cx="6.2" cy="9.8" r="0.9" fill="#fff"/><circle cx="9.2" cy="9.8" r="0.9" fill="#fff"/></svg>`;
    case "EUR":
      return `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#003399"/><g fill="#ffcc00"><circle cx="12" cy="4.2" r="1.1"/><circle cx="15.9" cy="5.2" r="1.1"/><circle cx="18.8" cy="8.1" r="1.1"/><circle cx="19.8" cy="12" r="1.1"/><circle cx="18.8" cy="15.9" r="1.1"/><circle cx="15.9" cy="18.8" r="1.1"/><circle cx="12" cy="19.8" r="1.1"/><circle cx="8.1" cy="18.8" r="1.1"/><circle cx="5.2" cy="15.9" r="1.1"/><circle cx="4.2" cy="12" r="1.1"/><circle cx="5.2" cy="8.1" r="1.1"/><circle cx="8.1" cy="5.2" r="1.1"/></g></svg>`;
    case "GBP":
      return `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#012169"/><path d="M0,0 L24,24 M24,0 L0,24" stroke="#fff" stroke-width="4"/><path d="M0,0 L24,24 M24,0 L0,24" stroke="#c8102e" stroke-width="2"/><path d="M12,0 V24 M0,12 H24" stroke="#fff" stroke-width="6.5"/><path d="M12,0 V24 M0,12 H24" stroke="#c8102e" stroke-width="3.8"/></svg>`;
    case "JPY":
      return `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#ffffff"/><circle cx="12" cy="12" r="6.2" fill="#bc002d"/></svg>`;
    case "XAU":
      return `<svg viewBox="0 0 24 24"><defs><linearGradient id="auGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fde047"/><stop offset="100%" stop-color="#d97706"/></linearGradient></defs><rect width="24" height="24" fill="url(#auGrad)"/><text x="12" y="15.5" text-anchor="middle" font-size="10.5" font-weight="800" font-family="sans-serif" fill="#451a03">Au</text></svg>`;
    case "NSX":
      return `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#0284c7"/><text x="12" y="15" text-anchor="middle" font-size="8.5" font-weight="800" font-family="sans-serif" fill="#ffffff">NDX</text></svg>`;
    case "SPX":
      return `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#dc2626"/><text x="12" y="15" text-anchor="middle" font-size="8.5" font-weight="800" font-family="sans-serif" fill="#ffffff">SPX</text></svg>`;
    case "BTC":
      return `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#f7931a"/><text x="12" y="16.5" text-anchor="middle" font-size="13.5" font-weight="800" font-family="sans-serif" fill="#ffffff">\u20BF</text></svg>`;
    default:
      return `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#475569"/><text x="12" y="15.5" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">${code}</text></svg>`;
  }
}
function appendDualFlagBadge(parentEl, baseCode, quoteCode) {
  const wrap = parentEl.createSpan({ cls: "tos-flag-pair" });
  if (quoteCode) {
    const back = wrap.createSpan({ cls: "tos-flag-circle is-back" });
    back.innerHTML = getFlagSvgMarkup(quoteCode);
    const front = wrap.createSpan({ cls: "tos-flag-circle is-front" });
    front.innerHTML = getFlagSvgMarkup(baseCode);
  } else {
    const single = wrap.createSpan({ cls: "tos-flag-circle is-single" });
    single.innerHTML = getFlagSvgMarkup(baseCode);
  }
}
var CAL_TERM_MAP = [
  ["Federal Funds Rate", "\u806F\u6E96\u6703\u5229\u7387\u6C7A\u8B70"],
  ["FOMC Economic Projections", "FOMC \u7D93\u6FDF\u9810\u6E2C\u5831\u544A"],
  ["FOMC Press Conference", "\u806F\u6E96\u6703\u4E3B\u5E2D\u8A18\u8005\u6703"],
  ["FOMC Meeting Minutes", "FOMC \u6703\u8B70\u7D00\u8981"],
  ["FOMC Statement", "FOMC \u5229\u7387\u8072\u660E"],
  ["Main Refinancing Rate", "\u6B50\u6D32\u592E\u884C\u5229\u7387\u6C7A\u8B70"],
  ["ECB Press Conference", "\u6B50\u6D32\u592E\u884C\u8A18\u8005\u6703"],
  ["ECB Monetary Policy Statement", "\u6B50\u6D32\u592E\u884C\u8CA8\u5E63\u653F\u7B56\u8072\u660E"],
  ["Monetary Policy Statement", "\u592E\u884C\u8CA8\u5E63\u653F\u7B56\u8072\u660E"],
  ["Monetary Policy Summary", "\u592E\u884C\u8CA8\u5E63\u653F\u7B56\u6458\u8981"],
  ["BOJ Policy Rate", "\u65E5\u672C\u592E\u884C\u5229\u7387\u6C7A\u8B70"],
  ["BOJ Press Conference", "\u65E5\u672C\u592E\u884C\u8A18\u8005\u6703"],
  ["BOJ Outlook Report", "\u65E5\u672C\u592E\u884C\u7D93\u6FDF\u5C55\u671B\u5831\u544A"],
  ["MPC Official Bank Rate Votes", "\u82F1\u570B\u592E\u884C\u5229\u7387\u6295\u7968"],
  ["Official Bank Rate", "\u82F1\u570B\u592E\u884C\u5229\u7387\u6C7A\u8B70"],
  ["Non-Farm Employment Change", "\u7F8E\u570B\u975E\u8FB2\u5C31\u696D\u4EBA\u6578 (NFP)"],
  ["ADP Non-Farm Employment Change", "\u5C0F\u975E\u8FB2 ADP \u5C31\u696D\u4EBA\u6578"],
  ["Average Hourly Earnings", "\u5E73\u5747\u6BCF\u5C0F\u6642\u5DE5\u8CC7"],
  ["Unemployment Claims", "\u521D\u9818\u5931\u696D\u91D1\u4EBA\u6578"],
  ["Unemployment Rate", "\u5931\u696D\u7387"],
  ["JOLTS Job Openings", "JOLTS \u8077\u4F4D\u7A7A\u7F3A"],
  ["Claimant Count Change", "\u5931\u696D\u91D1\u7533\u8ACB\u4EBA\u6578\u8B8A\u5316"],
  ["Employment Change", "\u5C31\u696D\u4EBA\u6578\u8B8A\u5316"],
  ["Core PCE Price Index", "\u6838\u5FC3 PCE \u7269\u50F9\u6307\u6578"],
  ["PCE Price Index", "PCE \u7269\u50F9\u6307\u6578"],
  ["Tokyo Core CPI", "\u6771\u4EAC\u6838\u5FC3 CPI"],
  ["Core CPI", "\u6838\u5FC3 CPI \u6D88\u8CBB\u8005\u7269\u50F9"],
  ["CPI", "CPI \u6D88\u8CBB\u8005\u7269\u50F9\u6307\u6578"],
  ["Core PPI", "\u6838\u5FC3 PPI \u751F\u7522\u8005\u7269\u50F9"],
  ["PPI", "PPI \u751F\u7522\u8005\u7269\u50F9\u6307\u6578"],
  ["Core Retail Sales", "\u6838\u5FC3\u96F6\u552E\u92B7\u552E"],
  ["Retail Sales", "\u96F6\u552E\u92B7\u552E"],
  ["ISM Manufacturing PMI", "ISM \u88FD\u9020\u696D PMI"],
  ["ISM Services PMI", "ISM \u670D\u52D9\u696D PMI"],
  ["Flash Manufacturing PMI", "\u88FD\u9020\u696D PMI \u521D\u503C"],
  ["Flash Services PMI", "\u670D\u52D9\u696D PMI \u521D\u503C"],
  ["Manufacturing PMI", "\u88FD\u9020\u696D PMI"],
  ["Services PMI", "\u670D\u52D9\u696D PMI"],
  ["Advance GDP", "GDP \u570B\u5167\u751F\u7522\u6BDB\u984D (\u521D\u503C)"],
  ["Prelim GDP", "GDP \u570B\u5167\u751F\u7522\u6BDB\u984D (\u4FEE\u6B63\u503C)"],
  ["Final GDP", "GDP \u570B\u5167\u751F\u7522\u6BDB\u984D (\u7D42\u503C)"],
  ["GDP", "GDP \u570B\u5167\u751F\u7522\u6BDB\u984D"],
  ["Prelim UoM Consumer Sentiment", "\u5BC6\u5927\u6D88\u8CBB\u8005\u4FE1\u5FC3\u6307\u6578 (\u521D\u503C)"],
  ["UoM Consumer Sentiment", "\u5BC6\u5927\u6D88\u8CBB\u8005\u4FE1\u5FC3\u6307\u6578"],
  ["Empire State Manufacturing Index", "\u7D10\u7D04\u806F\u5132\u88FD\u9020\u696D\u6307\u6578"],
  ["Philly Fed Manufacturing Index", "\u8CBB\u57CE\u806F\u5132\u88FD\u9020\u696D\u6307\u6578"],
  ["Tankan Manufacturing Index", "\u65E5\u9280\u77ED\u89C0\u88FD\u9020\u696D\u6307\u6578"],
  ["Industrial Production", "\u5DE5\u696D\u751F\u7522"],
  ["Trade Balance", "\u8CBF\u6613\u5E33"]
];
function translateCalendarTitle(rawTitle) {
  const src = String(rawTitle || "").trim();
  if (!src) return "";
  let out = src;
  let matched = false;
  for (const [en, zh] of CAL_TERM_MAP) {
    const re = new RegExp(en.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    if (re.test(out)) {
      out = out.replace(re, zh);
      matched = true;
      break;
    }
  }
  if (!matched && /Speaks$/i.test(out)) {
    out = out.replace(/\s*Speaks$/i, " \u767C\u8868\u8AC7\u8A71");
    matched = true;
  }
  out = out.replace(/\bm\/m\b/gi, "(\u6708\u7387)").replace(/\bq\/q\b/gi, "(\u5B63\u7387)").replace(/\by\/y\b/gi, "(\u5E74\u7387)").replace(/\bPrelim\b/gi, "\u521D\u503C").replace(/\bRevised\b/gi, "\u4FEE\u6B63\u503C").replace(/\bFinal\b/gi, "\u7D42\u503C");
  return matched || out !== src ? out : src;
}
function isCoreCalendarEvent(ev) {
  if (!ev || ev.impact !== "High") return false;
  const t = String(ev.title || "").toLowerCase();
  if (t.includes("interest rate") || t.includes("federal funds rate") || t.includes("fomc") || t.includes("monetary policy") || t.includes("policy rate") || t.includes("bank rate") || t.includes("main refinancing") || t.includes("ecb press conference") || t.includes("boj press conference") || t.includes("boj outlook")) {
    return true;
  }
  if (/\bspeaks?\b|\btestif(y|ies)\b/i.test(t)) return false;
  if (t.includes("non-farm") || t.includes("nonfarm") || t.includes("nfp") || t.includes("adp ") || t.includes("unemployment rate") || t.includes("jolts")) {
    return true;
  }
  if (t.includes("cpi") || t.includes("pce") || t.includes("inflation")) {
    return true;
  }
  if (t.includes("gdp") || t.includes("ism manufacturing") || t.includes("ism services") || t.includes("retail sales")) {
    return true;
  }
  return false;
}
function classifyCalendarEvent(title, impact) {
  const t = String(title || "").toLowerCase();
  if (t.includes("interest rate") || t.includes("federal funds rate") || t.includes("fomc") || t.includes("monetary policy") || t.includes("policy rate") || t.includes("bank rate") || t.includes("main refinancing")) {
    return { level: "ban", tag: "\u{1F6D1} \u592E\u884C\u5229\u7387\u6C7A\u8B70", rule: "\u7576\u5929\u505C\u505A\uFF0F\u516C\u5E03\u524D\u6D6E\u76C8\u63A8 BE\u3001\u8667\u640D\u8003\u616E\u96E2\u5834" };
  }
  if (t.includes("non-farm") || t.includes("nonfarm") || t.includes("nfp")) {
    return { level: "ban", tag: "\u26A0\uFE0F \u975E\u8FB2\u6578\u64DA", rule: "\u9031\u4E94\u4E0D\u4EA4\u6613\uFF5C\u9632\u6ED1\u50F9\u3001Prop Firm \u524D\u5F8C 3m \u7981\u55AE" };
  }
  if (t.includes("cpi") || t.includes("pce") || t.includes("inflation")) {
    return { level: "warn", tag: "\u26A0\uFE0F \u901A\u81A8\u6578\u64DA", rule: "\u62C9\u958B\u7D04 5h \u7DE9\u885D\uFF5CProp Firm \u524D\u5F8C 3m \u7981\u958B\u5E73\u5009" };
  }
  if (impact === "High") {
    return { level: "high", tag: "\u{1F534} \u7D05\u6A19\u6578\u64DA", rule: "Prop Firm \u524D\u5F8C 3m \u7981\u958B\u5E73\u5009\uFF5C\u6D6E\u76C8\u63A8 BE" };
  }
  return { level: "med", tag: "\u{1F7E0} \u6A58\u6A19\u6578\u64DA", rule: "\u7559\u610F\u6CE2\u52D5\u52A0\u5287" };
}
function formatCountdown(targetMs, nowMs) {
  const diff = targetMs - nowMs;
  if (diff <= -15 * 60 * 1e3) return { text: "\u2705 \u5DF2\u516C\u5E03", state: "past" };
  if (diff <= 0) return { text: "\u{1F525} \u516C\u5E03\u4E2D", state: "live" };
  const mins = Math.floor(diff / 6e4);
  if (mins < 60) return { text: `\u23F3 ${mins}m \u5F8C`, state: mins <= 30 ? "imminent" : "soon" };
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h < 24) return { text: `\u23F3 ${h}h ${m}m`, state: h <= 2 ? "soon" : "upcoming" };
  const d = Math.floor(h / 24);
  const remH = h % 24;
  return { text: `\u{1F4C5} ${d}d ${remH}h`, state: "future" };
}
function getNyParts(dateObj) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZoneName: "short"
  }).formatToParts(dateObj);
  const get = (k) => parts.find((p) => p.type === k)?.value || "";
  return {
    year: Number(get("year")),
    month: Number(get("month")),
    day: Number(get("day")),
    weekday: get("weekday"),
    hour: Number(get("hour")),
    minute: Number(get("minute")),
    tzName: get("timeZoneName"),
    dateStr: `${get("year")}-${get("month")}-${get("day")}`
  };
}
function getForexTradingDayKey(tsSec) {
  const ny = getNyParts(new Date(tsSec * 1e3));
  if (ny.hour >= 17) {
    const next = new Date(Date.UTC(ny.year, ny.month - 1, ny.day + 1));
    return `${next.getUTCFullYear()}-${String(next.getUTCMonth() + 1).padStart(2, "0")}-${String(next.getUTCDate()).padStart(2, "0")}`;
  }
  return ny.dateStr;
}
var DEFAULT_SETTINGS = {
  symbol: "XAUUSD",
  balance: 1e4,
  riskPct: 1,
  slPips: 20,
  pipVal: 10
};
var CONSTITUTION_ITEMS = [
  { key: "g1", title: "1\uFE0F\u20E3 \u6642\u6BB5\u4E7E\u6DE8\u3001\u907F\u958B\u6578\u64DA\u96F7\u5340\uFF1F", desc: "\u907F\u958B\u7D05\u6A19\u6578\u64DA\u524D\u5F8C 3 \u5206\u9418\uFF1B\u8655\u65BC\u6709\u6548\u76E4\u9762\uFF08\u5916\u532F\u502B\u6566/\u7D10\u7D04\u3001\u7F8E\u6307 09:30 \u5F8C\uFF09\u2192 \u4E0D\u5728\u5783\u573E\u6642\u6BB5\u958B\u55AE" },
  { key: "g2", title: "2\uFE0F\u20E3 \u98A8\u96AA\u5408\u898F\u3001\u672A\u9054\u9023\u8667\u505C\u76E4\uFF1F", desc: "\u55AE\u7B46\u98A8\u96AA\u9396\u6B7B\uFF1B\u672A\u9054\u505C\u76E4\u7D05\u7DDA\uFF08\u56DE\u6D41\u9023\u8667 3 / \u9031 -6R\uFF1B\u58D3\u7E2E\u65E5 3 / \u9031 5 / \u6708 10\uFF09\uFF1B\u9577\u77ED\u5E33\u6236\u9694\u96E2\u672A\u6DF7\u6253" },
  { key: "g3", title: "3\uFE0F\u20E3 \u5FC3\u6D41\u6E05\u9192\u3001\u63A5\u53D7\u9810\u8A2D\u6B62\u640D\uFF1F", desc: "\u975E\u5831\u5FA9\u3001FOMO \u6216\u624B\u7662\u55AE\uFF1B\u5DF2\u8A2D\u597D\u7D50\u69CB\u6B62\u640D\u4E14\u5B8C\u5168\u63A5\u53D7\u8667\u640D \u2192 \u7D55\u4E0D\u5F80\u8667\u640D\u65B9\u5411\u79FB\u9060\u6B62\u640D" }
];
var VACCINE_DICT = [
  { tag: "#\u932F_\u63D0\u524D\u9032\u5834", def: "\u6C92\u7B49\u7D50\u69CB\u78BA\u8A8D\uFF0FK \u7DDA\u6536\u7DDA\u5C31\u6436\u5148\u5E02\u50F9\u8FFD\u9032", rx: "\u5F37\u5236\u7B49\u6536\u7DDA\u78BA\u8A8D\uFF1B\u5BE7\u53EF\u8E0F\u7A7A\uFF0C\u7D55\u4E0D\u63D0\u524D\u731C\u6E2C" },
  { tag: "#\u932F_\u672A\u64A4\u55AE", def: "\u903E 2 \u6839 K \u7DDA\u672A\u6210\u4EA4\u6216\u5148\u8DD1 1:1.2 \u4ECD\u6368\u4E0D\u5F97\u64A4", rx: "\u8A2D\u9B27\u9418\u76EF 2 \u6839 K \u7DDA\uFF0C\u6642\u9593\u5230\u79D2\u64A4\u4E0D\u7336\u8C6B" },
  { tag: "#\u932F_\u9006\u5927\u52E2", def: "\u5FFD\u8996\u65E5\u7DDA\uFF0F4H \u504F\u5411\uFF0C\u5728\u5F37\u52E2\u55AE\u908A\u6478\u9802\u6284\u5E95", rx: "\u958B\u76E4\u5148\u9396\u5B9A\u5927\u9031\u671F\u65B9\u5411\uFF0C\u53EA\u770B\u540C\u5411\u6A5F\u6703" },
  { tag: "#\u932F_\u5831\u5FA9\u4EA4\u6613", def: "\u525B\u6B62\u640D\u4E0D\u7518\u5FC3\uFF0C15 \u5206\u9418\u5167\u60C5\u7DD2\u5316\u9023\u958B\u55AE", rx: "\u6B62\u640D\u5F8C\u5F37\u5236\u96E2\u5C4F 30 \u5206\u9418\uFF1B\u65E5\u8667 3 \u55AE\u786C\u6027\u9396\u6A5F" },
  { tag: "#\u932F_\u79FB\u6B62\u640D", def: "\u6D6E\u8667\u903C\u8FD1\u6B62\u640D\u6642\u5FC3\u5B58\u50E5\u5016\u5C07\u6B62\u640D\u62C9\u9060\uFF08\u6700\u9AD8\u7D05\u724C\uFF09", rx: "\u4E0B\u55AE\u5373\u9396\u6B7B\u6B62\u640D\uFF0C\u7D55\u4E0D\u5F80\u8667\u640D\u65B9\u5411\u79FB\u52D5\u4EFB\u4F55 1 \u9EDE" },
  { tag: "#\u932F_\u624B\u7662\u96DC\u8A0A\u55AE", def: "\u660E\u77E5\u975E A+\uFF08< 1:3R \u6216\u76E4\u6574\u96DC\u8A0A\uFF09\uFF0C\u7121\u804A\u4E0B\u55AE", rx: "\u6539\u958B TV \u91CD\u64AD\u7DF4\u6A21\u64EC\uFF0C\u7D55\u4E0D\u78B0\u5BE6\u6642\u721B\u76E4" },
  { tag: "#\u932F_\u78B0\u6628\u65E5\u9AD8\u4F4E\u4F4D", def: "\u9055\u53CD 0721 \u9435\u5F8B\uFF0C1H \u56DE\u8ABF\u524D\u5DF2\u89F8\u78B0 PDH/PDL \u4ECD\u786C\u505A", rx: "\u6478\u904E\u6628\u65E5\u9AD8\u4F4E\u4F4D\u76F4\u63A5\u8DF3\u904E\uFF0C\u6539\u7B49\u4E0B\u4E00\u8F2A\u7D50\u69CB" },
  { tag: "#\u932F_\u969C\u7919\u7A7A\u9593\u4E0D\u8DB3", def: "\u524D\u65B9\u6708 Pivot\uFF0FD1 EMA50 \u5361\u4F4D\uFF0C\u4FDD\u672C\u7A7A\u9593 < 1:1.2 \u6216 < 1:3R", rx: "\u5148\u91CF TP \u8207\u969C\u7919\u8DDD\u96E2\u518D\u639B\u55AE\uFF0C\u7A7A\u9593\u4E0D\u5920\u5805\u6C7A\u653E\u68C4" },
  { tag: "#\u932F_\u672A\u63A8\u6E1B\u534A\u6216BE", def: "\u5DF2\u9054 +0.8R\uFF5E1.0R \u6216\u89F8 Pivot \u537B\u672A\u58D3 -0.5R\uFF0FBE \u5C0E\u81F4\u53CD\u8F49\u5168\u640D", rx: "\u5230\u9EDE\u6A5F\u68B0\u5F0F\u57F7\u884C\u6E1B\u534A\u8207\u63A8\u5E73\u4FDD\uFF0C\u4E0D\u5E7B\u60F3\u76F4\u63A5\u7834\u9AD8" },
  { tag: "#\u932F_\u6578\u64DA\u6216\u91CD\u5009\u786C\u5E79", def: "\u7D05\u6A19\u65B0\u805E\u524D\u786C\u9032\u3001\u98A8\u96AA\u8D85\u6A19\uFF08>1% \u6216\u534A\u5009\u671F >0.5%\uFF09\u3001\u7194\u65B7\u5077\u4E0B\u55AE", rx: "\u958B\u76E4\u5148\u5C0D\u65E5\u66C6\uFF0C\u7B97\u5009\u9396\u6B7B\u98A8\u96AA\u767E\u5206\u6BD4\uFF0C\u7194\u65B7\u5F37\u5236\u96E2\u5E2D" }
];
var CONFIG_PATH = "System/trading-os-config.json";
var ACTIVE_CONSTITUTION = CONSTITUTION_ITEMS;
var ACTIVE_VACCINES = VACCINE_DICT;
var ACTIVE_SERIES = ALLEN_SERIES;
var ACTIVE_FILTERS = [];
function normFilter(f, i) {
  const o = f || {};
  return {
    key: o.key || `f${i + 1}`,
    title: o.title != null && o.title !== "" ? o.title : o.text || "",
    desc: o.desc || ""
  };
}
var ACTIVE_GATES = { hwGoal: 20, pbGoal: 25, tradeGoal: 100, pfTarget: 2 };
var ACTIVE_LINKS = [
  { label: "\u{1F3C6} \u990A\u6210 SOP", path: "01_\u6211\u7684\u4EA4\u6613\u61B2\u6CD5\u8207SOP/3_\u9802\u7D1A\u4EA4\u6613\u54E1\u990A\u6210SOP.md" },
  { label: "\u{1F4D6} \u7D42\u6975\u5BE6\u6230\u653B\u7565", path: "Allen/\u4EA4\u6613\u502B_\u4E94\u5927\u5206\u5377/07_\u4EA4\u6613\u502B_\u7D42\u6975\u5BE6\u6230\u64CD\u4F5C\u653B\u7565.md" },
  { label: "\u{1F9E0} \u5FC3\u7406\u5B78\u7CBE\u83EF", path: "Allen/\u4EA4\u6613\u502B_\u4E94\u5927\u5206\u5377/08_\u4EA4\u6613\u502B_\u4EA4\u6613\u5FC3\u7406\u5B78(v4.0\u7CBE\u83EF).md" },
  { label: "\u{1F527} \u5BE6\u6230\u6392\u96F7 FAQ", path: "Allen/\u4EA4\u6613\u502B_\u4E94\u5927\u5206\u5377/09_\u4EA4\u6613\u502B_\u5BE6\u6230\u6392\u96F7FAQ(\u5B78\u54E1QNA\u8207\u76F4\u64AD\u7CBE\u83EF).md" },
  { label: "\u{1F4FA} \u76F4\u64AD\u89E3\u5256 MOC", path: "Allen/\u56DE\u653E\u300A\u76F4\u64AD\u4EA4\u6613\u300B+ \u300A\u4EA4\u6613\u89E3\u5256\u300B/MOC_AL_Live.md" },
  { label: "\u{1F5FA}\uFE0F Allen \u6C99\u76E4", path: "Allen/\u300AAllen \u4EA4\u6613\u502B\u30FB\u5168\u9AD4\u7CFB\u4F5C\u6230\u5730\u5716\u300B.canvas" },
  { label: "\u{1F4DA} JeaFx 90\u5802", path: "JeaFx/MOC_JeaFx_\u7E3D\u63A7\u53F0.md" },
  { label: "\u{1F5FA}\uFE0F JeaFx \u6C99\u76E4", path: "JeaFx/\u300AJeaFx \u7CFB\u7D71\u5730\u5716\u300B.canvas" },
  { label: "\u{1F4E6} JLaw \u4E8C\u968E\u6BB5\u5132\u5099", path: "JLaw/MOC_JL_TR.md" }
];
var DEFAULT_SIZER_SYMBOLS = [
  { symbol: "XAUUSD", label: "\u9EC3\u91D1", pipVal: 10, unitHint: "0.1$=1pip" },
  { symbol: "NSXUSD", label: "\u7D0D\u6307100", pipVal: 1, unitHint: "1\u9EDE=$1" },
  { symbol: "SPXUSD", label: "\u6A19\u666E500", pipVal: 1, unitHint: "1\u9EDE=$1" },
  { symbol: "EURUSD", label: "\u6B50\u7F8E", pipVal: 10, unitHint: "0.0001=1pip" },
  { symbol: "GBPUSD", label: "\u938A\u7F8E", pipVal: 10, unitHint: "0.0001=1pip" },
  { symbol: "USDJPY", label: "\u7F8E\u65E5", pipVal: 6.5, unitHint: "0.01=1pip" }
];
var ACTIVE_SIZER_SYMBOLS = DEFAULT_SIZER_SYMBOLS;
var DEFAULT_LEDGER_SYMBOLS = DEFAULT_SIZER_SYMBOLS.map((x) => x.symbol);
var ACTIVE_LEDGER_SYMBOLS = [...DEFAULT_LEDGER_SYMBOLS];
var DEFAULT_KILLZONES = [
  { name: "\u{1F30F} \u4E9E\u6D32\u76E4 Killzone", nyStart: "19:00", nyEnd: "23:00" },
  { name: "\u{1F1EC}\u{1F1E7} \u502B\u6566\u76E4 Killzone", nyStart: "01:00", nyEnd: "05:00" },
  { name: "\u{1F1FA}\u{1F1F8} \u7F8E\u80A1\u958B\u76E4 Killzone", nyStart: "09:30", nyEnd: "11:00" }
];
var ACTIVE_KILLZONES = DEFAULT_KILLZONES.map((x) => ({ ...x }));
var ACTIVE_DAY_CUTOFF_MODE = "ny17";
var ACTIVE_UI_TITLES = {};
var ACTIVE_CARD_LAYOUTS = {};
var ACTIVE_CUSTOM_MODULES = [];
function uiTitle(key, fallback) {
  const v = ACTIVE_UI_TITLES && typeof ACTIVE_UI_TITLES[key] === "string" ? ACTIVE_UI_TITLES[key].trim() : "";
  return v || fallback;
}
function getDayCutoffBadgeText() {
  if (ACTIVE_DAY_CUTOFF_MODE === "taipei") return "\u53F0\u5317\u81EA\u7136\u65E5 (00:00\uFF5CGMT+8)";
  const ny = getNyParts(/* @__PURE__ */ new Date());
  return `\u7D10\u7D04\u4EA4\u6613\u65E5 (NY 17:00\uFF5C${ny.tzName || "EST"})`;
}
var DEFAULT_CONFIG = {
  _\u8AAA\u660E: "\u6539\u9019\u500B\u6A94\u6848\u5C31\u80FD\u6539\u5DE5\u4F5C\u53F0\u5167\u5BB9\uFF1B\u5B58\u6A94\u5F8C\u5207\u63DB\u5206\u9801\u5373\u751F\u6548\u3002\u4E0D\u8981\u522A\u6389 key\uFF0C\u9663\u5217\u53EF\u589E\u6E1B\u9805\u76EE\u3002",
  constitution: CONSTITUTION_ITEMS,
  filters: ACTIVE_FILTERS,
  vaccines: VACCINE_DICT,
  gates: ACTIVE_GATES,
  series: ALLEN_SERIES,
  links: ACTIVE_LINKS,
  strategies: [],
  killzones: DEFAULT_KILLZONES,
  dayCutoffMode: "ny17",
  symbols: DEFAULT_SIZER_SYMBOLS,
  ledgerSymbols: DEFAULT_LEDGER_SYMBOLS,
  uiTitles: {},
  cardLayouts: {},
  customModules: []
};
function applyConfig(cfg) {
  const c = cfg || {};
  if (Array.isArray(c.constitution) && c.constitution.length) ACTIVE_CONSTITUTION = c.constitution;
  if (Array.isArray(c.filters)) ACTIVE_FILTERS = c.filters.map(normFilter);
  if (Array.isArray(c.vaccines) && c.vaccines.length) ACTIVE_VACCINES = c.vaccines;
  if (Array.isArray(c.series) && c.series.length) ACTIVE_SERIES = c.series;
  if (Array.isArray(c.links) && c.links.length) ACTIVE_LINKS = c.links;
  if (Array.isArray(c.strategies) && c.strategies.length) ACTIVE_STRATEGIES = c.strategies;
  if (c.diagrams && typeof c.diagrams === "object") applyDiagramsMap(c.diagrams);
  if (Array.isArray(c.symbols) && c.symbols.length) ACTIVE_SIZER_SYMBOLS = c.symbols;
  if (Array.isArray(c.ledgerSymbols)) {
    ACTIVE_LEDGER_SYMBOLS = c.ledgerSymbols.map((x) => String(x || "").trim().toUpperCase()).filter(Boolean);
  } else {
    ACTIVE_LEDGER_SYMBOLS = [...DEFAULT_LEDGER_SYMBOLS];
  }
  if (Array.isArray(c.killzones) && c.killzones.length) {
    ACTIVE_KILLZONES = c.killzones.map((x) => ({
      name: String(x.name || "").trim() || "\u{1F552} Killzone",
      nyStart: String(x.nyStart || "").trim(),
      nyEnd: String(x.nyEnd || "").trim()
    })).filter((x) => x.nyStart && x.nyEnd);
  } else {
    ACTIVE_KILLZONES = DEFAULT_KILLZONES.map((x) => ({ ...x }));
  }
  ACTIVE_DAY_CUTOFF_MODE = c.dayCutoffMode === "taipei" ? "taipei" : "ny17";
  ACTIVE_UI_TITLES = c.uiTitles && typeof c.uiTitles === "object" ? c.uiTitles : {};
  ACTIVE_CARD_LAYOUTS = c.cardLayouts && typeof c.cardLayouts === "object" ? c.cardLayouts : {};
  ACTIVE_CUSTOM_MODULES = Array.isArray(c.customModules) ? c.customModules : [];
  if (c.gates && typeof c.gates === "object") {
    ACTIVE_GATES = {
      hwGoal: Number(c.gates.hwGoal) || 20,
      pbGoal: Number(c.gates.pbGoal) || 25,
      tradeGoal: Number(c.gates.tradeGoal) || 100,
      pfTarget: Number(c.gates.pfTarget) || 2
    };
  }
}
function todayStr() {
  if (ACTIVE_DAY_CUTOFF_MODE === "ny17") {
    return getForexTradingDayKey(Math.floor(Date.now() / 1e3));
  }
  const d = /* @__PURE__ */ new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function formatTradeId(name, fallback = "") {
  const m = String(name || "").match(/(\d{2})_(\d{2})_(\d{2})_(\d{3})/);
  if (m) return `${m[1]}_${m[2]}_${m[3]}_${m[4]}`;
  return fallback || String(name || "");
}
function nowDateTimeStr() {
  const d = /* @__PURE__ */ new Date();
  return `${todayStr()} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}
function detectSessionLabel() {
  const nyParts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    hour: "2-digit",
    hourCycle: "h23"
  }).formatToParts(/* @__PURE__ */ new Date());
  const h = Number(nyParts.find((p) => p.type === "hour")?.value || 0);
  if (h >= 19 || h < 1) return "\u4E9E\u6D32\u76E4";
  if (h >= 1 && h < 8) return "\u502B\u6566\u76E4";
  return "\u7D10\u7D04\u76E4";
}
function calcHoldingStr(openStr, closeStr) {
  if (!openStr || !closeStr) return "-";
  const t1 = Date.parse(String(openStr).replace(" ", "T"));
  const t2 = Date.parse(String(closeStr).replace(" ", "T"));
  if (Number.isNaN(t1) || Number.isNaN(t2) || t2 < t1) return "-";
  const mins = Math.round((t2 - t1) / 6e4);
  if (mins < 60) return `${mins}m`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h < 24) return m > 0 ? `${h}h ${m}m` : `${h}h`;
  const d = Math.floor(h / 24);
  const remH = h % 24;
  return remH > 0 ? `${d}d ${remH}h` : `${d}d`;
}
function weekStartStr() {
  const base = todayStr();
  const [y, m, da] = base.split("-").map(Number);
  const d = new Date(Date.UTC(y, (m || 1) - 1, da || 1));
  const day = d.getUTCDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setUTCDate(d.getUTCDate() + diff);
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
}
function isCourseFile(file) {
  if (!file || file.extension !== "md") return false;
  if (EXCLUDED_COURSE_PARTS.some((x) => file.path.includes(x))) return false;
  if (file.name.startsWith("MOC") || file.name.startsWith("00_")) return false;
  return file.name.includes("\uFF08\u6574\u7406\uFF09") || file.name.includes("Lesson") || /^\d+/.test(file.name);
}
function calcTradeMetrics(list) {
  const n = list.length;
  if (!n) return { n: 0, winRate: 0, avgLossR: 0, avgWinR: 0, pf: 0, totalR: 0, netPnl: 0, compRate: 0 };
  let wins = 0, losses = 0, winR = 0, lossR = 0, totalR = 0, netPnl = 0, comp = 0;
  for (const t of list) {
    totalR += t.rVal;
    netPnl += t.netPnl;
    if (t.compliant) comp += 1;
    if (t.rVal > 0 || t.outcome.includes("WIN") || t.outcome.includes("\u76C8")) {
      wins += 1;
      winR += t.rVal;
    } else if (t.rVal < 0 || t.outcome.includes("LOSS") || t.outcome.includes("\u8667")) {
      losses += 1;
      lossR += t.rVal;
    }
  }
  const pf = Math.abs(lossR) > 0 ? winR / Math.abs(lossR) : winR > 0 ? 99.9 : 0;
  return {
    n,
    winRate: wins / n * 100,
    avgLossR: losses > 0 ? lossR / losses : 0,
    avgWinR: wins > 0 ? winR / wins : 0,
    pf,
    totalR,
    netPnl,
    compRate: comp / n * 100
  };
}
function classifyTrade(t) {
  if (t.isOpen) return "open";
  const oc = String(t.outcome || "").toUpperCase();
  if (oc.includes("LOSS") || oc.includes("\u8667") || t.rVal < 0) return "loss";
  if (t.rVal > 0 || oc.includes("WIN") || oc.includes("\u76C8")) return "win";
  return "be";
}
function groupMetrics(list, keyName) {
  const map = {};
  for (const t of list) {
    const k = t[keyName];
    if (!map[k]) map[k] = [];
    map[k].push(t);
  }
  return Object.entries(map).map(([key, arr]) => ({ [keyName]: key, ...calcTradeMetrics(arr) }));
}
var TradeEditModal = class extends import_obsidian8.Modal {
  constructor(app, trade, onSaved) {
    super(app);
    this.trade = trade;
    this.onSaved = onSaved;
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.className = "modal-content tos-trade-modal";
    if (this.modalEl) this.modalEl.classList.add("tos-modal-trade-wide");
    const hdr = contentEl.createDiv({ cls: "tos-editor-headbar" });
    hdr.createEl("h3", { text: `\u270F\uFE0F \u4EA4\u6613\u7D50\u7B97\u8207\u7DE8\u8F2F\uFF5C${this.trade.name}` });
    const netPreviewBadge = hdr.createSpan({ cls: "tos-badge neutral", text: "" });
    const scrollBody = contentEl.createDiv({ cls: "tos-trade-scroll" });
    const addField = (parent, label, el) => {
      const box = parent.createDiv({ cls: "tos-field" });
      box.createSpan({ text: label });
      box.appendChild(el);
      return el;
    };
    const sec1 = scrollBody.createDiv({ cls: "tos-ed-group" });
    sec1.createDiv({ cls: "tos-ed-group-title", text: "\u{1F4CB} \u57FA\u672C\u8207\u7B56\u7565\u8CC7\u8A0A" });
    const g1 = sec1.createDiv({ cls: "tos-trade-grid-3" });
    const symbolInp = addField(g1, "\u5546\u54C1 (Symbol)", document.createElement("input"));
    symbolInp.type = "text";
    symbolInp.value = this.trade.symbol === "-" ? "" : this.trade.symbol;
    const dirSel = addField(g1, "\u591A\u7A7A\u65B9\u5411", document.createElement("select"));
    for (const d of ["LONG", "SHORT", "\u7A7A"]) {
      const opt = dirSel.createEl("option", { value: d, text: d });
      const curDir = String(this.trade.direction || "").trim();
      if (curDir === d || curDir.toUpperCase() === d) opt.selected = true;
    }
    const outcomeSel = addField(g1, "\u4EA4\u6613\u7D50\u679C", document.createElement("select"));
    const curOcClass = classifyTrade(this.trade);
    for (const oc of ["\u6301\u5009\u4E2D \uFF08OPEN\uFF09", "\u76C8\u5229 \uFF08WIN\uFF09", "\u8667\u640D \uFF08LOSS\uFF09", "\u5E73\u4FDD \uFF08BE\uFF09"]) {
      const opt = outcomeSel.createEl("option", { value: oc, text: oc });
      if (this.trade.outcome === oc || curOcClass === "open" && oc.includes("OPEN") || curOcClass === "win" && oc.includes("WIN") || curOcClass === "loss" && oc.includes("LOSS") || curOcClass === "be" && oc.includes("BE")) {
        opt.selected = true;
      }
    }
    const dynSetups = [];
    for (const st of ACTIVE_STRATEGIES || []) {
      for (const sub of st.subSetups || []) {
        if (sub.ban) continue;
        const firstKey = Array.isArray(sub.keys) && sub.keys.length ? String(sub.keys[0]).trim() : "";
        if (firstKey && !dynSetups.includes(firstKey)) dynSetups.push(firstKey);
      }
      const defS = String(st.defaultSetup || "").trim();
      if (defS && !dynSetups.includes(defS)) dynSetups.push(defS);
    }
    const setupOptions = dynSetups.length ? dynSetups : [
      "\u52D5\u80FD\u56DE\u6D41 1",
      "\u52D5\u80FD\u56DE\u6D41 2",
      "\u52D5\u80FD\u56DE\u6D41 3",
      "\u52D5\u80FD\u58D3\u7E2E-\u5167\u7E2E\u76F4\u7834",
      "\u52D5\u80FD\u58D3\u7E2E-\u5916\u5074\u4E8C\u6B21",
      "\u52D5\u80FD\u58D3\u7E2E-\u5047\u7834\u53CD\u8F49",
      "\u52D5\u80FD\u58D3\u7E2E-\u9006\u5927\u6846\u77ED\u6253",
      "\u52D5\u80FD\u58D3\u7E2E\u7834\u4F4D",
      "\u6D41\u52D5\u6027\uFF08\u516D\u5927\u5F62\u614B\uFF09",
      "\u6D41\u52D5\u6027\uFF08\u771F\u7834\u4F4D\uFF09",
      "\u6D41\u52D5\u6027\uFF081H \u7D93\u5178 K\uFF09",
      "\u6D41\u52D5\u6027\uFF08EMA \u52A0\u5009\uFF09"
    ];
    const curSetup = this.trade.setup && this.trade.setup !== "-" ? String(this.trade.setup) : "";
    if (curSetup && !setupOptions.includes(curSetup)) setupOptions.push(curSetup);
    const setupSel = addField(g1, "\u7B56\u7565 Setup", document.createElement("select"));
    for (const sOpt of setupOptions) {
      const opt = setupSel.createEl("option", { value: sOpt, text: sOpt });
      if (curSetup === sOpt) opt.selected = true;
    }
    const gradeSel = addField(g1, "\u4EA4\u6613\u8A55\u7D1A", document.createElement("select"));
    for (const g of ["A+", "A", "B", "C", "D", "E", "\u672A\u8A55\u7D1A"]) {
      const opt = gradeSel.createEl("option", { value: g === "\u672A\u8A55\u7D1A" ? "" : g, text: g });
      if ((this.trade.grade || "\u672A\u8A55\u7D1A") === g) opt.selected = true;
    }
    const lotInp = addField(g1, "\u624B\u6578 (Lot Size)", document.createElement("input"));
    lotInp.type = "number";
    lotInp.step = "any";
    lotInp.value = String(this.trade.lots === "-" ? 0 : this.trade.lots);
    const sec2 = scrollBody.createDiv({ cls: "tos-ed-group" });
    const sec2Head = sec2.createDiv({ cls: "tos-ed-group-head" });
    sec2Head.createDiv({ cls: "tos-ed-group-title", text: "\u{1F3AF} \u50F9\u4F4D\u8ECC\u8DE1" });
    const obsPreviewBadge = sec2Head.createSpan({ cls: "tos-badge neutral" });
    const g2 = sec2.createDiv({ cls: "tos-trade-grid-4" });
    const entryInp = addField(g2, "\u9032\u5834\u50F9 (Entry)", document.createElement("input"));
    entryInp.type = "number";
    entryInp.step = "any";
    entryInp.value = String(this.trade.entryPrice || 0);
    const exitInp = addField(g2, "\u51FA\u5834\u50F9 (Exit)", document.createElement("input"));
    exitInp.type = "number";
    exitInp.step = "any";
    exitInp.value = String(this.trade.exitPrice || 0);
    const slInp = addField(g2, "\u6B62\u640D (SL)", document.createElement("input"));
    slInp.type = "number";
    slInp.step = "any";
    slInp.value = String(this.trade.sl || 0);
    const tpInp = addField(g2, "\u6B62\u76C8 (TP)", document.createElement("input"));
    tpInp.type = "number";
    tpInp.step = "any";
    tpInp.value = String(this.trade.tp || 0);
    const obsInp = addField(g2, "\u524D\u65B9\u963B\u529B / \u652F\u6490\u50F9\u4F4D", document.createElement("input"));
    obsInp.type = "number";
    obsInp.step = "any";
    obsInp.placeholder = "\u4F8B\uFF1A\u524D\u9AD8\u4F4E\u6216 Pivot \u50F9\uFF08\u9078\u586B\uFF09";
    obsInp.value = this.trade.obstacle ? String(this.trade.obstacle) : "";
    const updateObsPreview = () => {
      const en = Number(entryInp.value) || 0;
      const sl = Number(slInp.value) || 0;
      const ob = Number(obsInp.value) || 0;
      const riskDist = Math.abs(en - sl);
      if (en > 0 && riskDist > 0 && ob > 0) {
        const obsR = Math.abs(ob - en) / riskDist;
        obsPreviewBadge.textContent = obsR >= 1.2 ? `\u2705 \u8DDD\u969C\u7919 ${obsR.toFixed(2)}R\uFF08\u5920\u7A7A\u9593\u63A8 BE\uFF09` : `\u26A0\uFE0F \u8DDD\u969C\u7919\u50C5 ${obsR.toFixed(2)}R\uFF08\u672A\u9054 1.2R\uFF0C\u5C0F\u5FC3\u649E\u7246\uFF09`;
        obsPreviewBadge.className = `tos-badge ${obsR >= 1.2 ? "ok" : "warn"}`;
      } else {
        obsPreviewBadge.textContent = "\u586B\u524D\u65B9\u963B\u529B/\u652F\u6490\u50F9\uFF0C\u78BA\u8A8D\u5920\u4E0D\u5920\u7A7A\u9593\u63A8 BE";
        obsPreviewBadge.className = "tos-badge neutral";
      }
    };
    updateObsPreview();
    entryInp.addEventListener("input", updateObsPreview);
    slInp.addEventListener("input", updateObsPreview);
    obsInp.addEventListener("input", updateObsPreview);
    const sec3 = scrollBody.createDiv({ cls: "tos-ed-group" });
    sec3.createDiv({ cls: "tos-ed-group-title", text: "\u{1F4B0} \u7D50\u7B97\u7E3E\u6548" });
    const g3 = sec3.createDiv({ cls: "tos-trade-grid-4" });
    const usdInp = addField(g3, "\u7372\u5229\u91D1\u984D (USD)", document.createElement("input"));
    usdInp.type = "number";
    usdInp.step = "any";
    usdInp.value = String(this.trade.retUsd || 0);
    const feesInp = addField(g3, "\u624B\u7E8C\u8CBB (Fees)", document.createElement("input"));
    feesInp.type = "number";
    feesInp.step = "any";
    feesInp.value = String(this.trade.fees || 0);
    const rInp = addField(g3, "R \u500D\u6578", document.createElement("input"));
    rInp.type = "number";
    rInp.step = "0.01";
    rInp.value = String(this.trade.rVal || 0);
    const balInp = addField(g3, "\u5E33\u6236\u9918\u984D", document.createElement("input"));
    balInp.type = "number";
    balInp.step = "any";
    balInp.value = String(this.trade.balance || 1e4);
    const updateNetPreview = () => {
      const net = (Number(usdInp.value) || 0) - (Number(feesInp.value) || 0);
      const rV = Number(rInp.value) || 0;
      netPreviewBadge.textContent = `\u6DE8\u76C8\u8667 ${net === 0 ? "" : net > 0 ? "+" : "-"}$${Math.abs(net).toFixed(2)} \uFF5C ${rV >= 0 ? "+" : ""}${rV.toFixed(2)}R`;
      netPreviewBadge.className = `tos-badge ${net > 0 ? "good" : net < 0 ? "bad" : "neutral"}`;
    };
    usdInp.oninput = updateNetPreview;
    feesInp.oninput = updateNetPreview;
    rInp.oninput = updateNetPreview;
    updateNetPreview();
    const sec4 = scrollBody.createDiv({ cls: "tos-ed-group" });
    sec4.createDiv({ cls: "tos-ed-group-title", text: "\u{1F6E1}\uFE0F \u57F7\u884C\u7D00\u5F8B\u8207\u6AA2\u8A0E" });
    const flagsRow = sec4.createDiv({ cls: "tos-row tos-modal-flags" });
    const makeFlag = (label, checked) => {
      const lbl = flagsRow.createEl("label", { cls: "tos-check" });
      const cb = lbl.createEl("input", { type: "checkbox" });
      cb.checked = checked;
      lbl.createSpan({ text: label });
      return { cb, lbl };
    };
    const cbBe = makeFlag("BE \u4FDD\u672C", this.trade.be).cb;
    const cbHalf = makeFlag("-0.5R \u780D\u534A", this.trade.halfRisk).cb;
    const cb2k = makeFlag("2K \u64A4\u55AE", Boolean(this.trade.cancel2k)).cb;
    const cbOvernight = makeFlag("\u904E\u591C\u6E1B\u534A", Boolean(this.trade.overnightHalf)).cb;
    const compFlag = makeFlag("\u884C\u70BA\u5408\u898F", this.trade.compliant);
    const cbComp = compFlag.cb;
    this.app.vault.read(this.trade.file).then((bodyText) => {
      const m2k = bodyText.match(/^- (\[[xX ]\]|✅|⬜) \*\*2K 撤單\*\*/m);
      if (m2k) cb2k.checked = m2k[1].toLowerCase().includes("x") || m2k[1] === "\u2705";
      const mOv = bodyText.match(/^- (\[[xX ]\]|✅|⬜) \*\*過夜減半\*\*/m);
      if (mOv) cbOvernight.checked = mOv[1].toLowerCase().includes("x") || mOv[1] === "\u2705";
      const mHalf = bodyText.match(/^- (\[[xX ]\]|✅|⬜) \*\*減半 `-0\.5R`\*\*/m);
      if (mHalf && (mHalf[1].toLowerCase().includes("x") || mHalf[1] === "\u2705")) cbHalf.checked = true;
      const mBe = bodyText.match(/^- (\[[xX ]\]|✅|⬜) \*\*推平保 `BE`\*\*/m);
      if (mBe && (mBe[1].toLowerCase().includes("x") || mBe[1] === "\u2705")) cbBe.checked = true;
      const pickSec2 = (label) => {
        const esc = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const m = bodyText.match(new RegExp(`^(?:- |\\d+\\. )\\*\\*${esc}\\*\\*\uFF1A(.*)$`, "m"));
        return m ? m[1].trim() : "";
      };
      edD1.value = pickSec2("D1 \u504F\u5411");
      edH4.value = pickSec2("4H / 1H \u7D50\u69CB\u8207 EMA 50");
      edM5.value = pickSec2("5M / 1H \u5165\u5834\u89F8\u767C\u9EDE");
      edDev1.value = pickSec2("\u6700\u5927\u6F5B\u5728\u76F2\u9EDE 1");
      edDev2.value = pickSec2("\u6700\u5927\u6F5B\u5728\u76F2\u9EDE 2");
      edDef.value = pickSec2("\u9632\u79A6\u5C0D\u7B56");
      sec2Loaded = true;
    }).catch(() => {
    });
    const vacWrap = sec4.createDiv({ cls: "tos-field" });
    vacWrap.createSpan({ text: "\u{1F489} \u9055\u7D00\u75AB\u82D7\u6A19\u7C64\uFF08\u52FE\u9078\u5373\u9396\u5B9A\u70BA\u9055\u7D00\uFF0C\u8A08\u5165\u932F\u984C\u6B21\u6578\uFF09" });
    const vacRow = vacWrap.createDiv({ cls: "tos-trade-vac-grid" });
    const existingErr = new Set(this.trade.errTags || []);
    const vacChecks = ACTIVE_VACCINES.map((v) => {
      const lbl = vacRow.createEl("label", { cls: "tos-check tos-vac-pill" });
      lbl.title = `${v.def}
\u8655\u65B9\uFF1A${v.rx}`;
      const cb = lbl.createEl("input", { type: "checkbox" });
      cb.checked = existingErr.has(v.tag);
      lbl.classList.toggle("is-bad-picked", cb.checked);
      lbl.createSpan({ text: v.tag });
      return { tag: v.tag.replace(/^#/, ""), cb, lbl };
    });
    const syncCompLock = (fromUser = false) => {
      const hasErr = vacChecks.some((x) => x.cb.checked);
      for (const x of vacChecks) x.lbl.classList.toggle("is-bad-picked", x.cb.checked);
      if (hasErr) {
        cbComp.checked = false;
        cbComp.disabled = true;
        compFlag.lbl.classList.add("tos-is-locked");
      } else {
        cbComp.disabled = false;
        if (fromUser) cbComp.checked = true;
        compFlag.lbl.classList.remove("tos-is-locked");
      }
    };
    for (const x of vacChecks) x.cb.onchange = () => syncCompLock(true);
    syncCompLock(false);
    const notesWrap = sec4.createDiv({ cls: "tos-field" });
    notesWrap.createSpan({ text: "\u{1F4DD} \u6AA2\u8A0E\u5099\u8A3B (Notes)" });
    const notesInp = notesWrap.createEl("textarea");
    notesInp.rows = 3;
    notesInp.placeholder = "\u8F38\u5165\u6AA2\u8A0E\u5099\u8A3B\uFF08\u5132\u5B58\u6642\u81EA\u52D5\u52A0\u4E0A \u{1F489} \u524D\u7DB4\uFF09";
    notesInp.value = this.trade.notes || "";
    const secLogic = scrollBody.createEl("details", { cls: "tos-ed-group" });
    const secLogicSum = secLogic.createEl("summary", { cls: "tos-ed-group-head", attr: { style: "cursor:pointer;list-style:none;" } });
    secLogicSum.createDiv({ cls: "tos-ed-group-title", text: "\u{1F4DD} 2\uFE0F\u20E3 \u9032\u5834\u908F\u8F2F\uFF06\u98A8\u96AA\u76F2\u9EDE\uFF08\u5C55\u958B\u53EF\u7DE8\u8F2F\uFF09" });
    const logicGrid = secLogic.createDiv({ cls: "tos-trade-grid-2", attr: { style: "margin-top:8px;" } });
    const edD1 = addField(logicGrid, "D1 \u504F\u5411", document.createElement("input"));
    edD1.type = "text";
    const edH4 = addField(logicGrid, "4H / 1H \u7D50\u69CB\u8207 EMA 50", document.createElement("input"));
    edH4.type = "text";
    const edM5 = addField(logicGrid, "5M / 1H \u5165\u5834\u89F8\u767C\u9EDE", document.createElement("input"));
    edM5.type = "text";
    const edDev1 = addField(logicGrid, "\u6700\u5927\u6F5B\u5728\u76F2\u9EDE 1", document.createElement("input"));
    edDev1.type = "text";
    const edDev2 = addField(logicGrid, "\u6700\u5927\u6F5B\u5728\u76F2\u9EDE 2", document.createElement("input"));
    edDev2.type = "text";
    const edDef = addField(logicGrid, "\u9632\u79A6\u5C0D\u7B56", document.createElement("input"));
    edDef.type = "text";
    let sec2Loaded = false;
    const btns = contentEl.createDiv({ cls: "tos-editor-foot tos-editor-foot-split" });
    const btnsLeft = btns.createDiv({ cls: "tos-row" });
    const pasteShotBtn = btnsLeft.createEl("button", { cls: "tos-ext-btn", text: "\u{1F4CB} \u8CBC\u4E0A\u622A\u5716" });
    pasteShotBtn.title = "\u5F9E\u526A\u8CBC\u7C3F\u8CBC\u4E0A\u5716\u7247\u4E26\u81EA\u52D5\u5D4C\u5165\u6B64\u4EA4\u6613\u7B46\u8A18\uFF08\u4E5F\u53EF\u5728\u8996\u7A97\u5167\u76F4\u63A5 Ctrl+V\uFF09";
    const handleShotBlob = async (blob) => {
      if (!blob) return false;
      pasteShotBtn.disabled = true;
      pasteShotBtn.textContent = "\u23F3 \u5BEB\u5165\u4E2D...";
      try {
        const mime = blob.type || "image/png";
        const ext = mime.includes("jpeg") || mime.includes("jpg") ? "jpg" : mime.includes("webp") ? "webp" : "png";
        const fname = `${this.trade.name}_shot_${Date.now().toString().slice(-4)}.${ext}`;
        const buf = await blob.arrayBuffer();
        const targetPath = this.app.fileManager?.getAvailablePathForAttachment
          ? await this.app.fileManager.getAvailablePathForAttachment(fname, this.trade.file.path)
          : fname;
        await this.app.vault.createBinary(targetPath, buf);
        const linkName = targetPath.split("/").pop() || fname;
        await this.app.vault.append(this.trade.file, `\n![[${linkName}]]\n`);
        pasteShotBtn.textContent = "\u2705 \u5DF2\u8CBC\u5165\u622A\u5716";
        new import_obsidian8.Notice(`\u{1F4F8} \u5DF2\u5C07\u622A\u5716\u5BEB\u5165\u7B46\u8A18\uFF1A${linkName}`);
        return true;
      } catch (e) {
        pasteShotBtn.textContent = "\u{1F4CB} \u8CBC\u4E0A\u622A\u5716";
        new import_obsidian8.Notice(`\u274C \u8CBC\u5716\u5931\u6557\uFF1A${e?.message || e}`);
        return false;
      } finally {
        pasteShotBtn.disabled = false;
      }
    };
    pasteShotBtn.onclick = async () => {
      try {
        if (!navigator.clipboard?.read) {
          new import_obsidian8.Notice("\u8ACB\u76F4\u63A5\u5728\u6B64\u8996\u7A97\u6309 Ctrl+V \u8CBC\u4E0A\u526A\u8CBC\u7C3F\u5716\u7247\uFF01");
          return;
        }
        const items = await navigator.clipboard.read();
        for (const it of items) {
          const imgType = it.types.find((t) => t.startsWith("image/"));
          if (imgType) {
            await handleShotBlob(await it.getType(imgType));
            return;
          }
        }
        new import_obsidian8.Notice("\u526A\u8CBC\u7C3F\u4E2D\u6C92\u6709\u5716\u7247\uFF0C\u8ACB\u5148\u622A\u5716\u5F8C\u518D\u8CBC\u4E0A");
      } catch {
        new import_obsidian8.Notice("\u8ACB\u76F4\u63A5\u5728\u6B64\u8996\u7A97\u6309 Ctrl+V \u8CBC\u4E0A\u526A\u8CBC\u7C3F\u5716\u7247\uFF01");
      }
    };
    contentEl.addEventListener("paste", (ev) => {
      const files = ev.clipboardData?.files;
      if (!files || !files.length) return;
      const imgFile = Array.from(files).find((f) => f.type?.startsWith("image/"));
      if (imgFile) {
        ev.preventDefault();
        void handleShotBlob(imgFile);
      }
    });
    const openRawBtn = btnsLeft.createEl("button", { cls: "tos-ext-btn", text: "\u{1F4C4} \u6253\u958B\u539F\u6A94" });
    openRawBtn.onclick = async () => {
      this.close();
      const leaf = this.app.workspace.getLeaf("tab");
      await leaf.openFile(this.trade.file);
    };
    const btnsRight = btns.createDiv({ cls: "tos-row" });
    const cancelBtn = btnsRight.createEl("button", { text: "\u53D6\u6D88" });
    cancelBtn.onclick = () => this.close();
    const saveBtn = btnsRight.createEl("button", { cls: "tos-btn-lesson", text: "\u{1F4BE} \u5BEB\u56DE\u7B46\u8A18" });
    saveBtn.onclick = async () => {
      try {
        const oc = outcomeSel.value;
        const isNowOpen = oc.includes("OPEN");
        const retUsd = Number(usdInp.value) || 0;
        const fees = Number(feesInp.value) || 0;
        const rVal = Number(rInp.value) || 0;
        const bal = Number(balInp.value) || 0;
        await this.app.fileManager.processFrontMatter(this.trade.file, (fm) => {
          fm.status = isNowOpen ? "open" : "closed";
          if (symbolInp.value.trim()) fm["\u5546\u54C1_Symbol"] = symbolInp.value.trim().toUpperCase();
          fm["\u591A\u7A7A_Direction"] = dirSel.value;
          fm["\u4EA4\u6613\u7D50\u679C_Outcome"] = oc;
          fm["\u4EA4\u6613\u8A55\u7D1A_Grade"] = gradeSel.value;
          if (setupSel.value) fm["\u4EA4\u6613\u7B56\u7565_Setup"] = setupSel.value;
          fm["Lot_Size"] = Number(lotInp.value) || 0;
          fm["\u9032\u5834\u50F9_Entry_Price"] = Number(entryInp.value) || 0;
          fm["Planned_SL"] = Number(slInp.value) || 0;
          fm["Planned_TP"] = Number(tpInp.value) || 0;
          fm["\u524D\u65B9\u969C\u7919_Obstacle"] = Number(obsInp.value) || 0;
          fm["\u51FA\u5834\u50F9_Exit_Price"] = Number(exitInp.value) || 0;
          fm["\u7372\u5229\u91D1\u984D_Return_USD"] = retUsd;
          fm["\u624B\u7E8C\u8CBB_Fees"] = fees;
          fm["\u6DE8\u76C8\u8667_Net_PNL"] = Number((retUsd - fees).toFixed(2));
          fm["R\u500D\u6578_R_Multiple"] = rVal;
          fm["\u5E33\u6236\u9918\u984D_Account_Balance"] = bal;
          if (bal > 0) fm["\u5831\u916C\u7387_Return_Pct"] = Number((retUsd / bal * 100).toFixed(2));
          const pickedErr = vacChecks.filter((x) => x.cb.checked).map((x) => x.tag);
          fm["\u5E73\u50F9\u4FDD\u8B77_BE"] = cbBe.checked;
          fm["\u98A8\u96AA\u780D\u534A_Half_Risk"] = cbHalf.checked;
          fm["2K\u64A4\u55AE_2K_Cancel"] = cb2k.checked;
          fm["\u904E\u591C\u6E1B\u534A_Overnight_Half"] = cbOvernight.checked;
          fm["\u884C\u70BA\u5408\u898F_Compliant"] = pickedErr.length > 0 ? false : cbComp.checked;
          const rawNotes = notesInp.value.trim();
          const cleanNotes = rawNotes.replace(/^(?:📌|💊|💉)\s*/, "");
          fm["Notes_\u5099\u8A3B"] = cleanNotes ? `\u{1F489} ${cleanNotes}` : "";
          const baseTags = Array.isArray(fm.tags) ? fm.tags.filter((t) => !String(t).includes("\u932F_")) : [];
          fm.tags = [.../* @__PURE__ */ new Set([...baseTags, ...pickedErr])];
          if (!isNowOpen && !fm["\u5E73\u5009\u6642\u9593_Closing_Trade"]) {
            fm["\u5E73\u5009\u6642\u9593_Closing_Trade"] = nowDateTimeStr();
          }
          if (!isNowOpen && fm["\u958B\u5009\u6642\u9593_Open_Trade"] && fm["\u5E73\u5009\u6642\u9593_Closing_Trade"]) {
            fm["\u6301\u5009\u6642\u9593_Holding_Time"] = calcHoldingStr(fm["\u958B\u5009\u6642\u9593_Open_Trade"], fm["\u5E73\u5009\u6642\u9593_Closing_Trade"]);
          }
        });
        await this.app.vault.process(this.trade.file, (text) => {
          let out = text;
          const setSec2Line = (prefix, label, val) => {
            const esc = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            const re = new RegExp(`^(${prefix}\\*\\*${esc}\\*\\*\uFF1A).*$`, "m");
            if (re.test(out)) {
              out = out.replace(re, `$1${val ? " " + val.trim() : ""}`);
            }
          };
          const newSl = Number(slInp.value) || 0;
          const newTp = Number(tpInp.value) || 0;
          const newObs = Number(obsInp.value) || 0;
          if (newTp > 0 || newSl > 0) {
            const tpSlTxt = `TP ${newTp}${newObs > 0 ? `\uFF08\u969C\u7919 ${newObs} \u524D\uFF09` : ""} \uFF0F SL ${newSl}`;
            setSec2Line("- ", "\u6B62\u76C8\uFF0F\u6B62\u640D\u4F9D\u64DA", tpSlTxt);
          }
          if (sec2Loaded) {
            setSec2Line("- ", "D1 \u504F\u5411", edD1.value);
            setSec2Line("- ", "4H / 1H \u7D50\u69CB\u8207 EMA 50", edH4.value);
            setSec2Line("- ", "5M / 1H \u5165\u5834\u89F8\u767C\u9EDE", edM5.value);
            setSec2Line("1\\. ", "\u6700\u5927\u6F5B\u5728\u76F2\u9EDE 1", edDev1.value);
            setSec2Line("2\\. ", "\u6700\u5927\u6F5B\u5728\u76F2\u9EDE 2", edDev2.value);
            setSec2Line("3\\. ", "\u9632\u79A6\u5C0D\u7B56", edDef.value);
          }
          const mark2k = cb2k.checked ? "[x]" : "[ ]";
          const markHalf = cbHalf.checked ? "[x]" : "[ ]";
          const markBe = cbBe.checked ? "[x]" : "[ ]";
          const markOv = cbOvernight.checked ? "[x]" : "[ ]";
          out = out.replace(/^- (?:\[[xX ]\]|✅|⬜) (\*\*2K 撤單\*\*)/m, `- ${mark2k} $1`);
          out = out.replace(/^- (?:\[[xX ]\]|✅|⬜) (\*\*減半 `-0\.5R`\*\*)/m, `- ${markHalf} $1`);
          out = out.replace(/^- (?:\[[xX ]\]|✅|⬜) (\*\*推平保 `BE`\*\*)/m, `- ${markBe} $1`);
          out = out.replace(/^- (?:\[[xX ]\]|✅|⬜) (\*\*過夜減半\*\*)/m, `- ${markOv} $1`);
          const pickedErr = vacChecks.filter((x) => x.cb.checked).map((x) => `#${x.tag}`);
          const outcomeText = [
            oc,
            gradeSel.value ? `\u8A55\u7D1A ${gradeSel.value}` : "",
            pickedErr.length ? pickedErr.join(" ") : ""
          ].filter(Boolean).join(" \uFF5C ");
          out = out.replace(/^(- \*\*出場方式／評級\*\*：).*$/m, `$1 ${outcomeText}`);
          const cleanNotes = notesInp.value.trim().replace(/^(?:📌|💊|💉)\s*/, "");
          if (cleanNotes) {
            out = out.replace(/^(- \*\*最核心 1 句教訓\*\*：).*$/m, `$1 ${cleanNotes}`);
          }
          return out;
        });
        await new Promise((resolve) => {
          let settled = false;
          const finish = () => {
            if (settled) return;
            settled = true;
            this.app.metadataCache.offref(ref);
            resolve();
          };
          const ref = this.app.metadataCache.on("changed", (f) => {
            if (f && f.path === this.trade.file.path) finish();
          });
          window.setTimeout(finish, 300);
        });
        new import_obsidian8.Notice(`\u2705 \u5DF2\u66F4\u65B0\u4EA4\u6613\uFF1A${this.trade.name}`);
        this.close();
        await this.onSaved();
      } catch (err) {
        console.error(err);
        new import_obsidian8.Notice(`\u274C \u5BEB\u5165\u5931\u6557\uFF1A${err?.message || err}`);
      }
    };
  }
};
function getPlaybookGuardInfo(stratId) {
  const pbMap = { reversion: "rev_new1", squeeze: "sq_main", v7: "liq_main" };
  const pbId = pbMap[stratId];
  if (!pbId) return null;
  const pb = buildLiveStepperPlaybooks().find((p) => p.id === pbId);
  if (!pb) return null;
  const st0 = pb.stages?.[0];
  const st1 = pb.stages?.[1];
  const vetoes = [];
  for (const st of [st0, st1]) {
    if (!st) continue;
    for (const d of (st.diagrams || [])) {
      const spec = resolveDiagramSpec({ diagramKey: d.id });
      const cap = String(spec?.caption || "");
      const m = cap.match(/禁\s*[:：]\s*([^\n|]+)/);
      if (m && m[1] && !vetoes.includes(m[1].trim())) {
        vetoes.push(m[1].trim());
        if (vetoes.length >= 2) break;
      }
    }
    if (vetoes.length >= 2) break;
  }
  return {
    title: pb.tabLabel || stratId,
    headline: st1?.headline || st0?.headline || "",
    vetoes
  };
}

var PreTradeCreateModal = class extends import_obsidian8.Modal {
  constructor(app, preset, onConfirm) {
    super(app);
    this.preset = preset;
    this.onConfirm = onConfirm;
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.className = "modal-content tos-trade-modal";
    if (this.modalEl) this.modalEl.classList.add("tos-modal-trade-wide");
    const hdr = contentEl.createDiv({ cls: "tos-editor-headbar" });
    hdr.createEl("h3", { text: `\u{1F9FE} \u5EFA\u7ACB\u4EA4\u6613\u5361\u524D\u78BA\u8A8D\uFF5C${this.preset.symbol}` });
    hdr.createSpan({ cls: "tos-badge ok", text: `\u{1F7E2} \u9598\u9580 ${this.preset.gateLabel} \u5DF2\u901A\u904E` });
    const scrollBody = contentEl.createDiv({ cls: "tos-trade-scroll" });
    const addField = (parent, label, el) => {
      const box = parent.createDiv({ cls: "tos-field" });
      box.createSpan({ text: label });
      box.appendChild(el);
      return el;
    };
    const autoSec = scrollBody.createDiv({ cls: "tos-ed-group" });
    autoSec.createDiv({ cls: "tos-ed-group-title", text: "\u26A1 \u7CFB\u7D71\u81EA\u52D5\u5E36\u5165\uFF08\u4F86\u81EA\u9598\u9580\u8207\u624B\u6578\u8A66\u7B97\uFF09" });
    const autoInfo = autoSec.createDiv({ cls: `tos-alert-box ${this.preset.isBreakerWarn ? "warn" : "ok"}` });
    const riskTxt = this.preset.isBreakerWarn && Number(this.preset.riskPct) > 0.5 ? `風險 ${this.preset.riskPct}%（建議減半 ≤0.5%）` : `風險 ${this.preset.riskPct}%`;
    autoInfo.textContent = `\u5546\u54C1\uFF1A${this.preset.symbol} \uFF5C \u7B56\u7565\uFF1A${this.preset.setup} \uFF5C \u624B\u6578\uFF1A${this.preset.lots} \u624B\uFF08${riskTxt} / \u9918\u984D $${this.preset.balance} / \u6B62\u640D\u8DDD\u96E2 ${this.preset.slPips} \u9EDE\uFF09`;
    if (this.preset.isBreakerWarn) {
      hdr.createSpan({ cls: "tos-badge bad", text: "🚨 熔斷警戒中" });
    }
    if (this.preset.guardInfo && (this.preset.guardInfo.headline || this.preset.guardInfo.vetoes?.length)) {
      const guardCard = scrollBody.createDiv({ cls: "tos-pretrade-guard" });
      guardCard.createDiv({
        cls: "tos-pretrade-guard-title",
        text: `🛡️ ${this.preset.guardInfo.title}｜開單前核心禁區（同步自實戰拆解 SSOT）`
      });
      if (this.preset.guardInfo.headline) {
        const hl = guardCard.createDiv({ cls: "tos-pretrade-guard-hl" });
        appendVetoText(hl, this.preset.guardInfo.headline);
      }
      for (const v of this.preset.guardInfo.vetoes || []) {
        const vRow = guardCard.createDiv({ cls: "tos-pretrade-guard-veto" });
        vRow.createSpan({ cls: "tos-pretrade-guard-dot", text: "⛔ " });
        const vSpan = vRow.createSpan();
        appendVetoText(vSpan, v);
      }
    }
    const sec1 = scrollBody.createDiv({ cls: "tos-ed-group" });
    sec1.createDiv({ cls: "tos-ed-group-title", text: "\u{1F9ED} \u65B9\u5411\u8207\u50F9\u4F4D\u8ECC\u8DE1\uFF08\u5FC5\u586B\uFF09" });
    const g1 = sec1.createDiv({ cls: "tos-trade-grid-2" });
    const dirSel = addField(g1, "\u591A\u7A7A\u65B9\u5411", document.createElement("select"));
    for (const d of ["LONG", "SHORT"]) {
      dirSel.createEl("option", { value: d, text: d === "LONG" ? "LONG\uFF08\u505A\u591A\uFF09" : "SHORT\uFF08\u505A\u7A7A\uFF09" });
    }
    const orderSel = addField(g1, "\u8A02\u55AE\u985E\u578B", document.createElement("select"));
    for (const o of ["\u9650\u50F9\u55AE \uFF08Limit Order\uFF09", "\u5E02\u50F9\u55AE \uFF08Market Order\uFF09"]) {
      orderSel.createEl("option", { value: o, text: o });
    }
    const headRow = sec1.createDiv({ cls: "tos-ed-group-head", attr: { style: "margin-top:10px;" } });
    const rrBadge = headRow.createSpan({ cls: "tos-badge neutral", text: "R:R \u8A66\u7B97\u4E2D" });
    const obsBadge = headRow.createSpan({ cls: "tos-badge neutral", text: "\u4FDD\u672C\u7A7A\u9593\u8A66\u7B97\u4E2D" });
    const g2 = sec1.createDiv({ cls: "tos-trade-grid-4" });
    const entryInp = addField(g2, "\u9032\u5834\u50F9 (Entry)", document.createElement("input"));
    entryInp.type = "number";
    entryInp.step = "any";
    entryInp.value = this.preset.livePrice > 0 ? String(this.preset.livePrice) : "";
    entryInp.placeholder = "\u8F38\u5165\u9032\u5834\u50F9";
    const slInp = addField(g2, "\u6B62\u640D (SL)", document.createElement("input"));
    slInp.type = "number";
    slInp.step = "any";
    slInp.placeholder = "\u8F38\u5165\u6B62\u640D\u50F9";
    const tpInp = addField(g2, "\u6B62\u76C8 (TP)", document.createElement("input"));
    tpInp.type = "number";
    tpInp.step = "any";
    tpInp.placeholder = "\u8F38\u5165\u6B62\u76C8\u50F9";
    const obsInp = addField(g2, "\u524D\u65B9\u963B\u529B / \u652F\u6490\u50F9\u4F4D", document.createElement("input"));
    obsInp.type = "number";
    obsInp.step = "any";
    obsInp.placeholder = "\u4F8B\uFF1A\u524D\u9AD8\u4F4E\u6216 Pivot \u50F9\uFF08\u9078\u586B\uFF09";
    const pipStep = this.preset.pipStep || 0.1;
    const dec = this.preset.dec ?? 2;
    const autoFillSlTp = () => {
      const en = Number(entryInp.value) || 0;
      const pips = Number(this.preset.slPips) || 0;
      if (en > 0 && pips > 0) {
        const dist = pips * pipStep;
        const isLong = dirSel.value === "LONG";
        slInp.value = (isLong ? en - dist : en + dist).toFixed(dec);
        tpInp.value = (isLong ? en + dist * 3 : en - dist * 3).toFixed(dec);
      }
      updatePriceChecks();
    };
    const updatePriceChecks = () => {
      const en = Number(entryInp.value) || 0;
      const sl = Number(slInp.value) || 0;
      const tp = Number(tpInp.value) || 0;
      const ob = Number(obsInp.value) || 0;
      const riskDist = Math.abs(en - sl);
      if (en > 0 && riskDist > 0 && tp > 0) {
        const rr = Math.abs(tp - en) / riskDist;
        rrBadge.textContent = rr >= 3 ? `\u2705 \u76C8\u8667\u6BD4 ${rr.toFixed(2)}R (\u22653R)` : `\u26A0\uFE0F \u76C8\u8667\u6BD4 ${rr.toFixed(2)}R (<3R)`;
        rrBadge.className = `tos-badge ${rr >= 3 ? "ok" : "warn"}`;
      } else {
        rrBadge.textContent = "\u8ACB\u8F38\u5165 Entry / SL / TP";
        rrBadge.className = "tos-badge neutral";
      }
      if (en > 0 && riskDist > 0 && ob > 0) {
        const obsR = Math.abs(ob - en) / riskDist;
        obsBadge.textContent = obsR >= 1.2 ? `\u2705 \u8DDD\u969C\u7919 ${obsR.toFixed(2)}R\uFF08\u5920\u7A7A\u9593\u63A8 BE\uFF09` : `\u26A0\uFE0F \u8DDD\u969C\u7919\u50C5 ${obsR.toFixed(2)}R\uFF08\u672A\u9054 1.2R\uFF0C\u5C0F\u5FC3\u649E\u7246\uFF09`;
        obsBadge.className = `tos-badge ${obsR >= 1.2 ? "ok" : "warn"}`;
      } else {
        obsBadge.textContent = "\u586B\u524D\u65B9\u963B\u529B/\u652F\u6490\u50F9\uFF0C\u78BA\u8A8D\u5920\u4E0D\u5920\u7A7A\u9593\u63A8 BE";
        obsBadge.className = "tos-badge neutral";
      }
    };
    if (Number(entryInp.value) > 0 && Number(this.preset.slPips) > 0) {
      autoFillSlTp();
    } else {
      updatePriceChecks();
    }
    dirSel.onchange = autoFillSlTp;
    entryInp.oninput = updatePriceChecks;
    slInp.oninput = updatePriceChecks;
    tpInp.oninput = updatePriceChecks;
    obsInp.oninput = updatePriceChecks;
    const sec2 = scrollBody.createDiv({ cls: "tos-ed-group" });
    sec2.createDiv({ cls: "tos-ed-group-title", text: "\u{1F4DD} \u9032\u5834\u908F\u8F2F\u6458\u8981\uFF08\u586B\u9F4A\u624D\u6B63\u5F0F\u5EFA\u7ACB\u4EA4\u6613\u5361\uFF09" });
    const mtfGrid = sec2.createDiv({ cls: "tos-trade-grid-2" });
    const d1Inp = addField(mtfGrid, "D1 \u504F\u5411\uFF08\u5FC5\u586B\uFF09", document.createElement("input"));
    d1Inp.type = "text";
    d1Inp.placeholder = "\u4F8B\uFF1A\u7D14\u5F37\u52D5\u80FD\u6536\u524D 1/3\uFF0C\u524D\u65B9\u7121\u5361\u4F4D";
    const h4Inp = addField(mtfGrid, "4H / 1H \u7D50\u69CB\u8207 EMA50\uFF08\u5FC5\u586B\uFF09", document.createElement("input"));
    h4Inp.type = "text";
    h4Inp.placeholder = "\u4F8B\uFF1A\u65B0\u7B2C\u4E00\u62DB\u96D9\u78B0 50\uFF0B\u9577\u4E0B\u5F71\uFF0C\u672A\u78B0 PDH/L";
    const m5Inp = addField(mtfGrid, "5M / 1H \u5165\u5834\u89F8\u767C\u9EDE\uFF08\u5FC5\u586B\uFF09", document.createElement("input"));
    m5Inp.type = "text";
    m5Inp.placeholder = "\u4F8B\uFF1A5M BOS \u56DE\u8ABF\u672A\u6E2C OB / OTE";
    const devilInp1 = addField(mtfGrid, "\u6700\u5927\u6F5B\u5728\u76F2\u9EDE 1\uFF08\u9B54\u9B3C\u4EE3\u8A00\u4EBA\uFF09", document.createElement("input"));
    devilInp1.type = "text";
    devilInp1.placeholder = "\u4F8B\uFF1A\u8DDD\u96E2\u67D0\u6578\u64DA\u6216\u969C\u7919\u904E\u8FD1\uFF08\u9078\u586B\uFF09";
    const devilInp2 = addField(mtfGrid, "\u6700\u5927\u6F5B\u5728\u76F2\u9EDE 2\uFF08\u9078\u586B\uFF09", document.createElement("input"));
    devilInp2.type = "text";
    devilInp2.placeholder = "\u7B2C\u4E8C\u500B\u53EF\u80FD\u5C0E\u81F4\u8667\u640D\u7684\u98A8\u96AA\u9EDE";
    const defenseInp = addField(mtfGrid, "\u9632\u79A6\u5C0D\u7B56\uFF08\u9078\u586B\uFF09", document.createElement("input"));
    defenseInp.type = "text";
    defenseInp.placeholder = "\u4F8B\uFF1A\u56B4\u5B88 2K \u64A4\u55AE\u30010.9R \u780D\u534A\u3001Pivot \u63A8 BE";
    let breakerConfirmChk = null;
    let breakerConfirmBox = null;
    if (this.preset.isBreakerWarn) {
      breakerConfirmBox = contentEl.createDiv({ cls: "tos-breaker-confirm" });
      const lbl = breakerConfirmBox.createEl("label", { cls: "tos-breaker-confirm-label" });
      breakerConfirmChk = lbl.createEl("input", { type: "checkbox" });
      lbl.createSpan({ text: "我已知悉目前觸發熔斷警戒，仍堅持執行本筆進場並嚴守半倉風控" });
    }
    const btns = contentEl.createDiv({ cls: "tos-editor-foot" });
    const cancelBtn = btns.createEl("button", { text: "\u53D6\u6D88\uFF08\u4E0D\u5EFA\u5361\uFF09" });
    cancelBtn.onclick = () => this.close();
    const confirmBtn = btns.createEl("button", { cls: "tos-btn-lesson", text: "\u2705 \u78BA\u8A8D\u4E26\u5EFA\u7ACB\u4EA4\u6613\u5361" });
    confirmBtn.onclick = async () => {
      if (breakerConfirmChk && !breakerConfirmChk.checked) {
        breakerConfirmBox?.classList.remove("is-shake");
        void breakerConfirmBox?.offsetWidth;
        breakerConfirmBox?.classList.add("is-shake");
        breakerConfirmChk.focus();
        new import_obsidian8.Notice("🚨 目前處於熔斷警戒，請先勾選二次確認後再建卡！");
        return;
      }
      const en = Number(entryInp.value) || 0;
      const sl = Number(slInp.value) || 0;
      const tp = Number(tpInp.value) || 0;
      if (en <= 0 || sl <= 0 || tp <= 0) {
        new import_obsidian8.Notice("\u26A0\uFE0F \u8ACB\u586B\u5BEB\u5B8C\u6574\u7684\u9032\u5834\u50F9 (Entry)\u3001\u6B62\u640D (SL) \u8207\u6B62\u76C8 (TP)\uFF01");
        return;
      }
      if (!d1Inp.value.trim() || !h4Inp.value.trim() || !m5Inp.value.trim()) {
        new import_obsidian8.Notice("\u26A0\uFE0F \u8ACB\u5148\u586B\u9F4A D1\u30014H/1H \u8207 5M \u9032\u5834\u908F\u8F2F\u6458\u8981\u5F8C\u518D\u5EFA\u5361\uFF01");
        return;
      }
      this.close();
      await this.onConfirm({
        symbol: this.preset.symbol,
        lots: this.preset.lots,
        setup: this.preset.setup,
        direction: dirSel.value,
        orderType: orderSel.value,
        entryPrice: en,
        sl,
        tp,
        obstacle: Number(obsInp.value) || 0,
        l0Passed: true,
        d1Note: d1Inp.value.trim(),
        h4Note: h4Inp.value.trim(),
        m5Note: m5Inp.value.trim(),
        devilNote1: devilInp1.value.trim(),
        devilNote2: devilInp2.value.trim(),
        defenseNote: defenseInp.value.trim()
      });
    };
  }
};
var MistakeListModal = class extends import_obsidian8.Modal {
  constructor(app, tag, files, view) {
    super(app);
    this.tag = tag;
    this.files = files;
    this.view = view;
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h3", { text: `\u{1F489} ${this.tag}\uFF08\u5171 ${this.files.length} \u7B46\u9055\u7D00\u7D00\u9304\uFF09` });
    const list = contentEl.createDiv({ cls: "tos-day-list" });
    for (const f of [...this.files].reverse()) {
      const row = list.createDiv({ cls: "tos-mistake-item" });
      row.classList.add("tos-modal-row", "tos-is-clickable");
      const idText = formatTradeId(f.basename, f.basename);
      const symMatch = f.basename.match(/_\d{3}_(?:範例_)?([A-Z0-9]+)$/);
      const title = symMatch ? `${idText} \xB7 ${symMatch[1]}` : f.basename;
      row.createDiv({ cls: "tos-mistake-link", text: `\u{1F4C4} ${title}` });
      row.onclick = () => {
        this.close();
        this.view.openNotePath(f.path);
      };
    }
  }
};
var DayDetailModal = class extends import_obsidian8.Modal {
  constructor(app, dateStr, trades, drcPath, view) {
    super(app);
    this.dateStr = dateStr;
    this.trades = trades;
    this.drcPath = drcPath;
    this.view = view;
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h3", { text: `\u{1F4C5} ${this.dateStr} \u7576\u65E5\u7D00\u9304\uFF08${this.trades.length} \u7B46\u4EA4\u6613\uFF09` });
    if (this.drcPath) {
      const drcBtn = contentEl.createEl("button", { text: "\u{1F319} \u958B\u555F\u7576\u65E5 DRC \u6210\u7E3E\u55AE" });
      drcBtn.classList.add("tos-modal-btn-gap");
      drcBtn.onclick = () => {
        this.close();
        this.view.openNotePath(this.drcPath);
      };
    }
    const list = contentEl.createDiv({ cls: "tos-day-list" });
    for (const t of this.trades) {
      const row = list.createDiv({ cls: "tos-series-row" });
      row.classList.add("tos-modal-row");
      const head = row.createDiv({ cls: "tos-series-head" });
      const titleLink = head.createSpan({ cls: "tos-mistake-link", text: `${t.name}\uFF08${t.symbol} \xB7 ${t.direction}\uFF09` });
      titleLink.onclick = () => {
        this.close();
        this.view.openNotePath(t.file.path);
      };
      head.createSpan({ text: t.isOpen ? "\u{1F7E1} OPEN" : `${t.rVal >= 0 ? "+" : ""}${t.rVal.toFixed(2)}R` });
      const meta = row.createDiv({ cls: "tos-row" });
      meta.createSpan({ text: `${t.outcome} \uFF5C ${t.setup} \uFF5C ${t.grade}` });
      const editBtn = meta.createEl("button", { cls: "tos-btn-lesson", text: "\u270F\uFE0F \u7D50\u7B97 / \u7DE8\u8F2F" });
      editBtn.onclick = () => {
        this.close();
        new TradeEditModal(this.app, t, () => this.view.render()).open();
      };
    }
  }
};
var CardListModal = class extends import_obsidian8.Modal {
  constructor(app, title, items, view, subtitle = "") {
    super(app);
    this.title = title;
    this.items = items;
    this.view = view;
    this.subtitle = subtitle;
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h3", { text: `${this.title}\uFF08${this.items.length}\uFF09` });
    if (this.subtitle) {
      contentEl.createDiv({ cls: "tos-modal-rule-tip", text: this.subtitle });
    }
    const list = contentEl.createDiv({ cls: "tos-mini-list" });
    for (const it of this.items) {
      const hasDetail = Boolean(it.hint || it.badge);
      const row = list.createDiv({ cls: `tos-mini-row${hasDetail ? " has-hint" : ""}` });
      if (hasDetail) {
        const top = row.createDiv({ cls: "tos-mini-row-top" });
        top.createSpan({ cls: "tos-mini-row-title", text: `\u{1F4C4} ${it.name}` });
        const right = top.createDiv({ cls: "tos-mini-row-meta" });
        if (it.date) right.createSpan({ cls: "tos-muted", text: it.date });
        if (it.badge) {
          right.createSpan({ cls: `tos-badge ${it.badge.cls || "neutral"}`, text: it.badge.text });
        }
        if (it.hint) {
          row.createDiv({ cls: "tos-mini-row-hint", text: it.hint });
        }
      } else {
        row.createSpan({ text: `\u{1F4C4} ${it.name}` });
        row.createSpan({ cls: "tos-muted", text: it.date || "" });
      }
      row.onclick = () => {
        this.close();
        this.view.openNotePath(it.file.path);
      };
    }
  }
};
var DEFAULT_STRATEGIES = [
  {
    id: "reversion",
    title: "\u{1F30A} \u52D5\u80FD\u56DE\u6D41\uFF08\u65B0\u4E09\u5927\u62DB\uFF09",
    sub: "\u7531\u4E0A\u800C\u4E0B\uFF1A1D \u5F37\u52D5\u80FD \u2192 1H \u6162\u56DE\u8ABF EMA50 \u2192 4H \u5B9A\u62DB \u2192 5M \u9032\u5834",
    pill: "\u4E2D\u9577\u7DDA\uFF5Cv5.0 29\u8AB2",
    pillCls: "main",
    keys: ["\u52D5\u80FD\u56DE\u6D41"],
    defaultSetup: "\u52D5\u80FD\u56DE\u6D41 1",
    rule: "\u26D4 \u539F\u8AB2\u9435\u5F8B\uFF1A\u56DB\u5206\u5C4F\u53EA\u7559\u552F\u4E00\u7D05 EMA50\uFF08\u522A EMA20 \u8207 5M 20/200\uFF09\uFF1B\u52DD\u7387\u50C5 38% \u7684\u539F\u7B2C\u4E09\u62DB\u5DF2\u6C38\u4E45\u6DD8\u6C70\u3002",
    ladders: [
      { lbl: "\u6A19\u6E96\u56DB\u5206\u5C4F", diagramKey: "rev_tf_4", steps: [["1D", "\u7D14\u5F37\u52D5\u80FD K \u5B9A\u5411"], ["4H", "\u5224\u65B7\u65B0\u4E09\u5927\u62DB"], ["1H", "\u52D5\u80FD\u56DE\u8ABF EMA50"], ["5M", "\u7834\u7D50\u69CB\u56DE\u8ABF OB/OTE"]] }
    ],
    specs: [
      { k: "\u5747\u7DDA\u7CFB\u7D71", v: "{red:\u552F\u4E00\u7D05 EMA50}\uFF08\u7D10\u7D04\u6642\u5340 **America/New_York**\uFF0COANDA \u6E90\uFF09" },
      { k: "FX365", v: "**1D** \u770B\u4E0A\u6708\uFF08\u517C\u9031\uFF0F\u53BB\u5E74\uFF09\uFF5C**4H** \u770B\u4E0A\u9031\uFF5C**1H** \u770B\u6628\u65E5\uFF5C**5M** \u5168\u958B" },
      { k: "5M \u96F7\u9054", v: "\u65E5\uFF0F\u9031\uFF0F\u6708 Pivot\uFF08{red:\u53EA\u7559 P \u7DDA\uFF0C\u95DC S/R}\uFF1B\u6A5F\u69CB\u8003\u6838\u6539\u958B\u65E5 `R1/R2\xB7S1/S2`\uFF09\uFF0B **Weekly Open** \uFF0B **Killzones**" }
    ],
    checks: [
      { key: "rev_d1", tag: "D1", cls: "", title: "D1 \u7D14\u5F37\u52D5\u80FD K\uFF08\u7121\u969C\u7919\uFF09\uFF1F", txt: "\u524D\u6839\u6536\u76E4\u5728\u6975\u7AEF\u524D 1/3\uFF08\u5254\u9664\u91D8\u578B\uFF0F\u541E\u566C\uFF0F\u5305\u8986\uFF0F\u6668\u661F\u591C\u661F\uFF0F\u9AD8\u91CD\u758A\uFF09\uFF1B\u524D\u65B9\u7121 **D1 EMA50\uFF0F\u6708 Pivot\uFF0F\u7DCA\u901A\u9053**\u5361\u4F4D\uFF080918\uFF09\u2192 \u7A7A\u9593\u4E7E\u6DE8\u624D\u5F80\u4E0B\u770B" },
      { key: "rev_1h", tag: "\u5426\u6C7A", cls: "veto", title: "1H \u56DE\u8ABF EMA50\uFF0B\u672A\u78B0\u6628\u65E5\u9AD8\u4F4E\u4F4D\uFF1F", txt: "1H \u5F37\u52D5\u80FD\u91CB\u653E\u5F8C**\u6162\u901F\u56DE\u8ABF EMA50**\uFF0C\u4E14\u56DE\u8ABF\u524D**\u672A\u89F8\u78B0\u6628\u65E5\u9AD8\u4F4E\u4F4D**\uFF080721\uFF0C\u9031\u4E00\u4E8C\u958B\u76E4\u8DF3\u7A7A\u7121\u8996\uFF09\u2192 {red:\u5DF2\u78B0\u6628\u9AD8\u4F4E\u76F4\u63A5\u653E\u68C4}" },
      { key: "rev_4h", tag: "\u5171\u8B58", cls: "", title: "\u5C6C\u65B0\u4E09\u5927\u62DB\uFF0B4H/1H \u715E\u8ECA\u529B\u7AED\uFF1F", txt: "4H \u5C6C\u65B0 1/2/3 \u62DB\uFF08\u6DD8\u6C70 38% \u820A\u7B2C\u4E09\u62DB\uFF09\uFF1B4H\uFF081~2 \u6839\uFF09\u8207 1H \u898B\u9577\u5F71\u7DDA\uFF0F\u91D8\u5F62\uFF0F\u541E\u566C\u715E\u8ECA\u5373\u5C6C\u9AD8\u52DD\u7387\uFF08\u8E29 **1H/4H OB** \u53CD\u8F49\u8CEA\u91CF\u66F4\u9AD8\uFF09" },
      { key: "rev_5m", tag: "\u5426\u6C7A", cls: "veto", title: "5M \u7834\u7D50\u69CB\u56DE\u8ABF OB/OTE \u4E14 \u2265 1:3R\uFF1F", txt: "\u7B49 5M \u5F37\u52D5\u80FD\u7834\u7D50\u69CB\uFF08BOS\uFF09\u6162\u56DE\u8ABF\u9032\u672A\u6E2C **OB\uFF08\u53EF\u5207 3M\uFF09\uFF0FOTE 60%~79%\uFF0F5M EMA50**\uFF1BSL \u653E\u7D50\u69CB\uFF0F1H \u5F71\u7DDA\u5916\uFF08\u7559\u8DB3\u9EDE\u5DEE\u7A7A\u9593\uFF09 \u2192 {red:\u56B4\u7981\u786C\u7E2E\u6B62\u640D\u6E4A 1:3R}" }
    ],
    subSetups: [
      { name: "\u65B0\u7B2C\u4E00\u62DB", diagramKey: "rev_sub_1", desc: "\u770B\u5716\uFF1A**1H \u56DE\u8ABF EMA50 \uFF0B 4H \u4E5F\u525B\u597D\u78B0 EMA50** \u2192 \u96D9\u6642\u6846\u5171\u632F\uFF0C{green:\u52DD\u7387\u6700\u9AD8}\uFF0C\u9806\u52E2\u770B\u9060\u65B9\u76EE\u6A19\uFF08\u2265 1:3R\uFF09", keys: ["\u52D5\u80FD\u56DE\u6D41 1"] },
      { name: "\u65B0\u7B2C\u4E8C\u62DB", diagramKey: "rev_sub_2", desc: "\u770B\u5716\uFF1A**1H \u56DE\u8ABF EMA50 \uFF0B 4H \u9084\u6C92\u78B0\u7DDA**\uFF08\u505A\u591A\u5728\u7DDA\u4E0A\uFF0F\u505A\u7A7A\u5728\u7DDA\u4E0B\uFF09\u2192 4H \u5F37\u52E2\u9806\u8DD1\uFF0C\u9806\u5927\u52E2\u62FF\u76EE\u6A19\uFF08\u2265 1:3R\uFF09", keys: ["\u52D5\u80FD\u56DE\u6D41 2"] },
      { name: "\u65B0\u7B2C\u4E09\u62DB", diagramKey: "rev_sub_3", desc: "\u770B\u5716\uFF1A**1H \u56DE\u8ABF EMA50 \uFF0B 4H \u5728\u53CD\u5074**\uFF08\u505A\u591A\u5728\u7DDA\u4E0B\uFF0F\u505A\u7A7A\u5728\u7DDA\u4E0A\uFF09\u2192 \u6436 4H \u53CD\u62BD\uFF0C{amber:\u76EE\u6A19\u9396\u5B9A 4H EMA50 \u6216\u65E5\u7DDA\u7D50\u69CB}", keys: ["\u52D5\u80FD\u56DE\u6D41 3", "\u52D5\u80FD\u56DE\u6D41 4"] },
      { name: "\u539F\u7B2C\u4E09\u62DB", diagramKey: "rev_sub_ban", desc: "\u770B\u5716\uFF1A**4H \u96D6\u78B0 EMA50\uFF0C\u4F46 1H \u5DF2\u6536\u7834\u53CD\u5074** \u2192 \u52DD\u7387\u50C5 38%\uFF0810 \u55AE\u8667 6.5 \u55AE\uFF09\uFF0C{red:\u770B\u5230\u76F4\u63A5\u8DF3\u904E}", keys: [], ban: true, staticKpi: "\u6C38\u4E45\u6DD8\u6C70" }
    ],
    timeline: [
      { cls: "", diagramKey: "rev_tl_entry", head: "\u52A0\u5206\u9032\u5834\uFF5C\u4E9E\u76E4\u5047\u7A81\u7834\u6536\u56DE", desc: "\u53CD\u8F49\u5716\u5F62\u56DE\u8ABF\u6642\u5C0D**\u4E9E\u76E4\u9AD8\u4F4E\u9EDE\uFF08ASH/ASL\uFF09\u5047\u7A81\u7834**\u4E26\u5F37\u52E2\u6536\u56DE\uFF0C\u5C0D\u5F8C\u7E8C\u6240\u6709\u5716\u5F62\u52DD\u7387\u5927\u5E45\u52A0\u5206\uFF1B\u6700\u7406\u60F3\u76F4\u56DE\u5E95\u90E8\u672A\u6E2C **OB\uFF08\u53EF\u5207 3M\uFF09** \u639B Limit" },
      { cls: "", diagramKey: "rev_tl_pattern", head: "\u820A\u5F62\u614B\u5347\u7D1A\uFF5C\u7834\u9838\u7DDA\u56DE\u8ABF OB / EMA50", desc: "\u982D\u80A9\uFF0F\u96D9\u9802\u5E95\uFF0F\u6D77\u9F9C\u6E6F\u7B49\u820A\u5F62\u614B**\u7834\u9838\u7DDA**\u5F8C\u4E0D\u76F4\u63A5\u8FFD\u55AE\uFF0C\u6539\u7B49\u56DE\u8ABF **OB \u6216 5M EMA50** \u518D\u5165\u5834\uFF08\u555F\u52D5\u5FEB\u6613\u63A8 BE\uFF09" },
      { cls: "guard", diagramKey: "rev_tl_be", head: "\u98A8\u96AA\u780D\u534A\u81F3 -0.5R", desc: "\u6D6E\u76C8\u9054 **0.8\uFF5E1.0R**\u3001\u6216\u9032\u5834\u5F8C**\u9023\u4E09\u6B21\u53D7\u963B\uFF0F\u9000\u5316\u6210\u5C0F\u901A\u9053\uFF081103\uFF09** \u2192 \u7ACB\u523B\u62C9\u8FD1\u6B62\u640D\u81F3 {amber:-0.5R}\uFF08\u5009\u4F4D\u4E0D\u8B8A\uFF09\uFF1B\u52D5\u80FD\u56DE\u6D41{red:\u56B4\u7981\u63D0\u524D\u90E8\u5206\u5E73\u5009}" },
      { cls: "guard", diagramKey: "rev_tl_trail", head: "\u5E73\u50F9\u4FDD\u8B77\u8207 1H EMA50 \u79FB\u640D", desc: "\u78B0\u5230\u7B2C 1 \u500B **Pivot \u6A1E\u8EF8\u7DDA** \u2192 \u6B62\u640D\u63A8\u6210\u672C\u50F9\uFF08BE\uFF09\u4FDD\u672C\uFF1B\u5F8C\u7E8C\u6CBF **1H EMA50** \u53CA **1H \u7D50\u69CB\u524D\u9AD8\u4F4E**\u79FB\u52D5\u6B62\u640D\u8B93\u5229\u6F64\u5954\u8DD1\uFF08\u5275\u6B77\u53F2\u65B0\u9AD8\u6539\u7528\u53CD\u5411 **1.272** \u6B62\u76C8\uFF0C0504\uFF09" },
      { cls: "exit", diagramKey: "rev_tl_time_exit", head: "\u8DE8\u6642\u6BB5\u7121\u52D5\u80FD\uFF0F8h \u96E2\u5834", desc: "\u9032\u5834\u5F8C\u6A6B\u76E4\u6EFF **8 \u5C0F\u6642**\u7121\u52D5\u80FD\uFF080724\uFF09\u3001\u6216\u5F9E**\u502B\u6566\u76E4\u62D6\u5230\u7D10\u7D04\u76E4\u4ECD\u63A8\u4E0D\u52D5\uFF081030\uFF09**\u3001\u6216 **OB \u5C62\u89F8\u4E0D\u5F48** \u2192 \u4E3B\u52D5\u6E1B\u534A\u6216\u76F4\u63A5\u624B\u52D5\u5E73\u5009" }
    ],
    links: [
      { label: "\u{1F4D6} 29 \u8AB2\u6700\u65B0\u5B9A\u6848", path: "Allen/\u4EA4\u6613\u502B_\u4EA4\u6613\u6E05\u55AE/29_\u52D5\u80FD\u56DE\u6D41_\u6700\u65B0\u66F4\u65B0\uFF08\u6574\u7406\uFF09.md" },
      { label: "\u26A1 0721 \u65B0\u898F", path: "Allen/\u56DE\u653E\u300A\u76F4\u64AD\u4EA4\u6613\u300B+ \u300A\u4EA4\u6613\u89E3\u5256\u300B/2026 \u7B2C\u4E09\u5B63\u5EA6/\u300A\u4EA4\u6613\u76F4\u64AD\u300B0721 - \u65B0\u898F\u5247 - \u52D5\u80FD\u56DE\u6D41 & \u52D5\u80FD\u58D3\u7E2E\u7834\u58DE(\u6574\u7406).md" },
      { label: "\u{1F6E1}\uFE0F 0918 \u6392\u96F7", path: "Allen/\u56DE\u653E\u300A\u76F4\u64AD\u4EA4\u6613\u300B+ \u300A\u4EA4\u6613\u89E3\u5256\u300B/2026 \u7B2C\u4E09\u5B63\u5EA6/\u300A\u4EA4\u6613\u89E3\u5256\u300B0918 - \u975E\u5E38\u68D2\u7684\u4EA4\u6613\u8868\u73FE(\u6574\u7406).md" },
      { label: "\u23F1\uFE0F 1030 / 1103", path: "Allen/\u56DE\u653E\u300A\u76F4\u64AD\u4EA4\u6613\u300B+ \u300A\u4EA4\u6613\u89E3\u5256\u300B/2026 \u7B2C\u56DB\u5B63\u5EA6/\u300A\u4EA4\u6613\u76F4\u64AD\u300B1103 - \u770B \u6211\u5982\u4F55\u7BA1\u7406A+\u7D1A\u5225\u7684\u4EA4\u6613(\u6574\u7406).md" }
    ]
  },
  {
    id: "squeeze",
    title: "\u26A1 \u52D5\u80FD\u58D3\u7E2E\u7834\u4F4D\uFF085 \u6642\u6846\uFF09",
    sub: "\u7531\u4E0B\u800C\u4E0A\uFF1A5M/15M \u627E\u7A84\u7BB1 \u2192 \u7B2C 1/2 \u6846\u9806\u6392 \u2192 \u7B2C 3/4 \u6846\u5B9A\u76EE\u6A19",
    pill: "\u77ED\u7DDA\uFF5C\u7368\u7ACB\u5DE5\u4F5C\u5340",
    pillCls: "sub",
    keys: ["\u52D5\u80FD\u58D3\u7E2E"],
    defaultSetup: "\u52D5\u80FD\u58D3\u7E2E\u7834\u4F4D",
    rule: "\u26A0\uFE0F \u539F\u8AB2\u7D05\u7DDA\uFF1A\u5FC5\u8207\u52D5\u80FD\u56DE\u6D41\u7368\u7ACB\u5E33\u6236\u9694\u96E2\uFF1B98% \u4EBA\u7981\u7528 1M\uFF1B\u65E5\u9023\u8667 3 / \u9031 5 / \u6708 10 \u5F37\u5236\u505C\u76E4\uFF08\u5E73\u4FDD\u4E0D\u7B97\uFF09\u3002",
    ladders: [
      { lbl: "5M \u8D77\u6B65", diagramKey: "sq_tf_5m", steps: [["\u5165\u5834", "5M"], ["\u7B2C 1/2 \u6846", "15M \xB7 1H"], ["\u7B2C 3/4 \u6846", "4H \xB7 1D"]] },
      { lbl: "15M \u8D77\u6B65", diagramKey: "sq_tf_15m", steps: [["\u5165\u5834", "15M"], ["\u7B2C 1/2 \u6846", "1H \xB7 4H"], ["\u7B2C 3/4 \u6846", "1D \xB7 1W"]] }
    ],
    specs: [
      { k: "\u7368\u7ACB\u56DB\u5747\u7DDA", v: "\u9ED1 **8EMA** \u00B7 \u85CD **21EMA** \u00B7 {red:\u7D05 50EMA} \u00B7 \u9752 **200SMA**" },
      { k: "\u8DA8\u52E2\u8207\u9806\u6392", v: "\u5165\u5834\u30FB\u7B2C 1\u30FB\u7B2C 2 \u6642\u6846\u9808 **HH/HL** \u6216 **LL/LH**\uFF08\u6240\u6709 MA \u9806\u6392\u66F4\u597D\uFF09\uFF1B**8 / 21 EMA** \u9806\u6392\u7121\u4EA4\u53C9" },
      { k: "\u8CBC\u7DDA\u9435\u5F8B", v: "**\u7B2C 1\uFF06\u7B2C 2 \u6642\u6846**\u50F9\u683C\u4E0D\u53EF\u96E2 **8EMA** \u592A\u9060\uFF1B\u6709\u78B0\u5230 **21EMA** \u66F4\u4F73\uFF08\u525B\u63A8\u51FA\u6700\u5F37\uFF09" },
      { k: "\u91CF\u6E2C\u5DE5\u5177", v: "\u9396\u5229\u6590\u6CE2\u523B\u5EA6 **0 / 0.25 / 0.6 / 0.75 / 1**\uFF080.6\uFF1D\u79FB\u640D 40% \u9396 60%\uFF09\uFF1B\u6309\u4F4F **Shift** \u9375\u62C9\u8A08 K \u7DDA\u6578" }
    ],
    checks: [
      { key: "sq_path", tag: "0721", cls: "bonus", title: "\u7B26\u5408 0721 \u4E09\u5927\u5408\u6CD5\u8DEF\u5F91\u4E4B\u4E00\uFF1F", txt: "\u2460 \u6628\u9AD8\u4F4E\u5167\u58D3\u7E2E\u76F4\u7834\uFF08\u6700\u9AD8\u52DD\u7B97\uFF09\uFF1B\u2461 \u5916\u5074\u58D3\u7E2E 3~5 \u6839\u518D\u7834\uFF1B\u2462 \u5047\u7834\u56DE\u5167\u58D3\u7E2E\u53CD\u8F49\uFF08\u53EF\u6293 1:4R\uFF09\u2192 \u64C7\u4E00\u6210\u7ACB\u624D\u505A" },
      { key: "sq_box", tag: "\u84C4\u529B", cls: "", title: "15\uFF5E100 \u6839\u7D2F\u7A4D\uFF0B\u963B\u529B\u00D73\uFF0B8/21 \u9806\u6392\uFF1F", txt: "\u5165\u5834\u30FB\u7B2C 1/2 \u6846 **HH/HL**\uFF08\u6216 LL/LH\uFF09\uFF0B\u5168 MA \u9806\u6392\uFF1BShift \u8A08 **15\uFF5E100 \u6839 K** \u52D5\u80FD\u7D2F\u7A4D\u4E14 **\u963B\u529B \u00D73 \u89F8\u78B0**\uFF1B\u7B2C 1/2 \u6846\u50F9\u683C\u4E0D\u96E2 **8EMA** \u592A\u9060\uFF08\u78B0 **21EMA** \u66F4\u4F73\uFF09 \u2192 \u4E0D\u7B26\u76F4\u63A5\u8DF3\u904E" },
      { key: "sq_brk", tag: "\u5426\u6C7A", cls: "veto", title: "\u6495\u88C2\u6700\u9577\u5F71\u7DDA\uFF0F\u6536\u76E4\u639B Limit\uFF1F", txt: "\u5927\u5BE6\u9AD4\u5FB9\u5E95\u8D85\u8D8A**\u6700\u9577\u5F71\u7DDA**\uFF08\u5E02\u50F9\u9032\u6536 Pinbar \u79D2\u5E73\uFF1B0721 \u6536\u76E4\u65BC**\u56DE\u8ABF\u7D50\u69CB\u8655**\u639B Limit\uFF0C15M+ 79% \u4E0D\u56DE\u8ABF\u8E0F\u7A7A\uFF09\u2192 {red:\u56B4\u7981\u8FFD\u55AE}" },
      { key: "sq_obs", tag: "\u5426\u6C7A", cls: "veto", title: "\u9032\u5834\u5F8C\u534A\uFF5E1h \u7121\u6578\u64DA\uFF0B\u5927\u6846\u7A7A\u9593\u5920\uFF1F", txt: "\u9032\u5834\u5F8C **0.5\uFF5E1h** \u7121\u5927\u6578\u64DA\uFF08\u7F8E\u6307\u7B49 **09:30** \u5F8C\uFF1B\u6578\u64DA\u524D\u5148\u6E1B\u5E73\uFF09\uFF1B\u907F\u9060\u96E2 8EMA \u8CBC **4H 200SMA**\u3001\u96D9\u969C\u7919\u8207\u9285\u9251\u91D1\uFF1B\u9006\u5927\u6846\u9396 OB \u2265 {green:1:2R}" }
    ],
    subSetups: [
      { name: "\u2460 \u5167\u7E2E\u76F4\u7834\u6628\u9AD8\u4F4E", diagramKey: "sq_sub_1", desc: "\u770B\u5716\uFF1A**\u6628\u9AD8\u4F4E\u5167\u7A84\u7BB1\u84C4\u529B\u5F8C\uFF0C\u5F37\u52D5\u80FD\u76F4\u63A5\u7834\u51FA** \u2192 {green:0721 \u6700\u9AD8\u52DD\u7B97}\uFF0C\u6536\u76E4\u65BC\u7D50\u69CB\u639B Limit \u9806\u52E2\u505A", keys: ["\u52D5\u80FD\u58D3\u7E2E-\u5167\u7E2E\u76F4\u7834", "\u52D5\u80FD\u58D3\u7E2E\u7834\u4F4D"] },
      { name: "\u2461 \u5916\u5074\u4E8C\u6B21\u58D3\u7E2E", diagramKey: "sq_sub_2", desc: "\u770B\u5716\uFF1A**\u885D\u51FA\u6628\u9AD8\u4F4E\u5916\u5074\u5F8C\uFF0C\u518D\u64E0\u51FA 3\uFF5E5 \u6839\u7A84\u7BB1\u518D\u7834** \u2192 \u7B49\u4E8C\u6B21\u7834\u4F4D\u6536\u76E4\u65BC\u7D50\u69CB\u639B Limit \u8DDF\u9032", keys: ["\u52D5\u80FD\u58D3\u7E2E-\u5916\u5074\u4E8C\u6B21"] },
      { name: "\u2462 \u5047\u7834\u56DE\u5167\u53CD\u8F49", diagramKey: "sq_sub_3", desc: "\u770B\u5716\uFF1A**\u7834\u6628\u9AD8\u4F4E\u5F8C\u6025\u62C9\u56DE\u5167\u90E8\u58D3\u7E2E**\uFF08\u7B2C 1 \u6846\u78B0 8/21\uFF0B\u7B2C 2 \u6846\u8CBC 8EMA \u7121\u969C\uFF09\u2192 \u9006\u52E2\u6293\u53CD\u8F49\uFF0C\u76EE\u6A19\u53EF\u770B **1:4R**", keys: ["\u52D5\u80FD\u58D3\u7E2E-\u5047\u7834\u53CD\u8F49"] },
      { name: "\u9006\u5927\u6846\u77ED\u6253", diagramKey: "sq_sub_4", desc: "\u770B\u5716\uFF1A**\u7B2C 3/4 \u6642\u6846\u5747\u7DDA\u53CD\u5411** \u2192 \u53EA\u6253\u77ED\u7DDA\u6CE2\u6BB5\uFF0C{amber:\u6B62\u76C8\u9396\u6B7B\u6700\u8FD1 OB\uFF08\u2265 1:2R\uFF09}", keys: ["\u52D5\u80FD\u58D3\u7E2E-\u9006\u5927\u6846\u77ED\u6253"] },
      { name: "\u7D14\u5167\u90E8\u9707\u76EA", diagramKey: "sq_sub_ban", desc: "\u770B\u5716\uFF1A**\u5168\u7A0B\u5361\u5728\u6628\u9AD8\u4F4E\u5167\u6C92\u7834\u51FA\uFF0C\u6216\u9060\u96E2 8EMA \u8CBC 4H 200SMA** \u2192 {red:100% \u8DF3\u904E\u4E0D\u505A}", keys: [], ban: true, staticKpi: "100% \u8DF3\u904E" }
    ],
    timeline: [
      { cls: "", diagramKey: "sq_tl_limit", head: "4 \u500D\u624B\u6578\u8207 0721 \u639B\u55AE", desc: "\u4E0B\u55AE\u4E00\u5F8B\u7528 **0.04 / 0.4 / 4 \u624B**\uFF084 \u7684\u500D\u6578\u65B9\u4FBF\u6E1B\u5009\uFF09\uFF1B0721 \u7B49\u7A81\u7834 K \u6536\u76E4\u65BC\u56DE\u8ABF\u7D50\u69CB\u8655\u639B Limit \u2192 \u903E **2 \u6839 K** \u672A\u6210\u4EA4\u6216\u5148\u89F8 **1:1.2** \u2192 {red:\u7ACB\u5373\u64A4\u55AE}\uFF1B\u5E02\u50F9\u9032\u82E5\u6536 Pinbar \u2192 {red:\u79D2\u5E73\u96E2\u5834}" },
      { cls: "guard", diagramKey: "sq_tl_be", head: "+1.2R \u96F6\u98A8\u96AA\u9EDE", desc: "\u4E09\u5927\u76EE\u6A19\uFF1A**\u2460 \u98A8\u96AA\u79FB\u9664 \u2192 \u2461 \u5229\u6F64\u6700\u5927\u5316 \u2192 \u2462 \u9396\u4F4F\u5229\u6F64**\uFF1B\u672A\u9054 **1:1.2R** \u524D\u4E0D\u6E1B\u96AA\uFF08\u6B62\u640D\u51FA\u5834 -R\uFF09\uFF1B\u89F8\u53CA {green:+1.2R} \u2192 \u5148\u5E73 **25%**\uFF08\u4F8B 1 \u624B\u5E73 0.25\uFF0C\u9396 {green:+0.3R}\uFF09\u4E26\u628A\u6B62\u640D\u62C9\u5230**\u7834\u4F4D\u524D\u9AD8\u4F4E\u4F4D\u9644\u8FD1\uFF08\u9760\u8FD1\u963B\u529B\uFF0F\u652F\u6490\uFF09**" },
      { cls: "guard", diagramKey: "sq_tl_4r", head: "4R \u6590\u6CE2\u9396\u5229\u8207\u4E3B\u89C0\u8655\u7F6E", desc: "**< 4R** \u2192 \u79FB\u52D5\u6B62\u640D **25%** \u5229\u6F64\uFF1B**> 4R** \u2192 {green:\u79FB\u52D5\u6B62\u640D **75%** \u5229\u6F64}\uFF1B**\u6CE2\u52D5\u592A\u5FEB** \u2192 \u5E73 **25%**\u3001\u79FB\u52D5\u6B62\u640D **40%**\uFF08\u6590\u6CE2 0.6\uFF09\uFF1B**\u6C92\u52D5\u80FD\u4E00\u6BB5\u6642\u9593** \u2192 \u624B\u52D5\u51FA\u5834\uFF1B**\u5927\u6578\u64DA\u5FEB\u516C\u5E03** \u2192 {red:\u76F4\u63A5\u51FA\u5B8C\uFF0F\u4E00\u90E8\u5206}\uFF1B**\u8F49\u4E2D\u9577\u7DDA\u6A5F\u6703** \u2192 \u79FB\u52D5\u6B62\u640D\u8DDF**\u7B2C\u4E00\u6642\u6846 EMA21**" },
      { cls: "exit", diagramKey: "sq_tl_rule", head: "\u4E0D\u904E\u591C\u8207\u505C\u76E4\u7D05\u7DDA", desc: "**1M / 5M** \u77ED\u7DDA\u55AE \u2192 {red:\u56B4\u7981\u904E\u591C}\uFF08AXI \u9808\u6301\u6EFF 3 \u5206\u9418\uFF09\uFF1B\u65E5\u9023\u8667 **3**\uFF0F\u9031 **5**\uFF0F\u6708 **10**\uFF08\u5E73\u4FDD\u4E0D\u7B97\uFF09\u2192 {red:\u5F37\u5236\u95DC\u6A5F\u505C\u76E4}" }
    ],
    links: [
      { label: "\u26A1 v5_day3 \u58D3\u7E2E\u7834\u4F4D", path: "Allen/Allen_\u6B63\u8AB2/v5.0/v5.0_day3_\u52D5\u80FD\u58D3\u7E2E\u7834\u4F4D\uFF08\u6574\u7406\uFF09.md" },
      { label: "\u{1F525} 0721 \u4E09\u5927\u8DEF\u5F91", path: "Allen/\u56DE\u653E\u300A\u76F4\u64AD\u4EA4\u6613\u300B+ \u300A\u4EA4\u6613\u89E3\u5256\u300B/2026 \u7B2C\u4E09\u5B63\u5EA6/\u300A\u4EA4\u6613\u76F4\u64AD\u300B0721 - \u65B0\u898F\u5247 - \u52D5\u80FD\u56DE\u6D41 & \u52D5\u80FD\u58D3\u7E2E\u7834\u58DE(\u6574\u7406).md" },
      { k: "\u5340\u9593\u8207\u5BB9\u932F", v: "D1 \u756B\u73FE\u50F9\u4E0A\u4E0B\u5169\u9EDE\uFF0B**PMH/L\u3001PDH/L**\uFF1B\u5167\u90E8\u6D41\u52D5\u6027**\u6846\u9078\u6574\u500B\u5BB9\u932F\u5340\u584A**\uFF08\u4E0D\u756B\u55AE\u7DDA\uFF09" },
      { k: "\u9AD8\u968E\u52A0\u5009", v: "**10 / 20 EMA** \u50C5\u9650\u7A69\u76C8\u500B\u4EBA\u5E33\uFF08\u9996\u9078 15M\uFF09\uFF1B\u81EA\u71DF\u8003\u6838{red:\u56B4\u7981\u52A0\u5009}\uFF08\u9632\u5224\u55AE\u908A\u62BC\u6CE8\uFF09" }
    ],
    checks: [
      { key: "v7_range", tag: "\u5340\u9593", cls: "", title: "D1 \u5916\u90E8\u5340\u9593\uFF0B1H Order Flow \u5C0D\u9F4A\uFF1F", txt: "D1 \u5916\u90E8\u5340\u9593\uFF0B1H Order Flow\uFF08\u6216 4H+30M\uFF09\u55AE\u4E00\u65B9\u5411\u4E0D\u96D9\u5237\uFF1B1H \u6DF7\u4E82\u6216\u7A4D\u7D2F\u671F\u8DF3\u904E \u2192 {red:\u7981\u55AE\u770B PDH/PDL \u6216\u9031\u7DDA\u5B9A\u504F\u5411}" },
      { key: "v7_outer", tag: "\u5426\u6C7A", cls: "veto", title: "\u4F4D\u65BC\u6D41\u52D5\u6027\u5916\u5074\uFF08\u975E\u7BB1\u9AD4\u4E2D\u8EF8\uFF09\uFF1F", txt: "\u50F9\u683C\u5DF2\u89F8\u53CA\u5916\u90E8\uFF0F\u5167\u90E8\u6D41\u52D5\u6027\u6216 PDH/PDL **\u5916\u5074** \u2192 {red:\u7D55\u4E0D\u5728\u7BB1\u9AD4\u4E2D\u8EF8\u958B\u55AE\u5167\u8017}" },
      { key: "v7_pat", tag: "\u5F62\u614B", cls: "", title: "\u6383\u8569\u6536\u56DE\uFF08\u516D\u5F62\u614B/1H\u7D93\u5178K\uFF09\u6216\u771F\u7834\uFF1F", txt: "\u5148\u5BEB\u5287\u672C\u7B49\u8B66\u5831\uFF0C\u6383\u8569\u5F8C\u7B49\u5BE6\u9AD4\u6536\u56DE\uFF08\u516D\u5F62\u614B\u56DE\u8ABF **38.2%\uFF5E48%**\uFF0C**> 50% \u5FC5\u68C4**\uFF1B\u6216 **1H \u7D93\u5178 K**\uFF09\uFF1BOB \u9808\u6383\u8569\uFF0BBOS \u2192 {red:\u53F3\u5074\u78BA\u8A8D\u4E0D\u63A5\u98DB\u5200}" },
      { key: "v7_rr", tag: "\u5426\u6C7A", cls: "veto", title: "\u5916\u5074\u6B62\u640D\u53CD\u63A8\u5165\u5834 \u2265 1:2R\uFF1F", txt: "\u5148\u5B9A\u5916\u5074\u6B62\u640D\uFF08\u7559\u547C\u5438\u7A7A\u9593\uFF09\u8207\u5C0D\u5074\u76EE\u6A19\uFF0C\u53CD\u63A8\u9808\u9054 {green:\u2265 1:2R}\uFF08\u5B89\u5168\u640D\u9580\u6ABB **1:1.3R**\uFF09\u2192 \u904E\u9060\u5247\u5207\u5FAE\u89C0\u6FC0\u9032\u640D\uFF0F\u7B49\u56DE\u8ABF\uFF0F\u68C4\u55AE" }
    ],
    subSetups: [
      { name: "\u516D\u5927\u5FAE\u89C0\u5F62\u614B", diagramKey: "v7_sub_1", desc: "\u770B\u5716\uFF1A**\u6383\u8569\u908A\u754C\u5F8C\u51FA\u73FE U \u8F49 / QM / W \u6383 / \u982D\u80A9\u96D9\u6383 / PO3 / \u6A6B\u76E4\u58D3\u7E2E**\uFF08\u58D3\u7E2E\u56DE\u8ABF\u6700\u4F73 38.2%\uFF5E48%\uFF09\u2192 \u53F3\u5074\u9032\u5834\u770B\u5C0D\u5074\u6D41\u52D5\u6027\uFF1B{red:\u56DE\u8ABF > 50% \u6216\u5927 K \u8D70\u9060\u5FC5\u68C4}", keys: ["\u6D41\u52D5\u6027\uFF08\u516D\u5927\u5F62\u614B\uFF09", "v7.0 \u6D41\u52D5\u6027\uFF08\u516D\u5927\u5F62\u614B\uFF09"] },
      { name: "\u5927\u5BE6\u9AD4\u771F\u7834\u4F4D", diagramKey: "v7_sub_2", desc: "\u770B\u5716\uFF1A**\u55AE\u6839\u5F37\u52D5\u80FD\u5927\u5BE6\u9AD4\u885D\u51FA\u908A\u754C\u4E14\u6536\u7DDA\u7AD9\u7A69** \u2192 \u9806\u7834\u4F4D\u8FFD\u64CA\uFF0C\u76EE\u6A19\u770B\u4E0B\u500B\u672A\u6E2C\u6D41\u52D5\u6027\u6C60", keys: ["\u6D41\u52D5\u6027\uFF08\u771F\u7834\u4F4D\uFF09", "v7.0 \u6D41\u52D5\u6027\uFF08\u771F\u7834\u4F4D\uFF09"] },
      { name: "1H \u7D93\u5178 K \u7C21\u5316", diagramKey: "v7_sub_3", desc: "\u770B\u5716\uFF1A**\u770B\u4E0D\u6E05 5M \u516D\u5F62\u614B\u6642\uFF0C\u76F4\u63A5\u770B 1H Pin Bar / \u541E\u566C / \u6668\u661F / \u591C\u661F** \u2192 \u9806 1H \u6536\u7DDA\u9032\u5834\uFF1B{amber:\u6B62\u640D\u904E\u5927\u6BC0\u8CE0\u7387\u5247\u7B49\u56DE\u8ABF\u6216\u68C4\u55AE}", keys: ["\u6D41\u52D5\u6027\uFF081H \u7D93\u5178 K\uFF09", "v7.0 \u6D41\u52D5\u6027\uFF081H \u7D93\u5178 K\uFF09", "\u6D41\u52D5\u6027 SBL / 1H \u7C21\u5316"] },
      { name: "\u9AD8\u968E EMA \u52A0\u5009", diagramKey: "v7_sub_4", desc: "\u770B\u5716\uFF1A**\u50C5\u9650\u7A69\u76C8\u500B\u4EBA\u5E33\uFF1A\u5E95\u5009\u63A8 BE \u5F8C\uFF0C\u51FA\u73FE\u300C\u58D3\u7E2E \u2192 \u6536\u76E4\u7834\u4F4D\u300D** \u2192 \u7368\u7ACB\u7B97 **1:2R** \u52A0\u5009\uFF0C{amber:10/20 EMA \u4EA4\u53C9\u5168\u5E73}", keys: ["\u6D41\u52D5\u6027\uFF08EMA \u52A0\u5009\uFF09", "v7.0 \u6D41\u52D5\u6027\uFF08EMA \u52A0\u5009\uFF09"] },
      { name: "\u4E2D\u8EF8 / \u55AE\u770B PDH", diagramKey: "v7_sub_ban", desc: "\u770B\u5716\uFF1A**\u5361\u5728\u7BB1\u9AD4\u4E2D\u8EF8\u5167\u8017\u3001\u53EA\u770B PDH/PDL\u3001\u6216\u88AB\u6383\u6B62\u640D\u539F\u5730\u91CD\u9032** \u2192 {red:\u56B4\u683C\u7981\u6B62\uFF0C\u7ACB\u5373\u653E\u68C4}", keys: [], ban: true, staticKpi: "\u56B4\u683C\u7981\u6B62" }
    ],
    timeline: [
      { cls: "", diagramKey: "v7_tl_rr", head: "\u53CD\u63A8\u5165\u5834\uFF06\u6B62\u640D\u7559\u767D", desc: "\u5148\u5B9A\u5916\u5074\u6B62\u640D\uFF08\u7559\u547C\u5438\u7A7A\u9593\u9632\u7529\u5C3E\uFF09\u8207\u5C0D\u5074\u76EE\u6A19\uFF0C\u53CD\u63A8\u9808\u9054 {green:\u2265 1:2R} \u624D\u9032\u5834\uFF1B\u5B89\u5168\u640D\u9054 **1:1.3R** \u4E0D\u5207\u6FC0\u9032\u640D\uFF1B\u88AB\u6383\u6B62\u640D \u2192 {red:\u56B4\u7981\u539F\u5730\u91CD\u9032}" },
      { cls: "guard", diagramKey: "v7_tl_be", head: "\u52D5\u614B\u4FDD\u672C\u8207\u5206\u6279", desc: "\u50F9\u683C\u98DB\u96E2\u6210\u672C\u5340\u3001\u9047 **PMH/PML** \u963B\u7919\u3001\u6216\u53CD\u5074\u6383\u8569\u4E0D\u5275\u65B0\u9AD8 \u2192 **\u5206\u6279\u843D\u888B\u6216\u63A8 BE \u4FDD\u672C**\uFF08\u9632\u6025\u63A8\u6D17\u51FA\u53EF\u5148\u6E1B\u534A\u5009\uFF09" },
      { cls: "guard", diagramKey: "v7_tl_add", head: "\u8077\u696D EMA \u52A0\u5009\u5206\u652F", desc: "\u50C5\u9650\u7A69\u76C8\u500B\u4EBA\u5E33\uFF08\u9996\u9078 15M\uFF09\uFF1A\u5E95\u5009\u4FDD\u672C\u5F8C\u6BCF\u7B46\u52A0\u5009\u8996\u70BA**\u7368\u7ACB\u4EA4\u6613\uFF08\u521D\u8A2D 1:2R\uFF09**\uFF0C\u6B62\u640D\u79FB\u81F3 **20EMA \u5916**\uFF1B\u51FA\u73FE **10/20 EMA \u4EA4\u53C9** \u2192 {amber:\u5168\u90E8\u5E73\u5009}" },
      { cls: "exit", diagramKey: "v7_tl_100", head: "\u767E\u7B46\u5C0F\u771F\u5009\u8A66\u7149", desc: "\u56FA\u5B9A\u98A8\u96AA\uFF08\u5982 **1%**\uFF09\u7528**\u5C0F\u771F\u5009**\u6253\u6EFF **100 \u7B46**\u91CD\u5851\u6A5F\u7387\u5927\u8166\uFF08{red:\u7981\u6A21\u64EC\uFF0F\u91CD\u64AD\u5145\u6578}\uFF1B\u9023\u8667 10 \u55AE\u53EF\u6E1B\u534A\uFF1B\u4E2D\u9014\u63DB\u7B56\u7565\u6B78\u96F6\u91CD\u7B97\uFF09\u2192 \u6EFF\u767E\u7B46\u518D\u505A EV \u5206\u7D1A" }
    ],
    links: [
      { label: "\u{1F4A7} MOC_AL_v7.0", path: "Allen/Allen_\u6B63\u8AB2/v7.0/MOC_AL_v7.0.md" },
      { label: "\u{1F9ED} Day1 \u5167\u5916\u90E8\u6D41\u52D5\u6027", path: "Allen/Allen_\u6B63\u8AB2/v7.0/v7.0_day1_\u5167\u90E8 & \u5916\u90E8\u6D41\u52D5\u6027\uFF08\u6574\u7406\uFF09.md" },
      { label: "\u{1F3AF} Day3 \u516D\u5F62\u614B\u8207\u52A0\u5009", path: "Allen/Allen_\u6B63\u8AB2/v7.0/v7.0_day3_\u4EA4\u6613\u578B\u614B & \u52A0\u5009\u7CFB\u7D71\uFF08\u6574\u7406\uFF09.md" },
      { label: "\u{1F4D6} Day5 1H \u7C21\u5316\u7248", path: "Allen/Allen_\u6B63\u8AB2/v7.0/v7.0_day5_\u6D41\u52D5\u6027\u7C21\u5316\uFF08\u6574\u7406\uFF09.md" }
    ]
  }
];
var ACTIVE_STRATEGIES = DEFAULT_STRATEGIES;
DEFAULT_CONFIG.strategies = DEFAULT_STRATEGIES;
var TradingOSView = class extends import_obsidian8.ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.clockTimer = null;
    this.intelAutoTimer = null;
    this.activeTab = "ops";
    this._prevTab = "ops";
    this.statsRange = "all";
    this.statsLeftTab = "setup";
    this.statsRightTab = "grade";
    this.ledgerView = "all";
    this.ledgerSymbol = "ALL";
    this.ledgerSetupKeys = null;
    this.ledgerSetupLabel = "";
    this.ledgerDisplayMode = "table";
    this.kanbanCompact = false;
    this.cachedStats = null;
    const now = /* @__PURE__ */ new Date();
    this.calYear = now.getFullYear();
    this.calMonth = now.getMonth();
    this.filterState = {};
    this.showAllVaccines = false;
    this.calcState = Object.assign({}, DEFAULT_SETTINGS, plugin.settings || {});
    this.saveTimer = null;
    this.lawChecks = {};
    this.activeStrategyId = "reversion";
    this.stratStageFilter = "all";
    this.strategyChecks = {};
    this.arrangeMode = false;
    this._onVisChange = null;
    const savedCal = Array.isArray(plugin.settings?.calCacheData) ? plugin.settings.calCacheData : [];
    const savedCalAt = Number(plugin.settings?.calCacheAt || 0);
    const savedMkt = Array.isArray(plugin.settings?.mktCacheData) ? plugin.settings.mktCacheData : [];
    const savedMktAt = Number(plugin.settings?.mktCacheAt || 0);
    this.intelState = {
      loading: false,
      lastCalAt: savedCalAt,
      lastMktAt: savedMktAt,
      lastLiveAt: 0,
      calendar: savedCal,
      markets: savedMkt,
      btcMarket: null,
      calError: "",
      calNotice: "",
      calSource: "",
      mktError: "",
      mktNotice: "",
      showSecondaryHigh: false,
      showMedium: false,
      showPast: false,
      showBtc: false,
      autoSync: true,
      attempted: false
    };
    this.intelDomRefs = /* @__PURE__ */ new Map();
    this.intelSyncTimeEl = null;
  }
  getViewType() {
    return VIEW_TYPE_TOS;
  }
  getDisplayText() {
    return "Trading OS \u5DE5\u4F5C\u53F0";
  }
  getIcon() {
    return "compass";
  }
  isViewVisible() {
    if (typeof document !== "undefined" && document.hidden) return false;
    return Boolean(this.contentEl && this.contentEl.isConnected && this.contentEl.offsetParent !== null);
  }
  async saveConfigPatch(mutator) {
    const f = this.app.vault.getAbstractFileByPath(CONFIG_PATH);
    let cur = Object.assign({}, DEFAULT_CONFIG);
    if (f instanceof import_obsidian8.TFile) {
      try {
        cur = Object.assign({}, DEFAULT_CONFIG, JSON.parse(await this.app.vault.read(f)));
      } catch (_) {
      }
    }
    mutator(cur);
    if (!cur.diagrams || typeof cur.diagrams !== "object") cur.diagrams = buildDiagramsSnapshot();
    const txt = JSON.stringify(cur, null, 2);
    if (f instanceof import_obsidian8.TFile) await this.app.vault.modify(f, txt);
    else await this.app.vault.create(CONFIG_PATH, txt);
    applyConfig(cur);
  }
  makeBoardHost(parent, tabId) {
    const activeTheme = normalizeTheme(this.plugin?.settings?.theme);
    const host = createBoardHost(parent, {
      app: this.app,
      tabId,
      arrangeMode: this.arrangeMode,
      cardLayouts: ACTIVE_CARD_LAYOUTS,
      customModules: ACTIVE_CUSTOM_MODULES,
      uiTitles: ACTIVE_UI_TITLES,
      theme: activeTheme,
      onReorder: async (tId, fromId, toId) => {
        const nextList = reorderCardInLayout(tId, fromId, toId, ACTIVE_CARD_LAYOUTS, ACTIVE_CUSTOM_MODULES);
        await this.saveConfigPatch((c) => {
          c.cardLayouts = Object.assign({}, c.cardLayouts || {}, { [tId]: nextList });
        });
        this.render(false);
      },
      onUpdateCard: async (tId, cardId, patch) => {
        const nextList = updateCardPrefInLayout(
          tId,
          cardId,
          { span: patch.span, hidden: patch.hidden },
          ACTIVE_CARD_LAYOUTS,
          ACTIVE_CUSTOM_MODULES
        );
        await this.saveConfigPatch((c) => {
          c.cardLayouts = Object.assign({}, c.cardLayouts || {}, { [tId]: nextList });
          if (patch.titleKey && patch.titleOverride !== void 0) {
            const nextTitles = Object.assign({}, c.uiTitles || {});
            if (patch.titleOverride) nextTitles[patch.titleKey] = patch.titleOverride;
            else delete nextTitles[patch.titleKey];
            c.uiTitles = nextTitles;
          }
          if (patch.span && Array.isArray(c.customModules)) {
            const cm = c.customModules.find((m) => m.id === cardId);
            if (cm) cm.span = patch.span;
          }
        });
        this.render(false);
      },
      onResetTabLayout: async (tId) => {
        await this.saveConfigPatch((c) => {
          const nextLayouts = Object.assign({}, c.cardLayouts || {});
          delete nextLayouts[tId];
          c.cardLayouts = nextLayouts;
        });
        this.render(false);
      },
      onUpdateTheme: async (patch) => {
        const nextTheme = normalizeTheme({ ...activeTheme, ...patch || {} });
        await this.plugin.saveSettings({
          ...this.plugin.settings,
          theme: nextTheme
        });
        this.render(false);
      },
      onOpenModulePicker: (tId) => {
        new ModulePickerModal(this.app, tId, async (newMod) => {
          await this.saveConfigPatch((c) => {
            const arr = Array.isArray(c.customModules) ? [...c.customModules] : [];
            arr.push(newMod);
            c.customModules = arr;
          });
          this.render(false);
        }).open();
      },
      onOpenCardEditor: ({ tabId: tId, cardId, cardLabel, titleKey, currentSpan, currentHidden, editorSection, sourceHint, customDef }) => {
        if (customDef) {
          new CustomModuleEditorModal(
            this.app,
            customDef,
            async (updated) => {
              await this.saveConfigPatch((c) => {
                const arr = Array.isArray(c.customModules) ? [...c.customModules] : [];
                const idx = arr.findIndex((m) => m.id === updated.id);
                if (idx >= 0) arr[idx] = updated;
                else arr.push(updated);
                c.customModules = arr;
              });
              new import_obsidian8.Notice(`\u2705 \u5DF2\u66F4\u65B0\u6A21\u7D44\u300C${updated.title}\u300D`);
              this.render(false);
            },
            async () => {
              await this.saveConfigPatch((c) => {
                c.customModules = (c.customModules || []).filter((m) => m.id !== customDef.id);
              });
              this.render(false);
            }
          ).open();
          return;
        }
        this.openUnifiedEditor({
          mode: "card",
          tabId: tId,
          cardId,
          cardLabel,
          titleKey,
          currentSpan,
          currentHidden,
          editorSection,
          sourceHint,
          activeStrategyId: this.activeStrategyId
        });
      },
      onDeleteCustomModule: async (modId) => {
        await this.saveConfigPatch((c) => {
          c.customModules = (c.customModules || []).filter((m) => m.id !== modId);
          if (c.cardLayouts && Array.isArray(c.cardLayouts[tabId])) {
            c.cardLayouts[tabId] = c.cardLayouts[tabId].filter((p) => p.id !== modId);
          }
        });
        new import_obsidian8.Notice("\u5DF2\u79FB\u9664\u81EA\u8A02\u6A21\u7D44");
        this.render(false);
      },
      onOpenGlobalEditor: (initialTab) => {
        this.openUnifiedEditor({
          mode: "global",
          initialNav: initialTab || this.activeTab || "global",
          activeStrategyId: this.activeStrategyId
        });
      },
      onExitArrange: () => {
        this.arrangeMode = false;
        this.render(false);
      }
    });
    const origFinalize = host.finalize;
    host.finalize = () => {
      const tabMods = (ACTIVE_CUSTOM_MODULES || []).filter((m) => m && m.tabId === tabId);
      if (tabMods.length) {
        const modScratch = document.createElement("div");
        for (const mod of tabMods) {
          const cardEl = renderCustomModuleCard(modScratch, mod, {
            app: this.app,
            stats: this.cachedStats,
            todayKey: todayStr(),
            openNotePath: (p, hints) => this.openNotePath(p, hints),
            createPbCard: () => this.createCard("pb")
          });
          host.mountCard(mod.id, cardEl);
        }
      }
      origFinalize();
    };
    return host;
  }
  startInlineTitleEdit(el, titleKey, fallback) {
    if (!this.arrangeMode || el.dataset.editing === "1") return;
    el.dataset.editing = "1";
    const curVal = uiTitle(titleKey, fallback);
    const inp = document.createElement("input");
    inp.type = "text";
    inp.className = "tos-inline-rename-inp";
    inp.value = curVal;
    inp.placeholder = fallback;
    el.textContent = "";
    el.appendChild(inp);
    inp.focus();
    inp.select();
    let committed = false;
    const commit = async (save) => {
      if (committed) return;
      committed = true;
      el.dataset.editing = "";
      if (save) {
        const nextVal = inp.value.trim();
        await this.saveConfigPatch((c) => {
          const titles = Object.assign({}, c.uiTitles || {});
          if (nextVal && nextVal !== fallback) titles[titleKey] = nextVal;
          else delete titles[titleKey];
          c.uiTitles = titles;
        });
      }
      this.render(false);
    };
    inp.onkeydown = (ev) => {
      ev.stopPropagation();
      if (ev.key === "Enter") {
        ev.preventDefault();
        commit(true);
      } else if (ev.key === "Escape") {
        ev.preventDefault();
        commit(false);
      }
    };
    inp.onblur = () => commit(true);
  }
  openUnifiedEditor(opts) {
    new UnifiedEditorModal(
      this.app,
      this,
      {
        defaultConfig: DEFAULT_CONFIG,
        defaultSymbols: DEFAULT_SIZER_SYMBOLS,
        getConfigPath: () => CONFIG_PATH,
        applyConfig
      },
      opts || { mode: "global", initialNav: this.activeTab || "global" }
    ).open();
  }
  getCommandActions() {
    const cycleSkin = async () => {
      const order = ["classic", "m3"];
      const names = { classic: "\u2694\uFE0F \u7D93\u5178\u6230\u8853", m3: "\u{1F30C} \u67D4\u548C\u661F\u7A7A" };
      const cur = normalizeTheme(this.plugin?.settings?.theme);
      const nextStyle = order[(order.indexOf(cur.style) + 1) % order.length];
      await this.plugin.saveSettings({
        ...this.plugin.settings,
        theme: { ...cur, style: nextStyle }
      });
      new import_obsidian8.Notice(`\u5DF2\u5207\u63DB\u5916\u89C0\u76AE\u819A\uFF1A${names[nextStyle]}`);
      this.render(false);
    };
    return [
      { id: "new_trade", label: "\u{1F4DD} \u5EFA\u7ACB\u55AE\u7B46\u4EA4\u6613\u5361", hint: "\u5957\u7528\u76EE\u524D\u624B\u6578\u8A66\u7B97\u53C3\u6578\u8207\u7B56\u7565", keywords: "trade \u5EFA\u55AE \u958B\u5009", run: () => this.createCard("trade") },
      { id: "new_hw", label: "\u270D\uFE0F \u5EFA\u7ACB\u88F8 K \u756B\u5716\u4F5C\u696D (HW)", hint: "\u65BC\u770B\u5716\u4F5C\u696D\u8CC7\u6599\u593E\u5EFA\u6A94", keywords: "hw \u4F5C\u696D \u756B\u5716", run: () => this.createCard("hw") },
      { id: "new_pb", label: "\u{1F3AF} \u5EFA\u7ACB A+ \u5716\u5EAB\u5361 (PB)", hint: "\u65BC Playbook \u8CC7\u6599\u593E\u5EFA\u6A94", keywords: "pb playbook \u622A\u5716", run: () => this.createCard("pb") },
      {
        id: "strat_rev", label: "\u{1F30A} \u5207\u63DB\u7B56\u7565\uFF1A\u52D5\u80FD\u56DE\u6D41\uFF08\u65B0\u4E09\u5927\u62DB\uFF09", hint: "\u540C\u6B65\u81F3\u4ECA\u65E5\u4F5C\u6230\u8207\u7B56\u7565\u8056\u7D93", keywords: "reversion \u56DE\u6D41", run: () => {
          this.activeStrategyId = "reversion";
          this.activeTab = "ops";
          this.render(false);
        }
      },
      {
        id: "strat_sq", label: "\u26A1 \u5207\u63DB\u7B56\u7565\uFF1A\u52D5\u80FD\u58D3\u7E2E\u7834\u4F4D", hint: "\u540C\u6B65\u81F3\u4ECA\u65E5\u4F5C\u6230\uFF08\u81EA\u52D5 4 \u500D\u624B\u6578\uFF09", keywords: "squeeze \u58D3\u7E2E 0721", run: () => {
          this.activeStrategyId = "squeeze";
          this.activeTab = "ops";
          this.render(false);
        }
      },
      {
        id: "strat_v7", label: "\u{1F4A7} \u5207\u63DB\u7B56\u7565\uFF1Av7.0 \u6D41\u52D5\u6027\u7CFB\u7D71", hint: "\u540C\u6B65\u81F3\u4ECA\u65E5\u4F5C\u6230\u8207\u7B56\u7565\u8056\u7D93", keywords: "v7 \u6D41\u52D5\u6027 liquidity", run: () => {
          this.activeStrategyId = "v7";
          this.activeTab = "ops";
          this.render(false);
        }
      },
      {
        id: "toggle_arrange", label: this.arrangeMode ? "\u2705 \u7D50\u675F\u4F48\u5C40\u7DE8\u6392\u6A21\u5F0F" : "\u{1F39B}\uFE0F \u958B\u555F\u4F48\u5C40\u7DE8\u6392\u5DE5\u4F5C\u5BA4", hint: "\u62D6\u66F3\u5361\u7247\u3001\u65B0\u589E\u6A21\u7D44\u3001\u63DB\u76AE\u819A\u8272\u7CFB\u8207\u539F\u5730\u6539\u540D", keywords: "arrange layout \u4F48\u5C40 \u62D6\u66F3", run: () => {
          this.arrangeMode = !this.arrangeMode;
          this.render(false);
        }
      },
      { id: "cycle_skin", label: "\u{1F3A8} \u5207\u63DB\u5916\u89C0\u76AE\u819A\uFF08\u7D93\u5178\u6230\u8853 / \u67D4\u548C\u661F\u7A7A\uFF09", hint: "\u514D\u91CD\u8F09\u5373\u6642\u5957\u7528", keywords: "theme skin \u5916\u89C0 \u76AE\u819A \u661F\u7A7A", run: cycleSkin },
      {
        id: "toggle_pb_widget",
        label: "\u{1F5BC}\uFE0F \u5207\u63DB\u4ECA\u65E5\u4F5C\u6230 A+ \u8F2A\u64AD\u5361",
        hint: "\u986F\u793A\uFF0F\u96B1\u85CF\u6BCF\u65E5\u8996\u89BA\u9328\u5B9A\u622A\u5716",
        keywords: "playbook \u8F2A\u64AD \u622A\u5716",
        run: async () => {
          const cur = normalizeTheme(this.plugin?.settings?.theme);
          await this.plugin.saveSettings({ ...this.plugin.settings, theme: { ...cur, showPlaybookWidget: !cur.showPlaybookWidget } });
          this.activeTab = "ops";
          this.render(false);
        }
      },
      { id: "open_editor", label: "\u{1F527} \u958B\u555F\u5168\u57DF\u8A2D\u5B9A\u4E2D\u5FC3", hint: "\u96D9\u6B04\u4F9D\u5206\u9801\u9806\u5E8F\u7DE8\u8F2F\u7B56\u7565\u3001\u7D00\u5F8B\u3001\u5546\u54C1\u8207\u6A21\u7D44", keywords: "edit config \u8A2D\u5B9A \u9032\u968E \u5168\u57DF", run: () => this.openUnifiedEditor({ mode: "global", initialNav: this.activeTab }) },
      { id: "open_wizard", label: "\u{1F680} \u555F\u52D5\u5B89\u88DD\u8207\u5206\u4EAB\u7CBE\u9748", hint: "3 \u6B65\u9A5F\u8A2D\u5B9A Vault \u8DEF\u5F91\u3001\u6642\u5340\u8207\u76AE\u819A", keywords: "wizard setup \u5B89\u88DD \u7CBE\u9748 \u5206\u4EAB", run: () => this.plugin?.openSetupWizard?.() },
      {
        id: "refresh_intel", label: "\u{1F504} \u5F37\u5236\u540C\u6B65\u8CA1\u7D93\u65E5\u66C6\u8207\u5373\u6642\u5831\u50F9", hint: "\u5207\u63DB\u81F3\u6BCF\u65E5\u8CC7\u8A0A\u4E26\u5F37\u5236\u5237\u65B0", keywords: "refresh intel \u65E5\u66C6 \u5831\u50F9", run: async () => {
          this.activeTab = "intel";
          await this.ensureIntelData(true);
          this.render(false);
        }
      }
    ];
  }
  async onOpen() {
    await loadGlobalDiagMetaOverrides(this.app);
    await this.render();
    this.clockTimer = window.setInterval(() => {
      if (this.isViewVisible()) this.updateClockDom();
    }, 1e3);
    this.intelAutoTimer = window.setInterval(() => {
      if (this.isViewVisible()) this.tickIntelAutoSync();
    }, 60 * 1e3);
    if (typeof document !== "undefined") {
      this._onVisChange = () => {
        if (this.isViewVisible()) this.updateClockDom();
      };
      document.addEventListener("visibilitychange", this._onVisChange);
    }
  }
  async onClose() {
    if (this.clockTimer) {
      window.clearInterval(this.clockTimer);
      this.clockTimer = null;
    }
    if (this.intelAutoTimer) {
      window.clearInterval(this.intelAutoTimer);
      this.intelAutoTimer = null;
    }
    if (this._onVisChange && typeof document !== "undefined") {
      document.removeEventListener("visibilitychange", this._onVisChange);
      this._onVisChange = null;
    }
  }
  getFm(file) {
    return this.app.metadataCache.getFileCache(file)?.frontmatter || {};
  }
  collectVaultStats() {
    const allFiles = this.app.vault.getMarkdownFiles();
    let coursesDone = 0;
    let coursesTotal = 0;
    let nextLesson = null;
    let nextSeries = "";
    const seriesStats = [];
    for (const s of ACTIVE_SERIES) {
      const matched = allFiles.filter((f) => f.path.startsWith(s.prefix) && isCourseFile(f)).sort((a, b) => a.name.localeCompare(b.name, "zh-Hant", { numeric: true }));
      let sDone = 0;
      for (const f of matched) {
        const fm = this.getFm(f);
        coursesTotal += 1;
        if (String(fm.watched).toLowerCase() === "true") {
          coursesDone += 1;
          sDone += 1;
        } else if (!nextLesson) {
          nextLesson = f;
          nextSeries = s.label;
        }
      }
      seriesStats.push({ label: s.label, moc: s.moc, done: sDone, total: matched.length });
    }
    let hwCount = 0;
    let pbCount = 0;
    const hwList = [];
    const pbList = [];
    for (const f of allFiles) {
      const inHw = f.path.startsWith(HW_DIR + "/");
      const inPb = f.path.startsWith(PB_DIR + "/");
      if (!inHw && !inPb) continue;
      if (f.name.toUpperCase().includes("README")) continue;
      const fm = this.getFm(f);
      const isExample = f.name.includes("\u7BC4\u4F8B") || String(fm.status).toLowerCase() === "example";
      const item = {
        file: f,
        name: f.basename,
        date: String(fm.date || fm.date_occurred || fm.created || "").slice(0, 10) || "-",
        symbol: String(fm.symbol || fm["\u5546\u54C1_Symbol"] || "").replace(/^.*:/, "") || "-",
        timeframe: String(fm.timeframe || ""),
        concept: String(fm.concept || ""),
        strategy: String(fm.strategy || ""),
        direction: String(fm.direction || ""),
        session: String(fm.session || ""),
        rr: Number(String(fm.max_rr ?? "").replace(/^1:/, "").trim()) || 0,
        isExample
      };
      if (inPb && (fm.type === "playbook" || f.name.toUpperCase().startsWith("PB-"))) {
        if (!isExample) pbCount += 1;
        pbList.push(item);
      } else if (inHw && (fm.type === "chart-homework" || f.name.toUpperCase().startsWith("HW-"))) {
        if (!isExample) hwCount += 1;
        hwList.push(item);
      }
    }
    hwList.sort((a, b) => a.isExample !== b.isExample ? a.isExample ? 1 : -1 : b.name.localeCompare(a.name));
    pbList.sort((a, b) => a.isExample !== b.isExample ? a.isExample ? 1 : -1 : b.name.localeCompare(a.name));
    const today = todayStr();
    const weekStart = weekStartStr();
    let todayConsecLoss = 0;
    let maxTodayConsecLoss = 0;
    let weekR = 0;
    const recentMistakes = [];
    const mistakeCounts = {};
    const tradeDetails = [];
    const openTrades = [];
    const trades = allFiles.filter((f) => f.path.startsWith(TRADE_DIR + "/") && !f.name.includes("\u7BC4\u4F8B")).sort((a, b) => a.name.localeCompare(b.name));
    for (const f of trades) {
      const fm = this.getFm(f);
      if (String(fm.status).toLowerCase() === "example") continue;
      const cache = this.app.metadataCache.getFileCache(f);
      const tags = (cache?.tags || []).map((t) => t.tag).filter((t) => t.includes("\u932F_"));
      const fmTags = Array.isArray(fm.tags) ? fm.tags.filter((t) => String(t).includes("\u932F_")) : [];
      const allErrTags = [.../* @__PURE__ */ new Set([...tags, ...fmTags.map((t) => String(t).startsWith("#") ? t : `#${t}`)])];
      if (String(fm.status).toLowerCase() === "open") {
        openTrades.push({
          file: f,
          name: f.basename,
          symbol: String(fm["\u5546\u54C1_Symbol"] || "-"),
          direction: String(fm["\u591A\u7A7A_Direction"] || "-"),
          outcome: "\u6301\u5009\u4E2D (OPEN)",
          grade: String(fm["\u4EA4\u6613\u8A55\u7D1A_Grade"] || "\u672A\u8A55\u7D1A"),
          session: String(fm["\u4EA4\u6613\u6642\u6BB5_Session"] || "\u672A\u586B"),
          setup: String(fm["\u4EA4\u6613\u7B56\u7565_Setup"] || "-"),
          lots: fm["Lot_Size"] ?? "-",
          entryPrice: Number(fm["\u9032\u5834\u50F9_Entry_Price"] || 0),
          sl: Number(fm["Planned_SL"] || 0),
          tp: Number(fm["Planned_TP"] || 0),
          obstacle: Number(fm["\u524D\u65B9\u969C\u7919_Obstacle"] || 0),
          balance: Number(fm["\u5E33\u6236\u9918\u984D_Account_Balance"] || 1e4),
          exitPrice: Number(fm["\u51FA\u5834\u50F9_Exit_Price"] || 0),
          retUsd: Number(fm["\u7372\u5229\u91D1\u984D_Return_USD"] || 0),
          fees: Number(fm["\u624B\u7E8C\u8CBB_Fees"] || 0),
          notes: String(fm["Notes_\u5099\u8A3B"] || ""),
          errTags: allErrTags,
          rVal: 0,
          netPnl: 0,
          halfRisk: Boolean(fm["\u98A8\u96AA\u780D\u534A_Half_Risk"]),
          be: Boolean(fm["\u5E73\u50F9\u4FDD\u8B77_BE"]),
          cancel2k: Boolean(fm["2K\u64A4\u55AE_2K_Cancel"]),
          overnightHalf: Boolean(fm["\u904E\u591C\u6E1B\u534A_Overnight_Half"]),
          compliant: fm["\u884C\u70BA\u5408\u898F_Compliant"] !== false,
          closeStr: String(fm["\u958B\u5009\u6642\u9593_Open_Trade"] || ""),
          isOpen: true
        });
        continue;
      }
      const closeStr = String(fm["\u5E73\u5009\u6642\u9593_Closing_Trade"] || fm["\u958B\u5009\u6642\u9593_Open_Trade"] || "");
      const datePrefix = closeStr.slice(0, 10);
      const outcome = String(fm["\u4EA4\u6613\u7D50\u679C_Outcome"] || "").toUpperCase();
      const retUsd = Number(fm["\u7372\u5229\u91D1\u984D_Return_USD"] || 0);
      const fees = Number(fm["\u624B\u7E8C\u8CBB_Fees"] || 0);
      let rVal = Number(fm["R\u500D\u6578_R_Multiple"]);
      if (Number.isNaN(rVal)) {
        const bal = Number(fm["\u5E33\u6236\u9918\u984D_Account_Balance"] || 0);
        const rPct = Number(fm["\u98A8\u96AA_Risk_Pct"] || 0);
        const oneR = bal * (rPct / 100);
        rVal = oneR > 0 ? retUsd / oneR : 0;
      }
      const openStr = String(fm["\u958B\u5009\u6642\u9593_Open_Trade"] || "");
      const rawHold = String(fm["\u6301\u5009\u6642\u9593_Holding_Time"] || "").trim();
      const holdingTime = rawHold || calcHoldingStr(openStr, fm["\u5E73\u5009\u6642\u9593_Closing_Trade"]);
      const compliant = fm["\u884C\u70BA\u5408\u898F_Compliant"] !== false;
      tradeDetails.push({
        file: f,
        name: f.basename,
        symbol: String(fm["\u5546\u54C1_Symbol"] || "-"),
        direction: String(fm["\u591A\u7A7A_Direction"] || "-"),
        outcome: String(fm["\u4EA4\u6613\u7D50\u679C_Outcome"] || "-"),
        grade: String(fm["\u4EA4\u6613\u8A55\u7D1A_Grade"] || "\u672A\u8A55\u7D1A"),
        session: String(fm["\u4EA4\u6613\u6642\u6BB5_Session"] || "\u672A\u586B"),
        setup: String(fm["\u4EA4\u6613\u7B56\u7565_Setup"] || "-"),
        lots: fm["Lot_Size"] ?? "-",
        holdingTime,
        entryPrice: Number(fm["\u9032\u5834\u50F9_Entry_Price"] || 0),
        sl: Number(fm["Planned_SL"] || 0),
        tp: Number(fm["Planned_TP"] || 0),
        obstacle: Number(fm["\u524D\u65B9\u969C\u7919_Obstacle"] || 0),
        balance: Number(fm["\u5E33\u6236\u9918\u984D_Account_Balance"] || 1e4),
        exitPrice: Number(fm["\u51FA\u5834\u50F9_Exit_Price"] || 0),
        retUsd,
        fees,
        notes: String(fm["Notes_\u5099\u8A3B"] || ""),
        errTags: allErrTags,
        rVal,
        netPnl: retUsd - fees,
        halfRisk: Boolean(fm["\u98A8\u96AA\u780D\u534A_Half_Risk"]),
        be: Boolean(fm["\u5E73\u50F9\u4FDD\u8B77_BE"]),
        cancel2k: Boolean(fm["2K\u64A4\u55AE_2K_Cancel"]),
        overnightHalf: Boolean(fm["\u904E\u591C\u6E1B\u534A_Overnight_Half"]),
        compliant,
        closeStr,
        isOpen: false
      });
      if (datePrefix >= weekStart) {
        weekR += rVal;
      }
      const isLoss = outcome.includes("LOSS") || outcome.includes("\u8667") || rVal < 0;
      if (closeStr.startsWith(today)) {
        if (isLoss) {
          todayConsecLoss += 1;
          maxTodayConsecLoss = Math.max(maxTodayConsecLoss, todayConsecLoss);
        } else {
          todayConsecLoss = 0;
        }
      }
      for (const et of allErrTags) {
        if (!mistakeCounts[et]) mistakeCounts[et] = { count: 0, lastFile: f, files: [] };
        mistakeCounts[et].count += 1;
        mistakeCounts[et].lastFile = f;
        mistakeCounts[et].files.push(f);
      }
      if (!compliant) {
        recentMistakes.push({
          file: f,
          tags: allErrTags.length ? allErrTags.join(" ") : "#\u9055\u7D00\u55AE"
        });
      }
    }
    const tradeCount = tradeDetails.length;
    const isDayBreaker = maxTodayConsecLoss >= 3;
    const isWeekBreaker = weekR <= -6;
    let breakerLevel = "ok";
    let breakerText = `\u2705 \u5168\u5009 1.0R \u6B63\u5E38\u4F5C\u6230\uFF08\u672C\u9031 ${weekR >= 0 ? "+" : ""}${weekR.toFixed(1)}R\uFF09`;
    if (isDayBreaker) {
      breakerLevel = "warn";
      breakerText = "\u{1F6A8} \u89F8\u767C\u65E5\u7194\u65B7\uFF08\u9023\u8667 3 \u55AE\uFF09\uFF1A\u4ECA\u65E5\u5F37\u5236\u95DC\u6A5F";
    } else if (isWeekBreaker) {
      breakerLevel = "warn";
      breakerText = `\u26A0\uFE0F \u89F8\u767C\u9031\u7194\u65B7\uFF08\u672C\u9031 ${weekR.toFixed(1)}R\uFF09\uFF1A\u5F37\u5236 0.5R \u534A\u5009`;
    } else if (maxTodayConsecLoss === 2) {
      breakerLevel = "caution";
      breakerText = "\u26A0\uFE0F \u9023\u8667 2 \u55AE\u8B66\u6212\uFF08\u5EFA\u8B70\u6E1B\u901F\uFF0F\u56B4\u9078\uFF09";
    } else if (tradeCount === 0) {
      breakerLevel = "standby";
      breakerText = "\u{1F9EA} \u5F85\u958B\u9996\u55AE\uFF08\u5168\u5009 1.0R \u5C31\u7DD2\uFF09";
    }
    const northStar = calcTradeMetrics(tradeDetails);
    const byGradeMap = {};
    const bySessionMap = {};
    const bySetupMap = {};
    for (const t of tradeDetails) {
      if (!byGradeMap[t.grade]) byGradeMap[t.grade] = [];
      byGradeMap[t.grade].push(t);
      if (!bySessionMap[t.session]) bySessionMap[t.session] = [];
      bySessionMap[t.session].push(t);
      if (!bySetupMap[t.setup]) bySetupMap[t.setup] = [];
      bySetupMap[t.setup].push(t);
    }
    const byGrade = Object.entries(byGradeMap).sort((a, b) => a[0].localeCompare(b[0])).map(([grade, arr]) => ({ grade, ...calcTradeMetrics(arr) }));
    const bySession = Object.entries(bySessionMap).sort((a, b) => b[1].length - a[1].length).map(([session, arr]) => ({ session, ...calcTradeMetrics(arr) }));
    const bySetup = Object.entries(bySetupMap).sort((a, b) => b[1].length - a[1].length).map(([setup, arr]) => ({ setup, ...calcTradeMetrics(arr) }));
    const recentDrcs = allFiles.filter((f) => f.path.startsWith(DRC_DIR + "/") && !f.name.includes("\u7BC4\u4F8B")).map((f) => {
      const fm = this.getFm(f);
      if (String(fm.status).toLowerCase() === "example") return null;
      return {
        file: f,
        date: String(fm.date || f.basename.slice(0, 10)),
        mentalScore: fm.mental_score ?? "-",
        dayR: fm.day_r ?? "-",
        goal: String(fm.tomorrow_one_goal || "")
      };
    }).filter(Boolean).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 7);
    const slices25 = [];
    for (let i = 0; i < Math.max(1, Math.ceil(tradeDetails.length / 25)); i++) {
      const start = i * 25;
      const chunk = tradeDetails.slice(start, start + 25);
      if (chunk.length > 0 || i === 0) {
        const label = `#${String(start + 1).padStart(3, "0")}\u2013#${String(start + 25).padStart(3, "0")}`;
        slices25.push({ label, ...calcTradeMetrics(chunk) });
      }
    }
    const postTodos = [];
    const todayStrKey = todayStr();
    const todayClosed = tradeDetails.filter((t) => String(t.closeStr || "").startsWith(todayStrKey));
    const imgExtRe = /\.(png|jpe?g|webp|gif|svg)$/i;
    for (const t of todayClosed) {
      const fc = this.app.metadataCache.getFileCache(t.file);
      const hasShot = (fc?.embeds || []).some((e) => imgExtRe.test(String(e.link || "")));
      if (!hasShot) {
        postTodos.push({ kind: "shot", label: "\u7F3A\u622A\u5716", file: t.file, detail: `${t.symbol} \xB7 ${t.name}` });
      }
      if (t.grade === "\u672A\u8A55\u7D1A" || !t.compliant && (!t.errTags || t.errTags.length === 0)) {
        postTodos.push({
          kind: "grade",
          label: !t.compliant && (!t.errTags || t.errTags.length === 0) ? "\u672A\u6A19\u932F\u56E0" : "\u672A\u8A55\u7D1A",
          file: t.file,
          detail: `${t.symbol} \xB7 ${t.name}`
        });
      }
    }
    if (todayClosed.length > 0 && !recentDrcs.some((d) => String(d.date || "").startsWith(todayStrKey))) {
      postTodos.push({ kind: "drc", label: "\u7F3A\u4ECA\u65E5 DRC", detail: todayStrKey });
    }
    return {
      coursesDone,
      coursesTotal,
      seriesStats,
      nextLesson,
      nextSeries,
      hwCount,
      pbCount,
      hwList,
      pbList,
      tradeCount,
      tradeDetails,
      openTrades,
      northStar,
      byGrade,
      bySession,
      bySetup,
      recentDrcs,
      slices25,
      weekR,
      isWeekBreaker,
      recentMistakes: recentMistakes.slice(-3).reverse(),
      mistakeCounts,
      breakerLevel,
      breakerText,
      isBreakerWarn: isDayBreaker || isWeekBreaker,
      postTodos,
      hasTodayClosed: todayClosed.length > 0
    };
  }
  updateClockDom() {
    if (!this.clockEl || !this.kzEl || !this.clockEl.isConnected) return;
    const now = /* @__PURE__ */ new Date();
    const fmt = (tz) => new Intl.DateTimeFormat("zh-TW", {
      timeZone: tz,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23"
    }).format(now);
    const nyParts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).formatToParts(now);
    const nyWeekday = nyParts.find((p) => p.type === "weekday")?.value || "";
    const nyH = Number(nyParts.find((p) => p.type === "hour")?.value || 0);
    const nyM = Number(nyParts.find((p) => p.type === "minute")?.value || 0);
    const mins = nyH * 60 + nyM;
    const isWeekendClosed = nyWeekday === "Sat" || nyWeekday === "Fri" && mins >= 17 * 60 || nyWeekday === "Sun" && mins < 17 * 60;
    this.clockEl.textContent = `\u{1F552} \u53F0\u5317 ${fmt("Asia/Taipei")} \uFF5C \u{1F5FD} \u7D10\u7D04 ${fmt("America/New_York")}`;
    let kz = "\u23F8\uFE0F \u975E Killzone";
    let ok = false;
    if (isWeekendClosed) {
      kz = "\u{1F3D6}\uFE0F \u9031\u672B\u4F11\u5E02";
    } else if (mins >= 19 * 60 && mins < 23 * 60) {
      kz = "\u{1F30F} \u4E9E\u76E4 Killzone";
      ok = true;
    } else if (mins >= 1 * 60 && mins < 5 * 60) {
      kz = "\u{1F1EC}\u{1F1E7} \u502B\u6566\u76E4 Killzone";
      ok = true;
    } else if (mins >= 9 * 60 + 30 && mins < 11 * 60) {
      kz = "\u{1F1FA}\u{1F1F8} \u7F8E\u80A1\u958B\u76E4 Killzone";
      ok = true;
    }
    this.kzEl.textContent = kz;
    this.kzEl.className = `tos-pill ${ok ? "kz" : ""}`;
  }
  async openNotePath(path, jumpHints = null) {
    const file = this.app.vault.getAbstractFileByPath(path);
    if (!(file instanceof import_obsidian8.TFile)) {
      new import_obsidian8.Notice(`\u627E\u4E0D\u5230\u6A94\u6848\uFF1A${path}`);
      return;
    }
    const parseSec = (tm) => {
      const p = String(tm || "").split(":").map(Number);
      if (p.length === 2 && !p.some(Number.isNaN)) return p[0] * 60 + p[1];
      if (p.length === 3 && !p.some(Number.isNaN)) return p[0] * 3600 + p[1] * 60 + p[2];
      return -1;
    };
    const scoreText = (txt, kws) => {
      if (!txt || !kws.length) return 0;
      const low = txt.toLowerCase();
      let score = 0;
      for (const kw of kws) {
        const k = String(kw || "").toLowerCase();
        if (k.length < 2) continue;
        if (low.includes(k)) {
          score += /\d[.:/]\d|\d+[rRkK]/.test(k) ? 10 : (/\d/.test(k) ? 6 : Math.min(4, k.length));
        }
      }
      return score;
    };
    let targetLine = -1;
    let targetHeadingLine = -1;
    if (jumpHints && ((Array.isArray(jumpHints.times) && jumpHints.times.length > 0) || (Array.isArray(jumpHints.keywords) && jumpHints.keywords.length > 0))) {
      try {
        const text = await this.app.vault.cachedRead(file);
        const lines = text.split(/\r?\n/);
        const kws = Array.isArray(jumpHints.keywords) ? jumpHints.keywords : [];
        const storyboardStart = lines.findIndex((l) => /^#{1,3}\s.*\u5206\u93E1\u8A73\u89E3/.test(l));
        const scanStart = storyboardStart >= 0 ? storyboardStart : 0;
        const tsHeadings = [];
        for (let i = scanStart; i < lines.length; i++) {
          const l = lines[i];
          if (!/^#{1,6}\s/.test(l)) continue;
          const m = l.match(/\[(\d{1,2}:\d{2}(?::\d{2})?)\]/);
          if (m) {
            const s = parseSec(m[1]);
            if (s >= 0) tsHeadings.push({ line: i, sec: s });
          }
        }
        // Step A: Build soft timestamp proximity range (no longer hard-locking out shifted note headings)
        let winStart = -1;
        let winEnd = -1;
        const reqSecs = (jumpHints.times || []).map(parseSec).filter((x) => x >= 0);
        if (reqSecs.length > 0 && tsHeadings.length > 0) {
          const tSec = reqSecs[0];
          let bestSec = -1;
          for (const h of tsHeadings) {
            if (h.sec <= tSec + 30) bestSec = h.sec;
            else break;
          }
          if (bestSec < 0) bestSec = tsHeadings[0].sec;
          const group = tsHeadings.filter((h) => h.sec === bestSec);
          if (group.length > 0) {
            winStart = group[0].line;
            const nextH = tsHeadings.find((h) => h.sec > bestSec);
            winEnd = nextH ? nextH.line : lines.length;
            targetHeadingLine = group[0].line;
          }
        }
        // Step B: Keyword-first scoring across the ENTIRE storyboard (falls back to full note if storyboard has 0 hits)
        // Timestamp proximity gives only a soft +2 bonus so stale note [MM:SS] never blocks a true keyword hit!
        if (kws.length > 0) {
          let bestLineScore = 0;
          let bestLine = -1;
          for (let i = scanStart; i < lines.length; i++) {
            const kwScore = scoreText(lines[i], kws);
            if (kwScore <= 0) continue;
            const inWindowBonus = (winStart >= 0 && i >= winStart && i < winEnd) ? 2 : 0;
            const headingBonus = /^#{1,6}\s/.test(lines[i]) ? 1 : 0;
            const sc = kwScore + inWindowBonus + headingBonus;
            if (sc > bestLineScore) {
              bestLineScore = sc;
              bestLine = i;
            }
          }
          // Fallback: if storyboard had no keyword hit at all, check summary section above storyboard
          if (bestLine < 0 && scanStart > 0) {
            for (let i = 0; i < scanStart; i++) {
              const kwScore = scoreText(lines[i], kws);
              if (kwScore > bestLineScore) {
                bestLineScore = kwScore;
                bestLine = i;
              }
            }
          }
          if (bestLine >= 0 && bestLineScore > 0) {
            targetLine = bestLine;
            if (/^#{1,6}\s/.test(lines[bestLine])) {
              targetHeadingLine = bestLine;
            }
          }
        }
        if (targetLine < 0 && targetHeadingLine >= 0) {
          targetLine = targetHeadingLine;
        }
      } catch {
      }
    }
    const leaf = this.app.workspace.getLeaf("tab");
    if (targetLine >= 0) {
      await leaf.openFile(file, {
        active: true,
        eState: {
          line: targetLine,
          cursor: { from: { line: targetLine, ch: 0 }, to: { line: targetLine, ch: 0 } }
        }
      });
      // Dual-mode scroll insurance for both Editing and Reading View
      try {
        const view = leaf.view;
        if (view?.editor?.scrollIntoView) {
          view.editor.setCursor({ line: targetLine, ch: 0 });
          view.editor.scrollIntoView({ from: { line: targetLine, ch: 0 }, to: { line: targetLine, ch: 0 } }, true);
        } else if (typeof view?.setEphemeralState === "function") {
          view.setEphemeralState({ line: targetLine, focus: true });
        }
        window.setTimeout(() => {
          try {
            if (leaf.view?.editor?.scrollIntoView) {
              leaf.view.editor.scrollIntoView({ from: { line: targetLine, ch: 0 }, to: { line: targetLine, ch: 0 } }, true);
            } else if (typeof leaf.view?.setEphemeralState === "function") {
              leaf.view.setEphemeralState({ line: targetLine });
            }
          } catch { }
        }, 120);
      } catch {
      }
    } else {
      await leaf.openFile(file);
    }
  }
  async markLessonWatched(file) {
    await this.app.fileManager.processFrontMatter(file, (fm) => {
      fm.watched = true;
    });
    new import_obsidian8.Notice(`\u2705 \u5DF2\u6A19\u8A18\u5B8C\u8AB2\uFF1A${file.basename}`);
    await this.render();
  }
  getTemplateFile(name) {
    for (const dir of [TEMPLATE_DIR, "System/Templates"]) {
      const f = this.app.vault.getAbstractFileByPath(`${dir}/${name}`);
      if (f instanceof import_obsidian8.TFile) return f;
    }
    return null;
  }
  async createCard(kind, opts = {}) {
    const files = this.app.vault.getMarkdownFiles();
    const today = todayStr();
    let targetPath = "";
    let content = "";
    if (kind === "hw") {
      let maxN = 0;
      for (const f of files) {
        const m = f.name.match(/^HW-(\d+)/i);
        if (m) maxN = Math.max(maxN, Number(m[1]));
      }
      const nextId = `HW-${String(maxN + 1).padStart(3, "0")}`;
      targetPath = `${HW_DIR}/${nextId}_\u88F8K\u7D50\u69CB\u756B\u5716.md`;
      const tpl = this.getTemplateFile("\u6A21\u677F_\u770B\u5716\u4F5C\u696D\u5361.md");
      if (tpl instanceof import_obsidian8.TFile) {
        content = (await this.app.vault.read(tpl)).replace("HW-XXX_\u89C0\u5FF5\u540D\u7A31", `${nextId}_\u88F8K\u7D50\u69CB\u756B\u5716`).replace(/<%.*?%>/g, today).replace("# \u{1F4DD} \u770B\u5716\u4F5C\u696D\u5361\uFF1A", `# \u{1F4DD} \u770B\u5716\u4F5C\u696D\u5361\uFF1A${nextId}`);
      } else {
        content = `---
title: ${nextId}_\u88F8K\u7D50\u69CB\u756B\u5716
type: chart-homework
date: ${today}
status: draft
---
# ${nextId}
`;
      }
    } else if (kind === "pb") {
      let maxN = 0;
      for (const f of files) {
        const m = f.name.match(/^PB-(\d+)/i);
        if (m) maxN = Math.max(maxN, Number(m[1]));
      }
      const nextId = `PB-${String(maxN + 1).padStart(3, "0")}`;
      targetPath = `${PB_DIR}/${nextId}_XAUUSD_\u52D5\u80FD\u56DE\u6D41A+.md`;
      const tpl = this.getTemplateFile("\u6A21\u677F_A+Playbook\u622A\u5716\u5361.md");
      if (tpl instanceof import_obsidian8.TFile) {
        content = (await this.app.vault.read(tpl)).replace(/PB-001/g, nextId).replace(/YYYY-MM-DD/g, today);
      } else {
        content = `---
type: playbook
status: active
card_id: "${nextId}"
symbol: "XAUUSD"
date_occurred: "${today}"
---
# ${nextId}
`;
      }
    } else if (kind === "trade") {
      const yy = today.slice(2).replace(/-/g, "_");
      let maxSeq = 0;
      for (const f of files) {
        const m = f.name.match(new RegExp(`^${yy}_(\\d+)`));
        if (m) maxSeq = Math.max(maxSeq, Number(m[1]));
      }
      const code = `${yy}_${String(maxSeq + 1).padStart(3, "0")}`;
      const sym = String(opts.symbol || this.calcState.symbol || "XAUUSD").trim().toUpperCase() || "XAUUSD";
      const market = SYMBOL_MARKET_MAP[sym] || "COMMODITIES";
      targetPath = `${TRADE_DIR}/${code}_${sym}.md`;
      const nowTime = nowDateTimeStr();
      const curSession = detectSessionLabel();
      const riskUsd = this.calcState.balance * (this.calcState.riskPct / 100);
      const denom = this.calcState.slPips * this.calcState.pipVal;
      const calcLots = opts.lots != null ? Number(Number(opts.lots).toFixed(2)) : denom > 0 ? Number((riskUsd / denom).toFixed(2)) : 0;
      const curStrat = ACTIVE_STRATEGIES.find((x) => x.id === this.activeStrategyId) || ACTIVE_STRATEGIES[0];
      const defaultSetup = opts.setup || curStrat?.defaultSetup || "\u52D5\u80FD\u56DE\u6D41 1";
      const tpl = this.getTemplateFile("\u6A21\u677F_\u55AE\u7B46\u4EA4\u6613\u65E5\u8A8C.md");
      if (tpl instanceof import_obsidian8.TFile) {
        content = (await this.app.vault.read(tpl)).replace(/YY_MM_DD_###/g, `${code}_${sym}`).replace(/商品_Symbol:\s*[^\r\n]*/, `\u5546\u54C1_Symbol: ${sym}`).replace(/多空_Direction:\s*[^\r\n]*/, `\u591A\u7A7A_Direction: ${opts.direction || "LONG"}`).replace(/訂單類型_Order_Type:\s*[^\r\n]*/, `\u8A02\u55AE\u985E\u578B_Order_Type: ${opts.orderType || "\u9650\u50F9\u55AE \uFF08Limit Order\uFF09"}`).replace(/市場_Market:\s*[^\r\n]*/, `\u5E02\u5834_Market: ${market}`).replace(/交易策略_Setup:\s*[^\r\n]*/, `\u4EA4\u6613\u7B56\u7565_Setup: ${defaultSetup}`).replace(/開倉時間_Open_Trade:\s*[^\r\n]*/, `\u958B\u5009\u6642\u9593_Open_Trade: ${nowTime}`).replace(/交易時段_Session:\s*[^\r\n]*/, `\u4EA4\u6613\u6642\u6BB5_Session: ${curSession}`).replace(/帳戶餘額_Account_Balance:\s*[^\r\n]*/, `\u5E33\u6236\u9918\u984D_Account_Balance: ${this.calcState.balance}`).replace(/風險_Risk_Pct:\s*[^\r\n]*/, `\u98A8\u96AA_Risk_Pct: ${this.calcState.riskPct}`).replace(/Lot_Size:\s*[^\r\n]*/, `Lot_Size: ${calcLots}`).replace(/進場價_Entry_Price:\s*[^\r\n]*/, `\u9032\u5834\u50F9_Entry_Price: ${opts.entryPrice ?? 0}`).replace(/Planned_SL:\s*[^\r\n]*/, `Planned_SL: ${opts.sl ?? 0}`).replace(/Planned_TP:\s*[^\r\n]*/, `Planned_TP: ${opts.tp ?? 0}`).replace(/前方障礙_Obstacle:\s*[^\r\n]*/, `\u524D\u65B9\u969C\u7919_Obstacle: ${opts.obstacle ?? 0}`);
        if (opts.l0Passed) {
          if (Array.isArray(opts.gateLines) && opts.gateLines.length) {
            const gateBlock = opts.gateLines.map((g) => g.desc && g.desc !== g.title ? `- [x] **${g.title}**\uFF1A${g.desc}` : `- [x] **${g.title}**`).join("\n");
            content = content.replace(
              /(## 1️⃣ 開單前 L0 核對（全過才准建卡）\r?\n\r?\n)[\s\S]*?(?=\r?\n## 2️⃣)/,
              `$1${gateBlock}
`
            );
          } else {
            content = content.replace(/^- (?:\[ \]|⬜) (\*\*)/gm, "- [x] $1");
          }
        }
        const setMdLine = (prefix, label, val) => {
          if (!val) return;
          const esc = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          content = content.replace(new RegExp(`^(${prefix}\\*\\*${esc}\\*\\*\uFF1A).*$`, "m"), `$1 ${val}`);
        };
        setMdLine("- ", "D1 \u504F\u5411", opts.d1Note);
        setMdLine("- ", "4H / 1H \u7D50\u69CB\u8207 EMA 50", opts.h4Note);
        setMdLine("- ", "5M / 1H \u5165\u5834\u89F8\u767C\u9EDE", opts.m5Note);
        if (opts.tp && opts.sl) {
          const tpSlNote = `TP ${opts.tp}${opts.obstacle ? `\uFF08\u969C\u7919 ${opts.obstacle} \u524D\uFF09` : ""} \uFF0F SL ${opts.sl}`;
          setMdLine("- ", "\u6B62\u76C8\uFF0F\u6B62\u640D\u4F9D\u64DA", tpSlNote);
        }
        setMdLine("1\\. ", "\u6700\u5927\u6F5B\u5728\u76F2\u9EDE 1", opts.devilNote1 || opts.devilNote);
        setMdLine("2\\. ", "\u6700\u5927\u6F5B\u5728\u76F2\u9EDE 2", opts.devilNote2);
        setMdLine("3\\. ", "\u9632\u79A6\u5C0D\u7B56", opts.defenseNote);
      } else {
        content = `---
type: trade-log
status: open
\u5546\u54C1_Symbol: ${sym}
\u5E02\u5834_Market: ${market}
\u4EA4\u6613\u7B56\u7565_Setup: ${defaultSetup}
\u4EA4\u6613\u6642\u6BB5_Session: ${curSession}
\u958B\u5009\u6642\u9593_Open_Trade: ${nowTime}
Lot_Size: ${calcLots}
\u98A8\u96AA_Risk_Pct: ${this.calcState.riskPct}
\u5E33\u6236\u9918\u984D_Account_Balance: ${this.calcState.balance}
---
# ${code}
`;
      }
    }
    const existing = this.app.vault.getAbstractFileByPath(targetPath);
    let createdFile = existing;
    if (!(existing instanceof import_obsidian8.TFile)) {
      createdFile = await this.app.vault.create(targetPath, content);
    }
    const leaf = this.app.workspace.getLeaf("tab");
    await leaf.openFile(createdFile);
    new import_obsidian8.Notice(`\u2705 \u5DF2\u5EFA\u7ACB\u4E26\u958B\u555F\uFF1A${createdFile.basename}`);
    await this.render();
  }
  async ensureTodayDrcFile() {
    const today = todayStr();
    const drcPath = `${DRC_DIR}/${today}_DRC.md`;
    let file = this.app.vault.getAbstractFileByPath(drcPath);
    if (!(file instanceof import_obsidian8.TFile)) {
      const tpl = this.getTemplateFile("\u6A21\u677F_\u6BCF\u65E5\u6210\u7E3E\u55AE_DRC.md");
      let baseTxt = `---
type: drc
status: draft
date: ${today}
mental_score: null
tomorrow_one_goal: ""
---
# \u{1F4CB} \u6BCF\u65E5\u6210\u7E3E\u55AE\uFF08DRC\uFF09\uFF5C${today}
`;
      if (tpl instanceof import_obsidian8.TFile) {
        baseTxt = (await this.app.vault.read(tpl)).replace(/YYYY-MM-DD/g, today);
      }
      file = await this.app.vault.create(drcPath, baseTxt);
      new import_obsidian8.Notice(`\u{1F4DD} \u5DF2\u5EFA\u7ACB\u4ECA\u65E5 DRC\uFF1A${file.basename}`);
    }
    return file;
  }
  async ensureAndSaveDrc(score, lesson, goal, markDone) {
    const today = todayStr();
    const file = await this.ensureTodayDrcFile();
    const stats = this.collectVaultStats();
    const todayClosed = (stats.tradeDetails || []).filter(
      (t) => String(t.closeStr || "").slice(0, 10) === today
    );
    const dayR = Number(todayClosed.reduce((s, x) => s + (Number(x.rVal) || 0), 0).toFixed(2));
    const dayPnlUsd = Number(todayClosed.reduce((s, x) => s + (Number(x.netPnl) || 0), 0).toFixed(2));
    const ruleViolations = todayClosed.filter((x) => !x.compliant).length;
    await this.app.fileManager.processFrontMatter(file, (fm) => {
      fm.status = markDone ? "done" : "draft";
      fm.mental_score = Number(score);
      fm.trades_count = todayClosed.length;
      fm.day_r = dayR;
      fm.day_pnl_usd = dayPnlUsd;
      fm.rule_violations = ruleViolations;
      if (goal.trim()) fm.tomorrow_one_goal = goal.trim();
    });
    if (lesson.trim()) {
      const cur = await this.app.vault.read(file);
      const block = `## \u{1F4DD} \u99D5\u99DB\u8259\u5FEB\u901F\u5FA9\u76E4
- ${lesson.trim()}
`;
      const updated = cur.includes("## \u{1F4DD} \u99D5\u99DB\u8259\u5FEB\u901F\u5FA9\u76E4") ? cur.replace(/## 📝 駕駛艙快速復盤[\s\S]*?(?=\n## |$)/, block) : `${cur.trimEnd()}

---

${block}`;
      await this.app.vault.modify(file, updated);
    }
    const rBadge = `${dayR >= 0 ? "+" : ""}${dayR.toFixed(1)}R`;
    new import_obsidian8.Notice(
      markDone ? `\u{1F3C1} \u4ECA\u65E5 DRC \u5DF2\u5B8C\u6210 (${today}\uFF5C${todayClosed.length} \u55AE ${rBadge})` : `\u{1F4BE} \u5DF2\u66AB\u5B58 DRC \u8349\u7A3F (${today}\uFF5C${todayClosed.length} \u55AE ${rBadge})`
    );
    await this.render();
  }
  scheduleSaveCalc() {
    if (this.saveTimer) window.clearTimeout(this.saveTimer);
    this.saveTimer = window.setTimeout(() => {
      this.plugin.saveSettings(this.calcState);
    }, 250);
  }
  getNyClockMeta() {
    const now = /* @__PURE__ */ new Date();
    const ny = getNyParts(now);
    const isDST = ny.tzName === "EDT";
    const mins = ny.hour * 60 + ny.minute;
    const isWeekendClosed = ny.weekday === "Sat" || ny.weekday === "Fri" && mins >= 17 * 60 || ny.weekday === "Sun" && mins < 17 * 60;
    let activeKz = "\u975E Killzone\uFF08\u89C0\u671B\uFF0F\u7B49\u7D50\u69CB\uFF09";
    let inKz = false;
    if (isWeekendClosed) activeKz = "\u9031\u672B\u4F11\u5E02";
    else if (mins >= 19 * 60 && mins < 23 * 60) {
      activeKz = "\u{1F30F} \u4E9E\u76E4 Killzone (19:00\u201323:00 NY)";
      inKz = true;
    } else if (mins >= 1 * 60 && mins < 5 * 60) {
      activeKz = "\u{1F1EC}\u{1F1E7} \u502B\u6566\u76E4 Killzone (01:00\u201305:00 NY)";
      inKz = true;
    } else if (mins >= 9 * 60 + 30 && mins < 11 * 60) {
      activeKz = "\u{1F1FA}\u{1F1F8} \u7F8E\u80A1\u958B\u76E4 Killzone (09:30\u201311:00 NY)";
      inKz = true;
    }
    const weekdayTips = [];
    if (ny.weekday === "Mon" || ny.weekday === "Tue") {
      weekdayTips.push("\u{1F4CC} \u9031\u4E00\uFF0F\u4E8C\u898F\u5247\uFF1A\u6536\u958B\u76E4\u8DF3\u7A7A\u7121\u8996\uFF080918/1030/1103\uFF09");
    }
    if (ny.weekday === "Fri") {
      weekdayTips.push("\u{1F3D6}\uFE0F \u9031\u4E94\u907F\u96AA\u63D0\u9192\uFF1A\u76E1\u91CF\u65BC\u6536\u76E4\u524D\u5E73\u5009\uFF0C\u4E0D\u6301\u5009\u904E\u9031\u672B\u8CED\u8DF3\u7A7A");
    }
    if (!isDST) {
      weekdayTips.push("\u2744\uFE0F \u51AC\u4EE4\u6642\u9593 (EST)\uFF1A\u7F8E\u80A1\u958B\u76E4\u5EF6\u5F8C 1 \u5C0F\u6642\uFF08\u53F0\u5317 22:30\uFF09");
    } else {
      weekdayTips.push("\u2600\uFE0F \u590F\u4EE4\u6642\u9593 (EDT)\uFF1A\u7F8E\u80A1\u958B\u76E4\uFF08\u53F0\u5317 21:30\uFF09");
    }
    return { now, ny, isDST, mins, isWeekendClosed, activeKz, inKz, weekdayTips };
  }
  async fetchTvCalendarEvents() {
    const now = /* @__PURE__ */ new Date();
    const fromIso = new Date(now.getTime() - 4 * 864e5).toISOString().slice(0, 10) + "T00:00:00.000Z";
    const toIso = new Date(now.getTime() + 10 * 864e5).toISOString().slice(0, 10) + "T23:59:59.000Z";
    const url = `https://economic-calendar.tradingview.com/events?from=${encodeURIComponent(fromIso)}&to=${encodeURIComponent(toIso)}&countries=US,EU,GB,JP,AU,CA,CH,NZ`;
    const resp = await (0, import_obsidian8.requestUrl)({
      url,
      method: "GET",
      headers: {
        "Origin": "https://www.tradingview.com",
        "Referer": "https://www.tradingview.com/",
        "Accept": "application/json"
      }
    });
    const list = Array.isArray(resp.json?.result) ? resp.json.result : Array.isArray(resp.json) ? resp.json : [];
    return list.map((it) => {
      const unit = it.unit ? String(it.unit) : "";
      const fmtNum = (v) => v == null || v === "" ? "" : `${v}${unit}`;
      return {
        title: it.title || "",
        country: it.currency || "",
        tsMs: Date.parse(it.date),
        impact: Number(it.importance) >= 1 ? "High" : Number(it.importance) === 0 ? "Medium" : "Low",
        actual: fmtNum(it.actual),
        forecast: fmtNum(it.forecast) || "-",
        previous: fmtNum(it.previous) || "-"
      };
    });
  }
  async fetchCalendarData() {
    let sourceItems = [];
    let sourceName = "";
    try {
      const tvList = await this.fetchTvCalendarEvents();
      if (Array.isArray(tvList) && tvList.length) {
        sourceItems = tvList.map((t) => ({ ...t, actual: t.actual || "-" }));
        sourceName = "TradingView";
      }
    } catch (_) {
      sourceItems = [];
    }
    if (!sourceItems.length) {
      const ffUrl = "https://nfs.faireconomy.media/ff_calendar_thisweek.json";
      const ffResp = await (0, import_obsidian8.requestUrl)({
        url: ffUrl,
        method: "GET",
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
          "Accept": "application/json"
        }
      });
      const raw = Array.isArray(ffResp?.json) ? ffResp.json : [];
      sourceItems = raw.map((e) => ({
        title: e.title || "",
        country: e.country || "",
        impact: e.impact || "",
        forecast: e.forecast || "-",
        previous: e.previous || "-",
        actual: e.actual || "-",
        tsMs: Date.parse(e.date)
      }));
      if (sourceItems.length) sourceName = "ForexFactory \u5099\u63F4";
    }
    if (!sourceItems.length) throw new Error("\u65E5\u66C6\u4F86\u6E90\u66AB\u6642\u7121\u56DE\u61C9\uFF0C\u8ACB\u7A0D\u5F8C\u5237\u65B0\u6216\u9EDE\u53F3\u4E0A\u89D2\u958B\u555F ForexFactory \u539F\u7AD9");
    this.intelState.calSource = sourceName;
    const fmtTw = (ms) => {
      const parts = new Intl.DateTimeFormat("zh-TW", {
        timeZone: "Asia/Taipei",
        month: "2-digit",
        day: "2-digit",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23"
      }).formatToParts(new Date(ms));
      const g = (k) => parts.find((p) => p.type === k)?.value || "";
      const wd = g("weekday").replace("\u9031", "");
      return `${g("month")}/${g("day")} (${wd}) ${g("hour")}:${g("minute")}`;
    };
    const fmtNy = (ms) => {
      const parts = new Intl.DateTimeFormat("zh-TW", {
        timeZone: "America/New_York",
        month: "2-digit",
        day: "2-digit",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23"
      }).formatToParts(new Date(ms));
      const g = (k) => parts.find((p) => p.type === k)?.value || "";
      const wd = g("weekday").replace("\u9031", "");
      return `${g("month")}/${g("day")} (${wd}) ${g("hour")}:${g("minute")}`;
    };
    return sourceItems.filter((e) => INTEL_CURRENCIES.has(e.country) && (e.impact === "High" || e.impact === "Medium")).map((e) => {
      const tsMs = e.tsMs;
      const nyP = getNyParts(new Date(tsMs));
      const cls = classifyCalendarEvent(e.title, e.impact);
      const rawTitle = e.title || "";
      return {
        title: rawTitle,
        zhTitle: translateCalendarTitle(rawTitle),
        country: e.country || "",
        ccyBadge: INTEL_CCY_BADGE[e.country] || e.country || "",
        impact: e.impact || "",
        actual: e.actual || "-",
        forecast: e.forecast || "-",
        previous: e.previous || "-",
        tsMs,
        nyDateStr: nyP.dateStr,
        nyTimeText: fmtNy(tsMs),
        twTimeText: fmtTw(tsMs),
        ...cls
      };
    }).sort((a, b) => a.tsMs - b.tsMs);
  }
  async fetchOneMarket(spec) {
    const hosts = ["query1.finance.yahoo.com", "query2.finance.yahoo.com"];
    let result = null;
    let lastErr = null;
    for (const host of hosts) {
      try {
        const url = `https://${host}/v8/finance/chart/${encodeURIComponent(spec.ticker)}?interval=1h&range=10d`;
        const resp = await (0, import_obsidian8.requestUrl)({
          url,
          method: "GET",
          headers: {
            Accept: "application/json",
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
          }
        });
        const r = resp.json?.chart?.result?.[0];
        if (r) {
          result = r;
          break;
        }
        lastErr = new Error(`${spec.symbol} \u7121\u56DE\u50B3\u8CC7\u6599`);
      } catch (e) {
        lastErr = e;
      }
    }
    if (!result) throw lastErr instanceof Error ? lastErr : new Error(String(lastErr || `${spec.symbol} \u7121\u56DE\u50B3\u8CC7\u6599`));
    const meta = result.meta || {};
    const timestamps = result.timestamp || [];
    const quote = result.indicators?.quote?.[0] || {};
    const highs = quote.high || [];
    const lows = quote.low || [];
    const closes = quote.close || [];
    const dayBuckets = /* @__PURE__ */ new Map();
    const asianBars = [];
    for (let i = 0; i < timestamps.length; i++) {
      const h = highs[i];
      const l = lows[i];
      const c = closes[i];
      if (h == null || l == null) continue;
      const tsSec = timestamps[i];
      const dKey = getForexTradingDayKey(tsSec);
      if (!dayBuckets.has(dKey)) dayBuckets.set(dKey, { high: h, low: l, close: c });
      else {
        const b = dayBuckets.get(dKey);
        if (h > b.high) b.high = h;
        if (l < b.low) b.low = l;
        if (c != null) b.close = c;
      }
      const ny = getNyParts(new Date(tsSec * 1e3));
      if (ny.hour >= 19 && ny.hour < 23) {
        asianBars.push({ dKey, high: h, low: l });
      }
    }
    const sortedDays = Array.from(dayBuckets.keys()).sort();
    const todayKey = sortedDays[sortedDays.length - 1];
    const yestKey = sortedDays.length >= 2 ? sortedDays[sortedDays.length - 2] : null;
    const todayB = todayKey ? dayBuckets.get(todayKey) : null;
    const yestB = yestKey ? dayBuckets.get(yestKey) : null;
    const latestAsian = asianBars.filter((x) => x.dKey === todayKey);
    const fallbackAsian = latestAsian.length ? latestAsian : asianBars.slice(-4);
    const asianH = fallbackAsian.length ? Math.max(...fallbackAsian.map((x) => x.high)) : null;
    const asianL = fallbackAsian.length ? Math.min(...fallbackAsian.map((x) => x.low)) : null;
    const prevWeekDays = sortedDays.slice(Math.max(0, sortedDays.length - 6), Math.max(0, sortedDays.length - 1));
    const pwh = prevWeekDays.length ? Math.max(...prevWeekDays.map((k) => dayBuckets.get(k).high)) : null;
    const pwl = prevWeekDays.length ? Math.min(...prevWeekDays.map((k) => dayBuckets.get(k).low)) : null;
    const price = Number(meta.regularMarketPrice ?? todayB?.close ?? 0);
    const prevClose = Number(yestB?.close ?? meta.chartPreviousClose ?? price);
    const chgPct = prevClose > 0 ? (price - prevClose) / prevClose * 100 : 0;
    const pdh = yestB ? yestB.high : null;
    const pdl = yestB ? yestB.low : null;
    const touchedPDH = Boolean(todayB && pdh != null && todayB.high >= pdh);
    const touchedPDL = Boolean(todayB && pdl != null && todayB.low <= pdl);
    return {
      ...spec,
      price,
      chgPct,
      pdh,
      pdl,
      touchedPDH,
      touchedPDL,
      asianH,
      asianL,
      pwh,
      pwl
    };
  }
  async fetchTvRealtimeQuotes() {
    const specs = this.intelState.showBtc ? [...INTEL_SYMBOL_MAP, INTEL_BTC_SPEC] : INTEL_SYMBOL_MAP;
    const tickers = specs.map((s) => s.tvTicker).filter(Boolean);
    const out = /* @__PURE__ */ new Map();
    if (!tickers.length) return out;
    const resp = await (0, import_obsidian8.requestUrl)({
      url: "https://scanner.tradingview.com/global/scan",
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        symbols: { tickers, query: { types: [] } },
        columns: ["name", "close", "change", "high", "low"]
      })
    });
    const rows = resp.json?.data || [];
    for (const row of rows) {
      const d = row.d || [];
      if (d.length >= 5 && d[1] != null) {
        out.set(row.s, {
          price: Number(d[1]),
          chgPct: Number(d[2] ?? 0),
          high: d[3] != null ? Number(d[3]) : null,
          low: d[4] != null ? Number(d[4]) : null
        });
      }
    }
    return out;
  }
  async tickIntelAutoSync() {
    if (this.activeTab !== "intel" || !this.intelState.autoSync || this.intelState.loading) return;
    if (typeof document !== "undefined" && document.hidden) return;
    const meta = this.getNyClockMeta();
    if (meta.isWeekendClosed && !this.intelState.showBtc) return;
    if (!this.intelState.markets.length) return;
    try {
      const tvMap = await this.fetchTvRealtimeQuotes();
      if (!tvMap || !tvMap.size) return;
      this.intelState.lastLiveAt = Date.now();
      const targets = [...this.intelState.markets, ...this.intelState.btcMarket ? [this.intelState.btcMarket] : []];
      for (const m of targets) {
        const live = m.tvTicker ? tvMap.get(m.tvTicker) : null;
        if (!live) continue;
        m.price = live.price;
        m.chgPct = live.chgPct;
        m.isLiveOanda = true;
        if (!m.isFuturesStruct) {
          if (m.pdh != null && live.high != null && live.high >= m.pdh) m.touchedPDH = true;
          if (m.pdl != null && live.low != null && live.low <= m.pdl) m.touchedPDL = true;
        }
        const refs = this.intelDomRefs.get(m.symbol);
        if (refs) {
          const f = (v) => v != null ? Number(v).toFixed(m.dec) : "-";
          if (refs.priceEl) refs.priceEl.textContent = f(m.price);
          if (refs.chgEl) {
            refs.chgEl.className = `tos-pill ${m.chgPct >= 0 ? "ok" : "warn"}`;
            refs.chgEl.textContent = `${m.chgPct >= 0 ? "+" : ""}${m.chgPct.toFixed(2)}%`;
          }
          if (refs.touchEl) {
            if (m.touchedPDH || m.touchedPDL) {
              const flags = [m.touchedPDH ? "\u7834PDH" : "", m.touchedPDL ? "\u7834PDL" : ""].filter(Boolean).join(" & ");
              refs.touchEl.className = "tos-pill warn";
              refs.touchEl.textContent = `\u{1F534} \u4ECA\u65E5\u5DF2\u89F8\u78B0 (${flags})`;
            } else {
              refs.touchEl.className = "tos-pill ok";
              refs.touchEl.textContent = "\u{1F7E2} \u5C1A\u672A\u89F8\u78B0 PDH/L";
            }
          }
        }
      }
      if (this.intelSyncTimeEl && this.intelSyncTimeEl.isConnected) {
        const t = new Date(this.intelState.lastLiveAt).toLocaleTimeString("zh-TW", { hour12: false });
        this.intelSyncTimeEl.textContent = `\u6700\u5F8C\u66F4\u65B0\uFF1A${t}`;
      }
    } catch (_e) {
    }
  }
  async ensureIntelData(force = false) {
    if (this.intelState.loading) return;
    const now = Date.now();
    const needCal = force || !this.intelState.calendar.length || now - this.intelState.lastCalAt > 30 * 60 * 1e3;
    const needMkt = force || !this.intelState.markets.length || now - this.intelState.lastMktAt > 5 * 60 * 1e3;
    const needBtc = this.intelState.showBtc && (force || !this.intelState.btcMarket || now - this.intelState.lastMktAt > 5 * 60 * 1e3);
    const needLive = force || !this.intelState.markets.length || this.intelState.showBtc && !this.intelState.btcMarket || now - this.intelState.lastLiveAt > 30 * 1e3;
    if (!needCal && !needMkt && !needBtc && !needLive) return;
    this.intelState.loading = true;
    this.intelState.attempted = true;
    try {
      const tasks = [];
      let tvMap = null;
      let tvErr = "";
      let yahooOkList = null;
      let yahooErr = "";
      if (needCal) {
        tasks.push(
          this.fetchCalendarData().then(async (cal) => {
            this.intelState.calendar = cal;
            this.intelState.lastCalAt = Date.now();
            this.intelState.calError = "";
            this.intelState.calNotice = "";
            if (this.plugin?.saveSettings) {
              await this.plugin.saveSettings({
                ...this.plugin.settings,
                calCacheAt: this.intelState.lastCalAt,
                calCacheData: cal
              });
            }
          }).catch((e) => {
            const msg = String(e?.message || e);
            if (this.intelState.calendar.length) {
              this.intelState.calError = "";
              this.intelState.calNotice = msg.includes("429") ? "\u23F3 ForexFactory \u66AB\u6642\u9650\u6D41 (429)\uFF0C\u76EE\u524D\u986F\u793A\u672C\u5730\u5FEB\u53D6\u65E5\u66C6" : `\u23F3 \u65E5\u66C6\u66F4\u65B0\u66AB\u7DE9\uFF0C\u76EE\u524D\u986F\u793A\u672C\u5730\u5FEB\u53D6`;
            } else {
              this.intelState.calError = msg.includes("429") ? "ForexFactory \u8ACB\u6C42\u904E\u65BC\u983B\u7E41 (429 \u9650\u6D41)\uFF0C\u8ACB\u975C\u5F85\u6578\u5206\u9418\u5F8C\u518D\u9EDE\u5237\u65B0" : msg;
            }
          })
        );
      }
      if (needLive) {
        tasks.push(
          this.fetchTvRealtimeQuotes().then((m) => {
            tvMap = m;
            this.intelState.lastLiveAt = Date.now();
          }).catch((e) => {
            tvMap = null;
            tvErr = String(e?.message || e || "");
          })
        );
      }
      if (needMkt) {
        tasks.push(
          Promise.allSettled(INTEL_SYMBOL_MAP.map((s) => this.fetchOneMarket(s))).then((resList) => {
            const okList = resList.filter((r) => r.status === "fulfilled").map((r) => r.value);
            if (okList.length) {
              yahooOkList = okList;
            } else {
              const firstFail = resList.find((r) => r.status === "rejected");
              yahooErr = firstFail && firstFail.status === "rejected" ? String(firstFail.reason?.message || firstFail.reason || "") : "\u7121\u56DE\u50B3\u8CC7\u6599";
            }
          })
        );
      }
      if (needBtc) {
        tasks.push(
          this.fetchOneMarket(INTEL_BTC_SPEC).then((bm) => {
            this.intelState.btcMarket = bm;
          }).catch(() => {
          })
        );
      }
      await Promise.all(tasks);
      if (needMkt) {
        if (yahooOkList && yahooOkList.length) {
          this.intelState.markets = yahooOkList;
          this.intelState.lastMktAt = Date.now();
          this.intelState.mktError = "";
          this.intelState.mktNotice = "";
        } else if (tvMap && tvMap.size) {
          this.intelState.markets = INTEL_SYMBOL_MAP.map((spec) => {
            const live = spec.tvTicker ? tvMap.get(spec.tvTicker) : null;
            return {
              ...spec,
              price: live ? live.price : 0,
              chgPct: live ? live.chgPct : 0,
              pdh: null,
              pdl: null,
              touchedPDH: false,
              touchedPDL: false,
              asianH: null,
              asianL: null,
              pwh: null,
              pwl: null,
              isLiveOanda: Boolean(live)
            };
          }).filter((x) => x.price > 0);
          if (this.intelState.markets.length) {
            this.intelState.lastMktAt = Date.now();
            this.intelState.mktError = "";
            this.intelState.mktNotice = "\u23F3 \u7D50\u69CB\u4F4D\u4F86\u6E90\u66AB\u6642\u7121\u56DE\u61C9\uFF0C\u76EE\u524D\u986F\u793A TradingView \u5373\u6642\u5831\u50F9";
          }
        }
        if (!yahooOkList?.length && !(tvMap && tvMap.size && this.intelState.markets.length)) {
          const reason = [yahooErr ? `Yahoo: ${yahooErr}` : "", tvErr ? `TV: ${tvErr}` : ""].filter(Boolean).join("\uFF5C") || "\u5831\u50F9\u4F86\u6E90\u66AB\u6642\u7121\u56DE\u61C9";
          if (this.intelState.markets.length) {
            this.intelState.mktError = "";
            this.intelState.mktNotice = `\u23F3 \u5831\u50F9\u66F4\u65B0\u66AB\u7DE9\uFF0C\u76EE\u524D\u986F\u793A\u4E0A\u6B21\u5FEB\u53D6\uFF08${reason}\uFF09`;
          } else {
            this.intelState.mktError = reason;
          }
        }
        if (this.intelState.markets.length && this.plugin?.saveSettings) {
          await this.plugin.saveSettings({
            ...this.plugin.settings,
            mktCacheAt: this.intelState.lastMktAt,
            mktCacheData: this.intelState.markets
          });
        }
      }
      if (tvMap && tvMap.size) {
        const targets = [...this.intelState.markets, ...this.intelState.btcMarket ? [this.intelState.btcMarket] : []];
        for (const m of targets) {
          const live = m.tvTicker ? tvMap.get(m.tvTicker) : null;
          if (live) {
            m.price = live.price;
            m.chgPct = live.chgPct;
            m.isLiveOanda = true;
            if (!m.isFuturesStruct) {
              if (m.pdh != null && live.high != null && live.high >= m.pdh) m.touchedPDH = true;
              if (m.pdl != null && live.low != null && live.low <= m.pdl) m.touchedPDL = true;
            }
          }
        }
      }
    } finally {
      this.intelState.loading = false;
    }
  }
  renderIntelBanner(wrap) {
    const host = wrap.createDiv({ cls: "tos-intel-banner-host" });
    const paint = () => {
      host.empty();
      const meta = this.getNyClockMeta();
      const todayNy = meta.ny.dateStr;
      const nowMs = Date.now();
      const todayHighs = this.intelState.calendar.filter(
        (e) => e.nyDateStr === todayNy && isCoreCalendarEvent(e)
      );
      const todaySecondaryCount = this.intelState.calendar.filter(
        (e) => e.nyDateStr === todayNy && e.impact === "High" && !isCoreCalendarEvent(e)
      ).length;
      const hasPendingHigh = todayHighs.some((e) => e.tsMs > nowMs - 15 * 60 * 1e3);
      const bannerTone = !this.intelState.calendar.length && this.intelState.loading ? "" : todayHighs.length ? hasPendingHigh ? "is-ban" : "" : this.intelState.calError ? "is-warn" : "is-ok";
      const banner = host.createDiv({
        cls: `tos-intel-banner ${bannerTone}`.trim()
      });
      const left = banner.createDiv({ cls: "tos-intel-banner-left" });
      if (!this.intelState.calendar.length && this.intelState.loading) {
        left.createSpan({ text: "\u{1F4E1} \u6B63\u5728\u540C\u6B65\u4ECA\u65E5\u7D05\u6A19\u907F\u96F7\u65E5\u66C6..." });
      } else if (todayHighs.length) {
        const nextEv = todayHighs.find((e) => e.tsMs > nowMs - 15 * 60 * 1e3) || todayHighs[0];
        const cd = formatCountdown(nextEv.tsMs, nowMs);
        const labelTitle = nextEv.zhTitle && nextEv.zhTitle !== nextEv.title ? `${nextEv.zhTitle} (${nextEv.title})` : nextEv.title;
        left.createSpan({
          text: `${nextEv.tag}\uFF5C\u4ECA\u65E5 ${todayHighs.length} \u7B46\u7D05\u6A19\uFF1A${nextEv.ccyBadge || nextEv.country} ${labelTitle}\uFF08\u53F0\u5317 ${nextEv.twTimeText.slice(6)} \xB7 ${cd.text}\uFF09`
        });
      } else if (this.intelState.calError) {
        left.createSpan({ text: `\u26A0\uFE0F \u7D05\u6A19\u65E5\u66C6\u96E2\u7DDA\uFF08${this.intelState.calError}\uFF09` });
      } else {
        const extraNote = todaySecondaryCount > 0 ? `\uFF08\u5DF2\u7565\u904E ${todaySecondaryCount} \u7B46\u6B21\u7D1A\u7D05\u6A19\uFF09` : "";
        left.createSpan({ text: `\u{1F7E2} \u4ECA\u65E5\u7121 USD/EUR/GBP/JPY \u6838\u5FC3\u7D05\u6A19\u6578\u64DA\uFF5C\u74B0\u5883\u4E7E\u6DE8\u53EF\u4F9D 0721 \u57F7\u884C${extraNote}` });
      }
      if (meta.weekdayTips.length) {
        left.createSpan({ cls: "tos-intel-banner-tip", text: meta.weekdayTips[0] });
      }
    };
    paint();
    if (!this.intelState.calendar.length && !this.intelState.loading) {
      this.ensureIntelData(false).then(() => {
        if (this.activeTab === "ops" && host.isConnected) paint();
      });
    }
  }
  buildIntelBriefingText(stats = null) {
    const meta = this.getNyClockMeta();
    const todayNy = meta.ny.dateStr;
    const todayHighs = this.intelState.calendar.filter((e) => e.nyDateStr === todayNy && isCoreCalendarEvent(e));
    const openTrades = Array.isArray(stats?.openTrades) ? stats.openTrades : [];
    const breakerLine = stats?.breakerText || "\u672A\u8F09\u5165\uFF08\u8ACB\u65BC\u5DE5\u4F5C\u53F0\u78BA\u8A8D 1016 \u72C0\u614B\uFF09";
    const openLine = openTrades.length ? openTrades.map((t) => `${t.symbol} ${t.direction} (${t.setup})`).join("\u3001") : "\u7A7A\u624B\u7121\u6301\u5009";
    const lines = [
      `# \u{1F4E1} Trading OS \u6BCF\u65E5\u76E4\u524D\u7C21\u5831 (${todayNy} NY / ${meta.isDST ? "\u590F\u4EE4 EDT" : "\u51AC\u4EE4 EST"})`,
      `- \u6642\u6BB5\u72C0\u614B\uFF1A${meta.activeKz}`,
      ...meta.weekdayTips.map((t) => `- ${t}`),
      "",
      "## \u{1F6E1}\uFE0F 1016 \u98A8\u63A7\u8207\u7194\u65B7\u72C0\u614B",
      `- \u7194\u65B7\u72C0\u614B\uFF1A${breakerLine}`,
      `- \u672C\u9031\u7D2F\u8A08\uFF1A${stats && typeof stats.weekR === "number" ? `${stats.weekR >= 0 ? "+" : ""}${stats.weekR.toFixed(1)}R` : "-"}`,
      `- \u7576\u524D\u6301\u5009\uFF1A${openLine}`,
      "",
      "## \u{1F534} \u4ECA\u65E5\u7D05\u6A19\u6578\u64DA\u907F\u96F7",
      ...todayHighs.length ? todayHighs.map((e) => `- [${e.country}] ${e.zhTitle || e.title} (${e.title})\uFF5C\u53F0\u5317 ${e.twTimeText}\uFF5C${e.tag}\uFF08${e.rule}\uFF09`) : ["- \u{1F7E2} \u4ECA\u65E5\u7121\u6838\u5FC3\u7D05\u6A19\u6578\u64DA"],
      "",
      "## \u{1F4CA} 6 \u5927\u54C1\u7A2E\u7D50\u69CB\u53C3\u8003\u4F4D\uFF08PDH/PDL & \u4E9E\u76E4\u9AD8\u4F4E\uFF09",
      ...this.intelState.markets.map((m) => {
        const f = (v) => v != null ? Number(v).toFixed(m.dec) : "-";
        const touch = m.touchedPDH || m.touchedPDL ? "\u26A0\uFE0F\u5DF2\u89F8\u78B0PDH/L" : "\u{1F7E2}\u672A\u89F8\u78B0";
        return `- ${m.badge || ""} **${m.symbol}**: \u73FE\u50F9 ${f(m.price)} (${m.chgPct >= 0 ? "+" : ""}${m.chgPct.toFixed(2)}%) | PDH ${f(m.pdh)} / PDL ${f(m.pdl)} [${touch}] | \u4E9E\u76E4 ${f(m.asianH)} / ${f(m.asianL)}`;
      })
    ];
    return lines.join("\n");
  }
  saveBriefingSnapshot(stats = null) {
    if (!this.intelState.calendar.length && !this.intelState.markets.length) return;
    const text = this.buildIntelBriefingText(stats);
    if (this._lastBriefingSnapshot === text) return;
    this._lastBriefingSnapshot = text;
    try {
      this.app.vault.adapter.write("System/latest_briefing.md", text).catch(() => {
      });
    } catch (_) {
    }
  }
  copyIntelBriefing(stats = null) {
    const text = this.buildIntelBriefingText(stats);
    this.saveBriefingSnapshot(stats);
    navigator.clipboard.writeText(text);
    new import_obsidian8.Notice("\u{1F4CB} \u5DF2\u8907\u88FD\u4ECA\u65E5\u76E4\u524D\u7C21\u5831\uFF08\u542B 1016 \u7194\u65B7\u72C0\u614B\uFF09\u5230\u526A\u8CBC\u7C3F\uFF01");
  }
  async renderIntelTab(wrap, stats) {
    const liveStale = Date.now() - (this.intelState.lastLiveAt || 0) > 30 * 1e3;
    if (!this.intelState.calendar.length && !this.intelState.markets.length && !this.intelState.loading && !this.intelState.attempted) {
      const loadingBox = wrap.createDiv({ cls: "tos-card" });
      loadingBox.createDiv({ text: "\u23F3 \u6B63\u5728\u540C\u6B65\u8CA1\u7D93\u907F\u96F7\u65E5\u66C6\u8207\u5373\u6642\u5831\u50F9..." });
      await this.ensureIntelData(false);
      if (this.activeTab === "intel") {
        this.render(false);
      }
      return;
    } else if (liveStale && !this.intelState.loading && !this.intelState.mktError) {
      this.ensureIntelData(false).then(() => {
        if (this.activeTab === "intel" && wrap.isConnected) this.render(false);
      });
    }
    const meta = this.getNyClockMeta();
    this.saveBriefingSnapshot(stats);
    const board = this.makeBoardHost(wrap, "intel");
    const scratch = document.createElement("div");
    const ctrl = scratch.createDiv({ cls: "tos-card tos-intel-ctrl" });
    const ctrlTitle = ctrl.createDiv({ cls: "tos-card-title" });
    ctrlTitle.createSpan({ text: uiTitle("card_intel_ctrl", "\u{1F4E1} Allen \u6BCF\u65E5\u5373\u6642\u4F5C\u6230\u8CC7\u8A0A") });
    const lastUpdateMs = Math.max(this.intelState.lastLiveAt || 0, this.intelState.lastMktAt || 0);
    const syncText = lastUpdateMs ? `\u540C\u6B65 ${new Date(lastUpdateMs).toLocaleTimeString("zh-TW", { hour12: false })}` : "\u5C1A\u672A\u540C\u6B65";
    const ctrlRight = ctrlTitle.createDiv({ cls: "tos-row" });
    this.intelSyncTimeEl = ctrlRight.createSpan({ cls: "tos-badge neutral", text: syncText });
    const btnCopy = ctrlRight.createEl("button", { cls: "tos-ghost-btn tos-sec-act-btn", text: "\u{1F4CB} \u8907\u88FD\u76E4\u524D\u7C21\u5831" });
    btnCopy.onclick = () => this.copyIntelBriefing(stats);
    const tipsList = ctrl.createDiv({ cls: "tos-intel-tip-list" });
    for (const t of meta.weekdayTips) {
      tipsList.createDiv({ cls: "tos-intel-tip-item", text: t });
    }
    const tzCard = scratch.createDiv({ cls: "tos-card" });
    const tzHead = tzCard.createDiv({ cls: "tos-card-title" });
    const tzTitleLeft = tzHead.createDiv({ cls: "tos-row" });
    tzTitleLeft.createSpan({ text: uiTitle("card_intel_tz", "\u{1F552} \u7D10\u7D04\u57FA\u6E96\u6642\u5340\u3001Killzones") });
    tzHead.createSpan({ cls: "tos-badge neutral tos-tz-badge", text: `\u{1F552} ${getDayCutoffBadgeText()}` });
    const tzGrid = tzCard.createDiv({ cls: "tos-intel-tz-grid" });
    const parseHHMM = (s) => {
      const m = String(s || "").trim().match(/^(\d{1,2}):(\d{2})$/);
      if (!m) return null;
      const h = Number(m[1]);
      const mm = Number(m[2]);
      if (h < 0 || h > 23 || mm < 0 || mm > 59) return null;
      return h * 60 + mm;
    };
    const fmtHHMM = (mins) => {
      const n = (mins % 1440 + 1440) % 1440;
      return `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`;
    };
    const kzList = ACTIVE_KILLZONES.length ? ACTIVE_KILLZONES : DEFAULT_KILLZONES;
    const dstOffsetMins = meta.isDST ? 12 * 60 : 13 * 60;
    for (const kz of kzList) {
      const sMin = parseHHMM(kz.nyStart);
      const eMin = parseHHMM(kz.nyEnd);
      const nyText = sMin !== null && eMin !== null ? `${fmtHHMM(sMin)}\u2013${fmtHHMM(eMin)} NY` : `${kz.nyStart || "--"}\u2013${kz.nyEnd || "--"} NY`;
      const twText = sMin !== null && eMin !== null ? `\u53F0\u5317 ${fmtHHMM(sMin + dstOffsetMins)}\u2013${fmtHHMM(eMin + dstOffsetMins)}` : "\u53F0\u5317 --";
      const inRange = sMin !== null && eMin !== null ? sMin <= eMin ? meta.mins >= sMin && meta.mins < eMin : meta.mins >= sMin || meta.mins < eMin : false;
      const isLive = !meta.isWeekendClosed && inRange;
      const box = tzGrid.createDiv({ cls: `tos-kz-box ${isLive ? "is-active" : ""}` });
      const nameWrap = box.createDiv({ cls: "tos-kz-left" });
      nameWrap.createSpan({ cls: "tos-kz-name", text: kz.name || "\u{1F552} Killzone" });
      if (isLive) nameWrap.createSpan({ cls: "tos-kz-live", text: "LIVE" });
      const timeWrap = box.createDiv({ cls: "tos-kz-times" });
      timeWrap.createSpan({ cls: "tos-kz-ny", text: nyText });
      timeWrap.createSpan({ cls: "tos-kz-tw", text: twText });
    }
    const calCard = scratch.createDiv({ cls: "tos-card" });
    const calHead = calCard.createDiv({ cls: "tos-cal-head" });
    calHead.createDiv({ cls: "tos-card-title", text: uiTitle("card_intel_cal", "\u{1F4C5} \u672C\u9031\u6838\u5FC3\u6578\u64DA\u907F\u96F7\u65E5\u66C6\uFF08USD / EUR / GBP / JPY\uFF09") });
    const calCtrl = calHead.createDiv({ cls: "tos-row" });
    if (this.intelState.calSource) {
      calCtrl.createSpan({ cls: "tos-badge neutral", text: `\u4F86\u6E90\uFF1A${this.intelState.calSource}` });
    }
    const ffLink = calCtrl.createEl("a", {
      cls: "tos-ghost-btn tos-ext-link-btn",
      text: "\u{1F310} ForexFactory \u2197",
      href: "https://www.forexfactory.com/calendar"
    });
    ffLink.target = "_blank";
    ffLink.rel = "noopener noreferrer";
    const nowMs = Date.now();
    const secondaryHighCount = this.intelState.calendar.filter(
      (e) => e.impact === "High" && !isCoreCalendarEvent(e) && (this.intelState.showPast || e.tsMs > nowMs - 15 * 60 * 1e3)
    ).length;
    if (secondaryHighCount > 0 || this.intelState.showSecondaryHigh) {
      const btnSec = calCtrl.createEl("button", {
        cls: `tos-ghost-btn tos-toggle-btn ${this.intelState.showSecondaryHigh ? "is-on" : ""}`,
        text: this.intelState.showSecondaryHigh ? `\u2713 \u{1F50D} \u6B21\u7D1A\u7D05\u6A19\u5DF2\u986F\u793A (${secondaryHighCount})` : `\u{1F50D} \u986F\u793A\u6B21\u7D1A\u7D05\u6A19 (${secondaryHighCount})`
      });
      btnSec.onclick = () => {
        this.intelState.showSecondaryHigh = !this.intelState.showSecondaryHigh;
        this.render();
      };
    }
    const btnToggleMed = calCtrl.createEl("button", {
      cls: `tos-ghost-btn tos-toggle-btn ${this.intelState.showMedium ? "is-on is-med" : ""}`,
      text: this.intelState.showMedium ? "\u2713 \u{1F7E0} \u6A58\u6A19\u5DF2\u986F\u793A" : "\u{1F7E0} \u986F\u793A\u6A58\u6A19"
    });
    btnToggleMed.onclick = () => {
      this.intelState.showMedium = !this.intelState.showMedium;
      this.render();
    };
    if (this.intelState.calError) {
      calCard.createDiv({ cls: "tos-alert-box warn", text: `\u26A0\uFE0F \u65E5\u66C6\u8F09\u5165\u5931\u6557\uFF1A${this.intelState.calError}` });
    } else {
      if (this.intelState.calNotice) {
        calCard.createDiv({ cls: "tos-muted", text: this.intelState.calNotice });
      }
      const baseList = this.intelState.calendar.filter((e) => {
        if (e.impact === "High") {
          return this.intelState.showSecondaryHigh ? true : isCoreCalendarEvent(e);
        }
        return this.intelState.showMedium;
      });
      const pastCount = baseList.filter((e) => e.tsMs <= nowMs - 15 * 60 * 1e3).length;
      const list = this.intelState.showPast ? baseList : baseList.filter((e) => e.tsMs > nowMs - 15 * 60 * 1e3);
      if (pastCount > 0) {
        const btnPast = calCtrl.createEl("button", {
          cls: `tos-ghost-btn tos-toggle-btn ${this.intelState.showPast ? "is-on" : ""}`,
          text: this.intelState.showPast ? `\u2713 \u{1F441}\uFE0F \u5DF2\u516C\u5E03\u5DF2\u986F\u793A (${pastCount})` : `\u{1F441}\uFE0F \u986F\u793A\u5DF2\u516C\u5E03 (${pastCount})`
        });
        btnPast.onclick = () => {
          this.intelState.showPast = !this.intelState.showPast;
          this.render();
        };
      }
      if (!list.length) {
        calCard.createDiv({ cls: "tos-alert-box ok", text: "\u{1F7E2} \u672C\u9031\u5F8C\u7E8C\u7121\u672A\u516C\u5E03\u4E4B\u6838\u5FC3\u7D05\u6A19\u6578\u64DA\uFF08\u53EF\u9EDE\u53F3\u4E0A\u89D2\u67E5\u770B\u5DF2\u516C\u5E03\u7D00\u9304\uFF09" });
      } else {
        const tblWrap = calCard.createDiv({ cls: "tos-table-wrap" });
        const tbl = tblWrap.createEl("table", { cls: "tos-table tos-table-wide tos-cal-tbl" });
        const hr = tbl.createEl("thead").createEl("tr");
        for (const h of ["\u6642\u9593\u8207\u5012\u6578", "\u5E63\u5225", "\u4E8B\u4EF6\u5167\u5BB9\uFF08\u4E2D\u82F1\u5C0D\u7167\uFF09", "Allen \u8655\u7F6E\u898F\u5247"]) {
          hr.createEl("th", { text: h });
        }
        const tb = tbl.createEl("tbody");
        const rankMap = { ban: 4, warn: 3, high: 2, med: 1 };
        const grouped = [];
        const groupMap = /* @__PURE__ */ new Map();
        for (const ev of list) {
          const gKey = `${ev.tsMs}_${ev.country}`;
          if (!groupMap.has(gKey)) {
            const g = {
              tsMs: ev.tsMs,
              nyDateStr: ev.nyDateStr,
              twTimeText: ev.twTimeText,
              nyTimeText: ev.nyTimeText,
              country: ev.country,
              ccyBadge: ev.ccyBadge,
              level: ev.level,
              tag: ev.tag,
              rule: ev.rule,
              items: [ev]
            };
            groupMap.set(gKey, g);
            grouped.push(g);
          } else {
            const g = groupMap.get(gKey);
            g.items.push(ev);
            if ((rankMap[ev.level] || 0) > (rankMap[g.level] || 0)) {
              g.level = ev.level;
              g.tag = ev.tag;
              g.rule = ev.rule;
            }
          }
        }
        for (const grp of grouped) {
          const cd = formatCountdown(grp.tsMs, nowMs);
          const isToday = grp.nyDateStr === meta.ny.dateStr;
          const tr = tb.createEl("tr", { cls: isToday ? "tos-cal-today" : cd.state === "past" ? "tos-cal-past" : "" });
          const tdTime = tr.createEl("td", { cls: "tos-cal-time-cell" });
          tdTime.createDiv({ cls: "tos-cal-tw-time", text: `\u53F0\u5317 ${grp.twTimeText}` });
          tdTime.createDiv({ cls: "tos-cal-ny-time", text: `\u7D10\u7D04 ${grp.nyTimeText}` });
          const cdWrap = tdTime.createDiv({ cls: "tos-cal-cd-wrap" });
          cdWrap.createSpan({
            cls: `tos-pill ${cd.state === "imminent" || cd.state === "live" ? "warn" : cd.state === "soon" ? "caution" : ""}`,
            text: cd.text
          });
          const tdCcy = tr.createEl("td");
          const ccyBadge = tdCcy.createSpan({ cls: "tos-ccy-badge" });
          appendDualFlagBadge(ccyBadge, grp.country, null);
          ccyBadge.createSpan({ text: grp.country });
          const tdEv = tr.createEl("td", { cls: "tos-cal-ev-cell" });
          for (let idx = 0; idx < grp.items.length; idx++) {
            const ev = grp.items[idx];
            const itemBox = tdEv.createDiv({ cls: idx > 0 ? "tos-cal-ev-sub" : "" });
            const valParts = [];
            if (ev.actual && ev.actual !== "-") valParts.push(`\u516C\u5E03 ${ev.actual}`);
            if (ev.forecast && ev.forecast !== "-") valParts.push(`\u9810\u6E2C ${ev.forecast}`);
            if (ev.previous && ev.previous !== "-") valParts.push(`\u524D\u503C ${ev.previous}`);
            if (valParts.length) {
              itemBox.title = valParts.join(" \uFF5C ");
            }
            const hasZh = ev.zhTitle && ev.zhTitle !== ev.title;
            itemBox.createDiv({ cls: "tos-cal-ev-zh", text: hasZh ? ev.zhTitle : ev.title });
            if (hasZh) {
              itemBox.createDiv({ cls: "tos-cal-ev-en", text: ev.title });
            }
          }
          const tdRule = tr.createEl("td", { cls: "tos-cal-rule-cell" });
          tdRule.createSpan({ cls: `tos-pill ${grp.level === "ban" ? "warn" : grp.level === "warn" ? "caution" : ""}`, text: grp.tag });
          tdRule.createDiv({ cls: "tos-cal-rule-desc", text: grp.rule });
        }
      }
    }
    const mktCard = scratch.createDiv({ cls: "tos-card" });
    const mktHead = mktCard.createDiv({ cls: "tos-cal-head" });
    mktHead.createDiv({ cls: "tos-card-title", text: uiTitle("card_intel_mkt", "\u{1F4CA} 6 \u5927\u54C1\u7A2E\u7D50\u69CB\u4F4D\u6383\u63CF\uFF080721 \u6628\u65E5\u9AD8\u4F4E\u4F4D \uFF0B \u4E9E\u76E4\u9AD8\u4F4E\u4F4D \uFF0B \u9031\u9AD8\u4F4E\u4F4D\uFF09") });
    const mktCtrl = mktHead.createDiv({ cls: "tos-row" });
    const btnAuto = mktCtrl.createEl("button", {
      cls: `tos-ghost-btn tos-toggle-btn ${this.intelState.autoSync ? "is-on" : ""}`,
      text: this.intelState.autoSync ? "\u2713 \u{1F7E2} \u81EA\u52D5\u540C\u6B65 (60s)" : "\u23F8\uFE0F \u81EA\u52D5\u540C\u6B65\u5DF2\u66AB\u505C"
    });
    btnAuto.onclick = async () => {
      this.intelState.autoSync = !this.intelState.autoSync;
      this.render();
      if (this.intelState.autoSync) {
        await this.tickIntelAutoSync();
      }
    };
    const btnToggleBtc = mktCtrl.createEl("button", {
      cls: `tos-ghost-btn tos-toggle-btn ${this.intelState.showBtc ? "is-on is-btc" : ""}`,
      text: this.intelState.showBtc ? "\u2713 \u20BF BTC \u5DF2\u986F\u793A" : "\u20BF \u986F\u793A BTC"
    });
    btnToggleBtc.onclick = async () => {
      this.intelState.showBtc = !this.intelState.showBtc;
      if (this.intelState.showBtc && !this.intelState.btcMarket) {
        await this.ensureIntelData(false);
      }
      this.render();
    };
    if (this.intelState.mktError) {
      mktCard.createDiv({ cls: "tos-alert-box warn", text: `\u26A0\uFE0F \u5831\u50F9\u8F09\u5165\u5931\u6557\uFF1A${this.intelState.mktError}` });
    } else if (this.intelState.markets.length) {
      if (this.intelState.mktNotice) {
        mktCard.createDiv({ cls: "tos-alert-box", text: this.intelState.mktNotice });
      }
      const mWrap = mktCard.createDiv({ cls: "tos-table-wrap" });
      const mtbl = mWrap.createEl("table", { cls: "tos-table tos-table-wide tos-intel-tbl" });
      const mhr = mtbl.createEl("thead").createEl("tr");
      for (const h of ["\u54C1\u7A2E", "\u73FE\u50F9", "\u65E5\u6F32\u8DCC", "\u6628\u65E5\u9AD8\u4F4E (PDH / PDL)", "0721 \u89F8\u78B0\u6AA2\u67E5", "\u4E9E\u76E4\u9AD8\u4F4E (19-23 NY)", "\u4E0A\u9031\u9AD8\u4F4E (PWH / PWL)"]) {
        mhr.createEl("th", { text: h });
      }
      const mtb = mtbl.createEl("tbody");
      this.intelDomRefs.clear();
      const displayMarkets = this.intelState.showBtc && this.intelState.btcMarket ? [...this.intelState.markets, this.intelState.btcMarket] : this.intelState.markets;
      for (const m of displayMarkets) {
        const f = (v) => v != null ? Number(v).toFixed(m.dec) : "-";
        const tr = mtb.createEl("tr");
        const tdSym = tr.createEl("td");
        const symRow = tdSym.createDiv({ cls: "tos-sym-badge-row" });
        appendDualFlagBadge(symRow, m.flags[0], m.flags[1]);
        symRow.createEl("strong", { text: m.symbol });
        tdSym.createDiv({ cls: "tos-muted", text: m.label });
        const tdPrice = tr.createEl("td");
        const priceEl = tdPrice.createDiv({ cls: "tos-price-main", text: f(m.price) });
        tdPrice.createSpan({
          cls: `tos-live-tag ${m.isLiveOanda ? "is-live" : "is-delay"}`,
          text: m.isLiveOanda ? m.isOptionalBtc ? "\u26A1 \u5373\u6642" : "\u26A1 OANDA \u5373\u6642" : "\u23F1\uFE0F \u5EF6\u9072 10m"
        });
        const tdChg = tr.createEl("td");
        const chgEl = tdChg.createSpan({
          cls: `tos-pill ${m.chgPct >= 0 ? "ok" : "warn"}`,
          text: `${m.chgPct >= 0 ? "+" : ""}${m.chgPct.toFixed(2)}%`
        });
        tr.createEl("td", { text: `${f(m.pdh)} / ${f(m.pdl)}` });
        const tdTouch = tr.createEl("td");
        let touchEl;
        if (m.touchedPDH || m.touchedPDL) {
          const flags = [m.touchedPDH ? "\u7834PDH" : "", m.touchedPDL ? "\u7834PDL" : ""].filter(Boolean).join(" & ");
          touchEl = tdTouch.createSpan({ cls: "tos-pill warn", text: `\u{1F534} \u4ECA\u65E5\u5DF2\u89F8\u78B0 (${flags})` });
        } else {
          touchEl = tdTouch.createSpan({ cls: "tos-pill ok", text: "\u{1F7E2} \u5C1A\u672A\u89F8\u78B0 PDH/L" });
        }
        this.intelDomRefs.set(m.symbol, { priceEl, chgEl, touchEl });
        tr.createEl("td", { text: `${f(m.asianH)} / ${f(m.asianL)}` });
        tr.createEl("td", { text: `${f(m.pwh)} / ${f(m.pwl)}` });
      }
    }
    board.mountCard("intel_ctrl", ctrl);
    board.mountCard("intel_tz", tzCard);
    board.mountCard("intel_cal", calCard);
    board.mountCard("intel_mkt", mktCard);
    board.finalize();
  }
  async renderOpsTab(wrap, stats) {
    const curStrat = ACTIVE_STRATEGIES.find((x) => x.id === this.activeStrategyId) || ACTIVE_STRATEGIES[0];
    this.renderIntelBanner(wrap);
    const board = this.makeBoardHost(wrap, "ops");
    const scratch = document.createElement("div");
    if (!this.strategyChecks[curStrat.id]) this.strategyChecks[curStrat.id] = {};
    const stratChecks = Array.isArray(curStrat.checks) ? curStrat.checks : [];
    const stripRich = (s) => String(s || "").replace(/\*\*([^*]+)\*\*/g, "$1").replace(/\{(?:red|green|amber|white):([^}]+)\}/g, "$1");
    const checkCard = scratch.createDiv({ cls: "tos-card tos-ops-check" });
    const chkHdr = checkCard.createDiv({ cls: "tos-card-hdr" });
    const totalGate = ACTIVE_CONSTITUTION.length + stratChecks.length;
    chkHdr.createDiv({ cls: "tos-card-title", text: uiTitle("card_gate", "\u{1F6A6} \u76E4\u4E2D\u958B\u5009\u9598\u9580") });
    const chkHdrBtns = chkHdr.createDiv({ cls: "tos-row" });
    const lawSelectAll = chkHdrBtns.createEl("button", { cls: "tos-ext-btn tos-card-hdr-btn", text: "\u2713 \u5168\u9078" });
    lawSelectAll.onclick = () => {
      for (const item of ACTIVE_CONSTITUTION) this.lawChecks[item.key] = true;
      if (!this.strategyChecks[curStrat.id]) this.strategyChecks[curStrat.id] = {};
      stratChecks.forEach((chk, idx) => {
        const ckKey = chk.key || `s_${idx}`;
        this.strategyChecks[curStrat.id][ckKey] = true;
      });
      this.render(false);
    };
    const lawReset = chkHdrBtns.createEl("button", { cls: "tos-ext-btn tos-card-hdr-btn", text: "\u21BA \u91CD\u7F6E" });
    lawReset.onclick = () => {
      for (const item of ACTIVE_CONSTITUTION) this.lawChecks[item.key] = false;
      this.strategyChecks[curStrat.id] = {};
      this.render(false);
    };
    const stratSwitch = checkCard.createDiv({ cls: "tos-ops-strat-switch" });
    const shortLabels = { reversion: "\u{1F30A} \u52D5\u80FD\u56DE\u6D41", squeeze: "\u26A1 \u52D5\u80FD\u58D3\u7E2E", v7: "\u{1F4A7} v7.0 \u6D41\u52D5\u6027" };
    for (const st of ACTIVE_STRATEGIES) {
      const pill = stratSwitch.createEl("button", {
        cls: `tos-ops-strat-pill${st.id === curStrat.id ? " active" : ""}`,
        text: shortLabels[st.id] || st.title
      });
      pill.onclick = () => {
        this.activeStrategyId = st.id;
        this.render(false);
      };
    }
    const checkBanner = checkCard.createDiv({ cls: "tos-alert-box warn" });
    checkCard.createDiv({ cls: "tos-gate-subhdr", text: `\u901A\u7528\u7D00\u5F8B\uFF08${ACTIVE_CONSTITUTION.length} \u984C\uFF09` });
    const lawList = checkCard.createDiv({ cls: "tos-gate-list" });
    for (const item of ACTIVE_CONSTITUTION) {
      const checked = Boolean(this.lawChecks[item.key]);
      const lbl = lawList.createEl("label", { cls: `tos-check${checked ? " is-checked" : ""}` });
      lbl.setAttribute("title", item.desc || "");
      const cb = lbl.createEl("input", { type: "checkbox" });
      cb.checked = checked;
      cb.onchange = () => {
        this.lawChecks[item.key] = cb.checked;
        lbl.classList.toggle("is-checked", cb.checked);
        updatePermit();
      };
      lbl.createSpan({ text: item.title });
    }
    const stratSubHdr = checkCard.createDiv({ cls: "tos-gate-subhdr tos-gate-subhdr-row" });
    stratSubHdr.createSpan({ text: `${shortLabels[curStrat.id] || curStrat.title} \u5C08\u5C6C\uFF08${stratChecks.length} \u984C\uFF09` });
    const stratList = checkCard.createDiv({ cls: "tos-gate-list" });
    stratChecks.forEach((chk, idx) => {
      const ckKey = chk.key || `s_${idx}`;
      const checked = Boolean(this.strategyChecks[curStrat.id][ckKey]);
      const lbl = stratList.createEl("label", { cls: `tos-check${checked ? " is-checked" : ""}` });
      lbl.setAttribute("title", stripRich(chk.txt));
      const cb = lbl.createEl("input", { type: "checkbox" });
      cb.checked = checked;
      cb.onchange = () => {
        this.strategyChecks[curStrat.id][ckKey] = cb.checked;
        lbl.classList.toggle("is-checked", cb.checked);
        updatePermit();
      };
      if (chk.tag) lbl.createSpan({ cls: `tos-dot-tag${chk.cls ? " " + chk.cls : ""}`, text: chk.tag });
      lbl.createSpan({ text: chk.title || stripRich(chk.txt) });
    });
    const sizerCard = scratch.createDiv({ cls: "tos-card tos-ops-sizer" });
    const sizerHdr = sizerCard.createDiv({ cls: "tos-card-hdr" });
    sizerHdr.createDiv({ cls: "tos-card-title", text: uiTitle("card_sizer", "\u{1F9EE} \u624B\u6578\u8A66\u7B97") });
    const permitPill = sizerHdr.createSpan({ cls: "tos-permit-pill locked", text: "" });
    const inputBay = sizerCard.createDiv({ cls: "tos-sizer-bay" });
    let unitHintEl = null;
    let pipValInp = null;
    let riskPctInp = null;
    let symPresetSel = null;
    const riskQuickBtns = [];
    const curSymUpper = () => String(this.calcState.symbol || "XAUUSD").trim().toUpperCase();
    const inferSymbolPipSpec = (sym) => {
      const s = String(sym || "").trim().toUpperCase();
      if (!s) return null;
      const preset = ACTIVE_SIZER_SYMBOLS.find((x) => x.symbol === s);
      if (preset) return { pipVal: Number(preset.pipVal) || 10, unitHint: preset.unitHint || "" };
      if (/^(USOIL|UKOIL|WTI|BRENT|XTIUSD|XBRUSD)$/.test(s)) return { pipVal: 10, unitHint: "\u53C3\u8003 0.01$=1pip" };
      if (/^(US30|US100|US500|NAS100|SPX500|NDX|SPX|JP225|NI225|HK50|DE40|GER40|UK100|DJ30)$/.test(s)) {
        return { pipVal: 1, unitHint: "\u53C3\u8003 1\u9EDE=$1" };
      }
      if (/^(BTCUSD|ETHUSD|SOLUSD|BTCUSDT|ETHUSDT)$/.test(s)) return { pipVal: 1, unitHint: "\u53C3\u8003 $1=1\u9EDE" };
      if (/^(XAUUSD|XAGUSD|GOLD|SILVER)$/.test(s)) return { pipVal: 10, unitHint: "\u53C3\u8003 0.1$=1pip" };
      if (/^[A-Z]{3}JPY$/.test(s)) return { pipVal: 6.5, unitHint: "\u53C3\u8003 0.01=1pip" };
      if (/^[A-Z]{3}USD$/.test(s)) return { pipVal: 10, unitHint: "\u53C3\u8003 0.0001=1pip" };
      if (/^USDCAD$/.test(s)) return { pipVal: 7.3, unitHint: "\u53C3\u8003\uFF0C\u4F9D\u532F\u7387\u5FAE\u8ABF" };
      if (/^USDCHF$/.test(s)) return { pipVal: 11, unitHint: "\u53C3\u8003\uFF0C\u4F9D\u532F\u7387\u5FAE\u8ABF" };
      if (/^[A-Z]{3}GBP$/.test(s)) return { pipVal: 12.7, unitHint: "\u53C3\u8003\uFF0C\u4F9D\u532F\u7387\u5FAE\u8ABF" };
      if (/^[A-Z]{3}(CAD|AUD|NZD|CHF|EUR)$/.test(s)) return { pipVal: 7, unitHint: "\u4EA4\u53C9\u76E4\u53C3\u8003\uFF0C\u8ACB\u6838\u5C0D\u5238\u5546" };
      return null;
    };
    const syncSymHighlight = () => {
      const curS = curSymUpper();
      const spec = inferSymbolPipSpec(curS);
      if (unitHintEl) unitHintEl.textContent = spec?.unitHint ? `(${spec.unitHint})` : "(\u8ACB\u6838\u5C0D\u9EDE\u503C)";
    };
    const customSymRow = inputBay.createDiv({ cls: "tos-sizer-custom-sym" });
    customSymRow.createSpan({ cls: "tos-sizer-custom-lbl", text: "\u76EE\u524D\u5546\u54C1" });
    const comboWrap = customSymRow.createDiv({ cls: "tos-combo-wrap" });
    const symInp = comboWrap.createEl("input", { type: "text", cls: "tos-combo-input" });
    symInp.value = curSymUpper();
    symInp.placeholder = "\u9078\u53D6\u9810\u8A2D\u6216\u8F38\u5165\u5546\u54C1\u4EE3\u865F\uFF08\u5982 USOIL\uFF09";
    const comboCaret = comboWrap.createEl("button", { cls: "tos-combo-caret", text: "\u25BE", title: "\u5C55\u958B\u9810\u8A2D\u5546\u54C1\u6E05\u55AE" });
    comboCaret.type = "button";
    const comboMenu = comboWrap.createDiv({ cls: "tos-combo-menu" });
    const closeComboMenu = () => comboMenu.classList.remove("is-open");
    const renderComboMenu = (showAll = false) => {
      comboMenu.empty();
      const q = showAll ? "" : symInp.value.trim().toUpperCase();
      const curS = curSymUpper();
      const items = ACTIVE_SIZER_SYMBOLS.filter(
        (sp) => !q || sp.symbol.includes(q) || String(sp.label || "").toUpperCase().includes(q)
      );
      const list = items.length ? items : ACTIVE_SIZER_SYMBOLS;
      for (const sp of list) {
        const optBtn = comboMenu.createEl("button", {
          cls: `tos-combo-opt${sp.symbol === curS ? " is-active" : ""}`
        });
        optBtn.type = "button";
        optBtn.createSpan({ cls: "tos-combo-code", text: sp.symbol });
        if (sp.label) optBtn.createSpan({ cls: "tos-combo-lbl", text: sp.label });
        optBtn.onmousedown = (ev) => {
          ev.preventDefault();
          this.calcState.symbol = sp.symbol;
          symInp.value = sp.symbol;
          if (Number(sp.pipVal) > 0) {
            this.calcState.pipVal = Number(sp.pipVal);
            if (pipValInp) pipValInp.value = String(this.calcState.pipVal);
          }
          syncSymHighlight();
          updatePermit();
          this.scheduleSaveCalc();
          closeComboMenu();
        };
      }
      comboMenu.classList.add("is-open");
    };
    symInp.onfocus = () => renderComboMenu(true);
    symInp.onclick = () => renderComboMenu(true);
    comboCaret.onmousedown = (ev) => {
      ev.preventDefault();
      if (comboMenu.classList.contains("is-open")) {
        closeComboMenu();
      } else {
        symInp.focus();
        renderComboMenu(true);
      }
    };
    symInp.onblur = () => setTimeout(closeComboMenu, 140);
    symInp.onkeydown = (ev) => {
      if (ev.key === "Escape") closeComboMenu();
    };
    symInp.oninput = () => {
      const nextSym = symInp.value.trim().toUpperCase();
      this.calcState.symbol = nextSym || "XAUUSD";
      const spec = inferSymbolPipSpec(nextSym);
      if (spec && Number(spec.pipVal) > 0) {
        this.calcState.pipVal = Number(spec.pipVal);
        if (pipValInp) pipValInp.value = String(this.calcState.pipVal);
      }
      syncSymHighlight();
      updatePermit();
      this.scheduleSaveCalc();
      renderComboMenu(false);
    };
    const formGrid = inputBay.createDiv({ cls: "tos-form-grid tos-sizer-form" });
    const addNumField = (label, key, unitLabel, presets) => {
      const fd = formGrid.createDiv({ cls: "tos-field tos-sizer-field" });
      const row = fd.createDiv({ cls: "tos-sizer-field-row" });
      row.createSpan({ cls: "tos-sizer-lbl", text: label });
      const inpWrap = row.createDiv({ cls: "tos-inp-unit-wrap tos-combo-wrap" });
      const inp = inpWrap.createEl("input", { type: "number" });
      inp.value = String(this.calcState[key]);
      inp.step = "any";
      inp.oninput = () => {
        this.calcState[key] = Number(inp.value) || 0;
        updatePermit();
        this.scheduleSaveCalc();
      };
      if (Array.isArray(presets) && presets.length) {
        const caret = inpWrap.createEl("button", { cls: "tos-combo-caret", text: "\u25BE", title: "\u9078\u53D6\u9810\u8A2D\u767E\u5206\u6BD4" });
        caret.type = "button";
        const menu = inpWrap.createDiv({ cls: "tos-combo-menu" });
        const closeMenu = () => menu.classList.remove("is-open");
        const openMenu = () => {
          menu.empty();
          const curVal = Number(this.calcState[key]) || 0;
          for (const pv of presets) {
            const btn = menu.createEl("button", {
              cls: `tos-combo-opt${Math.abs(curVal - pv) < 1e-6 ? " is-active" : ""}`
            });
            btn.type = "button";
            btn.createSpan({ cls: "tos-combo-code", text: `${pv}%` });
            btn.createSpan({ cls: "tos-combo-lbl", text: pv === 1 ? "\u6A19\u6E96" : pv < 1 ? "\u4FDD\u5B88" : "\u7A4D\u6975" });
            btn.onmousedown = (ev) => {
              ev.preventDefault();
              this.calcState[key] = pv;
              inp.value = String(pv);
              updatePermit();
              this.scheduleSaveCalc();
              closeMenu();
            };
          }
          menu.classList.add("is-open");
        };
        inp.onfocus = openMenu;
        inp.onclick = openMenu;
        caret.onmousedown = (ev) => {
          ev.preventDefault();
          if (menu.classList.contains("is-open")) {
            closeMenu();
          } else {
            inp.focus();
            openMenu();
          }
        };
        inp.onblur = () => setTimeout(closeMenu, 140);
        inp.onkeydown = (ev) => {
          if (ev.key === "Escape") closeMenu();
        };
      }
      if (unitLabel) inpWrap.createSpan({ cls: "tos-inp-unit", text: unitLabel });
      return { inp, fd, row };
    };
    addNumField("\u9918\u984D", "balance", "USD");
    riskPctInp = addNumField("\u98A8\u96AA", "riskPct", "%", [0.5, 1, 2]).inp;
    addNumField("\u6B62\u640D", "slPips", "\u9EDE");
    const pipField = addNumField("\u9EDE\u503C", "pipVal", "$/\u624B");
    pipValInp = pipField.inp;
    unitHintEl = pipField.fd.createDiv({ cls: "tos-field-sub tos-sizer-pip-hint", text: "" });
    const outputBay = sizerCard.createDiv({ cls: "tos-sizer-output-bay locked" });
    const lotBox = outputBay.createDiv({ cls: "tos-lot-result tos-sizer-dash locked" });
    const lotCol = lotBox.createDiv({ cls: "tos-dash-cell is-lots" });
    lotCol.createSpan({ cls: "tos-dash-k", text: "\u5EFA\u8B70\u624B\u6578" });
    const lotBig = lotCol.createDiv({ cls: "tos-lot-big", text: "0.00 \u624B" });
    const lotSub = lotCol.createDiv({ cls: "tos-lot-sub", text: "" });
    const riskCol = lotBox.createDiv({ cls: "tos-dash-cell is-risk" });
    riskCol.createSpan({ cls: "tos-dash-k", text: "\u55AE\u7B46\u98A8\u96AA" });
    const riskBig = riskCol.createDiv({ cls: "tos-risk-big", text: "$0" });
    const riskSub = riskCol.createDiv({ cls: "tos-lot-sub", text: "" });
    const rStrip = outputBay.createDiv({ cls: "tos-sizer-rstrip-2" });
    const rRuleNote = outputBay.createDiv({ cls: "tos-sizer-rule-note" });
    const sizerActions = sizerCard.createDiv({ cls: "tos-row tos-sizer-actions" });
    const newTradeFromSizerBtn = sizerActions.createEl("button", { cls: "tos-btn-lesson", text: "\u{1F4DD} \u5E36\u5165\u5EFA\u4EA4\u6613\u5361" });
    const computeLot = () => {
      const balance = Number(this.calcState.balance) || 0;
      const riskPct = Number(this.calcState.riskPct) || 0;
      const slPips = Number(this.calcState.slPips) || 0;
      const pipVal = Number(this.calcState.pipVal) || 0;
      const riskUsd = balance * (riskPct / 100);
      const denom = slPips * pipVal;
      const rawLots = denom > 0 ? riskUsd / denom : 0;
      const lots4x = rawLots >= 0.04 ? Math.floor((rawLots + 1e-9) / 0.04) * 0.04 : rawLots;
      return { riskUsd, riskPct, slPips, rawLots, lots4x };
    };
    const updatePermit = () => {
      const nGen = ACTIVE_CONSTITUTION.filter((x) => this.lawChecks[x.key]).length;
      const nStr = stratChecks.filter((c, i) => this.strategyChecks[curStrat.id][c.key || `s_${i}`]).length;
      const passed = nGen + nStr;
      const all = totalGate > 0 && passed === totalGate;
      checkBanner.className = `tos-alert-box ${all ? "ok" : "warn"}`;
      checkBanner.textContent = all ? `\u{1F7E2} ${passed} / ${totalGate} \u5168\u6578\u901A\u904E\uFF5C\u51C6\u8A31\u4F9D\u624B\u6578\u8A66\u7B97\u57F7\u884C` : `\u{1F512} ${passed} / ${totalGate} \u901A\u904E\uFF5C\u53EA\u8981\u6709\u4E00\u984C\u672A\u7B54\uFF0C\u5BE7\u53EF\u7A7A\u624B\u3002`;
      permitPill.className = `tos-permit-pill ${all ? "pass" : "locked"}`;
      permitPill.textContent = all ? "\u{1F7E2} \u51C6\u8A31\u5BE6\u76E4\u4E0B\u55AE" : `\u{1F512} \u9598\u9580 ${passed}/${totalGate}\uFF08\u9810\u6F14\uFF09`;
      const { riskUsd, riskPct, slPips, rawLots, lots4x } = computeLot();
      const isSqueeze = curStrat.id === "squeeze";
      const recLots = isSqueeze ? lots4x : rawLots;
      outputBay.className = `tos-sizer-output-bay ${all ? "pass" : "locked"}`;
      lotBox.className = `tos-lot-result tos-sizer-dash ${all ? "pass" : "locked"}`;
      lotBig.textContent = `${recLots.toFixed(2)} \u624B`;
      if (isSqueeze) {
        lotSub.textContent = `4 \u500D\u624B\u6578\uFF5C25%\uFF1D${(recLots / 4).toFixed(2)} \u624B`;
      } else {
        lotSub.textContent = `${curSymUpper()} \u6A19\u6E96\u624B`;
      }
      lotBig.dataset.lots = recLots.toFixed(2);
      riskBig.textContent = `$${riskUsd.toFixed(0)}`;
      riskSub.textContent = `${riskPct.toFixed(2)}% \u672C\u91D1`;
      rStrip.empty();
      const addWidePill = (k, v, tone = "risk") => {
        const it = rStrip.createDiv({ cls: `tos-rstrip-item is-${tone}` });
        it.createSpan({ cls: "tos-rstrip-k", text: k });
        it.createSpan({ cls: "tos-rstrip-v", text: v });
      };
      const fmtSignedUsd = (v) => `${v >= 0 ? "+" : "-"}$${Math.abs(v).toFixed(0)}`;
      const fallbackGuides = {
        reversion: {
          leftLabel: "\u{1F6E1}\uFE0F \u6D6E\u76C8 +1R\uFF08\u6B62\u640D\u63A8\u4E00\u534A\uFF09",
          leftR: 1,
          leftRiskMult: -0.5,
          leftDesc: "\u6700\u591A\u53EA\u8667 {usd}",
          rightLabel: "\u{1F3AF} \u76EE\u6A19 1:3R\uFF08\u5168\u90E8\u6B62\u76C8\uFF09",
          rightR: 3,
          rightDesc: "\u5168\u5E73\u8CFA {usd}",
          ruleNote: "\u{1F4CC} \u5165\u5834\uFF1A5M BOS \u56DE\u8E29\u672A\u6E2C OB / OTE 60%~79% / 5M EMA50\uFF5C\u89F8\u9996\u500B Pivot \u63A8 BE\uFF1B\u56B4\u7981\u63D0\u524D\u90E8\u5206\u5E73\u5009"
        },
        squeeze: {
          leftLabel: "\u{1F4B0} \u6D6E\u76C8 +1.2R\uFF08\u5148\u5E73 25%\uFF09",
          leftR: 1.2,
          leftRiskMult: 0.3,
          leftDesc: "\u5148\u5165\u888B {usd}",
          rightLabel: "\u{1F3AF} >4R \u9396\u5229\uFF08\u79FB\u52D5\u6B62\u640D 75%\uFF09",
          rightR: 4,
          rightDesc: "\u9396\u5229 75% \u8CFA {usd}",
          ruleNote: "\u{1F4CC} \u78BA\u8A8D\u7121\u5927\u6578\u64DA\u3001\u76C8\u8667\u6BD4 \u2265 1:2R\uFF5C+1.2R \u5E73 25% \u79FB\u640D\u7834\u4F4D\u524D\u9AD8\u4F4E\uFF08\u9760\u963B/\u652F\uFF09\uFF1B\u5927\u6578\u64DA\u5FEB\u516C\u5E03\u76F4\u63A5\u51FA\u5B8C/\u90E8\u5206"
        },
        v7: {
          leftLabel: "\u{1F6E1}\uFE0F 1:1.3R\uFF08\u5B89\u5168\u505C\u640D\u9580\u6ABB\uFF09",
          leftR: 1.3,
          leftRiskMult: 1.3,
          leftDesc: "\u9054\u6A19 ({usd}) \u624D\u958B\u55AE",
          rightLabel: "\u{1F3AF} \u76EE\u6A19 1:2R \uFF5E 1:3R \u6B62\u76C8",
          rightR: 3,
          rightDesc: "\u8CFA {usd}",
          ruleNote: "\u{1F4CC} \u6B62\u640D\u653E\u7D50\u69CB\u5916\u5074\u7559\u7A7A\u9593\uFF5C\u56B4\u7981\u5728\u7BB1\u9AD4\u4E2D\u9593\u958B\u55AE\u5167\u8017"
        }
      };
      const baseG = fallbackGuides[curStrat.id] || fallbackGuides.reversion;
      const sg = { ...baseG, ...curStrat.sizerGuide || {} };
      const leftUsdStr = fmtSignedUsd(riskUsd * (Number(sg.leftRiskMult) || 0));
      const rightUsdStr = fmtSignedUsd(riskUsd * (Number(sg.rightR) || 0));
      const leftNoteTxt = String(sg.leftDesc || "").replace(/\{usd\}/g, leftUsdStr);
      const rightNoteTxt = String(sg.rightDesc || "").replace(/\{usd\}/g, rightUsdStr);
      const leftPrefix = curStrat.id === "v7" ? "\u7A7A\u9593\u9054" : "\u6D6E\u76C8";
      const leftVal = slPips > 0 ? `${leftPrefix} +${(slPips * (Number(sg.leftR) || 1)).toFixed(1)} \u9EDE${leftNoteTxt ? ` \u2192 ${leftNoteTxt}` : ""}` : "-";
      const rightVal = slPips > 0 ? curStrat.id === "v7" && !curStrat.sizerGuide?.rightDesc ? `\u6D6E\u76C8 +${(slPips * 2).toFixed(0)} / +${(slPips * 3).toFixed(0)} \u9EDE \u2192 \u8CFA +$${(riskUsd * 2).toFixed(0)} / +$${(riskUsd * 3).toFixed(0)}` : `\u6D6E\u76C8 +${(slPips * (Number(sg.rightR) || 3)).toFixed(1)} \u9EDE${rightNoteTxt ? ` \u2192 ${rightNoteTxt}` : ""}` : "-";
      addWidePill(sg.leftLabel, leftVal, "risk");
      addWidePill(sg.rightLabel, rightVal, "target");
      rRuleNote.textContent = sg.ruleNote;
    };
    lotCol.style.cursor = "pointer";
    lotCol.title = "\u9EDE\u64CA\u8907\u88FD\u5EFA\u8B70\u624B\u6578";
    lotCol.onclick = async () => {
      const val = lotBig.dataset.lots || "0.00";
      await navigator.clipboard.writeText(val);
      new import_obsidian8.Notice(`\u5DF2\u8907\u88FD\u624B\u6578\uFF1A${val} \u624B`);
    };
    newTradeFromSizerBtn.onclick = () => {
      const nGen = ACTIVE_CONSTITUTION.filter((x) => this.lawChecks[x.key]).length;
      const nStr = stratChecks.filter((c, i) => this.strategyChecks[curStrat.id][c.key || `s_${i}`]).length;
      const passed = nGen + nStr;
      if (totalGate > 0 && passed < totalGate) {
        new import_obsidian8.Notice(`\u{1F512} \u76E4\u4E2D\u958B\u5009\u9598\u9580\u5C1A\u672A\u5168\u6578\u901A\u904E\uFF08${passed}/${totalGate}\uFF09\uFF0C\u8ACB\u5148\u5B8C\u6210\u6240\u6709\u689D\u4EF6\u78BA\u8A8D\u518D\u5EFA\u5361\uFF01`);
        return;
      }
      const sym = curSymUpper();
      const val = Number(lotBig.dataset.lots || 0);
      const mkt = this.intelState.markets.find((m) => String(m.symbol || "").toUpperCase() === sym);
      const decMap = { XAUUSD: 2, USDJPY: 3, EURUSD: 5, GBPUSD: 5, NSXUSD: 2, SPXUSD: 2, BTCUSD: 2 };
      const pipStepMap = { XAUUSD: 0.1, USDJPY: 0.01, EURUSD: 1e-4, GBPUSD: 1e-4, NSXUSD: 1, SPXUSD: 1, BTCUSD: 1 };
      new PreTradeCreateModal(
        this.app,
        {
          symbol: sym,
          lots: val,
          setup: curStrat.defaultSetup,
          riskPct: this.calcState.riskPct,
          balance: this.calcState.balance,
          slPips: this.calcState.slPips,
          livePrice: mkt?.price ? Number(mkt.price) : 0,
          pipStep: pipStepMap[sym] ?? 0.1,
          dec: mkt?.dec ?? decMap[sym] ?? 2,
          gateLabel: `${passed}/${totalGate}`,
          isBreakerWarn: Boolean(stats.isBreakerWarn),
          breakerText: stats.breakerText || "",
          guardInfo: getPlaybookGuardInfo(curStrat.id)
        },
        async (payload) => {
          const gateLines = [
            ...ACTIVE_CONSTITUTION.map((x) => ({ title: x.title, desc: x.desc || "" })),
            ...stratChecks.map((c) => ({ title: c.title || stripRich(c.txt), desc: stripRich(c.txt) }))
          ];
          await this.createCard("trade", { ...payload, gateLines });
          for (const item of ACTIVE_CONSTITUTION) this.lawChecks[item.key] = false;
          this.strategyChecks[curStrat.id] = {};
          this.render(false);
        }
      ).open();
    };
    syncSymHighlight();
    updatePermit();
    const hasViolations = stats.recentMistakes.length > 0;
    const violCard = scratch.createDiv({ cls: `tos-card${hasViolations ? "" : " tos-card-muted"}` });
    violCard.createDiv({
      cls: `tos-card-title${hasViolations ? " is-danger" : ""}`,
      text: uiTitle("card_ops_viol", "\u{1F6A8} \u8FD1\u671F\u9055\u7D00\u3001\u72AF\u932F\u6B21\u6578")
    });
    const vacAlert = violCard.createDiv({
      cls: `tos-alert-box ${stats.recentMistakes.length ? "warn" : "ok"}`
    });
    if (stats.recentMistakes.length) {
      vacAlert.createDiv({ cls: "tos-alert-title", text: `\u26A0\uFE0F \u8FD1\u671F\u9055\u7D00 ${stats.recentMistakes.length} \u7B46\uFF5C\u958B\u55AE\u5148\u7167\u93E1` });
      for (const mk of stats.recentMistakes.slice(0, 3)) {
        const item = vacAlert.createDiv({ cls: "tos-mistake-item" });
        const top = item.createDiv({ cls: "tos-mistake-top" });
        const bn = mk.file.basename;
        const symMatch = bn.match(/_\d{3}_(?:範例_)?([A-Z0-9]+)$/);
        const idText = formatTradeId(bn, bn);
        const link = top.createSpan({ cls: "tos-mistake-link", text: symMatch ? `${idText} \xB7 ${symMatch[1]}` : idText });
        link.onclick = () => this.openNotePath(mk.file.path);
        const rawTags = String(mk.tags || "").split(/\s+/).filter(Boolean);
        const cleanLabel = rawTags.map((t) => t.replace(/^#?錯_?/, "").replace(/_/g, " ")).join("\u3001") || "\u9055\u7D00\u55AE";
        top.createSpan({ cls: "tos-ktag is-bad", text: `\u{1F6A8} ${cleanLabel}` });
      }
    } else {
      vacAlert.createDiv({ text: "\u{1F7E2} \u7D00\u5F8B\u72C0\u614B\u826F\u597D\uFF1A\u8FD1\u671F\u7121\u9055\u7D00\u7D00\u9304" });
    }
    const countedVaccines = ACTIVE_VACCINES.filter((v) => stats.mistakeCounts[v.tag]);
    if (countedVaccines.length) {
      const vWrap = violCard.createDiv({ cls: "tos-table-wrap" });
      const vtbl = vWrap.createEl("table", { cls: "tos-table" });
      const vhr = vtbl.createEl("tr");
      for (const h of ["\u932F\u8AA4\u6A19\u7C64", "\u6B21\u6578"]) vhr.createEl("th", { text: h });
      for (const v of countedVaccines) {
        const info = stats.mistakeCounts[v.tag];
        const tr = vtbl.createEl("tr", { cls: "tos-link-row" });
        tr.onclick = () => {
          if (info.files && info.files.length > 1) {
            new MistakeListModal(this.app, v.tag, info.files, this).open();
          } else {
            this.openNotePath(info.lastFile.path);
          }
        };
        tr.createEl("td", { cls: "tos-nowrap", text: v.tag });
        const tdCnt = tr.createEl("td", { cls: "tos-nowrap" });
        tdCnt.createSpan({ cls: "tos-badge bad", text: `${info.count} \u6B21` });
      }
    } else {
      violCard.createDiv({ cls: "tos-vac-zero", text: "\u8FD1 7 \u65E5\u6C92\u6709\u9055\u7D00\uFF0C\u6B21\u6578\u5168\u70BA 0\u3002" });
    }
    const isRxCollapsed = !hasViolations && countedVaccines.length === 0 && !this.showAllVaccines;
    const rxCard = scratch.createDiv({ cls: `tos-card tos-rx-card${isRxCollapsed ? " is-collapsed tos-card-muted" : ""}` });
    const rxHead = rxCard.createDiv({ cls: "tos-card-hdr" });
    rxHead.createDiv({ cls: "tos-card-title", text: uiTitle("card_ops_rx", "\u{1F489} \u75AB\u82D7\u8655\u65B9\uFF08\u884C\u70BA\u5B9A\u7FA9 \xD7 \u8655\u65B9\uFF09") });
    rxCard.title = "\u9EDE\u5361\u7247\u53EF\u6536\u8D77\uFF0F\u5C55\u958B\u8655\u65B9";
    const rxRows = this.showAllVaccines ? ACTIVE_VACCINES : countedVaccines;
    if (!isRxCollapsed && rxRows.length) {
      const rWrap = rxCard.createDiv({ cls: "tos-table-wrap" });
      const rtbl = rWrap.createEl("table", { cls: "tos-table" });
      const rhr = rtbl.createEl("tr");
      for (const h of ["\u932F\u8AA4\u6A19\u7C64", "\u884C\u70BA\u5B9A\u7FA9", "\u75AB\u82D7\u8655\u65B9"]) rhr.createEl("th", { text: h });
      for (const v of rxRows) {
        const tr = rtbl.createEl("tr");
        tr.createEl("td", { cls: "tos-nowrap", text: v.tag });
        tr.createEl("td", { text: v.def });
        tr.createEl("td", { text: v.rx });
      }
    } else if (!isRxCollapsed) {
      rxCard.createDiv({ cls: "tos-vac-zero", text: "\u76EE\u524D\u96F6\u9055\u7D00\uFF0C\u6C92\u6709\u9700\u8981\u63A5\u7A2E\u7684\u8655\u65B9\u3002" });
    }
    const vacToggle = (isRxCollapsed ? rxHead : rxCard).createEl("button", {
      cls: "tos-ext-btn",
      text: this.showAllVaccines ? "\u6536\u8D77\u96F6\u9055\u7D00\u8655\u65B9" : isRxCollapsed ? `\u96F6\u9055\u7D00\u30FB\u5C55\u958B ${ACTIVE_VACCINES.length} \u9805\u8655\u65B9` : `\u986F\u793A\u5168\u90E8 ${ACTIVE_VACCINES.length} \u9805\u8655\u65B9`
    });
    vacToggle.onclick = (ev) => {
      ev.stopPropagation();
      this.showAllVaccines = !this.showAllVaccines;
      this.render(false);
    };
    rxCard.onclick = () => {
      this.showAllVaccines = !this.showAllVaccines;
      this.render(false);
    };
    const rightCard = scratch.createDiv({ cls: "tos-card tos-ops-drc" });
    const today = todayStr();
    const drcFile = this.app.vault.getAbstractFileByPath(`${DRC_DIR}/${today}_DRC.md`);
    const drcFm = drcFile instanceof import_obsidian8.TFile ? this.getFm(drcFile) : {};
    const initScore = Number(drcFm.mental_score) || 8;
    const initGoal = drcFm.tomorrow_one_goal && drcFm.tomorrow_one_goal !== "\u5BEB\u4E0B\u660E\u5929\u552F\u4E00\u8981\u6539\u9032\u7684 1 \u500B\u5177\u9AD4\u904E\u7A0B\u76EE\u6A19" ? drcFm.tomorrow_one_goal : "";
    let initLesson = "";
    if (drcFile instanceof import_obsidian8.TFile) {
      const drcText = await this.app.vault.read(drcFile);
      const m = drcText.match(/## 📝 駕駛艙快速復盤\s*\r?\n([\s\S]*?)(?=\r?\n---|\r?\n## |$)/);
      if (m && m[1]) {
        initLesson = m[1].split(/\r?\n/).map((line) => line.replace(/^\s*-\s*/, "").trim()).filter(Boolean).join("\n");
      }
    }
    const isDrcDone = String(drcFm.status).toLowerCase() === "done";
    const statusText = isDrcDone ? "\u5DF2\u7D50\u7B97" : drcFile ? "\u8349\u7A3F" : "\u672A\u5EFA\u6A94";
    const statusCls = isDrcDone ? "good" : drcFile ? "be" : "neutral";
    const rTitle = rightCard.createDiv({ cls: "tos-card-title" });
    rTitle.createSpan({ text: uiTitle("card_drc", "\u{1F319} \u4ECA\u65E5 DRC \u7D50\u7B97") });
    const rRight = rTitle.createDiv({ cls: "tos-row" });
    rRight.createSpan({ cls: "tos-badge neutral", text: today });
    rRight.createSpan({ cls: `tos-badge ${statusCls}`, text: statusText });
    const scoreBox = rightCard.createDiv({ cls: "tos-drc-score-box" });
    const scoreHead = scoreBox.createDiv({ cls: "tos-drc-score-head" });
    scoreHead.createSpan({ cls: "tos-drc-lbl", text: "\u5FC3\u6D41\u72C0\u614B" });
    const scoreValPill = scoreHead.createSpan({ cls: "tos-drc-score-pill", text: `${initScore} / 10` });
    const syncScoreTone = (val) => {
      const n = Number(val) || 0;
      scoreValPill.textContent = `${n} / 10`;
      scoreValPill.className = `tos-drc-score-pill ${n >= 8 ? "is-hi" : n >= 5 ? "is-mid" : "is-lo"}`;
    };
    syncScoreTone(initScore);
    const scoreInp = scoreBox.createEl("input", { type: "range", cls: "tos-drc-range" });
    scoreInp.min = "1";
    scoreInp.max = "10";
    scoreInp.value = String(initScore);
    scoreInp.oninput = () => syncScoreTone(scoreInp.value);
    const fLesson = rightCard.createDiv({ cls: "tos-field tos-drc-field" });
    fLesson.createSpan({ cls: "tos-drc-lbl", text: "\u4ECA\u65E5\u5FA9\u76E4" });
    const lessonInp = fLesson.createEl("textarea");
    lessonInp.rows = 3;
    lessonInp.value = initLesson;
    lessonInp.placeholder = "\u8A18\u4E0B\u6700\u6EFF\u610F\u64CD\u4F5C\u3001\u72AF\u932F\u539F\u56E0\u6216 1 \u53E5\u5FC3\u5F97...";
    const fGoal = rightCard.createDiv({ cls: "tos-field tos-drc-field" });
    fGoal.createSpan({ cls: "tos-drc-lbl", text: "\u{1F3AF} \u660E\u65E5\u552F\u4E00\u76EE\u6A19" });
    const goalInp = fGoal.createEl("input", { type: "text" });
    goalInp.value = initGoal;
    goalInp.placeholder = "\u660E\u5929\u53EA\u4FEE\u6B63 1 \u500B\u5177\u9AD4\u904E\u7A0B\u52D5\u4F5C...";
    const drcBtns = rightCard.createDiv({ cls: "tos-drc-actions" });
    const openDrcBtn = drcBtns.createEl("button", { cls: "tos-ghost-btn", text: "\u{1F4C4} \u539F\u6A94" });
    openDrcBtn.title = "\u958B\u555F\u4ECA\u65E5 DRC \u539F\u6A94\u7B46\u8A18";
    openDrcBtn.onclick = async () => {
      const file = await this.ensureTodayDrcFile();
      const leaf = this.app.workspace.getLeaf("tab");
      await leaf.openFile(file);
      await this.render();
    };
    const saveDraftBtn = drcBtns.createEl("button", { cls: "tos-ghost-btn", text: "\u{1F4BE} \u66AB\u5B58\u8349\u7A3F" });
    saveDraftBtn.onclick = () => this.ensureAndSaveDrc(scoreInp.value, lessonInp.value, goalInp.value, false);
    const finishBtn = drcBtns.createEl("button", {
      cls: `tos-btn-finish${isDrcDone ? " is-done" : ""}`,
      text: isDrcDone ? "\u2705 \u4ECA\u65E5\u5DF2\u5B8C\u6210\uFF08\u66F4\u65B0\uFF09" : "\u{1F3C1} \u7D50\u7B97\u4E26\u6A19\u8A18\u5B8C\u6210"
    });
    finishBtn.onclick = () => this.ensureAndSaveDrc(scoreInp.value, lessonInp.value, goalInp.value, true);
    board.mountCard("ops_gate", checkCard);
    board.mountCard("ops_sizer", sizerCard);
    board.mountCard("ops_drc", rightCard);
    board.mountCard("ops_rx", rxCard);
    board.mountCard("ops_viol", violCard);
    const activeTheme = normalizeTheme(this.plugin?.settings?.theme);
    if (activeTheme.showPlaybookWidget) {
      const pbCard = await renderPlaybookSpotlightCard(scratch, {
        app: this.app,
        pbList: stats.pbList || [],
        todayKey: today,
        titleText: uiTitle("card_ops_playbook", "\u{1F5BC}\uFE0F A+ Playbook \u6BCF\u65E5\u8996\u89BA\u9328\u5B9A"),
        openNotePath: (p, hints) => this.openNotePath(p, hints),
        createPbCard: () => this.createCard("pb")
      });
      board.mountCard("ops_playbook", pbCard);
    }
    board.finalize();
  }
  getScopedData(wrap, stats) {
    const today = todayStr();
    const monthPrefix = today.slice(0, 7);
    const daysAgoStr = (n) => {
      const d = /* @__PURE__ */ new Date();
      d.setDate(d.getDate() - n);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    };
    const rangeCard = wrap.createDiv({ cls: "tos-card tos-range-card" });
    const rangeBar = rangeCard.createDiv({ cls: "tos-card-title tos-range-hdr" });
    rangeBar.createSpan({ text: uiTitle("card_stats_overview", "\u23F1\uFE0F \u6230\u60C5\u7D71\u8A08\u5340\u9593") });
    const rangeRight = rangeBar.createDiv({ cls: "tos-row" });
    const rangePills = rangeRight.createDiv({ cls: "tos-row" });
    for (const rg of [
      { id: "all", label: "\u5168\u90E8\u7D00\u9304" },
      { id: "month", label: "\u672C\u6708" },
      { id: "30d", label: "\u8FD1 30 \u5929" },
      { id: "7d", label: "\u8FD1 7 \u5929" }
    ]) {
      const b = rangePills.createEl("button", {
        cls: `tos-filter-pill ${this.statsRange === rg.id ? "active" : ""}`,
        text: rg.label
      });
      b.onclick = (ev) => {
        ev.stopPropagation();
        this.statsRange = rg.id;
        this.render(false);
      };
    }
    const inRange = (t) => {
      if (this.statsRange === "all") return true;
      const dStr = (t.closeStr || "").slice(0, 10);
      if (!dStr) return false;
      if (this.statsRange === "month") return dStr.startsWith(monthPrefix);
      if (this.statsRange === "30d") return dStr >= daysAgoStr(30);
      if (this.statsRange === "7d") return dStr >= daysAgoStr(7);
      return true;
    };
    const closedScoped = stats.tradeDetails.filter(inRange);
    const openScoped = stats.openTrades.filter(inRange);
    return { today, closedScoped, openScoped, card: rangeCard };
  }
  renderCalendarCard(wrap, stats, today) {
    const calCard = wrap.createDiv({ cls: "tos-card tos-ledger-cal-card" });
    const calHead = calCard.createDiv({ cls: "tos-card-title" });
    calHead.createSpan({ text: `${uiTitle("card_ledger_cal", "\u{1F4C5} \u4EA4\u6613\u65E5\u66C6")}\uFF08${this.calYear} \u5E74 ${String(this.calMonth + 1).padStart(2, "0")} \u6708\uFF09` });
    const calNav = calHead.createDiv({ cls: "tos-row" });
    calNav.createSpan({ cls: "tos-badge neutral tos-tz-badge", text: `\u{1F552} ${getDayCutoffBadgeText()}` });
    const prevM = calNav.createEl("button", { text: "\u25C0" });
    prevM.onclick = () => {
      this.calMonth -= 1;
      if (this.calMonth < 0) {
        this.calMonth = 11;
        this.calYear -= 1;
      }
      this.render(false);
    };
    const todayM = calNav.createEl("button", { text: "\u4ECA\u5929" });
    todayM.onclick = () => {
      const [ty, tm] = todayStr().split("-").map(Number);
      this.calYear = ty || (/* @__PURE__ */ new Date()).getFullYear();
      this.calMonth = (tm || 1) - 1;
      this.render(false);
    };
    const nextM = calNav.createEl("button", { text: "\u25B6" });
    nextM.onclick = () => {
      this.calMonth += 1;
      if (this.calMonth > 11) {
        this.calMonth = 0;
        this.calYear += 1;
      }
      this.render(false);
    };
    const byDay = {};
    for (const t of [...stats.openTrades, ...stats.tradeDetails]) {
      const ds = (t.closeStr || "").slice(0, 10);
      if (!ds) continue;
      if (!byDay[ds]) byDay[ds] = [];
      byDay[ds].push(t);
    }
    const calGrid = calCard.createDiv({ cls: "tos-cal-grid" });
    for (const dw of ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]) {
      calGrid.createDiv({ cls: "tos-cal-dow", text: dw });
    }
    const firstDow = new Date(this.calYear, this.calMonth, 1).getDay();
    const daysInMonth = new Date(this.calYear, this.calMonth + 1, 0).getDate();
    for (let i = 0; i < firstDow; i++) {
      calGrid.createDiv({ cls: "tos-cal-cell is-dim" });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const ds = `${this.calYear}-${String(this.calMonth + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const dayTrades = byDay[ds] || [];
      const hasDrc = Boolean(this.app.vault.getAbstractFileByPath(`${DRC_DIR}/${ds}_DRC.md`));
      const cell = calGrid.createDiv({ cls: `tos-cal-cell${ds === today ? " is-today" : ""}` });
      const topRow = cell.createDiv({ cls: "tos-cal-top" });
      topRow.createSpan({ text: String(d) });
      if (hasDrc || dayTrades.length) {
        topRow.createSpan({ text: `${dayTrades.length ? `${dayTrades.length}\u55AE` : ""}${hasDrc ? " \u{1F319}" : ""}` });
      }
      if (dayTrades.length) {
        const hasOpen = dayTrades.some((x) => x.isOpen);
        const closedDay = dayTrades.filter((x) => !x.isOpen);
        const dayR = closedDay.reduce((s, x) => s + x.rVal, 0);
        const dayPnl = closedDay.reduce((s, x) => s + (x.netPnl || 0), 0);
        const cls = hasOpen ? "open" : dayR > 0 ? "win" : dayR < 0 ? "loss" : dayPnl > 0 ? "win" : dayPnl < 0 ? "loss" : "be";
        const rText = `${dayR >= 0 ? "+" : ""}${dayR.toFixed(1)}R`;
        const roundedPnl = Math.round(dayPnl);
        const usdText = roundedPnl === 0 ? "$0" : `${roundedPnl > 0 ? "+" : "-"}$${Math.abs(roundedPnl)}`;
        if (hasOpen) {
          cell.createDiv({ cls: `tos-cal-pnl ${cls}`, text: "\u{1F7E1} OPEN" });
        } else {
          const pnlEl = cell.createDiv({ cls: `tos-cal-pnl is-dual ${cls}` });
          pnlEl.title = `\u76C8\u8667\u6BD4\uFF1A${rText} \uFF5C \u76C8\u8667\uFF1A${usdText}`;
          pnlEl.createDiv({ cls: "tos-cal-pnl-r", text: rText });
          pnlEl.createDiv({ cls: "tos-cal-pnl-usd", text: usdText });
        }
      }
      cell.onclick = () => {
        const drcPath = hasDrc ? `${DRC_DIR}/${ds}_DRC.md` : "";
        if (dayTrades.length > 1 || dayTrades.length === 1 && hasDrc) {
          new DayDetailModal(this.app, ds, dayTrades, drcPath, this).open();
        } else if (dayTrades.length === 1) {
          this.openNotePath(dayTrades[0].file.path);
        } else if (hasDrc) {
          this.openNotePath(drcPath);
        } else if (ds === today) {
          this.ensureTodayDrcFile().then((f) => this.openNotePath(f.path));
        } else {
          new import_obsidian8.Notice(`${ds} \u5C1A\u7121\u4EA4\u6613\u6216 DRC \u7D00\u9304`);
        }
      };
    }
    return calCard;
  }
  renderLedgerTab(wrap, stats) {
    const today = todayStr();
    const closedScoped = stats.tradeDetails;
    const openScoped = stats.openTrades;
    const board = this.makeBoardHost(wrap, "ledger");
    const scratch = document.createElement("div");
    const allRecords = [...openScoped, ...[...closedScoped].reverse()];
    const isWinTrade = (t) => classifyTrade(t) === "win";
    const isLossOrBad = (t) => classifyTrade(t) === "loss" || !t.isOpen && !t.compliant;
    const isAPlus = (t) => !t.isOpen && (t.grade === "A+" || t.grade === "A");
    const recentCard = scratch.createDiv({ cls: "tos-card" });
    const postTodos = Array.isArray(stats?.postTodos) ? stats.postTodos : [];
    if (postTodos.length > 0) {
      const todoBar = recentCard.createDiv({ cls: "tos-post-todo-bar" });
      todoBar.createSpan({ cls: "tos-post-todo-title", text: `\u{1F4CC} \u4ECA\u65E5\u76E4\u5F8C\u5F85\u88DC (${postTodos.length})\uFF1A` });
      for (const td of postTodos) {
        const chip = todoBar.createEl("button", {
          cls: `tos-post-todo-chip is-${td.kind}`,
          text: `${td.label} \xB7 ${td.detail}`,
          title: td.kind === "drc" ? "\u9EDE\u64CA\u4E00\u9375\u5EFA\u7ACB\u4ECA\u65E5 DRC" : td.kind === "shot" ? "\u9EDE\u64CA\u958B\u555F\u4EA4\u6613\u7B46\u8A18\u8CBC\u4E0A\u622A\u5716" : "\u9EDE\u64CA\u958B\u555F\u7D50\u7B97\u7DE8\u8F2F\u8996\u7A97\u88DC\u9F4A\u8A55\u7D1A\uFF0F\u932F\u56E0"
        });
        chip.onclick = () => {
          if (td.kind === "drc") {
            void this.createCard("drc");
          } else if (td.kind === "shot" && td.file) {
            void this.openNotePath(td.file.path);
          } else if (td.file) {
            const matched = closedScoped.find((x) => x.file.path === td.file.path);
            if (matched) {
              new TradeEditModal(this.app, matched, async () => {
                await this.render(false);
              }).open();
            } else {
              void this.openNotePath(td.file.path);
            }
          }
        };
      }
    } else if (stats?.hasTodayClosed) {
      recentCard.createDiv({ cls: "tos-post-todo-done", text: "\u2728 \u4ECA\u65E5\u76E4\u5F8C\u5168\u9589\u74B0\uFF08\u622A\u5716\u30FB\u8A55\u7D1A\u30FBDRC \u7686\u5DF2\u6B78\u6A94\uFF09" });
    }
    const rTitle = recentCard.createDiv({ cls: "tos-card-title" });
    rTitle.createSpan({ text: uiTitle("card_ledger_main", "\u{1F4D2} \u4EA4\u6613\u7E3D\u5E33\u672C\uFF08\u9EDE\u64CA\u300C\u270F\uFE0F \u7D50\u7B97/\u7DE8\u8F2F\u300D\u514D\u624B\u6539 YAML\uFF09") });
    const rBtns = rTitle.createDiv({ cls: "tos-row" });
    for (const dm of [
      { id: "table", label: "\u{1F4CB} \u8868\u683C\u6A21\u5F0F" },
      { id: "kanban", label: "\u{1F5C2}\uFE0F \u57F7\u884C\u770B\u677F" }
    ]) {
      const b = rBtns.createEl("button", {
        cls: `tos-filter-pill ${this.ledgerDisplayMode === dm.id ? "active" : ""}`,
        text: dm.label
      });
      b.onclick = () => {
        this.ledgerDisplayMode = dm.id;
        this.render(false);
      };
    }
    const ledgerBar = recentCard.createDiv({ cls: "tos-ledger-bar" });
    if (this.ledgerDisplayMode === "table") {
      const viewPillsWrap = ledgerBar.createDiv({ cls: "tos-row" });
      const views = [
        { id: "all", label: `\u{1F4CB} \u5168\u90E8 (${allRecords.length})` },
        { id: "open", label: `\u{1F7E1} \u6301\u5009\u4E2D (${openScoped.length})` },
        { id: "win", label: `\u{1F7E2} \u76C8\u5229 (${closedScoped.filter(isWinTrade).length})` },
        { id: "loss", label: `\u{1F534} \u8667\u640D\uFF0F\u9055\u7D00 (${closedScoped.filter(isLossOrBad).length})` },
        { id: "aplus", label: `\u2B50 A+ / A (${closedScoped.filter(isAPlus).length})` }
      ];
      for (const v of views) {
        const btn = viewPillsWrap.createEl("button", {
          cls: `tos-filter-pill ${this.ledgerView === v.id ? "active" : ""}`,
          text: v.label
        });
        btn.onclick = () => {
          this.ledgerView = v.id;
          this.render(false);
        };
      }
    } else {
      ledgerBar.createSpan({ cls: "tos-sub-title", text: "\u4F9D 4 \u7A2E\u57F7\u884C\u72C0\u614B\u81EA\u52D5\u5206\u6B04\uFF08OPEN / WIN / LOSS / BE\uFF09" });
    }
    const ledgerRight = ledgerBar.createDiv({ cls: "tos-row" });
    if (this.ledgerSetupKeys && this.ledgerSetupKeys.length > 0) {
      const clearSetupBtn = ledgerRight.createEl("button", {
        cls: "tos-filter-pill active",
        text: `\u{1F3AF} ${this.ledgerSetupLabel || "\u62DB\u5F0F\u7BE9\u9078"} \u2715`,
        title: "\u9EDE\u64CA\u6E05\u9664\u5B50\u62DB\u5F0F\u7BE9\u9078\uFF0C\u986F\u793A\u5168\u90E8\u7D00\u9304"
      });
      clearSetupBtn.onclick = () => {
        this.ledgerSetupKeys = null;
        this.ledgerSetupLabel = "";
        this.render(false);
      };
    }
    if (this.ledgerDisplayMode === "kanban") {
      const compactBtn = ledgerRight.createEl("button", {
        cls: `tos-filter-pill ${this.kanbanCompact ? "active" : ""}`,
        text: this.kanbanCompact ? "\u{1F5DC}\uFE0F \u7CBE\u7C21\uFF1A\u524D\u4E09\u884C" : "\u{1F5DC}\uFE0F \u53EA\u986F\u524D\u4E09\u884C",
        title: "\u5207\u63DB\u770B\u677F\u5361\u7247\u53EA\u986F\u793A\u524D\u4E09\u884C\uFF08\u55AE\u865F\uFF0F\u5546\u54C1\uFF0F\u76C8\u8667\u8207\u65B9\u5411\uFF09"
      });
      compactBtn.onclick = () => {
        this.kanbanCompact = !this.kanbanCompact;
        this.render(false);
      };
    }
    const symbols = [
      "ALL",
      .../* @__PURE__ */ new Set([
        ...ACTIVE_LEDGER_SYMBOLS,
        ...allRecords.map((t) => String(t.symbol || "").trim().toUpperCase()).filter((s) => s && s !== "-")
      ])
    ];
    const symSel = ledgerRight.createEl("select", { cls: "tos-select" });
    for (const sym of symbols) {
      const opt = symSel.createEl("option", { value: sym, text: sym === "ALL" ? "\u5168\u90E8\u5546\u54C1" : sym });
      if (sym === this.ledgerSymbol) opt.selected = true;
    }
    symSel.onchange = () => {
      this.ledgerSymbol = symSel.value;
      this.render(false);
    };
    const filtered = allRecords.filter((t) => {
      if (this.ledgerSymbol !== "ALL" && t.symbol !== this.ledgerSymbol) return false;
      if (this.ledgerSetupKeys && this.ledgerSetupKeys.length > 0) {
        const s = String(t.setup || "").toLowerCase();
        if (!this.ledgerSetupKeys.some((k) => s.includes(String(k).toLowerCase()))) return false;
      }
      if (this.ledgerView === "open") return t.isOpen;
      if (this.ledgerView === "win") return isWinTrade(t);
      if (this.ledgerView === "loss") return isLossOrBad(t);
      if (this.ledgerView === "aplus") return isAPlus(t);
      return true;
    });
    const openEdit = (t) => new TradeEditModal(this.app, t, () => this.render(true)).open();
    if (this.ledgerDisplayMode === "kanban") {
      this.renderLedgerKanban(recentCard, allRecords, openEdit);
    } else if (filtered.length === 0) {
      recentCard.createDiv({
        cls: "tos-alert-box",
        text: allRecords.length === 0 ? "\u5C1A\u7121\u4EA4\u6613\u7D00\u9304\uFF0C\u8ACB\u7531\u300C\u2694\uFE0F \u4ECA\u65E5\u4F5C\u6230\u300D\u901A\u904E 7/7 \u9598\u9580\u5F8C\u300C\u{1F4DD} \u5E36\u5165\u5EFA\u4EA4\u6613\u5361\u300D\u3002" : "\u76EE\u524D\u7BE9\u9078\u689D\u4EF6\u4E0B\u6C92\u6709\u7B26\u5408\u7684\u4EA4\u6613\u7D00\u9304\u3002"
      });
    } else {
      this.renderLedgerTable(recentCard, filtered, openEdit);
    }
    const calCard = this.renderCalendarCard(scratch, stats, today);
    const drcCard = scratch.createDiv({ cls: "tos-card tos-ledger-drc-card" });
    const dHead = drcCard.createDiv({ cls: "tos-card-title" });
    dHead.createSpan({ text: uiTitle("card_ledger_drc", "\u{1F319} \u6700\u8FD1 7 \u5929 DRC") });
    if (stats.recentDrcs.length === 0) {
      drcCard.createDiv({ cls: "tos-alert-box", text: "\u76EE\u524D\u5C1A\u7121 DRC \u7D00\u9304\u3002" });
    } else {
      const toNum = (v) => v === "" || v == null || v === "-" ? NaN : Number(v);
      const scores = stats.recentDrcs.map((d) => toNum(d.mentalScore)).filter(Number.isFinite);
      const rVals = stats.recentDrcs.map((d) => toNum(d.dayR)).filter(Number.isFinite);
      const dSum = dHead.createDiv({ cls: "tos-drc-summary" });
      if (scores.length) {
        const avg = scores.reduce((s, x) => s + x, 0) / scores.length;
        dSum.createSpan({ cls: "tos-badge neutral", text: `\u5FC3\u6D41 ${avg.toFixed(1)}` });
      }
      if (rVals.length) {
        const sumR = rVals.reduce((s, x) => s + x, 0);
        dSum.createSpan({ cls: `tos-badge ${sumR >= 0 ? "good" : "bad"}`, text: `${sumR >= 0 ? "+" : ""}${sumR.toFixed(2)}R` });
      }
      const dList = drcCard.createDiv({ cls: "tos-drc-list tos-drc-compact-list" });
      const WD = ["\u65E5", "\u4E00", "\u4E8C", "\u4E09", "\u56DB", "\u4E94", "\u516D"];
      for (const d of stats.recentDrcs) {
        const item = dList.createDiv({ cls: "tos-drc-card-item" });
        item.title = `${d.date}\uFF08\u9EDE\u64CA\u958B\u555F DRC\uFF09`;
        item.tabIndex = 0;
        item.onclick = () => this.openNotePath(d.file.path);
        item.onkeydown = (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            this.openNotePath(d.file.path);
          }
        };
        const top = item.createDiv({ cls: "tos-drc-card-top" });
        const dt = /* @__PURE__ */ new Date(`${d.date}T00:00:00`);
        const dateCell = top.createSpan({ cls: "tos-drc-date-inline" });
        if (Number.isNaN(dt.getTime())) {
          dateCell.setText(d.date);
        } else {
          dateCell.createSpan({ text: `${String(dt.getMonth() + 1).padStart(2, "0")}/${String(dt.getDate()).padStart(2, "0")}` });
          dateCell.createSpan({ cls: "tos-drc-wd", text: ` \u9031${WD[dt.getDay()]}` });
        }
        const sc = toNum(d.mentalScore);
        const scoreCell = top.createSpan({ cls: "tos-drc-score" });
        if (Number.isFinite(sc)) {
          const lv = sc >= 8 ? "hi" : sc >= 5 ? "mid" : "lo";
          scoreCell.createSpan({ cls: `tos-drc-score-num is-${lv}`, text: String(sc) });
          const bar = scoreCell.createSpan({ cls: "tos-drc-bar" });
          bar.createSpan({ cls: `is-${lv}` }).style.width = `${Math.max(0, Math.min(100, sc * 10))}%`;
        } else {
          scoreCell.createSpan({ cls: "tos-muted", text: "-" });
        }
        const rv = toNum(d.dayR);
        top.createSpan({
          cls: `tos-drc-r ${Number.isFinite(rv) ? rv > 0 ? "is-pos" : rv < 0 ? "is-neg" : "is-zero" : "is-zero"}`,
          text: Number.isFinite(rv) ? `${rv > 0 ? "+" : ""}${rv.toFixed(2)}R` : "-"
        });
        item.createDiv({
          cls: `tos-drc-goal tos-drc-card-goal${d.goal ? "" : " is-empty"}`,
          text: d.goal ? `\u{1F3AF} ${d.goal}` : "\u5C1A\u672A\u8A2D\u5B9A\u660E\u65E5\u904E\u7A0B\u76EE\u6A19"
        });
      }
    }
    board.mountCard("ledger_main", recentCard);
    board.mountCard("ledger_cal", calCard);
    board.mountCard("ledger_drc", drcCard);
    board.finalize();
  }
  renderLedgerKanban(parent, allRecords, openEdit) {
    const kGrid = parent.createDiv({ cls: "tos-kanban-grid" });
    const cols = [
      { key: "open", cls: "k-open", title: "\u{1F535} \u6301\u5009\u4E2D (OPEN)" },
      { key: "win", cls: "k-win", title: "\u{1F7E2} \u76C8\u5229 (WIN)" },
      { key: "loss", cls: "k-loss", title: "\u{1F534} \u8667\u640D (LOSS)" },
      { key: "be", cls: "k-be", title: "\u{1F7E0} \u5E73\u4FDD (BE)" }
    ];
    const symMetaLookup = Object.fromEntries(
      [...INTEL_SYMBOL_MAP, INTEL_BTC_SPEC].map((x) => {
        const icon = x.symbol === "XAUUSD" ? "\u{1FA99}" : x.symbol === "BTCUSD" ? "\u20BF" : x.symbol.includes("NSX") || x.symbol.includes("SPX") ? "\u{1F4C8}" : "\u{1F4B1}";
        return [x.symbol, { label: x.label, icon }];
      })
    );
    for (const c of cols) {
      const items = allRecords.filter(
        (t) => (this.ledgerSymbol === "ALL" || t.symbol === this.ledgerSymbol) && classifyTrade(t) === c.key
      );
      const colEl = kGrid.createDiv({ cls: `tos-kanban-col ${c.cls}` });
      const hd = colEl.createDiv({ cls: "tos-kanban-head" });
      hd.createSpan({ text: c.title });
      hd.createSpan({ cls: "tos-kanban-count", text: String(items.length) });
      if (items.length === 0) {
        colEl.createDiv({ cls: "tos-kanban-empty", text: "\u7121\u7D00\u9304" });
        continue;
      }
      for (const t of items) {
        const isBadTrade = !t.isOpen && !t.compliant;
        const card = colEl.createDiv({ cls: "tos-kanban-item" });
        const dtFallback = ((t.isOpen ? t.openStr : t.closeStr) || "").slice(2, 10).replace(/-/g, "_") || t.name;
        const row0Id = formatTradeId(t.name, dtFallback);
        const row0 = card.createDiv({ cls: "tos-kanban-top" });
        row0.createSpan({ cls: "tos-kanban-date-id", text: row0Id });
        const row0Right = row0.createDiv({ cls: "tos-row tos-kanban-row0-right" });
        const dirUpper = String(t.direction || "").toUpperCase();
        const isLongDir = dirUpper.includes("LONG");
        const isShortDir = dirUpper.includes("SHORT");
        row0Right.createSpan({
          cls: `tos-dir-tag ${isLongDir ? "is-long" : isShortDir ? "is-short" : ""}`,
          text: dirUpper || "-"
        });
        const editBtn = row0Right.createEl("button", { cls: "tos-kanban-edit-btn", text: "\u270F\uFE0F", title: "\u7D50\u7B97 / \u7DE8\u8F2F" });
        editBtn.onclick = () => openEdit(t);
        const symMeta = symMetaLookup[t.symbol];
        const symTitle = symMeta ? `${t.symbol} ${symMeta.label.replace(/\s*\(.*?\)/, "")}` : t.symbol;
        const symRow = card.createDiv({ cls: "tos-kanban-sym-row" });
        const link = symRow.createSpan({ cls: "tos-mistake-link tos-kanban-sym-link", text: symTitle });
        link.onclick = () => this.openNotePath(t.file.path);
        const resRow = card.createDiv({ cls: "tos-kanban-r tos-kanban-r-split" });
        const resLeft = resRow.createDiv({ cls: "tos-kanban-r-left" });
        if (t.isOpen) {
          resLeft.createSpan({ cls: "tos-badge open", text: "OPEN" });
          const openMs = t.openStr ? Date.parse(String(t.openStr).replace(" ", "T")) : NaN;
          if (Number.isFinite(openMs)) {
            const hrs = Math.max(0, (Date.now() - openMs) / 36e5);
            const is8hWarn = hrs >= 7.5 && !String(t.setup || "").includes("\u58D3\u7E2E");
            resLeft.createSpan({
              cls: `tos-smart-pill ${is8hWarn ? "is-danger" : "is-dim"}`,
              text: is8hWarn ? `\u23F3 \u5DF2\u6301 ${hrs.toFixed(1)}h (8H\u6B62\u640D)` : `\u23F1\uFE0F ${hrs.toFixed(1)}h`,
              title: is8hWarn ? "\u52D5\u80FD\u56DE\u6D41\u6301\u5009\u5DF2\u8FD1/\u6EFF 8 \u5C0F\u6642\uFF0C\u8ACB\u6AA2\u67E5\u662F\u5426\u7121\u52D5\u80FD\u4E3B\u52D5\u5E73\u5009" : "\u76EE\u524D\u5DF2\u6301\u5009\u6642\u6578"
            });
          }
        } else {
          const rCls = t.rVal > 0 ? "tos-txt-win" : t.rVal < 0 ? "tos-txt-loss" : "";
          resLeft.createSpan({ cls: rCls, text: `${t.rVal >= 0 ? "+" : ""}${t.rVal.toFixed(1)}R` });
          const roundedPnl = Math.round(t.netPnl);
          const pnlCls = roundedPnl > 0 ? "tos-txt-win" : roundedPnl < 0 ? "tos-txt-loss" : "";
          resLeft.createSpan({
            cls: `tos-kanban-pnl ${pnlCls}`.trim(),
            text: roundedPnl === 0 ? "$0" : `${roundedPnl > 0 ? "+" : "-"}$${Math.abs(roundedPnl)}`
          });
        }
        const cache = this.app.metadataCache.getFileCache(t.file);
        const embeds = cache?.embeds || [];
        const headings = cache?.headings || [];
        const entryH = headings.find((h) => h.heading.includes("\u5165\u5834\u622A\u5716"));
        const exitH = headings.find((h) => h.heading.includes("\u51FA\u5834\u622A\u5716"));
        const entryLine = entryH ? entryH.position.start.line : -1;
        const exitLine = exitH ? exitH.position.start.line : -1;
        const hasEntryShot = entryLine >= 0 ? embeds.some((e) => e.position.start.line > entryLine && (exitLine < 0 || e.position.start.line < exitLine)) : embeds.length > 0;
        const hasExitShot = exitLine >= 0 ? embeds.some((e) => e.position.start.line > exitLine) : false;
        let missShotText = "";
        let missShotTitle = "";
        if (t.isOpen) {
          if (!hasEntryShot) {
            missShotText = "\u{1F4F7} \u7F3A\u9032";
            missShotTitle = "\u5C1A\u672A\u8CBC\u5165\u300C\u5165\u5834\u622A\u5716\u300D";
          }
        } else if (!hasEntryShot && !hasExitShot) {
          missShotText = "\u{1F4F7} \u7F3A\u9032/\u51FA";
          missShotTitle = "\u5C1A\u672A\u8CBC\u5165\u300C\u5165\u5834\u622A\u5716\u300D\u8207\u300C\u51FA\u5834\u622A\u5716\u300D";
        } else if (!hasEntryShot) {
          missShotText = "\u{1F4F7} \u7F3A\u9032";
          missShotTitle = "\u5C1A\u672A\u8CBC\u5165\u300C\u5165\u5834\u622A\u5716\u300D\uFF08\u51FA\u5834\u5716\u5DF2\u8CBC\uFF09";
        } else if (!hasExitShot) {
          missShotText = "\u{1F4F7} \u7F3A\u51FA";
          missShotTitle = "\u5C1A\u672A\u8CBC\u5165\u300C\u51FA\u5834\u622A\u5716\u300D\uFF08\u5165\u5834\u5716\u5DF2\u8CBC\uFF09";
        }
        if (missShotText) {
          resRow.createSpan({ cls: "tos-kanban-miss-shot", text: missShotText, title: missShotTitle });
        }
        if (this.kanbanCompact) continue;
        const pxRow = card.createDiv({ cls: "tos-kanban-top" });
        const priceInfo = t.isOpen ? `\u9032 ${t.entryPrice || "-"} \uFF5C SL ${t.sl || "-"} \uFF5C TP ${t.tp || "-"}` : `\u9032 ${t.entryPrice || "-"} \u2192 \u51FA ${t.exitPrice || "-"}`;
        const pxTip = `SL ${t.sl || "-"} \uFF5C TP ${t.tp || "-"}${t.obstacle ? ` \uFF5C \u969C\u7919 ${t.obstacle}` : ""}`;
        pxRow.title = pxTip;
        const pxSpan = pxRow.createSpan({ cls: "tos-kanban-px", text: priceInfo });
        pxSpan.title = pxTip;
        if (!t.isOpen && t.holdingTime && t.holdingTime !== "-") {
          const holdSpan = pxRow.createSpan({ cls: "tos-kanban-hold", text: `\u23F1\uFE0F ${t.holdingTime}` });
          holdSpan.title = pxTip;
        }
        if (t.be || t.halfRisk || t.cancel2k || t.overnightHalf) {
          const discRow = card.createDiv({ cls: "tos-kanban-tags tos-kanban-disc-row" });
          if (t.be) discRow.createSpan({ cls: "tos-kdisc is-be", text: "BE" });
          if (t.halfRisk) discRow.createSpan({ cls: "tos-kdisc is-half", text: "-0.5R" });
          if (t.cancel2k) discRow.createSpan({ cls: "tos-kdisc is-2k", text: "2K\u64A4" });
          if (t.overnightHalf) discRow.createSpan({ cls: "tos-kdisc is-ov", text: "\u904E\u591C\u6E1B\u534A" });
        }
        const tagsRow = card.createDiv({ cls: "tos-kanban-tags tos-kanban-attr-row" });
        if (t.setup && t.setup !== "-") tagsRow.createSpan({ cls: "tos-ktag", text: t.setup });
        if (t.session && t.session !== "\u672A\u586B" && t.session !== "-") {
          const shortSess = t.session.replace(/盤$/, "");
          tagsRow.createSpan({ cls: "tos-ktag", text: shortSess });
        }
        if (t.grade && t.grade !== "-" && t.grade !== "\u672A\u8A55\u7D1A") {
          tagsRow.createSpan({ cls: "tos-ktag", text: t.grade });
        }
        if (t.lots) tagsRow.createSpan({ cls: "tos-ktag", text: `${t.lots}\u624B` });
        if (t.notes) {
          const noteDisplay = t.notes.replace(/^(?:📌|💊)\s*/, "\u{1F489} ");
          card.createDiv({ cls: "tos-kanban-note", text: noteDisplay, title: noteDisplay });
        }
        if (isBadTrade) {
          const foot = card.createDiv({ cls: "tos-kanban-foot" });
          const cleanErrs = Array.isArray(t.errTags) && t.errTags.length ? t.errTags.map((x) => x.replace(/^#?錯_?/, "").replace(/_/g, " ")).join("\u3001") : "\u672A\u8A18\u9304\u75AB\u82D7\u9805\u76EE";
          foot.createDiv({ cls: "tos-kanban-bad-pill", text: `\u{1F6A8} \u9055\u7D00\uFF1A${cleanErrs}` });
        }
      }
    }
  }
  renderLedgerTable(parent, filtered, openEdit) {
    const tblWrap = parent.createDiv({ cls: "tos-table-wrap" });
    const rtbl = tblWrap.createEl("table", { cls: "tos-table tos-table-wide tos-ledger-tbl" });
    const rhr = rtbl.createEl("tr");
    for (const h of ["\u4EA4\u6613\u55AE", "\u54C1\u7A2E", "\u65B9\u5411", "\u7D50\u679C", "\u7B56\u7565", "\u8A55\u7D1A", "\u9032\u5834 \u2192 \u51FA\u5834", "\u624B\u6578", "\u6301\u5009", "R \u500D\u6578", "\u6DE8\u76C8\u8667", "\u7D00\u5F8B", "\u64CD\u4F5C"]) {
      rhr.createEl("th", { text: h });
    }
    const outcomeBadgeMap = {
      open: { cls: "open", text: "\u{1F7E1} OPEN" },
      win: { cls: "good", text: "\u{1F7E2} WIN" },
      loss: { cls: "bad", text: "\u{1F534} LOSS" },
      be: { cls: "be", text: "\u{1F7E0} BE" }
    };
    for (const t of filtered) {
      const tr = rtbl.createEl("tr");
      const shortId = formatTradeId(t.name, t.name.replace(new RegExp(`_${t.symbol}$`), ""));
      const tdName = tr.createEl("td", { cls: "tos-mistake-link", text: shortId, title: t.notes || t.name });
      tdName.onclick = () => this.openNotePath(t.file.path);
      tr.createEl("td", { text: t.symbol });
      const tdDir = tr.createEl("td");
      const dirUpper = String(t.direction || "").toUpperCase();
      const isLongDir = dirUpper.includes("LONG");
      const isShortDir = dirUpper.includes("SHORT");
      tdDir.createSpan({
        cls: `tos-dir-tag ${isLongDir ? "is-long" : isShortDir ? "is-short" : ""}`,
        text: dirUpper || "-"
      });
      const tdRes = tr.createEl("td");
      const ocInfo = outcomeBadgeMap[classifyTrade(t)];
      tdRes.createSpan({ cls: `tos-badge ${ocInfo.cls}`, text: ocInfo.text });
      tr.createEl("td", { text: t.setup });
      tr.createEl("td", { text: t.grade });
      const pxText = t.isOpen ? `${t.entryPrice || "-"} (SL ${t.sl || "-"})` : `${t.entryPrice || "-"} \u2192 ${t.exitPrice || "-"}`;
      tr.createEl("td", { text: pxText });
      tr.createEl("td", { text: String(t.lots ?? "-") });
      tr.createEl("td", { text: t.isOpen ? "\u23F3" : t.holdingTime || "-" });
      const rCls = t.isOpen ? "" : t.rVal > 0 ? "tos-txt-win" : t.rVal < 0 ? "tos-txt-loss" : "";
      tr.createEl("td", { cls: rCls, text: t.isOpen ? "\u2014" : `${t.rVal >= 0 ? "+" : ""}${t.rVal.toFixed(2)}R` });
      const pnlCls = t.isOpen ? "" : t.netPnl > 0 ? "tos-txt-win" : t.netPnl < 0 ? "tos-txt-loss" : "";
      const pnlText = t.isOpen ? "\u2014" : t.netPnl === 0 ? "$0.0" : `${t.netPnl > 0 ? "+" : "-"}$${Math.abs(t.netPnl).toFixed(1)}`;
      tr.createEl("td", { cls: pnlCls, text: pnlText });
      const flags = [
        t.be ? "BE" : "",
        t.halfRisk ? "-0.5R" : "",
        t.cancel2k ? "2K\u64A4" : "",
        t.overnightHalf ? "\u904E\u591C\u6E1B\u534A" : ""
      ].filter(Boolean).join("\xB7");
      const discText = t.isOpen ? `\u23F3${flags ? ` ${flags}` : ""}` : t.compliant ? `\u2705${flags ? ` ${flags}` : ""}` : `\u{1F6A8} \u9055\u7D00${flags ? ` ${flags}` : ""}`;
      tr.createEl("td", { text: discText });
      const tdAct = tr.createEl("td");
      const eb = tdAct.createEl("button", { cls: "tos-icon-btn", text: "\u270F\uFE0F", title: "\u7DE8\u8F2F / \u7D50\u7B97" });
      eb.onclick = () => openEdit(t);
    }
  }
  renderStatsTab(wrap, stats) {
    const sWrap = wrap.createDiv({ cls: "tos-stats-compact" });
    const board = this.makeBoardHost(sWrap, "stats");
    const scratch = document.createElement("div");
    const { closedScoped, card: overviewCard } = this.getScopedData(scratch, stats);
    const ns = calcTradeMetrics(closedScoped);
    const byGrade = groupMetrics(closedScoped, "grade").sort((a, b) => a.grade.localeCompare(b.grade));
    const bySession = groupMetrics(closedScoped, "session").sort((a, b) => b.n - a.n);
    const bySetup = groupMetrics(closedScoped, "setup").sort((a, b) => b.n - a.n);
    const bySymbol = groupMetrics(closedScoped, "symbol").sort((a, b) => b.totalR - a.totalR);
    const kpiGrid = overviewCard.createDiv({ cls: "tos-kpi-grid tos-gate-grid tos-gate-grid-5 tos-ns-grid-5" });
    const expR = ns.n ? ns.totalR / ns.n : 0;
    const pfGoal = Number(ACTIVE_GATES.pfTarget) > 0 ? Number(ACTIVE_GATES.pfTarget) : 2;
    const pfGoalTxt = pfGoal.toFixed(1);
    const pctOf = (val, max) => Math.max(0, Math.min(100, val / Math.max(1e-3, max) * 100));
    const nsCards = [
      {
        step: "01",
        cls: "c-blue",
        label: "\u7372\u5229\u56E0\u5B50",
        num: ns.n ? ns.pf.toFixed(2) : "--",
        den: ` / >${pfGoalTxt}`,
        pct: ns.n ? pctOf(ns.pf, pfGoal) : 0,
        sub: ns.n ? `\u76EE\u6A19 > ${pfGoalTxt}` : `\u5C1A\u7121\u5E73\u5009\uFF08\u76EE\u6A19 > ${pfGoalTxt}\uFF09`,
        good: ns.pf > pfGoal,
        badge: ns.pf > pfGoal ? "\u9054\u6A19" : "\u672A\u9054\u6A19"
      },
      {
        step: "02",
        cls: "c-purple",
        label: "\u5E73\u5747\u8667\u640D R",
        num: ns.n ? `${ns.avgLossR.toFixed(2)}R` : "--",
        den: " / \u2264-0.5R",
        pct: ns.n ? ns.avgLossR >= -0.5 ? 100 : pctOf(0.5, Math.abs(ns.avgLossR)) : 0,
        sub: ns.n ? "0721 \u58D3\u640D\u7D05\u7DDA \u2264 -0.5R" : "\u58D3\u640D\u63A7\u7BA1\u76EE\u6A19 \u2264 -0.5R",
        good: ns.avgLossR >= -0.5,
        badge: ns.avgLossR >= -0.5 ? "\u5408\u898F" : "\u8D85\u6A19"
      },
      {
        step: "03",
        cls: "c-green",
        label: "\u5E73\u5747\u7372\u5229 R",
        num: ns.n ? `+${ns.avgWinR.toFixed(2)}R` : "--",
        den: " / \u2265+1.5R",
        pct: ns.n ? pctOf(ns.avgWinR, 1.5) : 0,
        sub: ns.n ? "\u76C8\u8667\u5EF6\u4F38\u76EE\u6A19 +1.5R" : "\u76EE\u6A19 \u2265 +1.50R",
        good: ns.avgWinR >= 1.5,
        badge: ns.avgWinR >= 1.5 ? "\u9054\u6A19" : "\u5F85\u5EF6\u4F38"
      },
      {
        step: "04",
        cls: "c-cyan",
        label: "\u884C\u70BA\u5408\u898F\u7387",
        num: ns.n ? `${ns.compRate.toFixed(1)}%` : "--",
        den: " / 95%",
        pct: ns.n ? pctOf(ns.compRate, 95) : 0,
        sub: ns.n ? "\u96F6\u9055\u7D00\u7D00\u5F8B\u5E95\u7DDA 95%" : "\u7D00\u5F8B\u5408\u898F\u76EE\u6A19 \u2265 95%",
        good: ns.compRate >= 95,
        badge: ns.compRate >= 95 ? "\u6975\u4F73" : "\u8B66\u6212"
      },
      {
        step: "05",
        cls: "c-amber",
        label: "\u7D2F\u8A08\u6DE8\u76C8\u8667",
        num: `${ns.totalR >= 0 ? "+" : ""}${ns.totalR.toFixed(2)}R`,
        den: ` ($${ns.netPnl.toFixed(0)})`,
        pct: ns.n ? Math.min(100, ns.winRate) : 0,
        sub: ns.n ? `\u52DD\u7387 ${ns.winRate.toFixed(0)}% \xB7 \u671F\u671B ${expR >= 0 ? "+" : ""}${expR.toFixed(2)}R/\u55AE` : "0 \u7B46\u7D50\u7B97\uFF08\u5F85\u958B\u55AE\uFF09",
        good: ns.totalR >= 0,
        badge: `${ns.n} \u55AE`
      }
    ];
    for (const c of nsCards) {
      const box = kpiGrid.createDiv({ cls: `tos-kpi tos-kpi-accent ${c.cls}${ns.n > 0 && c.good ? " is-complete" : ""}` });
      const top = box.createDiv({ cls: "tos-kpi-top" });
      const nameWrap = top.createDiv({ cls: "tos-gate-name-wrap" });
      nameWrap.createSpan({ cls: "tos-gate-step", text: c.step });
      nameWrap.createSpan({ cls: "tos-gate-name", text: c.label });
      if (ns.n > 0) {
        top.createSpan({ cls: `tos-badge ${c.good ? "good" : "bad"}`, text: c.badge });
      }
      const valEl = box.createDiv({ cls: "tos-kpi-val tos-gate-val" });
      valEl.createSpan({ cls: "tos-kpi-num", text: c.num });
      valEl.createSpan({ cls: "tos-kpi-den", text: c.den });
      const track = box.createDiv({ cls: "tos-bar-track" });
      track.createDiv({ cls: "tos-bar-fill" }).style.width = `${c.pct}%`;
      box.createDiv({ cls: "tos-kpi-sub", text: c.sub });
    }
    const microBe = closedScoped.filter((t) => Math.abs(t.rVal) <= 0.15).length;
    const realNonBe = closedScoped.filter((t) => Math.abs(t.rVal) > 0.15);
    const realWins = realNonBe.filter((t) => t.rVal > 0.15).length;
    const realDen = realNonBe.length;
    const realWr = realDen > 0 ? (realWins / realDen * 100).toFixed(1) : "--";
    const scaleOk = ns.n > 0 && ns.avgLossR >= -0.5;
    const smartBar = overviewCard.createDiv({ cls: "tos-stats-smart-bar" });
    smartBar.createSpan({
      cls: `tos-smart-pill ${realDen > 0 && Number(realWr) >= 60 ? "is-ok" : "is-dim"}`,
      text: `\u{1F3AF} \u5254\u9664\u5FAE\u5229 BE(${microBe}\u7B46) \u771F\u5BE6\u52DD\u7387\uFF1A${realWr}% / 60%`
    });
    smartBar.createSpan({
      cls: `tos-smart-pill ${scaleOk ? "is-ok" : ns.n ? "is-danger" : "is-dim"}`,
      text: scaleOk ? `\u{1F7E2} Our Multiple (${ns.avgLossR.toFixed(2)}R) < 0.5R \xB7 \u53EF\u64F4\u5F35` : ns.n ? `\u{1F534} \u5747\u8667 ${ns.avgLossR.toFixed(2)}R \xB7 \u7981\u52A0\u98A8\u96AA` : "\u{1F6E1}\uFE0F \u5C1A\u7121\u64F4\u5009\u6A23\u672C"
    });
    const curveCard = this.renderEquityCurve(scratch, closedScoped);
    const donutCard = this.renderDonutChart(scratch, closedScoped, ns.winRate);
    const leftCard = scratch.createDiv({ cls: "tos-card" });
    const leftHead = leftCard.createDiv({ cls: "tos-card-title" });
    leftHead.createSpan({
      text: this.statsLeftTab === "setup" ? uiTitle("card_stats_setup", "\u{1F9ED} \u7B56\u7565\u8868\u73FE") : uiTitle("card_stats_symbol", "\u{1F4B9} \u5404\u54C1\u7A2E\u8868\u73FE\uFF08\u4F9D\u7D2F\u8A08 R\uFF09")
    });
    const leftTabs = leftHead.createDiv({ cls: "tos-row" });
    for (const tb of [
      { id: "setup", label: "\u{1F9ED} \u7B56\u7565" },
      { id: "symbol", label: "\u{1F4B9} \u54C1\u7A2E" }
    ]) {
      const b = leftTabs.createEl("button", {
        cls: `tos-filter-pill ${this.statsLeftTab === tb.id ? "active" : ""}`,
        text: tb.label
      });
      b.onclick = () => {
        this.statsLeftTab = tb.id;
        this.render(false);
      };
    }
    const rColorCls = (v) => v > 0 ? "tos-txt-win" : v < 0 ? "tos-txt-loss" : "";
    if (this.statsLeftTab === "setup") {
      this.renderMetricsTable(
        leftCard,
        ["\u7B56\u7565", "\u7B46\u6578", "\u52DD\u7387", "PF", "\u7D2F\u8A08 R"],
        bySetup.map((s) => [
          s.setup,
          String(s.n),
          `${s.winRate.toFixed(0)}%`,
          s.pf.toFixed(2),
          { text: `${s.totalR >= 0 ? "+" : ""}${s.totalR.toFixed(2)}R`, cls: rColorCls(s.totalR) }
        ]),
        "\u76EE\u524D\u5340\u9593\u5C1A\u7121\u5DF2\u5E73\u5009\u7B56\u7565\u7D71\u8A08\u3002"
      );
    } else {
      this.renderMetricsTable(
        leftCard,
        ["\u5546\u54C1 Symbol", "\u7B46\u6578", "\u52DD\u7387", "PF", "\u7D2F\u8A08 R", "\u6DE8\u76C8\u8667"],
        bySymbol.map((sy) => [
          sy.symbol,
          String(sy.n),
          `${sy.winRate.toFixed(0)}%`,
          sy.pf.toFixed(2),
          { text: `${sy.totalR >= 0 ? "+" : ""}${sy.totalR.toFixed(2)}R`, cls: rColorCls(sy.totalR) },
          { text: `$${sy.netPnl.toFixed(1)}`, cls: rColorCls(sy.netPnl) }
        ]),
        "\u76EE\u524D\u5340\u9593\u5C1A\u7121\u5DF2\u5E73\u5009\u54C1\u7A2E\u7D71\u8A08\u3002"
      );
    }
    const rightCard = scratch.createDiv({ cls: "tos-card" });
    const rightHead = rightCard.createDiv({ cls: "tos-card-title" });
    const rightTitleMap = {
      grade: uiTitle("card_stats_grade", "\u{1F3AF} A\uFF5EE \u54C1\u8CEA\u7167\u5996\u93E1"),
      session: uiTitle("card_stats_session", "\u{1F552} \u4EA4\u6613\u6642\u6BB5\u8868\u73FE\uFF08\u4E9E\uFF0F\u502B\uFF0F\u7F8E\uFF09"),
      slice: uiTitle("card_stats_slice", "\u{1F9EA} \u6BCF 25 \u7B46\u5916\u79D1\u5207\u7247\u9AD4\u6AA2")
    };
    const hasSlice = stats.tradeCount >= 25;
    if (this.statsRightTab === "slice" && !hasSlice) {
      this.statsRightTab = "grade";
    }
    rightHead.createSpan({ text: rightTitleMap[this.statsRightTab] || rightTitleMap.grade });
    const rightTabs = rightHead.createDiv({ cls: "tos-row" });
    const rightTabDefs = [
      { id: "grade", label: "\u{1F3AF} \u8A55\u7D1A" },
      { id: "session", label: "\u{1F552} \u6642\u6BB5" }
    ];
    if (hasSlice) rightTabDefs.push({ id: "slice", label: "\u{1F9EA} \u5207\u7247" });
    for (const tb of rightTabDefs) {
      const b = rightTabs.createEl("button", {
        cls: `tos-filter-pill ${this.statsRightTab === tb.id ? "active" : ""}`,
        text: tb.label
      });
      b.onclick = () => {
        this.statsRightTab = tb.id;
        this.render(false);
      };
    }
    if (this.statsRightTab === "grade") {
      this.renderMetricsTable(
        rightCard,
        ["\u8A55\u7D1A", "\u7B46\u6578", "\u52DD\u7387", "\u7D2F\u8A08 R", "\u6DE8\u76C8\u8667"],
        byGrade.map((g) => [
          g.grade,
          String(g.n),
          `${g.winRate.toFixed(0)}%`,
          { text: `${g.totalR >= 0 ? "+" : ""}${g.totalR.toFixed(2)}R`, cls: rColorCls(g.totalR) },
          { text: `$${g.netPnl.toFixed(0)}`, cls: rColorCls(g.netPnl) }
        ]),
        "\u76EE\u524D\u5340\u9593\u5C1A\u7121\u5DF2\u5E73\u5009\u6A21\u64EC\uFF0F\u5BE6\u76E4\u4EA4\u6613\u7D00\u9304\u3002"
      );
    } else if (this.statsRightTab === "session") {
      this.renderMetricsTable(
        rightCard,
        ["\u6642\u6BB5", "\u7B46\u6578", "\u52DD\u7387", "\u7D2F\u8A08 R"],
        bySession.map((s) => [
          s.session,
          String(s.n),
          `${s.winRate.toFixed(0)}%`,
          { text: `${s.totalR >= 0 ? "+" : ""}${s.totalR.toFixed(2)}R`, cls: rColorCls(s.totalR) }
        ]),
        "\u76EE\u524D\u5340\u9593\u5C1A\u7121\u5DF2\u5E73\u5009\u6642\u6BB5\u7D71\u8A08\u3002"
      );
    } else {
      this.renderMetricsTable(
        rightCard,
        ["\u5340\u9593", "\u7B46\u6578", "PF", "\u5747\u8667R", "\u7D2F\u8A08R", "\u5408\u898F"],
        stats.slices25.map((s) => [
          s.label,
          String(s.n),
          s.n ? s.pf.toFixed(2) : "-",
          s.n ? `${s.avgLossR.toFixed(2)}R` : "-",
          {
            text: s.n ? `${s.totalR >= 0 ? "+" : ""}${s.totalR.toFixed(2)}R` : "-",
            cls: s.n ? rColorCls(s.totalR) : ""
          },
          s.n ? `${s.compRate.toFixed(0)}%` : "-"
        ]),
        ""
      );
    }
    board.mountCard("stats_overview", overviewCard);
    board.mountCard("stats_curve", curveCard);
    board.mountCard("stats_donut", donutCard);
    board.mountCard("stats_left", leftCard);
    board.mountCard("stats_right", rightCard);
    board.finalize();
  }
  renderEquityCurve(parent, closedScoped) {
    const curveCard = parent.createDiv({ cls: "tos-card" });
    const curveHead = curveCard.createDiv({ cls: "tos-card-title" });
    curveHead.createSpan({ text: uiTitle("card_stats_curve", "\u{1F4C8} \u7D2F\u8A08 R \u6DE8\u503C\u66F2\u7DDA\uFF08Equity Curve\uFF09") });
    if (closedScoped.length === 0) {
      curveCard.createDiv({ cls: "tos-alert-box", text: "\u76EE\u524D\u5340\u9593\u5C1A\u7121\u5DF2\u5E73\u5009\u55AE\uFF0C\u7D50\u7B97\u5F8C\u5C07\u81EA\u52D5\u7E6A\u88FD\u7D2F\u8A08 R \u66F2\u7DDA\u3002" });
      return curveCard;
    }
    let acc = 0;
    const pts = [0];
    const metaPts = [null];
    for (const t of closedScoped) {
      acc += t.rVal;
      pts.push(acc);
      metaPts.push(t);
    }
    const minV = Math.min(0, ...pts);
    const maxV = Math.max(0, ...pts);
    const span = Math.max(1, maxV - minV);
    const W = 720;
    const H = 130;
    const padX = 12;
    const padY = 14;
    const xOf = (i) => padX + i / (pts.length - 1) * (W - padX * 2);
    const yOf = (v) => H - padY - (v - minV) / span * (H - padY * 2);
    const yZero = yOf(0);
    const polyPts = pts.map((v, i) => `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(" ");
    const areaPts = `${xOf(0).toFixed(1)},${yZero.toFixed(1)} ${polyPts} ${xOf(pts.length - 1).toFixed(1)},${yZero.toFixed(1)}`;
    const lastVal = pts[pts.length - 1];
    const strokeCol = lastVal >= 0 ? "var(--tos-accent-green)" : "var(--tos-red)";
    curveHead.createSpan({
      cls: `tos-badge ${lastVal >= 0 ? "good" : "bad"}`,
      text: `\u76EE\u524D ${lastVal >= 0 ? "+" : ""}${lastVal.toFixed(2)}R \uFF5C Peak +${maxV.toFixed(2)}R`
    });
    const svgBox = curveCard.createDiv({ cls: "tos-svg-chart tos-curve-wrap" });
    const dotsSvg = pts.slice(1).map((v, idx) => {
      const i = idx + 1;
      const cx = xOf(i).toFixed(1);
      const cy = yOf(v).toFixed(1);
      const t = metaPts[i];
      const dotCol = t && t.rVal >= 0 ? "var(--tos-accent-green)" : "var(--tos-red)";
      return `<circle class="tos-curve-dot" cx="${cx}" cy="${cy}" r="3.2" fill="${dotCol}"/><circle class="tos-curve-hit" data-idx="${i}" cx="${cx}" cy="${cy}" r="10" fill="transparent"/>`;
    }).join("");
    svgBox.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
      <defs>
        <linearGradient id="tosCurveGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${strokeCol}" stop-opacity="0.32"/>
          <stop offset="100%" stop-color="${strokeCol}" stop-opacity="0.02"/>
        </linearGradient>
      </defs>
      <line x1="${padX}" y1="${yZero.toFixed(1)}" x2="${W - padX}" y2="${yZero.toFixed(1)}" stroke="currentColor" stroke-opacity="0.24" stroke-dasharray="4 4"/>
      <polygon points="${areaPts}" fill="url(#tosCurveGrad)"/>
      <polyline points="${polyPts}" fill="none" stroke="${strokeCol}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
      ${dotsSvg}
      <circle cx="${xOf(pts.length - 1).toFixed(1)}" cy="${yOf(lastVal).toFixed(1)}" r="4.5" fill="${strokeCol}"/>
    </svg>`;
    const tipEl = svgBox.createDiv({ cls: "tos-curve-tip" });
    tipEl.style.display = "none";
    svgBox.querySelectorAll(".tos-curve-hit").forEach((hit) => {
      hit.addEventListener("mouseenter", () => {
        const i = Number(hit.getAttribute("data-idx"));
        const t = metaPts[i];
        if (!t) return;
        const rTxt = `${t.rVal >= 0 ? "+" : ""}${t.rVal.toFixed(2)}R`;
        const cumTxt = `${pts[i] >= 0 ? "+" : ""}${pts[i].toFixed(2)}R`;
        tipEl.textContent = `#${i} ${t.symbol || ""} \xB7 ${rTxt}\uFF08\u7D2F\u8A08 ${cumTxt}\uFF09`;
        tipEl.style.left = `${(i / Math.max(1, pts.length - 1) * 100).toFixed(1)}%`;
        tipEl.style.display = "block";
      });
      hit.addEventListener("mouseleave", () => {
        tipEl.style.display = "none";
      });
    });
    return curveCard;
  }
  renderDonutChart(parent, closedScoped, winRate) {
    const donutCard = parent.createDiv({ cls: "tos-card" });
    donutCard.createDiv({ cls: "tos-card-title", text: uiTitle("card_stats_donut", "\u{1F369} \u76C8\u8667\u5206\u4F48\uFF08WIN / LOSS / BE\uFF09") });
    const winN = closedScoped.filter((t) => classifyTrade(t) === "win").length;
    const lossN = closedScoped.filter((t) => classifyTrade(t) === "loss").length;
    const beN = closedScoped.filter((t) => classifyTrade(t) === "be").length;
    const totN = closedScoped.length;
    if (totN === 0) {
      donutCard.createDiv({ cls: "tos-alert-box", text: "\u5C1A\u7121\u5DF2\u5E73\u5009\u8CC7\u6599\u3002" });
      return donutCard;
    }
    const C = 2 * Math.PI * 38;
    const wLen = winN / totN * C;
    const lLen = lossN / totN * C;
    const bLen = beN / totN * C;
    const donutWrap = donutCard.createDiv({ cls: "tos-donut-wrap" });
    donutWrap.innerHTML = `
      <svg width="112" height="112" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="38" fill="none" stroke="var(--background-modifier-border)" stroke-width="12"/>
        <circle cx="50" cy="50" r="38" fill="none" stroke="var(--tos-accent-green)" stroke-width="12" stroke-dasharray="${wLen.toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 50 50)"/>
        <circle cx="50" cy="50" r="38" fill="none" stroke="var(--tos-red)" stroke-width="12" stroke-dasharray="${lLen.toFixed(1)} ${C.toFixed(1)}" stroke-dashoffset="${(-wLen).toFixed(1)}" transform="rotate(-90 50 50)"/>
        <circle cx="50" cy="50" r="38" fill="none" stroke="var(--tos-amber-strong)" stroke-width="12" stroke-dasharray="${bLen.toFixed(1)} ${C.toFixed(1)}" stroke-dashoffset="${(-(wLen + lLen)).toFixed(1)}" transform="rotate(-90 50 50)"/>
        <text x="50" y="54" text-anchor="middle" fill="var(--text-normal)" font-size="13" font-weight="800">${winRate.toFixed(0)}%</text>
      </svg>
      <div class="tos-donut-legend">
        <div><span class="tos-dot tos-dot--win"></span>\u76C8\u5229 WIN\uFF1A<strong>${winN}</strong></div>
        <div><span class="tos-dot tos-dot--loss"></span>\u8667\u640D LOSS\uFF1A<strong>${lossN}</strong></div>
        <div><span class="tos-dot tos-dot--be"></span>\u5E73\u4FDD BE\uFF1A<strong>${beN}</strong></div>
      </div>
    `;
    return donutCard;
  }
  renderMetricsTable(parent, headers, rows, emptyMsg) {
    if (rows.length === 0 && emptyMsg) {
      parent.createDiv({ cls: "tos-alert-box", text: emptyMsg });
      return;
    }
    const tbl = parent.createEl("table", { cls: "tos-table" });
    const hr = tbl.createEl("tr");
    for (const h of headers) hr.createEl("th", { text: h });
    for (const row of rows) {
      const tr = tbl.createEl("tr");
      for (const cell of row) {
        if (typeof cell === "object" && cell !== null) {
          tr.createEl("td", { cls: cell.cls || "", text: cell.text });
        } else {
          tr.createEl("td", { text: String(cell) });
        }
      }
    }
  }
  renderStrategyTab(wrap, stats) {
    const view = wrap.createDiv({ cls: "tos-strat-view" });
    const appendRich = (parent, text) => {
      const rx = /(\*{2}[^*]+\*{2}|\{(?:red|green|amber|white):[^}]+\}|\n)/g;
      let last = 0;
      let m;
      while ((m = rx.exec(text)) !== null) {
        if (m.index > last) parent.appendText(text.slice(last, m.index));
        const tok = m[0];
        if (tok === "\n") {
          parent.createEl("br");
        } else if (tok.startsWith("**")) {
          parent.createEl("strong", { text: tok.slice(2, -2) });
        } else if (tok.startsWith("{red:")) {
          parent.createSpan({ cls: "c-red", text: tok.slice(5, -1) });
        } else if (tok.startsWith("{green:")) {
          parent.createSpan({ cls: "c-green", text: tok.slice(7, -1) });
        } else if (tok.startsWith("{amber:")) {
          parent.createSpan({ cls: "c-amber", text: tok.slice(7, -1) });
        } else if (tok.startsWith("{white:")) {
          parent.createSpan({ cls: "c-white", text: tok.slice(7, -1) });
        }
        last = rx.lastIndex;
      }
      if (last < text.length) parent.appendText(text.slice(last));
    };
    const trades = stats.tradeDetails || [];
    const matchSetup = (setup, keys) => {
      const s = String(setup || "");
      return keys.some((k) => s.includes(k));
    };
    const fmtKpi = (keys, extraFilter) => {
      const arr = trades.filter((t) => matchSetup(t.setup, keys) && (!extraFilter || extraFilter(t)));
      if (!arr.length) return { n: 0, wr: "-", pf: "-", r: "0.00R", rVal: 0 };
      const m = calcTradeMetrics(arr);
      return {
        n: m.n,
        wr: `${m.winRate.toFixed(1)}%`,
        pf: Number.isFinite(m.pf) ? m.pf.toFixed(2) : "\u221E",
        r: `${m.totalR >= 0 ? "+" : ""}${m.totalR.toFixed(1)}R`,
        rVal: m.totalR
      };
    };
    const STRATEGIES = ACTIVE_STRATEGIES;
    const cur = STRATEGIES.find((x) => x.id === this.activeStrategyId) || STRATEGIES[0];
    if (!this.strategyChecks[cur.id]) this.strategyChecks[cur.id] = {};
    const board = this.makeBoardHost(view, "strategy");
    const scratch = document.createElement("div");
    const topCard = scratch.createDiv({ cls: "tos-card tos-strat-top-card" });
    const topHdr = topCard.createDiv({ cls: "tos-card-title" });
    topHdr.createSpan({ text: uiTitle("card_strat_selector", "\u{1F4D0} \u4E09\u8ECC\u7B56\u7565\u5207\u63DB\u3001\u539F\u8AB2\u9435\u5F8B") });
    const cov = countCoveredDiagrams(this.app);
    const topToolbar = topHdr.createDiv({ cls: "tos-strat-toolbar" });
    topToolbar.onclick = (ev) => ev.stopPropagation();
    const manualBtnWrap = topToolbar.createDiv({ cls: "tos-strat-manual-btns" });
    const manualQuickBtn = manualBtnWrap.createEl("button", {
      cls: "tos-top-manual-btn",
      text: "\u{1F4D6} \u5BE6\u6230\u624B\u518A",
      title: "\u96A8\u6642 1 \u79D2\u76F4\u958B\u4E09\u8ECC\u5BE6\u6230\u62C6\u89E3\u64CD\u4F5C\u624B\u518A\uFF08\u542B\u6253\u52FE\u9580\u7981\u3001\u9375\u76E4\u6D41\u8207\u901F\u7B97 R \u50F9\u4F4D\uFF09"
    });
    manualQuickBtn.type = "button";
    manualQuickBtn.onclick = (ev) => {
      ev.stopPropagation();
      new StrategyReplayModal(this.app, {
        onOpenNote: (p, hints) => this.openNotePath(p, hints)
      }).open();
    };
    const baseQuickBtn = manualBtnWrap.createEl("button", {
      cls: "tos-top-base-btn",
      text: "\u{1F4D8} \u57FA\u790E\u624B\u518A",
      title: "\u96A8\u6642 1 \u79D2\u6AA2\u6838 Gate 1 \u88F8 K \u5730\u5716\uFF082+2 SNR / \u8DA8\u52E2\u7DDA / \u4F9B\u9700\u5340 / \u8207\u4E09\u5927\u7B56\u7565\u5206\u5DE5\uFF09"
    });
    baseQuickBtn.type = "button";
    baseQuickBtn.onclick = (ev) => {
      ev.stopPropagation();
      new BaseManualModal(this.app, {
        onOpenNote: (p, hints) => this.openNotePath(p, hints)
      }).open();
    };
    topToolbar.createSpan({
      cls: "tos-diag-cov-pill",
      text: `\u{1F5BC} \u5716\u5EAB ${cov.covered}/${cov.total}`,
      title: "\u5DF2\u653E\u5165 02_\u5BE6\u6230\u7DF4\u529F\u8207\u4EA4\u6613\u5E33\u672C/4_A+\u5716\u5EAB_PB/\u7B56\u7565\u5716\u89E3/ \u8986\u84CB\u7684\u81EA\u8A02\u5716\u6A94\u6578\u91CF"
    });
    const bar = topCard.createDiv({ cls: "tos-strat-bar" });
    for (const st of STRATEGIES) {
      const kpi = fmtKpi(st.keys);
      const chip = bar.createDiv({
        cls: `tos-strat-chip is-${st.id}${this.activeStrategyId === st.id ? " active" : ""}`
      });
      chip.onclick = () => {
        this.activeStrategyId = st.id;
        this.render(false);
      };
      const top = chip.createDiv({ cls: "tos-strat-chip-top" });
      top.createDiv({ cls: "tos-strat-chip-title", text: st.title });
      top.createSpan({ cls: `tos-tag-pill ${st.pillCls}`, text: st.pill });
      const subEl = chip.createDiv({ cls: "tos-strat-chip-sub", text: st.sub });
      subEl.title = st.sub || "";
      const kpiRow = chip.createDiv({ cls: "tos-strat-kpi-row" });
      const s1 = kpiRow.createSpan();
      s1.appendText("\u6A23\u672C ");
      s1.createEl("b", { text: String(kpi.n) });
      s1.appendText(" \u7B46");
      const s2 = kpiRow.createSpan();
      s2.appendText("\u52DD\u7387 ");
      s2.createEl("b", { text: kpi.wr });
      const s3 = kpiRow.createSpan();
      s3.appendText("PF ");
      s3.createEl("b", { text: kpi.pf });
      const s4 = kpiRow.createSpan();
      s4.appendText("\u7D2F\u8A08 ");
      s4.createEl("b", { cls: kpi.rVal > 0 ? "pos" : kpi.rVal < 0 ? "neg" : "", text: kpi.r });
    }
    const ruleToneCls = cur.id === "squeeze" ? "is-amber" : cur.id === "v7" ? "is-blue" : "is-red";
    const ruleBanner = topCard.createDiv({ cls: `tos-red-rule-banner tos-rule-banner-row ${ruleToneCls}` });
    ruleBanner.createSpan({ cls: "tos-rule-banner-txt", text: cur.rule });
    if (cur.ruleSource) renderInlineSourceJumps(ruleBanner, cur.ruleSource, `${cur.title} 原課鐵律`, this.app, (p, hints) => this.openNotePath(p, hints));
    const mEntries = Object.entries(stats?.mistakeCounts || {}).sort((a, b) => (b[1]?.count || 0) - (a[1]?.count || 0)).slice(0, 2);
    if (mEntries.length > 0) {
      const mRow = topCard.createDiv({ cls: "tos-strat-weakness-row" });
      mRow.createSpan({ cls: "tos-smart-pill is-warn", text: "\u26A0\uFE0F \u9AD8\u983B\u9055\u7D00\u75DB\u9EDE" });
      for (const [mk, info] of mEntries) {
        const cnt = typeof info === "object" ? info.count : info;
        mRow.createSpan({ cls: "tos-smart-pill is-danger", text: `${mk} (${cnt}\u6B21)` });
      }
    }
    const leftPanel = scratch.createDiv({ cls: "tos-card tos-panel" });
    const leftHdr = leftPanel.createDiv({ cls: "tos-panel-hdr tos-strat-left-hdr" });
    leftHdr.createSpan({ text: uiTitle("card_strat_left", "\u{1F4FA} \u770B\u76E4\u7D50\u69CB\u3001\u5B50\u62DB\u5F0F") });
    const DIAG_ALIAS = {
      \u6A19\u6E96\u56DB\u5206\u5C4F: "rev_tf_4",
      \u65B0\u7B2C\u4E00\u62DB: "rev_sub_1",
      \u65B0\u7B2C\u4E8C\u62DB: "rev_sub_2",
      \u65B0\u7B2C\u4E09\u62DB: "rev_sub_3",
      \u539F\u7B2C\u4E09\u62DB: "rev_sub_ban",
      \u9032\u5834\u6273\u6A5F: "rev_tl_entry",
      "\u52D5\u614B\u58D3\u640D\uFF08-0.5R\uFF09": "rev_tl_be",
      "\u98A8\u96AA\u780D\u534A\u81F3 -0.5R": "rev_tl_be",
      "\u4E09\u968E\u79FB\u52D5\u9396\u5229": "rev_tl_trail",
      "\u5E73\u50F9\u4FDD\u8B77\u8207 1H EMA50 \u79FB\u640D": "rev_tl_trail",
      "8 \u5C0F\u6642\u6642\u9593\u6B62\u640D": "rev_tl_time_exit",
      "8 \u5C0F\u6642\u7121\u52D5\u80FD\u96E2\u5834": "rev_tl_time_exit",
      "5M \u8D77\u6B65": "sq_tf_5m",
      "15M \u8D77\u6B65": "sq_tf_15m",
      "\u2460 \u5167\u7E2E\u76F4\u7834\u6628\u9AD8\u4F4E": "sq_sub_1",
      "\u2461 \u5916\u5074\u4E8C\u6B21\u58D3\u7E2E": "sq_sub_2",
      "\u2462 \u5047\u7834\u56DE\u5167\u53CD\u8F49": "sq_sub_3",
      \u9006\u5927\u6846\u77ED\u6253: "sq_sub_4",
      \u7D14\u5167\u90E8\u9707\u76EA: "sq_sub_ban",
      "4 \u500D\u624B\u6578\u8207 0721 \u639B\u55AE": "sq_tl_limit",
      "+1.2R \u96F6\u98A8\u96AA\u9EDE": "sq_tl_be",
      "4R \u6590\u6CE2\u5206\u6BB5\u9396\u5229": "sq_tl_4r",
      "\u4E0D\u904E\u591C\u8207\u505C\u76E4\u7D05\u7DDA": "sq_tl_rule",
      \u6A19\u6E96\u96D9\u6642\u6846: "v7_tf_std",
      \u65E5\u5167\u7B49\u50F9: "v7_tf_intra",
      \u516D\u5927\u5FAE\u89C0\u5F62\u614B: "v7_sub_1",
      \u5927\u5BE6\u9AD4\u771F\u7834\u4F4D: "v7_sub_2",
      "1H \u7D93\u5178 K \u7C21\u5316": "v7_sub_3",
      \u9AD8\u968EEMA\u52A0\u5009: "v7_sub_4",
      "\u9AD8\u968E EMA \u52A0\u5009": "v7_sub_4",
      "\u4E2D\u8EF8 / \u55AE\u770B PDH": "v7_sub_ban",
      "\u53CD\u63A8\u5165\u5834\uFF06\u6B62\u640D\u7559\u767D": "v7_tl_rr",
      "\u52D5\u614B\u4FDD\u672C\u8207\u5206\u6279": "v7_tl_be",
      "\u8077\u696D EMA \u52A0\u5009\u5206\u652F": "v7_tl_add",
      "\u767E\u7B46\u5C0F\u771F\u5009\u8A66\u7149": "v7_tl_100"
    };
    const withDiag = (item) => {
      if (item.diagramKey || item.key) return item;
      const nm = String(item.name || item.head || item.lbl || "").trim();
      const hit = DIAG_ALIAS[nm];
      return hit ? { ...item, diagramKey: hit } : item;
    };
    const toggleLeftDiag = (holder, caretEl, item) => {
      const existing = holder.querySelector(":scope > .tos-diag-drawer");
      if (existing) {
        existing.remove();
        holder.classList.remove("is-diag-open");
        if (caretEl) caretEl.textContent = "\u25B8";
        return;
      }
      holder.classList.add("is-diag-open");
      if (caretEl) caretEl.textContent = "\u25BE";
      renderDiagramDrawer(
        holder,
        this.app,
        item,
        (p, hints) => this.openNotePath(p, hints),
        () => toggleLeftDiag(holder, caretEl, item)
      );
    };
    const showTf = true;
    const showChecks = true;
    const showSpecs = true;
    const showSubs = true;
    const showTl = true;
    const showLinks = true;
    const tfSec = leftPanel.createDiv({ cls: "tos-strat-block" });
    if (!showTf) tfSec.style.display = "none";
    tfSec.createDiv({ cls: "tos-sec-title", text: uiTitle("sec_strat_tf", "\u6642\u6846\u968E\u68AF") });
    const ladder = tfSec.createDiv({ cls: "tos-tf-ladder" });
    for (const rawL of cur.ladders) {
      const l = withDiag(rawL);
      const hasDiag = Boolean(resolveDiagramSpec(l));
      const grp = ladder.createDiv({ cls: `tos-tf-group${hasDiag ? " is-diag-item" : ""}` });
      let tfCaret = null;
      if (l.lbl) {
        const lblEl = grp.createDiv({ cls: "tos-tf-lbl-top" });
        lblEl.createSpan({ text: l.lbl });
        if (hasDiag) tfCaret = lblEl.createSpan({ cls: "tos-diag-caret", text: "\u25B8" });
      }
      const steps = Array.isArray(l.steps) ? l.steps : [];
      const stepsGrid = grp.createDiv({ cls: "tos-tf-steps-grid" });
      stepsGrid.style.setProperty("--tos-tf-cols", String(Math.max(1, steps.length)));
      steps.forEach(([k, v], i) => {
        const card = stepsGrid.createDiv({ cls: `tos-tf-card${i > 0 ? " has-arrow" : ""}` });
        card.createDiv({ cls: "tos-tf-k", text: k || "" });
        card.createDiv({ cls: "tos-tf-v", text: v || "" });
      });
      if (hasDiag) {
        grp.onclick = () => toggleLeftDiag(grp, tfCaret, l);
      }
    }
    const chkSec = leftPanel.createDiv({ cls: "tos-strat-block" });
    if (!showChecks) chkSec.style.display = "none";
    const chkTitle = chkSec.createDiv({ cls: "tos-sec-title" });
    chkTitle.createSpan({ text: uiTitle("sec_strat_checks", "\u9032\u5834\u786C\u6A19\u6E96\u3001\u5426\u6C7A\u7D05\u7DDA") });
    const chkList = chkSec.createDiv({ cls: "tos-rule-card-list" });
    for (const rawC of cur.checks) {
      const c = withDiag(rawC);
      const hasDiag = Boolean(resolveDiagramSpec(c));
      const tone = c.cls === "veto" ? "is-veto" : c.cls === "bonus" ? "is-bonus" : "is-std";
      const card = chkList.createDiv({ cls: `tos-rule-card ${tone}${hasDiag ? " is-diag-item" : ""}` });
      const head = card.createDiv({ cls: "tos-rule-card-head" });
      if (c.tag) head.createSpan({ cls: `tos-dot-tag${c.cls ? " " + c.cls : ""}`, text: c.tag });
      const cleanTitle = String(c.title || "").replace(/[？?]+$/, "").trim();
      let caretEl = null;
      if (cleanTitle) {
        head.createSpan({ cls: "tos-rule-card-title", text: cleanTitle });
        if (hasDiag) caretEl = head.createSpan({ cls: "tos-diag-caret", text: "\u25B8" });
        const bodyEl = card.createDiv({ cls: "tos-rule-card-body" });
        appendRich(bodyEl, c.txt || "");
        highlightPlainTextNodes(bodyEl);
      } else {
        const bodyEl = head.createSpan({ cls: "tos-chk-txt" });
        appendRich(bodyEl, c.txt || "");
        if (hasDiag) caretEl = head.createSpan({ cls: "tos-diag-caret", text: "\u25B8" });
      }
      if (hasDiag) {
        card.onclick = () => toggleLeftDiag(card, caretEl, c);
      }
    }
    const specSec = leftPanel.createDiv({ cls: "tos-strat-block" });
    if (!showSpecs) specSec.style.display = "none";
    specSec.createDiv({ cls: "tos-sec-title", text: uiTitle("sec_strat_specs", "\u6307\u6A19\u3001\u4ECB\u9762\u898F\u683C") });
    const specList = specSec.createDiv({ cls: "tos-spec-list" });
    for (const sp of cur.specs) {
      const spSrc = sp.source && sp.source.label ? sp.source : (sp._srcLabel ? { label: sp._srcLabel, notePath: "" } : null);
      const jumps = spSrc ? resolveDiagramVideoJumps(spSrc) : [];
      const notes = spSrc ? resolveDiagramNotes(spSrc) : [];
      const hasSrc = Boolean(jumps.length > 0 || notes.length > 0);
      const item = specList.createDiv({ cls: `tos-spec-item${hasSrc ? " is-diag-item" : ""}` });
      item.createSpan({ cls: "tos-spec-k", text: sp.k });
      const vRow = item.createDiv({ cls: "tos-spec-v-row" });
      const vEl = vRow.createSpan({ cls: "tos-spec-v" });
      appendRich(vEl, sp.v);
      let spCaret = null;
      if (hasSrc) {
        spCaret = vRow.createSpan({ cls: "tos-diag-caret", text: "\u25B8" });
        item.onclick = () => {
          const existingSp = item.querySelector(":scope > .tos-diag-drawer");
          if (existingSp) {
            existingSp.remove();
            item.classList.remove("is-diag-open");
            spCaret.textContent = "\u25B8";
            return;
          }
          item.classList.add("is-diag-open");
          spCaret.textContent = "\u25BE";
          const drawer = item.createDiv({ cls: "tos-diag-drawer is-source-only" });
          drawer.title = "點擊空白處關閉出處";
          drawer.onclick = (ev) => {
            if (!ev.target || ev.target.closest("button, a")) return;
            ev.stopPropagation();
            drawer.remove();
            item.classList.remove("is-diag-open");
            spCaret.textContent = "\u25B8";
          };
          const head = drawer.createDiv({ cls: "tos-diag-head" });
          const headLeft = head.createDiv({ cls: "tos-diag-head-left" });
          headLeft.createSpan({ cls: "tos-diag-code-pill", text: sp.k });
          headLeft.createSpan({ cls: "tos-diag-src-kind is-svg", text: "第一手出處" });
          const headActions = head.createDiv({ cls: "tos-diag-head-actions" });
          if (jumps.length > 0) {
            const first = jumps[0];
            const playBtn = headActions.createEl("button", {
              cls: "tos-diag-action-btn is-primary",
              text: jumps.length > 1 ? `▶ ${first.timeLabel} (+${jumps.length - 1})` : `▶ ${first.timeLabel}`
            });
            playBtn.title = "直跳原課影片定位：\n" + jumps.map((j) => `• ${j.courseLabel} ${j.timeLabel}：${j.topic}`).join("\n");
            playBtn.onclick = (ev) => {
              ev.stopPropagation();
              new VideoJumpModal(this.app, `${cur.title} · ${sp.k}`, jumps, 0, (p, hints) => this.openNotePath(p, hints)).open();
            };
          }
          renderNotesActionBtn(headActions, notes, (p, hints) => this.openNotePath(p, hints), jumps, `${cur.title} · ${sp.k}`);
        };
      }
    }
    const rightPanel = scratch.createDiv({ cls: "tos-card tos-panel" });
    rightPanel.createDiv({ cls: "tos-panel-hdr", text: uiTitle("card_strat_right", "\u{1F3AF} \u5B50\u62DB\u5F0F\u6230\u7E3E\u3001\u6301\u5009\u6642\u9593\u8EF8") });
    const tblSec = rightPanel.createDiv({ cls: "tos-strat-block" });
    if (!showSubs) tblSec.style.display = "none";
    tblSec.createDiv({ cls: "tos-sec-title", text: uiTitle("sec_strat_subs", "\u5B50\u62DB\u5F0F\u5BE6\u7E3E") });
    const subList = tblSec.createDiv({ cls: "tos-sub-list" });
    for (const rawSub of cur.subSetups) {
      const sub = withDiag(rawSub);
      const hasDiag = Boolean(resolveDiagramSpec(sub));
      const card = subList.createDiv({
        cls: `tos-sub-card${sub.ban ? " is-ban" : ""}${hasDiag ? " is-diag-item" : ""}`
      });
      const head = card.createDiv({ cls: "tos-sub-head" });
      const titleWrap = head.createDiv({ cls: "tos-sub-title-wrap" });
      titleWrap.createSpan({ cls: "tos-sub-name", text: sub.name });
      const subCaret = hasDiag ? titleWrap.createSpan({ cls: "tos-diag-caret", text: "\u25B8" }) : null;
      const kpiWrap = head.createDiv({ cls: "tos-sub-kpi" });
      if (sub.ban) {
        kpiWrap.createSpan({ cls: "tos-kpi-pill is-ban", text: `\u{1F6AB} ${sub.staticKpi || "\u7981\u6B62"}` });
      } else if (sub.staticKpi) {
        kpiWrap.createSpan({ cls: "tos-kpi-pill is-flat", text: sub.staticKpi });
      } else {
        const sk = fmtKpi(sub.keys, sub.filterFn);
        if (sk.n === 0) {
          kpiWrap.createSpan({ cls: "tos-kpi-pill is-zero", text: "0 \u7B46" });
        } else {
          const toneCls = sk.rVal > 0 ? "is-win" : sk.rVal < 0 ? "is-loss" : "is-flat";
          const kpiPill = kpiWrap.createSpan({
            cls: `tos-kpi-pill is-clickable ${toneCls}`,
            text: `${sk.n}\u55AE \xB7 ${sk.wr} \xB7 ${sk.r}`
          });
          kpiPill.title = "\u9EDE\u64CA\u524D\u5F80\u6230\u60C5\u7E3D\u5E33\u8907\u76E4\u6B64\u62DB\u5F0F\u7D00\u9304 \u2197";
          kpiPill.onclick = (ev) => {
            ev.stopPropagation();
            this.ledgerSetupKeys = Array.isArray(sub.keys) && sub.keys.length > 0 ? sub.keys : [sub.name];
            this.ledgerSetupLabel = sub.name;
            this.ledgerDisplayMode = "table";
            this.activeTab = "ledger";
            this.render(false);
          };
        }
      }
      const bodyEl = card.createDiv({ cls: "tos-sub-body" });
      appendRich(bodyEl, sub.desc);
      highlightPlainTextNodes(bodyEl);
      if (hasDiag) {
        card.onclick = () => {
          const existingSub = card.querySelector(":scope > .tos-diag-drawer");
          if (existingSub) {
            existingSub.remove();
            card.classList.remove("is-diag-open");
            if (subCaret) subCaret.textContent = "\u25B8";
            return;
          }
          card.classList.add("is-diag-open");
          if (subCaret) subCaret.textContent = "\u25BE";
          renderDiagramDrawer(card, this.app, sub, (p, hints) => this.openNotePath(p, hints), () => {
            const d = card.querySelector(":scope > .tos-diag-drawer");
            if (d) d.remove();
            card.classList.remove("is-diag-open");
            if (subCaret) subCaret.textContent = "\u25B8";
          });
        };
      }
    }
    const tlSec = rightPanel.createDiv({ cls: "tos-strat-block" });
    if (!showTl) tlSec.style.display = "none";
    tlSec.createDiv({ cls: "tos-sec-title", text: uiTitle("sec_strat_tl", "\u57F7\u884C\u8207\u6301\u5009\u6642\u9593\u8EF8") });
    const timeline = tlSec.createDiv({ cls: "tos-timeline tos-tl-cards" });
    cur.timeline.forEach((rawT, idx) => {
      const t = withDiag(rawT);
      const hasDiag = Boolean(resolveDiagramSpec(t));
      const item = timeline.createDiv({ cls: `tos-tl-card${t.cls ? " " + t.cls : ""}${hasDiag ? " is-diag-item" : ""}` });
      const headRow = item.createDiv({ cls: "tos-tl-card-head" });
      headRow.createSpan({ cls: "tos-tl-num", text: String(idx + 1) });
      headRow.createSpan({ cls: "tos-tl-head", text: t.head });
      const tlCaret = hasDiag ? headRow.createSpan({ cls: "tos-diag-caret", text: "\u25B8" }) : null;
      const descEl = item.createDiv({ cls: "tos-tl-desc" });
      appendRich(descEl, t.desc || "");
      highlightPlainTextNodes(descEl);
      if (hasDiag) {
        item.onclick = () => {
          const existingTl = item.querySelector(":scope > .tos-diag-drawer");
          if (existingTl) {
            existingTl.remove();
            item.classList.remove("is-diag-open");
            if (tlCaret) tlCaret.textContent = "\u25B8";
            return;
          }
          item.classList.add("is-diag-open");
          if (tlCaret) tlCaret.textContent = "\u25BE";
          renderDiagramDrawer(item, this.app, t, (p, hints) => this.openNotePath(p, hints), () => {
            const d = item.querySelector(":scope > .tos-diag-drawer");
            if (d) d.remove();
            item.classList.remove("is-diag-open");
            if (tlCaret) tlCaret.textContent = "\u25B8";
          });
        };
      }
    });
    const linkBar = rightPanel.createDiv({ cls: "tos-link-bar" });
    if (!showLinks) linkBar.style.display = "none";
    for (const lk of cur.links) {
      const b = linkBar.createEl("button", { cls: "tos-ghost-btn", text: lk.label });
      b.onclick = () => this.openNotePath(lk.path);
    }
    // 5 級大綱開闔（1 總標題 → 2 五大分類 → 3 條目標題 → 4 規則內文 → 5 圖解抽屜按需單開）
    // Level 1: 全收（僅見第 2 級標題）
    // Level 2 (◎ 預設): 前 3 分類展開至第 3 級標題清單（隱藏第 4 級內文），後 2 分類收合
    // Level 3: 全展開至第 4 級內文
    if (!this._stratOutlineState) {
      this._stratOutlineState = {
        level: 3,
        secOpen: { tf: true, chk: true, subs: true, tl: true, specs: true },
        l4Open: true,
        l5Open: false,
        itemOverrides: {}
      };
    }
    const ost = this._stratOutlineState;
    const orderedBlocks = [
      { key: "tf", el: tfSec, defaultOpen: true, itemSel: ".tos-tf-group", l3Sel: ".tos-tf-lbl-top", l4Sel: ".tos-tf-steps-grid" },
      { key: "chk", el: chkSec, defaultOpen: true, itemSel: ".tos-rule-card", l3Sel: ".tos-rule-card-head", l4Sel: ".tos-rule-card-body" },
      { key: "subs", el: tblSec, defaultOpen: true, itemSel: ".tos-sub-card", l3Sel: ".tos-sub-head", l4Sel: ".tos-sub-body" },
      { key: "tl", el: tlSec, defaultOpen: true, itemSel: ".tos-tl-card", l3Sel: ".tos-tl-card-head", l4Sel: ".tos-tl-desc" },
      { key: "specs", el: specSec, defaultOpen: true, itemSel: ".tos-spec-item", l3Sel: ".tos-spec-k", l4Sel: ".tos-spec-v-row" }
    ];
    const outlineTree = leftPanel.createDiv({ cls: "tos-strat-outline-tree" });
    const accUpdaters = [];
    const l4Updaters = [];
    const l5Updaters = [];
    let upBtnEl = null;
    let dnBtnEl = null;
    let defBtnEl = null;

    const syncSegActive = () => {
      const isDefault = ost.level === 3
        && ost.l4Open
        && !ost.l5Open
        && orderedBlocks.every((b) => ost.secOpen[b.key] === true);
      if (upBtnEl) upBtnEl.disabled = false;
      if (dnBtnEl) dnBtnEl.disabled = false;
      if (defBtnEl) defBtnEl.classList.toggle("is-active", isDefault);
    };

    orderedBlocks.forEach((blk, blkIdx) => {
      outlineTree.appendChild(blk.el);
      blk.el.classList.remove("tos-strat-block");
      blk.el.classList.add("tos-strat-outline-grp");
      const titleEl = blk.el.querySelector(":scope > .tos-sec-title");
      if (titleEl) {
        const bodyWrap = document.createElement("div");
        bodyWrap.className = "tos-base-sec-items tos-strat-outline-body";
        while (titleEl.nextSibling) {
          bodyWrap.appendChild(titleEl.nextSibling);
        }
        blk.el.appendChild(bodyWrap);
        titleEl.classList.add("tos-strat-outline-head");
        const caret = document.createElement("span");
        caret.className = "tos-strat-outline-caret";
        titleEl.insertBefore(caret, titleEl.firstChild);

        const applySecState = () => {
          const isOpen = Boolean(ost.secOpen[blk.key]);
          blk.el.classList.toggle("is-collapsed", !isOpen);
          caret.textContent = isOpen ? "\u25BE" : "\u25B8";
        };
        titleEl.onclick = () => {
          ost.secOpen[blk.key] = blk.el.classList.contains("is-collapsed");
          applySecState();
          syncSegActive();
        };
        applySecState();
        accUpdaters.push(applySecState);

        // Bind Level 3 -> Level 4 collapse/expand on each item
        const items = bodyWrap.querySelectorAll(blk.itemSel);
        items.forEach((itemEl, idx) => {
          const itemKey = `${cur.id}:${blk.key}:${idx}`;
          itemEl.classList.add("tos-l3-item");
          const applyL4 = () => {
            const ov = ost.itemOverrides[itemKey];
            const showL4 = ov !== undefined ? Boolean(ov) : Boolean(ost.l4Open);
            itemEl.classList.toggle("is-l4-collapsed", !showL4);
          };
          applyL4();
          l4Updaters.push(applyL4);

          const origOnClick = itemEl.onclick;
          const applyL5 = () => {
            if (!origOnClick) return;
            const isOpen = itemEl.classList.contains("is-diag-open");
            if (ost.l5Open && !isOpen) origOnClick.call(itemEl);
            else if (!ost.l5Open && isOpen) origOnClick.call(itemEl);
          };
          applyL5();
          l5Updaters.push(applyL5);

          itemEl.onclick = (ev) => {
            if (ev.target && ev.target.closest && ev.target.closest("button, a, .tos-kpi-pill, .tos-diag-drawer")) {
              return;
            }
            const clickedL4 = blk.l4Sel && ev.target && ev.target.closest && ev.target.closest(blk.l4Sel);
            if (clickedL4) {
              if (origOnClick) origOnClick.call(itemEl, ev);
              return;
            }
            const curShowL4 = !itemEl.classList.contains("is-l4-collapsed");
            ost.itemOverrides[itemKey] = !curShowL4;
            applyL4();
          };
        });
      }
    });
    leftPanel.appendChild(linkBar);

    const applyLevel = (lvl) => {
      ost.level = lvl;
      ost.itemOverrides = {};
      if (lvl <= 1) {
        for (const b of orderedBlocks) ost.secOpen[b.key] = false;
        ost.l4Open = false;
        ost.l5Open = false;
      } else if (lvl === 2) {
        for (const b of orderedBlocks) ost.secOpen[b.key] = true;
        ost.l4Open = false;
        ost.l5Open = false;
      } else if (lvl === 3) {
        for (const b of orderedBlocks) ost.secOpen[b.key] = true;
        ost.l4Open = true;
        ost.l5Open = false;
      } else {
        for (const b of orderedBlocks) ost.secOpen[b.key] = true;
        ost.l4Open = true;
        ost.l5Open = true;
      }
      for (const fn of accUpdaters) fn();
      for (const fn of l4Updaters) fn();
      for (const fn of l5Updaters) fn();
      syncSegActive();
    };

    const ensureCardOpen = () => {
      if (leftPanel.classList.contains("is-collapsed")) {
        leftHdr.click();
        return true;
      }
      return false;
    };
    const ensureCardCollapsed = () => {
      if (!leftPanel.classList.contains("is-collapsed")) {
        leftHdr.click();
      }
    };
    const lvlSeg = leftHdr.createDiv({ cls: "tos-outline-lvl-seg" });
    lvlSeg.onclick = (ev) => ev.stopPropagation();

    upBtnEl = lvlSeg.createEl("button", {
      cls: "tos-outline-lvl-btn",
      text: "\u25B2",
      title: "\u5168\u96C6\u6536\u5408\u4E00\u7D1A\uFF085\u7D1A\u5716\u89E3 \u2192 4\u7D1A\u5167\u6587 \u2192 3\u7D1A\u6E05\u55AE \u2192 2\u7D1A\u5206\u985E \u2192 1\u7D1A\u6536\u5408\uFF09"
    });
    upBtnEl.type = "button";
    upBtnEl.onclick = (ev) => {
      ev.stopPropagation();
      if (leftPanel.classList.contains("is-collapsed")) return;
      const anyL5 = ost.l5Open || Boolean(outlineTree.querySelector(".is-diag-open"));
      const anyL4 = ost.l4Open || Boolean(outlineTree.querySelector(".tos-l3-item:not(.is-l4-collapsed)"));
      const anySecOpen = orderedBlocks.some((b) => ost.secOpen[b.key]);
      if (anyL5) applyLevel(3);
      else if (anyL4 && anySecOpen) applyLevel(2);
      else if (anySecOpen) applyLevel(1);
      else ensureCardCollapsed();
    };

    dnBtnEl = lvlSeg.createEl("button", {
      cls: "tos-outline-lvl-btn",
      text: "\u25BC",
      title: "\u5168\u96C6\u5C55\u958B\u4E00\u7D1A\uFF081\u7D1A\u5C55\u958B \u2192 2\u7D1A\u5206\u985E \u2192 3\u7D1A\u6E05\u55AE \u2192 4\u7D1A\u5167\u6587 \u2192 5\u7D1A\u5716\u89E3\uFF09"
    });
    dnBtnEl.type = "button";
    dnBtnEl.onclick = (ev) => {
      ev.stopPropagation();
      if (ensureCardOpen()) return;
      const anySecClosed = orderedBlocks.some((b) => !ost.secOpen[b.key]);
      const anyL4Closed = !ost.l4Open || Boolean(outlineTree.querySelector(".tos-l3-item.is-l4-collapsed"));
      if (anySecClosed) applyLevel(2);
      else if (anyL4Closed) applyLevel(3);
      else applyLevel(4);
    };

    defBtnEl = lvlSeg.createEl("button", {
      cls: "tos-outline-lvl-btn",
      text: "\u25CE",
      title: "\u9810\u8A2D\u614B\uFF08\u958B\u5728\u7B2C 4 \u7D1A\uFF1A5 \u5927\u5206\u985E\u5168\u958B + \u5167\u6587\u5168\u958B\uFF09"
    });
    defBtnEl.type = "button";
    defBtnEl.onclick = (ev) => {
      ev.stopPropagation();
      ensureCardOpen();
      applyLevel(3);
    };

    syncSegActive();

    const casesPanel = scratch.createDiv({ cls: "tos-card tos-panel tos-cases-panel" });
    this.renderCasesLibraryPanel(casesPanel, cur.id);

    board.mountCard("strat_selector", topCard);
    board.mountCard("strat_left", leftPanel);
    board.mountCard("strat_right", casesPanel);
    board.finalize();
  }
  renderCasesLibraryPanel(panel, activeStratId) {
    const hdr = panel.createDiv({ cls: "tos-panel-hdr tos-cases-hdr" });
    hdr.createSpan({ text: "\u{1F3AC} \u5168\u5EAB\u5BE6\u6230\u6848\u4F8B\u5EAB" });
    const countBadge = hdr.createSpan({ cls: "tos-badge neutral tos-cases-count", text: "\u8F09\u5165\u4E2D..." });

    if (!this._casesFilter) {
      this._casesFilter = { strategy: "ALL", grade: "ALL", folder: "ALL", q: "", page: 1 };
    }
    const f = this._casesFilter;

    if (!this._casesIndexCache && !this._casesIndexLoading) {
      this._casesIndexLoading = true;
      this.app.vault.adapter.read("System/cases-index.json").then((raw) => {
        try {
          this._casesIndexCache = JSON.parse(raw);
        } catch (e) {
          this._casesIndexError = "\u7D22\u5F15\u89E3\u6790\u5931\u6557";
        }
        this._casesIndexLoading = false;
        if (panel.isConnected) this.renderCasesLibraryPanelBody(panel, countBadge, activeStratId);
      }).catch(() => {
        this._casesIndexError = "\u627E\u4E0D\u5230 System/cases-index.json";
        this._casesIndexLoading = false;
        if (panel.isConnected) this.renderCasesLibraryPanelBody(panel, countBadge, activeStratId);
      });
    }

    const bodyHost = panel.createDiv({ cls: "tos-cases-body" });
    this._casesBodyHost = bodyHost;
    this.renderCasesLibraryPanelBody(panel, countBadge, activeStratId);
  }
  renderCasesLibraryPanelBody(panel, countBadge, activeStratId) {
    const bodyHost = panel.querySelector(".tos-cases-body");
    if (!bodyHost) return;
    bodyHost.empty();

    if (this._casesIndexLoading) {
      bodyHost.createDiv({ cls: "tos-muted tos-cases-empty", text: "\u6B63\u5728\u8F09\u5165\u5168\u5EAB\u5BE6\u6230\u6848\u4F8B\u7D22\u5F15..." });
      return;
    }
    if (this._casesIndexError || !this._casesIndexCache) {
      countBadge.textContent = "\u7121\u8CC7\u6599";
      bodyHost.createDiv({ cls: "tos-muted tos-cases-empty", text: this._casesIndexError || "\u5C1A\u672A\u5EFA\u7ACB System/cases-index.json" });
      return;
    }

    const data = this._casesIndexCache;
    const notes = data.notes || [];
    const videos = data.videos || [];
    const allCases = data.cases || [];
    const f = this._casesFilter;

    // Filter controls
    const ctrl = bodyHost.createDiv({ cls: "tos-cases-ctrl" });
    const row1 = ctrl.createDiv({ cls: "tos-cases-ctrl-row" });

    const searchInp = row1.createEl("input", {
      cls: "tos-cases-search",
      type: "text",
      placeholder: "\u641C\u5C0B\u54C1\u7A2E\uFF08\u9EC3\u91D1 / BTC / US100\uFF09\u3001\u770B\u9EDE\u6216\u7B46\u8A18\u6A19\u984C..."
    });
    searchInp.value = f.q || "";

    const folderSel = row1.createEl("select", { cls: "tos-cases-select" });
    const folders = ["ALL", ...Array.from(new Set(notes.map((n) => n.folder).filter(Boolean)))];
    for (const fd of folders) {
      const opt = folderSel.createEl("option", { value: fd, text: fd === "ALL" ? "\u5168\u90E8\u5B63\u5EA6\u4F86\u6E90" : fd });
      if (f.folder === fd) opt.selected = true;
    }

    const syncStratBtn = row1.createEl("button", {
      cls: "tos-ghost-btn tos-cases-sync-btn",
      text: "\u{1F517} \u540C\u6B65\u4E0A\u65B9\u7B56\u7565"
    });
    syncStratBtn.type = "button";
    syncStratBtn.onclick = () => {
      const map = { reversion: "REV", squeeze: "BRK", v7: "LIQ" };
      f.strategy = map[activeStratId] || "ALL";
      f.page = 1;
      paintList();
      updatePills();
    };

    const stratPillsWrap = ctrl.createDiv({ cls: "tos-cases-pills" });
    stratPillsWrap.createSpan({ cls: "tos-cases-pill-lbl", text: "\u7B56\u7565\uFF1A" });
    const STRAT_OPTS = [
      { id: "ALL", label: "\u5168\u90E8" },
      { id: "REV", label: "REV \u52D5\u80FD\u56DE\u6D41" },
      { id: "BRK", label: "BRK \u52D5\u80FD\u58D3\u7E2E\u7834\u4F4D" },
      { id: "LIQ", label: "LIQ \u6D41\u52D5\u6027/OB" },
      { id: "OTHER", label: "\u7D9C\u5408/\u5176\u4ED6" }
    ];
    const stratBtns = [];
    for (const so of STRAT_OPTS) {
      const b = stratPillsWrap.createEl("button", {
        cls: `tos-filter-pill${f.strategy === so.id ? " active" : ""}`,
        text: so.label
      });
      b.type = "button";
      b.onclick = () => {
        f.strategy = so.id;
        f.page = 1;
        updatePills();
        paintList();
      };
      stratBtns.push({ id: so.id, el: b });
    }

    const gradePillsWrap = ctrl.createDiv({ cls: "tos-cases-pills" });
    gradePillsWrap.createSpan({ cls: "tos-cases-pill-lbl", text: "\u7D1A\u5225\uFF1A" });
    const GRADE_OPTS = [
      { id: "ALL", label: "\u5168\u90E8" },
      { id: "FEATURED", label: `\u2605 \u7CBE\u9078 (${allCases.filter((x) => x.f).length})` },
      { id: "A_PLUS", label: "A+ / A \u7D1A" },
      { id: "B_GRADE", label: "B+ / B \u7D1A" },
      { id: "C_GRADE", label: "C \u7D1A" },
      { id: "\u{1F7E2} \u57F7\u884C", label: "\u{1F7E2} \u57F7\u884C" },
      { id: "\u{1F7E1} \u89C0\u5BDF", label: "\u{1F7E1} \u89C0\u5BDF" },
      { id: "\u{1F534} \u8DF3\u904E", label: "\u{1F534} \u8DF3\u904E" }
    ];
    const gradeBtns = [];
    for (const go of GRADE_OPTS) {
      const b = gradePillsWrap.createEl("button", {
        cls: `tos-filter-pill${f.grade === go.id ? " active" : ""}`,
        text: go.label
      });
      b.type = "button";
      b.onclick = () => {
        f.grade = go.id;
        f.page = 1;
        updatePills();
        paintList();
      };
      gradeBtns.push({ id: go.id, el: b });
    }

    const updatePills = () => {
      for (const x of stratBtns) x.el.classList.toggle("active", f.strategy === x.id);
      for (const x of gradeBtns) x.el.classList.toggle("active", f.grade === x.id);
    };

    const pagerBar = bodyHost.createDiv({ cls: "tos-cases-pager" });
    const listWrap = bodyHost.createDiv({ cls: "tos-cases-list" });
    const isWebEnv = typeof require !== "function" || Boolean(typeof window !== "undefined" && window.__TOS_DV_CTX__);

    const paintList = () => {
      const q = (f.q || "").trim().toLowerCase();
      const filtered = allCases.filter((c) => {
        const note = notes[c.n] || {};
        if (f.folder !== "ALL" && note.folder !== f.folder) return false;
        if (f.strategy !== "ALL" && !(c.s || []).includes(f.strategy)) return false;
        if (f.grade === "FEATURED" && !c.f) return false;
        else if (f.grade === "A_PLUS" && !["A+++", "A++", "A+", "A \u7D1A"].includes(c.g)) return false;
        else if (f.grade === "B_GRADE" && !["B+", "B \u7D1A"].includes(c.g)) return false;
        else if (f.grade === "C_GRADE" && c.g !== "C \u7D1A") return false;
        else if (!["ALL", "FEATURED", "A_PLUS", "B_GRADE", "C_GRADE"].includes(f.grade) && c.g !== f.grade) return false;
        if (q) {
          const hay = `${c.a} ${c.r} ${c.d} ${note.title || ""}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      const pageSize = 40;
      const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
      if (f.page > totalPages) f.page = totalPages;
      if (f.page < 1) f.page = 1;
      const start = (f.page - 1) * pageSize;
      const slice = filtered.slice(start, start + pageSize);

      countBadge.textContent = `\u7B26\u5408 ${filtered.length} / ${allCases.length} \u7B46`;

      pagerBar.empty();
      pagerBar.createSpan({
        cls: "tos-muted",
        text: filtered.length ? `\u986F\u793A\u7B2C ${start + 1}\u2013${Math.min(start + pageSize, filtered.length)} \u7B46` : "\u7121\u7B26\u5408\u689D\u4EF6\u6848\u4F8B"
      });
      const pBtns = pagerBar.createDiv({ cls: "tos-cases-pager-btns" });
      const prevB = pBtns.createEl("button", { cls: "tos-filter-pill", text: "\u4E0A\u4E00\u9801" });
      prevB.disabled = f.page <= 1;
      prevB.onclick = () => { if (f.page > 1) { f.page--; paintList(); } };
      pBtns.createSpan({ cls: "tos-muted tos-cases-page-num", text: `${f.page} / ${totalPages}` });
      const nextB = pBtns.createEl("button", { cls: "tos-filter-pill", text: "\u4E0B\u4E00\u9801" });
      nextB.disabled = f.page >= totalPages;
      nextB.onclick = () => { if (f.page < totalPages) { f.page++; paintList(); } };

      listWrap.empty();
      if (!slice.length) {
        listWrap.createDiv({ cls: "tos-muted tos-cases-empty", text: "\u6C92\u6709\u7B26\u5408\u7BE9\u9078\u689D\u4EF6\u7684\u6848\u4F8B" });
        return;
      }

      const stratLabel = { REV: "REV", BRK: "BRK", LIQ: "LIQ", OTHER: "\u7D9C\u5408" };
      for (const c of slice) {
        const note = notes[c.n] || {};
        const vid = videos[c.v] || {};
        const row = listWrap.createDiv({ cls: `tos-case-row${c.f ? " is-featured" : ""}` });

        const mainCol = row.createDiv({ cls: "tos-case-main" });
        const topLine = mainCol.createDiv({ cls: "tos-case-top" });
        topLine.createSpan({ cls: "tos-case-asset", text: c.a });
        if (c.f) topLine.createSpan({ cls: "tos-badge tos-case-star", text: "\u2605 \u7CBE\u9078" });
        const gradeCls = ["A+++", "A++", "A+", "A \u7D1A", "\u{1F7E2} \u57F7\u884C"].includes(c.g)
          ? "is-ok"
          : ["B+", "B \u7D1A", "\u{1F7E1} \u89C0\u5BDF"].includes(c.g)
            ? "is-warn"
            : ["C \u7D1A", "\u{1F534} \u8DF3\u904E"].includes(c.g)
              ? "is-err"
              : "neutral";
        topLine.createSpan({ cls: `tos-badge ${gradeCls}`, text: c.g });
        for (const st of (c.s || [])) {
          topLine.createSpan({ cls: "tos-badge neutral", text: stratLabel[st] || st });
        }

        const reasonEl = mainCol.createDiv({ cls: "tos-case-reason" });
        const parts = String(c.r || "").split(/[；;]+/).map((s) => s.trim()).filter(Boolean);
        if (parts.length > 1) {
          for (const pt of parts) {
            reasonEl.createDiv({ cls: "tos-case-reason-li", text: `\u2022 ${pt}` });
          }
        } else {
          reasonEl.createDiv({ cls: "tos-case-reason-li", text: c.r || "" });
        }
        highlightPlainTextNodes(reasonEl);

        const metaEl = mainCol.createDiv({ cls: "tos-case-meta tos-muted" });
        metaEl.createSpan({ text: `${note.folder || ""} \xB7 ${note.title || ""}` });
        if (c.d && c.d !== c.g) {
          metaEl.createSpan({ cls: "tos-case-meta-dec", text: ` \uFF5C ${c.d}` });
        }

        const actCol = row.createDiv({ cls: "tos-case-actions" });
        const vidBtn = actCol.createEl("button", {
          cls: "tos-case-btn is-video",
          text: `\u25B6 ${c.t}`
        });
        vidBtn.type = "button";
        vidBtn.title = "\u8DF3\u8F49\u64AD\u653E\u5C0D\u61C9\u5F71\u7247\u7247\u6BB5";
        vidBtn.onclick = () => {
          if (isWebEnv && vid.gdrive) {
            window.open(vid.gdrive, "_blank", "noopener");
            return;
          }
          const jump = {
            courseLabel: note.title || "\u5BE6\u6230\u6848\u4F8B",
            timeLabel: c.t,
            seconds: Number(c.sec) || 0,
            videoPath: vid.local || "",
            gdriveUrl: vid.gdrive || "",
            notePath: note.path || "",
            topic: c.a || ""
          };
          new VideoJumpModal(this.app, `${note.title || "\u5BE6\u6230\u6848\u4F8B"} \xB7 ${c.a}`, [jump], 0, (p, hints) => this.openNotePath(p, hints)).open();
        };

        const noteBtn = actCol.createEl("button", {
          cls: "tos-case-btn",
          text: "\u{1F4DD} \u7B46\u8A18"
        });
        noteBtn.type = "button";
        noteBtn.title = note.path || "";
        noteBtn.onclick = () => {
          if (note.path) this.openNotePath(note.path);
        };
      }
    };

    searchInp.addEventListener("input", () => {
      f.q = searchInp.value;
      f.page = 1;
      paintList();
    });
    folderSel.addEventListener("change", () => {
      f.folder = folderSel.value;
      f.page = 1;
      paintList();
    });

    paintList();
  }
  renderMapTab(wrap, stats) {
    const board = this.makeBoardHost(wrap, "map");
    const scratch = document.createElement("div");
    const pfNow = stats.northStar.pf;
    const g = ACTIVE_GATES;
    const openCount = Array.isArray(stats.openTrades) ? stats.openTrades.length : 0;
    const totalTradeCount = stats.tradeCount + openCount;
    const g3Ok = stats.tradeCount >= g.tradeGoal && pfNow > g.pfTarget;
    const courseTotal = Math.max(0, Number(stats.coursesTotal) || 0);
    const courseOk = courseTotal > 0 && stats.coursesDone >= courseTotal;
    const gateBars = [
      {
        step: "01",
        key: "course",
        name: uiTitle("card_map_course", "\u{1F4DA} \u73FE\u4EE3\u5FC5\u4FEE\u8AB2"),
        cur: stats.coursesDone,
        goal: Math.max(1, courseTotal),
        unit: "\u5802",
        ok: courseOk,
        need: courseTotal ? `\u9084\u5DEE ${Math.max(0, courseTotal - stats.coursesDone)} \u5802\u5B8C\u8AB2` : "\u5C1A\u7121\u8AB2\u7A0B",
        run: () => stats.nextLesson ? this.openNotePath(stats.nextLesson.path) : this.openNotePath(HOME_MOC_PATH)
      },
      { step: "02", key: "hw", name: "\u88F8 K \u756B\u5716", cur: stats.hwCount, goal: g.hwGoal, unit: "\u5F35", ok: stats.hwCount >= g.hwGoal, need: `\u76EE\u6A19\u7D2F\u7A4D ${g.hwGoal} \u5F35 HW`, run: () => this.createCard("hw") },
      { step: "03", key: "pb", name: "A+ \u5716\u5EAB", cur: stats.pbCount, goal: g.pbGoal, unit: "\u5F35", ok: stats.pbCount >= g.pbGoal, need: `\u76EE\u6A19\u7D2F\u7A4D ${g.pbGoal} \u5F35 PB`, run: () => this.createCard("pb") },
      {
        step: "04",
        key: "trade",
        name: "\u767E\u55AE\u6A21\u64EC",
        cur: totalTradeCount,
        goal: g.tradeGoal,
        unit: "\u7B46",
        ok: g3Ok,
        need: openCount > 0 ? `\u5DF2\u7D50\u7B97 ${stats.tradeCount} \xB7 \u6301\u5009 ${openCount}\uFF5CPF > ${g.pfTarget}\uFF08\u73FE ${pfNow.toFixed(2)}\uFF09` : `${g.tradeGoal} \u7B46\u7D50\u7B97\uFF0BPF > ${g.pfTarget}\uFF08\u73FE ${pfNow.toFixed(2)}\uFF09`,
        run: () => this.createCard("trade")
      },
      { step: "05", key: "live", name: "\u5FAE\u578B\u771F\u5009", cur: g3Ok ? 1 : 0, goal: 1, unit: "\u95DC", ok: false, need: "\u5FAE\u578B\u771F\u5009\u5BE6\u6E2C +15R", run: () => this.openNotePath("01_\u6211\u7684\u4EA4\u6613\u61B2\u6CD5\u8207SOP/3_\u9802\u7D1A\u4EA4\u6613\u54E1\u990A\u6210SOP.md") }
    ];
    const gateBlock = scratch.createDiv({ cls: "tos-card tos-gate-block" });
    const passedCount = gateBars.filter((x) => x.ok).length;
    const gateHdr = gateBlock.createDiv({ cls: "tos-card-title" });
    gateHdr.createSpan({ text: uiTitle("card_map_gates", "\u{1F3C1} \u751F\u6DAF\u4E94\u95DC\u6649\u7D1A\u4E3B\u7DDA") });
    gateHdr.createSpan({
      cls: `tos-badge ${passedCount === gateBars.length ? "good" : "neutral"}`,
      text: `\u5DF2\u901A\u95DC ${passedCount} / ${gateBars.length} \u95DC`
    });
    const gateGrid = gateBlock.createDiv({ cls: "tos-kpi-grid tos-gate-grid tos-gate-grid-5" });
    for (const gb of gateBars) {
      const isFull = gb.ok;
      const pct = Math.min(100, gb.cur / gb.goal * 100);
      const card = gateGrid.createDiv({ cls: `tos-kpi tos-kpi-${gb.key}${isFull ? " is-complete" : ""}` });
      const top = card.createDiv({ cls: "tos-kpi-top" });
      const nameWrap = top.createDiv({ cls: "tos-gate-name-wrap" });
      nameWrap.createSpan({ cls: "tos-gate-step", text: gb.step });
      nameWrap.createSpan({ cls: "tos-gate-name", text: gb.name });
      top.createSpan({ cls: "tos-kpi-pct", text: isFull ? "\u2705" : `${Math.round(pct)}%` });
      const valEl = card.createDiv({ cls: "tos-kpi-val tos-gate-val" });
      valEl.createSpan({ cls: "tos-kpi-num", text: String(gb.cur) });
      valEl.createSpan({ cls: "tos-kpi-den", text: ` / ${gb.goal} ${gb.unit}` });
      const track = card.createDiv({ cls: "tos-bar-track" });
      track.createDiv({ cls: "tos-bar-fill" }).style.width = `${pct}%`;
      card.createDiv({
        cls: "tos-kpi-sub",
        text: isFull ? "\u5DF2\u901A\u95DC" : gb.need
      });
      card.title = `${gb.step} ${gb.name}\uFF1A${gb.cur} / ${gb.goal} ${gb.unit}
${isFull ? "\u5DF2\u901A\u95DC" : gb.need}
\uFF08\u9EDE\u64CA\u524D\u5F80\uFF09`;
      card.onclick = () => gb.run();
      card.tabIndex = 0;
      card.onkeydown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          gb.run();
        }
      };
    }
    const nextStrip = gateBlock.createDiv({ cls: "tos-next-lesson-strip" });
    if (stats.nextLesson) {
      const info = nextStrip.createDiv({ cls: "tos-next-lesson-info" });
      info.createSpan({ cls: "tos-next-badge", text: "NEXT" });
      info.createSpan({ cls: "tos-lesson-series", text: stats.nextSeries });
      const clean = stats.nextLesson.basename.replace(/（整理）$/, "").replace(/_/g, " ");
      info.createSpan({ cls: "tos-next-lesson-name", text: clean, title: stats.nextLesson.basename });
      const acts = nextStrip.createDiv({ cls: "tos-row tos-next-lesson-acts" });
      const openBtn = acts.createEl("button", { cls: "tos-ghost-btn", text: "\u{1F4D6} \u6253\u958B\u8AB2\u7A0B" });
      openBtn.onclick = () => this.openNotePath(stats.nextLesson.path);
      const doneBtn = acts.createEl("button", { cls: "tos-btn-lesson", text: "\u2705 \u6A19\u8A18\u5B8C\u8AB2" });
      doneBtn.onclick = () => this.markLessonWatched(stats.nextLesson);
    } else {
      nextStrip.createSpan({ cls: "tos-next-lesson-done", text: "\u{1F389} Allen \u73FE\u4EE3\u4E3B\u7DDA\u5FC5\u4FEE\u8AB2\u7A0B\u5DF2\u5168\u90E8\u5B8C\u8AB2\uFF01" });
    }
    const formatTrainId = (name) => {
      const raw = String(name || "").trim();
      const tail = raw.match(/(?:_|-)(\d{3})(?:_|$)/);
      if (tail) return `#${tail[1]}`;
      const parts = raw.split("_").filter(Boolean);
      if (parts.length > 1) return parts[parts.length - 1];
      return raw.length > 12 ? `${raw.slice(0, 12)}\u2026` : raw || "-";
    };
    const formatShortDate = (d) => {
      const s = String(d || "").trim();
      return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s.slice(2) : s || "-";
    };
    const renderTrainDb = (parent, title, kind, list, cols) => {
      const card = parent.createDiv({ cls: "tos-card tos-db-card" });
      const head = card.createDiv({ cls: "tos-card-title" });
      head.createSpan({ text: title });
      const real = list.filter((x) => !x.isExample);
      const headRight = head.createDiv({ cls: "tos-row" });
      const countBadge = headRight.createSpan({ cls: "tos-badge neutral", text: `${real.length} \u7B46` });
      const addMini = headRight.createEl("button", { cls: "tos-ext-btn tos-card-hdr-btn", text: "\uFF0B \u65B0\u589E" });
      addMini.onclick = (ev) => {
        ev.stopPropagation();
        this.createCard(kind);
      };
      const toolbar = card.createDiv({ cls: "tos-db-toolbar tos-db-toolbar-inline" });
      const search = toolbar.createEl("input", { type: "search", cls: "tos-db-search", placeholder: "\u{1F50D} \u641C\u5C0B\u6A94\u540D\uFF0F\u5546\u54C1\uFF0F\u95DC\u9375\u5B57" });
      const syms = ["ALL", ...new Set(real.map((x) => String(x.symbol || "").trim()).filter((v) => v && v !== "-"))];
      const symSel = toolbar.createEl("select", { cls: "tos-select" });
      for (const sym of syms) symSel.createEl("option", { value: sym, text: sym === "ALL" ? "\u5168\u90E8\u5546\u54C1" : sym });
      const sortSel = toolbar.createEl("select", { cls: "tos-select" });
      for (const so of [
        { id: "date-desc", label: "\u65E5\u671F \u65B0\u2192\u820A" },
        { id: "date-asc", label: "\u65E5\u671F \u820A\u2192\u65B0" },
        { id: "name", label: "\u540D\u7A31" }
      ]) sortSel.createEl("option", { value: so.id, text: so.label });
      if (!real.length) {
        const emptyBox = card.createDiv({ cls: "tos-db-empty" });
        emptyBox.createSpan({ text: "\u5C1A\u7121\u7D00\u9304\uFF0C\u5EFA\u7ACB\u7B2C\u4E00\u5F35\u5361\u7247\u5373\u53EF\u958B\u59CB\u7D2F\u7A4D\u8CC7\u6599\u5EAB\u3002" });
        const emptyBtn = emptyBox.createEl("button", { cls: "tos-btn-lesson", text: `\uFF0B \u5EFA\u7ACB\u9996\u5F35 ${kind.toUpperCase()}` });
        emptyBtn.onclick = () => this.createCard(kind);
        return card;
      }
      const wrapEl = card.createDiv({ cls: "tos-db-wrap" });
      const tbl = wrapEl.createEl("table", { cls: "tos-table tos-db-table" });
      const thead = tbl.createEl("thead");
      const hr = thead.createEl("tr");
      for (const c of cols) hr.createEl("th", { text: c.label });
      const tbody = tbl.createEl("tbody");
      const rows = [];
      for (const it of real) {
        const tr = tbody.createEl("tr", { cls: "tos-link-row" });
        tr.dataset.symbol = String(it.symbol || "-");
        tr.dataset.date = String(it.date || "");
        tr.dataset.name = String(it.name || "");
        tr.dataset.search = [it.name, it.symbol, it.timeframe, it.concept, it.strategy, it.direction, it.session, it.date].filter(Boolean).join(" ").toLowerCase();
        tr.onclick = () => this.openNotePath(it.file.path);
        for (const c of cols) {
          const td = tr.createEl("td");
          if (c.cls) td.className = c.cls;
          if (typeof c.render === "function") {
            c.render(td, it);
          } else {
            td.textContent = String(c.get(it) || "-");
          }
        }
        rows.push(tr);
      }
      const apply = () => {
        const q = search.value.trim().toLowerCase();
        const sym = symSel.value;
        let shown = 0;
        for (const tr of rows) {
          const ok = (!q || tr.dataset.search.includes(q)) && (sym === "ALL" || tr.dataset.symbol === sym);
          tr.style.display = ok ? "" : "none";
          if (ok) shown += 1;
        }
        countBadge.textContent = shown === rows.length ? `${rows.length} \u7B46` : `${shown} / ${rows.length} \u7B46`;
      };
      const sortRows = () => {
        const mode = sortSel.value;
        const sorted = [...rows].sort((a, b) => {
          if (mode === "date-asc") return a.dataset.date.localeCompare(b.dataset.date);
          if (mode === "name") return a.dataset.name.localeCompare(b.dataset.name, "zh-Hant", { numeric: true });
          return b.dataset.date.localeCompare(a.dataset.date);
        });
        for (const tr of sorted) tbody.appendChild(tr);
        apply();
      };
      search.oninput = apply;
      symSel.onchange = apply;
      sortSel.onchange = sortRows;
      return card;
    };
    const renderTextEllipsis = (td, val) => {
      const s = String(val || "").trim();
      if (!s || s === "-") {
        td.textContent = "-";
        return;
      }
      td.createSpan({ cls: "tos-db-ellipsis", text: s, title: s });
    };
    const hwCard = renderTrainDb(scratch, `${uiTitle("card_map_hw", "\u270D\uFE0F \u756B\u5716\u4F5C\u696D HW")}\uFF08${stats.hwCount} / ${ACTIVE_GATES.hwGoal}\uFF09`, "hw", stats.hwList || [], [
      {
        label: "\u7DE8\u865F",
        cls: "tos-nowrap",
        render: (td, x) => td.createSpan({ cls: "tos-db-id", text: formatTrainId(x.name), title: x.name })
      },
      { label: "\u65E5\u671F", cls: "tos-nowrap tos-db-date", get: (x) => formatShortDate(x.date) },
      {
        label: "\u5546\u54C1",
        cls: "tos-nowrap",
        render: (td, x) => td.createSpan({ cls: "tos-db-sym", text: x.symbol || "-" })
      },
      {
        label: "\u6642\u6846",
        cls: "tos-nowrap",
        render: (td, x) => x.timeframe ? td.createSpan({ cls: "tos-ktag tos-db-tf", text: x.timeframe }) : td.textContent = "-"
      },
      { label: "\u6982\u5FF5", cls: "tos-db-wide-col", render: (td, x) => renderTextEllipsis(td, x.concept) }
    ]);
    const pbCard = renderTrainDb(scratch, `${uiTitle("card_map_pb", "\u{1F3AF} A+ \u5716\u5EAB PB")}\uFF08${stats.pbCount} / ${ACTIVE_GATES.pbGoal}\uFF09`, "pb", stats.pbList || [], [
      {
        label: "\u7DE8\u865F",
        cls: "tos-nowrap",
        render: (td, x) => td.createSpan({ cls: "tos-db-id", text: formatTrainId(x.name), title: x.name })
      },
      { label: "\u65E5\u671F", cls: "tos-nowrap tos-db-date", get: (x) => formatShortDate(x.date) },
      {
        label: "\u5546\u54C1",
        cls: "tos-nowrap",
        render: (td, x) => td.createSpan({ cls: "tos-db-sym", text: x.symbol || "-" })
      },
      {
        label: "\u65B9\u5411",
        cls: "tos-nowrap",
        render: (td, x) => {
          const d = String(x.direction || "").toUpperCase();
          if (!d || d === "-") {
            td.textContent = "-";
            return;
          }
          const isLong = d.includes("LONG");
          const isShort = d.includes("SHORT");
          td.createSpan({ cls: `tos-dir-tag ${isLong ? "is-long" : isShort ? "is-short" : ""}`, text: d });
        }
      },
      { label: "\u7B56\u7565", cls: "tos-db-wide-col", render: (td, x) => renderTextEllipsis(td, x.strategy) },
      {
        label: "RR",
        cls: "tos-nowrap",
        render: (td, x) => {
          const n = Number(x.rr || 0);
          if (!n) {
            td.textContent = "-";
            return;
          }
          const rrCls = n >= 3 ? "is-high" : n >= 2 ? "is-mid" : "";
          td.createSpan({ cls: `tos-db-rr ${rrCls}`.trim(), text: `1:${n.toFixed(1)}` });
        }
      }
    ]);
    const serCard = scratch.createDiv({ cls: "tos-card tos-map-series" });
    serCard.createDiv({ cls: "tos-card-title", text: uiTitle("card_map_series", "\u{1F4DA} Allen \u4E3B\u7DDA\u8AB2\u7A0B\u9032\u5EA6\uFF08\u9EDE\u64CA\u958B\u555F MOC\uFF09") });
    const serGrid = serCard.createDiv({ cls: "tos-series-grid" });
    for (const s of stats.seriesStats) {
      const pct = s.total ? Math.round(s.done / s.total * 100) : 0;
      const isFull = s.total > 0 && pct >= 100;
      const row = serGrid.createDiv({ cls: `tos-series-row tos-link-row${isFull ? " is-complete" : ""}` });
      row.onclick = () => this.openNotePath(s.moc);
      row.tabIndex = 0;
      row.onkeydown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          this.openNotePath(s.moc);
        }
      };
      const head = row.createDiv({ cls: "tos-series-head" });
      head.createSpan({ cls: "tos-series-name", text: s.label });
      const metaRight = head.createDiv({ cls: "tos-series-meta" });
      metaRight.createSpan({ cls: "tos-series-pct", text: `${s.done}/${s.total}` });
      metaRight.createSpan({ cls: `tos-series-rate${isFull ? " is-full" : ""}`, text: isFull ? "\u2705" : `${pct}%` });
      const track = row.createDiv({ cls: "tos-bar-track" });
      track.createDiv({ cls: "tos-bar-fill" }).style.width = `${pct}%`;
    }
    const linkCard = scratch.createDiv({ cls: "tos-card tos-map-links" });
    linkCard.createDiv({ cls: "tos-card-title", text: uiTitle("card_map_links", "\u{1F9ED} \u7CFB\u7D71\u5165\u53E3") });
    const linksBox = linkCard.createDiv({ cls: "tos-map-link-tiles" });
    for (const lk of ACTIVE_LINKS) {
      const tile = linksBox.createEl("button", { cls: "tos-map-link-tile" });
      const raw = String(lk.label || "").trim();
      const spIdx = raw.indexOf(" ");
      const icon = spIdx > 0 && spIdx <= 4 ? raw.slice(0, spIdx) : "\u{1F4C4}";
      const labelTxt = spIdx > 0 && spIdx <= 4 ? raw.slice(spIdx + 1).trim() : raw;
      tile.createSpan({ cls: "tos-map-tile-ico", text: icon });
      tile.createSpan({ cls: "tos-map-tile-txt", text: labelTxt });
      tile.createSpan({ cls: "tos-map-tile-arr", text: "\u2197" });
      tile.onclick = () => this.openNotePath(lk.path);
    }
    board.mountCard("map_gates", gateBlock);
    board.mountCard("map_series", serCard);
    board.mountCard("map_links", linkCard);
    board.mountCard("map_hw", hwCard);
    board.mountCard("map_pb", pbCard);
    board.finalize();
  }
  async loadConfig() {
    if (this._skipNextLoadConfigUntil && Date.now() < this._skipNextLoadConfigUntil) {
      return;
    }
    const f = this.app.vault.getAbstractFileByPath(CONFIG_PATH);
    if (!(f instanceof import_obsidian8.TFile)) {
      try {
        await this.app.vault.create(CONFIG_PATH, JSON.stringify(DEFAULT_CONFIG, null, 2));
      } catch (e) {
      }
      applyConfig(DEFAULT_CONFIG);
      return;
    }
    try {
      const raw = await this.app.vault.read(f);
      applyConfig(JSON.parse(raw));
    } catch (e) {
      new import_obsidian8.Notice("Trading OS \u8A2D\u5B9A\u6A94 JSON \u683C\u5F0F\u6709\u8AA4\uFF0C\u66AB\u7528\u9810\u8A2D\u503C");
      applyConfig(DEFAULT_CONFIG);
    }
  }
  async render(forceRescan = true) {
    await this.loadConfig();
    const isTabChanged = this._prevTab !== this.activeTab;
    this._prevTab = this.activeTab;
    const root = this.contentEl;
    const prevScroll = root.scrollTop;
    const prevParentScroll = root.parentElement ? root.parentElement.scrollTop : 0;
    root.empty();
    if (isTabChanged) {
      root.scrollTop = 0;
      if (root.parentElement) root.parentElement.scrollTop = 0;
    }
    const wrap = root.createDiv({ cls: "tos-wrap" });
    const activeTheme = applyThemeToContainer(wrap, this.plugin?.settings?.theme);
    if (forceRescan || !this.cachedStats) {
      this.cachedStats = this.collectVaultStats();
    }
    const stats = this.cachedStats;
    const header = wrap.createDiv({ cls: "tos-header tos-header-top" });
    const titleRow = header.createDiv({ cls: "tos-title-row" });
    const h2 = titleRow.createEl("h2", {
      cls: this.arrangeMode ? "tos-inline-editable" : "",
      text: uiTitle("appTitle", "\u2694\uFE0F Trading OS \u64CD\u63A7\u5DE5\u4F5C\u53F0")
    });
    if (this.arrangeMode) {
      h2.title = "\u9EDE\u64CA\u539F\u5730\u4FEE\u6539\u5DE5\u4F5C\u53F0\u4E3B\u6A19\u984C";
      h2.onclick = () => this.startInlineTitleEdit(h2, "appTitle", "\u2694\uFE0F Trading OS \u64CD\u63A7\u5DE5\u4F5C\u53F0");
    }
    titleRow.createSpan({
      cls: `tos-pill ${stats.breakerLevel}`,
      text: stats.breakerText
    });
    const clockWrap = header.createDiv({ cls: "tos-clock" });
    this.clockEl = clockWrap.createSpan({ text: "\u{1F552} --:--:--" });
    this.kzEl = clockWrap.createSpan({ cls: "tos-pill", text: "Killzone" });
    this.updateClockDom();
    const stickyBar = wrap.createDiv({ cls: "tos-sticky-bar" });
    const tabsBar = stickyBar.createDiv({ cls: "tos-tabs" });
    const tabsLeft = tabsBar.createDiv({ cls: "tos-tabs-left" });
    const tabDefs = [
      { id: "ops", key: "tab_ops", fallback: "\u2694\uFE0F \u4ECA\u65E5\u4F5C\u6230", zone: "live" },
      { id: "intel", key: "tab_intel", fallback: "\u{1F4E1} \u6BCF\u65E5\u8CC7\u8A0A", zone: "live" },
      { id: "strategy", key: "tab_strategy", fallback: "\u{1F4D0} \u7B56\u7565\u8056\u7D93", zone: "review" },
      { id: "ledger", key: "tab_ledger", fallback: "\u{1F4D2} \u6230\u60C5\u7E3D\u5E33", zone: "review" },
      { id: "stats", key: "tab_stats", fallback: "\u{1F4CA} \u767E\u55AE\u9AD4\u6AA2", zone: "review" },
      { id: "map", key: "tab_map", fallback: "\u{1F3AF} \u751F\u6DAF\u5730\u5716", zone: "learn" }
    ];
    for (const td of tabDefs) {
      const labelTxt = uiTitle(td.key, td.fallback);
      const tbtn = tabsLeft.createEl("button", {
        cls: `tos-tab tos-zone-${td.zone || "review"}${this.activeTab === td.id ? " active" : ""}${this.arrangeMode ? " tos-inline-editable-tab" : ""}`,
        text: labelTxt
      });
      if (this.arrangeMode && this.activeTab === td.id) {
        tbtn.title = "\u518D\u6B21\u9EDE\u64CA\u539F\u5730\u4FEE\u6539\u6B64\u5206\u9801\u540D\u7A31";
      }
      if (td.id === "ledger" && Array.isArray(stats?.postTodos) && stats.postTodos.length > 0) {
        tbtn.createSpan({
          cls: "tos-tab-badge",
          text: String(stats.postTodos.length),
          title: stats.postTodos.map((x) => `${x.label} · ${x.detail}`).join("\n")
        });
      }
      tbtn.onclick = () => {
        if (this.arrangeMode && this.activeTab === td.id) {
          this.startInlineTitleEdit(tbtn, td.key, td.fallback);
          return;
        }
        this.activeTab = td.id;
        this.render(false);
      };
    }
    const tabsRight = tabsBar.createDiv({ cls: "tos-tabs-right" });

    const openTrades = Array.isArray(stats?.openTrades) ? stats.openTrades : [];
    if (openTrades.length > 0) {
      const tipsByStrat = {
        reversion: "\u300C\u52D5\u80FD\u56DE\u6D41\u300D\u6D6E\u76C8\u63A8 BE \xB7 \u7559\u610F 8h \u6642\u9593\u6B62\u640D",
        squeeze: "\u300C\u52D5\u80FD\u58D3\u7E2E\u300D\u9054 1R / \u7D50\u69CB\u4F4D\u63A8 BE \xB7 \u7981\u96A8\u610F\u52A0\u5009",
        v7: "\u300Cv7.0 \u6D41\u52D5\u6027\u300D\u4FDD\u8B77\u4F4D\u63A8 BE \xB7 \u7981\u4E2D\u9014\u6539\u9060\u6B62\u640D"
      };
      const getTradeProtectTip = (setup) => {
        const s = String(setup || "");
        const matched = ACTIVE_STRATEGIES.find(
          (st) => Array.isArray(st.keys) && st.keys.some((k) => s.includes(k))
        );
        return matched && tipsByStrat[matched.id] || "\u4F9D\u9032\u5834\u8A08\u756B\u63A8 BE \xB7 \u56B4\u5B88\u7D50\u69CB\u6B62\u640D";
      };
      const detail = openTrades.map((t) => `${t.symbol} ${t.direction}`).join("\u3001");
      const posBtn = tabsRight.createEl("button", {
        cls: "tos-top-pos-pill",
        text: openTrades.length === 1 ? `\u{1F4CC} \u6301\u5009 ${openTrades[0].symbol}` : `\u{1F4CC} \u6301\u5009 ${openTrades.length} \u55AE`
      });
      posBtn.title = openTrades.length === 1 ? `${detail}\uFF5C${getTradeProtectTip(openTrades[0].setup)}\uFF08\u9EDE\u64CA\u958B\u555F\u4EA4\u6613\u55AE\uFF09` : `${detail}\uFF08\u9EDE\u64CA\u6AA2\u8996\u5404\u55AE\u7B56\u7565\u4FDD\u8B77\u8207 BE \u72C0\u614B\uFF09`;
      posBtn.onclick = () => {
        if (openTrades.length === 1) {
          this.openNotePath(openTrades[0].file.path);
        } else {
          const items = openTrades.map((t) => ({
            name: `${t.symbol} ${t.direction}${t.setup && t.setup !== "-" ? ` \xB7 ${t.setup}` : ""}`,
            date: t.closeStr || "",
            badge: t.be ? { text: "\u2705 \u5DF2\u8A2D BE", cls: "good" } : { text: "\u23F3 \u672A\u8A2D BE", cls: "warn" },
            hint: `\u{1F6E1}\uFE0F ${getTradeProtectTip(t.setup)}`,
            file: t.file
          }));
          new CardListModal(
            this.app,
            "\u{1F4CC} \u6301\u5009\u4E2D\u4EA4\u6613\u55AE",
            items,
            this,
            "\u9EDE\u64CA\u4EFB\u4E00\u6301\u5009\u55AE\u5373\u53EF\u958B\u555F\u7B46\u8A18\u5E73\u5009\uFF0F\u66F4\u65B0\u5E73\u50F9\u4FDD\u8B77\uFF08BE\uFF09"
          ).open();
        }
      };
    }
    if (activeTheme.showArrangeTool || this.arrangeMode) {
      const arrangeBtn = tabsRight.createEl("button", {
        cls: `tos-ext-btn${this.arrangeMode ? " is-active-tool" : ""}`,
        text: this.arrangeMode ? "\u2705 \u5B8C\u6210\u7DE8\u6392" : "\u{1F39B}\uFE0F \u7DE8\u6392",
        title: "\u9032\u5165\u6240\u898B\u5373\u6240\u5F97\u7DE8\u8F2F\u5DE5\u4F5C\u5BA4\uFF08\u65B0\u589E\u6A21\u7D44\u3001\u63DB\u76AE\u819A\u8272\u7968\u3001\u539F\u5730\u6539\u540D\u3001\u55AE\u5361\u6539\u5167\u5BB9\u3001\u62D6\u66F3\u6392\u5E8F\uFF09"
      });
      arrangeBtn.onclick = () => {
        this.arrangeMode = !this.arrangeMode;
        this.render(false);
      };
    }
    const btnRefresh = tabsRight.createEl("button", { cls: "tos-ext-btn tos-refresh-btn", text: "\u{1F504} \u5237\u65B0" });
    btnRefresh.onclick = async () => {
      if (this.activeTab === "intel") {
        btnRefresh.disabled = true;
        btnRefresh.textContent = "\u23F3 \u540C\u6B65\u4E2D";
        await this.ensureIntelData(true);
      }
      this.render();
    };
    const btnGitSync = tabsRight.createEl("button", {
      cls: "tos-ext-btn tos-git-sync-btn",
      text: "\u2601\uFE0F \u5099\u4EFD",
      title: "\u4E00\u9375\u5C07 Trading Vault \u8207\u5916\u639B\u5C08\u6848 Commit \u4E26 Push \u81F3 GitHub Private \u79C1\u4EBA\u5009\u5EAB"
    });
    btnGitSync.onclick = async () => {
      const req = window?.require;
      const cp = req ? req("child_process") : null;
      const fsMod = req ? req("fs") : null;
      if (!cp || !fsMod) {
        new import_obsidian8.Notice("\u26A0\uFE0F \u4E00\u9375 Git \u5099\u4EFD\u50C5\u652F\u63F4 Obsidian \u684C\u9762\u7AEF", 4e3);
        return;
      }
      const execGit = (args, cwd) => new Promise((resolve) => {
        cp.execFile("git", args, { cwd, windowsHide: true }, (err, stdout, stderr) => {
          resolve({ code: err ? err.code || 1 : 0, stdout: String(stdout || "").trim(), stderr: String(stderr || "").trim() });
        });
      });
      const syncRepo = async (label, repoPath) => {
        if (!repoPath || !fsMod.existsSync(`${repoPath}\\.git`) && !fsMod.existsSync(`${repoPath}/.git`)) {
          return `${label}: \u7565\u904E`;
        }
        const st = await execGit(["status", "--porcelain"], repoPath);
        if (st.code !== 0) return `${label}: \u6AA2\u67E5\u5931\u6557`;
        let committed = false;
        if (st.stdout) {
          const addRes = await execGit(["add", "-A"], repoPath);
          if (addRes.code !== 0) return `${label}: \u66AB\u5B58\u5931\u6557`;
          const now = /* @__PURE__ */ new Date();
          const pad = (n) => String(n).padStart(2, "0");
          const ts = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
          const cm = await execGit(["commit", "-m", `chore(sync): auto backup ${ts}`], repoPath);
          if (cm.code !== 0) return `${label}: Commit \u5931\u6557`;
          committed = true;
        }
        const ahead = await execGit(["rev-list", "--count", "@{u}..HEAD"], repoPath);
        const needPush = committed || ahead.code === 0 && Number(ahead.stdout) > 0;
        if (!needPush) return `${label}: \u5DF2\u6700\u65B0`;
        const ps = await execGit(["push", "origin", "main"], repoPath);
        if (ps.code !== 0) return `${label}: \u63A8\u9001\u5931\u6557 (${ps.stderr.split("\n")[0] || "error"})`;
        return `${label}: \u5DF2\u540C\u6B65`;
      };
      btnGitSync.disabled = true;
      btnGitSync.textContent = "\u23F3 \u5099\u4EFD\u4E2D";
      try {
        const vaultBase = this.app?.vault?.adapter?.basePath || "C:\\Trading Vault";
        const wbBase = "c:\\Users\\eric\\.gemini\\test\\trading-os-workbench";
        const r1 = await syncRepo("Vault", vaultBase);
        const r2 = await syncRepo("\u5916\u639B", wbBase);
        new import_obsidian8.Notice(`\u2601\uFE0F GitHub Private \u5099\u4EFD\u7D50\u679C\uFF1A${r1} \uFF5C ${r2}`, 6e3);
      } catch (e) {
        new import_obsidian8.Notice(`\u274C \u5099\u4EFD\u767C\u751F\u7570\u5E38\uFF1A${e?.message || e}`, 5e3);
      } finally {
        btnGitSync.disabled = false;
        btnGitSync.textContent = "\u2601\uFE0F \u5099\u4EFD";
      }
    };
    const navItems = [
      { label: "\u{1F3AF} \u5716\u66F8\u9928\u7E3D\u76EE\u9304 \u2197", path: HOME_MOC_PATH }
    ];
    for (const item of navItems) {
      const b = tabsRight.createEl("button", { cls: "tos-ext-btn", text: item.label });
      b.onclick = () => this.openNotePath(item.path);
    }
    const isLightNow = () => document.body.classList.contains("theme-light");
    const themeToggleBtn = tabsRight.createEl("button", {
      cls: "tos-top-theme-btn",
      text: isLightNow() ? "\u{1F319}" : "\u2600\uFE0F",
      title: isLightNow() ? "\u5207\u63DB\u70BA\u6DF1\u8272\u6A21\u5F0F" : "\u5207\u63DB\u70BA\u6DFA\u8272\u6A21\u5F0F"
    });
    themeToggleBtn.type = "button";
    themeToggleBtn.onclick = () => {
      const nextLight = !isLightNow();
      const isWeb = typeof require !== "function" || Boolean(typeof window !== "undefined" && window.__TOS_DV_CTX__);
      if (isWeb) {
        document.body.classList.toggle("theme-light", nextLight);
        document.body.classList.toggle("theme-dark", !nextLight);
        try { localStorage.setItem("tos_web_theme", nextLight ? "light" : "dark"); } catch {}
      } else {
        const cmdId = nextLight ? "theme:use-light" : "theme:use-dark";
        const executed = this.app?.commands?.executeCommandById?.(cmdId);
        if (!executed) {
          document.body.classList.toggle("theme-light", nextLight);
          document.body.classList.toggle("theme-dark", !nextLight);
        }
      }
      setTimeout(() => {
        const nowLight = isLightNow();
        themeToggleBtn.textContent = nowLight ? "\u{1F319}" : "\u2600\uFE0F";
        themeToggleBtn.title = nowLight ? "\u5207\u63DB\u70BA\u6DF1\u8272\u6A21\u5F0F" : "\u5207\u63DB\u70BA\u6DFA\u8272\u6A21\u5F0F";
      }, 60);
    };
    if (activeTheme.showCommandBar) {
      renderCommandBar(wrap, {
        app: this.app,
        getActions: () => this.getCommandActions(),
        openNotePath: (p, hints) => this.openNotePath(p, hints)
      });
    }
    if (this.activeTab === "ops") await this.renderOpsTab(wrap, stats);
    else if (this.activeTab === "intel") await this.renderIntelTab(wrap, stats);
    else if (this.activeTab === "ledger") this.renderLedgerTab(wrap, stats);
    else if (this.activeTab === "stats") this.renderStatsTab(wrap, stats);
    else if (this.activeTab === "strategy") this.renderStrategyTab(wrap, stats);
    else if (this.activeTab === "map") this.renderMapTab(wrap, stats);
    if (isTabChanged) {
      root.scrollTop = 0;
      if (root.parentElement) root.parentElement.scrollTop = 0;
    } else {
      root.scrollTop = prevScroll;
      if (root.parentElement) root.parentElement.scrollTop = prevParentScroll;
    }
  }
};
function syncVaultPaths(paths) {
  const p = Object.assign({}, DEFAULT_PATHS, paths || {});
  HW_DIR = p.hwDir || DEFAULT_PATHS.hwDir;
  PB_DIR = p.pbDir || DEFAULT_PATHS.pbDir;
  TRADE_DIR = p.tradeDir || DEFAULT_PATHS.tradeDir;
  DRC_DIR = p.drcDir || DEFAULT_PATHS.drcDir;
  TEMPLATE_DIR = p.templateDir || DEFAULT_PATHS.templateDir;
  CONFIG_PATH = p.configPath || DEFAULT_PATHS.configPath;
  HOME_MOC_PATH = p.homeMocPath || DEFAULT_PATHS.homeMocPath;
  VACCINE_NOTE_PATH = p.vaccineNotePath || DEFAULT_PATHS.vaccineNotePath;
}
function getActiveDayCutoffMode() {
  return ACTIVE_DAY_CUTOFF_MODE;
}
async function updateDayCutoffInConfig(app, mode) {
  const f = app.vault.getAbstractFileByPath(CONFIG_PATH);
  let cur = Object.assign({}, DEFAULT_CONFIG);
  if (f instanceof import_obsidian8.TFile) {
    try {
      cur = Object.assign({}, DEFAULT_CONFIG, JSON.parse(await app.vault.read(f)));
    } catch (_) {
    }
  }
  cur.dayCutoffMode = mode === "taipei" ? "taipei" : "ny17";
  const txt = JSON.stringify(cur, null, 2);
  if (f instanceof import_obsidian8.TFile) await app.vault.modify(f, txt);
  else {
    const dir = CONFIG_PATH.includes("/") ? CONFIG_PATH.slice(0, CONFIG_PATH.lastIndexOf("/")) : "";
    if (dir && !app.vault.getAbstractFileByPath(dir)) {
      try {
        await app.vault.createFolder(dir);
      } catch (_) {
      }
    }
    await app.vault.create(CONFIG_PATH, txt);
  }
  applyConfig(cur);
}

// src/main.ts
async function ensureFolderRecursive(app, folderPath) {
  const clean = String(folderPath || "").replace(/^\/+|\/+$/g, "").trim();
  if (!clean) return;
  const parts = clean.split("/");
  let acc = "";
  for (const part of parts) {
    acc = acc ? `${acc}/${part}` : part;
    if (!app.vault.getAbstractFileByPath(acc)) {
      try {
        await app.vault.createFolder(acc);
      } catch {
      }
    }
  }
}

// === [TOS] Interactive Subtitle Quick-Edit View ===
var VIEW_TYPE_SUBTITLE_EDITOR = "tos-subtitle-editor-view";
var _obsSub = require("obsidian");

function tosParseSrt(content) {
  const blocks = String(content || "").replace(/\r\n/g, "\n").trim().split(/\n\s*\n/);
  const items = [];
  for (const b of blocks) {
    const lines = b.split("\n").map((l) => l.trim()).filter(Boolean);
    if (lines.length < 2) continue;
    const tsIdx = lines[1] && lines[1].includes("-->") ? 1 : (lines[0].includes("-->") ? 0 : -1);
    if (tsIdx === -1) continue;
    const tsLine = lines[tsIdx];
    const m = tsLine.match(/(\d{2}):(\d{2}):(\d{2}),(\d{3})\s*-->\s*(\d{2}):(\d{2}):(\d{2}),(\d{3})/);
    if (!m) continue;
    const startSec = Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]) + Number(m[4]) / 1000;
    const endSec = Number(m[5]) * 3600 + Number(m[6]) * 60 + Number(m[7]) + Number(m[8]) / 1000;
    const text = lines.slice(tsIdx + 1).join("\n");
    items.push({ tsLine, startSec, endSec, text });
  }
  return items;
}

function tosBuildSrt(items) {
  return items.map((it, idx) => `${idx + 1}\n${it.tsLine}\n${it.text}\n`).join("\n") + "\n";
}


function tosFmtSrtTs(sec) {
  const msTotal = Math.max(0, Math.round(sec * 1000));
  const h = Math.floor(msTotal / 3600000);
  const m = Math.floor((msTotal % 3600000) / 60000);
  const s = Math.floor((msTotal % 60000) / 1000);
  const ms = msTotal % 1000;
  const p2 = (n) => String(n).padStart(2, "0");
  const p3 = (n) => String(n).padStart(3, "0");
  return `${p2(h)}:${p2(m)}:${p2(s)},${p3(ms)}`;
}

function tosFmtMmSs(sec) {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  const pad = (n) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(r)}` : `${pad(m)}:${pad(r)}`;
}

function tosBuildExactRx(q, globalFlag = false) {
  const esc = String(q).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const lead = /^[A-Za-z0-9_]/.test(q) ? "(?<![A-Za-z0-9_])" : "";
  const trail = /[A-Za-z0-9_]$/.test(q) ? "(?![A-Za-z0-9_])" : "";
  return new RegExp(lead + esc + trail, globalFlag ? "g" : "");
}

var TOS_FORMAL_TERMS_PROTECT = new Set([
  "強動能釋放", "動能釋放", "動能回流", "壓縮破位", "壓縮突破", "假突破", "流動性",
  "強動能", "釋放", "回流", "回調", "突破", "止損", "止盈", "止損點", "止損點位", "止盈點", "保本", "平價保護",
  "支撐", "壓力", "多頭", "空頭", "牛市", "熊市", "趨勢", "均線", "影線", "長影線",
  "結構", "結構破壞", "破結構", "樞軸", "樞軸線", "失衡區", "訂單塊", "訂單流",
  "斐波那契", "黃金分割", "釘形", "吞噬", "包覆", "風險回報比", "盈虧比",
  "亞盤", "倫敦盤", "紐約盤", "獵殺時段",
  "開倉", "平倉", "持倉", "進場", "離場", "點差",
  "EMA50", "EMA20", "EMA21", "200SMA", "SMA", "FVG", "OB", "OTE", "BOS", "BE", "SL", "TP"
]);

function tosClassifySubLearnPair(wrong, right) {
  const w = String(wrong || "").trim();
  const r = String(right || "").trim();
  if (!w || !r) return "ignore";
  if (/^\d+$/.test(w)) return "ignore";
  if (TOS_FORMAL_TERMS_PROTECT.has(w) || TOS_FORMAL_TERMS_PROTECT.has(w.toUpperCase())) return "ignore";
  if (w.length <= 1) return "context";
  // 若 wrong 是某個正式術語的子字串且長度 <= 2，謹慎建議走 context
  if (w.length === 2) {
    for (const ft of TOS_FORMAL_TERMS_PROTECT) {
      if (/^[\u4e00-\u9fff]+$/.test(w) && ft.includes(w)) return "context";
    }
  }
  return "safe";
}

function tosExtractSubDiffPair(oldTxt, newTxt) {
  const a = String(oldTxt || "").replace(/\r?\n/g, " ");
  const b = String(newTxt || "").replace(/\r?\n/g, " ");
  if (a === b) return null;
  let p = 0;
  const maxP = Math.min(a.length, b.length);
  while (p < maxP && a[p] === b[p]) p++;
  let s = 0;
  const maxS = Math.min(a.length - p, b.length - p);
  while (s < maxS && a[a.length - 1 - s] === b[b.length - 1 - s]) s++;
  const wrong = a.slice(p, a.length - s).trim();
  const right = b.slice(p, b.length - s).trim();
  if (!wrong || !right || wrong === right) return null;
  if (wrong.length > 16 || right.length > 24) return null;
  if (/^[A-Za-z0-9_]+$/.test(wrong) && wrong.length < 2) return null;
  if (a.length > 10 && wrong.length / a.length > 0.75) return null;
  return { wrong, right };
}

async function tosSaveSrtGlossaryEntry(app, kind, entry, scope = "allen") {
  const adapter = app?.vault?.adapter;
  if (!adapter) return { ok: false, err: "無法存取 Vault 檔案系統" };
  const meta = getSrtGlossaryScopeMeta(scope);
  let doc = {
    _說明: `Trading Vault [${meta.label}] 專屬字幕校正字庫。safe=無歧義可安全直替；context=需依前後文語境判斷；synonyms=快搜同義詞。`,
    version: "1.0.0",
    scope: meta.scope,
    safe: [],
    context: [],
    synonyms: []
  };
  try {
    if (await adapter.exists(meta.path)) {
      const parsed = JSON.parse(String(await adapter.read(meta.path)));
      if (parsed && typeof parsed === "object") doc = parsed;
    }
    if (!Array.isArray(doc.safe)) doc.safe = [];
    if (!Array.isArray(doc.context)) doc.context = [];
    if (!Array.isArray(doc.synonyms)) doc.synonyms = [];

    const bucket = kind === "context" ? doc.context : doc.safe;
    const otherBucket = kind === "context" ? doc.safe : doc.context;
    const otherIdx = otherBucket.findIndex((r) => String(r?.wrong || "") === entry.wrong);
    if (otherIdx !== -1) otherBucket.splice(otherIdx, 1);

    const existIdx = bucket.findIndex((r) => String(r?.wrong || "") === entry.wrong);
    let action = "added";
    if (existIdx !== -1) {
      bucket[existIdx].right = entry.right;
      action = "updated";
    } else if (kind === "context") {
      bucket.push({ wrong: entry.wrong, right: entry.right, hint: entry.hint || "快修手動標註（需依語境判斷）" });
    } else {
      bucket.push({ wrong: entry.wrong, right: entry.right, note: entry.note || "快修邊改邊學" });
    }
    await adapter.write(meta.path, JSON.stringify(doc, null, 2));
    delete SRT_GLOSSARY_CACHE[meta.scope];
    return { ok: true, action, scopeLabel: meta.label, scopePath: meta.path };
  } catch (e) {
    return { ok: false, err: String(e?.message || e) };
  }
}

async function tosRemoveSrtGlossaryEntry(app, kind, wrong, right, scope = "allen") {
  const adapter = app?.vault?.adapter;
  if (!adapter) return { ok: false, err: "無法存取 Vault 檔案系統" };
  const meta = getSrtGlossaryScopeMeta(scope);
  const pathsToTry = [meta.path, SRT_GLOSSARY_COMMON_PATH];
  try {
    for (const targetPath of pathsToTry) {
      if (!(await adapter.exists(targetPath))) continue;
      const doc = JSON.parse(String(await adapter.read(targetPath)));
      const bucket = kind === "context" ? doc.context : doc.safe;
      if (!Array.isArray(bucket)) continue;
      const next = bucket.filter((r) => !(String(r?.wrong || "") === wrong && String(r?.right || "") === right));
      if (next.length !== bucket.length) {
        if (kind === "context") doc.context = next;
        else doc.safe = next;
        await adapter.write(targetPath, JSON.stringify(doc, null, 2));
        SRT_GLOSSARY_CACHE = {};
        return { ok: true, targetPath };
      }
    }
    return { ok: false, err: "未找到該規則" };
  } catch (e) {
    return { ok: false, err: String(e?.message || e) };
  }
}

class SrtGlossaryApplyModal extends _obsSub.Modal {
  constructor(app, editorView, glossary) {
    super(app);
    this.editorView = editorView;
    this.glossary = glossary || { safe: [], context: [] };
    this.matches = [];
    this.selected = new Set();
    this._scan();
  }

  _scan() {
    const items = this.editorView.items || [];
    const rules = [];
    for (const r of (this.glossary.safe || [])) {
      const w = String(r?.wrong || "").trim();
      const right = String(r?.right || "").trim();
      if (w && right && w !== right) rules.push({ kind: "safe", wrong: w, right, meta: r.note || "安全直替" });
    }
    for (const r of (this.glossary.context || [])) {
      const w = String(r?.wrong || "").trim();
      const right = String(r?.right || "").trim();
      if (w && right && w !== right) rules.push({ kind: "context", wrong: w, right, meta: r.hint || "需依語境判斷" });
    }
    rules.sort((a, b) => b.wrong.length - a.wrong.length);

    let uid = 0;
    for (let i = 0; i < items.length; i++) {
      const text = String(items[i].text || "");
      if (!text) continue;
      for (const rule of rules) {
        const rx = tosBuildExactRx(rule.wrong, false);
        if (!rx.exec(text)) continue;
        const cntRx = tosBuildExactRx(rule.wrong, true);
        const countInRow = (text.match(cntRx) || []).length;
        const id = uid++;
        this.matches.push({
          id,
          rowIdx: i,
          startSec: items[i].startSec,
          kind: rule.kind,
          wrong: rule.wrong,
          right: rule.right,
          meta: rule.meta,
          text,
          countInRow
        });
        if (rule.kind === "safe") this.selected.add(id);
      }
    }
  }

  onOpen() {
    this.modalEl.addClass("tos-glossary-modal");
    const _scLbl = this.glossary?.scopeLabel || getSrtGlossaryScopeMeta(detectSrtGlossaryScope(this.editorView)).label;
    this.titleEl.setText(`🧹 套用字庫預覽 [${_scLbl} + 共通]（可拖曳標題列）`);
    this._setupModalDrag();
    this.renderBody();
  }

  _setupModalDrag() {
    const header = this.modalEl?.querySelector(".modal-header") || this.titleEl?.parentElement;
    if (!header || !this.modalEl) return;
    header.classList.add("tos-drag-handle");
    this._onDragMouseDown = (ev) => {
      if (ev.button !== 0 || ev.target?.closest?.(".modal-close-button, button, input")) return;
      ev.preventDefault();
      const rect = this.modalEl.getBoundingClientRect();
      this.modalEl.style.position = "fixed";
      this.modalEl.style.margin = "0";
      this.modalEl.style.transform = "none";
      this.modalEl.style.left = `${rect.left}px`;
      this.modalEl.style.top = `${rect.top}px`;
      const startX = ev.clientX;
      const startY = ev.clientY;
      const origLeft = rect.left;
      const origTop = rect.top;
      const onMove = (mv) => {
        const nextLeft = Math.max(8, Math.min(window.innerWidth - rect.width - 8, origLeft + (mv.clientX - startX)));
        const nextTop = Math.max(8, Math.min(window.innerHeight - 60, origTop + (mv.clientY - startY)));
        this.modalEl.style.left = `${nextLeft}px`;
        this.modalEl.style.top = `${nextTop}px`;
      };
      const onUp = () => {
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseup", onUp);
      };
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);
    };
    header.addEventListener("mousedown", this._onDragMouseDown);
  }

  onClose() {
    const header = this.modalEl?.querySelector(".modal-header") || this.titleEl?.parentElement;
    if (header && this._onDragMouseDown) {
      header.removeEventListener("mousedown", this._onDragMouseDown);
    }
    this.contentEl.empty();
  }

  renderBody() {
    const { contentEl } = this;
    contentEl.empty();
    if (!this.matches.length) {
      contentEl.createDiv({ cls: "tos-sub-empty", text: "目前影片字幕未命中任何字庫待修項目，非常乾淨！" });
      const foot = contentEl.createDiv({ cls: "tos-glossary-foot" });
      foot.createEl("button", { text: "關閉" }).onclick = () => this.close();
      return;
    }

    const safeCount = this.matches.filter((m) => m.kind === "safe").length;
    const ctxCount = this.matches.length - safeCount;

    const head = contentEl.createDiv({ cls: "tos-glossary-head" });
    head.createDiv({
      cls: "tos-glossary-summary",
      text: `共掃描命中 ${this.matches.length} 處規則（安全 ${safeCount}・語境 ${ctxCount}）｜已勾選項目套用後支援「↩ 復原」`
    });
    const quick = head.createDiv({ cls: "tos-glossary-quick" });
    const updateApplyBtn = () => {
      if (this.applyBtn) {
        const n = this.selected.size;
        this.applyBtn.textContent = `套用並儲存 (${n} 處)`;
        this.applyBtn.disabled = n === 0;
      }
    };
    const syncCheckboxes = () => {
      list.querySelectorAll("input[type='checkbox']").forEach((cb) => {
        cb.checked = this.selected.has(Number(cb.dataset.mid));
      });
      updateApplyBtn();
    };
    quick.createEl("button", { text: "全選安全" }).onclick = () => {
      this.selected.clear();
      this.matches.forEach((m) => { if (m.kind === "safe") this.selected.add(m.id); });
      syncCheckboxes();
    };
    quick.createEl("button", { text: "全選" }).onclick = () => {
      this.matches.forEach((m) => this.selected.add(m.id));
      syncCheckboxes();
    };
    quick.createEl("button", { text: "全取消" }).onclick = () => {
      this.selected.clear();
      syncCheckboxes();
    };

    const list = contentEl.createDiv({ cls: "tos-glossary-list" });
    for (const m of this.matches) {
      const row = list.createDiv({ cls: `tos-glossary-row ${m.kind === "context" ? "is-context" : "is-safe"}` });
      const cb = row.createEl("input", { type: "checkbox" });
      cb.dataset.mid = String(m.id);
      cb.checked = this.selected.has(m.id);
      cb.onchange = () => {
        if (cb.checked) this.selected.add(m.id);
        else this.selected.delete(m.id);
        updateApplyBtn();
      };

      const body = row.createDiv({ cls: "tos-glossary-row-body" });
      const meta = body.createDiv({ cls: "tos-glossary-row-meta" });
      meta.createSpan({ text: `#${m.rowIdx + 1}`, cls: "tos-glossary-summary" });
      const tsBtn = meta.createEl("button", { text: tosFmtMmSs(m.startSec), cls: "tos-glossary-ts" });
      tsBtn.title = "點擊跳轉影片核對語境";
      tsBtn.onclick = () => {
        if (this.editorView.videoEl) {
          this.editorView.videoEl.currentTime = m.startSec;
        }
        this.editorView.scrollToRow?.(m.rowIdx, false);
      };
      meta.createSpan({
        text: m.kind === "safe" ? "安全直替" : "需語境確認",
        cls: `tos-glossary-kind ${m.kind === "safe" ? "is-safe" : "is-context"}`
      });
      if (m.countInRow > 1) meta.createSpan({ text: `本句 ×${m.countInRow}`, cls: "tos-glossary-summary" });
      if (m.kind === "context") meta.createSpan({ text: `⚠ ${m.meta}`, cls: "tos-glossary-hint" });
      const delRuleBtn = meta.createEl("button", { text: "🗑️ 刪規則", cls: "tos-glossary-del-rule" });
      delRuleBtn.title = `從 System/srt-glossary.json 永久移除「${m.wrong} → ${m.right}」規則（不影響影片字幕）`;
      delRuleBtn.onclick = async () => {
        const _sc = this.glossary?.scope || detectSrtGlossaryScope(this.editorView);
        const res = await tosRemoveSrtGlossaryEntry(this.app, m.kind, m.wrong, m.right, _sc);
        if (res.ok) {
          this.glossary = await loadSrtGlossary(this.app, true, _sc);
          this.matches = [];
          this.selected.clear();
          this._scan();
          this.renderBody();
          new _obsSub.Notice(`🗑️ 已從字庫刪除誤入規則：「${m.wrong} → ${m.right}」`);
        } else {
          new _obsSub.Notice(`❌ 刪除失敗：${res.err}`);
        }
      };

      const diffEl = body.createDiv({ cls: "tos-glossary-diff" });
      const flat = m.text.replace(/\r?\n/g, " ");
      const rx = tosBuildExactRx(m.wrong, false);
      const hit = rx.exec(flat);
      if (hit) {
        const s = Math.max(0, hit.index - 18);
        const e = Math.min(flat.length, hit.index + m.wrong.length + 18);
        if (s > 0) diffEl.appendText("…");
        diffEl.appendText(flat.slice(s, hit.index));
        diffEl.createSpan({ cls: "is-old", text: m.wrong });
        diffEl.appendText(" → ");
        diffEl.createSpan({ cls: "is-new", text: m.right });
        diffEl.appendText(flat.slice(hit.index + m.wrong.length, e));
        if (e < flat.length) diffEl.appendText("…");
      } else {
        diffEl.setText(flat);
      }
    }

    const foot = contentEl.createDiv({ cls: "tos-glossary-foot" });
    foot.createEl("button", { text: "取消" }).onclick = () => this.close();
    this.applyBtn = foot.createEl("button", { cls: "mod-cta", text: `套用並儲存 (${this.selected.size} 處)` });
    this.applyBtn.disabled = this.selected.size === 0;
    this.applyBtn.onclick = () => { void this._applySelected(); };
  }

  async _applySelected() {
    const picked = this.matches.filter((m) => this.selected.has(m.id));
    if (!picked.length) return;
    this.editorView.pushUndo();
    const touchedRows = new Set();
    for (const m of picked) {
      const item = this.editorView.items[m.rowIdx];
      if (!item) continue;
      const rx = tosBuildExactRx(m.wrong, true);
      const next = String(item.text || "").replace(rx, () => m.right);
      if (next !== item.text) {
        item.text = next;
        touchedRows.add(m.rowIdx);
      }
    }
    if (touchedRows.size > 0) {
      this.editorView.dirty = true;
      this.editorView._updateSaveBtn();
      this.editorView.refreshVisibleRows?.();
      if (this.editorView.activeIdx >= 0) this.editorView._updateOverlayText(this.editorView.activeIdx);
      await this.editorView.saveChanges();
      new _obsSub.Notice(`🧹 已套用並儲存 ${picked.length} 處字庫規則（影響 ${touchedRows.size} 句，可點 ↩ 復原）`);
    } else {
      new _obsSub.Notice("內容無變化");
    }
    this.close();
  }
}

class TosSubtitleEditorView extends _obsSub.ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.items = [];
    this.vaultSrtFile = null;
    this.gdriveSrtPath = null;
    this.videoEl = null;
    this.videoName = "";
    this.dirty = false;
    this.autoFollow = true;
    this.activeIdx = -1;
    this.editingIdx = -1;
    this.rowEls = [];
    this.renderedRowMap = new Map();
    this.listEl = null;
    this.topSpacerEl = null;
    this.rowsHostEl = null;
    this.bottomSpacerEl = null;
    this._visRange = { start: -1, end: -1 };
    this._scrollRaf = 0;
    this.undoStack = [];
    this._searchMatches = [];
    this._searchCursor = -1;
    this._ignoredLearnPairs = new Set();
    this._pendingLearn = null;
    this.learnBarEl = null;
    this.overlayEl = null;
    this.showOverlay = localStorage.getItem("tos_sub_overlay") !== "false";
    this.panelFontSize = Number(localStorage.getItem("tos_sub_panel_fs") || 14);
    this.overlayFontSize = Number(localStorage.getItem("tos_sub_overlay_fs") || 18);
    this._onTimeUpdate = this._handleTimeUpdate.bind(this);
    this._syncTimer = null;
  }
  getViewType() { return VIEW_TYPE_SUBTITLE_EDITOR; }
  getDisplayText() { return this.videoName ? `字幕快修：${this.videoName}` : "字幕快修面板"; }
  getIcon() { return "captions"; }

  async onOpen() {
    this.registerDomEvent(this.contentEl, "keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        void this.saveChanges();
      }
    });
    await this.detectAndLoad();
  }

  onClose() {
    if (this._syncTimer) { clearInterval(this._syncTimer); this._syncTimer = null; }
    if (this._scrollRaf) { cancelAnimationFrame(this._scrollRaf); this._scrollRaf = 0; }
    this._removeOverlay();
    if (this.videoEl) {
      this.videoEl.removeEventListener("timeupdate", this._onTimeUpdate);
      this.videoEl.removeEventListener("seeked", this._onTimeUpdate);
      this.videoEl = null;
    }
  }

  _findVideosDeep(rootNode, acc = []) {
    if (!rootNode || !rootNode.querySelectorAll) return acc;
    for (const v of rootNode.querySelectorAll("video")) acc.push(v);
    if (acc.length > 0) return acc;
    // 僅在找不到直接 <video> 時，才針對可能含 Shadow DOM 的容器搜尋，避免掃描整個 Obsidian 數萬節點
    const candidates = rootNode.querySelectorAll("webview, iframe, [class*='media'], [class*='player'], [class*='video']");
    for (const el of candidates) {
      if (el.shadowRoot) this._findVideosDeep(el.shadowRoot, acc);
    }
    return acc;
  }

  _bindVideoElement(v) {
    if (this.videoEl === v && v && v.isConnected) return;
    if (this.videoEl) {
      this.videoEl.removeEventListener("timeupdate", this._onTimeUpdate);
      this.videoEl.removeEventListener("seeked", this._onTimeUpdate);
    }
    this.videoEl = v || null;
    if (this.videoEl) {
      this.videoEl.addEventListener("timeupdate", this._onTimeUpdate);
      this.videoEl.addEventListener("seeked", this._onTimeUpdate);
    }
  }

  _rebindVideoIfNeeded() {
    if (this.videoEl && this.videoEl.isConnected) {
      if (this.showOverlay && (!this.overlayEl || !this.overlayEl.isConnected)) {
        this._ensureOverlay();
        if (this.activeIdx >= 0) this._updateOverlayText(this.activeIdx);
      }
      return true;
    }
    const ctx = this._findActiveMediaContext();
    if (ctx.videoEl && ctx.videoEl.isConnected) {
      this._bindVideoElement(ctx.videoEl);
      this._ensureOverlay();
      this._handleTimeUpdate(true);
      return true;
    }
    return false;
  }
  _findActiveMediaContext() {
    // 0. 若有開啟中的 SVG 跳轉影片視窗 (VideoJumpModal)，最優先綁定它
    const jumpVid = document.querySelector(".tos-video-jump-player");
    if (jumpVid && (jumpVid.dataset?.tosVideoPath || jumpVid.currentSrc || jumpVid.src)) {
      return {
        videoEl: jumpVid,
        src: jumpVid.dataset?.tosVideoPath || jumpVid.currentSrc || jumpVid.src || ""
      };
    }
    // 1. 從 Obsidian Workspace 找出開啟中的影片葉片 (Media Extended / mp4)
    let targetLeaf = null;
    let leafUrl = "";
    this.app.workspace.iterateAllLeaves((leaf) => {
      const vs = leaf.getViewState?.();
      const st = vs?.state || {};
      const cand = st.url || st.src || st.file || "";
      if (typeof cand === "string" && /\.mp4/i.test(cand)) {
        targetLeaf = leaf;
        leafUrl = cand;
      } else if (vs?.type && /media/i.test(vs.type) && !targetLeaf) {
        targetLeaf = leaf;
        leafUrl = cand;
      }
    });
    // 2. 在目標葉片內 (含 Shadow DOM) 尋找 <video>，找不到再掃全文件
    let videos = targetLeaf?.view?.containerEl ? this._findVideosDeep(targetLeaf.view.containerEl) : [];
    if (!videos.length) videos = this._findVideosDeep(document);
    const playing = videos.find((v) => !v.paused && (v.currentSrc || v.src));
    const videoEl = playing || videos.find((v) => v.currentSrc || v.src) || videos[0] || null;
    let src = leafUrl || videoEl?.currentSrc || videoEl?.src || "";
    if (!src && targetLeaf?.getDisplayText) {
      const dt = targetLeaf.getDisplayText();
      if (/\.mp4$/i.test(dt)) src = dt;
    }
    return { videoEl, src };
  }

  async _resolveSrtForVideoSrc(src) {
    if (!src) return { vaultFile: null, gdrivePath: null, title: "" };
    let normalizedSrc = String(src);
    if (/^https?:\/\/127\.0\.0\.1:\d+\/video\?/.test(normalizedSrc)) {
      try {
        const u = new URL(normalizedSrc);
        const f = u.searchParams.get("file");
        if (f) normalizedSrc = f;
      } catch { }
    }
    let decodedSrc = "";
    try { decodedSrc = decodeURIComponent(normalizedSrc).toLowerCase(); } catch { decodedSrc = normalizedSrc.toLowerCase(); }
    const title = decodedSrc.split("/").pop()?.split("\\").pop()?.split("#")[0]?.replace(/\.[^.]+$/, "") || "未知影片";

    let gdrivePath = null;
    try {
      const fs = require("fs");
      let mp4Path = "";
      if (normalizedSrc.startsWith("file:///")) {
        mp4Path = decodeURIComponent(normalizedSrc.slice(8)).replace(/\//g, "\\");
      } else if (/^[a-zA-Z]:[\\/]/.test(normalizedSrc)) {
        mp4Path = normalizedSrc.replace(/\//g, "\\");
      }
      if (mp4Path) {
        const candSrt = mp4Path.replace(/\.[^.]+$/, ".srt");
        if (fs.existsSync(candSrt)) gdrivePath = candSrt;
      }
    } catch { }

    let vaultFile = null;
    const mlFiles = this.app.vault.getFiles().filter((f) => f.path.startsWith("System/media-lib/") && f.extension === "md");
    for (const mf of mlFiles) {
      const fm = this.app.metadataCache.getFileCache(mf)?.frontmatter;
      if (!fm || !fm.video) continue;
      let fmVid = "";
      try { fmVid = decodeURIComponent(String(fm.video)).toLowerCase(); } catch { fmVid = String(fm.video).toLowerCase(); }
      if (fmVid === decodedSrc || (title && fmVid.endsWith("/" + title + ".mp4"))) {
        const caps = Array.isArray(fm.captions) ? fm.captions : (fm.captions ? [fm.captions] : []);
        for (const c of caps) {
          const m = String(c).match(/\[\[([^#\]]+\.srt)/i);
          if (m) {
            const dest = this.app.metadataCache.getFirstLinkpathDest(m[1], mf.path);
            if (dest) { vaultFile = dest; break; }
          }
        }
        if (vaultFile) break;
      }
    }
    return { vaultFile, gdrivePath, title };
  }

  _removeOverlay() {
    if (this.overlayEl) {
      this.overlayEl.remove();
      this.overlayEl = null;
    }
  }
  _findLightDomHost(el) {
    let cur = el;
    while (cur) {
      const root = cur.getRootNode?.();
      if (root && root instanceof ShadowRoot && root.host) {
        cur = root.host;
      } else if (cur.classList?.contains("tos-video-jump-stage") || cur.classList?.contains("view-content") || cur.classList?.contains("workspace-leaf-content")) {
        return cur;
      } else {
        cur = cur.parentElement;
      }
    }
    return el.parentElement;
  }
  _ensureOverlay() {
    this._removeOverlay();
    if (!this.videoEl || !this.showOverlay) return;
    const host = this._findLightDomHost(this.videoEl);
    if (!host) return;
    const cs = window.getComputedStyle(host);
    if (cs.position === "static") host.style.position = "relative";
    const el = document.createElement("div");
    el.className = "tos-video-overlay-cap";

    let savedPos = null;
    try { savedPos = JSON.parse(localStorage.getItem("tos_sub_overlay_pos") || "null"); } catch { }
    const posCss = savedPos && typeof savedPos.leftPct === "number" && typeof savedPos.topPct === "number"
      ? `left:${savedPos.leftPct}%;top:${savedPos.topPct}%;transform:translate(-50%,-50%)`
      : "bottom:64px;left:50%;transform:translateX(-50%)";

    el.style.cssText = [
      "display:none",
      "position:absolute",
      posCss,
      "width:fit-content",
      "height:fit-content",
      "max-width:88%",
      "padding:6px 14px",
      "border-radius:6px",
      "background:rgba(0,0,0,0.8)",
      "color:#ffffff",
      "text-align:center",
      "z-index:9999",
      "cursor:grab",
      "line-height:1.45",
      "text-shadow:0 1px 3px rgba(0,0,0,0.95)",
      "box-shadow:0 2px 12px rgba(0,0,0,0.5)",
      "user-select:none"
    ].join(";");
    el.style.setProperty("font-size", `${this.overlayFontSize}px`, "important");
    el.title = "拖曳可自由移動（雙擊還原置中）；輕點即可暫停並改字";

    let dragged = false;
    el.onmousedown = (e) => {
      if (e.button !== 0 || el.dataset.editing === "1") return;
      e.preventDefault();
      e.stopPropagation();
      dragged = false;
      const startX = e.clientX, startY = e.clientY;
      const hostRect = host.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      const origCx = elRect.left + elRect.width / 2 - hostRect.left;
      const origCy = elRect.top + elRect.height / 2 - hostRect.top;
      el.style.cursor = "grabbing";

      const onMove = (mv) => {
        const dx = mv.clientX - startX;
        const dy = mv.clientY - startY;
        if (!dragged && Math.hypot(dx, dy) > 4) dragged = true;
        if (!dragged) return;
        const leftPct = Math.max(5, Math.min(95, ((origCx + dx) / hostRect.width) * 100));
        const topPct = Math.max(5, Math.min(95, ((origCy + dy) / hostRect.height) * 100));
        el.style.bottom = "auto";
        el.style.left = `${leftPct.toFixed(2)}%`;
        el.style.top = `${topPct.toFixed(2)}%`;
        el.style.transform = "translate(-50%,-50%)";
        localStorage.setItem("tos_sub_overlay_pos", JSON.stringify({ leftPct, topPct }));
      };
      const onUp = () => {
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseup", onUp);
        el.style.cursor = "grab";
      };
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);
    };

    el.ondblclick = (e) => {
      e.stopPropagation();
      localStorage.removeItem("tos_sub_overlay_pos");
      el.style.top = "auto";
      el.style.bottom = "64px";
      el.style.left = "50%";
      el.style.transform = "translateX(-50%)";
    };

    el.onclick = (e) => {
      e.stopPropagation();
      if (dragged || el.dataset.editing === "1") return;
      const idx = this.activeIdx;
      if (idx < 0 || idx >= this.items.length) return;
      if (this.videoEl && !this.videoEl.paused) this.videoEl.pause();
      el.dataset.editing = "1";
      el.textContent = "";

      const item = this.items[idx];
      const inp = document.createElement("input");
      inp.type = "text";
      inp.className = "tos-video-overlay-input";
      inp.style.setProperty("font-size", `${Math.max(14, this.overlayFontSize - 1)}px`, "important");
      inp.value = item.text.replace(/\n/g, " ");
      inp.onmousedown = (ev) => ev.stopPropagation();
      inp.onclick = (ev) => ev.stopPropagation();

      const finish = async (save) => {
        if (el.dataset.editing !== "1") return;
        el.dataset.editing = "0";
        if (save) {
          const prevText = item.text;
          this.pushUndo();
          if (inp.value.trim() !== "") item.text = inp.value;
          this.refreshVisibleRows();
          await this.saveChanges();
          if (item.text !== prevText) void this._maybeSuggestLearn(prevText, item.text, idx);
        }
        this._updateOverlayText(idx);
        if (this.videoEl) void this.videoEl.play();
      };

      inp.ondblclick = (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        void finish(true);
      };
      inp.onkeydown = (ev) => {
        ev.stopPropagation();
        if (ev.key === "Enter") { ev.preventDefault(); void finish(true); }
        else if (ev.key === "Escape") { ev.preventDefault(); void finish(false); }
      };
      el.appendChild(inp);
      inp.focus();
    };
    host.appendChild(el);
    this.overlayEl = el;
  }
  _updateOverlayText(idx) {
    if (!this.overlayEl || this.overlayEl.dataset.editing === '1') return;
    if (!this.showOverlay || idx < 0 || idx >= this.items.length) {
      this.overlayEl.style.display = "none";
      return;
    }
    this.overlayEl.textContent = this.items[idx].text;
    this.overlayEl.style.setProperty("font-size", `${this.overlayFontSize}px`, "important");
    this.overlayEl.style.display = "block";
  }
  async detectAndLoad() {
    this._removeOverlay();
    const ctx = this._findActiveMediaContext();
    this._bindVideoElement(ctx.videoEl);
    const src = ctx.src || "";
    const { vaultFile, gdrivePath, title } = await this._resolveSrtForVideoSrc(src);
    this.vaultSrtFile = vaultFile;
    this.gdriveSrtPath = gdrivePath;
    this.videoName = title;
    this.dirty = false;
    this.activeIdx = -1;
    this.editingIdx = -1;
    this.undoStack = [];
    this._searchMatches = [];
    this._searchCursor = -1;
    this._ignoredLearnPairs = new Set();
    this._pendingLearn = null;

    let raw = "";
    if (vaultFile) {
      raw = await this.app.vault.read(vaultFile);
    } else if (gdrivePath) {
      try { raw = require("fs").readFileSync(gdrivePath, "utf8"); } catch { }
    }
    this.items = raw ? tosParseSrt(raw) : [];
    if (this._syncTimer) { clearInterval(this._syncTimer); this._syncTimer = null; }
    // 不再開高頻 setInterval 輪詢；播放同步全由原生 video timeupdate / seeked 事件驅動，CPU 趨近 0%
    this.render();
    this.leaf?.updateHeader?.();
    this._ensureOverlay();
    if (this.videoEl) this._handleTimeUpdate(true);
  }

  _findSubtitleIdxAt(t) {
    const items = this.items;
    const n = items.length;
    if (!n) return -1;
    // 1. O(1) 鄰近快速路徑（正常播放 99.9% 一拍命中，且完全免疫局部重疊）
    if (this.activeIdx >= 0 && this.activeIdx < n) {
      const s0 = Math.max(0, this.activeIdx - 2);
      const e0 = Math.min(n - 1, this.activeIdx + 6);
      for (let i = s0; i <= e0; i++) {
        if (t >= items[i].startSec && t <= items[i].endSec + 0.3) return i;
      }
    }
    // 2. 二分定位起點並檢查前後鄰居
    let lo = 0;
    let hi = n - 1;
    let cand = 0;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (items[mid].startSec <= t) {
        cand = mid;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    const s1 = Math.max(0, cand - 4);
    const e1 = Math.min(n - 1, cand + 4);
    for (let i = s1; i <= e1; i++) {
      if (t >= items[i].startSec && t <= items[i].endSec + 0.3) return i;
    }
    return -1;
  }

  _handleTimeUpdate(force = false) {
    if (!this.items.length) return;
    if (!this.videoEl || !this.videoEl.isConnected) {
      if (!this._rebindVideoIfNeeded()) return;
    }
    const t = this.videoEl.currentTime;
    const found = this._findSubtitleIdxAt(t);
    if (force || found !== this.activeIdx) {
      this._updateOverlayText(found);
    }
    if (found !== -1 && (force || found !== this.activeIdx)) {
      const prevEl = this.renderedRowMap.get(this.activeIdx);
      if (prevEl) prevEl.classList.remove("is-active");
      this.activeIdx = found;
      const curEl = this.renderedRowMap.get(found);
      if (curEl) curEl.classList.add("is-active");
      const isEditingHere = this.editingIdx >= 0 && document.activeElement?.classList?.contains("tos-sub-input");
      if (this.autoFollow && !isEditingHere) {
        this.scrollToRow(found, false);
      }
    }
  }

  async saveChanges() {
    if (!this.items.length) return;
    const out = tosBuildSrt(this.items);
    let savedTargets = [];
    if (this.vaultSrtFile) {
      await this.app.vault.modify(this.vaultSrtFile, out);
      savedTargets.push("Vault");
    }
    if (this.gdriveSrtPath) {
      try {
        require("fs").writeFileSync(this.gdriveSrtPath, out, "utf8");
        savedTargets.push("G:\\");
      } catch (e) {
        console.warn("[TOS] write G:\\ srt failed:", e);
      }
    }
    this.dirty = false;
    this._updateSaveBtn();
    // 防止 Media Extended 因偵測 .srt 寫入而重建 <video> 節點導致監聽斷線失步
    window.setTimeout(() => {
      this._rebindVideoIfNeeded();
      if (this.videoEl) this._handleTimeUpdate(true);
    }, 180);
    window.setTimeout(() => {
      this._rebindVideoIfNeeded();
      if (this.videoEl) this._handleTimeUpdate(true);
    }, 700);
    new _obsSub.Notice(`✅ 已儲存並同步字幕（${savedTargets.join(" + ")}，共 ${this.items.length} 句）`);
  }

  pushUndo() {
    const snap = this.items.map((it) => ({ ...it }));
    this.undoStack.push(snap);
    if (this.undoStack.length > 50) this.undoStack.shift();
    this._updateUndoBtn();
  }

  undoLast() {
    if (!this.undoStack || !this.undoStack.length) {
      new _obsSub.Notice("沒有可回復的修改紀錄");
      return;
    }
    this.items = this.undoStack.pop();
    this.dirty = true;
    this.render();
    if (this.activeIdx >= 0 && this.activeIdx < this.items.length) {
      this._updateOverlayText(this.activeIdx);
    }
    new _obsSub.Notice(`↩ 已回復上一步（剩餘 ${this.undoStack.length} 步紀錄）`);
  }

  _updateUndoBtn() {
    if (this.undoBtnEl) {
      const n = this.undoStack ? this.undoStack.length : 0;
      this.undoBtnEl.textContent = n > 0 ? `↩ 復原(${n})` : "↩ 復原";
      this.undoBtnEl.disabled = n === 0;
    }
  }

  _updateSaveBtn() {
    if (this.saveBtnEl) {
      this.saveBtnEl.textContent = this.dirty ? "💾 儲存修改 *" : "💾 已同步";
      this.saveBtnEl.classList.toggle("mod-cta", this.dirty);
    }
  }

  async _openGlossaryModal() {
    if (!this.items.length) {
      new _obsSub.Notice("請先偵測並載入影片字幕");
      return;
    }
    const scope = detectSrtGlossaryScope(this);
    const g = await loadSrtGlossary(this.app, true, scope);
    new SrtGlossaryApplyModal(this.app, this, g).open();
  }

  async _maybeSuggestLearn(oldTxt, newTxt, rowIdx) {
    const pair = tosExtractSubDiffPair(oldTxt, newTxt);
    if (!pair) return;
    const key = `${pair.wrong}→${pair.right}`;
    if (this._ignoredLearnPairs?.has(key)) return;
    const g = await loadSrtGlossary(this.app, false, detectSrtGlossaryScope(this));
    const existsInGlossary = [...(g.safe || []), ...(g.context || [])].some(
      (r) => String(r?.wrong || "") === pair.wrong && String(r?.right || "") === pair.right
    );
    if (existsInGlossary) return;
    const rx = tosBuildExactRx(pair.wrong, false);
    const otherIdxs = [];
    for (let i = 0; i < this.items.length; i++) {
      if (i === rowIdx) continue;
      if (rx.test(String(this.items[i].text || ""))) otherIdxs.push(i);
    }
    this._pendingLearn = { ...pair, key, otherIdxs };
    this._renderLearnBar();
  }

  _renderLearnBar() {
    if (!this.learnBarEl) return;
    this.learnBarEl.empty();
    const p = this._pendingLearn;
    if (!p) {
      this.learnBarEl.style.display = "none";
      return;
    }
    const rec = tosClassifySubLearnPair(p.wrong, p.right);
    this.learnBarEl.style.display = "flex";
    const textEl = this.learnBarEl.createDiv({ cls: "tos-sub-learn-text" });
    textEl.appendText(rec === "ignore" ? "\u26A0\uFE0F 疑為正式術語：" : "\u{1F4A1} 偵測修改：");
    textEl.createSpan({ cls: "tos-sub-diff-old", text: p.wrong });
    textEl.appendText(" \u2192 ");
    textEl.createSpan({ cls: "tos-sub-diff-new", text: p.right });
    if (rec === "ignore") {
      textEl.createSpan({ cls: "tos-sub-learn-warn", text: "（建議忽略，勿入庫）" });
    }

    const actions = this.learnBarEl.createDiv({ cls: "tos-sub-learn-actions" });
    const addSafeBtn = actions.createEl("button", {
      cls: `tos-sub-learn-btn${rec === "safe" ? " is-primary" : ""}`,
      text: rec === "safe" ? "+ 通用字庫 · 推薦" : "+ 通用字庫"
    });
    addSafeBtn.title = "\u52A0\u5165 safe \u7121\u6B67\u7FA9\u5B57\u5EAB\uFF08\u5BEB\u56DE System/srt-glossary.json\uFF0C\u5FEB\u641C\u540C\u6B65\u751F\u6548\uFF09";
    const _curScopeMeta = getSrtGlossaryScopeMeta(detectSrtGlossaryScope(this));
    addSafeBtn.title = `寫入 [${_curScopeMeta.label}] 專屬字庫 (${_curScopeMeta.path})，絕不混入其他講師系統`;
    addSafeBtn.onclick = async () => {
      const res = await tosSaveSrtGlossaryEntry(this.app, "safe", { wrong: p.wrong, right: p.right }, _curScopeMeta.scope);
      if (res.ok) {
        new _obsSub.Notice(`✅ 已${res.action === "updated" ? "更新" : "加入"} [${_curScopeMeta.label}] 通用字庫：「${p.wrong}」→「${p.right}」`);
        this._pendingLearn = null;
        this._renderLearnBar();
      } else {
        new _obsSub.Notice(`\u274C \u5BEB\u5165\u5B57\u5EAB\u5931\u6557\uFF1A${res.err}`);
      }
    };
    const addCtxBtn = actions.createEl("button", {
      cls: `tos-sub-learn-btn${rec === "context" ? " is-primary" : ""}`,
      text: rec === "context" ? "+ 語境字庫 · 推薦" : "+ 語境字庫"
    });
    addCtxBtn.title = "加入 context 需依語境判斷的字庫（套用預覽時預設不勾選）";
    addCtxBtn.title = `寫入 [${_curScopeMeta.label}] 語境字庫 (${_curScopeMeta.path})，絕不混入其他講師系統`;
    addCtxBtn.onclick = async () => {
      const res = await tosSaveSrtGlossaryEntry(this.app, "context", { wrong: p.wrong, right: p.right }, _curScopeMeta.scope);
      if (res.ok) {
        new _obsSub.Notice(`✅ 已${res.action === "updated" ? "更新" : "加入"} [${_curScopeMeta.label}] 語境字庫：「${p.wrong}」→「${p.right}」`);
        this._pendingLearn = null;
        this._renderLearnBar();
      } else {
        new _obsSub.Notice(`❌ 寫入字庫失敗：${res.err}`);
      }
    };
    if (p.otherIdxs.length > 0) {
      const applyBtn = actions.createEl("button", { cls: "tos-sub-learn-btn", text: `本片套用 (${p.otherIdxs.length})` });
      applyBtn.title = `將本片其他 ${p.otherIdxs.length} 句的「${p.wrong}」一併改為「${p.right}」（可 ↩ 復原）`;
      applyBtn.onclick = () => {
        const rx = tosBuildExactRx(p.wrong, true);
        let cnt = 0;
        let pushed = false;
        for (const i of p.otherIdxs) {
          const item = this.items[i];
          if (!item) continue;
          const next = String(item.text || "").replace(rx, () => p.right);
          if (next !== item.text) {
            if (!pushed) { this.pushUndo(); pushed = true; }
            item.text = next;
            cnt++;
          }
        }
        if (cnt > 0) {
          this.dirty = true;
          this._updateSaveBtn();
          this.refreshVisibleRows();
          if (this.activeIdx >= 0) this._updateOverlayText(this.activeIdx);
          new _obsSub.Notice(`✨ 已同步替換本片其他 ${cnt} 句（可點 ↩ 復原，確認後按 Ctrl+S 儲存）`);
        }
        p.otherIdxs = [];
        this._renderLearnBar();
      };
    }
    const ignoreBtn = actions.createEl("button", {
      cls: `tos-sub-learn-btn${rec === "ignore" ? " is-primary" : ""}`,
      text: rec === "ignore" ? "忽略 · 推薦" : "忽略"
    });
    ignoreBtn.onclick = () => {
      this._ignoredLearnPairs.add(p.key);
      this._pendingLearn = null;
      this._renderLearnBar();
    };
  }

  render() {
    const root = this.contentEl;
    root.empty();
    root.addClass("tos-sub-root");

    // 頂部工具列
    const topbar = root.createDiv({ cls: "tos-sub-topbar" });
    const titleRow = topbar.createDiv({ cls: "tos-sub-title-row" });
    titleRow.createSpan({ text: this.videoName ? `🎬 ${this.videoName}` : "⚠️ 未偵測到播放中的影片", cls: "tos-sub-title" });

    const btnGroup = titleRow.createDiv({ cls: "tos-sub-btns" });
    const detectBtn = btnGroup.createEl("button", { text: "🔄 偵測影片" });
    detectBtn.onclick = () => void this.detectAndLoad();

    const followBtn = btnGroup.createEl("button", { text: this.autoFollow ? "🔒 跟隨中" : "🔓 自由捲動" });
    followBtn.onclick = () => {
      this.autoFollow = !this.autoFollow;
      followBtn.textContent = this.autoFollow ? "🔒 跟隨中" : "🔓 自由捲動";
    };

    const panelSel = btnGroup.createEl("select", { cls: "tos-sub-font-sel" });
    panelSel.title = "右側面板字級";
    for (const [sz, lbl] of [[12, "面板 12px"], [14, "面板 14px"], [16, "面板 16px"], [18, "面板 18px"], [21, "面板 21px"]]) {
      const opt = panelSel.createEl("option", { value: String(sz), text: lbl });
      if (sz === this.panelFontSize) opt.selected = true;
    }
    panelSel.onchange = () => {
      this.panelFontSize = Number(panelSel.value) || 14;
      localStorage.setItem("tos_sub_panel_fs", String(this.panelFontSize));
      this.contentEl.style.setProperty("--tos-sub-fs", `${this.panelFontSize}px`);
    };

    const ovSel = btnGroup.createEl("select", { cls: "tos-sub-font-sel" });
    ovSel.title = "影片畫面浮動字幕字級";
    for (const [sz, lbl] of [[14, "畫面 14px"], [16, "畫面 16px"], [18, "畫面 18px"], [21, "畫面 21px"], [24, "畫面 24px"], [28, "畫面 28px"]]) {
      const opt = ovSel.createEl("option", { value: String(sz), text: lbl });
      if (sz === this.overlayFontSize) opt.selected = true;
    }
    ovSel.onchange = () => {
      this.overlayFontSize = Number(ovSel.value) || 18;
      localStorage.setItem("tos_sub_overlay_fs", String(this.overlayFontSize));
      if (this.overlayEl) this.overlayEl.style.setProperty("font-size", `${this.overlayFontSize}px`, "important");
    };
    this.contentEl.style.setProperty("--tos-sub-fs", `${this.panelFontSize}px`);
    this.undoBtnEl = btnGroup.createEl("button", { text: "↩ 復原" });
    this._updateUndoBtn();
    this.undoBtnEl.onclick = () => this.undoLast();
    const glossBtn = btnGroup.createEl("button", { text: "🧹 套用字庫" });
    glossBtn.title = "掃描本片命中 System/srt-glossary.json 的錯字，勾選預覽後批次修正";
    glossBtn.disabled = !this.items.length;
    glossBtn.onclick = () => void this._openGlossaryModal();
    const ovBtn = btnGroup.createEl("button", { text: this.showOverlay ? "📺 畫面字幕:開" : "📺 畫面字幕:關" });
    ovBtn.onclick = () => {
      this.showOverlay = !this.showOverlay;
      localStorage.setItem("tos_sub_overlay", String(this.showOverlay));
      ovBtn.textContent = this.showOverlay ? "📺 畫面字幕:開" : "📺 畫面字幕:關";
      this._ensureOverlay();
      if (this.activeIdx >= 0) this._updateOverlayText(this.activeIdx);
    };
    this.saveBtnEl = btnGroup.createEl("button", { text: "💾 已同步" });
    this._updateSaveBtn();
    this.saveBtnEl.onclick = () => void this.saveChanges();

    // 批次搜尋跳轉與取代列
    if (this.items.length) {
      const findRow = topbar.createDiv({ cls: "tos-sub-find-row" });
      const findIn = findRow.createEl("input", { type: "text", placeholder: "搜尋關鍵字 / 錯字..." });
      const matchCntEl = findRow.createSpan({ cls: "tos-sub-match-cnt", text: "" });
      const prevBtn = findRow.createEl("button", { text: "⬆", title: "跳至上一筆" });
      const nextBtn = findRow.createEl("button", { text: "⬇", title: "跳至下一筆（並同步影片）" });
      const replIn = findRow.createEl("input", { type: "text", placeholder: "替換為..." });
      const replBtn = findRow.createEl("button", { text: "全部取代" });

      const buildExactRx = tosBuildExactRx;

      const jumpMatch = (dir) => {
        const q = findIn.value.trim();
        if (!q) {
          matchCntEl.textContent = "";
          return;
        }
        const rx = buildExactRx(q, false);
        const matches = [];
        for (let i = 0; i < this.items.length; i++) {
          if (rx.test(this.items[i].text)) matches.push(i);
        }
        if (!matches.length) {
          matchCntEl.textContent = "0/0";
          new _obsSub.Notice(`未找到「${q}」`);
          return;
        }
        if (this._lastSearchQ !== q) {
          this._lastSearchQ = q;
          this._searchCursor = dir >= 0 ? 0 : matches.length - 1;
        } else {
          this._searchCursor = (this._searchCursor + dir + matches.length) % matches.length;
        }
        const targetIdx = matches[this._searchCursor];
        matchCntEl.textContent = `${this._searchCursor + 1}/${matches.length}`;

        const prevEl = this.renderedRowMap.get(this.activeIdx);
        if (prevEl) prevEl.classList.remove("is-active");
        this.activeIdx = targetIdx;
        this.scrollToRow(targetIdx, false);
        if (this.videoEl) {
          this.videoEl.currentTime = this.items[targetIdx].startSec;
        }
        this._updateOverlayText(targetIdx);
      };

      prevBtn.onclick = () => jumpMatch(-1);
      nextBtn.onclick = () => jumpMatch(1);
      findIn.oninput = () => { this._lastSearchQ = ""; matchCntEl.textContent = ""; };
      findIn.onkeydown = (ev) => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          jumpMatch(ev.shiftKey ? -1 : 1);
        }
      };

      replBtn.onclick = () => {
        const q = findIn.value;
        const r = replIn.value;
        if (!q) return;
        const rxTest = buildExactRx(q, false);
        const rxRep = buildExactRx(q, true);
        let cnt = 0;
        let pushed = false;
        for (let i = 0; i < this.items.length; i++) {
          if (rxTest.test(this.items[i].text)) {
            if (!pushed) { this.pushUndo(); pushed = true; }
            this.items[i].text = this.items[i].text.replace(rxRep, () => r);
            cnt++;
          }
        }
        if (cnt > 0) {
          this.dirty = true;
          this._updateSaveBtn();
          this.refreshVisibleRows();
          if (this.activeIdx >= 0) this._updateOverlayText(this.activeIdx);
          new _obsSub.Notice(`🔍 已替換 ${cnt} 句中的「${q}」，請按 Ctrl+S 儲存`);
        } else {
          new _obsSub.Notice(`未找到「${q}」`);
        }
      };
    }

    // 邊改邊學 Diff 提示條（偵測手動改字後動態現身，平時隱藏零干擾）
    this.learnBarEl = topbar.createDiv({ cls: "tos-sub-learn-bar" });
    this._renderLearnBar();

    if (!this.items.length) {
      const empty = root.createDiv({ cls: "tos-sub-empty" });
      empty.setText("請先打開任一課程影片分頁，再點擊上方「🔄 偵測影片」。");
      return;
    }

    const listEl = root.createDiv({ cls: "tos-sub-list" });
    this.listEl = listEl;
    this.rowEls = [];
    this.renderedRowMap = new Map();
    this._visRange = { start: -1, end: -1 };
    this.topSpacerEl = listEl.createDiv({ cls: "tos-sub-spacer" });
    this.rowsHostEl = listEl.createDiv({ cls: "tos-sub-rows-host" });
    this.bottomSpacerEl = listEl.createDiv({ cls: "tos-sub-spacer" });

    listEl.addEventListener("scroll", () => {
      if (this._ignoreScrollUntil && performance.now() < this._ignoreScrollUntil) return;
      if (this._scrollRaf) return;
      this._scrollRaf = requestAnimationFrame(() => {
        this._scrollRaf = 0;
        if (this._ignoreScrollUntil && performance.now() < this._ignoreScrollUntil) return;
        this._renderVisibleRows(false);
      });
    }, { passive: true });

    this._renderVisibleRows(true);
  }

  _estRowHeight() {
    return Math.max(46, Math.round(this.panelFontSize * 3.1));
  }

  scrollToRow(idx, autoEdit = false) {
    if (!this.listEl || idx < 0 || idx >= this.items.length) return;
    const rowH = this._estRowHeight();
    const viewH = this.listEl.clientHeight || 480;
    const centerOff = Math.floor(viewH * 0.42);
    this._ignoreScrollUntil = performance.now() + 100;

    if (!this.renderedRowMap.has(idx)) {
      this.listEl.scrollTop = Math.max(0, idx * rowH - centerOff);
      this._renderVisibleRows(true, idx);
    }
    if (autoEdit) {
      this.editingIdx = idx;
      this._renderVisibleRows(true, idx);
    }
    const curEl = this.renderedRowMap.get(idx);
    if (curEl) {
      curEl.classList.add("is-active");
      const lr = this.listEl.getBoundingClientRect();
      const cr = curEl.getBoundingClientRect();
      const relTop = cr.top - lr.top;
      // 僅當該句超出可視區或離中央過遠時才平滑修正，避免每一句都觸發 spacer 重算而亂跳
      if (relTop < 28 || relTop > viewH - 56 || Math.abs(relTop - centerOff) > viewH * 0.28) {
        this._ignoreScrollUntil = performance.now() + 100;
        this.listEl.scrollTop = Math.max(0, this.listEl.scrollTop + (relTop - centerOff));
      }
      if (autoEdit) {
        const ta = curEl.querySelector("textarea");
        if (ta) ta.focus();
      }
    }
  }

  refreshVisibleRows() {
    this._renderVisibleRows(true);
  }

  _createRowEl(idx) {
    const it = this.items[idx];
    const row = document.createElement("div");
    row.className = `tos-sub-row${idx === this.activeIdx ? " is-active" : ""}${idx === this.editingIdx ? " is-editing" : ""}`;
    row.dataset.idx = String(idx);

    const tsBtn = document.createElement("button");
    tsBtn.className = "tos-sub-ts";
    tsBtn.textContent = tosFmtMmSs(it.startSec);
    tsBtn.title = "點擊跳轉影片至此句";
    tsBtn.onclick = () => {
      tsBtn.blur();
      this._rebindVideoIfNeeded();
      if (this.videoEl) {
        this.videoEl.currentTime = it.startSec;
        void this.videoEl.play();
        this._handleTimeUpdate(true);
      }
    };
    row.appendChild(tsBtn);

    const body = document.createElement("div");
    body.className = "tos-sub-body";
    row.appendChild(body);

    if (idx !== this.editingIdx) {
      // 超輕量純文字檢視態（0 個 <textarea>、0 個隱藏按鈕）
      const txtEl = document.createElement("div");
      txtEl.className = "tos-sub-text";
      txtEl.textContent = it.text || "（空白句，點擊編輯）";
      txtEl.title = "點擊即可原地編輯與微調時間";
      txtEl.onclick = () => {
        this.editingIdx = idx;
        this._renderVisibleRows(true);
        const ta = this.renderedRowMap.get(idx)?.querySelector("textarea");
        if (ta) {
          ta.focus();
          ta.setSelectionRange(ta.value.length, ta.value.length);
        }
      };
      body.appendChild(txtEl);
      return row;
    }

    // 僅為當前正在編輯的 1 句掛載 <textarea> 與工具列
    const ta = document.createElement("textarea");
    ta.className = "tos-sub-input";
    ta.value = it.text;
    ta.rows = Math.max(1, it.text.split("\n").length);
    let focusUndoPushed = false;
    let focusOrigText = it.text;
    ta.onfocus = () => {
      focusUndoPushed = false;
      focusOrigText = it.text;
    };
    ta.onblur = () => {
      const prev = focusOrigText;
      const cur = it.text;
      if (cur !== prev) {
        focusOrigText = cur;
        void this._maybeSuggestLearn(prev, cur, idx);
      }
      if (this.editingIdx === idx) {
        this.editingIdx = -1;
        this._renderVisibleRows(true);
      }
    };
    ta.ondblclick = (ev) => {
      ev.preventDefault();
      const prev = focusOrigText;
      ta.blur();
      void this.saveChanges();
      if (it.text !== prev) {
        focusOrigText = it.text;
        void this._maybeSuggestLearn(prev, it.text, idx);
      }
    };
    ta.oninput = () => {
      if (!focusUndoPushed) {
        this.pushUndo();
        focusUndoPushed = true;
      }
      it.text = ta.value;
      if (idx === this.activeIdx) this._updateOverlayText(idx);
      ta.rows = Math.max(1, ta.value.split("\n").length);
      this.dirty = true;
      this._updateSaveBtn();
    };
    ta.onkeydown = (ev) => {
      if (ev.key === "Enter" && !ev.shiftKey && !ev.isComposing && ev.keyCode !== 229) {
        ev.preventDefault();
        ev.stopPropagation();
        ta.blur();
      }
    };
    body.appendChild(ta);

    const toolsBar = document.createElement("div");
    toolsBar.className = "tos-sub-row-tools is-visible";
    // 防止點擊工具列按鈕觸發 textarea blur 提早收起
    toolsBar.onmousedown = (ev) => ev.preventDefault();
    const rangeLbl = document.createElement("span");
    rangeLbl.className = "tos-sub-range-lbl";
    rangeLbl.textContent = `${tosFmtMmSs(it.startSec)}→${tosFmtMmSs(it.endSec)}`;
    toolsBar.appendChild(rangeLbl);

    const adjRowTime = (ds, de) => {
      this.pushUndo();
      it.startSec = Math.max(0, it.startSec + ds);
      it.endSec = Math.max(it.startSec + 0.2, it.endSec + de);
      it.tsLine = `${tosFmtSrtTs(it.startSec)} --> ${tosFmtSrtTs(it.endSec)}`;
      tsBtn.textContent = tosFmtMmSs(it.startSec);
      rangeLbl.textContent = `${tosFmtMmSs(it.startSec)}→${tosFmtMmSs(it.endSec)}`;
      this.dirty = true;
      this._updateSaveBtn();
    };
    const mkMini = (lbl, title, fn) => {
      const b = document.createElement("button");
      b.className = "tos-sub-mini-btn";
      b.textContent = lbl;
      b.title = title;
      b.onclick = fn;
      toolsBar.appendChild(b);
      return b;
    };
    mkMini("起-", "開始時間 -0.5s", () => adjRowTime(-0.5, 0));
    mkMini("起+", "開始時間 +0.5s", () => adjRowTime(0.5, 0));
    mkMini("迄-", "結束時間 -0.5s", () => adjRowTime(0, -0.5));
    mkMini("迄+", "結束時間 +0.5s", () => adjRowTime(0, 0.5));
    mkMini("+", "在此句下方新增時間區塊", () => {
      this.pushUndo();
      const nextIt = this.items[idx + 1];
      let ns = it.endSec;
      let ne = nextIt ? Math.min(nextIt.startSec, ns + 2.0) : ns + 2.0;
      if (ne - ns < 0.4) {
        const mid = (it.startSec + it.endSec) / 2;
        ns = mid;
        ne = it.endSec;
        it.endSec = Math.max(it.startSec + 0.2, mid);
        it.tsLine = `${tosFmtSrtTs(it.startSec)} --> ${tosFmtSrtTs(it.endSec)}`;
      }
      const newItem = {
        startSec: ns,
        endSec: Math.max(ns + 0.4, ne),
        tsLine: `${tosFmtSrtTs(ns)} --> ${tosFmtSrtTs(Math.max(ns + 0.4, ne))}`,
        text: ""
      };
      this.items.splice(idx + 1, 0, newItem);
      this.dirty = true;
      this._updateSaveBtn();
      this.scrollToRow(idx + 1, true);
    });
    mkMini("✕", "刪除此時間區塊", () => {
      if (this.items.length <= 1) {
        new _obsSub.Notice("至少需保留一條字幕");
        return;
      }
      this.pushUndo();
      this.items.splice(idx, 1);
      this.editingIdx = -1;
      this.dirty = true;
      this._updateSaveBtn();
      this._renderVisibleRows(true);
    });
    body.appendChild(toolsBar);
    return row;
  }

  _renderVisibleRows(force = false, anchorIdx = -1) {
    if (!this.listEl || !this.rowsHostEl || !this.items.length) return;
    const total = this.items.length;
    const rowH = this._estRowHeight();
    const scrollTop = this.listEl.scrollTop || 0;
    const viewH = this.listEl.clientHeight || 520;
    const overscan = 16;
    let start = Math.max(0, Math.floor(scrollTop / rowH) - overscan);
    let end = Math.min(total - 1, Math.ceil((scrollTop + viewH) / rowH) + overscan);
    if (anchorIdx >= 0 && anchorIdx < total) {
      start = Math.max(0, Math.min(start, anchorIdx - overscan));
      end = Math.min(total - 1, Math.max(end, anchorIdx + overscan));
    }

    // 非強制更新時，只要可視核心還在既有緩衝區內（留 4 列餘裕）就完全不動 DOM
    if (!force && this._visRange.start >= 0 && start >= this._visRange.start - 4 && end <= this._visRange.end + 4) {
      const coreStart = Math.max(0, Math.floor(scrollTop / rowH));
      const coreEnd = Math.min(total - 1, Math.ceil((scrollTop + viewH) / rowH));
      if (coreStart >= this._visRange.start && coreEnd <= this._visRange.end) return;
    }
    this._visRange = { start, end };

    this.topSpacerEl.style.height = `${start * rowH}px`;
    this.bottomSpacerEl.style.height = `${Math.max(0, total - 1 - end) * rowH}px`;

    // 若使用者正在編輯某句，且該句仍在可視範圍內，於非強制刷新時保留該節點避免失焦
    const keepEditEl = (!force && this.editingIdx >= start && this.editingIdx <= end)
      ? this.renderedRowMap.get(this.editingIdx)
      : null;

    const frag = document.createDocumentFragment();
    const nextMap = new Map();
    for (let i = start; i <= end; i++) {
      const el = (keepEditEl && i === this.editingIdx) ? keepEditEl : this._createRowEl(i);
      nextMap.set(i, el);
      frag.appendChild(el);
    }
    this.rowsHostEl.textContent = "";
    this.rowsHostEl.appendChild(frag);
    this.renderedRowMap = nextMap;
  }
}

var TradingOSWorkbenchPlugin = class extends import_obsidian9.Plugin {
  constructor() {
    super(...arguments);
    __publicField(this, "settings", {
      ...DEFAULT_PLUGIN_SETTINGS,
      theme: { ...DEFAULT_THEME },
      paths: { ...DEFAULT_PATHS }
    });
    __publicField(this, "_replacingEmptyLeaf", false);
  }
  async onload() {
    try {
      this.registerExtensions(["srt"], "markdown");
    } catch (e) {
      console.warn("[TOS] register .srt extension skipped:", e);
    }
    await this.loadSettings();
    syncVaultPaths(this.settings.paths);
    this.registerView(VIEW_TYPE_TOS, (leaf) => new TradingOSView(leaf, this));
    this.registerView(VIEW_TYPE_SUBTITLE_EDITOR, (leaf) => new TosSubtitleEditorView(leaf, this));
    if (typeof this.addRibbonIcon === "function") {
      this._subtitleRibbonEl = this.addRibbonIcon("captions", "打開字幕快修面板（邊看邊改）", () => {
        if (this.settings.enableSubtitleEditor === false) {
          new Obsidian.Notice("字幕快修面板已於設定中關閉");
          return;
        }
        this.activateSubtitleEditor();
      });
      if (this._subtitleRibbonEl && this.settings.enableSubtitleEditor === false) {
        this._subtitleRibbonEl.style.display = "none";
      }
    }
    if (typeof this.addCommand === "function") {
      this.addCommand({
        id: "open-subtitle-editor",
        name: "打開字幕快修面板（邊看邊改）",
        callback: () => { this.activateSubtitleEditor(); }
      });
    }

    if (typeof this.addRibbonIcon === "function") {
      this.addRibbonIcon("search", "🔍 原課字幕與筆記快搜", () => {
        const leaf = this.app.workspace.getLeavesOfType(VIEW_TYPE_TOS)[0];
        const view = leaf?.view;
        new MediaLibrarySearchModal(this.app, (p, hints) => view?.openNotePath?.(p, hints)).open();
      });
      this.addRibbonIcon("shield", "\u6253\u958B Trading OS \u64CD\u63A7\u5DE5\u4F5C\u53F0", () => {
        this.activateView();
      });
    }
    if (typeof this.addCommand === "function") {
      this.addCommand({
        id: "open-media-library-search",
        name: "🔍 打開原課字幕與筆記快搜視窗",
        callback: () => {
          const leaf = this.app.workspace.getLeavesOfType(VIEW_TYPE_TOS)[0];
          const view = leaf?.view;
          new MediaLibrarySearchModal(this.app, (p, hints) => view?.openNotePath?.(p, hints)).open();
        }
      });
      this.addCommand({
        id: "open-trading-os-workbench",
        name: "\u6253\u958B Trading OS \u64CD\u63A7\u5DE5\u4F5C\u53F0",
        callback: () => this.activateView()
      });
      this.addCommand({
        id: "open-trading-os-setup-wizard",
        name: "\u555F\u52D5 Trading OS \u5B89\u88DD\u8207\u5206\u4EAB\u7CBE\u9748",
        callback: () => this.openSetupWizard()
      });
      this.addCommand({
        id: "cycle-trading-os-skin",
        name: "\u5207\u63DB\u5DE5\u4F5C\u53F0\u5916\u89C0\u76AE\u819A\uFF08\u7D93\u5178\u6230\u8853 / \u67D4\u548C\u661F\u7A7A\uFF09",
        callback: async () => {
          const order = ["classic", "m3"];
          const labels = {
            classic: "\u2694\uFE0F \u7D93\u5178\u6230\u8853",
            m3: "\u{1F30C} \u67D4\u548C\u661F\u7A7A"
          };
          const cur = this.settings.theme?.style === "m3" ? "m3" : "classic";
          const next = order[(order.indexOf(cur) + 1) % order.length];
          this.settings.theme = normalizeTheme({ ...this.settings.theme, style: next });
          await this.saveSettings(this.settings);
          this.refreshOpenViews(false);
          new import_obsidian9.Notice(`\u{1F3A8} \u5DF2\u5207\u63DB\u5916\u89C0\u76AE\u819A\uFF1A${labels[next]}`);
        }
      });
      this.addCommand({
        id: "quick-create-trade-card",
        name: "\u5FEB\u901F\u5EFA\u7ACB\u55AE\u7B46\u4EA4\u6613\u5361",
        callback: async () => {
          const view = await this.activateView();
          if (view && typeof view.createCard === "function") {
            await view.createCard("trade");
          }
        }
      });
    }
    if (typeof this.addSettingTab === "function" && Obsidian2.PluginSettingTab) {
      this.addSettingTab(new TradingOSSettingTab(this.app, this));
    }
    if (this.settings.openOnStartup && typeof this.app.workspace?.onLayoutReady === "function") {
      this.app.workspace.onLayoutReady(() => {
        const existing = this.app.workspace.getLeavesOfType?.(VIEW_TYPE_TOS) || [];
        if (!existing.length) {
          this.activateView();
        }
      });
    }
    if (typeof this.registerEvent === "function" && typeof this.app.workspace?.on === "function") {
      this.registerEvent(
        this.app.workspace.on("active-leaf-change", async (leaf) => {
          if (!this.settings.replaceNewTab || this._replacingEmptyLeaf || !leaf) return;
          const vType = leaf.view?.getViewType?.();
          if (vType === "empty") {
            this._replacingEmptyLeaf = true;
            try {
              await leaf.setViewState({ type: VIEW_TYPE_TOS, active: true });
            } finally {
              this._replacingEmptyLeaf = false;
            }
          }
        })
      );
    }
  }
  onunload() {
    stopLocalRangeServer();
  }
  async loadSettings() {
    const raw = await this.loadData() || {};
    this.settings = {
      ...DEFAULT_PLUGIN_SETTINGS,
      ...raw,
      theme: normalizeTheme({ ...DEFAULT_THEME, ...raw.theme || {} }),
      paths: { ...DEFAULT_PATHS, ...raw.paths || {} }
    };
  }
  async saveSettings(partial) {
    const patch = partial || {};
    this.settings = {
      ...this.settings,
      ...patch,
      theme: normalizeTheme({
        ...DEFAULT_THEME,
        ...this.settings.theme || {},
        ...patch.theme || {}
      }),
      paths: {
        ...DEFAULT_PATHS,
        ...this.settings.paths || {},
        ...patch.paths || {}
      }
    };
    syncVaultPaths(this.settings.paths);
    await this.saveData(this.settings);
  }
  async activateSubtitleEditor() {
    const { workspace } = this.app;
    let leaf = workspace.getLeavesOfType?.(VIEW_TYPE_SUBTITLE_EDITOR)?.[0];
    if (!leaf) {
      leaf = workspace.getRightLeaf(false) || workspace.getLeaf("split", "horizontal");
      await leaf.setViewState({ type: VIEW_TYPE_SUBTITLE_EDITOR, active: true });
    } else if (leaf.view && typeof leaf.view.detectAndLoad === 'function') {
      await leaf.view.detectAndLoad();
    }
    workspace.revealLeaf?.(leaf);
    return leaf?.view || null;
  }
  async activateView() {
    const { workspace } = this.app;
    let leaf = workspace.getLeavesOfType?.(VIEW_TYPE_TOS)?.[0];
    if (!leaf) {
      leaf = workspace.getLeaf("tab");
      await leaf.setViewState({ type: VIEW_TYPE_TOS, active: true });
    }
    workspace.revealLeaf?.(leaf);
    return leaf?.view || null;
  }
  refreshOpenViews(forceRescan = false) {
    const leaves = this.app.workspace?.getLeavesOfType?.(VIEW_TYPE_TOS) || [];
    for (const leaf of leaves) {
      const view = leaf.view;
      if (view && typeof view.render === "function") {
        view.render(forceRescan);
      }
    }
  }
  openSetupWizard() {
    new SetupWizardModal({
      app: this.app,
      currentPaths: { ...DEFAULT_PATHS, ...this.settings.paths || {} },
      currentTheme: {
        style: this.settings.theme?.style || DEFAULT_THEME.style,
        accent: this.settings.theme?.accent || DEFAULT_THEME.accent,
        showCommandBar: this.settings.theme?.showCommandBar !== false,
        showPlaybookWidget: Boolean(this.settings.theme?.showPlaybookWidget)
      },
      currentCutoff: getActiveDayCutoffMode(),
      onApply: async ({ paths, themePatch, dayCutoffMode, createMissingDirs }) => {
        if (createMissingDirs) {
          for (const dir of [paths.tradeDir, paths.drcDir, paths.hwDir, paths.pbDir, paths.templateDir]) {
            await ensureFolderRecursive(this.app, dir);
          }
          if (paths.configPath && paths.configPath.includes("/")) {
            await ensureFolderRecursive(this.app, paths.configPath.slice(0, paths.configPath.lastIndexOf("/")));
          }
        }
        await this.saveSettings({
          paths,
          theme: normalizeTheme({ ...this.settings.theme, ...themePatch }),
          wizardCompleted: true
        });
        await updateDayCutoffInConfig(this.app, dayCutoffMode);
        this.refreshOpenViews(true);
        await this.activateView();
      }
    }).open();
  }
};
