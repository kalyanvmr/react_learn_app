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

import { questions } from "./bank.js";
import { interview } from "./interviews.js";
import { tasks, components } from "./coding.js";
import { transform } from "sucrase";

test("each lesson has a working blank, a spoken answer and a follow-up", () => {
  assert.equal(Object.keys(interview).length, all.length);
  for (const lesson of all) {
    const { token, answer, follow, reply } = interview[lesson.id];
    assert.ok(token && lesson.code.includes(token), lesson.name);
    assert.ok(
      answer.length > 70 && reply.length > 70 && follow.endsWith("?"),
      lesson.name,
    );
  }
});
test("every bank entry has a unique key, lesson and model answer", () => {
  assert.equal(new Set(questions.map((q) => q.key)).size, questions.length);
  for (const item of questions)
    assert.ok(item.lesson && item.q && item.a, item.key);
  assert.equal(
    questions.filter((q) => q.kind === "Coding").length,
    tasks.length,
  );
});
test("all playground answers transpile as JSX or TSX", () => {
  for (const item of components)
    assert.match(
      transform(item.code, {
        transforms: ["jsx", "typescript"],
        production: true,
      }).code,
      /function App/,
    );
});
