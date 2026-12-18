// Guarda a aplicação no dispositivo para funcionar sem internet.
// Ao publicar uma versão nova, incrementa o número da CACHE.
const CACHE = "scm-orca-2.5";
const FICHEIROS = ["./", "./index.html", "./manifest.webmanifest",
                   "./icone-192.png", "./icone-512.png", "./scm-orca.ico"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHEIROS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  // O estado dos clientes, o histórico público e os preços de envio nunca vêm da cache: têm de ser sempre os ficheiros mais recentes.
  if (/\/(estado|historico|portes)\.json$/.test(new URL(e.request.url).pathname)) return;
  // Rede primeiro para apanhar versões novas; sem rede, serve o que está guardado.
  e.respondWith(
    fetch(e.request)
      .then(resp => {
        const copia = resp.clone();
        caches.open(CACHE).then(c => c.put(e.request, copia)).catch(() => {});
        return resp;
      })
      .catch(() => caches.match(e.request).then(r => r || caches.match("./index.html")))
  );
});
