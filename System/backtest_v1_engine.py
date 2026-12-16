# -*- coding: utf-8 -*-
"""
《交易倫》Phase 3：0-Token 本機多品種跨年回測與壓力測試引擎
與 TradingLun_v1_OTE_Momentum.pine（冠軍組 v1-A2）逐行數學等價：
  - 指標：EMA(50)、Wilder RMA ATR(14)、Wilder RMA RSI(14)
  - 進場：收盤確認訊號 -> 下一根 open[i+1] 進場（100% 零重繪）
  - 成本：單邊 0.02% 手續費 + 0.01% 滑點（雙邊合計 0.06% 嚴苛實盤成本）
  - 衝突處理：同根 K 線同時觸及 SL 與 TP 一律保守判先止損 SL
"""
import json
import math
import os
from collections import defaultdict
from datetime import datetime, timezone

DATA_DIR = r"C:\Users\eric\.gemini\antigravity\brain\4712de5f-8968-4ccb-ac3d-bcc300a2f148\scratch\market_data"
OUT_JSON = r"C:\Users\eric\.gemini\antigravity\brain\4712de5f-8968-4ccb-ac3d-bcc300a2f148\scratch\phase3_backtest_report.json"


def calc_ema(vals, length):
    n = len(vals)
    out = [None] * n
    if n < length:
        return out
    sma = sum(vals[:length]) / length
    out[length - 1] = sma
    k = 2.0 / (length + 1.0)
    for i in range(length, n):
        out[i] = vals[i] * k + out[i - 1] * (1.0 - k)
    return out


def calc_atr(highs, lows, closes, length=14):
    n = len(closes)
    tr = [0.0] * n
    tr[0] = highs[0] - lows[0]
    for i in range(1, n):
        tr[i] = max(highs[i] - lows[i], abs(highs[i] - closes[i - 1]), abs(lows[i] - closes[i - 1]))
    out = [None] * n
    if n < length:
        return out
    rma = sum(tr[:length]) / length
    out[length - 1] = rma
    for i in range(length, n):
        rma = (rma * (length - 1) + tr[i]) / length
        out[i] = rma
    return out


def calc_rsi(closes, length=14):
    n = len(closes)
    out = [None] * n
    if n <= length:
        return out
    gains = [0.0] * n
    losses = [0.0] * n
    for i in range(1, n):
        d = closes[i] - closes[i - 1]
        if d > 0:
            gains[i] = d
        else:
            losses[i] = -d
    avg_g = sum(gains[1 : length + 1]) / length
    avg_l = sum(losses[1 : length + 1]) / length
    out[length] = 100.0 if avg_l == 0 else 100.0 - 100.0 / (1.0 + avg_g / avg_l)
    for i in range(length + 1, n):
        avg_g = (avg_g * (length - 1) + gains[i]) / length
        avg_l = (avg_l * (length - 1) + losses[i]) / length
        out[i] = 100.0 if avg_l == 0 else 100.0 - 100.0 / (1.0 + avg_g / avg_l)
    return out


def backtest_v1(bars, params=None):
    """對單一品種 OHLC 列表執行冠軍 v1-A2 零重繪回測，回傳每筆交易明細"""
    cfg = {
        "rr_target": 3.0,
        "risk_pct": 1.0,
        "ema_len": 50,
        "atr_len": 14,
        "imp_atr_mult": 1.2,
        "imp_multi_atr": 2.0,
        "max_wick_ratio": 0.35,
        "bos_len": 10,
        "origin_lookback": 6,
        "ote_start": 0.618,
        "ote_end": 0.786,
        "max_pullback_bars": 20,
        "rsi_len": 14,
        "rsi_long_min": 55.0,
        "rsi_short_max": 45.0,
        "sl_buf_atr": 0.2,
        "comm_side": 0.0002,   # 單邊手續費 0.02%
        "slip_side": 0.0001,   # 單邊滑點 0.01%（雙邊總成本 0.06%）
    }
    if params:
        cfg.update(params)

    n = len(bars)
    if n < 80:
        return []

    ts = [b[0] for b in bars]
    opens = [b[1] for b in bars]
    highs = [b[2] for b in bars]
    lows = [b[3] for b in bars]
    closes = [b[4] for b in bars]

    ema50 = calc_ema(closes, cfg["ema_len"])
    atr = calc_atr(highs, lows, closes, cfg["atr_len"])
    rsi = calc_rsi(closes, cfg["rsi_len"])

    imp_dir = 0
    imp_origin = 0.0
    imp_extreme = 0.0
    imp_bar = -999
    imp_used = False

    pos = None  # dict: dir, entry_px, sl, tp, r_dist, entry_ts, entry_idx
    pending = None  # dict: dir, sl, r_dist_ref, signal_ts
    trades = []

    start_i = max(cfg["ema_len"], cfg["atr_len"], cfg["rsi_len"], cfg["bos_len"]) + 2
    for i in range(start_i, n):
        o, h, l, c = opens[i], highs[i], lows[i], closes[i]

        # 1. 若上一根收盤觸發進場，本根開盤價成交（零重繪）
        if pending is not None and pos is None:
            d = pending["dir"]
            entry_px = o * (1.0 + cfg["slip_side"] if d == 1 else 1.0 - cfg["slip_side"])
            sl_px = pending["sl"]
            r_dist = (entry_px - sl_px) if d == 1 else (sl_px - entry_px)
            if r_dist > entry_px * 0.0003:
                tp_px = entry_px + r_dist * cfg["rr_target"] if d == 1 else entry_px - r_dist * cfg["rr_target"]
                pos = {
                    "dir": d,
                    "entry_px": entry_px,
                    "sl": sl_px,
                    "tp": tp_px,
                    "r_dist": r_dist,
                    "entry_ts": ts[i],
                    "entry_idx": i,
                }
            pending = None

        # 2. 若持倉中，檢查本根是否觸及 SL 或 TP（同根衝突保守判 SL）
        if pos is not None:
            d = pos["dir"]
            hit_sl = (l <= pos["sl"]) if d == 1 else (h >= pos["sl"])
            hit_tp = (h >= pos["tp"]) if d == 1 else (l <= pos["tp"])
            exit_px = None
            reason = None
            if hit_sl:
                exit_px = pos["sl"] * (1.0 - cfg["slip_side"] if d == 1 else 1.0 + cfg["slip_side"])
                reason = "SL"
            elif hit_tp:
                exit_px = pos["tp"] * (1.0 - cfg["slip_side"] if d == 1 else 1.0 + cfg["slip_side"])
                reason = "TP"
            if exit_px is not None:
                raw_r = ((exit_px - pos["entry_px"]) if d == 1 else (pos["entry_px"] - exit_px)) / pos["r_dist"]
                # 折算雙邊手續費佔 R 倍數：comm_in_price = (entry_px + exit_px) * comm_side
                comm_r = ((pos["entry_px"] + exit_px) * cfg["comm_side"]) / pos["r_dist"]
                net_r = raw_r - comm_r
                trades.append({
                    "dir": "LONG" if d == 1 else "SHORT",
                    "entry_ts": pos["entry_ts"],
                    "exit_ts": ts[i],
                    "year": datetime.fromtimestamp(pos["entry_ts"], tz=timezone.utc).year,
                    "entry_px": round(pos["entry_px"], 5),
                    "exit_px": round(exit_px, 5),
                    "reason": reason,
                    "net_r": round(net_r, 4),
                    "comm_r": round(comm_r, 4),
                    "bars_held": i - pos["entry_idx"],
                })
                pos = None

        # 3. 更新強動能釋放（Impulse）狀態機
        a = atr[i]
        e50 = ema50[i]
        r_val = rsi[i]
        if a is None or e50 is None or r_val is None or a <= 0:
            continue

        body = abs(c - o)
        crng = h - l
        wick_ratio = (crng - body) / crng if crng > 0 else 1.0

        hh_prev = max(highs[i - cfg["bos_len"] : i])
        ll_prev = min(lows[i - cfg["bos_len"] : i])
        low_orig = min(lows[i - cfg["origin_lookback"] + 1 : i + 1])
        high_orig = max(highs[i - cfg["origin_lookback"] + 1 : i + 1])

        bull_single = c > o and body >= cfg["imp_atr_mult"] * a and wick_ratio <= cfg["max_wick_ratio"]
        bull_multi = c > o and c > opens[i - 2] and (c - opens[i - 2]) >= cfg["imp_multi_atr"] * a
        is_bull_imp = (bull_single or bull_multi) and c > hh_prev and c > e50

        bear_single = c < o and body >= cfg["imp_atr_mult"] * a and wick_ratio <= cfg["max_wick_ratio"]
        bear_multi = c < o and c < opens[i - 2] and (opens[i - 2] - c) >= cfg["imp_multi_atr"] * a
        is_bear_imp = (bear_single or bear_multi) and c < ll_prev and c < e50

        if is_bull_imp:
            if imp_dir == 1 and not imp_used and (i - imp_bar) <= 5:
                imp_extreme = max(imp_extreme, h)
                imp_bar = i
            else:
                imp_dir = 1
                imp_origin = low_orig
                imp_extreme = h
                imp_bar = i
                imp_used = False
        elif is_bear_imp:
            if imp_dir == -1 and not imp_used and (i - imp_bar) <= 5:
                imp_extreme = min(imp_extreme, l)
                imp_bar = i
            else:
                imp_dir = -1
                imp_origin = high_orig
                imp_extreme = l
                imp_bar = i
                imp_used = False
        elif imp_dir == 1 and not imp_used:
            if h > imp_extreme and (i - imp_bar) <= 4:
                imp_extreme = h
                imp_bar = i
            if c < imp_origin or (i - imp_bar) > cfg["max_pullback_bars"]:
                imp_dir = 0
        elif imp_dir == -1 and not imp_used:
            if l < imp_extreme and (i - imp_bar) <= 4:
                imp_extreme = l
                imp_bar = i
            if c > imp_origin or (i - imp_bar) > cfg["max_pullback_bars"]:
                imp_dir = 0

        # 4. 檢查 OTE 回踩 + 右側反轉（空倉時觸發下根開盤進場）
        if pos is not None or imp_dir == 0 or imp_used:
            continue
        imp_span = abs(imp_extreme - imp_origin)
        if imp_span < 1.5 * a:
            continue
        bars_since = i - imp_bar
        if bars_since < 2 or bars_since > cfg["max_pullback_bars"]:
            continue

        lower_wick = min(o, c) - l
        upper_wick = h - max(o, c)
        bull_rev = c > o and (
            (closes[i - 1] < opens[i - 1] and c >= opens[i - 1])
            or (lower_wick >= body * 0.8 and c >= (h + l) * 0.5)
        )
        bear_rev = c < o and (
            (closes[i - 1] > opens[i - 1] and c <= opens[i - 1])
            or (upper_wick >= body * 0.8 and c <= (h + l) * 0.5)
        )

        if imp_dir == 1:
            ote_top = imp_extreme - imp_span * cfg["ote_start"]
            if l <= ote_top and c >= imp_origin and bull_rev and c > e50 and r_val >= cfg["rsi_long_min"]:
                sl_px = min(imp_origin, l) - cfg["sl_buf_atr"] * a
                pending = {"dir": 1, "sl": sl_px}
                imp_used = True
        elif imp_dir == -1:
            ote_bot = imp_extreme + imp_span * cfg["ote_start"]
            if h >= ote_bot and c <= imp_origin and bear_rev and c < e50 and r_val <= cfg["rsi_short_max"]:
                sl_px = max(imp_origin, h) + cfg["sl_buf_atr"] * a
                pending = {"dir": -1, "sl": sl_px}
                imp_used = True

    return trades


def summarize_trades(trades, risk_pct=1.0, init_cap=10000.0):
    """計算複利淨值、PF、最大回撤、最大連虧、夏普等專業指標"""
    if not trades:
        return {"trades": 0}
    ordered = sorted(trades, key=lambda x: x["exit_ts"])
    eq = init_cap
    peak = init_cap
    max_dd_pct = 0.0
    wins = []
    losses = []
    cur_consec_loss = 0
    max_consec_loss = 0
    r_list = []
    by_year = defaultdict(lambda: {"trades": 0, "wins": 0, "net_r": 0.0})

    for t in ordered:
        r = t["net_r"]
        r_list.append(r)
        pnl = eq * (risk_pct / 100.0) * r
        eq += pnl
        if eq > peak:
            peak = eq
        dd = (peak - eq) / peak * 100.0 if peak > 0 else 0.0
        if dd > max_dd_pct:
            max_dd_pct = dd
        if r > 0:
            wins.append(r)
            cur_consec_loss = 0
        else:
            losses.append(abs(r))
            cur_consec_loss += 1
            if cur_consec_loss > max_consec_loss:
                max_consec_loss = cur_consec_loss
        yr = str(t["year"])
        by_year[yr]["trades"] += 1
        if r > 0:
            by_year[yr]["wins"] += 1
        by_year[yr]["net_r"] = round(by_year[yr]["net_r"] + r, 2)

    gross_win = sum(wins)
    gross_loss = sum(losses)
    pf = (gross_win / gross_loss) if gross_loss > 0 else 99.0
    avg_r = sum(r_list) / len(r_list)
    std_r = math.sqrt(sum((x - avg_r) ** 2 for x in r_list) / len(r_list)) if len(r_list) > 1 else 0.0
    trade_sharpe = (avg_r / std_r * math.sqrt(len(r_list))) if std_r > 0 else 0.0

    return {
        "trades": len(ordered),
        "wins": len(wins),
        "losses": len(losses),
        "win_rate_pct": round(len(wins) / len(ordered) * 100.0, 2),
        "total_net_r": round(sum(r_list), 2),
        "expectancy_r": round(avg_r, 3),
        "profit_factor": round(pf, 3),
        "net_return_pct": round((eq - init_cap) / init_cap * 100.0, 2),
        "final_equity": round(eq, 2),
        "max_dd_pct": round(max_dd_pct, 2),
        "pass_7pct_rule": max_dd_pct < 7.0,
        "max_consec_loss": max_consec_loss,
        "sharpe_est": round(trade_sharpe, 2),
        "by_year": dict(sorted(by_year.items())),
    }


def main():
    files = sorted(f for f in os.listdir(DATA_DIR) if f.endswith(".json"))
    if not files:
        print("[ERR] 找不到歷史數據檔，請先執行 _run_phase3_fetch_data.py")
        return

    report = {"singles": [], "portfolio_1h_6sym": {}, "sensitivity_grid": []}
    all_1h_trades = []

    print("=== Phase 3 單品種跨年真實成本回測結果（冠軍 v1-A2，雙邊 0.06% 成本） ===")
    for fn in files:
        with open(os.path.join(DATA_DIR, fn), "r", encoding="utf-8") as f:
            d = json.load(f)
        bars = d["bars"]
        trades = backtest_v1(bars)
        st = summarize_trades(trades, risk_pct=1.0)
        d0 = datetime.fromtimestamp(bars[0][0], tz=timezone.utc).strftime("%Y-%m-%d")
        d1 = datetime.fromtimestamp(bars[-1][0], tz=timezone.utc).strftime("%Y-%m-%d")
        rec = {"alias": d["alias"], "label": d["label"], "tf": d["tf"], "bars": len(bars), "range": f"{d0}~{d1}", "stats": st}
        report["singles"].append(rec)
        if d["tf"] == "1h":
            for t in trades:
                t_copy = dict(t)
                t_copy["symbol"] = d["alias"]
                all_1h_trades.append(t_copy)
        print(
            f"  {d['alias']:10s} [{d['tf']:3s}] {len(bars):6d}根 | 筆數={st.get('trades',0):3d} | 勝率={st.get('win_rate_pct',0):5.1f}% "
            f"| PF={st.get('profit_factor',0):5.3f} | 淨R={st.get('total_net_r',0):+6.2f}R | 回報={st.get('net_return_pct',0):+6.2f}% "
            f"| MaxDD={st.get('max_dd_pct',0):5.2f}% | 連虧={st.get('max_consec_loss',0):2d} | 分年={st.get('by_year',{})}"
        )

    # 組合壓力測試（6 大主力品種 1H 統一帳戶：分別測試單筆 1.0% 與自營安全檔 0.5% 風險！）
    print("\n=== 多品種組合壓力測試（6 大主力品種 1H 合併帳戶） ===")
    for rpct in (1.0, 0.5):
        pst = summarize_trades(all_1h_trades, risk_pct=rpct)
        report["portfolio_1h_6sym"][f"risk_{rpct}pct"] = pst
        print(
            f"  [單筆風險 {rpct}%] 總筆數={pst.get('trades',0)} | 勝率={pst.get('win_rate_pct',0)}% | PF={pst.get('profit_factor',0)} "
            f"| 淨R={pst.get('total_net_r',0):+.2f}R | 複利回報={pst.get('net_return_pct',0):+.2f}% "
            f"| MaxDD={pst.get('max_dd_pct',0):.2f}% ({'✅通過<7%' if pst.get('pass_7pct_rule') else '❌破7%紅線'}) "
            f"| 最大連虧={pst.get('max_consec_loss',0)} | 分年={pst.get('by_year',{})}"
        )

    # 參數敏感度網格（檢查黃金 3 年 15M + 6 品種 1H 組合是否為高原穩健 Edge）
    print("\n=== 參數敏感度網格（抗過度擬合測試：6 品種 1H 組合，單筆 0.5% 風險） ===")
    loaded_1h = []
    for fn in files:
        if fn.endswith("_1h.json"):
            with open(os.path.join(DATA_DIR, fn), "r", encoding="utf-8") as f:
                loaded_1h.append(json.load(f)["bars"])

    for rr in (2.0, 2.5, 3.0, 3.5):
        for imp_m in (1.0, 1.2, 1.4):
            grid_trades = []
            for b in loaded_1h:
                grid_trades.extend(backtest_v1(b, {"rr_target": rr, "imp_atr_mult": imp_m}))
            gst = summarize_trades(grid_trades, risk_pct=0.5)
            report["sensitivity_grid"].append({"rr": rr, "imp_atr": imp_m, "stats": gst})
            print(
                f"  RR=1:{rr:.1f}, Imp={imp_m:.1f}xATR -> 筆數={gst.get('trades',0):3d} | 勝率={gst.get('win_rate_pct',0):5.1f}% "
                f"| PF={gst.get('profit_factor',0):5.3f} | 淨R={gst.get('total_net_r',0):+6.2f}R | MaxDD(0.5%風險)={gst.get('max_dd_pct',0):5.2f}%"
            )

    with open(OUT_JSON, "w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=2)
    print(f"\n[REPORT SAVED] {OUT_JSON}")


if __name__ == "__main__":
    main()
