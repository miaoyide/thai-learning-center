// 離線版：把網站本身（HTML、JS、CSS、字型、圖示）存在裝置上，沒網路也能打開。
// 資料（字卡、文章）由 Firestore 的離線快取負責，不經過這裡；Firestore、YouTube、Gemini 等外部請求一律直接走網路。
const CACHE = "tlc-v2";

// 安裝時就把首頁和它引用的檔案（建置後的 JS、CSS、圖示）全部存好，第一次打開後就能離線使用
self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const res = await fetch("./index.html", { cache: "no-store" });
    const html = await res.clone().text();
    await cache.put("./index.html", res);
    const refs = [...html.matchAll(/(?:src|href)="(\.?\/?(?:assets|icons)\/[^"]+|manifest\.webmanifest)"/g)].map((m) => m[1]);
    await cache.addAll([...new Set(refs)]);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

const timeout = (ms) => new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), ms));

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const font = /^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (url.origin !== location.origin && !font) return;

  // 網頁本身：有網路就拿最新的（並更新快取），沒網路或太慢就用存好的
  if (req.mode === "navigate") {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const res = await Promise.race([fetch(req), timeout(4000)]);
        if (res.ok) cache.put("./index.html", res.clone());
        return res;
      } catch {
        return (await cache.match("./index.html")) || (await cache.match("./")) || Response.error();
      }
    })());
    return;
  }

  // 其他檔案：建置後的檔名含雜湊（內容變了檔名就變），先用快取，同時在背景更新
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req);
    const net = fetch(req).then((res) => {
      if (res.ok || res.type === "opaque") cache.put(req, res.clone());
      return res;
    }).catch(() => null);
    return hit || (await net) || Response.error();
  })());
});
