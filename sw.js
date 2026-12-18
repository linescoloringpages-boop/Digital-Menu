/* Menu Builder service worker: offline app shell + cached fonts/libraries */
const V = "menu-builder-v8";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== V).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);

  if (u.origin === location.origin) {
    // The page itself: try the network first so updates arrive, fall back to the cache when offline.
    if (r.mode === "navigate") {
      e.respondWith(
        fetch(r)
          .then(res => { const copy = res.clone(); caches.open(V).then(c => c.put("index.html", copy)); return res; })
          .catch(() => caches.match("index.html"))
      );
      return;
    }
    e.respondWith(
      caches.match(r).then(hit => hit || fetch(r).then(res => {
        const copy = res.clone(); caches.open(V).then(c => c.put(r, copy)); return res;
      }))
    );
    return;
  }

  // PayPal must always go to the network.
  if (u.hostname.indexOf("paypal") !== -1 || u.hostname.indexOf("paypalobjects") !== -1) return;

  // Fonts and the QR library: serve from cache, refresh in the background.
  e.respondWith(
    caches.match(r).then(hit => {
      const net = fetch(r).then(res => {
        if (res && (res.status === 200 || res.type === "opaque")) {
          const copy = res.clone(); caches.open(V).then(c => c.put(r, copy));
        }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
