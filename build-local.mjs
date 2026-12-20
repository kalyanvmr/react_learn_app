import { build } from "vite";
import { writeFileSync, mkdirSync } from "node:fs";
import { buildNotices } from "./scripts/notices.mjs";

// Keep the normal Vite build split for hosting. The ZIP edition has no fetches
// or external modules, including when a learner opens a lazy-loaded page.
const { output } = await build({
  base: "./",
  build: {
    write: false,
    assetsInlineLimit: () => true,
    cssCodeSplit: false,
    modulePreload: false,
    rolldownOptions: { output: { codeSplitting: false } },
  },
});
const chunks = output.filter((x) => x.type === "chunk");
const sheets = output.filter((x) => x.fileName.endsWith(".css"));
if (
  chunks.length !== 1 ||
  sheets.length !== 1 ||
  chunks[0].dynamicImports.length ||
  chunks[0].imports.length
)
  throw new Error("Unexpected external resources in standalone build");
const source = output.find((x) => x.fileName === "index.html").source;
const js = chunks[0].code.replace(/<\/script/gi, "<\\/script");
const styles = sheets[0].source.replace(/<\/style/gi, "<\\/style");
const notice = buildNotices(Object.keys(chunks[0].modules));
const html =
  source
    .replace(/<script[^>]*src="[^"]+"[^>]*><\/script>/, "")
    .replace(
      /<link[^>]+rel="stylesheet"[^>]*>/,
      () => "<style>" + styles + "</style>",
    )
    .replace(
      "</body>",
      () => '<script type="module">' + js + "</script></body>",
    ) +
  "\n<!--\n" +
  notice.replaceAll("-->", "-- >") +
  "\n-->";
if (
  /<script[^>]* src=|<link[^>]*href="(?!data:)/.test(
    html.slice(0, html.indexOf("<body")),
  ) ||
  !html.includes("<style>")
)
  throw new Error("Missing inline assets");
mkdirSync("dist", { recursive: true });
writeFileSync("dist/ReactReady.html", html);
writeFileSync("dist/Notices.txt", notice);
console.log("Created dist/ReactReady.html and dist/Notices.txt");
