// Build local data and sandbox runtimes for both the Vite and single-file editions.
const fs = require("node:fs");
const read = (file) => fs.readFileSync(file, "utf8");
const trainer = "vendor/react-trainer/";
const app = trainer + "public/";
const content = require("../vendor/react-trainer/server/content");
const { reactBundle } = require("../vendor/react-trainer/server/bundle");
const { collectTestNames } = require("../vendor/react-trainer/server/checks");
const { buildSprite } = require("../vendor/react-trainer/server/icons");
function packTrainer() {
  const library = content.loadLibrary();
  const errors = library.problems.filter((p) => p.errors.length);
  if (errors.length) throw Error(JSON.stringify(errors).slice(0, 500));
  const { categories, lessons } = library;
  const summaries = lessons.map(content.summarize);
  const icons = buildSprite([...categories, ...lessons].map((l) => l.icon).concat('circle-play', 'message-square-text', 'mic'));
  const bundle = reactBundle();
  const db = {
    "api/meta.json": {
      categories,
      lessonCount: lessons.length,
      questionCount: lessons.reduce((n, l) => n + l.quiz.length, 0),
      exerciseCount: lessons.filter((l) => l.exercise).length,
      testCount: summaries.reduce((n, s) => n + s.testCount, 0),
      react: bundle.version,
    },
    "api/lessons.json": summaries,
  };
  for (const l of lessons) {
    const payload = content.lessonPayload(l, library);
    payload.exercise.checks = collectTestNames(l.sources.tests);
    db["api/lessons/" + l.id + ".json"] = payload;
    db["api/lessons/" + l.id + "/solution.json"] = { code: l.sources.solution };
  }
  db["api/training.json"] = lessons.map((l) => ({
    lesson: content.summarize(l),
    quiz: l.quiz,
    scenarios: l.scenarios,
  }));
  const csp =
    "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; script-src 'unsafe-inline' blob:; style-src 'unsafe-inline'; img-src data: blob:; connect-src 'none'; form-action 'none'; base-uri 'none'\">";
  const frame = read(app + "sandbox.html")
    .replace("<head>", "<head>" + csp)
    .replace(
      /<link rel="stylesheet" href="([^"]+)">/g,
      (_, url) => "<style>" + read(app + url) + "</style>",
    )
    .replace(
      /<script src="([^"]+)"><\/script>/g,
      (_, url) =>
        "<script>" +
        (url === "vendor/react.js" ? bundle.code : read(app + url)).replace(
          /<\/script/gi,
          "<\\/script",
        ) +
        "\n</script>",
    );
  const vendor = [
    ...read(app + "index.html").matchAll(/<script src="([^"]+)" defer>/g),
  ].map(([, url]) =>
    read(
      url.startsWith("vendor/")
        ? url.replace("vendor/codemirror/", "node_modules/codemirror5/")
        : app + url,
    ),
  );
  vendor.push(read("node_modules/@babel/standalone/babel.min.js"));
  return { db, icons, frame, vendor };
}
module.exports = () => ({
  trainer: packTrainer(),
  book: require("./book.cjs"),
  tricks: require("./tricks.cjs"),
});
