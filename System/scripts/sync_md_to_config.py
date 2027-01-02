#!/usr/bin/env python3
"""
從唯一編輯本體 Markdown 同步至 System/trading-os-config.json。
解析來源：01_我的交易憲法與SOP/Trading_OS_策略聖經與實戰手冊(編輯即同步工作台).md
"""
from __future__ import annotations

import json
import os
import re
from pathlib import Path

VAULT_ROOT = Path(__file__).resolve().parents[2]
MD_PATH = VAULT_ROOT / "01_我的交易憲法與SOP" / "Trading_OS_策略聖經與實戰手冊(編輯即同步工作台).md"
CFG_PATH = VAULT_ROOT / "System" / "trading-os-config.json"


def _strip_diag_comment(s: str) -> tuple[str, str]:
    m = re.search(r"<!--\s*diag:([a-zA-Z0-9_]+)\s*-->", s)
    if not m:
        return s.strip(), ""
    clean = (s[:m.start()] + s[m.end():]).strip()
    return clean, m.group(1)


def _strip_md_bold(s: str) -> str:
    return re.sub(r"\*\*(.+?)\*\*", r"\1", s).strip()


def _clean_source_label(s: str) -> str:
    """剝除 MD 內嵌的 [📺](file:///...) 跳轉連結，保留純淨標籤給工作台 JSON。"""
    cleaned = re.sub(r"\s*\[(?:📺|⏯️)\]\(file:///[^)]*\)", "", s).strip()
    if cleaned and not cleaned.startswith("📺"):
        cleaned = "📺 " + cleaned
    return cleaned


def _extract_tri_from_lines(lines_list: list[str]) -> tuple[str, str]:
    """從 checks 子行提取 判/做 (caption) 與 禁 (guardrail)。"""
    judge = ""
    action = ""
    ban = ""
    for ln in lines_list:
        clean = _strip_md_bold(ln).replace("；", "，").strip()
        if clean.startswith("判：") or clean.startswith("判:"):
            judge = re.sub(r"^判[:：]\s*", "", clean).strip()
        elif clean.startswith("做：") or clean.startswith("做:"):
            action = re.sub(r"^做[:：]\s*", "", clean).strip()
        elif clean.startswith("禁：") or clean.startswith("禁:"):
            ban = re.sub(r"^禁[:：]\s*", "", clean).strip()
    cap_parts = []
    if judge:
        cap_parts.append(f"判：{judge}")
    if action:
        cap_parts.append(f"做：{action}")
    return "；".join(cap_parts), ban


def parse_unified_md(md_text: str, base_cfg: dict) -> dict:
    """將唯一 .md 解析並覆寫對應欄位至 base_cfg 的複本。"""
    cfg = json.loads(json.dumps(base_cfg, ensure_ascii=False))
    lines = md_text.splitlines()

    # 1. 解析 constitution (<!-- tos:constitution --> 到下一個 ---)
    const_map: dict[str, tuple[str, str]] = {}
    in_const = False
    cur_gkey = None
    cur_gtitle = ""
    for line in lines:
        if "<!-- tos:constitution -->" in line:
            in_const = True
            continue
        if in_const:
            if line.strip() == "---":
                break
            mh = re.match(r"^###\s+(g\d+)｜(.+)$", line.strip())
            if mh:
                cur_gkey = mh.group(1).strip()
                cur_gtitle = mh.group(2).strip()
                continue
            if cur_gkey and line.strip().startswith("- "):
                g_desc = re.sub(r"\s*｜\s*出處：.*$", "", line.strip()[2:].strip()).strip()
                const_map[cur_gkey] = (cur_gtitle, g_desc)
                cur_gkey = None

    if len(const_map) >= 3:
        for item in cfg.get("constitution", []):
            k = item.get("key")
            if k in const_map:
                item["title"], item["desc"] = const_map[k]
    else:
        raise ValueError(f"開倉閘門解析不足（僅 {len(const_map)} 筆，預期 >= 3）")

    # 2. 解析三大策略 (<!-- tos:strategy:<id> -->)
    diag_synced_from_strategy: set[str] = set()
    strat_blocks: dict[str, list[str]] = {}
    cur_sid = None
    for line in lines:
        ms = re.search(r"<!--\s*tos:strategy:([a-zA-Z0-9_]+)\s*-->", line)
        if ms:
            cur_sid = ms.group(1)
            strat_blocks[cur_sid] = []
            continue
        if cur_sid:
            if line.strip().startswith("## ") and "tos:strategy:" not in line:
                cur_sid = None
                continue
            strat_blocks[cur_sid].append(line)

    for st in cfg.get("strategies", []):
        sid = st.get("id")
        if sid not in strat_blocks:
            raise ValueError(f"缺少策略區塊：tos:strategy:{sid}")
        blk = strat_blocks[sid]

        mode = None
        spec_idx = 0
        check_items: list[dict] = []
        sub_items: list[dict] = []
        tl_items: list[dict] = []
        cur_check = None

        for raw in blk:
            s = raw.strip()
            if s.startswith("> **核心鐵律**："):
                st["rule"] = s.split("：", 1)[1].strip()
                continue
            if s.startswith("> **出處**："):
                lbl = _clean_source_label(s.split("：", 1)[1].strip())
                if not isinstance(st.get("ruleSource"), dict):
                    st["ruleSource"] = {"label": lbl, "notePath": ""}
                else:
                    st["ruleSource"]["label"] = lbl
                continue
            if "<!-- tos:specs -->" in s:
                mode = "specs"
                continue
            if "<!-- tos:checks -->" in s:
                mode = "checks"
                continue
            if "<!-- tos:subSetups -->" in s:
                mode = "subSetups"
                cur_check = None
                continue
            if "<!-- tos:timeline -->" in s:
                mode = "timeline"
                continue
            if s == "---":
                mode = None
                cur_check = None
                continue

            if mode == "specs" and s.startswith("- **"):
                m = re.match(r"^- \*\*(.+?)\*\*：(.+)$", s)
                if m and spec_idx < len(st.get("specs", [])):
                    k_txt = m.group(1).strip()
                    rest = m.group(2).strip()
                    if " ｜ 📺" in rest:
                        v_txt, src_txt = rest.split(" ｜ 📺", 1)
                        src_txt = _clean_source_label("📺" + src_txt.strip())
                    elif " ｜ 出處：" in rest:
                        v_txt, src_txt = rest.split(" ｜ 出處：", 1)
                        src_txt = _clean_source_label(src_txt.strip())
                    else:
                        v_txt, src_txt = rest, ""
                    sp = st["specs"][spec_idx]
                    sp["k"] = k_txt
                    sp["v"] = v_txt.strip()
                    if src_txt:
                        sp["_srcLabel"] = src_txt
                        if isinstance(sp.get("source"), dict):
                            sp["source"]["label"] = src_txt
                    spec_idx += 1

            elif mode == "checks":
                if s.startswith("- [ ] ") or s.startswith("- [x] "):
                    body, dk = _strip_diag_comment(s[6:])
                    m = re.match(r"^\*\*(.+?)｜(.+?)\*\*$", body)
                    if m:
                        cur_check = {
                            "tag": m.group(1).strip(),
                            "title": m.group(2).strip(),
                            "diagramKey": dk,
                            "lines": [],
                        }
                        check_items.append(cur_check)
                elif cur_check is not None and re.match(r"^(?:\t+|  +)-\s+", raw):
                    chk_ln = s[2:].strip()
                    if not chk_ln.startswith("出處："):
                        cur_check["lines"].append(chk_ln)

            elif mode == "subSetups" and s.startswith("- **"):
                m = re.match(r"^- \*\*(.+?)\*\*(\s*<!--\s*diag:[a-zA-Z0-9_]+\s*-->)?：(.+)$", s)
                if m:
                    name = m.group(1).strip()
                    _, dk = _strip_diag_comment(m.group(2) or "")
                    desc = re.sub(r"\s*｜\s*出處：.*$", "", m.group(3).strip()).strip()
                    sub_items.append({"name": name, "diagramKey": dk, "desc": desc})

            elif mode == "timeline" and s.startswith("- **"):
                m = re.match(r"^- \*\*(.+?)\*\*(\s*<!--\s*diag:[a-zA-Z0-9_]+\s*-->)?：(.+)$", s)
                if m:
                    head = m.group(1).strip()
                    _, dk = _strip_diag_comment(m.group(2) or "")
                    desc_clean = re.sub(r"\s*｜\s*出處：.*$", "", m.group(3).strip()).strip()
                    desc = desc_clean.replace(" / ", "\n")
                    tl_items.append({"head": head, "diagramKey": dk, "desc": desc})

        if len(check_items) != len(st.get("checks", [])):
            raise ValueError(f"策略 {sid} checks 數量不符：解析 {len(check_items)} != 原 {len(st.get('checks', []))}")
        for idx, ch in enumerate(st["checks"]):
            parsed_ch = check_items[idx]
            ch["tag"] = parsed_ch["tag"]
            ch["title"] = parsed_ch["title"]
            if parsed_ch["lines"]:
                ch["txt"] = "\n".join(parsed_ch["lines"])
            if parsed_ch["diagramKey"]:
                ch["diagramKey"] = parsed_ch["diagramKey"]
            dk = ch.get("diagramKey")
            if dk and dk in cfg.get("diagrams", {}) and parsed_ch["lines"]:
                cap, ban = _extract_tri_from_lines(parsed_ch["lines"])
                if cap:
                    d_target = cfg["diagrams"][dk]
                    d_target["title"] = ch["title"]
                    d_target["caption"] = cap
                    if ban:
                        d_target["guardrail"] = ban
                    diag_synced_from_strategy.add(dk)

        if len(sub_items) != len(st.get("subSetups", [])):
            raise ValueError(f"策略 {sid} subSetups 數量不符：解析 {len(sub_items)} != 原 {len(st.get('subSetups', []))}")
        for idx, sub in enumerate(st["subSetups"]):
            sub["name"] = sub_items[idx]["name"]
            sub["desc"] = sub_items[idx]["desc"]
            if sub_items[idx]["diagramKey"]:
                sub["diagramKey"] = sub_items[idx]["diagramKey"]

        if len(tl_items) != len(st.get("timeline", [])):
            raise ValueError(f"策略 {sid} timeline 數量不符：解析 {len(tl_items)} != 原 {len(st.get('timeline', []))}")
        for idx, tl in enumerate(st["timeline"]):
            tl["head"] = tl_items[idx]["head"]
            tl["desc"] = tl_items[idx]["desc"]
            if tl_items[idx]["diagramKey"]:
                tl["diagramKey"] = tl_items[idx]["diagramKey"]

    # 3. 解析 vaccines (<!-- tos:vaccines -->)
    vac_items = []
    in_vac = False
    for line in lines:
        if "<!-- tos:vaccines -->" in line:
            in_vac = True
            continue
        if in_vac:
            s = line.strip()
            if s == "---":
                break
            m = re.match(r"^- \*\*(#[^*]+?)\*\*：(.+?)\s*｜\s*\*\*解藥\*\*：(.+)$", s)
            if m:
                vac_items.append({
                    "tag": m.group(1).strip(),
                    "def": m.group(2).strip(),
                    "rx": m.group(3).strip(),
                })
    if len(vac_items) < 10:
        raise ValueError(f"疫苗解析數量不足：{len(vac_items)} < 10")
    cfg["vaccines"] = vac_items

    # 4. 解析 diagrams (<!-- tos:diagrams -->)
    in_diag = False
    cur_dkey = None
    parsed_diags = {}
    for line in lines:
        if "<!-- tos:diagrams -->" in line:
            in_diag = True
            continue
        if not in_diag:
            continue
        s = line.strip()
        mh = re.match(r"^#{3,4}\s+([^｜]+)｜([a-zA-Z0-9_]+)｜(.*)$", s)
        if mh:
            cur_dkey = mh.group(2).strip()
            parsed_diags[cur_dkey] = {
                "imgCode": mh.group(1).strip(),
                "title": mh.group(3).strip(),
                "caption": "",
                "guardrail": "",
                "source": {"label": "", "notePath": ""},
            }
            continue
        if cur_dkey:
            d = parsed_diags[cur_dkey]
            if s.startswith("- **圖說**："):
                d["caption"] = s.split("：", 1)[1].strip()
            elif s.startswith("- **避坑**："):
                val = s.split("：", 1)[1].strip()
                d["guardrail"] = "" if val == "無" else val
            elif s.startswith("- **出處**："):
                val = s.split("：", 1)[1].strip()
                m_np = re.search(r"｜\s*筆記：`([^`]+)`$", val)
                if m_np:
                    d["source"]["notePath"] = m_np.group(1).strip()
                    d["source"]["label"] = _clean_source_label(val[:m_np.start()].strip())
                else:
                    d["source"]["label"] = _clean_source_label(val)

    if len(parsed_diags) < 60:
        raise ValueError(f"圖說解析數量異常過少：{len(parsed_diags)}")
    for dk, dv in parsed_diags.items():
        if dk in cfg["diagrams"]:
            prev = cfg["diagrams"][dk]
            prev["imgCode"] = dv["imgCode"]
            if dk not in diag_synced_from_strategy:
                prev["title"] = dv["title"]
                prev["caption"] = dv["caption"]
                prev["guardrail"] = dv["guardrail"]
            if dv["source"]["label"] or dv["source"]["notePath"]:
                prev["source"] = dv["source"]

    return cfg


def sync(dry_run: bool = False) -> dict:
    if not MD_PATH.exists():
        raise FileNotFoundError(f"找不到唯一編輯檔：{MD_PATH}")
    base_cfg = json.loads(CFG_PATH.read_text(encoding="utf-8"))
    md_text = MD_PATH.read_text(encoding="utf-8")
    new_cfg = parse_unified_md(md_text, base_cfg)

    if not dry_run:
        tmp = CFG_PATH.with_suffix(".json.tmp")
        tmp.write_text(json.dumps(new_cfg, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        os.replace(tmp, CFG_PATH)
    return new_cfg


if __name__ == "__main__":
    old_cfg = json.loads(CFG_PATH.read_text(encoding="utf-8"))
    new_cfg = sync(dry_run=False)
    changed = json.dumps(old_cfg, ensure_ascii=False, sort_keys=True) != json.dumps(new_cfg, ensure_ascii=False, sort_keys=True)
    print(f"SYNC_MD_TO_CONFIG_OK (changed={changed}, strategies={len(new_cfg['strategies'])}, diagrams={len(new_cfg['diagrams'])})")
