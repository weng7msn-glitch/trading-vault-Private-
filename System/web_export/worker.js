/**
 * Trading OS Workbench — 免費 Cloudflare Worker CORS 代理
 * 僅白名單轉發情報中心所需的 3 個公開市場數據來源：
 *   1. nfs.faireconomy.media (ForexFactory 本週財經日曆)
 *   2. query1.finance.yahoo.com (1H K 線與高低點計算)
 *   3. scanner.tradingview.com (TradingView 即時報價)
 */

const ALLOWED_PREFIXES = [
  "https://nfs.faireconomy.media/ff_calendar_thisweek.json",
  "https://query1.finance.yahoo.com/v8/finance/chart/",
  "https://scanner.tradingview.com/global/scan",
  "https://economic-calendar.tradingview.com/events",
];

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept",
};

export default {
  async fetch(request) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const reqUrl = new URL(request.url);
    const target = reqUrl.searchParams.get("url");
    if (!target) {
      return new Response(
        JSON.stringify({ ok: true, service: "trading-os-intel-proxy" }),
        { status: 200, headers: { ...CORS_HEADERS, "Content-Type": "application/json; charset=utf-8" } }
      );
    }

    if (!ALLOWED_PREFIXES.some((prefix) => target.startsWith(prefix))) {
      return new Response(
        JSON.stringify({ error: "Forbidden target URL" }),
        { status: 403, headers: { ...CORS_HEADERS, "Content-Type": "application/json; charset=utf-8" } }
      );
    }

    const init = {
      method: request.method === "POST" ? "POST" : "GET",
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
        "Accept": "application/json",
      },
    };
    if (target.includes("tradingview.com")) {
      init.headers["Origin"] = "https://www.tradingview.com";
      init.headers["Referer"] = "https://www.tradingview.com/";
    }

    if (init.method === "POST") {
      init.headers["Content-Type"] = "application/json";
      init.body = await request.text();
    } else {
      const ttl = target.includes("faireconomy.media") ? 900 : 60;
      init.cf = { cacheTtl: ttl, cacheEverything: true };
    }

    const upstream = await fetch(target, init);
    const body = await upstream.arrayBuffer();
    const outHeaders = new Headers(CORS_HEADERS);
    outHeaders.set("Content-Type", upstream.headers.get("Content-Type") || "application/json; charset=utf-8");
    if (init.method === "GET" && upstream.ok) {
      outHeaders.set("Cache-Control", "public, max-age=60");
    }

    return new Response(body, { status: upstream.status, headers: outHeaders });
  },
};
