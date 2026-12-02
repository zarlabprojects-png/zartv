// ZAR TV: instant-open app shell (stale-while-revalidate). Never touches video, /api/ or live streams.
var V = "zatv-v28";
var HLS = ["https://cdnjs.cloudflare.com/ajax/libs/hls.js/1.5.13/hls.min.js"];
var SHELL = ["./", "boot.js", "config.js", "app.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "za-live.jpg"];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(V).then(function (c) {
      var a = SHELL.map(function (u) { return c.add(new Request(u, { cache: "reload" })).catch(function () {}); });
      HLS.forEach(function (u) {
        a.push(fetch(u, { mode: "no-cors" }).then(function (r) { return c.put(u, r); }).catch(function () {}));
      });
      return Promise.all(a);
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (ks) {
      return Promise.all(ks.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); }));
    }).then(function () {
      if (self.registration.navigationPreload) return self.registration.navigationPreload.disable();
    }).then(function () { return self.clients.claim(); })
  );
});

function swr(r, key) {
  return caches.open(V).then(function (c) {
    return c.match(key || r, { ignoreSearch: true }).then(function (hit) {
      var net = fetch(r).then(function (res) {
        if (res && (res.ok || res.type === "opaque")) c.put(key || r, res.clone());
        return res;
      });
      if (hit) { net.catch(function () {}); return hit; }
      return net;
    });
  });
}

self.addEventListener("fetch", function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || r.headers.has("range")) return;

  // hls.js from CDN: cache-first, so the player library is ready instantly (and offline)
  if (u.origin !== location.origin) {
    if (/\/hls(\.min)?\.js$|hls\.js@/.test(u.pathname) && /cdnjs\.cloudflare\.com$|cdn\.jsdelivr\.net$/.test(u.hostname)) {
      e.respondWith(caches.match(HLS[0]).then(function (hit) { return hit || fetch(r); }));
    }
    return;
  }
  if (u.pathname.indexOf("/api/") === 0) return;

  // images: cache-first, refresh in background
  if (/\.(png|jpe?g|webp|svg|ico)$/i.test(u.pathname)) {
    e.respondWith(swr(r));
    return;
  }

  // pages and manifest: show the cached copy immediately, update it quietly for next time
  if (r.mode === "navigate") {
    e.respondWith(swr(r, "./").catch(function () { return caches.match("./", { ignoreSearch: true }); }));
    return;
  }
  e.respondWith(swr(r).catch(function () { return caches.match(r, { ignoreSearch: true }); }));
});
