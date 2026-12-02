// ZA TV: video proxy from Google Drive (no R2 needed)
// Best-effort per-IP limiter (per Cloudflare isolate). Real protection: add a Cloudflare Rate Limiting rule on /api/*.
const RL = new Map();
function limited(ip) {
  const now = Date.now(), w = 60000, max = 400;
  let e = RL.get(ip);
  if (!e || now - e.t > w) e = { t: now, n: 0 };
  e.n++; RL.set(ip, e);
  if (RL.size > 5000) { for (const [k, v] of RL) if (now - v.t > w) RL.delete(k); }
  return e.n > max;
}
export default {
  async fetch(req, env) {
    const u = new URL(req.url), p = u.pathname;
    if (p.indexOf("/api/dvd/v/") !== 0) return env.ASSETS.fetch(req);
    if (req.method !== "GET" && req.method !== "HEAD") return new Response("method", { status: 405 });
    // Block other websites from using this video link
    const sf = req.headers.get("sec-fetch-site");
    if (sf && sf !== "same-origin") return new Response("forbidden", { status: 403 });
    const ref = req.headers.get("origin") || req.headers.get("referer");
    if (ref) {
      let same = false;
      try { same = new URL(ref).host === u.host; } catch (e) {}
      if (!same) return new Response("forbidden", { status: 403 });
    }
    if (limited(req.headers.get("cf-connecting-ip") || "x")) return new Response("slow down", { status: 429, headers: { "retry-after": "60" } });
    let id;
    try { id = decodeURIComponent(p.slice(11)); } catch (e) { return new Response("bad id", { status: 400 }); }
    if (!/^[\w-]{10,100}$/.test(id)) return new Response("bad id", { status: 400 });
    // Optional: if DVD_IDS (comma-separated Drive file IDs) is set in Cloudflare, only those will play
    if (env.DVD_IDS) {
      const ok = String(env.DVD_IDS).split(/[\s,]+/).filter(Boolean);
      if (ok.indexOf(id) < 0) return new Response("forbidden", { status: 403 });
    }
    const h = new Headers();
    const rg = req.headers.get("range");
    if (rg) { if (!/^bytes=\d{0,15}-\d{0,15}$/.test(rg)) return new Response("bad range", { status: 416 }); h.set("range", rg); }
    h.set("user-agent", "Mozilla/5.0");
    let r;
    try {
      r = await fetch("https://drive.usercontent.google.com/download?id=" + encodeURIComponent(id) + "&export=download&confirm=t", { method: req.method, headers: h, redirect: "follow" });
    } catch (e) {
      return new Response("drive error", { status: 502 });
    }
    let ct = r.headers.get("content-type") || "";
    if (!(r.status === 200 || r.status === 206) || /text\/html/i.test(ct)) {
      return new Response("drive unavailable", { status: 502 });
    }
    if (!ct || /octet-stream/i.test(ct)) ct = "video/mp4";
    if (!/^(video|audio)\//i.test(ct)) return new Response("unsupported", { status: 415 });
    const o = new Headers();
    o.set("content-type", ct);
    ["content-length", "content-range", "etag", "last-modified"].forEach(function (k) {
      const v = r.headers.get(k); if (v) o.set(k, v);
    });
    o.set("accept-ranges", "bytes");
    o.set("cache-control", "private, max-age=3600");
    o.set("x-content-type-options", "nosniff");
    o.set("cross-origin-resource-policy", "same-origin");
    o.set("content-security-policy", "default-src 'none'; sandbox");
    o.set("referrer-policy", "no-referrer");
    return new Response(req.method === "HEAD" ? null : r.body, { status: r.status, headers: o });
  }
};
