# -*- coding: utf-8 -*-
"""
《交易倫》模型 A：純血 Allen 29 課四時框多週期動能回流回測引擎（0-Token・零前視偏差）
數據源：PAXG_GOLD 3 整年真實 15M K 線（105,193 根，自動重採樣為 1H / 4H / 1D / 月 Pivot）
嚴格零未來函數保證：
  在任何一根 15M K 線時刻 t，僅讀取「收盤時間 <= t」之已完結 1H / 4H / 1D / 上月月線！
"""
import json
import math
import os
from collections import defaultdict
from datetime import datetime, timezone

DATA_FP = r"C:\Users\eric\.gemini\antigravity\brain\4712de5f-8968-4ccb-ac3d-bcc300a2f148\scratch\market_data\PAXG_GOLD_15m.json"
OUT_JSON = r"C:\Users\eric\.gemini\antigravity\brain\4712de5f-8968-4ccb-ac3d-bcc300a2f148\scratch\model_a_allen29_report.json"


def calc_ema(vals, length):
    n = len(vals)
    out = [None] * n
    if n < length:
        return out
    out[length - 1] = sum(vals[:length]) / length
    k = 2.0 / (length + 1.0)
    for i in range(length, n):
        out[i] = vals[i] * k + out[i - 1] * (1.0 - k)
    return out


def calc_atr(highs, lows, closes, length=14):
    n = len(closes)
    if n < length:
        return [None] * n
    tr = [highs[0] - lows[0]] + [
        max(highs[i] - lows[i], abs(highs[i] - closes[i - 1]), abs(lows[i] - closes[i - 1]))
        for i in range(1, n)
    ]
    out = [None] * n
    rma = sum(tr[:length]) / length
    out[length - 1] = rma
    for i in range(length, n):
        rma = (rma * (length - 1) + tr[i]) / length
        out[i] = rma
    return out


def resample_bars(bars_15m, bucket_sec):
    """將 15M K 線重採樣為較大時框，並記錄每根高時框 K 線『完全收盤』的 close_ts"""
    out = []
    cur_key = None
    o = h = l = c = 0.0
    for ts, bo, bh, bl, bc in bars_15m:
        key = (ts // bucket_sec) * bucket_sec
        if key != cur_key:
            if cur_key is not None:
                # 該高時框 K 線在 cur_key + bucket_sec 時刻完成收盤
                out.append([cur_key, cur_key + bucket_sec, o, h, l, c])
            cur_key = key
            o, h, l, c = bo, bh, bl, bc
        else:
            if bh > h:
                h = bh
            if bl < l:
                l = bl
            c = bc
    if cur_key is not None:
        out.append([cur_key, cur_key + bucket_sec, o, h, l, c])
    return out


def build_monthly_pivots(bars_15m):
    """嚴格用上個月完整收盤月線算當月 Traditional Pivot P 軸 ＋ 上月高/低點（零前視）"""
    by_ym = {}
    for ts, bo, bh, bl, bc in bars_15m:
        dt = datetime.fromtimestamp(ts, tz=timezone.utc)
        ym = (dt.year, dt.month)
        if ym not in by_ym:
            by_ym[ym] = [bh, bl, bc]
        else:
            if bh > by_ym[ym][0]:
                by_ym[ym][0] = bh
            if bl < by_ym[ym][1]:
                by_ym[ym][1] = bl
            by_ym[ym][2] = bc
    yms = sorted(by_ym.keys())
    prev_map = {}
    for idx in range(1, len(yms)):
        ph, pl, pc = by_ym[yms[idx - 1]]
        prev_map[yms[idx]] = {
            "m_pivot": (ph + pl + pc) / 3.0,
            "pmh": ph,
            "pml": pl,
        }
    return prev_map


def precompute_mtf(bars_15m):
    """一次預計算 1H / 4H / 1D 指標與月 Pivot（速度極快、0 未來函數）"""
    b1h = resample_bars(bars_15m, 3600)
    b4h = resample_bars(bars_15m, 14400)
    b1d = resample_bars(bars_15m, 86400)

    def enrich(b_htf):
        highs = [x[3] for x in b_htf]
        lows = [x[4] for x in b_htf]
        closes = [x[5] for x in b_htf]
        ema50 = calc_ema(closes, 50)
        atr14 = calc_atr(highs, lows, closes, 14)
        res = []
        for i, row in enumerate(b_htf):
            res.append({
                "open_ts": row[0],
                "close_ts": row[1],
                "o": row[2], "h": row[3], "l": row[4], "c": row[5],
                "ema50": ema50[i],
                "atr": atr14[i],
            })
        return res

    h1 = enrich(b1h)
    h4 = enrich(b4h)
    d1 = enrich(b1d)
    mpiv = build_monthly_pivots(bars_15m)
    m15_atr = calc_atr([x[2] for x in bars_15m], [x[3] for x in bars_15m], [x[4] for x in bars_15m], 14)
    return h1, h4, d1, mpiv, m15_atr


def run_allen29(bars_15m, precomp, cfg):
    h1, h4, d1, mpiv, m15_atr = precomp
    n = len(bars_15m)

    rr_target = cfg.get("rr_target", 3.0)
    use_0721 = cfg.get("use_0721", True)
    use_obstacle = cfg.get("use_obstacle", True)
    allow_setup3 = cfg.get("allow_setup3", True)
    use_stall_half = cfg.get("use_stall_half", False)  # 1103/1030: 連 3 次受阻不推進 -> 砍半風險至 -0.5R
    use_asia_sweep = cfg.get("use_asia_sweep", False)  # 29 課核彈加分項
    cost_side = cfg.get("cost_side", 0.00015)          # 單邊總成本 0.015% (雙邊 0.03% 貼合 Axi/OANDA 實盤)

    # 預先算好 1H 是否在過去 12 根內出現過「強動能離開 EMA50」
    h1_bull_released = [False] * len(h1)
    h1_bear_released = [False] * len(h1)
    for j in range(55, len(h1)):
        e50 = h1[j]["ema50"]
        a = h1[j]["atr"]
        if not e50 or not a:
            continue
        # 過去 2~14 根 1H 曾強勢衝離 EMA50 至少 1.5*ATR，且沒有深穿另一側
        max_above = max((h1[k]["h"] - (h1[k]["ema50"] or h1[k]["c"])) for k in range(j - 14, j - 1))
        min_below = min((h1[k]["l"] - (h1[k]["ema50"] or h1[k]["c"])) for k in range(j - 14, j - 1))
        if max_above >= 1.5 * a:
            h1_bull_released[j] = True
        if (-min_below) >= 1.5 * a:
            h1_bear_released[j] = True

    p1 = p4 = pd = -1
    cur_day = None
    touched_pdh = False
    touched_pdl = False
    asia_hi = asia_lo = None
    swept_asia_lo = swept_asia_hi = False

    pos = None
    pending = None
    trades = []

    for i in range(60, n):
        ts, o, h, l, c = bars_15m[i]
        # 同步推進所有已完全收盤（close_ts <= ts）的高時框指針（100% 零前視！）
        while p1 + 1 < len(h1) and h1[p1 + 1]["close_ts"] <= ts:
            p1 += 1
        while p4 + 1 < len(h4) and h4[p4 + 1]["close_ts"] <= ts:
            p4 += 1
        while pd + 1 < len(d1) and d1[pd + 1]["close_ts"] <= ts:
            pd += 1

        # 日切重置：0721 昨日高低位碰觸追蹤 + 亞盤高低點追蹤（近似 NY 19:00-23:00 ≈ UTC 00:00-04:00）
        dt = datetime.fromtimestamp(ts, tz=timezone.utc)
        day_key = (dt.year, dt.month, dt.day)
        if day_key != cur_day:
            cur_day = day_key
            touched_pdh = False
            touched_pdl = False
            asia_hi = asia_lo = None
            swept_asia_lo = swept_asia_hi = False

        if pd >= 0:
            if h >= d1[pd]["h"]:
                touched_pdh = True
            if l <= d1[pd]["l"]:
                touched_pdl = True

        if 0 <= dt.hour < 4:
            asia_hi = h if asia_hi is None else max(asia_hi, h)
            asia_lo = l if asia_lo is None else min(asia_lo, l)
        else:
            if asia_lo is not None and l < asia_lo and c >= asia_lo:
                swept_asia_lo = True
            if asia_hi is not None and h > asia_hi and c <= asia_hi:
                swept_asia_hi = True

        # 1. 上根收盤觸發 -> 本根開盤成交
        if pending is not None and pos is None:
            d_dir = pending["dir"]
            entry_px = o
            sl_px = pending["sl"]
            r_dist = (entry_px - sl_px) if d_dir == 1 else (sl_px - entry_px)
            if r_dist > entry_px * 0.0005:
                tp_px = pending["tp_cap"]
                if tp_px is None:
                    tp_px = entry_px + r_dist * rr_target if d_dir == 1 else entry_px - r_dist * rr_target
                pos = {
                    "dir": d_dir,
                    "setup": pending["setup"],
                    "entry_px": entry_px,
                    "sl": sl_px,
                    "tp": tp_px,
                    "r_dist": r_dist,
                    "entry_ts": ts,
                    "entry_idx": i,
                    "best_px": entry_px,
                    "stall_bars": 0,
                    "halved": False,
                }
            pending = None

        # 2. 持倉管理（同根衝突保守判 SL ＋ 可選 1103 三次受阻/遲滯砍半至 -0.5R）
        if pos is not None:
            d_dir = pos["dir"]
            hit_sl = (l <= pos["sl"]) if d_dir == 1 else (h >= pos["sl"])
            hit_tp = (h >= pos["tp"]) if d_dir == 1 else (l <= pos["tp"])
            exit_px = None
            reason = None
            if hit_sl:
                exit_px = pos["sl"]
                reason = "-0.5R" if pos["halved"] else "SL"
            elif hit_tp:
                exit_px = pos["tp"]
                reason = "TP"
            if exit_px is not None:
                raw_r = ((exit_px - pos["entry_px"]) if d_dir == 1 else (pos["entry_px"] - exit_px)) / pos["r_dist"]
                comm_r = ((pos["entry_px"] + exit_px) * cost_side) / pos["r_dist"]
                trades.append({
                    "dir": "LONG" if d_dir == 1 else "SHORT",
                    "setup": pos["setup"],
                    "entry_ts": pos["entry_ts"],
                    "exit_ts": ts,
                    "year": datetime.fromtimestamp(pos["entry_ts"], tz=timezone.utc).year,
                    "reason": reason,
                    "net_r": round(raw_r - comm_r, 4),
                    "bars_held": i - pos["entry_idx"],
                })
                pos = None
            elif use_stall_half and not pos["halved"]:
                # 1103/1030 規則：進場後跨時段遲滯（>=12 根 15M = 3 小時未突破 +0.6R，或衝高回落連 3 次受阻）-> 風險砍半至 -0.5R
                fav = (h - pos["entry_px"]) if d_dir == 1 else (pos["entry_px"] - l)
                if (d_dir == 1 and h > pos["best_px"]) or (d_dir == -1 and l < pos["best_px"]):
                    pos["best_px"] = h if d_dir == 1 else l
                if (i - pos["entry_idx"]) >= 12 and fav < pos["r_dist"] * 0.8:
                    new_sl = pos["entry_px"] - pos["r_dist"] * 0.5 if d_dir == 1 else pos["entry_px"] + pos["r_dist"] * 0.5
                    # 僅當現價還在 new_sl 保護側才推移
                    if (d_dir == 1 and c > new_sl) or (d_dir == -1 and c < new_sl):
                        pos["sl"] = new_sl
                        pos["halved"] = True

        if pos is not None or p1 < 55 or p4 < 55 or pd < 55:
            continue

        # 3. 讀取已完全收盤之 D1 / 4H / 1H 與月 Pivot 狀態
        bar_d1 = d1[pd]
        bar_4h = h4[p4]
        bar_1h = h1[p1]
        a15 = m15_atr[i]
        if not (bar_d1["ema50"] and bar_4h["ema50"] and bar_1h["ema50"] and bar_1h["atr"] and bar_4h["atr"] and a15):
            continue

        m_info = mpiv.get((dt.year, dt.month))
        if not m_info:
            continue
        m_piv, pmh, pml = m_info["m_pivot"], m_info["pmh"], m_info["pml"]

        # Step A：D1 宏觀偏向（順勢日線＋避開 D1 EMA50 與月 Pivot 尷尬卡位）
        d1_bull = bar_d1["c"] > bar_d1["ema50"] and bar_d1["c"] > bar_d1["o"] * 0.998
        d1_bear = bar_d1["c"] < bar_d1["ema50"] and bar_d1["c"] < bar_d1["o"] * 1.002

        # 0918 尷尬卡位檢查：價格夾在 D1 EMA50 與月 Pivot 之間
        lo_trap = min(bar_d1["ema50"], m_piv)
        hi_trap = max(bar_d1["ema50"], m_piv)
        in_awkward_zone = use_obstacle and (lo_trap <= c <= hi_trap) and ((hi_trap - lo_trap) <= bar_d1["atr"] * 2.5 if bar_d1["atr"] else False)
        if in_awkward_zone:
            continue

        # Step B：1H 統一前提（動能釋放 ＋ 慢回踩 1H EMA50 且實體不破 ＋ 力竭確認）
        e1 = bar_1h["ema50"]
        a1 = bar_1h["atr"]
        b1_body = abs(bar_1h["c"] - bar_1h["o"])
        b1_low_wick = min(bar_1h["o"], bar_1h["c"]) - bar_1h["l"]
        b1_up_wick = bar_1h["h"] - max(bar_1h["o"], bar_1h["c"])

        h1_bull_pullback = (
            h1_bull_released[p1]
            and bar_1h["l"] <= e1 + 0.55 * a1
            and bar_1h["c"] >= e1  # 嚴格淘汰原第三招（1H 收破 50）
            and (bar_1h["c"] > bar_1h["o"] or b1_low_wick >= b1_body * 0.7)
        )
        h1_bear_pullback = (
            h1_bear_released[p1]
            and bar_1h["h"] >= e1 - 0.55 * a1
            and bar_1h["c"] <= e1
            and (bar_1h["c"] < bar_1h["o"] or b1_up_wick >= b1_body * 0.7)
        )

        # Step C：0721 昨日高低位禁碰原則
        if use_0721:
            if touched_pdh:
                h1_bull_pullback = False
            if touched_pdl:
                h1_bear_pullback = False

        if use_asia_sweep:
            if not swept_asia_lo:
                h1_bull_pullback = False
            if not swept_asia_hi:
                h1_bear_pullback = False

        # Step D：秒看 4H 位置判定「新 1 / 2 / 3 招」
        e4 = bar_4h["ema50"]
        a4 = bar_4h["atr"]

        cand_dir = 0
        setup_name = None
        tp_cap = None

        if d1_bull and h1_bull_pullback:
            cand_dir = 1
            if bar_4h["l"] <= e4 + 0.7 * a4 and bar_4h["c"] >= e4 - 0.2 * a4:
                setup_name = "Setup1_雙50共振"
            elif bar_4h["c"] > e4:
                setup_name = "Setup2_4H順勢"
            elif allow_setup3 and bar_4h["c"] < e4:
                setup_name = "Setup3_逆4H看50止盈"
                tp_cap = e4
            else:
                cand_dir = 0
        elif d1_bear and h1_bear_pullback:
            cand_dir = -1
            if bar_4h["h"] >= e4 - 0.7 * a4 and bar_4h["c"] <= e4 + 0.2 * a4:
                setup_name = "Setup1_雙50共振"
            elif bar_4h["c"] < e4:
                setup_name = "Setup2_4H順勢"
            elif allow_setup3 and bar_4h["c"] > e4:
                setup_name = "Setup3_逆4H看50止盈"
                tp_cap = e4
            else:
                cand_dir = 0

        if cand_dir == 0:
            continue

        # Step E：15M 微觀破結構（BOS：收盤實體站出近 5 根 15M 擺動高/低點）
        hh5 = max(bars_15m[k][2] for k in range(i - 5, i))
        ll5 = min(bars_15m[k][3] for k in range(i - 5, i))
        sw_lo6 = min(bars_15m[k][3] for k in range(i - 6, i + 1))
        sw_hi6 = max(bars_15m[k][2] for k in range(i - 6, i + 1))

        if cand_dir == 1:
            if not (c > o and c > hh5):
                continue
            sl_px = sw_lo6 - 0.2 * a15
            r_est = c - sl_px
            if r_est <= c * 0.0005:
                continue
            # 大級別障礙物一票否決：到前方最近大障礙至少要有 1.2R 空間
            if use_obstacle:
                obs = [x for x in (pmh, m_piv, bar_d1["h"]) if x > c]
                if obs and (min(obs) - c) < r_est * 1.2:
                    continue
            if tp_cap is not None and (tp_cap - c) < r_est * 2.0:
                continue
            pending = {"dir": 1, "setup": setup_name, "sl": sl_px, "tp_cap": tp_cap}
        else:
            if not (c < o and c < ll5):
                continue
            sl_px = sw_hi6 + 0.2 * a15
            r_est = sl_px - c
            if r_est <= c * 0.0005:
                continue
            if use_obstacle:
                obs = [x for x in (pml, m_piv, bar_d1["l"]) if x < c]
                if obs and (c - max(obs)) < r_est * 1.2:
                    continue
            if tp_cap is not None and (c - tp_cap) < r_est * 2.0:
                continue
            pending = {"dir": -1, "setup": setup_name, "sl": sl_px, "tp_cap": tp_cap}

    return trades


def summarize(trades, risk_pct=1.0):
    if not trades:
        return {"trades": 0}
    eq = peak = 10000.0
    max_dd = 0.0
    wins, losses = [], []
    consec = max_consec = 0
    by_year = defaultdict(lambda: {"trades": 0, "wins": 0, "net_r": 0.0})
    by_setup = defaultdict(lambda: {"trades": 0, "wins": 0, "net_r": 0.0})

    for t in trades:
        r = t["net_r"]
        eq += eq * (risk_pct / 100.0) * r
        peak = max(peak, eq)
        max_dd = max(max_dd, (peak - eq) / peak * 100.0)
        if r > 0:
            wins.append(r)
            consec = 0
        else:
            losses.append(abs(r))
            consec += 1
            max_consec = max(max_consec, consec)
        yr = str(t["year"])
        by_year[yr]["trades"] += 1
        by_year[yr]["wins"] += 1 if r > 0 else 0
        by_year[yr]["net_r"] = round(by_year[yr]["net_r"] + r, 2)
        sp = t["setup"]
        by_setup[sp]["trades"] += 1
        by_setup[sp]["wins"] += 1 if r > 0 else 0
        by_setup[sp]["net_r"] = round(by_setup[sp]["net_r"] + r, 2)

    gw, gl = sum(wins), sum(losses)
    pf = round(gw / gl, 3) if gl > 0 else 99.0
    return {
        "trades": len(trades),
        "wins": len(wins),
        "losses": len(losses),
        "win_rate_pct": round(len(wins) / len(trades) * 100.0, 2),
        "avg_loss_r": round(-sum(losses) / len(losses), 3) if losses else 0.0,
        "avg_win_r": round(sum(wins) / len(wins), 3) if wins else 0.0,
        "total_net_r": round(sum(t["net_r"] for t in trades), 2),
        "profit_factor": pf,
        "net_return_pct": round((eq - 10000.0) / 100.0, 2),
        "max_dd_pct": round(max_dd, 2),
        "pass_7pct": max_dd < 7.0,
        "max_consec_loss": max_consec,
        "by_year": dict(sorted(by_year.items())),
        "by_setup": dict(sorted(by_setup.items())),
    }


def main():
    with open(DATA_FP, "r", encoding="utf-8") as f:
        bars = json.load(f)["bars"]
    print(f"[INIT] 載入 PAXG 黃金 3 年 15M 數據: {len(bars):,} 根，正在建構嚴格零前視 1D/4H/1H/月Pivot 矩陣...")
    precomp = precompute_mtf(bars)

    EXPERIMENTS = [
        ("A1: 純血 Allen 29課完整版 (1:3 | 含0721+障礙+新三招 | 實盤0.03%成本)",
         {"rr_target": 3.0, "use_0721": True, "use_obstacle": True, "allow_setup3": True, "use_stall_half": False, "cost_side": 0.00015}),
        ("A2: 關閉 0721 昨日禁碰對照 (驗證0721真實減損威力)",
         {"rr_target": 3.0, "use_0721": False, "use_obstacle": True, "allow_setup3": True, "use_stall_half": False, "cost_side": 0.00015}),
        ("A3: 純順勢雙主招 (僅做新1+新2招、移除逆勢新3招 | 1:3)",
         {"rr_target": 3.0, "use_0721": True, "use_obstacle": True, "allow_setup3": False, "use_stall_half": False, "cost_side": 0.00015}),
        ("A4: 碎形拉大盈虧比測試 (純血完整版 | RR 1:4)",
         {"rr_target": 4.0, "use_0721": True, "use_obstacle": True, "allow_setup3": True, "use_stall_half": False, "cost_side": 0.00015}),
        ("A5: 碎形拉大盈虧比測試 (純血完整版 | RR 1:5)",
         {"rr_target": 5.0, "use_0721": True, "use_obstacle": True, "allow_setup3": True, "use_stall_half": False, "cost_side": 0.00015}),
        ("A6: 加上 1103 結構遲滯砍半減險 (-0.5R | RR 1:3)",
         {"rr_target": 3.0, "use_0721": True, "use_obstacle": True, "allow_setup3": True, "use_stall_half": True, "cost_side": 0.00015}),
        ("A7: 疊加 29 課核彈加分（僅做亞盤假突破後之進場 | RR 1:3）",
         {"rr_target": 3.0, "use_0721": True, "use_obstacle": True, "allow_setup3": True, "use_stall_half": False, "use_asia_sweep": True, "cost_side": 0.00015}),
        ("A8: 嚴苛雙倍成本壓力測試 (A1 改雙邊 0.06% 成本)",
         {"rr_target": 3.0, "use_0721": True, "use_obstacle": True, "allow_setup3": True, "use_stall_half": False, "cost_side": 0.0003}),
    ]

    results = []
    print("\n=== 模型 A：純血 Allen 29 課四時框系統（3 整年 105,193 根黃金 15M 真實對照） ===")
    for name, cfg in EXPERIMENTS:
        tr = run_allen29(bars, precomp, cfg)
        st = summarize(tr, risk_pct=1.0)
        results.append({"name": name, "cfg": cfg, "stats": st})
        print(f"\n▶ {name}")
        if st["trades"] == 0:
            print("  無觸發交易")
            continue
        print(
            f"  筆數={st['trades']:3d} | 勝率={st['win_rate_pct']:5.1f}% | 均盈={st['avg_win_r']:+.2f}R / 均虧={st['avg_loss_r']:+.2f}R "
            f"| PF={st['profit_factor']:5.3f} | 淨R={st['total_net_r']:+6.2f}R | 回報(1%風險)={st['net_return_pct']:+6.2f}% "
            f"| MaxDD={st['max_dd_pct']:5.2f}% | 連虧={st['max_consec_loss']}"
        )
        print(f"  分年: {st['by_year']}")
        print(f"  分招: {st['by_setup']}")

    with open(OUT_JSON, "w", encoding="utf-8") as f:
        json.dump(results, f, ensure_ascii=False, indent=2)
    print(f"\n[SAVED] {OUT_JSON}")


if __name__ == "__main__":
    main()
