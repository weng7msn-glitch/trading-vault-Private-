import re
import sys
from datetime import datetime
from pathlib import Path

VAULT_ROOT = Path(r"C:\Users\eric\OneDrive\obsidian_note\Trading Vault")
OUT_PATH = VAULT_ROOT / "System" / "AI_全庫實戰訓練進度儀表板.md"


def parse_fm(text: str) -> dict:
    m = re.match(r"^---\s*\n(.*?)\n---", text, re.S)
    if not m:
        return {}
    meta = {}
    for ln in m.group(1).splitlines():
        if ":" in ln and not ln.startswith((" ", "-", "\t")):
            k, v = ln.split(":", 1)
            meta[k.strip()] = v.strip().strip('"').strip("'")
    return meta


ALLEN_MODERN_ORDER = [
    VAULT_ROOT / "Allen" / "交易倫_基礎班(新手村)",
    VAULT_ROOT / "Allen" / "交易倫_工具篇",
    VAULT_ROOT / "Allen" / "Allen_正課" / "v7.0",
    VAULT_ROOT / "Allen" / "Allen_正課" / "v5.0",
    VAULT_ROOT / "Allen" / "交易倫_交易清單",
    VAULT_ROOT / "Allen" / "Allen_正課" / "v4.0_交易心理學",
    VAULT_ROOT / "Allen" / "Allen_正課" / "v6.0",
]


def natural_key(path: Path) -> list:
    return [int(t) if t.isdigit() else t.lower() for t in re.split(r"(\d+)", str(path))]


def scan_course_dir(folder: Path, exclude_legacy_v1: bool = False, priority_dirs: list[Path] | None = None) -> dict:
    cards = []
    seen: set[Path] = set()
    excluded = ["逐字稿", "詳錄", "v3.0_ICT", "archive", "暫存", "backups"]
    if exclude_legacy_v1:
        excluded.append("v1.0")

    def collect_from(base: Path):
        if not base.exists():
            return
        for p in sorted(base.rglob("*.md"), key=natural_key):
            if p in seen:
                continue
            s = str(p)
            if any(x in s for x in excluded):
                continue
            if p.name.startswith("MOC") or p.name.startswith("00_"):
                continue
            if "（整理）" in p.name or "Lesson" in p.name or re.match(r"^\d+", p.name):
                seen.add(p)
                meta = parse_fm(p.read_text(encoding="utf-8", errors="ignore"))
                watched = meta.get("watched", "false").lower() == "true"
                status = meta.get("status", "unknown")
                lid = meta.get("lesson_id", p.stem.split("_")[0])
                title = meta.get("title", p.stem)
                cards.append((lid, title, watched, status, p.relative_to(VAULT_ROOT)))

    if priority_dirs:
        for d in priority_dirs:
            collect_from(d)
    collect_from(folder)
    total = len(cards)
    done = sum(1 for c in cards if c[2])
    next_pending = [c for c in cards if not c[2]][:5]
    return {"total": total, "done": done, "next": next_pending}


def scan_training_dir(folder: Path) -> list[tuple[str, str, str]]:
    items = []
    if not folder.exists():
        return items
    for p in sorted(folder.rglob("*.md")):
        text = p.read_text(encoding="utf-8", errors="ignore")
        meta = parse_fm(text)
        status = meta.get("status", "-")
        # 統計 checkbox 完成數
        checked = len(re.findall(r"- \[x\]", text, re.I))
        unchecked = len(re.findall(r"- \[ \]", text))
        prog = f"任務 {checked}/{checked + unchecked}" if (checked + unchecked) > 0 else f"狀態: {status}"
        items.append((p.relative_to(VAULT_ROOT).as_posix(), prog, meta.get("date", "")))
    return items


def main() -> int:
    now_str = datetime.now().strftime("%Y-%m-%d %H:%M")
    systems = {
        "Allen（交易倫現代主線・排除v1/v3）": scan_course_dir(
            VAULT_ROOT / "Allen", exclude_legacy_v1=True, priority_dirs=ALLEN_MODERN_ORDER
        ),
        "JeaFx（機構價格行為 90 堂）": scan_course_dir(VAULT_ROOT / "JeaFx"),
        "JLaw（波動率與趨勢追蹤）": scan_course_dir(VAULT_ROOT / "JLaw"),
    }

    training_90 = scan_training_dir(VAULT_ROOT / "02_實戰練功與交易帳本")
    growth_dir = scan_training_dir(VAULT_ROOT / "01_我的交易憲法與SOP")
    reviews_dir = scan_training_dir(VAULT_ROOT / "System" / "復盤")

    lines = [
        "---",
        "title: 00_全庫實戰訓練進度儀表板",
        "type: progress-dashboard",
        f"updated: {now_str}",
        "---",
        "# 📊 Trading Vault 全庫實戰訓練與課程進度儀表板",
        "",
        f"> ⏱️ **自動統計時間**：`{now_str}` ｜ 🤖 **用途**：專供網頁版 Gemini 一眼掌握全庫學習進展與待辦實戰任務（無需掃描數百份筆記，省 95%+ Token）。",
        "",
        "## 1. 各大交易系統課程完成進度",
        "",
        "| 交易系統 | 已看 / 總課數 | 完成率 | 建議接下來 3 堂課 |",
        "| :--- | :---: | :---: | :--- |",
    ]

    for name, info in systems.items():
        tot = info["total"]
        done = info["done"]
        pct = f"{(done / tot * 100):.1f}%" if tot > 0 else "0%"
        nxt = "、".join([f"`{c[0]}` {c[1][:18]}" for c in info["next"][:3]]) if info["next"] else "全部完成 🎉"
        lines.append(f"| **{name}** | {done} / {tot} | {pct} | {nxt} |")

    lines.extend([
        "",
        "## 2. 實戰訓練營與練功檔案進展",
        "",
        "### 🏋️ 交易倫 90 天實戰特訓",
    ])
    for path_s, prog, dt in training_90:
        lines.append(f"- `{path_s}` ｜ {prog}" + (f" ({dt})" if dt else ""))

    lines.extend([
        "",
        "### 🌱 01｜練功與成長",
    ])
    for path_s, prog, dt in growth_dir:
        lines.append(f"- `{path_s}` ｜ {prog}" + (f" ({dt})" if dt else ""))

    lines.extend([
        "",
        "### 📝 System 每日／週復盤紀錄",
    ])
    for path_s, prog, dt in reviews_dir[:15]:
        lines.append(f"- `{path_s}` ｜ {prog}")

    lines.extend([
        "",
        "---",
        "## 3. 給網頁版 Gemini 的進度推進指引",
        "- 當主人說「**開始今日實戰訓練**」或「**繼續下一課**」時：",
        "  1. 直接從上表挑選未完成課次或 `交易倫_90天實戰特訓` 當前天數。",
        "  2. 讀取該課作戰卡的 `10 秒盲測快問` 與 `15 分鐘練功任務` 對主人進行互動考驗與圖表覆盤。",
        "  3. 完成後提醒主人回 Obsidian 將該課 YAML `watched: false` 改為 `true`（或勾選任務方塊），下次執行同步即自動更新本儀表板。",
    ])

    OUT_PATH.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"已生成全庫進度儀表板: {OUT_PATH}")
    for name, info in systems.items():
        print(f"  - {name}: {info['done']}/{info['total']}")
    print(f"  - 90天實戰特訓: {len(training_90)} 檔 | 練功與成長: {len(growth_dir)} 檔 | 復盤: {len(reviews_dir)} 檔")
    return 0


if __name__ == "__main__":
    sys.exit(main())
