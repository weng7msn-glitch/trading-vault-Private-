#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Trading Vault 零重工・影片轉標準 SRT 統一管線 (v1.0)
==================================================
源頭路由（永久禁用本機 base/tiny 模型）：
  L0：優先偵測影片內嵌軟字幕軌（若存在且未指定 --force 則直接抽取）
  L1：預設主力 —— Groq API `whisper-large-v3-turbo`（200x 速度、97%~99% 準確率、支援詞級時間軸與講師領域 prompt）

字幕格式標準（參照 Vesper 頂端原廠字幕黃金規範）：
  1. 語意完整斷句：優先於「。？！」，次選「，：；」，嚴禁在主謂之間或虛詞尾（「的/了/可是/然後」）硬切
  2. 單條字數控制：軟目標 12~26 字、硬上限 30 字；自動合併 ≤5 字孤兒碎片
  3. 標準全形標點：保留句尾句號「。」，句中統一全形「，、：；？！」，保護英文冒號時間（09:30）、盈虧比（1:3）、小數點（100.1）
  4. 講師分區路由：自動偵測 allen / vesper / jeafx / jlaw，注入專屬術語 prompt 並只套用 common + 該分區 safe 辭庫
  5. 單向 SSOT 雙端落盤：同步寫入影片同層 <stem>.srt ＋ Vault System/media-lib/<uid>.zh-TW.srt（並可選擇同步更新逐字稿 .md）

用法：
  # 離線自測（免 API Key，驗證路由、標點、斷句與時間軸門禁）
  python transcribe_to_srt.py --self-test

  # 單支影片轉字幕（雙端落盤）
  python transcribe_to_srt.py --input "G:\\我的雲端硬碟\\Vesper_課程影音備份\\遮住右邊\\EP01_xxx.mp4"

  # 整個資料夾批次轉字幕（強制覆蓋既有 base 舊字幕，並同步更新對應逐字稿資料夾）
  python transcribe_to_srt.py --input "G:\\我的雲端硬碟\\Vesper_課程影音備份\\遮住右邊" --force --sync-transcript-dir "C:\\Trading Vault\\Vesper\\逐字稿"
"""

import argparse
import hashlib
import json
import math
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.parse
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

try:
    import requests
except ImportError:
    requests = None

try:
    from opencc import OpenCC
except ImportError:
    OpenCC = None


# ── 常數與路徑 ────────────────────────────────────────────────────────────────
VAULT_ROOT = Path(r"C:\Trading Vault")
SYSTEM_DIR = VAULT_ROOT / "System"
MEDIA_LIB_DIR = SYSTEM_DIR / "media-lib"
GDRIVE_ROOT = Path(r"G:\我的雲端硬碟")

GROQ_API_URL = "https://api.groq.com/openai/v1/audio/transcriptions"
GROQ_MODEL = "whisper-large-v3-turbo"
MAX_UPLOAD_BYTES = 24 * 1024 * 1024  # Groq 上限 25MB，留 1MB 安全緩衝
CHUNK_SECONDS = 40 * 60              # 超大檔案自動按 40 分鐘切分

VIDEO_EXTS = {".mp4", ".mkv", ".mov", ".m4v", ".webm", ".avi"}

# 斷句參數（參照 Vesper 頂端字幕黃金標準）
SOFT_MAX_CHARS = 26
HARD_MAX_CHARS = 30
ORPHAN_MAX_CHARS = 5
MIN_CUE_DURATION = 0.60
ORPHAN_MERGE_MAX_GAP = 0.90

STRONG_END_PUNCT = set("。？！")
SOFT_BREAK_PUNCT = set("，、：；")
ALL_PUNCT = STRONG_END_PUNCT | SOFT_BREAK_PUNCT | set("…")
FORBIDDEN_TRAILING_WORDS = (
    "的", "了", "著", "過", "在", "和", "跟", "與", "把", "被", "讓", "給",
    "從", "向", "往", "到", "對", "但", "但是", "可是", "然後", "所以",
    "因為", "如果", "要是", "只要", "就算", "而且", "或者", "還是", "就是",
)

# 講師專屬領域 Prompt（引導 Whisper 輸出正確繁體專詞與標準全形標點）
LECTURER_PROMPTS: Dict[str, str] = {
    "vesper": (
        "以下是繁體中文價格行為看圖教學，保留標準全形標點與句號。"
        "專詞：遮住右邊、K線、陽線、陰線、實體、影線、上影線、下影線、十字星、趨勢K線、"
        "內包、外包、反轉K線、擺動高點、擺動低點、突破、窄通道、寬通道、震盪區間、"
        "區間上沿、區間下沿、回調、止損、勝率、改口線、Always In、一直在場、Al Brooks。"
    ),
    "allen": (
        "以下是繁體中文交易系統教學，保留標準全形標點與句號。"
        "專詞：交易倫、EMA50、日線、4小時、1小時、5分鐘、Pivot、P線、FX365、Killzones、"
        "動能回流、動能壓縮、流動性、止損、盈虧比、結構破壞、BOS、CHoCH、FVG、OB、OTE、"
        "黃金、XAUUSD、納指、歐美、OANDA。"
    ),
    "jeafx": (
        "以下是繁體中文價格行為與機構訂單流教學，保留標準全形標點與句號。"
        "專詞：JeaFX、流動性、訂單塊、OB、FVG、BOS、CHoCH、結構、供應區、需求區、止損、盈虧比。"
    ),
    "jlaw": (
        "以下是繁體中文美股波段與動能交易教學，保留標準全形標點與句號。"
        "專詞：JLaw、VCP、突破、成交量、均線、相對強弱、RS、財報、基本面、倉位管理、止損、TradingView、Finviz。"
    ),
    "common": (
        "以下是繁體中文金融交易課程，保留標準全形標點與句號。"
        "專詞：K線、陽線、陰線、實體、影線、趨勢、震盪區間、突破、回調、支撐、阻力、止損、勝率、盈虧比。"
    ),
}

GLOSSARY_FILES: Dict[str, str] = {
    "common": "srt-glossary-common.json",
    "allen": "srt-glossary.json",
    "vesper": "srt-glossary-vesper.json",
    "jeafx": "srt-glossary-jeafx.json",
    "jlaw": "srt-glossary-jlaw.json",
}


# ── 工具函式 ──────────────────────────────────────────────────────────────────
def detect_lecturer_scope(hint_path: str) -> str:
    """與 Vault 工作台 main.js 一致的講師分區自動路由。"""
    p = str(hint_path or "")
    low = p.lower()
    if "vesper" in low or "遮住右邊" in p or "遮住右边" in p or re.search(r"(?:^|[\s/\\])ep\d{2}_", low):
        return "vesper"
    if "jeafx" in low or "jea_fx" in low:
        return "jeafx"
    if "jlaw" in low or "j_law" in low:
        return "jlaw"
    if "allen" in low or "交易倫" in p or "交易伦" in p or "回放直播" in p or "陪跑" in p:
        return "allen"
    return "common"


def load_groq_api_key(cli_key: Optional[str] = None) -> Optional[str]:
    """依序從 CLI → 環境變數 → Vault System/.env → Vault .env → ~/.env 讀取 GROQ_API_KEY。"""
    if cli_key and cli_key.strip():
        return cli_key.strip()
    env_val = os.environ.get("GROQ_API_KEY", "").strip()
    if env_val:
        return env_val

    candidates = [
        SYSTEM_DIR / ".env",
        VAULT_ROOT / ".env",
        Path.cwd() / ".env",
        Path.home() / ".env",
    ]
    for fp in candidates:
        if fp.is_file():
            for raw_line in fp.read_text(encoding="utf-8", errors="ignore").splitlines():
                line = raw_line.strip()
                if not line or line.startswith("#") or "=" not in line:
                    continue
                k, v = line.split("=", 1)
                if k.strip() == "GROQ_API_KEY":
                    val = v.strip().strip('"').strip("'")
                    if val and not val.startswith("gsk_請貼上"):
                        return val
    return None


def load_safe_glossary(scope: str) -> List[Tuple[str, str]]:
    """只載入 common + 目標講師分區的 safe 詞條（依錯誤詞長度由長到短排序，防短詞誤傷）。"""
    pairs: Dict[str, str] = {}
    load_order = ["common"] if scope == "common" else ["common", scope]
    for sc in load_order:
        fname = GLOSSARY_FILES.get(sc)
        if not fname:
            continue
        fp = SYSTEM_DIR / fname
        if not fp.is_file():
            continue
        try:
            data = json.loads(fp.read_text(encoding="utf-8"))
            for item in data.get("safe", []):
                w = str(item.get("wrong", "")).strip()
                r = str(item.get("right", "")).strip()
                if w and r and w != r:
                    pairs[w] = r
        except Exception:
            pass
    return sorted(pairs.items(), key=lambda x: len(x[0]), reverse=True)


_CC_INSTANCE = None


def to_traditional_tw(text: str) -> str:
    global _CC_INSTANCE
    if OpenCC is None:
        return text
    if _CC_INSTANCE is None:
        _CC_INSTANCE = OpenCC("s2tw")
    return _CC_INSTANCE.convert(text)


def normalize_vesper_style(text: str, glossary: List[Tuple[str, str]]) -> str:
    """
    依 Vesper 頂端字幕格式標準正規化：
    - OpenCC s2tw 繁體化
    - 半形標點轉標準全形（保護數字時間 09:30、盈虧比 1:3、小數 100.1）
    - 清理中文字間多餘空白，保留英文詞間空白
    - 套用該講師分區 safe 辭庫
    """
    s = text.strip()
    if not s:
        return ""

    s = to_traditional_tw(s)

    # 保護英文單詞間空白，但移除中文與中文、中文與標點間多餘空白
    s = re.sub(r"\s+", " ", s)
    s = re.sub(r"([\u4e00-\u9fff])\s+([\u4e00-\u9fff])", r"\1\2", s)
    s = re.sub(r"([\u4e00-\u9fff])\s+([,，。\.？！\?!：:;；、])", r"\1\2", s)
    s = re.sub(r"([,，。？！\?!：:;；、])\s+([\u4e00-\u9fff])", r"\1\2", s)

    # 半形標點 → 全形中文標點（保護數字冒號 1:3、09:30 與小數點 100.1）
    s = s.replace(",", "，").replace("?", "？").replace("!", "！").replace(";", "；")
    s = re.sub(r"(?<!\d):(?!\d)", "：", s)
    # 保護英文句點與小數點，僅將中文後方的半形點轉為全形句號
    s = re.sub(r"([\u4e00-\u9fff])\.(?!\d)", r"\1。", s)

    # 常見 K 線混排統一為 `K線`（符合全 Vault 統一風格）
    s = re.sub(r"\b[kK]\s*線", "K線", s)

    # 連續重複標點收斂
    s = re.sub(r"，{2,}", "，", s)
    s = re.sub(r"。{2,}", "。", s)
    s = re.sub(r"？{2,}", "？", s)
    s = re.sub(r"，([。？！])", r"\1", s)

    # 套用講師專屬安全辭庫
    for wrong, right in glossary:
        if wrong in s:
            s = s.replace(wrong, right)

    return s.strip()


def effective_char_len(text: str) -> int:
    """計算視覺顯示字數（中文字與全形標點算 1，英數單詞按 0.6 折算）。"""
    cjk = len(re.findall(r"[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]", text))
    other = len(text) - cjk
    return cjk + math.ceil(other * 0.6)


def has_forbidden_trailing(text: str) -> bool:
    """判斷文字結尾是否懸掛虛詞（不允許在此處斷行）。"""
    core = text.rstrip("，、：；。？！ ")
    return any(core.endswith(w) for w in FORBIDDEN_TRAILING_WORDS)


def format_srt_ts(seconds: float) -> str:
    ms_total = max(0, int(round(seconds * 1000)))
    h = ms_total // 3600000
    ms_total %= 3600000
    m = ms_total // 60000
    ms_total %= 60000
    s = ms_total // 1000
    ms = ms_total % 1000
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


# ── Vesper 頂端標準・語意完整斷句引擎 ──────────────────────────────────────────
def _split_long_clause(text: str, start: float, end: float) -> List[Dict[str, Any]]:
    """將超過 HARD_MAX_CHARS 的長句，按語意標點安全拆分並依字數比例分配時間軸。"""
    if effective_char_len(text) <= HARD_MAX_CHARS:
        return [{"start": start, "end": end, "text": text}]

    # 優先找所有軟停頓點（，、：；）且不觸犯懸掛虛詞
    n = len(text)
    mid = n / 2.0
    candidates: List[Tuple[float, int]] = []

    for i, ch in enumerate(text[:-1]):
        if ch in STRONG_END_PUNCT:
            left = text[: i + 1].strip()
            right = text[i + 1 :].strip()
            if left and right and effective_char_len(left) >= 4 and effective_char_len(right) >= 4:
                candidates.append((abs((i + 1) - mid) - 10.0, i + 1))
        elif ch in SOFT_BREAK_PUNCT:
            left = text[: i + 1].strip()
            right = text[i + 1 :].strip()
            if (
                left
                and right
                and effective_char_len(left) >= 6
                and effective_char_len(right) >= 6
                and not has_forbidden_trailing(left)
            ):
                candidates.append((abs((i + 1) - mid), i + 1))

    if candidates:
        candidates.sort(key=lambda x: x[0])
        cut = candidates[0][1]
    else:
        # 無標點時，在中段尋找非懸掛虛詞的安全切點
        cut = int(round(mid))
        for offset in range(0, min(8, n // 3)):
            for cand in (cut + offset, cut - offset):
                if 5 <= cand <= n - 5 and not has_forbidden_trailing(text[:cand]):
                    cut = cand
                    break
            else:
                continue
            break

    left_txt = text[:cut].strip()
    right_txt = text[cut:].strip()
    ratio = len(left_txt) / max(1, len(left_txt) + len(right_txt))
    mid_t = start + (end - start) * ratio

    return _split_long_clause(left_txt, start, mid_t) + _split_long_clause(right_txt, mid_t, end)


def _extract_clauses_from_segment(seg: Dict[str, Any], glossary: List[Tuple[str, str]]) -> List[Dict[str, Any]]:
    """先將單一 Whisper segment 依強句界（。？！）拆成獨立語意子句。"""
    raw = str(seg.get("text", "")).strip()
    norm = normalize_vesper_style(raw, glossary)
    if not norm:
        return []

    s_start = float(seg.get("start", 0.0))
    s_end = float(seg.get("end", s_start + 1.0))
    if s_end <= s_start:
        s_end = s_start + 0.8

    # 依強句界（。？！）切出完整句
    parts = [p.strip() for p in re.split(r"(?<=[。？！])", norm) if p.strip()]
    if not parts:
        return []

    total_len = sum(len(p) for p in parts)
    cur_t = s_start
    out: List[Dict[str, Any]] = []
    for idx, p in enumerate(parts):
        dur = (s_end - s_start) * (len(p) / max(1, total_len))
        p_end = s_end if idx == len(parts) - 1 else cur_t + dur
        out.extend(_split_long_clause(p, cur_t, p_end))
        cur_t = p_end
    return out


def build_vesper_standard_cues(
    segments: List[Dict[str, Any]],
    glossary: List[Tuple[str, str]],
    keep_period: bool = True,
) -> List[Dict[str, Any]]:
    """
    將 Whisper verbose_json segments 重組為符合「Vesper 頂端字幕格式」的標準 SRT cues：
    1. 句界對齊（強句界 。？！ 優先斷開）
    2. 禁止行尾懸掛虛詞（若前條以逗號或無標點結尾且懸掛虛詞，與下條合併再按規則重排）
    3. 合併 ≤5 字孤兒碎片（且合併後 ≤30 字、靜音間隔 <0.9s）
    4. 保留句尾標準句號「。」（keep_period=True）
    5. 嚴格保證時間軸遞增、最小時長與零重疊
    """
    clauses: List[Dict[str, Any]] = []
    for seg in segments:
        clauses.extend(_extract_clauses_from_segment(seg, glossary))

    if not clauses:
        return []

    # Pass 1：合併跨 segment 被硬切開的未完子句（前條未以強標點結尾，且與下條可安全合併）
    merged: List[Dict[str, Any]] = []
    for c in clauses:
        if not merged:
            merged.append(dict(c))
            continue
        prev = merged[-1]
        gap = c["start"] - prev["end"]
        prev_txt = prev["text"]
        cur_txt = c["text"]

        prev_unfinished = prev_txt[-1] not in STRONG_END_PUNCT
        combined_len = effective_char_len(prev_txt) + effective_char_len(cur_txt)

        # 情況 A：前條懸掛虛詞時，放寬合併上限交由 Pass 2 重新在乾淨語意點切分（避免「你能看見的」孤懸行尾）
        should_merge = False
        if gap <= ORPHAN_MERGE_MAX_GAP:
            if has_forbidden_trailing(prev_txt) and combined_len <= HARD_MAX_CHARS * 2:
                should_merge = True
            elif prev_unfinished and combined_len <= SOFT_MAX_CHARS:
                should_merge = True
            elif effective_char_len(cur_txt) <= ORPHAN_MAX_CHARS and combined_len <= HARD_MAX_CHARS:
                should_merge = True
            elif effective_char_len(prev_txt) <= ORPHAN_MAX_CHARS and combined_len <= HARD_MAX_CHARS:
                should_merge = True

        if should_merge:
            joiner = "" if (prev_txt[-1] in ALL_PUNCT) else "，"
            prev["text"] = f"{prev_txt}{joiner}{cur_txt}"
            prev["end"] = max(prev["end"], c["end"])
        else:
            merged.append(dict(c))

    # Pass 2：若 Pass 1 合併後仍有過長條（> HARD_MAX_CHARS），再做安全拆分
    balanced: List[Dict[str, Any]] = []
    for c in merged:
        balanced.extend(_split_long_clause(c["text"], c["start"], c["end"]))

    # Pass 3：句尾標點整理（依主人確認：保留標準全形句號「。」）
    final_cues: List[Dict[str, Any]] = []
    for i, c in enumerate(balanced):
        txt = c["text"].strip()
        if not txt:
            continue
        # 若為本句結尾（非逗號/頓號/冒號）且缺句尾標點，依規範補上「。」
        if keep_period:
            if txt[-1] not in (STRONG_END_PUNCT | SOFT_BREAK_PUNCT | set("…")):
                # 檢查下一條是否緊接續句；若間隔 >= 0.35s 或為最後一條，補句號
                next_gap = (balanced[i + 1]["start"] - c["end"]) if i + 1 < len(balanced) else 9.9
                if next_gap >= 0.35:
                    txt += "。"
        final_cues.append({"start": c["start"], "end": c["end"], "text": txt})

    # Pass 4：時間軸嚴格門禁（最小時長、嚴格遞增、零重疊）
    for i, c in enumerate(final_cues):
        if c["start"] < 0:
            c["start"] = 0.0
        if i > 0 and c["start"] < final_cues[i - 1]["end"]:
            c["start"] = final_cues[i - 1]["end"]
        min_end = c["start"] + MIN_CUE_DURATION
        if c["end"] < min_end:
            if i + 1 < len(final_cues):
                c["end"] = min(min_end, max(c["start"] + 0.25, final_cues[i + 1]["start"]))
            else:
                c["end"] = min_end

    return final_cues


def render_srt(cues: List[Dict[str, Any]]) -> str:
    blocks = []
    for idx, c in enumerate(cues, 1):
        blocks.append(
            f"{idx}\n"
            f"{format_srt_ts(c['start'])} --> {format_srt_ts(c['end'])}\n"
            f"{c['text']}"
        )
    return "\n\n".join(blocks) + "\n"


def audit_cues(cues: List[Dict[str, Any]]) -> Dict[str, Any]:
    """自動品質門禁檢查。"""
    overlaps = 0
    invalid_order = 0
    orphans = 0
    overlong = 0
    halfwidth_punct = 0
    for i, c in enumerate(cues):
        if c["end"] <= c["start"]:
            invalid_order += 1
        if i > 0 and c["start"] < cues[i - 1]["end"] - 1e-6:
            overlaps += 1
        ln = effective_char_len(c["text"])
        if ln <= ORPHAN_MAX_CHARS:
            orphans += 1
        if ln > HARD_MAX_CHARS + 4:
            overlong += 1
        if re.search(r"[\u4e00-\u9fff][,?!;]", c["text"]):
            halfwidth_punct += 1
    return {
        "total_cues": len(cues),
        "overlaps": overlaps,
        "invalid_order": invalid_order,
        "orphans": orphans,
        "overlong": overlong,
        "halfwidth_punct": halfwidth_punct,
        "passed": overlaps == 0 and invalid_order == 0 and halfwidth_punct == 0,
    }


# ── L0 軟字幕偵測 / 音訊抽取 / Groq API 呼叫 ──────────────────────────────────
def probe_duration_sec(video_path: Path) -> float:
    cmd = [
        "ffprobe", "-v", "error", "-show_entries", "format=duration",
        "-of", "default=noprint_wrappers=1:nokey=1", str(video_path),
    ]
    r = subprocess.run(cmd, capture_output=True, text=True)
    try:
        return float(r.stdout.strip())
    except Exception:
        return 0.0


def probe_embedded_subtitle_stream(video_path: Path) -> Optional[int]:
    """L0：偵測影片內是否自帶軟字幕軌（srt/ass/mov_text/webvtt）。"""
    cmd = [
        "ffprobe", "-v", "error", "-select_streams", "s",
        "-show_entries", "stream=index,codec_name", "-of", "json", str(video_path),
    ]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        return None
    try:
        data = json.loads(r.stdout)
        for st in data.get("streams", []):
            codec = str(st.get("codec_name", "")).lower()
            if codec in {"subrip", "srt", "ass", "ssa", "mov_text", "webvtt"}:
                return int(st["index"])
    except Exception:
        return None
    return None


def extract_embedded_srt(video_path: Path, stream_index: int, tmp_srt: Path) -> bool:
    cmd = [
        "ffmpeg", "-y", "-i", str(video_path),
        "-map", f"0:{stream_index}", "-c:s", "srt", str(tmp_srt),
    ]
    r = subprocess.run(cmd, capture_output=True, text=True)
    return r.returncode == 0 and tmp_srt.is_file() and tmp_srt.stat().st_size > 20


def extract_audio_chunks(video_path: Path, work_dir: Path) -> List[Tuple[Path, float]]:
    """
    將影片抽成輕量 16kHz 單聲道 48kbps MP3（放在 %TEMP%，不污染 G:\）。
    若檔案超過 24MB，自動按 CHUNK_SECONDS 切塊回傳 [(mp3_path, offset_sec), ...]。
    """
    single_mp3 = work_dir / "audio_full.mp3"
    cmd = [
        "ffmpeg", "-y", "-i", str(video_path),
        "-vn", "-ac", "1", "-ar", "16000", "-b:a", "48k",
        str(single_mp3),
    ]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0 or not single_mp3.is_file():
        raise RuntimeError(f"ffmpeg 抽取音訊失敗：{r.stderr[-400:]}")

    if single_mp3.stat().st_size <= MAX_UPLOAD_BYTES:
        return [(single_mp3, 0.0)]

    # 超長影片自動切片
    total_dur = probe_duration_sec(video_path)
    chunks: List[Tuple[Path, float]] = []
    offset = 0.0
    idx = 0
    while offset < total_dur:
        chunk_mp3 = work_dir / f"chunk_{idx:03d}.mp3"
        cmd_c = [
            "ffmpeg", "-y", "-ss", f"{offset:.3f}", "-t", str(CHUNK_SECONDS),
            "-i", str(single_mp3), "-c", "copy", str(chunk_mp3),
        ]
        subprocess.run(cmd_c, check=True, capture_output=True)
        chunks.append((chunk_mp3, offset))
        offset += CHUNK_SECONDS
        idx += 1
    return chunks


def call_groq_whisper(audio_path: Path, api_key: str, prompt: str, max_retries: int = 4) -> Dict[str, Any]:
    """呼叫 Groq API `whisper-large-v3-turbo` 取得高精度 verbose_json（含自動重試）。"""
    if requests is None:
        raise RuntimeError("缺少 requests 套件，請先安裝 requests。")

    headers = {"Authorization": f"Bearer {api_key}"}
    data = {
        "model": GROQ_MODEL,
        "language": "zh",
        "response_format": "verbose_json",
        "temperature": "0",
        "prompt": prompt,
    }
    # Groq 支援多值欄位 timestamp_granularities[]
    form_fields = list(data.items()) + [
        ("timestamp_granularities[]", "segment"),
        ("timestamp_granularities[]", "word"),
    ]

    for attempt in range(1, max_retries + 1):
        with open(audio_path, "rb") as fh:
            files = {"file": (audio_path.name, fh, "audio/mpeg")}
            resp = requests.post(
                GROQ_API_URL,
                headers=headers,
                data=form_fields,
                files=files,
                timeout=300,
            )
        if resp.status_code == 200:
            return resp.json()
        if resp.status_code in (429, 500, 502, 503, 504) and attempt < max_retries:
            wait_s = float(resp.headers.get("Retry-After", str(5 * attempt)))
            print(f"  [Groq {resp.status_code}] 等待 {wait_s:.1f}s 後重試（{attempt}/{max_retries}）...")
            time.sleep(wait_s)
            continue
        raise RuntimeError(f"Groq API 錯誤 ({resp.status_code}): {resp.text[:400]}")

    raise RuntimeError("Groq API 達最大重試次數仍失敗")


# ── 雙端落盤 ＋ media-lib 索引 ＋ 逐字稿同步 ──────────────────────────────────
def to_file_url(win_path: Path) -> str:
    p = str(win_path).replace("\\", "/")
    drive, rest = p[:2], p[2:]
    return f"file:///{drive}{urllib.parse.quote(rest, safe='/')}"


def safe_filename(s: str) -> str:
    for ch in r'\/:*?"<>|':
        s = s.replace(ch, "_")
    return s.strip()


def find_or_create_media_lib_srt(video_path: Path, srt_content: str) -> Path:
    """精準對齊既有 media-lib 索引（以 video URL 比對），若無則建立新索引與 .zh-TW.srt。"""
    MEDIA_LIB_DIR.mkdir(parents=True, exist_ok=True)
    v_url = to_file_url(video_path)
    v_dec = urllib.parse.unquote(v_url).lower()

    # 1. 優先比對現有 media-lib/*.md 內的 video: URL
    for md_fp in MEDIA_LIB_DIR.glob("*.md"):
        txt = md_fp.read_text(encoding="utf-8", errors="ignore")
        mv = re.search(r"^video:\s*(.+)$", txt, re.M)
        mc = re.search(r"\[\[([^#\]]+\.srt)", txt)
        if mv and mc:
            cand_v = urllib.parse.unquote(mv.group(1).strip().strip('"').strip("'")).lower()
            if cand_v == v_dec:
                target_srt = MEDIA_LIB_DIR / mc.group(1)
                target_srt.write_text(srt_content, encoding="utf-8", newline="\n")
                return target_srt

    # 2. 若尚未建索引，自動依相對 GDrive 路徑建立 uid 與索引
    try:
        rel_mp4 = str(video_path.relative_to(GDRIVE_ROOT)).replace("/", "\\")
    except ValueError:
        rel_mp4 = str(video_path)
    uid = hashlib.sha256(rel_mp4.encode("utf-8")).hexdigest()[:24]
    srt_name = f"{uid}.zh-TW.srt"
    target_srt = MEDIA_LIB_DIR / srt_name
    target_srt.write_text(srt_content, encoding="utf-8", newline="\n")

    note_fp = MEDIA_LIB_DIR / f"{safe_filename(video_path.stem)}.md"
    if note_fp.exists():
        note_fp = MEDIA_LIB_DIR / f"{safe_filename(video_path.stem)}_{uid[:6]}.md"
    note_fp.write_text(
        "---\n"
        f"mx-uid: {uid}\n"
        f"video: {v_url}\n"
        "captions:\n"
        f'  - "[[{srt_name}#lang=zh-TW&label=繁體中文&default=true]]"\n'
        "---\n\n"
        f"✏️ [[{srt_name}|在右欄編輯繁體字幕]]\n",
        encoding="utf-8",
        newline="\n",
    )
    return target_srt


def sync_transcript_md(transcript_dir: Path, video_path: Path, cues: List[Dict[str, Any]], engine_label: str) -> Optional[Path]:
    """
    由高精度 .srt 單向同步更新對應逐字稿 .md：
    - 嚴格保留既有 15 欄 frontmatter 與 H1 標題
    - 正文全面改寫為與 .srt 100% 一致的 [MM:SS] 時間軸列表
    """
    if not transcript_dir.is_dir():
        return None

    stem = video_path.stem
    ep_prefix = stem[:4] if re.match(r"^EP\d{2}$", stem[:4], re.I) else ""
    target_md = None
    for md in transcript_dir.glob("*.md"):
        if md.stem.startswith(stem) or (ep_prefix and md.stem.upper().startswith(ep_prefix.upper() + "_")):
            target_md = md
            break
    if target_md is None:
        return None

    raw = target_md.read_text(encoding="utf-8")
    m_fm = re.match(r"^(---\r?\n.*?\r?\n---\r?\n)", raw, re.S)
    fm = m_fm.group(1) if m_fm else ""
    body = raw[len(fm) :] if m_fm else raw

    # 保留原本第一個 H1 標題
    m_h1 = re.search(r"^(#\s+.+)$", body, re.M)
    h1 = m_h1.group(1).strip() if m_h1 else f"# {stem}（原始逐字稿）"

    dur_sec = probe_duration_sec(video_path)
    dur_str = f"{int(dur_sec // 60):02d}:{int(dur_sec % 60):02d}" if dur_sec > 0 else "00:00"

    lines = [
        fm.rstrip("\r\n"),
        "",
        h1,
        "",
        f"> 片長：`{dur_str}`｜轉錄引擎：`{engine_label}`｜格式標準：`Vesper 頂端標準（保留句號）`",
        "",
    ]
    for c in cues:
        mm = int(c["start"] // 60)
        ss = int(c["start"] % 60)
        lines.append(f"- `[{mm:02d}:{ss:02d}]` {c['text']}")

    target_md.write_text("\n".join(lines) + "\n", encoding="utf-8", newline="\n")
    return target_md


# ── 主流程 ────────────────────────────────────────────────────────────────────
def process_single_video(
    video_path: Path,
    api_key: Optional[str],
    scope_override: Optional[str],
    force: bool,
    sync_transcript_dir: Optional[Path],
) -> Dict[str, Any]:
    srt_path = video_path.with_suffix(".srt")
    scope = scope_override or detect_lecturer_scope(str(video_path))
    glossary = load_safe_glossary(scope)

    if srt_path.is_file() and not force:
        print(f"[SKIP] 已有字幕（加 --force 可覆蓋）：{video_path.name}")
        return {"video": video_path.name, "status": "skipped"}

    print(f"[START] {video_path.name} | 講師分區={scope} | 安全辭庫={len(glossary)}條")

    with tempfile.TemporaryDirectory(prefix="vault_srt_") as tmp:
        work_dir = Path(tmp)
        segments: List[Dict[str, Any]] = []
        engine_label = f"Groq {GROQ_MODEL}"

        # L0：檢查影片內嵌軟字幕軌
        sub_idx = probe_embedded_subtitle_stream(video_path)
        if sub_idx is not None and not force:
            tmp_srt = work_dir / "embedded.srt"
            if extract_embedded_srt(video_path, sub_idx, tmp_srt):
                engine_label = "L0 Embedded Soft Sub"
                # 解析抽出的 SRT 為 segments 統一進 Vesper 格式正規化
                raw_blocks = re.split(r"\r?\n\r?\n", tmp_srt.read_text(encoding="utf-8", errors="ignore").strip())
                for blk in raw_blocks:
                    ls = blk.splitlines()
                    if len(ls) >= 3 and "-->" in ls[1]:
                        t1, t2 = [x.strip() for x in ls[1].split("-->")]
                        segments.append({
                            "start": _parse_srt_ts(t1),
                            "end": _parse_srt_ts(t2),
                            "text": " ".join(ls[2:]),
                        })

        # L1：主力 Groq whisper-large-v3-turbo
        if not segments:
            if not api_key:
                raise RuntimeError(
                    "找不到 GROQ_API_KEY！請將金鑰填入 C:\\Trading Vault\\System\\.env（格式：GROQ_API_KEY=gsk_...）"
                )
            prompt = LECTURER_PROMPTS.get(scope, LECTURER_PROMPTS["common"])
            chunks = extract_audio_chunks(video_path, work_dir)
            for chunk_mp3, offset in chunks:
                res = call_groq_whisper(chunk_mp3, api_key, prompt)
                for seg in res.get("segments", []):
                    segments.append({
                        "start": float(seg.get("start", 0.0)) + offset,
                        "end": float(seg.get("end", 0.0)) + offset,
                        "text": str(seg.get("text", "")),
                    })

        cues = build_vesper_standard_cues(segments, glossary, keep_period=True)
        report = audit_cues(cues)
        if not report["passed"]:
            raise RuntimeError(f"字幕門禁未通過：{report}")

        srt_text = render_srt(cues)
        srt_path.write_text(srt_text, encoding="utf-8", newline="\n")
        ml_srt = find_or_create_media_lib_srt(video_path, srt_text)

        synced_md = None
        if sync_transcript_dir:
            synced_md = sync_transcript_md(sync_transcript_dir, video_path, cues, engine_label)

        print(
            f"[DONE] {video_path.name} → {report['total_cues']} 條 | "
            f"重疊={report['overlaps']} | 孤兒={report['orphans']} | "
            f"media-lib={ml_srt.name}"
            + (f" | 逐字稿已同步={synced_md.name}" if synced_md else "")
        )
        return {"video": video_path.name, "status": "ok", "scope": scope, "audit": report}


def _parse_srt_ts(ts: str) -> float:
    h, m, rest = ts.split(":")
    s, ms = rest.replace(".", ",").split(",")
    return int(h) * 3600 + int(m) * 60 + int(s) + int(ms) / 1000.0


# ── 離線單元測試（免 API Key）────────────────────────────────────────────────
def run_self_test() -> int:
    print("=== 執行 transcribe_to_srt.py 離線單元測試 ===")

    # 1. 講師分區自動路由測試
    route_cases = [
        (r"G:\我的雲端硬碟\Vesper_課程影音備份\遮住右邊\EP08_停五次.mp4", "vesper"),
        (r"G:\我的雲端硬碟\交易倫_課程影音備份\v7.0_day3.mp4", "allen"),
        (r"D:\Courses\JeaFX\lesson01.mp4", "jeafx"),
        (r"D:\Courses\JLaw\1.3b_VCP.mp4", "jlaw"),
        (r"D:\Misc\random_video.mp4", "common"),
    ]
    for path_s, expected in route_cases:
        got = detect_lecturer_scope(path_s)
        assert got == expected, f"路由失敗：{path_s} expected={expected} got={got}"
    print(f"  [PASS] 講師分區路由測試 ({len(route_cases)}/{len(route_cases)})")

    # 2. 標點正規化與數字保護測試（Vesper 頂端標準）
    vesper_glossary = load_safe_glossary("vesper")
    norm1 = normalize_vesper_style("合起来,下面一条长影线,上面收得很满.", vesper_glossary)
    assert norm1 == "合起來，下面一條長影線，上面收得很滿。", f"標點失敗：{norm1}"
    norm2 = normalize_vesper_style("盈亏比1:3,时间09:30,价格100.1,窄痛到!", vesper_glossary)
    assert norm2 == "盈虧比1:3，時間09:30，價格100.1，窄通道！", f"數字保護/辭庫失敗：{norm2}"
    print("  [PASS] 繁體化、全形標點、數字保護與分區辭庫測試")

    # 3. Vesper 頂端標準斷句、孤兒合併、懸掛虛詞防護與句號保留測試
    mock_segments = [
        {"start": 0.0, "end": 2.4, "text": "现在我们把时间倒回去,回到那一刻,你能看见的"},
        {"start": 2.4, "end": 4.8, "text": "只有一路往下,同一个地方."},
        {"start": 5.0, "end": 7.0, "text": "收盘比开盘高,是阳线,画白色,比开盘低,是阴线"},
        {"start": 7.0, "end": 7.5, "text": "画蓝色."},
        {"start": 8.0, "end": 11.2, "text": "合起来,下面一条长影线,上面收得很满"},
    ]
    cues = build_vesper_standard_cues(mock_segments, vesper_glossary, keep_period=True)
    rep = audit_cues(cues)
    assert rep["passed"], f"門禁失敗：{rep}"
    assert rep["orphans"] == 0, f"仍有孤兒碎片：{cues}"
    assert cues[-1]["text"].endswith("。"), f"未保留句尾句號：{cues[-1]}"
    # 確認沒有「你能看見的」單獨懸掛
    assert not any(c["text"].rstrip("，。") .endswith("你能看見的") for c in cues), f"懸掛虛詞未修復：{cues}"
    print(f"  [PASS] Vesper 頂端標準斷句與門禁測試（輸出 {len(cues)} 條，0 重疊、0 孤兒、保留句號）：")
    for idx, c in enumerate(cues, 1):
        print(f"         #{idx} [{format_srt_ts(c['start'])} --> {format_srt_ts(c['end'])}] {c['text']}")

    print("=== 全部自測通過！ ===")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Trading Vault 零重工・影片轉標準 SRT 統一管線")
    parser.add_argument("--input", help="單支影片路徑或影片資料夾路徑")
    parser.add_argument("--scope", choices=["allen", "vesper", "jeafx", "jlaw", "common"], help="強制指定講師分區（預設自動偵測）")
    parser.add_argument("--api-key", help="Groq API Key（預設讀環境變數或 System/.env）")
    parser.add_argument("--force", action="store_true", help="強制覆蓋既有 .srt（重轉舊 base 字幕時使用）")
    parser.add_argument("--sync-transcript-dir", help="同步更新對應逐字稿 .md 資料夾（完整保留 frontmatter）")
    parser.add_argument("--self-test", action="store_true", help="執行離線單元測試（免 API Key）")
    args = parser.parse_args()

    if args.self_test:
        return run_self_test()

    if not args.input:
        parser.print_help()
        return 1

    inp = Path(args.input)
    if inp.is_file():
        videos = [inp]
    elif inp.is_dir():
        videos = sorted(p for p in inp.iterdir() if p.is_file() and p.suffix.lower() in VIDEO_EXTS)
    else:
        print(f"找不到輸入路徑：{inp}")
        return 1

    if not videos:
        print(f"目錄內沒有支援的影片檔：{inp}")
        return 1

    api_key = load_groq_api_key(args.api_key)
    sync_dir = Path(args.sync_transcript_dir) if args.sync_transcript_dir else None

    ok_cnt = 0
    skip_cnt = 0
    fail_cnt = 0
    for v in videos:
        try:
            res = process_single_video(v, api_key, args.scope, args.force, sync_dir)
            if res["status"] == "ok":
                ok_cnt += 1
            else:
                skip_cnt += 1
        except Exception as e:
            fail_cnt += 1
            print(f"[FAIL] {v.name}: {e}")

    print(f"\n=== 批次結算：成功 {ok_cnt} | 跳過 {skip_cnt} | 失敗 {fail_cnt} ===")
    return 0 if fail_cnt == 0 else 2


if __name__ == "__main__":
    sys.exit(main())
