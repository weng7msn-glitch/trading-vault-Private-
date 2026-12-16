import re
import subprocess
import sys
from datetime import date, datetime, timedelta
from pathlib import Path

VAULT_ROOT = Path(r"C:\Users\eric\OneDrive\obsidian_note\Trading Vault")
WORKBENCH_PATH = VAULT_ROOT / "00_每日交易作戰工作臺.md"
T90_ROOT = VAULT_ROOT / "交易倫_90天實戰特訓"
TRADE_LOG_DIR = T90_ROOT / "01_單筆交易日誌"
DRC_DIR = T90_ROOT / "02_每日成績單_DRC"
PLAYBOOK_DIR = T90_ROOT / "03_A+Playbook圖庫"
HOMEWORK_DIR = VAULT_ROOT / "01_練功與成長" / "01_看圖作業本"
DRC_TEMPLATE_PATH = T90_ROOT / "模板" / "模板_每日成績單_DRC.md"
DASHBOARD_SCRIPT = VAULT_ROOT / "System" / "build_vault_progress_dashboard.py"

# 依《01_頂級交易員養成SOP》順序：現代主戰系列優先序
ALLEN_MODERN_PRIORITY = [
    VAULT_ROOT / "Allen" / "交易倫_工具篇",
    VAULT_ROOT / "Allen" / "Allen_正課" / "v7.0",
    VAULT_ROOT / "Allen" / "Allen_正課" / "v5.0",
]

REVIEW_DRAFT_TEMPLATE = (
    "\n- **最滿意的「正確跳過」或「合規操作」**：\n"
    "  - \n"
    "- **今日最大 1 個教訓（Lesson Learned）**：\n"
    "  - \n"
)


def natural_key(path: Path):
    return [int(t) if t.isdigit() else t.lower() for t in re.split(r"(\d+)", str(path))]


def parse_frontmatter(text: str) -> dict:
    m = re.match(r"^---\s*\n(.*?)\n---", text, re.S)
    if not m:
        return {}
    meta = {}
    for ln in m.group(1).splitlines():
        if ":" in ln and not ln.startswith((" ", "-", "\t")):
            k, v = ln.split(":", 1)
            meta[k.strip()] = v.strip().strip('"').strip("'")
    return meta


def to_float(val, default=None):
    if val is None:
        return default
    s = str(val).strip()
    if not s or s.lower() in ("null", "none", "nan"):
        return default
    try:
        return float(s)
    except ValueError:
        return default


def parse_dt(val: str) -> datetime | None:
    s = (val or "").strip()
    if not s:
        return None
    for fmt in ("%Y-%m-%d %H:%M:%S", "%Y-%m-%d %H:%M", "%Y-%m-%d", "%Y/%m/%d %H:%M", "%Y/%m/%d"):
        try:
            return datetime.strptime(s, fmt)
        except ValueError:
            continue
    return None


def parse_date_only(val: str) -> date | None:
    s = (val or "").strip()
    if not re.match(r"^\d{4}-\d{2}-\d{2}$", s):
        return None
    try:
        return datetime.strptime(s, "%Y-%m-%d").date()
    except ValueError:
        return None


def is_course_note(p: Path, exclude_legacy_allen: bool = False) -> bool:
    s = str(p)
    excluded = ["逐字稿", "詳錄", "v3.0_ICT", "archive", "暫存", "backups"]
    if exclude_legacy_allen:
        excluded.append("v1.0")
    if any(x in s for x in excluded):
        return False
    if p.name.startswith(("MOC", "00_")):
        return False
    return ("（整理）" in p.name) or ("Lesson" in p.name) or bool(re.match(r"^\d+", p.name))


def mark_lesson_watched(lesson_path: Path) -> bool:
    """只修改 YAML frontmatter 中的 watched: false -> watched: true，絕不更動正文。"""
    text = lesson_path.read_text(encoding="utf-8", errors="ignore")
    m = re.match(r"^(---\s*\n)(.*?)(\n---)", text, re.S)
    if not m:
        return False
    fm_body = m.group(2)
    if re.search(r"^watched\s*:\s*true\s*$", fm_body, re.M | re.I):
        return False
    if re.search(r"^watched\s*:\s*false\s*$", fm_body, re.M | re.I):
        new_fm = re.sub(r"^watched\s*:\s*false\s*$", "watched: true", fm_body, count=1, flags=re.M | re.I)
    elif re.search(r"^watched\s*:", fm_body, re.M):
        new_fm = re.sub(r"^watched\s*:.*$", "watched: true", fm_body, count=1, flags=re.M)
    else:
        new_fm = fm_body.rstrip("\n") + "\nwatched: true"
    new_text = m.group(1) + new_fm + m.group(3) + text[m.end():]
    lesson_path.write_text(new_text, encoding="utf-8")
    return True


def process_checked_lessons(workbench_text: str) -> list[Path]:
    """僅偵測 AUTO:NEXT_LESSONS 內被勾選的 - [x]，精準反寫原檔 YAML watched: true。"""
    m = re.search(
        r"<!-- AUTO:NEXT_LESSONS_START -->(.*?)<!-- AUTO:NEXT_LESSONS_END -->",
        workbench_text,
        re.S,
    )
    if not m:
        return []
    checked_stems = []
    for ln in m.group(1).splitlines():
        s = ln.strip()
        if re.match(r"^- \[[xX]\]", s):
            wm = re.search(r"\[\[([^\]|]+)(?:\|[^\]]+)?\]\]", s)
            if wm:
                checked_stems.append(wm.group(1).strip())
    if not checked_stems:
        return []

    updated: list[Path] = []
    search_roots = [VAULT_ROOT / "Allen", VAULT_ROOT / "JeaFx"]
    for stem in checked_stems:
        target_name = f"{stem}.md"
        found = None
        for root in search_roots:
            if not root.exists():
                continue
            for p in root.rglob(target_name):
                if is_course_note(p, exclude_legacy_allen=False):
                    found = p
                    break
            if found:
                break
        if found and mark_lesson_watched(found):
            updated.append(found)
    return updated


def scan_allen_modern_progress() -> tuple[int, int, Path | None]:
    """
    統計 Allen 現代主戰課程完課率（嚴格排除 v1.0、v3.0_ICT、逐字稿、詳錄），
    並依《01_頂級交易員養成SOP》順序：交易倫_工具篇 -> v7.0 -> v5.0 挑選下一堂未看課程。
    """
    seen: set[Path] = set()
    total = 0
    done = 0
    next_lesson: Path | None = None

    # 1) 依指定現代主戰優先序找下一堂，並累計這些核心系列進度
    for folder in ALLEN_MODERN_PRIORITY:
        if not folder.exists():
            continue
        for p in sorted(folder.rglob("*.md"), key=natural_key):
            if not is_course_note(p, exclude_legacy_allen=True):
                continue
            seen.add(p)
            meta = parse_frontmatter(p.read_text(encoding="utf-8", errors="ignore"))
            total += 1
            if meta.get("watched", "false").lower() == "true":
                done += 1
            elif next_lesson is None:
                next_lesson = p

    # 2) 其餘 Allen 現代課程（如 v4.0/v6.0/QNA 等，仍排除 v1.0/v3.0/逐字稿/詳錄）一併計入現代主線統計
    allen_root = VAULT_ROOT / "Allen"
    if allen_root.exists():
        for p in sorted(allen_root.rglob("*.md"), key=natural_key):
            if p in seen or not is_course_note(p, exclude_legacy_allen=True):
                continue
            meta = parse_frontmatter(p.read_text(encoding="utf-8", errors="ignore"))
            total += 1
            if meta.get("watched", "false").lower() == "true":
                done += 1
            elif next_lesson is None:
                next_lesson = p

    return done, total, next_lesson


def scan_course_progress(folder: Path) -> tuple[int, int, Path | None]:
    """回傳 (已完成數, 總課數, 下一堂未看課程 Path)"""
    if not folder.exists():
        return 0, 0, None
    total = 0
    done = 0
    next_lesson = None
    for p in sorted(folder.rglob("*.md"), key=natural_key):
        if not is_course_note(p, exclude_legacy_allen=False):
            continue
        meta = parse_frontmatter(p.read_text(encoding="utf-8", errors="ignore"))
        total += 1
        if meta.get("watched", "false").lower() == "true":
            done += 1
        elif next_lesson is None:
            next_lesson = p
    return done, total, next_lesson


def render_next_lessons_md(allen_next: Path | None, jeafx_next: Path | None) -> str:
    lines = []
    if allen_next is not None:
        lines.append(f"- [ ] **Allen 現代主線下一課**：[[{allen_next.stem}]]")
    else:
        lines.append("- 🎉 **Allen 現代主戰課程已全部完課！**")

    if jeafx_next is not None:
        lines.append(f"- [ ] **JeaFx 輔助下一課**：[[{jeafx_next.stem}]]")
    else:
        lines.append("- 🎉 **JeaFx 90 堂已全部完課！**")

    return "\n" + "\n".join(lines) + "\n"


def count_playbook_cards() -> int:
    if not PLAYBOOK_DIR.exists():
        return 0
    cnt = 0
    for p in PLAYBOOK_DIR.glob("*.md"):
        if "範例" in p.name:
            continue
        meta = parse_frontmatter(p.read_text(encoding="utf-8", errors="ignore"))
        if meta.get("status", "").lower() == "example":
            continue
        cnt += 1
    return cnt


def count_chart_homework() -> int:
    """掃描 01_練功與成長/01_看圖作業本/（嚴格排除 status: example 與範例檔）"""
    if not HOMEWORK_DIR.exists():
        return 0
    cnt = 0
    for p in HOMEWORK_DIR.glob("*.md"):
        if "範例" in p.name:
            continue
        meta = parse_frontmatter(p.read_text(encoding="utf-8", errors="ignore"))
        if meta.get("status", "").lower() == "example":
            continue
        cnt += 1
    return cnt


def compute_r_multiple(meta: dict) -> float | None:
    """R 倍數雙軌保底公式：優先讀 R倍數_R_Multiple；缺漏時自動以盈虧/風險金額計算"""
    raw_r = to_float(meta.get("R倍數_R_Multiple"))
    ret_usd = to_float(meta.get("獲利金額_Return_USD"))
    bal = to_float(meta.get("帳戶餘額_Account_Balance"))
    risk_pct = to_float(meta.get("風險_Risk_Pct"))

    if raw_r is not None:
        if raw_r != 0 or ret_usd is None or ret_usd == 0:
            return raw_r

    if ret_usd is not None and bal is not None and risk_pct is not None:
        risk_usd = bal * (risk_pct / 100.0)
        if risk_usd > 0:
            return round(ret_usd / risk_usd, 2)
    return raw_r


def load_closed_trades(active_account: str) -> list[dict]:
    trades = []
    if not TRADE_LOG_DIR.exists():
        return trades
    for p in sorted(TRADE_LOG_DIR.glob("*.md")):
        text = p.read_text(encoding="utf-8", errors="ignore")
        meta = parse_frontmatter(text)
        status = meta.get("status", "").lower()
        if status == "example" or "範例" in p.name:
            continue
        acc = meta.get("帳戶階段_Account", "").strip()
        if active_account and acc != active_account:
            continue
        outcome = meta.get("交易結果_Outcome", "").upper()
        if status == "open" or "OPEN" in outcome or "持倉中" in outcome:
            continue
        close_dt = parse_dt(meta.get("平倉時間_Closing_Trade", ""))
        if close_dt is None:
            continue
        r_val = compute_r_multiple(meta)
        if r_val is None:
            r_val = 0.0
        is_loss = ("LOSS" in outcome) or ("虧" in outcome) or (r_val < 0)
        is_win = ("WIN" in outcome) or ("盈" in outcome) or (r_val > 0)
        compliant = meta.get("行為合規_Compliant", "true").lower() == "true"
        trades.append({
            "file": p.name,
            "close_dt": close_dt,
            "r": r_val,
            "is_loss": is_loss,
            "is_win": is_win,
            "compliant": compliant,
        })
    trades.sort(key=lambda x: x["close_dt"])
    return trades


def load_active_and_today_trades(today: date) -> list[dict]:
    """列出所有 status: open 的進行中交易（含隔夜單）＋ 今日已平倉單"""
    open_items = []
    today_closed_items = []
    if not TRADE_LOG_DIR.exists():
        return []
    prefix = today.strftime("%y_%m_%d_")
    for p in sorted(TRADE_LOG_DIR.glob("*.md")):
        text = p.read_text(encoding="utf-8", errors="ignore")
        meta = parse_frontmatter(text)
        status = meta.get("status", "").lower()
        if status == "example" or "範例" in p.name:
            continue
        outcome = meta.get("交易結果_Outcome", "").upper()
        open_dt = parse_dt(meta.get("開倉時間_Open_Trade", ""))
        close_dt = parse_dt(meta.get("平倉時間_Closing_Trade", ""))
        is_open = (status == "open") or ("OPEN" in outcome) or ("持倉中" in outcome) or (close_dt is None)
        is_today = (
            p.name.startswith(prefix)
            or (open_dt is not None and open_dt.date() == today)
            or (close_dt is not None and close_dt.date() == today)
        )
        if not is_open and not is_today:
            continue

        symbol = meta.get("商品_Symbol", "").strip() or "?"
        direction = meta.get("多空_Direction", "").strip() or ""
        r_val = compute_r_multiple(meta)
        if is_open:
            open_items.append({
                "stem": p.stem,
                "symbol": symbol,
                "direction": direction,
                "tag": "🟡 OPEN",
            })
        else:
            if r_val is not None and r_val > 0:
                tag = f"🟢 WIN ({r_val:+.2f}R)"
            elif r_val is not None and r_val < 0:
                tag = f"🔴 LOSS ({r_val:+.2f}R)"
            else:
                tag = "⚪ BE (0.00R)"
            today_closed_items.append({
                "stem": p.stem,
                "symbol": symbol,
                "direction": direction,
                "tag": tag,
            })
    return open_items + today_closed_items


def render_today_trades_md(items: list[dict]) -> str:
    if not items:
        return "\n- （目前無進行中或今日交易，執行 `System/new_trade_log.py` 一鍵建單）\n"
    lines = []
    for t in items:
        dir_str = f" {t['direction']}" if t["direction"] else ""
        lines.append(f"- {t['tag']} ｜ `{t['symbol']}{dir_str}` ｜ [[{t['stem']}]]")
    return "\n" + "\n".join(lines) + "\n"


def ensure_today_drc(today_str: str) -> tuple[Path, bool]:
    """若今日 DRC 不存在，自動由模板建立，強制 status: draft 與 mental_score: null 防假數據汙染"""
    DRC_DIR.mkdir(parents=True, exist_ok=True)
    target = DRC_DIR / f"{today_str}_DRC.md"
    if target.exists():
        return target, False
    if DRC_TEMPLATE_PATH.exists():
        content = DRC_TEMPLATE_PATH.read_text(encoding="utf-8")
        content = content.replace("YYYY-MM-DD", today_str)
        content = re.sub(r"(?m)^status:\s*.*$", "status: draft", content, count=1)
        content = re.sub(r"(?m)^mental_score:\s*.*$", "mental_score: null", content, count=1)
    else:
        content = (
            f"---\ntype: drc\nstatus: draft\ndate: {today_str}\n"
            f"mental_score: null\nrule_violations: 0\ntomorrow_one_goal: \"\"\n---\n"
            f"# 📋 每日成績單（DRC）｜{today_str}\n"
        )
    target.write_text(content, encoding="utf-8")
    return target, True


def load_drc_records() -> list[dict]:
    """嚴格只讀取 status == done 且 mental_score 為有效數字的已完成 DRC"""
    records = []
    if not DRC_DIR.exists():
        return records
    for p in sorted(DRC_DIR.glob("*.md")):
        text = p.read_text(encoding="utf-8", errors="ignore")
        meta = parse_frontmatter(text)
        status = meta.get("status", "").lower()
        if status != "done" or "範例" in p.name:
            continue
        d = parse_date_only(meta.get("date", ""))
        if d is None:
            continue
        score = to_float(meta.get("mental_score"), None)
        if score is None:
            continue
        violations = int(to_float(meta.get("rule_violations"), 0.0) or 0)
        goal = meta.get("tomorrow_one_goal", "").strip()
        if goal == "寫下明天唯一要改進的 1 個具體過程目標":
            goal = ""
        unchecked = [ln.strip() for ln in text.splitlines() if ln.strip().startswith("- [ ]")]
        records.append({
            "date": d,
            "score": max(0.0, min(10.0, score)),
            "violations": violations,
            "goal": goal,
            "unchecked": unchecked,
        })
    records.sort(key=lambda x: x["date"])
    return records


def is_phase2_account(active_account: str) -> bool:
    acc_lower = (active_account or "").lower()
    return ("demo" in acc_lower) or ("實時" in active_account) or ("phase 2" in acc_lower)


def eval_gate_phase(active_account: str, trades: list[dict], pb_cnt: int) -> str:
    """嚴守 Allen 硬門檻：顯示當前階段筆數進度 ＋ 硬門檻達標燈號，全部通過才亮 ✅ 達標可晉級"""
    n = len(trades)
    is_phase2 = is_phase2_account(active_account)

    if n > 0:
        comp_pct = sum(1 for t in trades if t["compliant"]) / n * 100
        losses = [t["r"] for t in trades if t["r"] < 0]
        wins = [t["r"] for t in trades if t["r"] > 0]
        avg_loss = (sum(losses) / len(losses)) if losses else 0.0
        sum_win = sum(wins)
        sum_loss_abs = abs(sum(losses))
        pf = (sum_win / sum_loss_abs) if sum_loss_abs > 0 else (999.0 if sum_win > 0 else 0.0)
        zero_viol = all(t["compliant"] for t in trades)
    else:
        comp_pct = 0.0
        avg_loss = None
        pf = 0.0
        zero_viol = False

    if not is_phase2:
        ok_n = n >= 50
        ok_comp = (n > 0) and (comp_pct >= 90.0)
        ok_loss = (n > 0) and (avg_loss is not None and avg_loss >= -0.6)
        ok_pb = pb_cnt >= 25
        if ok_n and ok_comp and ok_loss and ok_pb:
            return f"Phase 1 重播 ({n}/50 筆) ｜ ✅ 達標可晉級 Phase 2"
        lamps = (
            f"筆數{'✅' if ok_n else '⏳'} "
            f"合規≥90%{'✅' if ok_comp else '⏳'} "
            f"均虧≤-0.6R{'✅' if ok_loss else '⏳'} "
            f"圖庫≥25{'✅' if ok_pb else '⏳'}"
        )
        return f"Phase 1 重播 ({n}/50 筆) ｜ {lamps}"
    else:
        ok_n = n >= 50
        ok_comp = (n > 0) and (comp_pct >= 95.0)
        ok_pf = (n > 0) and (pf > 2.0)
        ok_zero = (n > 0) and zero_viol
        if ok_n and ok_comp and ok_pf and ok_zero:
            return f"Phase 2 實時 ({n}/50 筆) ｜ ✅ 達標可晉級小資金實盤"
        lamps = (
            f"筆數{'✅' if ok_n else '⏳'} "
            f"合規≥95%{'✅' if ok_comp else '⏳'} "
            f"PF>2.0{'✅' if ok_pf else '⏳'} "
            f"零違規{'✅' if ok_zero else '⏳'}"
        )
        return f"Phase 2 實時 ({n}/50 筆) ｜ {lamps}"


def eval_circuit_breaker(trades: list[dict], today: date) -> tuple[str, str]:
    """依 Allen 1016 規則判定熔斷與倉位徽章，回傳 (css_class, badge_text)"""
    if not trades:
        return "tb-badge-blue", "🧪 特訓準備中／待開首單"

    today_trades = [t for t in trades if t["close_dt"].date() == today]
    consec_loss = 0
    max_consec_loss = 0
    for t in today_trades:
        if t["is_loss"]:
            consec_loss += 1
            max_consec_loss = max(max_consec_loss, consec_loss)
        else:
            consec_loss = 0
    if max_consec_loss >= 3:
        return "tb-badge-red", "🚨 觸發日熔斷：今日強制關機"

    week_start = today - timedelta(days=today.weekday())
    prev_week_start = week_start - timedelta(days=7)
    prev_week_end = week_start - timedelta(days=1)

    this_week_trades = [t for t in trades if week_start <= t["close_dt"].date() <= today]
    prev_week_trades = [t for t in trades if prev_week_start <= t["close_dt"].date() <= prev_week_end]

    this_week_r = sum(t["r"] for t in this_week_trades)
    prev_week_r = sum(t["r"] for t in prev_week_trades)

    if this_week_r <= -6.0:
        return "tb-badge-red", f"🛑 觸發週熔斷（本週 {this_week_r:+.1f}R）：停盤覆盤，下週強制 0.5R 半倉"

    has_compliant_win_this_week = any(t["compliant"] and t["is_win"] and t["r"] > 0 for t in this_week_trades)
    if prev_week_r <= -6.0 and not has_compliant_win_this_week:
        return "tb-badge-amber", "✂️ 熔斷復原期：強制 0.5R 半倉"

    return "tb-badge-green", f"✅ 全倉 1.0R 正常作戰（本週 {this_week_r:+.1f}R）"


def render_kpi_html(
    active_account: str,
    allen_done: int,
    allen_tot: int,
    hw_cnt: int,
    pb_cnt: int,
    trades: list[dict],
) -> str:
    """中層 KPI 減法版：只留當前階段活指標，徹底移除靜止雜訊條與量化實驗雜訊"""
    is_phase2 = is_phase2_account(active_account)
    allen_pct = (allen_done / allen_tot * 100) if allen_tot else 0
    hw_target = 20
    hw_pct = min(100.0, hw_cnt / hw_target * 100)
    pb_target = 25 if pb_cnt < 25 else (50 if pb_cnt < 50 else 100)
    pb_pct = min(100.0, pb_cnt / pb_target * 100)

    n = len(trades)
    phase_cnt = min(n, 50)
    phase_pct = min(100.0, phase_cnt / 50.0 * 100)
    phase_card_title = "🎯 Phase 2 實時實作" if is_phase2 else "🎯 Phase 1 重播實作"
    phase_bar_label = "Phase 2 實時模擬" if is_phase2 else "Phase 1 重播模擬"
    phase_fill_cls = "tb-fill-purple" if is_phase2 else "tb-fill-blue"

    if n > 0:
        comp_pct = sum(1 for t in trades if t["compliant"]) / n * 100
        losses = [t["r"] for t in trades if t["r"] < 0]
        wins = [t["r"] for t in trades if t["r"] > 0]
        total_r = sum(t["r"] for t in trades)
        win_rate = sum(1 for t in trades if t["is_win"]) / n * 100
        total_r_str = f"{total_r:+.2f}R"
        win_rate_str = f"{win_rate:.1f}%"
        avg_loss = f"{(sum(losses) / len(losses)):.2f}R" if losses else "0.00R"
        avg_win = f"+{(sum(wins) / len(wins)):.2f}R" if wins else "0.00R"
        sum_win = sum(wins)
        sum_loss_abs = abs(sum(losses))
        if sum_loss_abs > 0:
            pf_str = f"{(sum_win / sum_loss_abs):.2f}"
        else:
            pf_str = "∞" if sum_win > 0 else "--"
        comp_str = f"{comp_pct:.1f}%"
    else:
        total_r_str = "--"
        win_rate_str = "--"
        comp_str = "--"
        avg_loss = "--"
        avg_win = "--"
        pf_str = "--"

    comp_target_lbl = "≥95%" if is_phase2 else "≥90%"
    loss_target_lbl = "≤-0.5R" if is_phase2 else "≤-0.6R"

    return f"""<div class="tb-kpi-grid">
<div class="tb-card">
<div class="tb-card-title"><span>📥 現代輸入與基本功</span><span class="tb-card-tag">20% 輸入</span></div>
<div class="tb-metric-row"><div class="tb-metric-head"><span>Allen 現代主線完課</span><span class="tb-metric-val">{allen_done}/{allen_tot} ({allen_pct:.0f}%)</span></div><div class="tb-bar-track"><div class="tb-bar-fill tb-fill-blue" style="width: {allen_pct:.1f}%;"></div></div></div>
<div class="tb-metric-row"><div class="tb-metric-head"><span>裸 K 畫圖作業進度</span><span class="tb-metric-val">{hw_cnt} / {hw_target} 張</span></div><div class="tb-bar-track"><div class="tb-bar-fill tb-fill-green" style="width: {hw_pct:.1f}%;"></div></div></div>
<div class="tb-metric-row"><div class="tb-metric-head"><span>A+ Playbook 圖庫</span><span class="tb-metric-val">{pb_cnt} / {pb_target} 張</span></div><div class="tb-bar-track"><div class="tb-bar-fill tb-fill-amber" style="width: {pb_pct:.1f}%;"></div></div></div>
</div>
<div class="tb-card">
<div class="tb-card-title"><span>{phase_card_title}</span><span class="tb-card-tag">60% 實作</span></div>
<div class="tb-metric-row"><div class="tb-metric-head"><span>{phase_bar_label}</span><span class="tb-metric-val">{phase_cnt} / 50 筆 ({phase_pct:.0f}%)</span></div><div class="tb-bar-track"><div class="tb-bar-fill {phase_fill_cls}" style="width: {phase_pct:.1f}%;"></div></div></div>
<div class="tb-star-grid">
<div class="tb-star-item"><div class="tb-star-label">帳戶累計 R 值</div><div class="tb-star-num">{total_r_str}</div></div>
<div class="tb-star-item"><div class="tb-star-label">階段勝率</div><div class="tb-star-num">{win_rate_str}</div></div>
</div>
</div>
<div class="tb-card">
<div class="tb-card-title"><span>🧭 北極星紀律</span><span class="tb-card-tag">20% 覆盤</span></div>
<div class="tb-star-grid">
<div class="tb-star-item"><div class="tb-star-label">行為合規率 ({comp_target_lbl})</div><div class="tb-star-num">{comp_str}</div></div>
<div class="tb-star-item"><div class="tb-star-label">平均虧損 ({loss_target_lbl})</div><div class="tb-star-num">{avg_loss}</div></div>
<div class="tb-star-item"><div class="tb-star-label">Profit Factor (>2.0)</div><div class="tb-star-num">{pf_str}</div></div>
<div class="tb-star-item"><div class="tb-star-label">平均獲利 (≥+1.5R)</div><div class="tb-star-num">{avg_win}</div></div>
</div>
</div>
</div>"""


def render_drc_chart_html(drcs: list[dict]) -> str:
    last7 = drcs[-7:]
    cols = []
    for _ in range(7 - len(last7)):
        cols.append(
            '<div class="tb-drc-col"><div class="tb-drc-score">-</div>'
            '<div class="tb-drc-bar tb-drc-bar-empty" style="height: 12%;"></div>'
            '<div class="tb-drc-date">--/--</div></div>'
        )
    for rec in last7:
        h_pct = max(14, int(rec["score"] * 10))
        if rec["violations"] == 0:
            cls = "tb-drc-bar-ok"
        elif rec["violations"] == 1:
            cls = "tb-drc-bar-warn"
        else:
            cls = "tb-drc-bar-bad"
        d_lbl = rec["date"].strftime("%m/%d")
        s_lbl = f"{rec['score']:g}"
        cols.append(
            f'<div class="tb-drc-col"><div class="tb-drc-score">{s_lbl}</div>'
            f'<div class="tb-drc-bar {cls}" style="height: {h_pct}%;"></div>'
            f'<div class="tb-drc-date">{d_lbl}</div></div>'
        )
    return (
        '<div class="tb-drc-chart">\n'
        + "\n".join(cols)
        + '\n</div>\n<div class="tb-drc-legend"><span>🟢 0 違規</span><span>🟠 1 違規</span><span>🔴 ≥2 違規</span></div>'
    )


def replace_marker(text: str, marker_name: str, new_body: str, prefix: str = "AUTO") -> str:
    pat = re.compile(
        rf"(<!-- {prefix}:{marker_name}_START -->[ \t]*\n).*?(\n[ \t]*<!-- {prefix}:{marker_name}_END -->)",
        re.S,
    )
    if not pat.search(text):
        raise RuntimeError(f"找不到標記區間: {prefix}:{marker_name}")
    return pat.sub(lambda m: f"{m.group(1)}{new_body}{m.group(2)}", text, count=1)


def archive_review_draft(text: str, last_roll_str: str) -> tuple[str, bool]:
    """跨日時，將手寫一句話復盤草稿冪等附加至昨日 DRC，並重置草稿區。"""
    m = re.search(
        r"<!-- MANUAL:REVIEW_DRAFT_START -->(.*?)<!-- MANUAL:REVIEW_DRAFT_END -->",
        text,
        re.S,
    )
    if not m:
        return text, False

    raw_body = m.group(1).strip()
    meaningful = []
    for ln in raw_body.splitlines():
        s = ln.strip()
        if not s or s == "-":
            continue
        if s.startswith("- **最滿意的「正確跳過」或「合規操作」**") or s.startswith("- **今日最大 1 個教訓"):
            continue
        meaningful.append(ln)

    archived = False
    if meaningful:
        prev_drc = DRC_DIR / f"{last_roll_str}_DRC.md"
        if prev_drc.exists():
            drc_txt = prev_drc.read_text(encoding="utf-8")
            if "<!-- WORKBENCH_DRAFT_ARCHIVED -->" not in drc_txt:
                append_block = (
                    "\n\n---\n\n"
                    "## 📝 工作臺一句話復盤自動歸檔\n"
                    f"{raw_body}\n"
                    "<!-- WORKBENCH_DRAFT_ARCHIVED -->\n"
                )
                prev_drc.write_text(drc_txt.rstrip() + append_block, encoding="utf-8")
                archived = True

    new_text = replace_marker(text, "REVIEW_DRAFT", REVIEW_DRAFT_TEMPLATE, prefix="MANUAL")
    return new_text, archived


def reset_daily_routine(text: str) -> str:
    """跨日時，僅將固定每日檢核表（AUTO:DAILY_ROUTINE）內已勾選的 - [x] 重置回 - [ ]。"""
    pat = re.compile(
        r"(<!-- AUTO:DAILY_ROUTINE_START -->)(.*?)(<!-- AUTO:DAILY_ROUTINE_END -->)",
        re.S,
    )
    m = pat.search(text)
    if not m:
        return text
    reset_body = re.sub(r"(?m)^(\s*)- \[[xX]\]", r"\1- [ ]", m.group(2))
    return text[: m.start()] + m.group(1) + reset_body + m.group(3) + text[m.end() :]


def main() -> int:
    if not WORKBENCH_PATH.exists():
        print(f"ERROR: 找不到工作臺檔案: {WORKBENCH_PATH}")
        return 1

    text = WORKBENCH_PATH.read_text(encoding="utf-8")
    meta = parse_frontmatter(text)
    active_account = meta.get("active_account", "Replay 重播").strip()
    today = date.today()
    today_str = today.strftime("%Y-%m-%d")

    # 能力 1：先處理 AUTO:NEXT_LESSONS 中已勾選的課程 -> 反寫原檔 YAML watched: true
    marked_lessons = process_checked_lessons(text)
    if marked_lessons:
        print(f"📝 反寫完課明細（共 {len(marked_lessons)} 堂）：")
        for lp in marked_lessons:
            print(f"   - watched: true -> {lp.relative_to(VAULT_ROOT)}")
        if DASHBOARD_SCRIPT.exists():
            print("🔄 偵測到完課反寫，同步重新統計 00_全庫實戰訓練進度儀表板.md ...")
            res = subprocess.run([sys.executable, str(DASHBOARD_SCRIPT)], check=False)
            if res.returncode != 0:
                print(f"⚠️ 全庫進度儀表板重跑回傳非零退出碼: {res.returncode}")

    # 能力 2：確保今日 DRC 已由模板建檔（強制 status: draft、mental_score: null）
    today_drc_path, drc_created = ensure_today_drc(today_str)

    # 模組 1：Allen 現代主戰課程（工具篇 -> v7.0 -> v5.0，排除 v1.0/v3.0）+ JeaFx + Playbook + 交易
    allen_done, allen_tot, allen_next = scan_allen_modern_progress()
    jeafx_done, jeafx_tot, jeafx_next = scan_course_progress(VAULT_ROOT / "JeaFx")
    hw_cnt = count_chart_homework()
    pb_cnt = count_playbook_cards()
    trades = load_closed_trades(active_account)
    active_today_trades = load_active_and_today_trades(today)

    # 模組 2：近 7 日已完成 DRC 與昨日目標
    drcs = load_drc_records()
    if drcs and drcs[-1]["goal"]:
        latest_goal = f"（{drcs[-1]['date'].strftime('%m/%d')} DRC）{drcs[-1]['goal']}"
    else:
        latest_goal = f"尚無已完成 DRC 紀錄，請於今日收盤填完 [[{today_str}_DRC|今日DRC]]（填入 mental_score 並改為 status: done）！"

    # 模組 3：1016 熔斷與倉位徽章 + 硬門檻階段進度燈號
    badge_cls, badge_txt = eval_circuit_breaker(trades, today)
    gate_phase = eval_gate_phase(active_account, trades, pb_cnt)

    # 組合各自動區內容（絕不觸碰任何 MANUAL:... 區塊）
    hero_meta_html = (
        f"📅 {today_str} ｜ 🧭 {gate_phase}<br>\n"
        f"🔒 鎖死配置：動能回流 1/2 式 ｜ XAUUSD / US100 ｜ 帳戶：{active_account}"
    )
    hero_badge_html = f'<div class="tb-badge {badge_cls}">{badge_txt}</div>'
    today_drc_link_md = f"[[{today_drc_path.stem}|📝 今日DRC]]"
    kpi_html = render_kpi_html(active_account, allen_done, allen_tot, hw_cnt, pb_cnt, trades)
    drc_goal_html = (
        '<div class="tb-goal-box">\n'
        '<div class="tb-goal-label">🎯 今日唯一過程目標（來自最新已完成 DRC）</div>\n'
        f"<div>{latest_goal}</div>\n"
        "</div>"
    )
    next_lessons_md = render_next_lessons_md(allen_next, jeafx_next)
    today_trades_md = render_today_trades_md(active_today_trades)
    drc_chart_html = render_drc_chart_html(drcs)

    new_text = text
    new_text = re.sub(r"(?m)^date:\s*\d{4}-\d{2}-\d{2}\s*$", f"date: {today_str}", new_text, count=1)
    new_text = replace_marker(new_text, "HERO_META", hero_meta_html)
    new_text = replace_marker(new_text, "HERO_BADGE", hero_badge_html)
    new_text = replace_marker(new_text, "TODAY_DRC_LINK", today_drc_link_md)
    new_text = replace_marker(new_text, "KPI", kpi_html)
    new_text = replace_marker(new_text, "DRC_GOAL", drc_goal_html)
    new_text = replace_marker(new_text, "NEXT_LESSONS", next_lessons_md)
    new_text = replace_marker(new_text, "TODAY_TRADES", today_trades_md)
    new_text = replace_marker(new_text, "DRC_CHART", drc_chart_html)

    # 模組 4：跨日順延 + 固定檢核表重置 + 復盤草稿歸檔（嚴格冪等：僅當 today > LAST_ROLLOVER 觸發）
    roll_m = re.search(r"<!-- LAST_ROLLOVER:\s*(\d{4}-\d{2}-\d{2})\s*-->", new_text)
    rollover_did_run = False
    draft_archived = False
    if roll_m:
        last_roll_str = roll_m.group(1)
        last_roll = parse_date_only(last_roll_str)
        if last_roll is not None and today > last_roll:
            carry_items = []
            temp_m = re.search(
                r"<!-- MANUAL:TEMP_TODO_START -->(.*?)<!-- MANUAL:TEMP_TODO_END -->",
                new_text,
                re.S,
            )
            if temp_m:
                for ln in temp_m.group(1).splitlines():
                    s = ln.strip()
                    if s.startswith("- [ ]"):
                        carry_items.append(s)
            if drcs:
                for ln in drcs[-1]["unchecked"]:
                    if any(k in ln for k in ("截圖", "建檔", "補", "警報")):
                        if ln not in carry_items:
                            carry_items.append(ln)

            if carry_items:
                carry_body = "\n" + "\n".join(carry_items) + "\n"
            else:
                carry_body = "\n- （昨日無未完成順延項目 🎉）\n"

            new_text = replace_marker(new_text, "CARRYOVER", carry_body)
            new_text = reset_daily_routine(new_text)
            new_text, draft_archived = archive_review_draft(new_text, last_roll_str)
            new_text = re.sub(
                r"<!-- LAST_ROLLOVER:\s*\d{4}-\d{2}-\d{2}\s*-->",
                f"<!-- LAST_ROLLOVER: {today_str} -->",
                new_text,
                count=1,
            )
            rollover_did_run = True

    WORKBENCH_PATH.write_text(new_text, encoding="utf-8")
    print(f"OK 工作臺已更新: {WORKBENCH_PATH.name}")
    print(
        f"   帳戶={active_account} | 階段={gate_phase} | 已平倉單={len(trades)} | 進行中/今日單={len(active_today_trades)} | "
        f"已完成DRC={len(drcs)} | 畫圖作業={hw_cnt}/20 | Playbook={pb_cnt}"
    )
    print(
        f"   Allen現代={allen_done}/{allen_tot} (下一課={allen_next.stem if allen_next else 'DONE'}) | "
        f"JeaFx={jeafx_done}/{jeafx_tot} | 寫回完課={len(marked_lessons)} | 今日DRC新建={drc_created}"
    )
    print(
        f"   徽章={badge_txt} | 跨日順延觸發={rollover_did_run} | 草稿歸檔={draft_archived}"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
