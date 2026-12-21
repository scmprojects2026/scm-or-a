// SCM OrçaPrint3D — funciona sem rede. Ao publicar uma versão nova, incrementa o número da CACHE.
const CACHE = "scm-orca-3.3";
const FICHEIROS = ["./", "index.html", "manifest.webmanifest", "icone-192.png", "icone-512.png", "scm-orca.ico", "portes.json"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHEIROS)).then(() => self.skipWaiting()));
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
  e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => {
    if(res && res.ok){ const c = res.clone(); caches.open(CACHE).then(ca => ca.put(req, c)); }
    return res;
  })));
});
