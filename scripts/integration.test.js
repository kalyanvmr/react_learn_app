import test from "node:test";
import assert from "node:assert/strict";
import { buildSync } from "esbuild";
import pack from "./content.cjs";
import { preview } from "../challenges/compile.js";
import { example, harness } from "../src/samples.js";
import { store } from "../src/trainer/store.js";
const { trainer, book, tricks } = pack();
test("Trainer has every lesson, quiz, test and solution offline", () => {
  const list = trainer.db["api/lessons.json"];
  assert.equal(list.length, 32);
  let tests = 0,
    quizzes = 0;
  for (const l of list) {
    const root = "api/lessons/" + l.id;
    const page = trainer.db[root + ".json"];
    tests += page.exercise.checks.length;
    quizzes += page.quiz.length;
    assert.ok(trainer.db[root + "/solution.json"].code);
  }
  assert.equal(tests, 162);
  assert.equal(quizzes, 128);
  assert.doesNotMatch(trainer.frame, /<script src=/);
});
test("The book links both ways between rounds and answers", () => {
  assert.equal(book.pages.length, 129);
  const pairs = book.pages.filter((p) => p.file.includes("/questions/"));
  assert.equal(pairs.length, 10);
  for (const page of pairs) {
    const answer =
      book.pages[+page.html.match(/class="jump" href="#\/library\/(\d+)/)[1]];
    assert.equal(answer.file, page.file.replace("/questions/", "/answers/"));
    assert.ok(
      answer.html.includes(
        'class="jump" href="#/library/' + book.pages.indexOf(page) + '"',
      ),
    );
  }
  for (const p of book.pages)
    for (const [, i] of p.html.matchAll(/href="#\/library\/(\d+)"/g))
      assert.ok(book.pages[+i]);
});
test("Compile all 57 book workspaces, including both starter and solution", () => {
  const items = book.pages.filter((p) => p.starter);
  assert.equal(items.length, 57);
  assert.equal(
    items.reduce((n, item) => n + Object.keys(item.tests).length, 0),
    71,
  );
  for (const p of items) {
    const js = p.group === 7;
    for (const files of [p.starter, p.solution]) {
      const source = js
        ? {
            ...files,
            "example.js": example(parseInt(p.title) - 1),
            "__runner.jsx": harness,
          }
        : files;
      const entry = js ? "__runner.jsx" : "App.jsx";
      assert.ok(source[entry]);
      const html = preview(source, entry, { base: "", frame: "", runtime: "" });
      assert.match(html, /mount\(component\)/);
    }
  }
});
test("Complete set of runnable React Tricks prompts and explanations", () => {
  assert.equal(new Set(tricks.drills.map((q) => q.id)).size, 30);
  assert.equal(new Set(tricks.drills.map((q) => q.name)).size, 9);
  for (const q of tricks.drills)
    assert.ok(q.body && q.prompt && q.program && q.source);
});
test("All mock questions have a rubric and a stable ID", async () => {
  const js = buildSync({
    entryPoints: ["vendor/study-guides/react-interview/src/data/index.ts"],
    bundle: true,
    format: "esm",
    write: false,
  }).outputFiles[0].text;
  const { QUESTIONS, QUESTIONS_BY_ID } = await import(
    "data:text/javascript;base64," + Buffer.from(js).toString("base64")
  );
  assert.equal(QUESTIONS_BY_ID.size, 205);
  assert.equal(QUESTIONS.length, 205);
  assert.equal(QUESTIONS.filter((q) => q.level === "senior").length, 59);
  assert.ok(QUESTIONS.every((q) => q.prompt && q.keyPoints.length));
});
test("Bookmarks, drafts and one-time XP survive a progress backup", () => {
  store.init(trainer.db["api/lessons.json"]);
  store.bookmark("lab/demo");
  store.complete(["lab/demo"], 50, true);
  store.complete(["lab/demo"], 50, true);
  store.complete(["lab/demo"], 50, true);
  store.saveDraft("lab/demo", "sample");
  assert.equal(store.get().xp, 50);
  const saved = store.export();
  store.reset();
  store.import(saved);
  assert.equal(store.get().xp, 50);
  assert.ok(store.get().saved["lab/demo"]);
  assert.equal(store.loadDraft("lab/demo"), "sample");
  assert.throws(() => store.import('{"xp":25}'));
});

test("Offline project links use the cached shell without intercepting sibling sites", async () => {
  const { readFileSync } = await import("node:fs");
  const { runInNewContext } = await import("node:vm");
  const scope = "https://example.test/react_learn_app/";
  const listeners = {};
  const context = {
    self: {
      registration: { scope },
      addEventListener: (event, cb) => (listeners[event] = cb),
    },
    caches: { open: async () => ({ match: (key) => key }) },
    URL,
    files: ["index.html", "assets/app.js"],
    version: "test",
  };
  runInNewContext(readFileSync("scripts/service-worker.js", "utf8"), context);
  function request(url, mode = "navigate") {
    let response = null;
    listeners.fetch({
      request: { method: "GET", url, mode },
      respondWith(p) {
        response = p;
      },
    });
    return response;
  }
  for (const path of [
    "",
    "#/l/jsx/challenge",
    "?mobile=1#/settings",
    "index.html#/mock",
  ]) {
    assert.equal(await request(scope + path), scope + "index.html");
  }
  assert.equal(
    await request(scope + "assets/app.js", "cors"),
    scope + "assets/app.js",
  );
  assert.equal(request("https://example.test/other/"), null);
  assert.equal(request(scope + "other.html"), null);
});

test("Every Learning path topic has a Telugu video, timed transcript and interview set", async () => {
  const { readFileSync, readdirSync } = await import("node:fs");
  const root = "src/mentoring/";
  const stories = JSON.parse(readFileSync(root + "telugu.json", "utf8"));
  const interviews = JSON.parse(readFileSync(root + "interviews.json", "utf8"));
  const ids = trainer.db["api/lessons.json"].map(({ id }) => id).sort();
  assert.deepEqual(Object.keys(stories).sort(), ids);
  assert.deepEqual(Object.keys(interviews).sort(), ids);
  assert.deepEqual(
    readdirSync(root + "videos")
      .filter((f) => f.endsWith(".mp4"))
      .sort(),
    ids.map((id) => id + ".mp4").sort(),
  );
  const questions = new Set();
  for (const id of ids) {
    const clip = readFileSync(root + "videos/" + id + ".mp4");
    assert.equal(clip.toString("ascii", 4, 8), "ftyp", id);
    const { title, duration, steps } = stories[id];
    assert.ok(title && duration > 0);
    assert.equal(steps.length, 4);
    assert.equal(steps[0].start, 0);
    for (const [i, step] of steps.entries()) {
      const end = steps[i + 1]?.start ?? duration;
      assert.ok(step.label && step.code.length && step.cues.length);
      let prev = step.start;
      for (const cue of step.cues) {
        assert.ok(cue.start >= prev && cue.start < end, id);
        assert.match(cue.text, /\p{Script=Telugu}/u);
        prev = cue.start;
      }
    }
    assert.equal(interviews[id].length, 4);
    for (const [prompt, answer] of interviews[id]) {
      assert.ok(prompt.trim() && answer.trim() && !questions.has(prompt), id);
      questions.add(prompt);
    }
  }
});

test("Offline video seeking serves the requested bytes of the cached MP4", async () => {
  const { readFileSync } = await import("node:fs");
  const { runInNewContext } = await import("node:vm");
  const scope = "https://example.test/reactready/";
  let handle;
  runInNewContext(readFileSync("scripts/service-worker.js", "utf8"), {
    self: {
      registration: { scope },
      addEventListener: (event, cb) => {
        if (event === "fetch") handle = cb;
      },
    },
    caches: { open: async () => ({ match: () => new Response("0123456789") }) },
    URL,
    Response,
    files: ["assets/lesson.mp4"],
    version: "test",
  });
  for (const [range, status, expected, body] of [
    ["bytes=2-5", 206, "bytes 2-5/10", "2345"],
    ["bytes=7-", 206, "bytes 7-9/10", "789"],
    ["bytes=-2", 206, "bytes 8-9/10", "89"],
    ["bytes=9-20", 206, "bytes 9-9/10", "9"],
    ["bytes=10-", 416, "bytes */10", ""],
    ["bytes=6-1", 416, "bytes */10", ""],
    ["bytes=0-1,3-4", 200, null, "0123456789"],
  ]) {
    const response = await new Promise((resolve) =>
      handle({
        request: new Request(scope + "assets/lesson.mp4", {
          headers: { Range: range },
        }),
        respondWith: resolve,
      }),
    );
    assert.equal(response.status, status);
    assert.equal(response.headers.get("Content-Range"), expected);
    assert.equal(await response.text(), body);
  }
});
