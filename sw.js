const version="9c1965271e4ab971";
const files=["Notices.txt","app.webmanifest","assets/actions-BFj9PQAy.mp4","assets/barlow-condensed-latin-800-italic-B5BpsPSY.woff","assets/barlow-condensed-latin-800-italic-Cnej2eWp.woff2","assets/champions-Bwrxnq_e.webp","assets/code-splitting-DPRnqTWZ.mp4","assets/components-props-D3vgBWzP.mp4","assets/composition-Dn2bCfnX.mp4","assets/compound-components-Bd1dVbzE.mp4","assets/conditional-rendering-DFzpRPG_.mp4","assets/context-B8P-pHlw.mp4","assets/controlled-forms-1cWrCwmA.mp4","assets/custom-hooks-Cc7zI91c.mp4","assets/data-fetching-e5Ug1EY7.mp4","assets/error-boundaries-626V9c0l.mp4","assets/events-aqY-PLBc.mp4","assets/external-stores-Du90vVQz.mp4","assets/headless-components-OeF1vswx.mp4","assets/immutable-updates-CWnfseqh.mp4","assets/index-DHIsrpbr.css","assets/index-W3NY2K5W.js","assets/inter-cyrillic-ext-wght-normal-msQlbvh4.woff2","assets/inter-cyrillic-wght-normal-2agz58b6.woff2","assets/inter-greek-ext-wght-normal-B3KD7d9_.woff2","assets/inter-greek-wght-normal-Cya7PFu9.woff2","assets/inter-latin-ext-wght-normal-D1UEuuI2.woff2","assets/inter-latin-wght-normal-B-_oQOMI.woff2","assets/inter-vietnamese-wght-normal-DhWuCktV.woff2","assets/jsx-B7kDV-da.mp4","assets/layout-effects-D4yxIEXN.mp4","assets/lifting-state-BHivbIlA.mp4","assets/lists-keys-w26s5YZK.mp4","assets/memoization-CPx85lgF.mp4","assets/noto-sans-telugu-telugu-400-normal-7lz0FJyD.woff2","assets/noto-sans-telugu-telugu-400-normal-B-SOWLxC.woff","assets/portals-C_ELspb1.mp4","assets/reconciliation-ZlX1Yi_H.mp4","assets/refs-imperative-QhN7ZZuI.mp4","assets/state-machines-LfzZpeXe.mp4","assets/training-DMGDI86v.webp","assets/use-api-tvd16hSA.mp4","assets/use-deferred-value-COFV5xkq.mp4","assets/use-effect-BaPK6pQ5.mp4","assets/use-optimistic-qQe55bB1.mp4","assets/use-reducer-DSunJU5l.mp4","assets/use-ref-BXshVchs.mp4","assets/use-state-DDttGPSo.mp4","assets/use-transition-B6J9r0DS.mp4","index.html","reactready-192.png","reactready-512.png","reactready-maskable.png"];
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
