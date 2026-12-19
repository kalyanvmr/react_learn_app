import test from "node:test";
import assert from "node:assert/strict";
import { groups, all, resources } from "./course.js";
test("every module supports five-question practice and project work", () => {
  assert.equal(groups.length, resources.length);
  groups.forEach((g, i) => {
    assert.ok(g.items.length >= 5 && g.project && resources[i][2]);
    g.items.forEach((lesson, j) => {
      assert.equal(lesson.g, i);
      assert.equal(lesson.i, j);
    });
  });
});
test("lesson content, answer options and saved progress IDs", () => {
  const ids = new Set(all.map((l) => l.id));
  assert.equal(ids.size, all.length);
  assert.equal([...ids].filter((id) => !id.startsWith("v2-")).length, 45);
  for (const l of all) {
    for (const key of [
      "name",
      "q",
      "lesson",
      "code",
      "test",
      "right",
      "b",
      "c",
      "why",
    ])
      assert.ok(l[key]?.trim(), l.name + " " + key);
    assert.equal(new Set([l.right, l.b, l.c]).size, 3);
  }
  assert.equal(all.find((l) => l.id === "1-5").right, "Pick<User, Fields>");
});
