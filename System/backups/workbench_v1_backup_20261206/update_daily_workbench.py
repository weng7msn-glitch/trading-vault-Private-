import re
import sys
from datetime import date, datetime, timedelta
from pathlib import Path

VAULT_ROOT = Path(r"C:\Users\eric\OneDrive\obsidian_note\Trading Vault")
WORKBENCH_PATH = VAULT_ROOT / "00_每日交易作戰工作臺.md"
T90_ROOT = VAULT_ROOT / "交易倫_90天實戰特訓"
TRADE_LOG_DIR = T90_ROOT / "01_單筆交易日誌"
DRC_DIR = T90_ROOT / "02_每日成績單_DRC"
PLAYBOOK_DIR = T90_ROOT / "03_A+Playbook圖庫"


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


def count_course_progress(folder: Path) -> tuple[int, int]:
    if not folder.exists():
        return 0, 0
    total = 0
    done = 0
    for p in folder.rglob("*.md"):
        s = str(p)
        if any(x in s for x in ("逐字稿", "詳錄", "v3.0_ICT", "archive", "暫存", "backups")):
            continue
        if p.name.startswith(("MOC", "00_")):
            continue
        if "（整理）" in p.name or "Lesson" in p.name or re.match(r"^\d+", p.name):
            meta = parse_frontmatter(p.read_text(encoding="utf-8", errors="ignore"))
            total += 1
            if meta.get("watched", "false").lower() == "true":
                done += 1
    return done, total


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


def compute_r_multiple(meta: dict) -> float | None:
    """R 倍數雙軌保底公式：優先讀 R倍數_R_Multiple；缺漏時自動以盈虧/風險金額計算"""
    raw_r = to_float(meta.get("R倍數_R_Multiple"))
    ret_usd = to_float(meta.get("獲利金額_Return_USD"))
    bal = to_float(meta.get("帳戶餘額_Account_Balance"))
    risk_pct = to_float(meta.get("風險_Risk_Pct"))

    if raw_r is not None:
        # 若 R 欄位為 0 但獲利金額非 0，視為忘記填 R 而改用公式保底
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


def load_drc_records() -> list[dict]:
    records = []
    if not DRC_DIR.exists():
        return records
    for p in sorted(DRC_DIR.glob("*.md")):
        text = p.read_text(encoding="utf-8", errors="ignore")
        meta = parse_frontmatter(text)
        if meta.get("status", "").lower() == "example" or "範例" in p.name:
            continue
        d = parse_date_only(meta.get("date", ""))
        if d is None:
            continue
        score = to_float(meta.get("mental_score"), 0.0)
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


def eval_circuit_breaker(trades: list[dict], today: date) -> tuple[str, str]:
    """依 Allen 1016 規則判定熔斷與倉位徽章，回傳 (css_class, badge_text)"""
    if not trades:
        return "tb-badge-blue", "🧪 特訓準備中／待開首單"

    # 當日已平倉單（已按平倉時間升冪排序）
    today_trades = [t for t in trades if t["close_dt"].date() == today]
    # 檢查當日最大連虧（或當前連虧）是否達 3 單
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

    # 本週與上週範圍（週一至週日）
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
    allen_done: int,
    allen_tot: int,
    jeafx_done: int,
    jeafx_tot: int,
    pb_cnt: int,
    trades: list[dict],
) -> str:
    allen_pct = (allen_done / allen_tot * 100) if allen_tot else 0
    jeafx_pct = (jeafx_done / jeafx_tot * 100) if jeafx_tot else 0
    pb_target = 25 if pb_cnt < 25 else (50 if pb_cnt < 50 else 100)
    pb_pct = min(100.0, pb_cnt / pb_target * 100)

    n = len(trades)
    p1_cnt = min(n, 50)
    p2_cnt = max(0, min(n - 50, 50))
    tot100_pct = min(100.0, n / 100.0 * 100)

    if n > 0:
        comp_pct = sum(1 for t in trades if t["compliant"]) / n * 100
        losses = [t["r"] for t in trades if t["r"] < 0]
        wins = [t["r"] for t in trades if t["r"] > 0]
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
        comp_str = "--"
        avg_loss = "--"
        avg_win = "--"
        pf_str = "--"

    return f"""<div class="tb-kpi-grid">
<div class="tb-card">
<div class="tb-card-title"><span>📥 系統輸入與圖庫</span><span class="tb-card-tag">20% 輸入</span></div>
<div class="tb-metric-row"><div class="tb-metric-head"><span>Allen 主線完課</span><span class="tb-metric-val">{allen_done}/{allen_tot} ({allen_pct:.0f}%)</span></div><div class="tb-bar-track"><div class="tb-bar-fill tb-fill-blue" style="width: {allen_pct:.1f}%;"></div></div></div>
<div class="tb-metric-row"><div class="tb-metric-head"><span>JeaFx 輔助進度</span><span class="tb-metric-val">{jeafx_done}/{jeafx_tot} ({jeafx_pct:.0f}%)</span></div><div class="tb-bar-track"><div class="tb-bar-fill tb-fill-purple" style="width: {jeafx_pct:.1f}%;"></div></div></div>
<div class="tb-metric-row"><div class="tb-metric-head"><span>A+ Playbook 圖庫</span><span class="tb-metric-val">{pb_cnt} / {pb_target} 張</span></div><div class="tb-bar-track"><div class="tb-bar-fill tb-fill-amber" style="width: {pb_pct:.1f}%;"></div></div></div>
</div>
<div class="tb-card">
<div class="tb-card-title"><span>🎯 90 天特訓百單</span><span class="tb-card-tag">60% 實作</span></div>
<div class="tb-metric-row"><div class="tb-metric-head"><span>百單總進度</span><span class="tb-metric-val">{n} / 100 筆 ({tot100_pct:.0f}%)</span></div><div class="tb-bar-track"><div class="tb-bar-fill tb-fill-green" style="width: {tot100_pct:.1f}%;"></div></div></div>
<div class="tb-metric-row"><div class="tb-metric-head"><span>Phase 1 重播模擬</span><span class="tb-metric-val">{p1_cnt} / 50 筆</span></div><div class="tb-bar-track"><div class="tb-bar-fill tb-fill-blue" style="width: {p1_cnt / 50 * 100:.1f}%;"></div></div></div>
<div class="tb-metric-row"><div class="tb-metric-head"><span>Phase 2 實時模擬</span><span class="tb-metric-val">{p2_cnt} / 50 筆</span></div><div class="tb-bar-track"><div class="tb-bar-fill tb-fill-purple" style="width: {p2_cnt / 50 * 100:.1f}%;"></div></div></div>
</div>
<div class="tb-card">
<div class="tb-card-title"><span>🧭 五大北極星</span><span class="tb-card-tag">20% 覆盤</span></div>
<div class="tb-star-grid">
<div class="tb-star-item"><div class="tb-star-label">行為合規率 (≥95%)</div><div class="tb-star-num">{comp_str}</div></div>
<div class="tb-star-item"><div class="tb-star-label">Profit Factor (>2.0)</div><div class="tb-star-num">{pf_str}</div></div>
<div class="tb-star-item"><div class="tb-star-label">平均虧損 (≤-0.5R)</div><div class="tb-star-num">{avg_loss}</div></div>
<div class="tb-star-item"><div class="tb-star-label">平均獲利 (≥+1.5R)</div><div class="tb-star-num">{avg_win}</div></div>
</div>
</div>
</div>"""


def render_drc_chart_html(drcs: list[dict]) -> str:
    last7 = drcs[-7:]
    cols = []
    # 不足 7 根補左側占位空柱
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


def replace_marker(text: str, marker_name: str, new_body: str) -> str:
    pat = re.compile(
        rf"(<!-- AUTO:{marker_name}_START -->\s*\n).*?(\n\s*<!-- AUTO:{marker_name}_END -->)",
        re.S,
    )
    if not pat.search(text):
        raise RuntimeError(f"找不到標記區間: AUTO:{marker_name}")
    return pat.sub(lambda m: f"{m.group(1)}{new_body}{m.group(2)}", text, count=1)


def main() -> int:
    if not WORKBENCH_PATH.exists():
        print(f"ERROR: 找不到工作臺檔案: {WORKBENCH_PATH}")
        return 1

    text = WORKBENCH_PATH.read_text(encoding="utf-8")
    meta = parse_frontmatter(text)
    active_account = meta.get("active_account", "Replay 重播").strip()
    today = date.today()
    today_str = today.strftime("%Y-%m-%d")

    # 模組 1：課程 + Playbook + 已平倉交易
    allen_done, allen_tot = count_course_progress(VAULT_ROOT / "Allen")
    jeafx_done, jeafx_tot = count_course_progress(VAULT_ROOT / "JeaFx")
    pb_cnt = count_playbook_cards()
    trades = load_closed_trades(active_account)

    # 模組 2：近 7 日 DRC 與明日目標
    drcs = load_drc_records()
    latest_goal = ""
    if drcs and drcs[-1]["goal"]:
        latest_goal = f"（{drcs[-1]['date'].strftime('%m/%d')} DRC）{drcs[-1]['goal']}"
    else:
        latest_goal = "尚無真實 DRC 紀錄，請於今日收盤完成第一份每日成績單！"

    # 模組 3：1016 熔斷與倉位徽章
    badge_cls, badge_txt = eval_circuit_breaker(trades, today)

    # 組合各自動區內容
    hero_meta_html = (
        f"📅 {today_str} ｜ 🧭 Gate 2 → Gate 3 Phase 1<br>\n"
        f"🔒 鎖死配置：動能回流 1/2 式 ｜ XAUUSD / US100 ｜ 帳戶：{active_account}"
    )
    hero_badge_html = f'<div class="tb-badge {badge_cls}">{badge_txt}</div>'
    kpi_html = render_kpi_html(allen_done, allen_tot, jeafx_done, jeafx_tot, pb_cnt, trades)
    drc_goal_html = (
        '<div class="tb-goal-box">\n'
        '<div class="tb-goal-label">🎯 今日唯一過程目標（來自最新 DRC）</div>\n'
        f"<div>{latest_goal}</div>\n"
        "</div>"
    )
    drc_chart_html = render_drc_chart_html(drcs)

    new_text = text
    new_text = replace_marker(new_text, "HERO_META", hero_meta_html)
    new_text = replace_marker(new_text, "HERO_BADGE", hero_badge_html)
    new_text = replace_marker(new_text, "KPI", kpi_html)
    new_text = replace_marker(new_text, "DRC_GOAL", drc_goal_html)
    new_text = replace_marker(new_text, "DRC_CHART", drc_chart_html)

    # 模組 4：跨日順延冪等性（僅當 today > LAST_ROLLOVER 時才搬運未勾選臨時待辦與 DRC 缺項）
    roll_m = re.search(r"<!-- LAST_ROLLOVER:\s*(\d{4}-\d{2}-\d{2})\s*-->", new_text)
    rollover_did_run = False
    if roll_m:
        last_roll = parse_date_only(roll_m.group(1))
        if last_roll is not None and today > last_roll:
            carry_items = []
            # 1) 抓取「今日臨時待辦」區未勾選的 - [ ]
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
            # 2) 抓取最新一份非範例 DRC 中未勾選的補建檔項（關鍵字過濾避免帶入每日例行提醒）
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
            new_text = re.sub(
                r"<!-- LAST_ROLLOVER:\s*\d{4}-\d{2}-\d{2}\s*-->",
                f"<!-- LAST_ROLLOVER: {today_str} -->",
                new_text,
                count=1,
            )
            rollover_did_run = True

    WORKBENCH_PATH.write_text(new_text, encoding="utf-8")
    print(f"OK 工作臺已更新: {WORKBENCH_PATH.name}")
    print(f"   帳戶={active_account} | 已平倉單={len(trades)} | DRC={len(drcs)} | Playbook={pb_cnt} | Allen={allen_done}/{allen_tot} | JeaFx={jeafx_done}/{jeafx_tot}")
    print(f"   徽章={badge_txt} | 跨日順延觸發={rollover_did_run}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
