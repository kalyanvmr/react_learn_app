const version="0f5f42c754fa4e7d";
const files=["Notices.txt","app.webmanifest","assets/index-CFJYLADk.css","assets/index-Ci_amUht.js","assets/inter-cyrillic-ext-wght-normal-msQlbvh4.woff2","assets/inter-cyrillic-wght-normal-2agz58b6.woff2","assets/inter-greek-ext-wght-normal-B3KD7d9_.woff2","assets/inter-greek-wght-normal-Cya7PFu9.woff2","assets/inter-latin-ext-wght-normal-D1UEuuI2.woff2","assets/inter-latin-wght-normal-B-_oQOMI.woff2","assets/inter-vietnamese-wght-normal-DhWuCktV.woff2","index.html","reactready-192.png","reactready-512.png","reactready-maskable.png"];
// The site build prefixes this worker with the content version and file list.
// Only manage caches in this project's scope. Other GitHub Pages projects may
// run on the same origin.
const scope = self.registration.scope;
const prefix = "reactready:" + scope + ":";
const name = prefix + version;
const resources = new Set(files.map((path) => new URL(path, scope).href));
const index = new URL("index.html", scope).href;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(name)
      .then((cache) =>
        cache.addAll(
          [...resources].map((url) => new Request(url, { cache: "no-cache" })),
        ),
      ),
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) {
        if (key.startsWith(prefix) && key !== name) await caches.delete(key);
      }
      await self.clients.claim();
    })(),
  );
});
self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  // Chrome can include the fragment for offline navigation to a lesson.
  // Keep it in the address bar, and look up the shared app shell in the cache.
  if (request.mode === "navigate") {
    url.search = "";
    url.hash = "";
  }
  const key = url.href === scope ? index : url.href;
  if (!resources.has(key)) return;
  event.respondWith(
    caches
      .open(name)
      .then(async (cache) => (await cache.match(key)) || fetch(request)),
  );
});
