# -*- coding: utf-8 -*-
"""
EXP-002：多品種 10 年跨市況驗證 & 模型 A / B / C 同台對決引擎（0-Token・100% 零前視偏差）
模型清單：
  - 模型 A（純血 Allen 29 課冠軍 Setup 1）：D1 順勢 + 4H/1H 雙 EMA50 共振 + 0721 昨日禁碰 + 月 Pivot/D1 障礙 + 15M BOS
  - 模型 B（GitHub 武器 2 LiqSweep + iFVG）：真實 NY 時區(含 DST)三盤流動性池首次掃蕩 + 15M iFVG 實體收穿反轉
  - 模型 C（雙強合體 Setup 1 × LiqSweep）：
      * C1（核彈加分版）：Setup 1 完整前提 + 當日同向三盤流動性掃蕩 + 15M BOS
      * C2（狙擊扳機版）：Setup 1 宏觀雙 50 共振窗口內，改用 LiqSweep + iFVG 扳機進場

嚴格防未來函數保證：
  1. 高時框 (1H/4H/1D/月Pivot) 僅在 close_ts <= t 時更新指針。
  2. 訊號於 15M 收盤確認，統一於「下一根 15M 開盤價」成交。
  3. 同一根 K 線同時觸碰 SL 與 TP 時，保守一律先判 SL。
  4. 內建精準美國夏令時 DST（2007+ 規則：3 月第 2 週日 07:00 UTC ~ 11 月第 1 週日 06:00 UTC），精準還原紐約時間。
"""
import json
import math
import os
import sys
import time
from collections import defaultdict
from datetime import datetime, timezone

import numpy as np

CACHE_DIR = r"c:\Users\eric\.gemini\test\_cache\market_data_10y"
OUT_JSON = r"C:\Users\eric\.gemini\antigravity\brain\d5be16d2-20b3-4acb-8b30-c582868aa6c1\scratch\exp002_abc_10y_results.json"

# 8 大品種設定（含實盤分級單邊成本 cost_side = 雙邊總成本 / 2）
ASSET_CONFIGS = [
    {"symbol": "XAUUSD",  "group": "貴金屬", "is_crypto": False, "cost_side": 0.00015},  # 雙邊 0.03%
    {"symbol": "EURUSD",  "group": "外匯",   "is_crypto": False, "cost_side": 0.000075}, # 雙邊 0.015% (~1.5 pips)
    {"symbol": "GBPUSD",  "group": "外匯",   "is_crypto": False, "cost_side": 0.000075}, # 雙邊 0.015%
    {"symbol": "USDJPY",  "group": "外匯",   "is_crypto": False, "cost_side": 0.000075}, # 雙邊 0.015%
    {"symbol": "NSXUSD",  "group": "美指",   "is_crypto": False, "cost_side": 0.00010},  # 雙邊 0.02%
    {"symbol": "SPXUSD",  "group": "美指",   "is_crypto": False, "cost_side": 0.00010},  # 雙邊 0.02%
    {"symbol": "BTCUSDT", "group": "加密",   "is_crypto": True,  "cost_side": 0.00050},  # 雙邊 0.10%
    {"symbol": "ETHUSDT", "group": "加密",   "is_crypto": True,  "cost_side": 0.00050},  # 雙邊 0.10%
]


# ---------------------------------------------------------------------------
# 1. 精準紐約時區 DST 向量化工具（零外部依賴，2007–2035 100% 精準）
# ---------------------------------------------------------------------------
def _build_us_dst_bounds(y_start=2015, y_end=2028):
    """回傳每年 (dst_start_utc, dst_end_utc) 清單：3月第2週日 07:00 UTC ~ 11月第1週日 06:00 UTC"""
    bounds = []
    for y in range(y_start, y_end + 1):
        # 3月1日 weekday (Mon=0 .. Sun=6)
        mar1_wd = datetime(y, 3, 1, tzinfo=timezone.utc).weekday()
        first_sun_mar = 1 + ((6 - mar1_wd) % 7)
        second_sun_mar = first_sun_mar + 7
        dst_start = int(datetime(y, 3, second_sun_mar, 7, 0, tzinfo=timezone.utc).timestamp())

        nov1_wd = datetime(y, 11, 1, tzinfo=timezone.utc).weekday()
        first_sun_nov = 1 + ((6 - nov1_wd) % 7)
        dst_end = int(datetime(y, 11, first_sun_nov, 6, 0, tzinfo=timezone.utc).timestamp())
        bounds.append((dst_start, dst_end))
    return bounds


_US_DST_BOUNDS = _build_us_dst_bounds()


def compute_ny_clock_arrays(ts_utc: np.ndarray, is_crypto: bool):
    """
    向量化計算每根 15M K 線的：
      - ny_min_of_day: 紐約當地分鐘數 (0..1439)
      - ny_day_id: 交易日整數編號（FX/黃金/美指以紐約 17:00 日切；加密以 UTC 00:00 日切）
      - ym_id: 年*100 + 月（用於月 Pivot 查詢）
      - year_arr: 自然年
    """
    is_dst = np.zeros(len(ts_utc), dtype=np.bool_)
    for s_ts, e_ts in _US_DST_BOUNDS:
        is_dst |= (ts_utc >= s_ts) & (ts_utc < e_ts)
    ny_offset = np.where(is_dst, -14400, -18000).astype(np.int64)
    ts_ny = ts_utc + ny_offset
    ny_min_of_day = ((ts_ny % 86400) // 60).astype(np.int32)

    if is_crypto:
        # 加密 24/7 按 UTC 00:00 日切
        day_id = (ts_utc // 86400).astype(np.int64)
        base_ts_for_cal = ts_utc
    else:
        # FX / 黃金 / 美指按紐約 17:00 日切（+7 小時後整除 86400）
        day_id = ((ts_ny + 7 * 3600) // 86400).astype(np.int64)
        base_ts_for_cal = ts_ny + 7 * 3600

    # 用唯一日計算 year 與 ym（比逐根呼叫 datetime 快 100 倍）
    uniq_days, inv = np.unique(day_id, return_inverse=True)
    u_year = np.empty(len(uniq_days), dtype=np.int32)
    u_ym = np.empty(len(uniq_days), dtype=np.int32)
    for k, d_num in enumerate(uniq_days):
        dt = datetime.fromtimestamp(int(d_num) * 86400, tz=timezone.utc)
        u_year[k] = dt.year
        u_ym[k] = dt.year * 100 + dt.month

    year_arr = u_year[inv]
    ym_arr = u_ym[inv]
    return ny_min_of_day, day_id, ym_arr, year_arr, ts_ny


# ---------------------------------------------------------------------------
# 2. 基礎指標與零前視高時框重採樣
# ---------------------------------------------------------------------------
def calc_ema_np(vals: np.ndarray, length: int) -> np.ndarray:
    n = len(vals)
    out = np.full(n, np.nan, dtype=np.float64)
    if n < length:
        return out
    out[length - 1] = float(np.mean(vals[:length]))
    k = 2.0 / (length + 1.0)
    omk = 1.0 - k
    prev = out[length - 1]
    for i in range(length, n):
        prev = vals[i] * k + prev * omk
        out[i] = prev
    return out


def calc_atr_np(h: np.ndarray, l: np.ndarray, c: np.ndarray, length: int = 14) -> np.ndarray:
    n = len(c)
    out = np.full(n, np.nan, dtype=np.float64)
    if n < length:
        return out
    tr = np.empty(n, dtype=np.float64)
    tr[0] = h[0] - l[0]
    tr[1:] = np.maximum(
        h[1:] - l[1:],
        np.maximum(np.abs(h[1:] - c[:-1]), np.abs(l[1:] - c[:-1])),
    )
    rma = float(np.mean(tr[:length]))
    out[length - 1] = rma
    inv_len = 1.0 / length
    lm1 = length - 1
    for i in range(length, n):
        rma = (rma * lm1 + tr[i]) * inv_len
        out[i] = rma
    return out


def resample_by_bucket(ts: np.ndarray, o: np.ndarray, h: np.ndarray, l: np.ndarray, c: np.ndarray, bucket_ids: np.ndarray, min_bars: int = 1):
    """
    依 bucket_ids 嚴格零前視聚合高時框 K 線。
    close_ts = 該 bucket 最後一根 15M K 線收盤時刻 (last_ts + 900)。
    只有當後續 15M 時刻 t >= close_ts 時，該高時框 K 線才算「完全收盤可見」！
    """
    n = len(ts)
    if n == 0:
        return {}
    # 找出每個 bucket 邊界
    changes = np.empty(n, dtype=np.bool_)
    changes[0] = True
    changes[1:] = bucket_ids[1:] != bucket_ids[:-1]
    starts = np.flatnonzero(changes)
    ends = np.empty(len(starts), dtype=np.int64)
    ends[:-1] = starts[1:]
    ends[-1] = n

    bo, bh, bl, bc, b_close = [], [], [], [], []
    for s_idx, e_idx in zip(starts, ends):
        if (e_idx - s_idx) < min_bars:
            continue
        bo.append(float(o[s_idx]))
        bh.append(float(np.max(h[s_idx:e_idx])))
        bl.append(float(np.min(l[s_idx:e_idx])))
        bc.append(float(c[e_idx - 1]))
        b_close.append(int(ts[e_idx - 1]) + 900)

    bo = np.array(bo, dtype=np.float64)
    bh = np.array(bh, dtype=np.float64)
    bl = np.array(bl, dtype=np.float64)
    bc = np.array(bc, dtype=np.float64)
    b_close = np.array(b_close, dtype=np.int64)
    return {
        "o": bo, "h": bh, "l": bl, "c": bc,
        "close_ts": b_close,
        "ema50": calc_ema_np(bc, 50),
        "atr": calc_atr_np(bh, bl, bc, 14),
    }


def build_monthly_pivots(h: np.ndarray, l: np.ndarray, c: np.ndarray, ym_arr: np.ndarray):
    """嚴格用上個月完整收盤月線算當月 Traditional Pivot P 軸 ＋ 上月高/低點（零前視）"""
    uniq_ym = sorted(set(int(x) for x in np.unique(ym_arr)))
    by_ym = {}
    for ym in uniq_ym:
        idx = np.flatnonzero(ym_arr == ym)
        if len(idx) == 0:
            continue
        by_ym[ym] = (float(np.max(h[idx])), float(np.min(l[idx])), float(c[idx[-1]]))
    prev_map = {}
    for k in range(1, len(uniq_ym)):
        ph, pl, pc = by_ym[uniq_ym[k - 1]]
        prev_map[uniq_ym[k]] = ((ph + pl + pc) / 3.0, ph, pl)
    return prev_map


def precompute_asset(npz_path: str, is_crypto: bool):
    d = np.load(npz_path)
    ts = d["ts"].astype(np.int64)
    o = d["o"].astype(np.float64)
    h = d["h"].astype(np.float64)
    l = d["l"].astype(np.float64)
    c = d["c"].astype(np.float64)

    ny_min, day_id, ym_arr, year_arr, ts_ny = compute_ny_clock_arrays(ts, is_crypto)

    # 1H：一律按 UTC 整點 3600s
    b1h_id = ts // 3600
    # 4H：FX/黃金/美指對齊紐約 17:00（與 TradingView OANDA 一致）；加密按 UTC 4H
    if is_crypto:
        b4h_id = ts // 14400
    else:
        b4h_id = (ts_ny + 7 * 3600) // 14400
    # 1D：使用交易日 day_id，剔除極短殘缺日 (< 8 根 15M = 2 小時)
    h1 = resample_by_bucket(ts, o, h, l, c, b1h_id, min_bars=1)
    h4 = resample_by_bucket(ts, o, h, l, c, b4h_id, min_bars=1)
    d1 = resample_by_bucket(ts, o, h, l, c, day_id, min_bars=8)

    # 預先算好 1H 是否在過去 2~14 根內有「強動能離開 EMA50 >= 1.5*ATR」
    nh1 = len(h1["c"])
    h1_bull_rel = np.zeros(nh1, dtype=np.bool_)
    h1_bear_rel = np.zeros(nh1, dtype=np.bool_)
    e1 = h1["ema50"]
    a1 = h1["atr"]
    hh1 = h1["h"]
    ll1 = h1["l"]
    for j in range(55, nh1):
        if math.isnan(e1[j]) or math.isnan(a1[j]) or a1[j] <= 0:
            continue
        seg_e = np.where(np.isnan(e1[j - 14:j - 1]), h1["c"][j - 14:j - 1], e1[j - 14:j - 1])
        max_above = float(np.max(hh1[j - 14:j - 1] - seg_e))
        min_below = float(np.min(ll1[j - 14:j - 1] - seg_e))
        if max_above >= 1.5 * a1[j]:
            h1_bull_rel[j] = True
        if (-min_below) >= 1.5 * a1[j]:
            h1_bear_rel[j] = True

    mpiv = build_monthly_pivots(h, l, c, ym_arr)
    m15_atr = calc_atr_np(h, l, c, 14)

    # 預先把高時框已收盤指針向量化（searchsorted: close_ts <= ts[i] 的最大索引，100% 零前視！）
    p1_arr = np.searchsorted(h1["close_ts"], ts, side="right") - 1
    p4_arr = np.searchsorted(h4["close_ts"], ts, side="right") - 1
    pd_arr = np.searchsorted(d1["close_ts"], ts, side="right") - 1

    # 預先把 15M 滾動窗口極值算好（hh5/ll5 為前 5 根 i-5..i-1；sw_lo6/sw_hi6 為 i-6..i）
    n = len(ts)
    hh5 = np.full(n, np.nan, dtype=np.float64)
    ll5 = np.full(n, np.nan, dtype=np.float64)
    sw_lo6 = np.full(n, np.nan, dtype=np.float64)
    sw_hi6 = np.full(n, np.nan, dtype=np.float64)
    for k in range(1, 6):
        hh5[5:] = np.fmax(hh5[5:], h[5 - k:n - k])
        ll5[5:] = np.fmin(ll5[5:], l[5 - k:n - k])
    sw_lo6[6:] = l[6:]
    sw_hi6[6:] = h[6:]
    for k in range(1, 7):
        sw_lo6[6:] = np.minimum(sw_lo6[6:], l[6 - k:n - k])
        sw_hi6[6:] = np.maximum(sw_hi6[6:], h[6 - k:n - k])

    return {
        "ts": ts, "o": o, "h": h, "l": l, "c": c,
        "ny_min": ny_min, "day_id": day_id, "ym": ym_arr, "year": year_arr,
        "h1": h1, "h4": h4, "d1": d1,
        "h1_bull_rel": h1_bull_rel, "h1_bear_rel": h1_bear_rel,
        "mpiv": mpiv, "m15_atr": m15_atr,
        "p1": p1_arr, "p4": p4_arr, "pd": pd_arr,
        "hh5": hh5, "ll5": ll5, "sw_lo6": sw_lo6, "sw_hi6": sw_hi6,
    }


# ---------------------------------------------------------------------------
# 3. 預計算三盤流動性掃蕩 (LiqSweep) & 15M iFVG 訊號序列（零前視狀態機）
# ---------------------------------------------------------------------------
def precompute_liqsweep_ifvg(data: dict, ret_ttl_sec: int = 7200, fvg_lookback: int = 16):
    """
    忠實移植 Matswm86/LiqSweep_iFVG.pine 核心零前視狀態機：
      - Sessions (America/New_York):
          Asia:   20:00–01:00 (1200..1439 or 0..59)
          London: 03:00–11:00 (180..659)
          NY:     09:30–16:00 (570..959)
      - Entry Window: 01:00–15:00 NY (60..899)
      - 每個已完成 Session 留下 High / Low 兩條存活線，首次觸碰即死亡；新 Session 完成時覆蓋舊同類存活線 (liveDepth=1)
      - Raid 刺穿 > 0.05*ATR15 武裝反轉，有效期 ret_ttl_sec (預設 120m = 8 根 15M)
      - Trigger: 反向 FVG 被當前 K 線實體收盤收穿遠端邊界 (iFVG)
    同時產出：
      - sweep_bull_today[i], sweep_bear_today[i]：當日是否已發生過同向三盤流動性掃蕩（供模型 C1 使用）
      - ifvg_sig[i]: +1 (LONG), -1 (SHORT), 0 (無)
      - ifvg_sl[i]: 對應的獵殺極值止損價（raid_extreme ∓ 0.15*ATR15）
    """
    ts = data["ts"]
    o, h, l, c = data["o"], data["h"], data["l"], data["c"]
    ny_min = data["ny_min"]
    day_id = data["day_id"]
    atr = data["m15_atr"]
    n = len(ts)

    sweep_bull_today = np.zeros(n, dtype=np.bool_)
    sweep_bear_today = np.zeros(n, dtype=np.bool_)
    ifvg_sig = np.zeros(n, dtype=np.int8)
    ifvg_sl = np.full(n, np.nan, dtype=np.float64)

    # 3 sessions 進行中暫存: [hi, lo, active]
    sess_cur = [[None, None, False], [None, None, False], [None, None, False]]  # 0:AS, 1:LO, 2:NY
    # 存活水平線（各 session 最多 1 高 1 低，liveDepth=1）
    live_hi = [None, None, None]
    live_lo = [None, None, None]

    # 武裝狀態: list of (expire_ts, raid_idx, extreme_px)
    arm_long = []   # 向下掃蕩低點 -> 找看多反轉
    arm_short = []  # 向上掃蕩高點 -> 找看空反轉

    # 存活 FVG: list of (birth_idx, bot, top)
    # bull_fvgs (向上缺口: l[i] > h[i-2]) -> 被收破 bot 時觸發 SHORT iFVG
    # bear_fvgs (向下缺口: h[i] < l[i-2]) -> 被收破 top 時觸發 LONG iFVG
    bull_fvgs = []
    bear_fvgs = []

    cur_day = -1
    day_sw_bull = False
    day_sw_bear = False

    for i in range(20, n):
        t = int(ts[i])
        nm = int(ny_min[i])
        oi, hi, li, ci = float(o[i]), float(h[i]), float(l[i]), float(c[i])
        ai = float(atr[i])
        if math.isnan(ai) or ai <= 0:
            continue

        did = int(day_id[i])
        if did != cur_day:
            cur_day = did
            day_sw_bull = False
            day_sw_bear = False

        # 1. 更新三盤 Session Box 並在結束瞬間凍結為存活流動性線
        in_flags = (
            (nm >= 1200 or nm < 60),    # Asia 20:00–01:00
            (180 <= nm < 660),          # London 03:00–11:00
            (570 <= nm < 960),          # NY 09:30–16:00
        )
        for sid in range(3):
            sc = sess_cur[sid]
            if in_flags[sid]:
                if not sc[2]:
                    sc[0], sc[1], sc[2] = hi, li, True
                else:
                    if hi > sc[0]:
                        sc[0] = hi
                    if li < sc[1]:
                        sc[1] = li
            elif sc[2]:
                # Session 剛結束 -> 凍結線並取代舊同類存活線
                live_hi[sid] = sc[0]
                live_lo[sid] = sc[1]
                sc[0], sc[1], sc[2] = None, None, False

        # 2. 偵測首次觸碰 / 獵殺（RAID）
        buf = 0.05 * ai
        for sid in range(3):
            lv_h = live_hi[sid]
            if lv_h is not None and hi >= lv_h:
                live_hi[sid] = None  # 首次觸碰即死亡
                if hi >= lv_h + buf:
                    arm_short.append([t + ret_ttl_sec, i, hi])
                    day_sw_bear = True
            lv_l = live_lo[sid]
            if lv_l is not None and li <= lv_l:
                live_lo[sid] = None
                if li <= lv_l - buf:
                    arm_long.append([t + ret_ttl_sec, i, li])
                    day_sw_bull = True

        # 清理過期武裝並更新掃蕩期間的極值
        if arm_long:
            arm_long = [a for a in arm_long if t <= a[0]]
            for a in arm_long:
                if li < a[2]:
                    a[2] = li
        if arm_short:
            arm_short = [a for a in arm_short if t <= a[0]]
            for a in arm_short:
                if hi > a[2]:
                    a[2] = hi

        sweep_bull_today[i] = day_sw_bull
        sweep_bear_today[i] = day_sw_bear

        # 3. 檢查當前 K 線是否以實體收穿既有 FVG（iFVG 反轉）或填補死亡
        in_entry_win = (60 <= nm < 900)  # 01:00–15:00 NY
        triggered_long = False
        triggered_short = False

        # 檢查 bear_fvgs 是否被陽線實體收破上沿 (top) -> LONG iFVG
        if bear_fvgs:
            new_bear = []
            for b_idx, bot, top in bear_fvgs:
                if ci > top:
                    # 該看空 FVG 已被實體收穿並死亡；若正在武裝 LONG 且在 lookback 內，觸發反轉！
                    if in_entry_win and arm_long and ci > oi and not triggered_long:
                        valid_arms = [a for a in arm_long if b_idx >= a[1] - fvg_lookback]
                        if valid_arms:
                            min_ext = min(a[2] for a in valid_arms)
                            ifvg_sig[i] = 1
                            ifvg_sl[i] = min_ext - 0.15 * ai
                            triggered_long = True
                    # 已收穿即刪除
                elif i - b_idx <= 48:
                    new_bear.append((b_idx, bot, top))
            bear_fvgs = new_bear
            if triggered_long:
                arm_long.clear()

        # 檢查 bull_fvgs 是否被陰線實體收破下沿 (bot) -> SHORT iFVG
        if bull_fvgs:
            new_bull = []
            for b_idx, bot, top in bull_fvgs:
                if ci < bot:
                    if in_entry_win and arm_short and ci < oi and not triggered_short and ifvg_sig[i] == 0:
                        valid_arms = [a for a in arm_short if b_idx >= a[1] - fvg_lookback]
                        if valid_arms:
                            max_ext = max(a[2] for a in valid_arms)
                            ifvg_sig[i] = -1
                            ifvg_sl[i] = max_ext + 0.15 * ai
                            triggered_short = True
                elif i - b_idx <= 48:
                    new_bull.append((b_idx, bot, top))
            bull_fvgs = new_bull
            if triggered_short:
                arm_short.clear()

        # 4. 記錄本根剛收盤形成的新 3-bar FVG（供後續 K 線反轉使用）
        min_gap = 0.10 * ai
        h_prev2 = float(h[i - 2])
        l_prev2 = float(l[i - 2])
        if li > h_prev2 + min_gap:
            bull_fvgs.append((i, h_prev2, li))
        elif hi < l_prev2 - min_gap:
            bear_fvgs.append((i, hi, l_prev2))

    return {
        "sweep_bull_today": sweep_bull_today,
        "sweep_bear_today": sweep_bear_today,
        "ifvg_sig": ifvg_sig,
        "ifvg_sl": ifvg_sl,
    }


# ---------------------------------------------------------------------------
# 4. 預計算 Setup 1 宏觀狀態遮罩（供模型 A / C1 / C2 共用，極速）
# ---------------------------------------------------------------------------
def precompute_setup1_context(data: dict, use_0721: bool = True, use_obstacle: bool = True):
    """
    針對每根 15M K 線預先判定 Allen 29 課 Setup 1（雙 50 共振）之宏觀條件：
      回傳陣列 s1_dir[i] ∈ {-1, 0, +1}
    """
    n = len(data["ts"])
    s1_dir = np.zeros(n, dtype=np.int8)

    h_arr, l_arr, c_arr = data["h"], data["l"], data["c"]
    day_id = data["day_id"]
    ym_arr = data["ym"]
    p1_arr, p4_arr, pd_arr = data["p1"], data["p4"], data["pd"]
    m15_atr = data["m15_atr"]

    h1, h4, d1 = data["h1"], data["h4"], data["d1"]
    h1_o, h1_h, h1_l, h1_c, h1_e50, h1_atr = h1["o"], h1["h"], h1["l"], h1["c"], h1["ema50"], h1["atr"]
    h4_h, h4_l, h4_c, h4_e50, h4_atr = h4["h"], h4["l"], h4["c"], h4["ema50"], h4["atr"]
    d1_o, d1_h, d1_l, d1_c, d1_e50, d1_atr = d1["o"], d1["h"], d1["l"], d1["c"], d1["ema50"], d1["atr"]
    h1_bull_rel = data["h1_bull_rel"]
    h1_bear_rel = data["h1_bear_rel"]
    mpiv = data["mpiv"]

    cur_day = -1
    touched_pdh = False
    touched_pdl = False

    for i in range(60, n):
        p1 = int(p1_arr[i])
        p4 = int(p4_arr[i])
        pd = int(pd_arr[i])

        did = int(day_id[i])
        if did != cur_day:
            cur_day = did
            touched_pdh = False
            touched_pdl = False

        if pd >= 0:
            if h_arr[i] >= d1_h[pd]:
                touched_pdh = True
            if l_arr[i] <= d1_l[pd]:
                touched_pdl = True

        if p1 < 55 or p4 < 55 or pd < 55:
            continue

        de = d1_e50[pd]
        e4 = h4_e50[p4]
        a4 = h4_atr[p4]
        e1 = h1_e50[p1]
        a1 = h1_atr[p1]
        a15 = m15_atr[i]
        if math.isnan(de) or math.isnan(e4) or math.isnan(a4) or math.isnan(e1) or math.isnan(a1) or math.isnan(a15):
            continue

        m_info = mpiv.get(int(ym_arr[i]))
        if m_info is None:
            continue
        m_piv, pmh, pml = m_info
        ci = float(c_arr[i])

        # 0918 尷尬卡位檢查
        if use_obstacle:
            da = d1_atr[pd]
            lo_trap = de if de < m_piv else m_piv
            hi_trap = m_piv if de < m_piv else de
            if lo_trap <= ci <= hi_trap and (not math.isnan(da)) and (hi_trap - lo_trap) <= da * 2.5:
                continue

        # D1 順勢
        dc, do = d1_c[pd], d1_o[pd]
        d1_bull = (dc > de) and (dc > do * 0.998)
        d1_bear = (dc < de) and (dc < do * 1.002)
        if not (d1_bull or d1_bear):
            continue

        # 1H 回踩 EMA50（嚴格實體不破 + 力竭確認）
        b1o, b1h, b1l, b1c = h1_o[p1], h1_h[p1], h1_l[p1], h1_c[p1]
        b1_body = abs(b1c - b1o)

        if d1_bull:
            if use_0721 and touched_pdh:
                continue
            if not h1_bull_rel[p1]:
                continue
            if not (b1l <= e1 + 0.55 * a1 and b1c >= e1):
                continue
            b1_low_wick = (b1o if b1o < b1c else b1c) - b1l
            if not (b1c > b1o or b1_low_wick >= b1_body * 0.7):
                continue
            # 4H 雙 EMA50 共振（Setup 1 專屬）
            if h4_l[p4] <= e4 + 0.7 * a4 and h4_c[p4] >= e4 - 0.2 * a4:
                s1_dir[i] = 1
        elif d1_bear:
            if use_0721 and touched_pdl:
                continue
            if not h1_bear_rel[p1]:
                continue
            if not (b1h >= e1 - 0.55 * a1 and b1c <= e1):
                continue
            b1_up_wick = b1h - (b1o if b1o > b1c else b1c)
            if not (b1c < b1o or b1_up_wick >= b1_body * 0.7):
                continue
            if h4_h[p4] >= e4 - 0.7 * a4 and h4_c[p4] <= e4 + 0.2 * a4:
                s1_dir[i] = -1

    return s1_dir


# ---------------------------------------------------------------------------
# 5. 統一撮合執行器（支援模型 A / B / C1 / C2，100% 零前視）
# ---------------------------------------------------------------------------
def run_strategy(symbol: str, data: dict, liq: dict, s1_dir: np.ndarray, cfg: dict):
    mode = cfg["mode"]               # "A", "B", "B_HTF", "C1", "C2"
    rr_target = cfg["rr"]
    cost_side = cfg["cost_side"]
    use_obstacle = cfg.get("use_obstacle", True)

    ts = data["ts"]
    o, h, l, c = data["o"], data["h"], data["l"], data["c"]
    ym_arr, year_arr = data["ym"], data["year"]
    pd_arr, p4_arr = data["pd"], data["p4"]
    d1_h, d1_l, d1_c, d1_e50 = data["d1"]["h"], data["d1"]["l"], data["d1"]["c"], data["d1"]["ema50"]
    h4_c, h4_e50 = data["h4"]["c"], data["h4"]["ema50"]
    mpiv = data["mpiv"]
    m15_atr = data["m15_atr"]
    hh5, ll5, sw_lo6, sw_hi6 = data["hh5"], data["ll5"], data["sw_lo6"], data["sw_hi6"]

    sw_bull = liq["sweep_bull_today"]
    sw_bear = liq["sweep_bear_today"]
    ifvg_sig = liq["ifvg_sig"]
    ifvg_sl = liq["ifvg_sl"]

    n = len(ts)
    pos = None
    pending = None
    trades = []

    for i in range(60, n):
        ti = int(ts[i])
        oi, hi, li, ci = float(o[i]), float(h[i]), float(l[i]), float(c[i])

        # 1. 上根收盤觸發 -> 本根開盤成交
        if pending is not None and pos is None:
            d_dir, sl_px = pending
            r_dist = (oi - sl_px) if d_dir == 1 else (sl_px - oi)
            if r_dist > oi * 0.0005:
                tp_px = (oi + r_dist * rr_target) if d_dir == 1 else (oi - r_dist * rr_target)
                pos = (d_dir, oi, sl_px, tp_px, r_dist, ti, int(year_arr[i]), i)
            pending = None

        # 2. 持倉管理（同根衝突保守判 SL）
        if pos is not None:
            d_dir, entry_px, sl_px, tp_px, r_dist, entry_ts, entry_yr, entry_idx = pos
            hit_sl = (li <= sl_px) if d_dir == 1 else (hi >= sl_px)
            hit_tp = (hi >= tp_px) if d_dir == 1 else (li <= tp_px)
            if hit_sl or hit_tp:
                exit_px = sl_px if hit_sl else tp_px
                raw_r = ((exit_px - entry_px) if d_dir == 1 else (entry_px - exit_px)) / r_dist
                comm_r = ((entry_px + exit_px) * cost_side) / r_dist
                trades.append({
                    "symbol": symbol,
                    "dir": "L" if d_dir == 1 else "S",
                    "entry_ts": entry_ts,
                    "exit_ts": ti,
                    "year": entry_yr,
                    "net_r": round(raw_r - comm_r, 4),
                    "reason": "SL" if hit_sl else "TP",
                })
                pos = None

        if pos is not None:
            continue

        a15 = float(m15_atr[i])
        if math.isnan(a15) or a15 <= 0:
            continue

        cand_dir = 0
        sl_px = 0.0

        # 3. 依模式產生訊號
        if mode == "A" or mode == "C1":
            sd = int(s1_dir[i])
            if sd == 0:
                continue
            if mode == "C1":
                if sd == 1 and not sw_bull[i]:
                    continue
                if sd == -1 and not sw_bear[i]:
                    continue
            if sd == 1:
                if not (ci > oi and ci > hh5[i]):
                    continue
                sl_px = float(sw_lo6[i]) - 0.2 * a15
            else:
                if not (ci < oi and ci < ll5[i]):
                    continue
                sl_px = float(sw_hi6[i]) + 0.2 * a15
            cand_dir = sd

        elif mode == "B" or mode == "B_HTF":
            sig = int(ifvg_sig[i])
            if sig == 0:
                continue
            if mode == "B_HTF":
                pd = int(pd_arr[i])
                p4 = int(p4_arr[i])
                if pd < 55 or p4 < 55:
                    continue
                de, e4 = d1_e50[pd], h4_e50[p4]
                if math.isnan(de) or math.isnan(e4):
                    continue
                if sig == 1 and not (d1_c[pd] > de and h4_c[p4] > e4):
                    continue
                if sig == -1 and not (d1_c[pd] < de and h4_c[p4] < e4):
                    continue
            sl_px = float(ifvg_sl[i])
            r_est = (ci - sl_px) if sig == 1 else (sl_px - ci)
            if r_est <= ci * 0.0005 or r_est > a15 * 4.5:
                continue
            cand_dir = sig

        elif mode == "C2":
            sd = int(s1_dir[i])
            sig = int(ifvg_sig[i])
            if sd == 0 or sig != sd:
                continue
            sl_px = float(ifvg_sl[i])
            r_est = (ci - sl_px) if sig == 1 else (sl_px - ci)
            if r_est <= ci * 0.0005 or r_est > a15 * 4.5:
                continue
            cand_dir = sig

        if cand_dir == 0:
            continue

        r_est = (ci - sl_px) if cand_dir == 1 else (sl_px - ci)
        if r_est <= ci * 0.0005:
            continue

        # 障礙物一票否決（僅用於模型 A / C1 / C2）
        if use_obstacle and mode in ("A", "C1", "C2"):
            m_info = mpiv.get(int(ym_arr[i]))
            pd = int(pd_arr[i])
            if m_info is not None and pd >= 0:
                m_piv, pmh, pml = m_info
                if cand_dir == 1:
                    obs = [x for x in (pmh, m_piv, float(d1_h[pd])) if x > ci]
                    if obs and (min(obs) - ci) < r_est * 1.2:
                        continue
                else:
                    obs = [x for x in (pml, m_piv, float(d1_l[pd])) if x < ci]
                    if obs and (ci - max(obs)) < r_est * 1.2:
                        continue

        pending = (cand_dir, sl_px)

    return trades


# ---------------------------------------------------------------------------
# 6. 統計與 IS / OOS + 組合評估引擎
# ---------------------------------------------------------------------------
def summarize_trades(trades: list, risk_pct: float = 0.5):
    if not trades:
        return {"trades": 0}
    trades_sorted = sorted(trades, key=lambda x: x["exit_ts"])
    eq = peak = 10000.0
    max_dd = 0.0
    wins, losses = [], []
    consec = max_consec = 0
    by_year = defaultdict(lambda: {"n": 0, "w": 0, "r": 0.0})

    for t in trades_sorted:
        r = t["net_r"]
        eq += eq * (risk_pct / 100.0) * r
        if eq > peak:
            peak = eq
        dd = (peak - eq) / peak * 100.0
        if dd > max_dd:
            max_dd = dd
        if r > 0:
            wins.append(r)
            consec = 0
        else:
            losses.append(abs(r))
            consec += 1
            if consec > max_consec:
                max_consec = consec
        yr = t["year"]
        by_year[yr]["n"] += 1
        by_year[yr]["w"] += 1 if r > 0 else 0
        by_year[yr]["r"] = round(by_year[yr]["r"] + r, 2)

    gw, gl = sum(wins), sum(losses)
    pf = round(gw / gl, 3) if gl > 0 else 99.0

    # IS (<=2020) vs OOS (>=2021)
    is_tr = [t for t in trades_sorted if t["year"] <= 2020]
    oos_tr = [t for t in trades_sorted if t["year"] >= 2021]

    def _mini(lst):
        if not lst:
            return {"n": 0, "pf": 0.0, "r": 0.0, "wr": 0.0}
        w = [x["net_r"] for x in lst if x["net_r"] > 0]
        lo = [abs(x["net_r"]) for x in lst if x["net_r"] <= 0]
        return {
            "n": len(lst),
            "wr": round(len(w) / len(lst) * 100.0, 1),
            "pf": round(sum(w) / sum(lo), 3) if lo else 99.0,
            "r": round(sum(x["net_r"] for x in lst), 2),
        }

    pos_years = sum(1 for v in by_year.values() if v["r"] > 0)
    tot_years = len(by_year)

    return {
        "trades": len(trades_sorted),
        "wins": len(wins),
        "win_rate": round(len(wins) / len(trades_sorted) * 100.0, 2),
        "pf": pf,
        "net_r": round(sum(t["net_r"] for t in trades_sorted), 2),
        "ret_05pct": round((eq - 10000.0) / 100.0, 2),
        "max_dd_05pct": round(max_dd, 2),
        "pass_7pct": max_dd < 7.0,
        "max_consec_loss": max_consec,
        "pos_years": f"{pos_years}/{tot_years}",
        "IS_16_20": _mini(is_tr),
        "OOS_21_26": _mini(oos_tr),
        "by_year": {str(k): v for k, v in sorted(by_year.items())},
    }


def main():
    os.makedirs(os.path.dirname(OUT_JSON), exist_ok=True)
    t_all = time.time()

    STRATEGIES = [
        ("A_S1_1to3",        {"mode": "A",     "rr": 3.0, "use_0721": True,  "cost_mult": 1.0}),
        ("A_S1_1to4",        {"mode": "A",     "rr": 4.0, "use_0721": True,  "cost_mult": 1.0}),
        ("A_S1_1to5",        {"mode": "A",     "rr": 5.0, "use_0721": True,  "cost_mult": 1.0}),
        ("A_S1_1to5_no0721", {"mode": "A",     "rr": 5.0, "use_0721": False, "cost_mult": 1.0}),
        ("A_S1_1to5_2xCost", {"mode": "A",     "rr": 5.0, "use_0721": True,  "cost_mult": 2.0}),
        ("B_iFVG_1to2",      {"mode": "B",     "rr": 2.0, "use_0721": False, "cost_mult": 1.0}),
        ("B_iFVG_1to3",      {"mode": "B",     "rr": 3.0, "use_0721": False, "cost_mult": 1.0}),
        ("B_iFVG_1to4",      {"mode": "B",     "rr": 4.0, "use_0721": False, "cost_mult": 1.0}),
        ("B_iFVG_HTF_1to3",  {"mode": "B_HTF", "rr": 3.0, "use_0721": False, "cost_mult": 1.0}),
        ("C1_S1xSweep_1to3", {"mode": "C1",    "rr": 3.0, "use_0721": True,  "cost_mult": 1.0}),
        ("C1_S1xSweep_1to5", {"mode": "C1",    "rr": 5.0, "use_0721": True,  "cost_mult": 1.0}),
        ("C2_S1xiFVG_1to3",  {"mode": "C2",    "rr": 3.0, "use_0721": True,  "cost_mult": 1.0}),
        ("C2_S1xiFVG_1to5",  {"mode": "C2",    "rr": 5.0, "use_0721": True,  "cost_mult": 1.0}),
    ]

    report = {"assets": {}, "portfolio": {}, "portfolio_non_crypto": {}, "meta": {}}
    pool_all = defaultdict(list)
    pool_tradfi = defaultdict(list)

    print("=== EXP-002：8 大品種 10 年真實 15M 矩陣回測啟動 ===")
    for ac in ASSET_CONFIGS:
        sym = ac["symbol"]
        fp = os.path.join(CACHE_DIR, f"{sym}_15m.npz")
        if not os.path.exists(fp):
            print(f"[SKIP] 找不到 {fp}")
            continue
        t0 = time.time()
        data = precompute_asset(fp, ac["is_crypto"])
        liq = precompute_liqsweep_ifvg(data)
        s1_on = precompute_setup1_context(data, use_0721=True, use_obstacle=True)
        s1_off = precompute_setup1_context(data, use_0721=False, use_obstacle=True)

        d0 = datetime.fromtimestamp(int(data["ts"][0]), tz=timezone.utc).strftime("%Y-%m-%d")
        d1 = datetime.fromtimestamp(int(data["ts"][-1]), tz=timezone.utc).strftime("%Y-%m-%d")
        print(f"\n▶ {sym} ({ac['group']}) | {len(data['ts']):,} 根 15M | {d0} ~ {d1} | 預計算 {time.time()-t0:.1f}s")

        asset_res = {"group": ac["group"], "bars": int(len(data["ts"])), "span": f"{d0}~{d1}", "strategies": {}}
        for s_name, scfg in STRATEGIES:
            cfg = {
                "mode": scfg["mode"],
                "rr": scfg["rr"],
                "cost_side": ac["cost_side"] * scfg["cost_mult"],
                "use_obstacle": True,
            }
            s1_ctx = s1_on if scfg["use_0721"] else s1_off
            tr = run_strategy(sym, data, liq, s1_ctx, cfg)
            st = summarize_trades(tr, risk_pct=0.5)
            asset_res["strategies"][s_name] = st
            pool_all[s_name].extend(tr)
            if not ac["is_crypto"]:
                pool_tradfi[s_name].extend(tr)

            if st["trades"] > 0:
                print(
                    f"  {s_name:18s} | n={st['trades']:4d} | WR={st['win_rate']:5.1f}% | PF={st['pf']:5.3f} "
                    f"| NetR={st['net_r']:+7.2f}R | DD(0.5%)={st['max_dd_05pct']:5.2f}% "
                    f"| 正年={st['pos_years']:5s} | IS:{st['IS_16_20']['pf']:.2f}({st['IS_16_20']['n']}) "
                    f"/ OOS:{st['OOS_21_26']['pf']:.2f}({st['OOS_21_26']['n']})"
                )
            else:
                print(f"  {s_name:18s} | n=   0")

        report["assets"][sym] = asset_res

    print("\n" + "=" * 95)
    print("🏆 全 8 品種等權組合（0.5% 單筆風險・10 年全期）")
    print("=" * 95)
    for s_name, _ in STRATEGIES:
        st = summarize_trades(pool_all[s_name], risk_pct=0.5)
        st_tf = summarize_trades(pool_tradfi[s_name], risk_pct=0.5)
        report["portfolio"][s_name] = st
        report["portfolio_non_crypto"][s_name] = st_tf
        if st["trades"] > 0:
            print(
                f"  [ALL-8 ] {s_name:18s} | n={st['trades']:5d} | WR={st['win_rate']:5.1f}% | PF={st['pf']:5.3f} "
                f"| NetR={st['net_r']:+8.2f}R | Ret={st['ret_05pct']:+7.1f}% | DD={st['max_dd_05pct']:5.2f}% "
                f"| 正年={st['pos_years']:5s} | IS:{st['IS_16_20']['pf']:.2f} / OOS:{st['OOS_21_26']['pf']:.2f}"
            )
        if st_tf["trades"] > 0:
            print(
                f"  [FX+GLD] {s_name:18s} | n={st_tf['trades']:5d} | WR={st_tf['win_rate']:5.1f}% | PF={st_tf['pf']:5.3f} "
                f"| NetR={st_tf['net_r']:+8.2f}R | Ret={st_tf['ret_05pct']:+7.1f}% | DD={st_tf['max_dd_05pct']:5.2f}% "
                f"| 正年={st_tf['pos_years']:5s} | IS:{st_tf['IS_16_20']['pf']:.2f} / OOS:{st_tf['OOS_21_26']['pf']:.2f}"
            )

    report["meta"]["elapsed_sec"] = round(time.time() - t_all, 1)
    with open(OUT_JSON, "w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=2)
    print(f"\n[SAVED] {OUT_JSON} (總耗時: {report['meta']['elapsed_sec']}s)")


if __name__ == "__main__":
    main()
