import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { preview } from "./compile.js";
import { starter } from "./starter.js";

const root = fileURLToPath(new URL("./", import.meta.url));
const read = (file) => readFileSync(root + file, "utf8");
const items = JSON.parse(read("catalog.json"));
const context = {
  frame: read("frame.js"),
  base: read("base.css"),
  runtime: "",
};

test("Every source folder has one fully documented challenge", () => {
  const ids = new Set(items.map((item) => item.id));
  assert.equal(ids.size, 66);
  assert.equal(items.length, ids.size);
  assert.equal(items.filter((i) => i.interview).length, 34);
  assert.deepEqual(ids, new Set(readdirSync(root + "solutions")));
  for (const item of items) {
    for (const key of [
      "title",
      "task",
      "concept",
      "approach",
      "detail",
      "check",
      "question",
      "answer",
      "author",
      "entry",
    ])
      assert.ok(item[key]?.trim(), item.id + " " + key);
    assert.ok(["Easy", "Medium", "Hard"].includes(item.level));
  }
});

test("All 66 offline demos and all 66 starter workspaces compile", () => {
  for (const item of items) {
    const folder = "solutions/" + item.id + "/";
    const files = Object.fromEntries(
      readdirSync(root + folder, { recursive: true })
        .filter((name) => statSync(root + folder + name).isFile())
        .map((name) => [name, read(folder + name)]),
    );
    assert.ok(files[item.entry], item.id);
    if (item.dataset)
      assert.ok(files[item.dataset[1]], item.id + " sample dataset");
    for (const text of Object.values(files)) {
      assert.doesNotMatch(
        text,
        /\bfetch\s*\(|https?:\/\/(?!www.w3.org\/2000\/svg)|X-RapidAPI-Key/i,
        item.id,
      );
    }
    for (const [source, entry] of [
      [files, item.entry],
      [starter(item, files), "App.jsx"],
    ]) {
      const html = preview(source, entry, context);
      assert.ok(html.includes("mount(component)"), item.id);
      assert.ok(html.includes("default-src 'none'"));
    }
  }
});

test("Editor shows compile errors and preserves script and style boundaries", () => {
  assert.throws(
    () => preview({ "App.jsx": "const missing = (" }, "App.jsx", context),
    /App.jsx/,
  );
  const html = preview(
    {
      "App.jsx": 'export default () => <p>{"</script>"}</p>',
      "styles.css": "/*</style>*/",
    },
    "App.jsx",
    context,
  );
  assert.equal(html.match(/<\/script>/g).length, 3);
  assert.equal(html.match(/<\/style>/g).length, 1);
});
