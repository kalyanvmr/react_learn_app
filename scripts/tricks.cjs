// Portable prediction drill using react-tricks' original TSX examples and MDX text.
const fs = require("node:fs"),
  path = require("node:path");
const md = require("markdown-it")({ html: false });
const esbuild = require("esbuild");
const dir = "vendor/react-tricks/src/lessons";
const read = (p) => fs.readFileSync(p, "utf8");
const text = (p, entry) => read(path.join(dir, p, entry));
function meta(src) {
  const front = src.split("---\n")[1];
  const attr = (name) =>
    front
      .split("\n")
      .find((t) => t.startsWith(name + ": "))
      ?.slice(name.length + 2)
      .replace(/^'|'$/g, "")
      .replaceAll("''", "'");
  return {
    title: attr("title"),
    prompt: attr("prompt"),
    order: +attr("order"),
    content: md.render(src.slice(8 + front.length)),
  };
}
const lessons = fs
  .readdirSync(dir)
  .map((id) => ({ id, ...meta(text(id, "index.mdx")) }))
  .sort((a, b) => a.order - b.order);
const runtime = esbuild.buildSync({
  stdin: {
    contents:
      'window.modules={react:require("react"),"react/jsx-runtime":require("react/jsx-runtime")};window.root=require("react-dom/client").createRoot(document.getElementById("root"));',
    resolveDir: process.cwd(),
  },
  bundle: true,
  write: false,
  minify: true,
  define: { "process.env.NODE_ENV": '"production"' },
}).outputFiles[0].text;
const drills = [];
for (const lesson of lessons) {
  for (const filename of fs
    .readdirSync(dir + "/" + lesson.id)
    .filter((f) => /^App\d+\.mdx$/.test(f))
    .sort()) {
    const component = filename.slice(0, -4);
    const tsx = component + ".tsx";
    const q = meta(text(lesson.id, filename));
    const program = esbuild.buildSync({
      entryPoints: [dir + "/" + lesson.id + "/" + tsx],
      external: ["react", "react/jsx-runtime"],
      alias: { "@": path.resolve("vendor/react-tricks/src") },
      bundle: true,
      format: "cjs",
      jsx: "automatic",
      write: false,
      minify: true,
    }).outputFiles[0].text;
    drills.push({
      name: lesson.title,
      id: lesson.id + "/" + tsx,
      component,
      title: q.title,
      prompt: md.renderInline(q.prompt),
      body: q.content,
      source: text(lesson.id, tsx),
      program,
    });
  }
}
if (drills.length !== 30) throw Error("Unexpected question count");
module.exports = { drills, runtime };
