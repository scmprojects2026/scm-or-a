// SCM OrçaPrint3D — funciona sem rede. O nome da CACHE leva a versão e uma marca do index.html (a app renova-o sozinha ao publicar).
const CACHE = "scm-orca-5.0-2fda2a56";
const FICHEIROS = ["./", "index.html", "manifest.webmanifest", "icone-192.png", "icone-512.png", "scm-orca.ico", "portes.json"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FICHEIROS.map(f => c.add(new Request(f, {cache: "reload"}))))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if(req.method !== "GET") return;
  const url = new URL(req.url);
  if(url.origin !== location.origin) return;                       // GitHub e outros: sempre direto à rede
  if(/\/(estado|historico)\.(json|html)$/.test(url.pathname)){      // páginas e dados públicos: rede primeiro
    e.respondWith(fetch(req).catch(() => caches.match(req)));
    return;
  }
  if(req.mode === "navigate" || /\/(index\.html)?$/.test(url.pathname)){   // a própria app: rede primeiro (versão nova assim que existe), cache se estiver sem rede
    e.respondWith(fetch(req, {cache: "no-cache"}).then(res => {
      if(res && res.ok){ const c = res.clone(); caches.open(CACHE).then(ca => ca.put("index.html", c)); }
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match("index.html")).then(r => r || caches.match("./"))));
    return;
  }
  e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => {
    if(res && res.ok){ const c = res.clone(); caches.open(CACHE).then(ca => ca.put(req, c)); }
    return res;
  })));
});
