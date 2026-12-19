// Produce the GitHub Pages site. Keep the standalone ZIP independent of HTTP.
import { build } from "vite";
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { buildNotices } from "./notices.mjs";

const { output } = await build();
const ids = output
  .filter((entry) => entry.type === "chunk")
  .flatMap((entry) => Object.keys(entry.modules));
writeFileSync("dist/Notices.txt", buildNotices(ids));
writeFileSync("dist/.nojekyll", "");
const html = readFileSync("dist/index.html", "utf8");
writeFileSync(
  "dist/index.html",
  html.replace(
    "</head>",
    '  <link rel="manifest" href="./app.webmanifest" />\n    <link rel="apple-touch-icon" href="./reactready-192.png" />\n  </head>',
  ),
);

const urls = readdirSync("dist", { recursive: true })
  .filter(
    (file) =>
      !file.startsWith(".") &&
      file !== "sw.js" &&
      statSync("dist/" + file).isFile(),
  )
  .map((file) => file.replaceAll("\\", "/"))
  .sort();
const runtime = readFileSync("scripts/service-worker.js", "utf8");
const release = createHash("sha256").update(runtime);
for (const url of urls) release.update(url).update(readFileSync("dist/" + url));
const version = release.digest("hex").slice(0, 16);
writeFileSync(
  "dist/sw.js",
  "const version=" +
    JSON.stringify(version) +
    ";\nconst files=" +
    JSON.stringify(urls) +
    ";\n" +
    runtime,
);
console.log("Generated offline cache for", urls.length, "site resources");
