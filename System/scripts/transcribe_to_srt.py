#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Trading Vault 零重工・影片轉標準 SRT 統一管線 (v3.0 旗艦長片＋多Key輪詢版)
========================================================================
核心能力：
  1. 源頭分級路由（永久禁用本機 base/tiny）：
     - L0：偵測影片內嵌軟字幕軌（未加 --force 時優先直取）
     - L1：Groq `whisper-large-v3` ＋ 靜音/重複幻覺濾除 ＋ 同金鑰 `qwen/qwen3.8-27b` 分批語意精校
  2. 多帳號 Groq Key 輪詢池（GroqKeyPool）：
     - 同時支援 `GROQ_API_KEY` 與 `GROQ_API_KEYS=key1,key2,...`，遇 429 限流自動秒切下一把 Key
  3. Vesper 頂端字幕格式黃金標準（保留句尾句號「。」）：
     - 強句界「。？！」，次選「，：；」，軟目標 12~26 字、硬上限 30 字
     - 自動無縫修復跨行拆詞（如 `高點還是低` + `點結合起來。` → `高點還是低點結合起來。`）
     - 禁懸掛虛詞、自動合併 ≤5 字孤兒碎片、保護時間(09:30)/盈虧比(1:3)/小數(100.1)
  4. 存量零重工升級模式（不重跑音訊、自動備份至 System/backups/srt_pre_v3/）：
     - `--reformat-srt`：純本地 0 API 格式重整＋分區安全辭庫＋media-lib 雙端同步
     - `--proofread-srt`：純文字分批 `qwen/qwen3.8-27b` 同音精校（時間軸 0 變動，每批 90 條支援 3500+ 條長直播）

用法範例：
  python transcribe_to_srt.py --self-test
  python transcribe_to_srt.py --input "<影片或目錄>" [--force] [--sync-transcript-dir "<逐字稿目錄>"]
  python transcribe_to_srt.py --reformat-srt "G:\\我的雲端硬碟\\交易倫_課程影音備份"
  python transcribe_to_srt.py --proofread-srt "G:\\我的雲端硬碟\\交易倫_課程影音備份\\08_v5.0_動能回流"
"""

import argparse
import difflib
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
BACKUP_SRT_DIR = SYSTEM_DIR / "backups" / "srt_pre_v3"
GDRIVE_ROOT = Path(r"G:\我的雲端硬碟")

GROQ_API_URL = "https://api.groq.com/openai/v1/audio/transcriptions"
GROQ_CHAT_URL = "https://api.groq.com/openai/v1/chat/completions"
GROQ_MODEL = "whisper-large-v3"
GROQ_LLM_MODEL = "qwen/qwen3.8-27b"
GROQ_LLM_FALLBACK = "openai/gpt-oss-120b"
MAX_UPLOAD_BYTES = 24 * 1024 * 1024
CHUNK_SECONDS = 40 * 60
LLM_BATCH_SIZE = 90

VIDEO_EXTS = {".mp4", ".mkv", ".mov", ".m4v", ".webm", ".avi"}
SKIP_DIR_KEYWORDS = ("_colab", "_whisper", ".tmp", "__pycache__")

# 斷句參數（參照 Vesper 頂端字幕黃金標準）
SOFT_MAX_CHARS = 26
HARD_MAX_CHARS = 30
ORPHAN_MAX_CHARS = 5
MIN_CUE_DURATION = 0.60
ORPHAN_MERGE_MAX_GAP = 0.90
SEAMLESS_WORD_GAP = 0.15  # 兩條間隔 <= 0.15s 且前條無標點 → 視為同詞被拆斷，直接無縫拼接

STRONG_END_PUNCT = set("。？！")
SOFT_BREAK_PUNCT = set("，、：；")
ALL_PUNCT = STRONG_END_PUNCT | SOFT_BREAK_PUNCT | set("…")
FORBIDDEN_TRAILING_WORDS = (
    "的", "了", "著", "過", "在", "和", "跟", "與", "把", "被", "讓", "給",
    "從", "向", "往", "到", "對", "但", "但是", "可是", "然後", "所以",
    "因為", "如果", "要是", "只要", "就算", "而且", "或者", "還是", "就是",
)

STARTER_WORDS = (
    "然後呢", "然後", "但是", "可是", "不過", "所以", "因為", "如果", "要是",
    "比如說", "舉個例子", "第一", "第二", "第三", "第四", "第五",
    "其實", "就是", "另外", "而且", "或者", "那為什麼", "那麼", "OK", "Alright",
)
FORBIDDEN_LEADING_CHARS = set("的得地了著過嗎呢吧啊呀哦嘛")
RESEGMENT_PARAS_PER_CALL = 3
RESEGMENT_TARGET_CHARS = 240
RESEGMENT_MAX_GAP = 1.50
HALLUCINATION_EXACT = {
    "謝謝", "謝謝。", "謝謝觀看", "謝謝觀看。", "感謝觀看", "感謝觀看。",
    "感謝收看", "感謝收看。", "字幕由", "請不吝點讚", "訂閱", "按讚",
}

LECTURER_PROMPTS: Dict[str, str] = {
    "vesper": (
        "以下是繁體中文價格行為看圖教學，保留標準全形標點與句號。"
        "專詞：遮住右邊、K線、陽線、陰線、實體、影線、上影線、下影線、十字星、趨勢K線、"
        "內包、外包、反轉K線、擺動高點、擺動低點、突破、窄通道、寬通道、震盪區間、"
        "區間上沿、區間下沿、回調、止損、勝率、改口線、Always In、一直在場、Al Brooks。"
    ),
    "allen": (
        "以下是繁體中文交易系統教學，保留標準全形標點與句號，並保留馬華/粵語自然口語與英文交易術語。"
        "專詞：交易倫、EMA50、日線、4小時、1小時、5分鐘、Pivot、P線、FX365、Killzones、"
        "動能回流、動能壓縮、流動性、Sweep、止損、盈虧比、R倍數、結構破壞、BOS、CHoCH、FVG、OB、OTE、"
        "黃金、XAUUSD、納指、US30、歐美、OANDA、TradingView、Axi、Prop Firm。"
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


class AuthError(RuntimeError):
    """API 金鑰認證錯誤（401/403），應立即中斷批次。"""


# ── 多帳號 Groq API Key 輪詢池 ────────────────────────────────────────────────
class GroqKeyPool:
    """支援多組 Groq API Key 自動輪詢：單一帳號遇 429 限流時自動秒切下一組 Key。"""

    def __init__(self, keys: List[str]):
        cleaned: List[str] = []
        for raw in keys:
            k = raw.strip().strip('"').strip("'")
            if k.startswith("gsk_gsk_"):
                k = k[4:]
            if k and not k.startswith("gsk_請貼上") and k not in cleaned:
                cleaned.append(k)
        self.keys = cleaned
        self.cooldown_until: Dict[str, float] = {k: 0.0 for k in cleaned}
        self.cursor = 0

    def __len__(self) -> int:
        return len(self.keys)

    def acquire(self) -> str:
        if not self.keys:
            raise RuntimeError(
                "找不到 GROQ_API_KEY / GROQ_API_KEYS！請填入 C:\\Trading Vault\\System\\.env"
            )
        now = time.time()
        n = len(self.keys)
        for offset in range(n):
            idx = (self.cursor + offset) % n
            k = self.keys[idx]
            if self.cooldown_until.get(k, 0.0) <= now:
                self.cursor = (idx + 1) % n
                return k
        # 若全部 Key 都在冷卻中，等最快解禁的那一把
        soonest_k = min(self.keys, key=lambda x: self.cooldown_until.get(x, 0.0))
        wait_s = max(0.5, self.cooldown_until[soonest_k] - now)
        print(f"  [KeyPool] 所有 {n} 組 Key 皆限流中，等待 {wait_s:.1f}s 後續跑...")
        time.sleep(wait_s)
        return soonest_k

    def mark_rate_limited(self, key: str, retry_after_sec: float) -> None:
        self.cooldown_until[key] = time.time() + max(2.0, retry_after_sec)


def load_groq_key_pool(cli_key: Optional[str] = None) -> GroqKeyPool:
    """依序收集 CLI / 環境變數 / System/.env / Vault/.env / ~/.env 的所有 GROQ 金鑰。"""
    collected: List[str] = []

    def _add_raw(val: str) -> None:
        for part in re.split(r"[,;\s]+", val.strip()):
            if part:
                collected.append(part)

    if cli_key:
        _add_raw(cli_key)
    if os.environ.get("GROQ_API_KEYS"):
        _add_raw(os.environ["GROQ_API_KEYS"])
    if os.environ.get("GROQ_API_KEY"):
        _add_raw(os.environ["GROQ_API_KEY"])

    for fp in (SYSTEM_DIR / ".env", VAULT_ROOT / ".env", Path.cwd() / ".env", Path.home() / ".env"):
        if not fp.is_file():
            continue
        for raw_line in fp.read_text(encoding="utf-8-sig", errors="ignore").splitlines():
            line = raw_line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            k = k.strip()
            if k in ("GROQ_API_KEYS", "GROQ_API_KEY"):
                _add_raw(v)

    return GroqKeyPool(collected)


# ── 工具與文本正規化 ──────────────────────────────────────────────────────────
def detect_lecturer_scope(hint_path: str) -> str:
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


_GLOSSARY_CACHE: Dict[str, List[Tuple[str, str]]] = {}


def load_safe_glossary(scope: str) -> List[Tuple[str, str]]:
    if scope in _GLOSSARY_CACHE:
        return _GLOSSARY_CACHE[scope]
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
    res = sorted(pairs.items(), key=lambda x: len(x[0]), reverse=True)
    _GLOSSARY_CACHE[scope] = res
    return res


_CC_INSTANCE = None


def to_traditional_tw(text: str) -> str:
    global _CC_INSTANCE
    if OpenCC is None:
        return text
    if _CC_INSTANCE is None:
        _CC_INSTANCE = OpenCC("s2tw")
    return _CC_INSTANCE.convert(text)


def normalize_vesper_style(text: str, glossary: List[Tuple[str, str]]) -> str:
    """繁體化＋標準全形標點（保護時間 09:30 / 盈虧比 1:3 / 小數 100.1）＋安全辭庫。"""
    s = text.strip()
    if not s:
        return ""

    s = to_traditional_tw(s)

    # 保護英文詞間空白，清除中文與中文、中文與標點間多餘空白
    s = re.sub(r"\s+", " ", s)
    s = re.sub(r"([\u4e00-\u9fff])\s+([\u4e00-\u9fff])", r"\1\2", s)
    s = re.sub(r"([\u4e00-\u9fff])\s+([,，。\.？！\?!：:;；、])", r"\1\2", s)
    s = re.sub(r"([,，。？！\?!：:;；、])\s+([\u4e00-\u9fff])", r"\1\2", s)

    # 半形標點 → 全形中文標點（保護數字冒號 1:3、09:30 與小數點 100.1）
    s = s.replace(",", "，").replace("?", "？").replace("!", "！").replace(";", "；")
    s = re.sub(r"(?<!\d):(?!\d)", "：", s)
    s = re.sub(r"([\u4e00-\u9fff])\.(?!\d)", r"\1。", s)

    # K線統一
    s = re.sub(r"\b[kK]\s*線", "K線", s)

    # 連續標點收斂
    s = re.sub(r"，{2,}", "，", s)
    s = re.sub(r"。{2,}", "。", s)
    s = re.sub(r"？{2,}", "？", s)
    s = re.sub(r"，([。？！])", r"\1", s)

    for wrong, right in glossary:
        if wrong in s:
            s = s.replace(wrong, right)

    return s.strip()


def effective_char_len(text: str) -> int:
    cjk = len(re.findall(r"[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]", text))
    other = len(text) - cjk
    return cjk + math.ceil(other * 0.6)


def has_forbidden_trailing(text: str) -> bool:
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


def parse_srt_ts(ts: str) -> float:
    h, m, rest = ts.strip().split(":")
    s, ms = rest.replace(".", ",").split(",")
    return int(h) * 3600 + int(m) * 60 + int(s) + int(ms) / 1000.0


def parse_srt_file(srt_path: Path) -> List[Dict[str, Any]]:
    raw = srt_path.read_text(encoding="utf-8-sig", errors="ignore").strip()
    if not raw:
        return []
    blocks = re.split(r"\r?\n\r?\n", raw)
    out: List[Dict[str, Any]] = []
    for blk in blocks:
        ls = [l.strip() for l in blk.splitlines() if l.strip()]
        if len(ls) >= 3 and "-->" in ls[1]:
            t1, t2 = ls[1].split("-->", 1)
            out.append({
                "start": parse_srt_ts(t1),
                "end": parse_srt_ts(t2),
                "text": " ".join(ls[2:]),
            })
    return out


# ── 靜音幻覺濾除 ＋ Vesper 頂端標準斷句引擎 ────────────────────────────────────
def filter_whisper_hallucinations(
    segments: List[Dict[str, Any]], total_duration: float = 0.0
) -> Tuple[List[Dict[str, Any]], int]:
    cleaned: List[Dict[str, Any]] = []
    dropped = 0
    for i, seg in enumerate(segments):
        txt = str(seg.get("text", "")).strip()
        if not txt:
            dropped += 1
            continue
        no_speech = float(seg.get("no_speech_prob", 0.0) or 0.0)
        avg_logprob = float(seg.get("avg_logprob", 0.0) or 0.0)
        comp_ratio = float(seg.get("compression_ratio", 1.0) or 1.0)
        s_start = float(seg.get("start", 0.0) or 0.0)
        s_end = float(seg.get("end", s_start) or s_start)

        if no_speech >= 0.65 or comp_ratio > 2.4 or (avg_logprob < -1.0 and no_speech >= 0.40):
            dropped += 1
            continue

        norm_t = to_traditional_tw(txt).strip()
        is_tail = (i == len(segments) - 1) and (total_duration <= 0 or s_start >= total_duration - 3.5)
        if norm_t in HALLUCINATION_EXACT and (is_tail or no_speech >= 0.30):
            dropped += 1
            continue

        if cleaned:
            prev_norm = to_traditional_tw(str(cleaned[-1].get("text", "")).strip())
            if norm_t == prev_norm and (s_end - s_start) <= 4.0:
                dropped += 1
                continue

        cleaned.append(seg)

    if len(segments) >= 2:
        dup_texts = set()
        for a, b in zip(segments, segments[1:]):
            ta = to_traditional_tw(str(a.get("text", "")).strip())
            tb = to_traditional_tw(str(b.get("text", "")).strip())
            if ta and ta == tb and len(ta) >= 4:
                dup_texts.add(ta)
        if dup_texts:
            final_cleaned = []
            for seg in cleaned:
                nt = to_traditional_tw(str(seg.get("text", "")).strip())
                if nt in dup_texts and (
                    float(seg.get("no_speech_prob", 0.0) or 0.0) >= 0.20
                    or float(seg.get("avg_logprob", 0.0) or 0.0) < -0.55
                ):
                    dropped += 1
                    continue
                final_cleaned.append(seg)
            cleaned = final_cleaned

    return cleaned, dropped


def _split_long_clause(text: str, start: float, end: float) -> List[Dict[str, Any]]:
    if effective_char_len(text) <= HARD_MAX_CHARS:
        return [{"start": start, "end": end, "text": text}]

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
        # 無標點長句：優先尋找天然起句詞（然後/但是/所以/第一/第二/如果/OK...）之前切分，且禁切在「的/得/地/了/著」之前
        starter_cands: List[Tuple[float, int]] = []
        for w in STARTER_WORDS:
            start_pos = 5
            while True:
                idx = text.find(w, start_pos)
                if idx == -1 or idx > n - 5:
                    break
                if not has_forbidden_trailing(text[:idx]) and text[idx] not in FORBIDDEN_LEADING_CHARS:
                    starter_cands.append((abs(idx - mid), idx))
                start_pos = idx + len(w)
        if starter_cands:
            starter_cands.sort(key=lambda x: x[0])
            cut = starter_cands[0][1]
        else:
            cut = int(round(mid))
            for offset in range(0, min(10, n // 3)):
                for cand in (cut + offset, cut - offset):
                    if (
                        5 <= cand <= n - 5
                        and not has_forbidden_trailing(text[:cand])
                        and text[cand] not in FORBIDDEN_LEADING_CHARS
                    ):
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
    raw = str(seg.get("text", "")).strip()
    norm = normalize_vesper_style(raw, glossary)
    if not norm:
        return []

    s_start = float(seg.get("start", 0.0))
    s_end = float(seg.get("end", s_start + 1.0))
    if s_end <= s_start:
        s_end = s_start + 0.8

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
    clauses: List[Dict[str, Any]] = []
    for seg in segments:
        clauses.extend(_extract_clauses_from_segment(seg, glossary))

    if not clauses:
        return []

    # Pass 1：合併跨行拆詞、懸掛虛詞、未完短句、孤兒碎片
    merged: List[Dict[str, Any]] = []
    for c in clauses:
        if not merged:
            merged.append(dict(c))
            continue
        prev = merged[-1]
        gap = c["start"] - prev["end"]
        prev_txt = prev["text"]
        cur_txt = c["text"]

        prev_no_punct = prev_txt[-1] not in ALL_PUNCT
        prev_unfinished = prev_txt[-1] not in STRONG_END_PUNCT
        combined_len = effective_char_len(prev_txt) + effective_char_len(cur_txt)

        # 偵測同詞被硬拆（如「高點還是低」+「點結合起來。」：前無標點、間隔 <= 0.15s、皆為中文接續）
        is_broken_word = (
            prev_no_punct
            and gap <= SEAMLESS_WORD_GAP
            and bool(re.search(r"[\u4e00-\u9fff]$", prev_txt))
            and bool(re.match(r"^[\u4e00-\u9fff]", cur_txt))
        )

        should_merge = False
        if gap <= ORPHAN_MERGE_MAX_GAP:
            if (is_broken_word or has_forbidden_trailing(prev_txt)) and combined_len <= HARD_MAX_CHARS * 2:
                should_merge = True
            elif prev_unfinished and combined_len <= SOFT_MAX_CHARS:
                should_merge = True
            elif effective_char_len(cur_txt) <= ORPHAN_MAX_CHARS and combined_len <= HARD_MAX_CHARS:
                should_merge = True
            elif effective_char_len(prev_txt) <= ORPHAN_MAX_CHARS and combined_len <= HARD_MAX_CHARS:
                should_merge = True

        if should_merge:
            if not prev_no_punct:
                joiner = ""
            elif is_broken_word:
                # 無縫拼接修復被拆開的詞（不插入逗號）
                joiner = ""
            elif re.search(r"[A-Za-z0-9]$", prev_txt) and re.match(r"^[A-Za-z0-9]", cur_txt):
                joiner = " "
            else:
                joiner = "，"
            prev["text"] = f"{prev_txt}{joiner}{cur_txt}"
            prev["end"] = max(prev["end"], c["end"])
        else:
            merged.append(dict(c))

    # Pass 2：超長條重新在乾淨語意點切開
    balanced: List[Dict[str, Any]] = []
    for c in merged:
        balanced.extend(_split_long_clause(c["text"], c["start"], c["end"]))

    # Pass 3：保留句尾句號「。」
    final_cues: List[Dict[str, Any]] = []
    for i, c in enumerate(balanced):
        txt = c["text"].strip()
        if not txt:
            continue
        if keep_period and txt[-1] not in (STRONG_END_PUNCT | SOFT_BREAK_PUNCT | set("…")):
            next_gap = (balanced[i + 1]["start"] - c["end"]) if i + 1 < len(balanced) else 9.9
            if next_gap >= 0.35:
                txt += "。"
        final_cues.append({"start": c["start"], "end": c["end"], "text": txt})

    # Pass 4：時間軸嚴格遞增零重疊門禁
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
    overlaps = invalid_order = orphans = overlong = halfwidth_punct = 0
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


# ── 分批 Groq LLM 語意同音精校（支援 3500+ 條長直播＋多 Key 輪詢） ─────────────
def _proofread_one_batch(
    batch_cues: List[Dict[str, Any]],
    key_pool: GroqKeyPool,
    scope: str,
    llm_model: str,
) -> Tuple[List[Dict[str, Any]], int]:
    domain_hint = LECTURER_PROMPTS.get(scope, LECTURER_PROMPTS["common"])
    allen_extra = (
        "6. 講者為 Allen（馬來西亞華語並夾雜粵語口語及英文交易術語），務必保留原有的自然口語（如呢、OK、對吧、蠻足夠）與英文術語（BOS/CHoCH/OB/FVG/Sweep/EMA50/Pivot/FX365/Killzones/R倍數/OANDA），絕不可硬改為生硬書面語。\n"
        if scope == "allen"
        else ""
    )
    system_prompt = (
        "你是專業繁體中文交易課程字幕校對員，專職修正語音辨識（ASR）的同音錯別字。\n"
        f"課程領域與正確專詞參考：{domain_hint}\n"
        "嚴格規則：\n"
        "1. 輸入是 JSON 物件 {\"items\": [{\"id\": 1, \"t\": \"...\"}, ...]}，必須回傳相同格式 JSON 物件 {\"items\": [{\"id\": 1, \"t\": \"...\"}, ...]}。\n"
        "2. 必須嚴格保持 1:1 對應，id 數量與順序完全一致，絕不可合併、拆分、新增或刪除任何一條。\n"
        "3. 只修正明顯的語音同音錯別字與標點錯漏，不改寫講者原意；原本正確的句子原字不動保留。\n"
        "4. 格式對齊 Vesper 頂端標準：純繁體中文、標準全形標點（，、：；？！），完整句尾保留全形句號「。」；保護時間（09:30）、盈虧比（1:3）、小數（100.1）。\n"
        "5. 只輸出合法 JSON，不要輸出任何說明、推理或 markdown 區塊。\n"
        + allen_extra
    )

    payload_items = [{"id": i + 1, "t": c["text"]} for i, c in enumerate(batch_cues)]
    user_content = json.dumps({"items": payload_items}, ensure_ascii=False)
    models_to_try = [llm_model] + ([GROQ_LLM_FALLBACK] if llm_model != GROQ_LLM_FALLBACK else [])

    parsed = None
    for mdl in models_to_try:
        body: Dict[str, Any] = {
            "model": mdl,
            "temperature": 0,
            "response_format": {"type": "json_object"},
            "messages": [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_content},
            ],
        }
        if "qwen" in mdl.lower():
            body["reasoning_effort"] = "none"

        max_attempts = max(4, len(key_pool) * 2)
        for attempt in range(1, max_attempts + 1):
            api_key = key_pool.acquire()
            headers = {"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"}
            try:
                resp = requests.post(GROQ_CHAT_URL, headers=headers, json=body, timeout=180)
                if resp.status_code == 200:
                    content = resp.json()["choices"][0]["message"]["content"]
                    content = re.sub(r"<think>.*?</think>", "", content, flags=re.S).strip()
                    content = re.sub(r"^```(?:json)?\s*|\s*```$", "", content, flags=re.S).strip()
                    parsed = json.loads(content)
                    break
                if resp.status_code in (401, 403):
                    raise AuthError(f"Groq LLM 認證失敗 ({resp.status_code})：{resp.text[:200]}")
                if resp.status_code == 400 and "reasoning_effort" in body:
                    body.pop("reasoning_effort", None)
                    continue
                if resp.status_code == 429:
                    wait_s = float(resp.headers.get("Retry-After", "8"))
                    key_pool.mark_rate_limited(api_key, wait_s)
                    continue
                if resp.status_code in (500, 502, 503, 504) and attempt < max_attempts:
                    time.sleep(3 * min(attempt, 3))
                    continue
                break
            except AuthError:
                raise
            except Exception:
                if attempt < max_attempts:
                    time.sleep(2)
        if parsed and isinstance(parsed.get("items"), list):
            break

    if not parsed or not isinstance(parsed.get("items"), list):
        return [dict(c) for c in batch_cues], 0

    id_map: Dict[int, str] = {}
    for it in parsed["items"]:
        if isinstance(it, dict) and "id" in it and "t" in it:
            try:
                id_map[int(it["id"])] = str(it["t"]).strip()
            except Exception:
                pass

    glossary = load_safe_glossary(scope)
    fixed = 0
    out: List[Dict[str, Any]] = []
    for idx, c in enumerate(batch_cues, 1):
        orig = c["text"]
        cand = id_map.get(idx)
        if cand:
            cand = normalize_vesper_style(cand, glossary)
            len_diff = abs(len(cand) - len(orig))
            if cand and len_diff <= max(6, int(len(orig) * 0.45)):
                if cand != orig:
                    fixed += 1
                out.append({"start": c["start"], "end": c["end"], "text": cand})
                continue
        out.append(dict(c))
    return out, fixed


def call_groq_llm_proofread(
    cues: List[Dict[str, Any]],
    key_pool: GroqKeyPool,
    scope: str,
    llm_model: str = GROQ_LLM_MODEL,
    batch_size: int = LLM_BATCH_SIZE,
) -> Tuple[List[Dict[str, Any]], int]:
    """分批送校任意長度字幕（每批 90 條，完美支援 Allen 3,500+ 條長直播）。"""
    if requests is None or not cues:
        return cues, 0

    total_batches = math.ceil(len(cues) / batch_size)
    out_all: List[Dict[str, Any]] = []
    total_fixed = 0
    for b_idx in range(total_batches):
        batch = cues[b_idx * batch_size : (b_idx + 1) * batch_size]
        res_batch, fixed = _proofread_one_batch(batch, key_pool, scope, llm_model)
        out_all.extend(res_batch)
        total_fixed += fixed
        if total_batches > 1 and ((b_idx + 1) % 5 == 0 or b_idx + 1 == total_batches):
            print(f"    [LLM分批] {b_idx + 1}/{total_batches} 批完成（累計精校 {total_fixed} 條）")
    return out_all, total_fixed


# ── 段落語意重斷句 ＋ 字元錨點時間回投（根治既有舊 SRT 排版斷句問題） ────────
def _extract_core_chars(text: str) -> Tuple[str, List[int]]:
    """取出中文字與英數字元（小寫化供對齊）及其在原字串中的索引。"""
    chars: List[str] = []
    positions: List[int] = []
    for i, ch in enumerate(text):
        if re.match(r"[\u4e00-\u9fffA-Za-z0-9]", ch):
            chars.append(ch.lower())
            positions.append(i)
    return "".join(chars), positions


def _group_into_paragraphs(segments: List[Dict[str, Any]]) -> List[List[Dict[str, Any]]]:
    """依靜音大停頓（>=1.5s）與字數上限（~240字）將原 SRT 聚合成自然語音段落。"""
    paras: List[List[Dict[str, Any]]] = []
    cur: List[Dict[str, Any]] = []
    cur_chars = 0
    for seg in segments:
        txt = str(seg.get("text", "")).strip()
        if not txt:
            continue
        if cur:
            gap = float(seg["start"]) - float(cur[-1]["end"])
            if gap >= RESEGMENT_MAX_GAP or (cur_chars + len(txt) > RESEGMENT_TARGET_CHARS and cur_chars >= 100):
                paras.append(cur)
                cur = []
                cur_chars = 0
        cur.append(seg)
        cur_chars += len(txt)
    if cur:
        paras.append(cur)
    return paras


def project_lines_to_timestamps(
    orig_segs: List[Dict[str, Any]],
    new_lines: List[str],
    min_similarity: float = 0.76,
) -> Optional[List[Dict[str, Any]]]:
    """
    字元錨點時間回投（Character-Anchor Time Projection）：
    - 建立原段落每個核心字元的毫秒時間區間
    - 透過 SequenceMatcher 將重斷句後的每一行精準映射回原片真實起迄毫秒
    - 若相似度低於門禁（防漏句/幻覺），回傳 None 觸發安全回退
    """
    orig_core_chars: List[str] = []
    char_times: List[Tuple[float, float]] = []
    for seg in orig_segs:
        s_t = float(seg["start"])
        e_t = max(s_t + 0.1, float(seg["end"]))
        core, _ = _extract_core_chars(str(seg["text"]))
        if not core:
            continue
        k = len(core)
        for j, ch in enumerate(core):
            orig_core_chars.append(ch)
            t0 = s_t + (e_t - s_t) * (j / k)
            t1 = s_t + (e_t - s_t) * ((j + 1) / k)
            char_times.append((t0, t1))

    if not orig_core_chars:
        return None

    clean_lines = [ln.strip() for ln in new_lines if ln and ln.strip()]
    if not clean_lines:
        return None

    new_core_chars: List[str] = []
    line_spans: List[Tuple[int, int]] = []
    for ln in clean_lines:
        core, _ = _extract_core_chars(ln)
        s_idx = len(new_core_chars)
        new_core_chars.extend(list(core))
        e_idx = len(new_core_chars)
        line_spans.append((s_idx, e_idx))

    if not new_core_chars:
        return None

    orig_str = "".join(orig_core_chars)
    new_str = "".join(new_core_chars)
    sm = difflib.SequenceMatcher(None, orig_str, new_str, autojunk=False)
    ratio = sm.ratio()
    len_ratio = len(new_str) / max(1, len(orig_str))
    if ratio < min_similarity or len_ratio < 0.75 or len_ratio > 1.28:
        return None

    # 建立 new_idx -> orig_idx 的連續對映（精確匹配直接取錨點，其餘線性內插）
    n_new = len(new_core_chars)
    n_orig = len(orig_core_chars)
    mapped_orig: List[Optional[float]] = [None] * n_new
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == "equal":
            for k in range(j2 - j1):
                mapped_orig[j1 + k] = float(i1 + k)
        elif tag == "replace" and (j2 - j1) > 0 and (i2 - i1) > 0:
            for k in range(j2 - j1):
                frac = k / max(1, (j2 - j1) - 1) if (j2 - j1) > 1 else 0.5
                mapped_orig[j1 + k] = i1 + frac * max(0, (i2 - i1) - 1)

    # 填補 insert 空缺：線性內插前後已知錨點
    known = [(idx, val) for idx, val in enumerate(mapped_orig) if val is not None]
    if not known:
        return None
    for idx in range(n_new):
        if mapped_orig[idx] is not None:
            continue
        if idx < known[0][0]:
            mapped_orig[idx] = max(0.0, known[0][1] - (known[0][0] - idx))
        elif idx > known[-1][0]:
            mapped_orig[idx] = min(float(n_orig - 1), known[-1][1] + (idx - known[-1][0]))
        else:
            # 找左右最近錨點
            left_k = max(p for p in known if p[0] < idx)
            right_k = min(p for p in known if p[0] > idx)
            frac = (idx - left_k[0]) / max(1, right_k[0] - left_k[0])
            mapped_orig[idx] = left_k[1] + frac * (right_k[1] - left_k[1])

    def _idx_to_time(pos_f: float, is_end: bool) -> float:
        i_clamped = max(0, min(n_orig - 1, int(round(pos_f))))
        return char_times[i_clamped][1] if is_end else char_times[i_clamped][0]

    projected: List[Dict[str, Any]] = []
    para_start = float(orig_segs[0]["start"])
    para_end = float(orig_segs[-1]["end"])
    for ln, (s_i, e_i) in zip(clean_lines, line_spans):
        if e_i <= s_i:
            continue
        t_s = _idx_to_time(mapped_orig[s_i], False)
        t_e = _idx_to_time(mapped_orig[e_i - 1], True)
        if t_e <= t_s:
            t_e = min(para_end, t_s + 0.6)
        projected.append({"start": max(para_start, t_s), "end": min(para_end, t_e), "text": ln})

    return projected if projected else None


def _resegment_para_batch(
    para_batch: List[Tuple[int, List[Dict[str, Any]]]],
    key_pool: GroqKeyPool,
    scope: str,
    llm_model: str = GROQ_LLM_MODEL,
) -> Dict[int, List[str]]:
    domain_hint = LECTURER_PROMPTS.get(scope, LECTURER_PROMPTS["common"])
    allen_extra = (
        "6. 講者為 Allen（馬來西亞華語並夾雜粵語口語及英文交易術語），必須完整保留原口語（呢、OK、對吧、蠻足夠）與英文專詞（BOS/CHoCH/OB/FVG/Sweep/EMA50/Pivot/FX365/Killzones/R倍數/OANDA），絕不可摘要或改寫成生硬文章。\n"
        if scope == "allen"
        else ""
    )
    system_prompt = (
        "你是專業繁體中文交易課程字幕重斷句與標點專家，目標是將斷句凌亂或缺少標點的舊字幕，重排為「Vesper 頂端字幕黃金標準」。\n"
        f"領域專詞參考：{domain_hint}\n"
        "嚴格規則：\n"
        "1. 輸入 JSON 為 {\"paragraphs\": [{\"pid\": 1, \"raw\": \"連續口語段落\"}, ...]}，請回傳相同 pid 的 JSON：{\"paragraphs\": [{\"pid\": 1, \"lines\": [\"第一行。\", \"第二行，\", ...]}, ...]}。\n"
        "2. 必須 100% 忠實保留原話所有內容與詞序，不可刪減、不可摘要、不可增補新內容；僅修正明顯的同音錯別字。\n"
        "3. 補齊清晰自然的標準全形標點（，、：；？！），完整句尾必須保留全形句號「。」；修正原本把半句停頓誤標成句號「。」的碎句；保護數字時間（09:30）、盈虧比（1:3）、小數（100.1）。\n"
        "4. 斷行黃金標準：\n"
        "   - 每行約 10～24 字（單屏一行易讀，絕不超過 28 字，不產生 2～5 字碎條）；\n"
        "   - 嚴格按語意完整處斷行，把「OK、然後、但是、可是、所以、因為、如果、第一、第二、第三、第四、比如說、那、其實」等起句詞一律放在新行開頭，絕不留在上一行句尾；\n"
        "   - 絕不可在詞語中間斷開（嚴禁切在「的/得/地/了/著」前後，如禁止「長線」/「的系統」、「然」/「後」）。\n"
        "5. 只輸出合法 JSON，不要任何說明或 markdown。\n"
        + allen_extra
    )

    items = []
    for pid, segs in para_batch:
        # 去除原本舊 SRT 的錯誤換行與多餘空白，保留文字流讓 LLM 重新標點斷句
        raw_joined = "".join(str(s["text"]).strip() for s in segs)
        raw_joined = re.sub(r"\s+", " ", raw_joined).strip()
        items.append({"pid": pid, "raw": raw_joined})

    user_content = json.dumps({"paragraphs": items}, ensure_ascii=False)
    models_to_try = [llm_model] + ([GROQ_LLM_FALLBACK] if llm_model != GROQ_LLM_FALLBACK else [])

    parsed = None
    for mdl in models_to_try:
        body: Dict[str, Any] = {
            "model": mdl,
            "temperature": 0,
            "response_format": {"type": "json_object"},
            "messages": [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_content},
            ],
        }
        if "qwen" in mdl.lower():
            body["reasoning_effort"] = "none"

        max_attempts = max(4, len(key_pool) * 2)
        for attempt in range(1, max_attempts + 1):
            api_key = key_pool.acquire()
            headers = {"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"}
            try:
                resp = requests.post(GROQ_CHAT_URL, headers=headers, json=body, timeout=180)
                if resp.status_code == 200:
                    content = resp.json()["choices"][0]["message"]["content"]
                    content = re.sub(r"<think>.*?</think>", "", content, flags=re.S).strip()
                    content = re.sub(r"^```(?:json)?\s*|\s*```$", "", content, flags=re.S).strip()
                    parsed = json.loads(content)
                    break
                if resp.status_code in (401, 403):
                    raise AuthError(f"Groq LLM 認證失敗 ({resp.status_code})：{resp.text[:200]}")
                if resp.status_code == 400 and "reasoning_effort" in body:
                    body.pop("reasoning_effort", None)
                    continue
                if resp.status_code == 429:
                    wait_s = float(resp.headers.get("Retry-After", "8"))
                    key_pool.mark_rate_limited(api_key, wait_s)
                    continue
                if resp.status_code in (500, 502, 503, 504) and attempt < max_attempts:
                    time.sleep(3 * min(attempt, 3))
                    continue
                break
            except AuthError:
                raise
            except Exception:
                if attempt < max_attempts:
                    time.sleep(2)
        if parsed and isinstance(parsed.get("paragraphs"), list):
            break

    out: Dict[int, List[str]] = {}
    if parsed and isinstance(parsed.get("paragraphs"), list):
        for p in parsed["paragraphs"]:
            if isinstance(p, dict) and "pid" in p and isinstance(p.get("lines"), list):
                try:
                    out[int(p["pid"])] = [str(x).strip() for x in p["lines"] if str(x).strip()]
                except Exception:
                    pass
    return out


def resegment_existing_srt(
    srt_path: Path,
    key_pool: GroqKeyPool,
    scope_override: Optional[str],
) -> Dict[str, Any]:
    """
    段落語意重斷句 ＋ 字元錨點時間回投（專治既有舊 SRT 排版斷句爛）：
    - 自動備份原檔至 System/backups/srt_pre_v3/（若已備份則保留最原始版）
    - 依語音自然段落送 Qwen3.8 重新補標點與語意斷行，再用字元錨點精準回投原時間軸
    - 任何段落若未通過相似度門禁，自動安全回退本地增強斷句版（絕不漏句）
    """
    scope = scope_override or detect_lecturer_scope(str(srt_path))
    glossary = load_safe_glossary(scope)
    orig_segments = parse_srt_file(srt_path)
    if not orig_segments:
        return {"srt": srt_path.name, "status": "empty"}

    backup_original_srt(srt_path)
    paras = _group_into_paragraphs(orig_segments)
    total_calls = math.ceil(len(paras) / RESEGMENT_PARAS_PER_CALL)
    print(f"[RESEG] {srt_path.name} ({len(orig_segments)} 條 → {len(paras)} 段 / {total_calls} 批, 分區={scope}, Key數={len(key_pool)})...", flush=True)

    reseg_ok_paras = 0
    fallback_paras = 0
    final_cues: List[Dict[str, Any]] = []

    for call_i in range(total_calls):
        start_p = call_i * RESEGMENT_PARAS_PER_CALL
        batch = [(p_idx, paras[p_idx]) for p_idx in range(start_p, min(len(paras), start_p + RESEGMENT_PARAS_PER_CALL))]
        llm_map = _resegment_para_batch(batch, key_pool, scope)

        for p_idx, segs in batch:
            lines = llm_map.get(p_idx)
            projected = None
            if lines:
                norm_lines = [normalize_vesper_style(ln, glossary) for ln in lines]
                norm_lines = [ln for ln in norm_lines if ln]
                projected = project_lines_to_timestamps(segs, norm_lines)
            if projected:
                # 若 LLM 偶爾回傳單行 > HARD_MAX_CHARS+2，再走一次本地安全拆分
                for item in projected:
                    final_cues.extend(_split_long_clause(item["text"], item["start"], item["end"]))
                reseg_ok_paras += 1
            else:
                final_cues.extend(build_vesper_standard_cues(segs, glossary, keep_period=True))
                fallback_paras += 1

        if total_calls > 1 and ((call_i + 1) % 8 == 0 or call_i + 1 == total_calls):
            print(f"    [重斷句進度] {call_i + 1}/{total_calls} 批完成（成功 {reseg_ok_paras} 段 / 回退 {fallback_paras} 段）", flush=True)

    # 最後時間軸遞增零重疊與句尾句號收尾門禁
    for i, c in enumerate(final_cues):
        txt = normalize_vesper_style(c["text"], glossary)
        if txt and txt[-1] not in (STRONG_END_PUNCT | SOFT_BREAK_PUNCT | set("…")):
            next_gap = (final_cues[i + 1]["start"] - c["end"]) if i + 1 < len(final_cues) else 9.9
            if next_gap >= 0.35:
                txt += "。"
        c["text"] = txt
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

    final_cues = [c for c in final_cues if c["text"]]
    report = audit_cues(final_cues)
    if not report["passed"]:
        raise RuntimeError(f"重斷句門禁未通過 ({srt_path.name}): {report}")

    new_text = render_srt(final_cues)
    srt_path.write_text(new_text, encoding="utf-8", newline="\n")

    ml_synced = False
    for ext in VIDEO_EXTS:
        cand_vid = srt_path.with_suffix(ext)
        if cand_vid.is_file():
            find_or_create_media_lib_srt(cand_vid, new_text)
            ml_synced = True
            break

    print(
        f"[DONE] {srt_path.name} | {len(orig_segments)}→{len(final_cues)} 條 | "
        f"重斷句成功={reseg_ok_paras}/{len(paras)}段 | 回退={fallback_paras}段 | "
        f"重疊={report['overlaps']} | media-lib={'OK' if ml_synced else '-'}",
        flush=True,
    )
    return {
        "srt": srt_path.name,
        "status": "ok",
        "before_cues": len(orig_segments),
        "after_cues": len(final_cues),
        "reseg_ok": reseg_ok_paras,
        "fallback": fallback_paras,
        "ml_synced": ml_synced,
    }


# ── L0 軟字幕 / 音訊抽取 / Groq Whisper ──────────────────────────────────────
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
            if str(st.get("codec_name", "")).lower() in {"subrip", "srt", "ass", "ssa", "mov_text", "webvtt"}:
                return int(st["index"])
    except Exception:
        return None
    return None


def extract_embedded_srt(video_path: Path, stream_index: int, tmp_srt: Path) -> bool:
    cmd = ["ffmpeg", "-y", "-i", str(video_path), "-map", f"0:{stream_index}", "-c:s", "srt", str(tmp_srt)]
    r = subprocess.run(cmd, capture_output=True, text=True)
    return r.returncode == 0 and tmp_srt.is_file() and tmp_srt.stat().st_size > 20


def extract_audio_chunks(video_path: Path, work_dir: Path) -> List[Tuple[Path, float]]:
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

    total_dur = probe_duration_sec(video_path)
    chunks: List[Tuple[Path, float]] = []
    offset = 0.0
    idx = 0
    while offset < total_dur:
        chunk_mp3 = work_dir / f"chunk_{idx:03d}.mp3"
        subprocess.run(
            ["ffmpeg", "-y", "-ss", f"{offset:.3f}", "-t", str(CHUNK_SECONDS), "-i", str(single_mp3), "-c", "copy", str(chunk_mp3)],
            check=True, capture_output=True,
        )
        chunks.append((chunk_mp3, offset))
        offset += CHUNK_SECONDS
        idx += 1
    return chunks


def call_groq_whisper(
    audio_path: Path,
    key_pool: GroqKeyPool,
    prompt: str,
    whisper_model: str = GROQ_MODEL,
) -> Dict[str, Any]:
    if requests is None:
        raise RuntimeError("缺少 requests 套件，請先安裝 requests。")

    form_fields = [
        ("model", whisper_model),
        ("language", "zh"),
        ("response_format", "verbose_json"),
        ("temperature", "0"),
        ("prompt", prompt),
        ("timestamp_granularities[]", "segment"),
        ("timestamp_granularities[]", "word"),
    ]

    max_attempts = max(4, len(key_pool) * 2)
    for attempt in range(1, max_attempts + 1):
        api_key = key_pool.acquire()
        headers = {"Authorization": f"Bearer {api_key}"}
        with open(audio_path, "rb") as fh:
            resp = requests.post(
                GROQ_API_URL,
                headers=headers,
                data=form_fields,
                files={"file": (audio_path.name, fh, "audio/mpeg")},
                timeout=300,
            )
        if resp.status_code == 200:
            return resp.json()
        if resp.status_code in (401, 403):
            raise AuthError(f"Groq API 認證失敗 ({resp.status_code})：{resp.text[:200]}")
        if resp.status_code == 429:
            wait_s = float(resp.headers.get("Retry-After", "10"))
            key_pool.mark_rate_limited(api_key, wait_s)
            continue
        if resp.status_code in (500, 502, 503, 504) and attempt < max_attempts:
            time.sleep(5 * min(attempt, 3))
            continue
        raise RuntimeError(f"Groq API 錯誤 ({resp.status_code}): {resp.text[:400]}")

    raise RuntimeError("Groq API 達最大重試次數仍失敗")


# ── media-lib 快取映射 ＋ 雙端落盤 ＋ 逐字稿同步 ───────────────────────────────
_MEDIA_LIB_INDEX_CACHE: Optional[Dict[str, Path]] = None


def to_file_url(win_path: Path) -> str:
    p = str(win_path).replace("\\", "/")
    drive, rest = p[:2], p[2:]
    return f"file:///{drive}{urllib.parse.quote(rest, safe='/')}"


def safe_filename(s: str) -> str:
    for ch in r'\/:*?"<>|':
        s = s.replace(ch, "_")
    return s.strip()


def get_media_lib_index() -> Dict[str, Path]:
    global _MEDIA_LIB_INDEX_CACHE
    if _MEDIA_LIB_INDEX_CACHE is not None:
        return _MEDIA_LIB_INDEX_CACHE
    MEDIA_LIB_DIR.mkdir(parents=True, exist_ok=True)
    idx: Dict[str, Path] = {}
    for md_fp in MEDIA_LIB_DIR.glob("*.md"):
        txt = md_fp.read_text(encoding="utf-8", errors="ignore")
        mv = re.search(r"^video:\s*(.+)$", txt, re.M)
        mc = re.search(r"\[\[([^#\]]+\.srt)", txt)
        if mv and mc:
            cand_v = urllib.parse.unquote(mv.group(1).strip().strip('"').strip("'")).lower()
            idx[cand_v] = MEDIA_LIB_DIR / mc.group(1)
    _MEDIA_LIB_INDEX_CACHE = idx
    return idx


def find_or_create_media_lib_srt(video_path: Path, srt_content: str) -> Path:
    idx = get_media_lib_index()
    v_url = to_file_url(video_path)
    v_dec = urllib.parse.unquote(v_url).lower()

    if v_dec in idx:
        target_srt = idx[v_dec]
        if target_srt.parent.is_dir():
            target_srt.write_text(srt_content, encoding="utf-8", newline="\n")
            return target_srt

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
    idx[v_dec] = target_srt
    return target_srt


def backup_original_srt(srt_path: Path) -> Path:
    """備份原版 .srt 至 System/backups/srt_pre_v3/（保留最原始檔不重複覆蓋，不污染 G:\）。"""
    try:
        rel = srt_path.relative_to(GDRIVE_ROOT)
    except ValueError:
        rel = Path(srt_path.name)
    dst = BACKUP_SRT_DIR / rel
    if not dst.is_file():
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(srt_path, dst)
    return dst


def sync_transcript_md(transcript_dir: Path, video_path: Path, cues: List[Dict[str, Any]], engine_label: str) -> Optional[Path]:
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


# ── 三種主流程：新轉錄 / 純本地重整 / 純文字分批 LLM 精校 ──────────────────────
def process_single_video(
    video_path: Path,
    key_pool: GroqKeyPool,
    scope_override: Optional[str],
    force: bool,
    sync_transcript_dir: Optional[Path],
    whisper_model: str = GROQ_MODEL,
    enable_llm_proofread: bool = True,
) -> Dict[str, Any]:
    srt_path = video_path.with_suffix(".srt")
    scope = scope_override or detect_lecturer_scope(str(video_path))
    glossary = load_safe_glossary(scope)

    if srt_path.is_file() and not force:
        print(f"[SKIP] 已有字幕（加 --force 可覆蓋）：{video_path.name}")
        return {"video": video_path.name, "status": "skipped"}

    print(f"[START] {video_path.name} | 分區={scope} | 模型={whisper_model} | Key數={len(key_pool)} | 辭庫={len(glossary)}條")

    with tempfile.TemporaryDirectory(prefix="vault_srt_") as tmp:
        work_dir = Path(tmp)
        segments: List[Dict[str, Any]] = []
        engine_label = f"Groq {whisper_model}" + (f" + {GROQ_LLM_MODEL}" if enable_llm_proofread else "")
        total_dur = probe_duration_sec(video_path)
        dropped_hallucinations = 0

        sub_idx = probe_embedded_subtitle_stream(video_path)
        if sub_idx is not None and not force:
            tmp_srt = work_dir / "embedded.srt"
            if extract_embedded_srt(video_path, sub_idx, tmp_srt):
                engine_label = "L0 Embedded Soft Sub"
                segments = parse_srt_file(tmp_srt)

        if not segments:
            prompt = LECTURER_PROMPTS.get(scope, LECTURER_PROMPTS["common"])
            chunks = extract_audio_chunks(video_path, work_dir)
            for chunk_mp3, offset in chunks:
                res = call_groq_whisper(chunk_mp3, key_pool, prompt, whisper_model=whisper_model)
                for seg in res.get("segments", []):
                    segments.append({
                        "start": float(seg.get("start", 0.0)) + offset,
                        "end": float(seg.get("end", 0.0)) + offset,
                        "text": str(seg.get("text", "")),
                        "no_speech_prob": seg.get("no_speech_prob", 0.0),
                        "avg_logprob": seg.get("avg_logprob", 0.0),
                        "compression_ratio": seg.get("compression_ratio", 1.0),
                    })
            segments, dropped_hallucinations = filter_whisper_hallucinations(segments, total_dur)

        cues = build_vesper_standard_cues(segments, glossary, keep_period=True)

        llm_fixed = 0
        if enable_llm_proofread and len(key_pool) > 0 and engine_label != "L0 Embedded Soft Sub":
            cues, llm_fixed = call_groq_llm_proofread(cues, key_pool, scope)

        report = audit_cues(cues)
        if not report["passed"]:
            raise RuntimeError(f"字幕門禁未通過：{report}")

        srt_text = render_srt(cues)
        srt_path.write_text(srt_text, encoding="utf-8", newline="\n")
        ml_srt = find_or_create_media_lib_srt(video_path, srt_text)

        synced_md = sync_transcript_md(sync_transcript_dir, video_path, cues, engine_label) if sync_transcript_dir else None

        print(
            f"[DONE] {video_path.name} → {report['total_cues']} 條 | "
            f"濾幻覺={dropped_hallucinations} | LLM精校={llm_fixed}條 | "
            f"重疊={report['overlaps']} | 孤兒={report['orphans']} | media-lib={ml_srt.name}"
            + (f" | 逐字稿={synced_md.name}" if synced_md else "")
        )
        return {"video": video_path.name, "status": "ok", "scope": scope, "audit": report}


def upgrade_existing_srt(
    srt_path: Path,
    mode: str,
    key_pool: Optional[GroqKeyPool],
    scope_override: Optional[str],
) -> Dict[str, Any]:
    """
    存量 .srt 零重轉音訊升級：
    - mode == 'reformat'：純本地 0 API（備份 → Vesper 頂端斷句＋全形標點＋安全辭庫 → 雙端同步）
    - mode == 'proofread'：備份 → Vesper 頂端重整 → 分批 Qwen3.8 同音精校（時間軸 0 變動）→ 雙端同步
    """
    scope = scope_override or detect_lecturer_scope(str(srt_path))
    glossary = load_safe_glossary(scope)
    orig_segments = parse_srt_file(srt_path)
    if not orig_segments:
        return {"srt": srt_path.name, "status": "empty"}

    backup_original_srt(srt_path)
    orig_text = srt_path.read_text(encoding="utf-8-sig", errors="ignore")

    cues = build_vesper_standard_cues(orig_segments, glossary, keep_period=True)
    llm_fixed = 0
    if mode == "proofread":
        if key_pool is None or len(key_pool) == 0:
            raise RuntimeError("proofread 模式需要至少一組 GROQ_API_KEY")
        print(f"[LLM] {srt_path.name} ({len(cues)} 條, 分區={scope}, Key數={len(key_pool)})...")
        cues, llm_fixed = call_groq_llm_proofread(cues, key_pool, scope)

    report = audit_cues(cues)
    if not report["passed"]:
        raise RuntimeError(f"門禁未通過 ({srt_path.name}): {report}")

    new_text = render_srt(cues)
    changed = new_text != orig_text
    if changed:
        srt_path.write_text(new_text, encoding="utf-8", newline="\n")

    # 若同層有對應影片，同步至 media-lib
    ml_synced = False
    for ext in VIDEO_EXTS:
        cand_vid = srt_path.with_suffix(ext)
        if cand_vid.is_file():
            find_or_create_media_lib_srt(cand_vid, new_text)
            ml_synced = True
            break

    return {
        "srt": srt_path.name,
        "status": "ok",
        "changed": changed,
        "before_cues": len(orig_segments),
        "after_cues": len(cues),
        "llm_fixed": llm_fixed,
        "ml_synced": ml_synced,
    }


def collect_srts(target: Path) -> List[Path]:
    if target.is_file():
        return [target]
    out: List[Path] = []
    for p in sorted(target.rglob("*.srt")):
        s = str(p).lower()
        if any(kw in s for kw in SKIP_DIR_KEYWORDS):
            continue
        out.append(p)
    return out


# ── 離線單元測試 ──────────────────────────────────────────────────────────────
def run_self_test() -> int:
    print("=== 執行 transcribe_to_srt.py v3 離線單元測試 ===")

    # 1. 講師路由
    route_cases = [
        (r"G:\我的雲端硬碟\Vesper_課程影音備份\遮住右邊\EP08_停五次.mp4", "vesper"),
        (r"G:\我的雲端硬碟\交易倫_課程影音備份\01_Allen_工具篇\13_趨勢線.srt", "allen"),
        (r"D:\Courses\JeaFX\lesson01.mp4", "jeafx"),
        (r"D:\Courses\JLaw\1.3b_VCP.mp4", "jlaw"),
        (r"D:\Misc\random_video.mp4", "common"),
    ]
    for path_s, expected in route_cases:
        assert detect_lecturer_scope(path_s) == expected
    print(f"  [PASS] 講師分區路由測試 ({len(route_cases)}/{len(route_cases)})")

    # 2. 多帳號 KeyPool 輪詢與 429 切換測試
    pool = GroqKeyPool(["gsk_gsk_acc1", "gsk_acc2", "gsk_acc1"])
    assert len(pool) == 2 and pool.keys == ["gsk_acc1", "gsk_acc2"], f"Key清理失敗: {pool.keys}"
    k1 = pool.acquire()
    pool.mark_rate_limited(k1, 60.0)
    k2 = pool.acquire()
    assert k2 != k1 and k2 == "gsk_acc2", f"429自動切換失敗: k1={k1}, k2={k2}"
    print("  [PASS] 多帳號 GroqKeyPool 去重、重複前綴修復與 429 自動切換測試")

    # 3. 繁體化、數字保護與分區辭庫
    vesper_glossary = load_safe_glossary("vesper")
    assert normalize_vesper_style("合起来,下面一条长影线,上面收得很满.", vesper_glossary) == "合起來，下面一條長影線，上面收得很滿。"
    assert normalize_vesper_style("盈亏比1:3,时间09:30,价格100.1,窄痛到!", vesper_glossary) == "盈虧比1:3，時間09:30，價格100.1，窄通道！"
    print("  [PASS] 繁體化、全形標點、數字保護與分區辭庫測試")

    # 4. Vesper 頂端斷句＋無縫併詞修復（實測 Allen 13_趨勢線「高點還是低」+「點結合起來。」）
    allen_glossary = load_safe_glossary("allen")
    mock_segments = [
        {"start": 0.0, "end": 2.4, "text": "现在我们把时间倒回去,回到那一刻,你能看见的"},
        {"start": 2.4, "end": 4.8, "text": "只有一路往下,同一个地方."},
        {"start": 5.0, "end": 7.0, "text": "趨勢線呢，其實就是把所有的高點還是低"},
        {"start": 7.05, "end": 8.4, "text": "點結合起來。"},
        {"start": 9.0, "end": 12.2, "text": "合起来,下面一条长影线,上面收得很满"},
    ]
    cues = build_vesper_standard_cues(mock_segments, allen_glossary, keep_period=True)
    rep = audit_cues(cues)
    assert rep["passed"] and rep["orphans"] == 0, f"門禁失敗：{rep} {cues}"
    assert any("高點還是低點結合起來。" in c["text"] for c in cues), f"跨行拆詞未無縫修復：{cues}"
    assert not any(c["text"].rstrip("，。").endswith("你能看見的") for c in cues)
    assert cues[-1]["text"].endswith("。")
    print(f"  [PASS] Vesper 頂端斷句＋無縫修復拆詞測試（{len(cues)} 條，0 重疊、0 孤兒）：")
    for idx, c in enumerate(cues, 1):
        print(f"         #{idx} [{format_srt_ts(c['start'])} --> {format_srt_ts(c['end'])}] {c['text']}")

    # 5. 靜音幻覺濾除
    mock_halluc = [
        {"start": 0.0, "end": 3.0, "text": "看圖不難，難的是遮住右邊。", "no_speech_prob": 0.02, "avg_logprob": -0.15, "compression_ratio": 1.2},
        {"start": 3.0, "end": 5.0, "text": "你會不會回到最後的路線？", "no_speech_prob": 0.35, "avg_logprob": -0.75, "compression_ratio": 1.3},
        {"start": 5.0, "end": 7.0, "text": "你會不會回到最後的路線？", "no_speech_prob": 0.35, "avg_logprob": -0.75, "compression_ratio": 1.3},
        {"start": 10.0, "end": 12.0, "text": "謝謝。", "no_speech_prob": 0.45, "avg_logprob": -0.60, "compression_ratio": 1.0},
    ]
    clean_segs, dropped = filter_whisper_hallucinations(mock_halluc, total_duration=12.0)
    assert len(clean_segs) == 1 and dropped == 3
    print(f"  [PASS] 靜音與重複幻覺自動濾除測試（濾除 {dropped}/3 條）")

    # 6. 字元錨點時間回投測試（直接用 v5.0 Day1 真實爛斷句案例）
    bad_v5_segs = [
        {"start": 3342.313, "end": 3345.289, "text": "上到下那個是比較容易用的它算是長線"},
        {"start": 3345.289, "end": 3348.265, "text": "的系統中長線然後還有中短線的系統。"},
    ]
    reseg_lines = [
        "上到下那個是比較容易用的，它算是長線的系統。",
        "中長線，然後還有中短線的系統。",
    ]
    proj = project_lines_to_timestamps(bad_v5_segs, reseg_lines)
    assert proj is not None and len(proj) == 2, f"字元錨點回投失敗：{proj}"
    assert proj[0]["start"] >= 3342.3 and proj[0]["end"] > 3345.3 and proj[1]["end"] <= 3348.3, f"時間回投偏差：{proj}"
    print(f"  [PASS] 字元錨點時間回投測試：")
    for p in proj:
        print(f"         [{format_srt_ts(p['start'])} --> {format_srt_ts(p['end'])}] {p['text']}")

    print("=== 全部 v3 自測通過！ ===")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Trading Vault 零重工・影片轉標準 SRT 統一管線 v3")
    parser.add_argument("--input", help="新轉錄：單支影片或資料夾")
    parser.add_argument("--reformat-srt", help="純本地 0 API：重整既有 .srt 檔案或資料夾（自動備份＋同步 media-lib）")
    parser.add_argument("--proofread-srt", help="純文字分批 LLM：精校既有 .srt 檔案或資料夾（單條 1:1，不改斷句邊界）")
    parser.add_argument("--resegment-srt", help="段落語意重斷句＋字元錨點時間回投：徹底根治舊 SRT 無標點長句與跨行爛斷句")
    parser.add_argument("--scope", choices=["allen", "vesper", "jeafx", "jlaw", "common"], help="強制指定講師分區")
    parser.add_argument("--api-key", help="Groq API Key（支援逗號分隔多把 Key）")
    parser.add_argument("--whisper-model", default=GROQ_MODEL, help=f"Groq Whisper 模型（預設 {GROQ_MODEL}）")
    parser.add_argument("--no-llm-proofread", action="store_true", help="停用新轉錄後的 LLM 自動精校")
    parser.add_argument("--force", action="store_true", help="強制覆蓋既有 .srt")
    parser.add_argument("--sync-transcript-dir", help="同步更新對應逐字稿 .md 資料夾")
    parser.add_argument("--self-test", action="store_true", help="執行離線單元測試")
    args = parser.parse_args()

    if args.self_test:
        return run_self_test()

    # 模式 A：純本地 0 API 重整既有 SRT
    if args.reformat_srt:
        srts = collect_srts(Path(args.reformat_srt))
        if not srts:
            print(f"找不到 .srt：{args.reformat_srt}")
            return 1
        ok = changed = synced = fail = 0
        for s in srts:
            try:
                r = upgrade_existing_srt(s, "reformat", None, args.scope)
                if r["status"] == "ok":
                    ok += 1
                    changed += int(r["changed"])
                    synced += int(r["ml_synced"])
            except Exception as e:
                fail += 1
                print(f"[FAIL] {s.name}: {e}")
        print(f"\n=== 純本地重整完成：總計 {len(srts)} | 成功 {ok} | 實際改寫 {changed} | media-lib同步 {synced} | 失敗 {fail} ===")
        return 0 if fail == 0 else 2

    # 模式 B：純文字分批 LLM 精校既有 SRT（不重跑音訊）
    if args.proofread_srt:
        srts = collect_srts(Path(args.proofread_srt))
        if not srts:
            print(f"找不到 .srt：{args.proofread_srt}")
            return 1
        pool = load_groq_key_pool(args.api_key)
        ok = total_fixed = synced = fail = 0
        for s in srts:
            try:
                r = upgrade_existing_srt(s, "proofread", pool, args.scope)
                if r["status"] == "ok":
                    ok += 1
                    total_fixed += r["llm_fixed"]
                    synced += int(r["ml_synced"])
                    print(f"[DONE] {s.name} | {r['before_cues']}→{r['after_cues']} 條 | LLM精校={r['llm_fixed']}條 | media-lib={'OK' if r['ml_synced'] else '-'}")
            except AuthError as e:
                print(f"[FATAL] {e}")
                return 3
            except Exception as e:
                fail += 1
                print(f"[FAIL] {s.name}: {e}")
        print(f"\n=== 分批 LLM 精校完成：總計 {len(srts)} | 成功 {ok} | 累計精校 {total_fixed} 條 | media-lib同步 {synced} | 失敗 {fail} ===")
        return 0 if fail == 0 else 2

    # 模式 B2：段落語意重斷句 ＋ 字元錨點時間回投
    if args.resegment_srt:
        srts = collect_srts(Path(args.resegment_srt))
        if not srts:
            print(f"找不到 .srt：{args.resegment_srt}")
            return 1
        pool = load_groq_key_pool(args.api_key)
        ok = synced = fail = 0
        for s in srts:
            try:
                r = resegment_existing_srt(s, pool, args.scope)
                if r["status"] == "ok":
                    ok += 1
                    synced += int(r["ml_synced"])
            except AuthError as e:
                print(f"[FATAL] {e}")
                return 3
            except Exception as e:
                fail += 1
                print(f"[FAIL] {s.name}: {e}")
        print(f"\n=== 段落語意重斷句完成：總計 {len(srts)} | 成功 {ok} | media-lib同步 {synced} | 失敗 {fail} ===")
        return 0 if fail == 0 else 2

    # 模式 C：影片轉新 SRT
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

    pool = load_groq_key_pool(args.api_key)
    sync_dir = Path(args.sync_transcript_dir) if args.sync_transcript_dir else None

    ok_cnt = skip_cnt = fail_cnt = 0
    for v in videos:
        try:
            res = process_single_video(
                v, pool, args.scope, args.force, sync_dir,
                whisper_model=args.whisper_model,
                enable_llm_proofread=not args.no_llm_proofread,
            )
            if res["status"] == "ok":
                ok_cnt += 1
            else:
                skip_cnt += 1
        except AuthError as e:
            print(f"[FATAL] {e}")
            return 3
        except Exception as e:
            fail_cnt += 1
            print(f"[FAIL] {v.name}: {e}")

    print(f"\n=== 批次結算：成功 {ok_cnt} | 跳過 {skip_cnt} | 失敗 {fail_cnt} ===")
    return 0 if fail_cnt == 0 else 2


if __name__ == "__main__":
    sys.exit(main())
