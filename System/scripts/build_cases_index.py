"""建置全庫實戰案例正規化索引（System/cases-index.json）。

掃描 Allen 回放筆記與社群補充筆記中的實盤案例表格，
並與「三大策略實戰案例精選庫.md」進行去重合併與精選標記。
"""

import json
import os
import re
import urllib.parse
from collections import Counter
from datetime import datetime, timezone, timedelta
from pathlib import Path

VAULT_DIR = Path(r"C:\Trading Vault")
OUT_JSON = VAULT_DIR / "System" / "cases-index.json"

LINK_RE = re.compile(r"\[([^\]]+)\]\((file:///[^)]+)\)")


def parse_ts_seconds(ts_raw: str) -> int:
    s = re.sub(r"[^0-9:]", "", str(ts_raw or ""))
    parts = [int(p) for p in s.split(":") if p.isdigit()]
    if len(parts) == 2:
        return parts[0] * 60 + parts[1]
    if len(parts) == 3:
        return parts[0] * 3600 + parts[1] * 60 + parts[2]
    return 0


def load_gdrive_lookup() -> tuple[dict[str, str], dict[str, str]]:
    """從 live_to_gdrive_map.json 建立本機路徑與檔名對照表。"""
    by_path: dict[str, str] = {}
    by_name: dict[str, str] = {}
    live_path = VAULT_DIR / "System" / "live_to_gdrive_map.json"
    if not live_path.exists():
        return by_path, by_name
    try:
        lv = json.loads(live_path.read_text(encoding="utf-8"))
        for item in lv.get("items", []):
            fid = item.get("gdrive_file_id")
            if not fid:
                continue
            lp = str(item.get("local_path") or "").replace("\\", "/").lower()
            fn = str(item.get("mp4_name") or item.get("file_name") or "").lower()
            if lp:
                by_path[lp] = fid
            if fn:
                by_name[fn] = fid
    except Exception:
        pass
    return by_path, by_name


def url_to_local_path(file_url: str) -> str:
    raw = file_url[len("file:///"):] if file_url.startswith("file:///") else file_url
    raw = raw.split("#")[0]
    return urllib.parse.unquote(raw).replace("\\", "/")


def classify_strategy(asset_col: str, reason_col: str = "") -> list[str]:
    """嚴格單一主策略判定：標題明寫優先，其次依內文核心架構計分（避免 5M 輔助共振詞誤貼多標）。"""
    a = str(asset_col or "").upper()
    r = str(reason_col or "").upper()

    # 1. 標題明確宣告主策略（最高優先）
    if any(k in a for k in ["動能回流", "動能回調", "REV", "第一招", "第二招", "第三招", "第四招", "第1招", "第2招", "第3招", "第4招"]):
        return ["REV"]
    if any(k in a for k in ["動能壓縮", "壓縮破位", "壓縮突破", "BRK", "破位", "突破"]):
        return ["BRK"]
    if any(k in a for k in ["流動性", "V7", "LIQ", "掃蕩", "PO3", "海龜湯"]):
        return ["LIQ"]

    # 2. 內文核心主策略計分（強核心詞 +3，輔助詞 +1；移除通用的樞軸線）
    scores = {"REV": 0, "BRK": 0, "LIQ": 0}
    rev_strong = ["動能回流", "動能回調", "REV", "第一招", "第二招", "第三招", "第四招", "第1招", "第2招", "第3招", "第4招", "EMA50", "EMA 50", "回踩50", "回調50"]
    brk_strong = ["動能壓縮", "壓縮破位", "壓縮突破", "壓縮破壞", "內縮直破", "二次壓縮", "BRK", "趨勢線破壞", "破位回調", "假破回內", "8EMA", "21EMA", "200SMA"]
    brk_weak = ["破位", "突破"]
    liq_strong = ["V7.0", "V7", "流動性系統", "外部流動性", "內部流動性", "雙向清掃", "掃流動性", "流動性掃", "PO3", "威科夫", "LIQ", "SWEEP", "掃損"]
    liq_weak = ["流動性", "ORDER BLOCK", "ORDER FLOW", "訂單塊", "破壞塊", "失衡區", "FVG", "OB", "OTE"]

    for k in rev_strong:
        if k in r:
            scores["REV"] += 3
    for k in brk_strong:
        if k in r:
            scores["BRK"] += 3
    for k in brk_weak:
        if k in r:
            scores["BRK"] += 1
    for k in liq_strong:
        if k in r:
            scores["LIQ"] += 3
    for k in liq_weak:
        if k in r:
            scores["LIQ"] += 1

    best_strat, best_score = max(scores.items(), key=lambda kv: kv[1])
    if best_score > 0:
        return [best_strat]
    return ["OTHER"]


NEG_GRADE_RE = re.compile(r"(?:非|不是|不算|未達|非屬|低於|無)\s*(?:A\+\+\+|A\+\+|A\+|A\s*級|B\+|B\s*級)", re.IGNORECASE)


def extract_grade(decision_col: str, full_row: str) -> str:
    for src in (decision_col, full_row):
        cleaned = NEG_GRADE_RE.sub("", src)
        for pat, label in [
            (r"A\+\+\+", "A+++"),
            (r"A\+\+", "A++"),
            (r"A\+", "A+"),
            (r"A\s*級", "A 級"),
            (r"B\+", "B+"),
            (r"B\s*級", "B 級"),
            (r"C\s*級", "C 級"),
            (r"D\s*級", "D 級"),
            (r"E\s*級", "E 級"),
        ]:
            if re.search(pat, cleaned, re.IGNORECASE):
                return label

    d = decision_col
    if any(x in d for x in ["🟢", "✅", "🎯", "🔥", "已做", "獲利", "進場", "做多", "做空", "掛單"]):
        if any(x in d for x in ["嚴禁", "禁", "放棄", "跳過", "不可"]):
            return "🔴 跳過"
        return "🟢 執行"
    if any(x in d for x in ["🔴", "⏭️", "❌", "🚫", "跳過", "放棄", "迴避", "嚴禁", "錯過", "不追", "不進", "停手"]):
        return "🔴 跳過"
    if any(x in d for x in ["🟡", "⏳", "⚠️", "等", "觀察", "待定", "觀望"]):
        return "🟡 觀察"
    return "📌 其他"


def clean_md(s: str) -> str:
    s = re.sub(r"\*\*([^*]+)\*\*", r"\1", s)
    s = re.sub(r"`([^`]+)`", r"\1", s)
    return s.strip()


def build_index() -> dict:
    by_path, by_name = load_gdrive_lookup()

    target_files: list[Path] = []
    live_dir = VAULT_DIR / "Allen" / "回放《直播交易》+ 《交易解剖》"
    for root, dirs, files in os.walk(live_dir):
        dirs[:] = [d for d in dirs if d not in ("詳錄", "逐字稿")]
        for f in files:
            if f.endswith(".md") and f != "MOC_AL_Live.md":
                target_files.append(Path(root) / f)

    extra = VAULT_DIR / "Allen" / "Allen_社群補充" / "《社群貼文》1201 - 錯過交易後的市場回顧與等待（整理）.md"
    if extra.exists():
        target_files.append(extra)

    target_files.sort()

    notes_list: list[dict] = []
    note_idx_map: dict[str, int] = {}
    videos_list: list[dict] = []
    video_idx_map: dict[str, int] = {}

    def get_note_idx(rel_path: str, title: str, folder: str) -> int:
        if rel_path not in note_idx_map:
            note_idx_map[rel_path] = len(notes_list)
            notes_list.append({"path": rel_path, "title": title, "folder": folder})
        return note_idx_map[rel_path]

    def get_video_idx(local_path: str) -> int:
        norm = local_path.lower()
        if norm not in video_idx_map:
            fid = by_path.get(norm) or by_name.get(Path(local_path).name.lower())
            gdrive = f"https://drive.google.com/file/d/{fid}/view" if fid else ""
            video_idx_map[norm] = len(videos_list)
            videos_list.append({"local": local_path, "gdrive": gdrive})
        return video_idx_map[norm]

    cases: list[dict] = []

    for fp in target_files:
        rel = fp.relative_to(VAULT_DIR).as_posix()
        folder = fp.parent.name
        note_title = fp.stem.removesuffix("(整理)").removesuffix("（整理）").strip()
        n_idx = get_note_idx(rel, note_title, folder)

        lines = fp.read_text(encoding="utf-8", errors="ignore").splitlines()
        for raw in lines:
            s = raw.strip()
            if not s.startswith("|") or s.startswith("|---") or "file:///" not in s:
                continue
            if "品種" in s and "決策" in s:
                continue

            cols = [c.strip() for c in s.strip("|").split("|")]
            if len(cols) < 4:
                continue

            col_asset = clean_md(cols[0])
            col_decision = clean_md(cols[1])
            col_reason = clean_md(cols[2])
            m = LINK_RE.search(cols[3]) or LINK_RE.search(s)
            if not m:
                continue

            time_label = m.group(1).replace("▶", "").strip()
            sec = parse_ts_seconds(time_label)
            local_vid = url_to_local_path(m.group(2).strip())
            v_idx = get_video_idx(local_vid)

            cases.append({
                "id": len(cases) + 1,
                "n": n_idx,
                "v": v_idx,
                "sec": sec,
                "t": time_label,
                "a": col_asset,
                "d": col_decision,
                "g": extract_grade(col_decision, f"{col_asset} {col_reason}"),
                "s": classify_strategy(col_asset, col_reason),
                "r": col_reason,
                "f": False,
            })

    # Merge & deduplicate with 三大策略實戰案例精選庫.md
    pb_path = VAULT_DIR / "02_實戰練功與交易帳本" / "4_A+圖庫_PB" / "三大策略實戰案例精選庫.md"
    merged_hits = 0
    added_featured = 0

    if pb_path.exists():
        cur_strat = "OTHER"
        for raw in pb_path.read_text(encoding="utf-8", errors="ignore").splitlines():
            s = raw.strip()
            if s.startswith("## 一、REV"):
                cur_strat = "REV"
            elif s.startswith("## 二、BRK"):
                cur_strat = "BRK"
            elif s.startswith("## 三、LIQ"):
                cur_strat = "LIQ"
            if not s.startswith("|") or "file:///" not in s or s.startswith("|---"):
                continue

            cols = [c.strip() for c in s.strip("|").split("|")]
            if len(cols) < 4:
                continue
            m = LINK_RE.search(cols[3])
            if not m:
                continue

            src_title = clean_md(cols[0])
            asset_txt = clean_md(cols[1])
            reason_txt = clean_md(cols[2])
            tlabel = m.group(1).replace("▶", "").strip()
            sec = parse_ts_seconds(tlabel)
            local_vid = url_to_local_path(m.group(2).strip())
            vid_name = Path(local_vid).name.lower()
            is_aplus = "A+" in src_title

            # Match existing case by same video file & timestamp within 180s
            best = None
            best_diff = 999999
            for c in cases:
                cname = Path(videos_list[c["v"]]["local"]).name.lower()
                if cname == vid_name:
                    diff = abs(c["sec"] - sec)
                    if diff <= 180 and diff < best_diff:
                        best = c
                        best_diff = diff

            if best is not None:
                if cur_strat in ("REV", "BRK", "LIQ"):
                    best["s"] = [cur_strat]
                if best["g"] in ("A+++", "A++", "A+", "A 級", "🟢 執行"):
                    best["f"] = True
                    if is_aplus and best["g"] == "🟢 執行":
                        best["g"] = "A+"
                    merged_hits += 1
            else:
                # Fallback: check 0718 note if matching
                note_rel = "02_實戰練功與交易帳本/4_A+圖庫_PB/三大策略實戰案例精選庫.md"
                note_folder = "精選補充"
                if "0718" in src_title:
                    cand = VAULT_DIR / "Allen" / "回放《直播交易》+ 《交易解剖》" / "2026 第三季度" / "《交易解剖》0718 - 大家都做的A+級交易(整理).md"
                    if cand.exists():
                        note_rel = cand.relative_to(VAULT_DIR).as_posix()
                        note_folder = "2026 第三季度"
                n_idx = get_note_idx(note_rel, src_title.replace("★A+", "").strip(), note_folder)
                v_idx = get_video_idx(local_vid)
                cases.append({
                    "id": len(cases) + 1,
                    "n": n_idx,
                    "v": v_idx,
                    "sec": sec,
                    "t": tlabel,
                    "a": asset_txt,
                    "d": "★ 精選實戰案例" + (" (A+)" if is_aplus else ""),
                    "g": "A+" if is_aplus else "🟢 執行",
                    "s": [cur_strat],
                    "r": reason_txt,
                    "f": True,
                })
                added_featured += 1

    tz = timezone(timedelta(hours=8))
    grade_cnt = Counter(c["g"] for c in cases)
    strat_cnt = Counter(st for c in cases for st in c["s"])

    payload = {
        "version": 1,
        "generatedAt": datetime.now(tz).isoformat(timespec="seconds"),
        "stats": {
            "total": len(cases),
            "featured": sum(1 for c in cases if c["f"]),
            "mergedHits": merged_hits,
            "addedFeatured": added_featured,
            "notesCount": len(notes_list),
            "videosCount": len(videos_list),
            "grades": dict(grade_cnt),
            "strategies": dict(strat_cnt),
        },
        "notes": notes_list,
        "videos": videos_list,
        "cases": cases,
    }
    return payload


def main() -> int:
    payload = build_index()
    tmp = OUT_JSON.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(payload, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    os.replace(tmp, OUT_JSON)
    st = payload["stats"]
    print(f"Generated {OUT_JSON} ({OUT_JSON.stat().st_size:,} bytes)")
    print(f"Total cases: {st['total']} (featured={st['featured']}, merged={st['mergedHits']}, added={st['addedFeatured']})")
    print(f"Notes: {st['notesCount']}, Videos: {st['videosCount']}")
    print("Strategies:", st["strategies"])
    print("Grades:", st["grades"])
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
