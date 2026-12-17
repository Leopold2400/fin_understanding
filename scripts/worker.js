// The packaging step injects a build-specific version and relative paths.
const prefix = "finance-academy:" + self.registration.scope + ":";
const version = prefix + "__HASH__";
const assets = __ASSETS__.map(
  (path) => new URL(path, self.registration.scope).href,
);
self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(version);
      await cache.addAll(
        assets.map((url) => new Request(url, { cache: "reload" })),
      );
      await self.skipWaiting();
    })(),
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) {
        if (key.startsWith(prefix) && key !== version) await caches.delete(key);
      }
      await self.clients.claim();
    })(),
  );
});
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  url.search = "";
  const key = url.href === self.registration.scope ? assets[0] : url.href;
  if (!assets.includes(key)) return;
  event.respondWith(
    (async () => {
      // Prefer a fresh release online. The fallback is a complete, versioned install.
      try {
        const response = await fetch(event.request);
        if (response.status < 500) return response;
      } catch {
        /* offline */
      }
      const cache = await caches.open(version);
      return (await cache.match(key)) || Response.error();
    })(),
  );
});
