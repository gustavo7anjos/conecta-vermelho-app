const CACHE = "conecta-offline-v3";
const FALLBACK = "/offline.html";
const educational =
  /^\/(?:hiv|ists\/[^/]+|prevencao|aprender|biblioteca|faq|mitos|sobre|academia|atlas|conteudo\/[^/]+)?$/;
self.addEventListener("install", (event) => {
  // Activate fixes promptly while retaining the educational pages already saved offline.
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.add(FALLBACK)).then(() => self.skipWaiting()),
  );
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
        // Revalidate HTML on every online visit so it references the current deployment's assets.
        const response = navigation
          ? await fetch(request, { cache: "no-store" })
          : await fetch(request);
        // During a deployment, an older open page may still reference a hashed asset
        // removed from the server. Reuse its exact cached file if it is available.
        const wrongAssetType =
          !navigation &&
          (request.destination === "style" || request.destination === "script") &&
          /text\/html/i.test(response.headers.get("content-type") || "");
        if (!navigation && allowed && (!response.ok || wrongAssetType)) {
          const previous = await cache.match(request);
          if (previous) return previous;
          return wrongAssetType ? Response.error() : response;
        }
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
