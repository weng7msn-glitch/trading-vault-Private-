# -*- coding: utf-8 -*-
"""
Trading Vault 0-Token 本地微切片檢索器（SQLite FTS5 trigram + 短詞回退 + 雙系統隔離）
設計原則：
  1. 零外部依賴（僅用 Python 標準庫 sqlite3 / json / re / argparse）
  2. 資料庫放於本機非 OneDrive 路徑，徹底杜絕 OneDrive 同步鎖檔衝突
  3. 預設只搜黃金層（L0 憲法 / L1 五大分卷 / L2 整理作戰卡），排除 75% 冷檔與雜訊
  4. 按 Markdown 標題（## / ###）微切片，硬鎖輸出 Token 上限（預設 1500 tokens）
  5. 命中舊課自動掛載集中式版本覆蓋紅字警告（零侵入既有筆記）
"""
import argparse
import json
import os
import re
import sqlite3
import sys
import time

VAULT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OVERRIDES_FP = os.path.join(VAULT_DIR, "System", "vault_overrides.json")
LOCAL_DB_DIR = os.path.join(os.environ.get("LOCALAPPDATA") or os.path.expanduser("~"), "TradingVaultIndex")
DB_PATH = os.path.join(LOCAL_DB_DIR, "vault_chunks_fts5.db")


def est_tokens(text: str) -> int:
    return max(1, int(len(text.encode("utf-8")) / 2.6))


def load_rules() -> dict:
    with open(OVERRIDES_FP, "r", encoding="utf-8") as f:
        return json.load(f)


def classify_file(rel_path: str, rules: dict):
    """回傳 (system, layer, is_cold, warning)"""
    norm = rel_path.replace("/", "\\")
    parts = norm.split("\\")
    top = parts[0] if parts else ""

    # 判定排除目錄 / 排除子字串
    for ex_dir in rules.get("exclude_dirs", []):
        if ex_dir in parts:
            return None, None, True, ""
    for ex_sub in rules.get("exclude_path_substrings", []):
        if ex_sub.replace("/", "\\") in norm:
            return None, None, True, ""

    # 判定戰區系統
    if top == "JLaw" or "jlaw" in norm.lower():
        system = "jlaw"
    elif top == "Vesper" or "vesper" in norm.lower():
        system = "vesper"
    elif top == "JeaFx" or "jeafx" in norm.lower():
        system = "jeafx"
    elif top in ("Allen", "01_我的交易憲法與SOP", "02_實戰練功與交易帳本") or "交易倫" in norm or "Allen" in norm:
        system = "allen"
    else:
        system = "shared"

    # 判定冷層（L3 詳錄 / 逐字稿）
    is_cold = any(sub.replace("/", "\\") in norm for sub in rules.get("cold_path_substrings", []))

    # 判定層級權重 (L0=4, L1=3, L2=2, L3=1)
    fn = os.path.basename(norm)
    if "00_AI_最新規則憲法" in fn:
        layer = "L0"
    elif "Allen/交易倫_五大分卷" in norm or fn in ("0_交易員總控台.md", "3_頂級交易員養成SOP.md"):
        layer = "L1"
    elif is_cold:
        layer = "L3"
    else:
        layer = "L2"

    # 集中式版本覆蓋警告
    warnings = []
    for ov in rules.get("overrides", []):
        if ov["match_substring"] in norm:
            warnings.append(ov["warning"])
    warning = " | ".join(warnings)
    return system, layer, is_cold, warning


def split_markdown_chunks(text: str, rel_path: str):
    """依 ## / ### 標題切為精細語意微切片，保留精確起始／結束行號"""
    lines = text.splitlines()
    # 略過開頭 YAML frontmatter，但抽取 title / tags 作為文件頭摘要
    start_idx = 0
    doc_title = os.path.splitext(os.path.basename(rel_path))[0]
    if lines and lines[0].strip() == "---":
        for i in range(1, min(len(lines), 60)):
            if lines[i].strip() == "---":
                start_idx = i + 1
                break
            m = re.match(r"^title:\s*(.+)$", lines[i].strip())
            if m:
                doc_title = m.group(1).strip().strip('"').strip("'")

    chunks = []
    cur_heading = doc_title
    cur_start = start_idx + 1
    cur_lines = []

    heading_re = re.compile(r"^(#{1,3})\s+(.+)$")

    def flush(end_line):
        body = "\n".join(cur_lines).strip()
        if len(body) >= 15:
            # 若單段超過 2400 字元，切分防超長單段
            if len(body) > 2400:
                body = body[:2400] + "\n...(略，請依行號精準讀取)..."
            chunks.append({
                "heading": cur_heading,
                "start_line": cur_start,
                "end_line": end_line,
                "body": body,
                "tokens": est_tokens(cur_heading + "\n" + body),
            })

    for idx in range(start_idx, len(lines)):
        ln = lines[idx]
        m = heading_re.match(ln)
        if m:
            flush(idx)
            cur_heading = m.group(2).strip()
            cur_start = idx + 1
            cur_lines = [ln]
        else:
            cur_lines.append(ln)
    flush(len(lines))
    return chunks


def rebuild_index() -> dict:
    t0 = time.time()
    os.makedirs(LOCAL_DB_DIR, exist_ok=True)
    rules = load_rules()

    if os.path.exists(DB_PATH):
        os.remove(DB_PATH)

    conn = sqlite3.connect(DB_PATH)
    cur = conn.cursor()
    cur.execute("PRAGMA journal_mode=OFF;")
    cur.execute("PRAGMA synchronous=OFF;")

    cur.execute("""
        CREATE TABLE chunks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            rel_path TEXT NOT NULL,
            system TEXT NOT NULL,
            layer TEXT NOT NULL,
            is_cold INTEGER NOT NULL,
            warning TEXT NOT NULL,
            heading TEXT NOT NULL,
            start_line INTEGER NOT NULL,
            end_line INTEGER NOT NULL,
            tokens INTEGER NOT NULL,
            body TEXT NOT NULL
        );
    """)
    # 使用 SQLite 原生 trigram 分詞器，0 依賴支援繁簡中文與英文子字串毫秒檢索
    cur.execute("""
        CREATE VIRTUAL TABLE chunks_fts USING fts5(
            heading,
            body,
            rel_path,
            content='chunks',
            content_rowid='id',
            tokenize='trigram'
        );
    """)

    stats = {"files_indexed": 0, "files_skipped": 0, "chunks_hot": 0, "chunks_cold": 0, "by_system": {}}
    rows = []

    for root, dirs, files in os.walk(VAULT_DIR):
        dirs[:] = [d for d in dirs if d not in rules.get("exclude_dirs", [])]
        for fn in files:
            if not fn.endswith(".md"):
                continue
            fp = os.path.join(root, fn)
            rel = os.path.relpath(fp, VAULT_DIR)
            system, layer, is_cold, warning = classify_file(rel, rules)
            if system is None:
                stats["files_skipped"] += 1
                continue
            try:
                with open(fp, "r", encoding="utf-8", errors="ignore") as f:
                    txt = f.read()
            except Exception:
                stats["files_skipped"] += 1
                continue

            file_chunks = split_markdown_chunks(txt, rel)
            stats["files_indexed"] += 1
            stats["by_system"][system] = stats["by_system"].get(system, 0) + 1
            for ch in file_chunks:
                if is_cold:
                    stats["chunks_cold"] += 1
                else:
                    stats["chunks_hot"] += 1
                rows.append((
                    rel, system, layer, 1 if is_cold else 0, warning,
                    ch["heading"], ch["start_line"], ch["end_line"], ch["tokens"], ch["body"],
                ))

    cur.executemany("""
        INSERT INTO chunks (rel_path, system, layer, is_cold, warning, heading, start_line, end_line, tokens, body)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, rows)
    cur.execute("INSERT INTO chunks_fts(chunks_fts) VALUES('rebuild');")
    conn.commit()
    conn.close()

    stats["elapsed_sec"] = round(time.time() - t0, 2)
    stats["db_kb"] = round(os.path.getsize(DB_PATH) / 1024, 1)
    return stats


def search_vault(queries, system="allen", include_cold=False, top_k=5, max_tokens=1500, exclude_file="", per_file=2, strict_system=False):
    if not os.path.exists(DB_PATH):
        rebuild_index()

    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    cur = conn.cursor()

    layer_weight = {"L0": 4.0, "L1": 2.4, "L2": 1.6, "L3": 0.7}

    # 切分所有傳入的查詢字串（支援多同義詞同時搜尋）
    terms = []
    for q in queries:
        for tok in re.split(r"[\s,，、/|]+", q.strip()):
            tok = tok.strip()
            if tok:
                terms.append(tok)
    if not terms:
        conn.close()
        return []

    where_parts = []
    params = []
    if system in ("allen", "jlaw", "vesper", "jeafx"):
        if strict_system:
            where_parts.append("c.system = ?")
        else:
            where_parts.append("c.system IN (?, 'shared')")
        params.append(system)
    if not include_cold:
        where_parts.append("c.is_cold = 0")
    if exclude_file:
        ex_norm = exclude_file.replace("/", "\\").lstrip("\\")
        where_parts.append("LOWER(c.rel_path) != LOWER(?)")
        params.append(ex_norm)
    base_where = " AND ".join(where_parts) if where_parts else "1=1"

    # 收集候選段落 ID：長度 >= 3 走 FTS5 trigram 毫秒索引；1~2 字短詞走 LIKE 回退
    cand_scores = {}

    for term in terms:
        if len(term) >= 3:
            fts_q = '"' + term.replace('"', '""') + '"'
            sql = f"""
                SELECT c.id, c.layer, c.heading, c.body, c.rel_path, bm25(chunks_fts) AS rank
                FROM chunks_fts
                JOIN chunks c ON chunks_fts.rowid = c.id
                WHERE chunks_fts MATCH ? AND {base_where}
                LIMIT 60
            """
            try:
                for r in cur.execute(sql, [fts_q] + params):
                    cid = r["id"]
                    base = 10.0 + max(0.0, -float(r["rank"]))
                    if term.lower() in r["heading"].lower() or term.lower() in r["rel_path"].lower():
                        base *= 1.8
                    cand_scores[cid] = cand_scores.get(cid, 0.0) + base * layer_weight.get(r["layer"], 1.0)
            except sqlite3.OperationalError:
                pass
        else:
            like_pat = f"%{term}%"
            sql = f"""
                SELECT c.id, c.layer, c.heading, c.rel_path
                FROM chunks c
                WHERE (c.heading LIKE ? OR c.body LIKE ? OR c.rel_path LIKE ?) AND {base_where}
                LIMIT 60
            """
            for r in cur.execute(sql, [like_pat, like_pat, like_pat] + params):
                cid = r["id"]
                base = 12.0 if (term.lower() in r["heading"].lower() or term.lower() in r["rel_path"].lower()) else 7.0
                cand_scores[cid] = cand_scores.get(cid, 0.0) + base * layer_weight.get(r["layer"], 1.0)

    if not cand_scores:
        conn.close()
        return []

    # 依總分排序（多關鍵字同時命中的段落分數自動累加躍升至最頂端！）
    pool_limit = max(top_k * 6, 30)
    top_ids = [cid for cid, _ in sorted(cand_scores.items(), key=lambda x: x[1], reverse=True)[:pool_limit]]
    placeholders = ",".join("?" for _ in top_ids)
    row_map = {
        r["id"]: dict(r)
        for r in cur.execute(f"SELECT * FROM chunks WHERE id IN ({placeholders})", top_ids)
    }
    conn.close()

    # 嚴格遵守 Token 預算硬上限與每檔段落上限防單檔霸屏
    results = []
    used_tokens = 0
    per_file_cnt = {}
    max_per_file = max(1, int(per_file))

    for cid in top_ids:
        if len(results) >= top_k:
            break
        r = row_map[cid]
        fp = r["rel_path"]
        if per_file_cnt.get(fp, 0) >= max_per_file:
            continue
        body = r["body"]
        tok = r["tokens"]
        remain = max_tokens - used_tokens
        if remain < 120:
            break
        if tok > remain:
            # 依剩餘預算精準截斷
            max_bytes = int(remain * 2.4)
            body = body.encode("utf-8")[:max_bytes].decode("utf-8", errors="ignore") + "\n...(達 Token 上限自動截斷)..."
            tok = est_tokens(body)
        r["body"] = body
        r["out_tokens"] = tok
        r["score"] = round(cand_scores[cid], 1)
        results.append(r)
        used_tokens += tok
        per_file_cnt[fp] = per_file_cnt.get(fp, 0) + 1

    return results


def main():
    parser = argparse.ArgumentParser(description="Trading Vault 0-Token 微切片檢索器")
    parser.add_argument("--rebuild", action="store_true", help="重建本機 SQLite FTS5 索引")
    parser.add_argument("-q", "--queries", nargs="+", default=[], help="檢索關鍵字（建議傳 2~3 個同義詞）")
    parser.add_argument("--system", choices=["allen", "jlaw", "vesper", "jeafx", "all"], default="allen", help="戰區隔離（預設 allen）")
    parser.add_argument("--strict-system", action="store_true", help="嚴格限縮於指定戰區，不混入 shared")
    parser.add_argument("--cold", action="store_true", help="納入 L3 冷層（詳錄與逐字稿）")
    parser.add_argument("--top-k", type=int, default=5, help="最多回傳段落數（預設 5）")
    parser.add_argument("--max-tokens", type=int, default=1500, help="硬鎖輸出 Token 上限（預設 1500）")
    parser.add_argument("--exclude-file", default="", help="排除指定相對路徑檔案（供 /connect 避免命中自身）")
    parser.add_argument("--per-file", type=int, default=2, help="單一檔案最多回傳段落數（預設 2；找關聯建議設 1）")
    parser.add_argument("--json", action="store_true", help="以結構化 JSON 格式輸出（供 Skill / 腳本解析）")
    args = parser.parse_args()

    if args.rebuild:
        st = rebuild_index()
        if not args.json or not args.queries:
            print(f"[REBUILD OK] 索引檔: {DB_PATH} ({st['db_kb']} KB) | 耗時 {st['elapsed_sec']}s")
            print(f"  納入檔案: {st['files_indexed']} 檔（排除雜訊/黑洞: {st['files_skipped']} 檔）")
            print(f"  微切片數: 黃金熱層(L0-L2)={st['chunks_hot']} 段｜冷層(L3)={st['chunks_cold']} 段 | 分區={st['by_system']}")
        if not args.queries:
            return

    if not args.queries:
        parser.print_help()
        return

    t0 = time.time()
    hits = search_vault(
        args.queries,
        system=args.system,
        include_cold=args.cold,
        top_k=args.top_k,
        max_tokens=args.max_tokens,
        exclude_file=args.exclude_file,
        per_file=args.per_file,
        strict_system=args.strict_system,
    )
    ms = int((time.time() - t0) * 1000)
    tot_tok = sum(h["out_tokens"] for h in hits)
    if args.json:
        payload = {
            "system": args.system,
            "cold": args.cold,
            "exclude_file": args.exclude_file,
            "per_file": args.per_file,
            "elapsed_ms": ms,
            "total_tokens": tot_tok,
            "count": len(hits),
            "hits": [
                {
                    "rel_path": h["rel_path"],
                    "system": h["system"],
                    "layer": h["layer"],
                    "heading": h["heading"],
                    "start_line": h["start_line"],
                    "end_line": h["end_line"],
                    "score": h["score"],
                    "out_tokens": h["out_tokens"],
                    "warning": h["warning"],
                    "body": h["body"],
                }
                for h in hits
            ],
        }
        print(json.dumps(payload, ensure_ascii=False, indent=2))
        return

    print(f"=== Vault 微切片檢索 | system={args.system} | cold={args.cold} | 命中 {len(hits)} 段 | 約 {tot_tok} tokens | {ms}ms ===")
    for idx, h in enumerate(hits, 1):
        print(f"\n[{idx}] [{h['layer']}] {h['rel_path']}#L{h['start_line']}-L{h['end_line']} (score={h['score']}, ~{h['out_tokens']} tok)")
        if h["warning"]:
            print(f"    {h['warning']}")
        print(h["body"])


if __name__ == "__main__":
    main()
