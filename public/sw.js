const CACHE = "conecta-offline-v3";
const FALLBACK = "/offline.html";
const educational =
  /^\/(?:hiv|ists\/[^/]+|prevencao|aprender|biblioteca|faq|mitos|sobre|academia|atlas|conteudo\/[^/]+)?$/;
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.add(FALLBACK)));
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith("conecta-offline-") && k !== CACHE)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});
self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin || url.search) return;
  const navigation = request.mode === "navigate";
  const allowed = navigation
    ? educational.test(url.pathname)
    : /^\/(assets|icons)\//.test(url.pathname);
  if (!allowed && !navigation) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(request);
        if (
          allowed &&
          response.ok &&
          response.type === "basic" &&
          !/no-store|private/i.test(response.headers.get("cache-control") || "")
        ) {
          try {
            await cache.put(request, response.clone());
          } catch {}
        }
        return response;
      } catch {
        return (
          (allowed && (await cache.match(request))) ||
          (navigation && (await cache.match(FALLBACK))) ||
          (navigation &&
            new Response("<!doctype html><html lang=\"pt-BR\"><meta charset=\"utf-8\"><title>Sem conexão</title><h1>Sem conexão</h1><p>Conecte-se à internet e tente novamente.</p></html>", {
              headers: { "Content-Type": "text/html; charset=utf-8" },
            })) ||
          Response.error()
        );
      }
    })(),
  );
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "ACTIVATE_UPDATE") event.waitUntil(self.skipWaiting());
});
