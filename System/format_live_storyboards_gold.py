#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
《交易倫》2026 Q1～Q4 共 60 篇直播筆記「# 📖 實盤分鏡詳解」黃金版本排版精修器
對齊標竿：Allen/交易倫_工具篇/1_Intro（整理）.md L94-L145
嚴格保證：
  1. 僅重排下半部 `# 📖 實盤分鏡詳解`，上半部與 `詳錄/` 一字不動。
  2. `**【...】**` -> `#### 【...】`（上下無空行）。
  3. `- **子標**：內容` / `1. **子標**：內容` -> `##### 子標：` + 下一行 `- 內容`（上下無空行）。
  4. 純文字段落全面條列化 `- `，並於頂層（非括號/引號/連結/反引號內）拆解 `；` 與 `→`（`- → ...`）。
  5. `Allen 原話` 上方空 1 行、下方空 1 行接 `---`，緊貼下一節 `###`。
  6. 轉換前後 100% 校驗時間戳連結零流失、原話零改動、中英數字實質字元零流失。
"""
import datetime
import os
import re
import sys
import zipfile

VAULT = r"C:\Users\eric\OneDrive\obsidian_note\Trading Vault"
LIVE_ROOT = os.path.join(VAULT, "Allen", "回放《直播交易》+ 《交易解剖》")
BACKUP_DIR = os.path.join(VAULT, "System", "backups")
QUARTERS = ["2026 第一季度", "2026 第二季度", "2026 第三季度", "2026 第四季度"]


def split_top_level_clauses(text: str) -> list:
    """
    在『頂層（不在 ()、（）、[]、「」、『』、`...` 內部）』安全切分：
      1) 先按頂層 `；` 切分為獨立句子（前句尾保留 `；`）
      2) 每句再按頂層 `→` 切分為首句 + `→ ...` 推演步驟
    回傳 list of (is_arrow_cont: bool, content: str)
    """
    text = text.strip()
    if not text:
        return []

    def _scan_split(s: str, mode: str):
        parts = []
        buf = []
        depth_paren = 0     # () and （）
        depth_brack = 0     # []
        depth_quote = 0     # 「」 and 『』
        in_code = False
        i = 0
        n = len(s)
        while i < n:
            ch = s[i]
            if ch == "`":
                in_code = not in_code
                buf.append(ch)
                i += 1
                continue
            if not in_code:
                if ch in ("(", "（"):
                    depth_paren += 1
                elif ch in (")", "）") and depth_paren > 0:
                    depth_paren -= 1
                elif ch == "[":
                    depth_brack += 1
                elif ch == "]" and depth_brack > 0:
                    depth_brack -= 1
                elif ch in ("「", "『"):
                    depth_quote += 1
                elif ch in ("」", "』") and depth_quote > 0:
                    depth_quote -= 1

                at_top = (depth_paren == 0 and depth_brack == 0 and depth_quote == 0)
                if at_top:
                    if mode == "semi" and ch == "；":
                        buf.append(ch)
                        seg = "".join(buf).strip()
                        if seg:
                            parts.append(seg)
                        buf = []
                        i += 1
                        continue
                    if mode == "arrow" and ch == "→":
                        seg = "".join(buf).strip()
                        parts.append(seg)
                        buf = []
                        i += 1
                        continue
            buf.append(ch)
            i += 1
        tail = "".join(buf).strip()
        if tail or mode == "arrow":
            parts.append(tail)
        return parts

    out = []
    semi_chunks = _scan_split(text, "semi")
    for sc in semi_chunks:
        if not sc:
            continue
        # 若整句原本就是以 → 開頭
        leading_arrow = False
        if sc.startswith("→"):
            leading_arrow = True
            sc = sc[1:].strip()
        arrow_parts = _scan_split(sc, "arrow")
        for idx, ap in enumerate(arrow_parts):
            ap = ap.strip()
            if not ap:
                continue
            is_arr = True if (idx > 0 or leading_arrow) else False
            out.append((is_arr, ap))
    return out


def format_clauses_as_bullets(text: str) -> list:
    clauses = split_top_level_clauses(text)
    lines = []
    for is_arr, content in clauses:
        if is_arr:
            lines.append(f"- → {content}")
        else:
            lines.append(f"- {content}")
    return lines


def transform_section_body(body_lines: list) -> list:
    """轉換單一 ### 分鏡小節內的內容行（不含首行 ### 與分隔線 ---）"""
    # 先將連續純文字行（非 ### / **【 / - / * / 1. / > / 空行）合併為同一段落，以免跨行 → 被切碎
    blocks = []
    para_buf = []

    def _flush_para():
        if para_buf:
            joined = " ".join(x.strip() for x in para_buf if x.strip())
            # 消除中文與 → 之間因換行產生的多餘雙空白
            joined = re.sub(r"\s{2,}", " ", joined)
            blocks.append(("para", joined))
            para_buf.clear()

    for raw in body_lines:
        s = raw.strip()
        if not s:
            _flush_para()
            continue
        if s.startswith("> "):
            _flush_para()
            blocks.append(("quote", s))
        elif re.match(r"^\*\*【([^】]+)】\*\*\s*$", s):
            _flush_para()
            m = re.match(r"^\*\*【([^】]+)】\*\*\s*$", s)
            blocks.append(("h4", f"#### 【{m.group(1)}】"))
        elif re.match(r"^[-*]\s+", s):
            _flush_para()
            blocks.append(("bullet", re.sub(r"^[-*]\s+", "", s)))
        elif re.match(r"^\d+\.\s+", s):
            _flush_para()
            blocks.append(("num", s))
        else:
            para_buf.append(s)
    _flush_para()

    out = []
    for idx, (btype, val) in enumerate(blocks):
        if btype == "h4":
            out.append(val)
        elif btype == "para":
            out.extend(format_clauses_as_bullets(val))
        elif btype == "bullet":
            # 檢查是否為 `**子標題**：內容` 或 `**子標題**: 內容`
            m_sub = re.match(r"^\*\*([^*]+?)\*\*\s*[：:]\s*(.+)$", val)
            if m_sub:
                head_txt = m_sub.group(1).strip()
                rest_txt = m_sub.group(2).strip()
                out.append(f"##### {head_txt}：")
                out.extend(format_clauses_as_bullets(rest_txt))
            else:
                out.extend(format_clauses_as_bullets(val))
        elif btype == "num":
            # 檢查是否為 `1. **子標題**：內容`
            m_num_sub = re.match(r"^(\d+\.)\s*\*\*([^*]+?)\*\*\s*[：:]\s*(.+)$", val)
            if m_num_sub:
                num_p, head_txt, rest_txt = m_num_sub.group(1), m_num_sub.group(2).strip(), m_num_sub.group(3).strip()
                out.append(f"##### {num_p} {head_txt}：")
                out.extend(format_clauses_as_bullets(rest_txt))
            else:
                # 一般無粗體頭編號項，轉為條列或保留緊湊句
                m_num_plain = re.match(r"^(\d+\.\s*.+)$", val)
                out.extend(format_clauses_as_bullets(m_num_plain.group(1)))
        elif btype == "quote":
            # Allen 原話上方空 1 行（若前一行非空且非 quote）
            if out and out[-1] != "" and not out[-1].startswith("> "):
                out.append("")
            out.append(val)

    # 清除尾端空行
    while out and out[-1] == "":
        out.pop()
    return out


def transform_storyboard(sb_text: str) -> str:
    """傳入 `# 📖 實盤分鏡詳解\n...` 全段，輸出黃金版本排版字串"""
    lines = sb_text.replace("\r\n", "\n").split("\n")
    assert lines[0].strip() == "# 📖 實盤分鏡詳解", f"Unexpected header: {lines[0]}"

    # 切出各個 ### 分鏡節
    sections = []
    cur_h3 = None
    cur_body = []

    for line in lines[1:]:
        s = line.strip()
        if s.startswith("### "):
            if cur_h3 is not None:
                sections.append((cur_h3, cur_body))
            cur_h3 = s
            cur_body = []
        elif s == "---":
            continue
        else:
            if cur_h3 is not None:
                cur_body.append(line)

    if cur_h3 is not None:
        sections.append((cur_h3, cur_body))

    out = ["# 📖 實盤分鏡詳解"]
    for idx, (h3_line, b_lines) in enumerate(sections):
        if idx > 0:
            out.append("")
            out.append("---")
        out.append(h3_line)
        formatted_body = transform_section_body(b_lines)
        out.extend(formatted_body)

    return "\n".join(out).rstrip() + "\n"


def cjk_alnum_fingerprint(s: str) -> str:
    """擷取所有中日韓漢字與英數字元序列（排除排版符號 # - * : ： 空白），確保實質字元 100% 零遺漏！"""
    return "".join(re.findall(r"[\u4e00-\u9fffA-Za-z0-9]", s))


def collect_60_files() -> list:
    res = []
    for q in QUARTERS:
        qdir = os.path.join(LIVE_ROOT, q)
        for fn in sorted(os.listdir(qdir)):
            if fn.endswith(".md") and not fn.startswith("MOC_") and not fn.startswith("樣本_"):
                res.append((q, os.path.join(qdir, fn)))
    return res


def main():
    apply_mode = "--apply" in sys.argv
    files = collect_60_files()
    print(f"=== 盤點 2026 Q1～Q4 直播主筆記：共 {len(files)} 篇 (apply={apply_mode}) ===")
    if len(files) != 60:
        print(f"❌ 預期 60 篇，實際 {len(files)} 篇，中止！")
        return 1

    # 先全部在記憶體轉換並做 100% 無損校驗（任何 1 篇有一字流失即整批中止！）
    staged = []
    tot_h4 = tot_h5 = tot_bullets = tot_arrows = 0

    for q, fp in files:
        with open(fp, "r", encoding="utf-8") as f:
            orig = f.read().replace("\r\n", "\n")

        m = re.search(r"^# 📖 實盤分鏡詳解\n[\s\S]*\Z", orig, re.M)
        if not m:
            print(f"❌ 找不到 # 📖 實盤分鏡詳解: {fp}")
            return 1

        head_part = orig[: m.start()]
        # 確保 `# 📖 實盤分鏡詳解` 上方緊接 `---\n`（無空行）
        head_part = re.sub(r"\n---\n+\Z", "\n---\n", head_part)
        sb_orig = m.group(0)
        sb_new = transform_storyboard(sb_orig)

        # 嚴格無損不變量驗證 1：實質中英數文字序列 100% 一致
        fp_old = cjk_alnum_fingerprint(sb_orig)
        fp_new = cjk_alnum_fingerprint(sb_new)
        if fp_old != fp_new:
            print(f"❌ 實質字元指紋不一致: {os.path.basename(fp)}")
            # 找出第一個差異點協助除錯
            for k in range(min(len(fp_old), len(fp_new))):
                if fp_old[k] != fp_new[k]:
                    print(f"   diff at {k}: old='{fp_old[max(0,k-15):k+15]}' vs new='{fp_new[max(0,k-15):k+15]}'")
                    break
            return 1

        # 嚴格無損不變量驗證 2：所有時間戳連結與原話數量 100% 一致、**【 殘留為 0
        links_old = re.findall(r"\[[^\]]+\]\(file:///[^\)]+\)", sb_orig)
        links_new = re.findall(r"\[[^\]]+\]\(file:///[^\)]+\)", sb_new)
        quotes_old = re.findall(r"^> \[!info\] \*\*Allen 原話\*\*.*$", sb_orig, re.M)
        quotes_new = re.findall(r"^> \[!info\] \*\*Allen 原話\*\*.*$", sb_new, re.M)
        rem_bold_br = sb_new.count("**【")

        if links_old != links_new or quotes_old != quotes_new or rem_bold_br != 0:
            print(f"❌ 連結/原話/粗體殘留校驗失敗: {os.path.basename(fp)} (rem_bold={rem_bold_br})")
            return 1

        tot_h4 += sb_new.count("\n#### ")
        tot_h5 += sb_new.count("\n##### ")
        tot_bullets += len(re.findall(r"^- ", sb_new, re.M))
        tot_arrows += len(re.findall(r"^- → ", sb_new, re.M))

        staged.append((q, fp, head_part + sb_new))

    print(f"✅ 記憶體預轉換與 100% 實質字元指紋無損驗證全綠通過！（60/60 篇零字元流失、殘留 **【 = 0）")
    print(f"   轉換統計：升級 #### 標題={tot_h4} 個 | 升級 ##### 子標題={tot_h5} 個 | 總條列句={tot_bullets} 條（含 - → 推演步驟={tot_arrows} 條）")

    if not apply_mode:
        print("[DRY-RUN 完成] 未寫入磁碟。")
        return 0

    # 自動建立全量 ZIP 備份
    os.makedirs(BACKUP_DIR, exist_ok=True)
    ts_str = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
    zip_path = os.path.join(BACKUP_DIR, f"allen_live_60_storyboard_pre_gold_{ts_str}.zip")
    with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        for _, fp, _ in staged:
            zf.write(fp, os.path.relpath(fp, VAULT))
    print(f"[BACKUP] 已建立 60 篇原檔完整備份: {zip_path}")

    for _, fp, new_content in staged:
        with open(fp, "w", encoding="utf-8", newline="\n") as f:
            f.write(new_content)

    print(f"[APPLY 完成] 已成功寫入全部 {len(staged)} 篇直播筆記！")
    return 0


if __name__ == "__main__":
    sys.exit(main())
