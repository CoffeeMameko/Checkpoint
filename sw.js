/* 存檔點的離線功能：有網路時一律用最新的網頁，沒有網路時用上次留下的那一份。
   作品資料和封面存在瀏覽器裡，不經過這裡。 */
const PAGE = "checkpoint-page-1", FONT = "checkpoint-font-1", HOME = new URL("./", self.location).href;
const isFont = u => /^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(u);
 
self.addEventListener("install", e => e.waitUntil(
  caches.open(PAGE).then(c => c.add(new Request(HOME, { cache: "reload" }))).then(() => self.skipWaiting())));
 
self.addEventListener("activate", e => e.waitUntil(
  caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith("checkpoint-") && k !== PAGE && k !== FONT).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));
 
/* 網頁：先問網路，四秒內沒有回應就先打開留下的那一份，新的仍會在背景存好 */
async function page(req, e) {
  const c = await caches.open(PAGE);
  const net = fetch(req, { cache: "no-cache" }).then(async r => {
    if (r.ok && !r.redirected && /text\/html/.test(r.headers.get("content-type") || "")) await c.put(HOME, r.clone());
    return r;
  });
  e.waitUntil(net.catch(() => {}));
  const slow = new Promise(res => setTimeout(res, 4000));
  try {
    const r = await Promise.race([net, slow]);
    if (r && r.status < 500) return r;
  } catch (_) {}
  return (await c.match(HOME)) || net;
}
 
/* 字型：留過就直接用，沒有才下載 */
async function font(req) {
  const c = await caches.open(FONT), hit = await c.match(req, { ignoreVary: true });
  if (hit) return hit;
  const r = await fetch(req);
  if (r.ok || r.type === "opaque") c.put(req, r.clone());
  return r;
}
 
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  if (r.mode === "navigate") {
    const u = r.url.split(/[?#]/)[0];
    if (u === HOME || u === HOME + "index.html") e.respondWith(page(r, e));
  } else if (isFont(r.url)) e.respondWith(font(r));
});
 
/* 第一次打開時，字型在這個檔案啟用前就下載了，由網頁告知後補存 */
self.addEventListener("message", e => {
  const l = ((e.data && e.data.fonts) || []).filter(isFont);
  e.waitUntil(caches.open(FONT).then(c => Promise.all(l.map(async u => {
    if (!(await c.match(u, { ignoreVary: true }))) try {
      const r = await fetch(u, { mode: "cors" });
      if (r.ok) await c.put(u, r);
    } catch (_) {}
  }))));
});
 
