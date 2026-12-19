import { createRequire } from "node:module";
const pack = createRequire(import.meta.url)("./scripts/content.cjs");
const themed = createRequire(import.meta.url)("./scripts/theme.cjs");
import { buildSync } from "esbuild";
// Bundle the preview runtime separately so it needs no network or parent DOM access.
let content;
export default {
  base: "./",
  oxc: { jsx: { runtime: "automatic" } },
  plugins: [
    {
      name: "react-practice-runtime",
      resolveId(id) {
        if (
          id === "virtual:themes.css" ||
          id === "virtual:ready" ||
          id === "virtual:preview"
        )
          return "\0" + id;
      },
      load(id) {
        if (id === "\0virtual:themes.css") return themed();
        if (id === "\0virtual:ready") {
          content ??= pack();
          return (
            "export default JSON.parse(" +
            JSON.stringify(JSON.stringify(content)) +
            ")"
          );
        }
        if (id !== "\0virtual:preview") return;
        const runtime = buildSync({
          stdin: {
            contents:
              'import React from "react"; import {createRoot} from "react-dom/client"; import * as ReactDOM from "react-dom"; window.ReactDOM={...ReactDOM,createRoot};window.React=React; window.mount=Component=>createRoot(document.querySelector("#app")).render(React.createElement(Component))',
            resolveDir: process.cwd(),
          },
          define: { "process.env.NODE_ENV": '"production"' },
          bundle: true,
          minify: true,
          write: false,
        }).outputFiles[0].text;
        return "export default " + JSON.stringify(runtime);
      },
    },
  ],
};
