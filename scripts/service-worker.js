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
// Media players seek with byte ranges. Cache the whole MP4 once on install
// and slice a fresh response for each request, including when offline.
async function videoRange(cached, range) {
  const match = /^bytes=(\d*)-(\d*)$/i.exec(range);
  if (!match || !(match[1] || match[2])) return cached;
  const blob = await cached.blob();
  const size = blob.size;
  const start = match[1]
    ? Number(match[1])
    : Math.max(0, size - Number(match[2]));
  const end =
    match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  if (start > end) {
    return new Response(null, {
      status: 416,
      headers: { "Content-Range": "bytes */" + size },
    });
  }
  return new Response(blob.slice(start, end + 1), {
    status: 206,
    headers: {
      "Accept-Ranges": "bytes",
      "Content-Type": "video/mp4",
      "Content-Range": `bytes ${start}-${end}/${size}`,
      "Content-Length": String(end - start + 1),
    },
  });
}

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
    caches.open(name).then(async (cache) => {
      const cached = await cache.match(key);
      if (!cached) return fetch(request);
      const range =
        url.pathname.endsWith(".mp4") && request.headers.get("Range");
      return range ? videoRange(cached, range) : cached;
    }),
  );
});
