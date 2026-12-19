import { buildSync } from "esbuild";
// Bundle the preview runtime separately so it needs no network or parent DOM access.
export default {
  plugins: [
    {
      name: "react-practice-runtime",
      resolveId(id) {
        if (id === "virtual:preview") return "\0" + id;
      },
      load(id) {
        if (id !== "\0virtual:preview") return;
        const runtime = buildSync({
          stdin: {
            contents:
              'import React from "react"; import {createRoot} from "react-dom/client"; window.React=React; window.mount=Component=>createRoot(document.querySelector("#app")).render(React.createElement(Component))',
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
