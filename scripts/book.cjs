// Convert the original MIT exercise book into a portable offline reader.

const fs = require("node:fs"),
  path = require("node:path").posix;
const md = require("markdown-it")({ html: false });
const dir = "vendor/React-interview-prep/";
const text = (file) => fs.readFileSync(dir + file, "utf8");
const names = [
  "Orientation",
  "Basics",
  "Hooks",
  "Intermediate",
  "Advanced",
  "Interview rounds",
  "React exercises",
  "JavaScript exercises",
];
const source =
  "https://github.com/interview-prep-hub/React-interview-prep/blob/a7c66fe31ce8fca7378c9253cd95d5c135981969/";
const pages = [{ file: "README.md", title: "Course roadmap", group: 0 }];
const docs = fs
  .readdirSync(dir, { recursive: true })
  .filter((f) => /^0[0-5]-.*\.md$/.test(f))
  .sort();
for (const file of [
  ...docs,
  ...["react", "js"].flatMap((category) =>
    fs
      .readdirSync(dir + "practice-app/exercises/" + category)
      .sort()
      .map(
        (f) => "practice-app/exercises/" + category + "/" + f + "/README.md",
      ),
  ),
]) {
  const title = text(file).match(/^#\s+(.+)$/m)?.[1] ?? file;
  const group = file.startsWith("practice-app")
    ? file.includes("/react/")
      ? 6
      : 7
    : +file[1];
  pages.push({
    file,
    title: title.replaceAll("**", "").replaceAll("\x60", ""),
    group,
  });
}
pages.push(
  { file: "practice-app/README.md", title: "VS Code setup", group: 0 },
  { file: "REMAINING.md", title: "Known limits", group: 0 },
);
const priority = (file) =>
  file.includes("/answers/") ? 2 : file.includes("/questions/") ? 1 : 0;
pages.sort((a, b) => a.group - b.group || priority(a.file) - priority(b.file));
const ids = new Map(pages.map((p, i) => [p.file, i]));
let base = "";
md.renderer.rules.link_open = (tokens, i, opts, env, self) => {
  const token = tokens[i],
    href = token.attrGet("href");
  if (!href.match(/^[a-z]+:/i)) {
    let target = path.normalize(
      path.join(path.dirname(base), href.split("#")[0]),
    );
    if (!href.split("#")[0]) target = base;
    if (ids.has(path.join(target, "README.md")))
      target = path.join(target, "README.md");
    if (ids.has(target)) token.attrSet("href", "#/library/" + ids.get(target));
    else token.attrSet("href", source + target);
  }
  if (!token.attrGet("href").startsWith("#")) {
    token.attrSet("target", "_blank");
    token.attrSet("rel", "noreferrer");
  }
  return self.renderToken(tokens, i, opts);
};
for (const page of pages) {
  const { file, group } = page;
  base = file;
  let intro = "";
  const alt = file.includes("/questions/")
    ? file.replace("/questions/", "/answers/")
    : file.includes("/answers/")
      ? file.replace("/answers/", "/questions/")
      : null;
  if (ids.has(alt))
    intro =
      '<a class="jump" href="#/library/' +
      ids.get(alt) +
      '">' +
      (file.includes("/questions/") ? "View answers" : "Back to questions") +
      " →</a>";
  page.html = intro + md.render(text(file));
  if (group >= 6) {
    const folder = path.dirname(file);
    const files = (path, tests = false) =>
      Object.fromEntries(
        fs
          .readdirSync(dir + path)
          .filter((f) => !f.endsWith(".md") && f.includes(".test.") === tests)
          .map((f) => [f, text(path + "/" + f)]),
      );
    page.starter = files(folder);
    page.solution = {
      ...page.starter,
      ...files(folder.replace("/exercises/", "/solutions/")),
    };
    page.tests = files(folder, true);
  }
}
module.exports = { names, pages };
