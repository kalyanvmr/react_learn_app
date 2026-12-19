import { scenarios } from "./senior.js";
import { all } from "./course.js";
import { interview } from "./interviews.js";
import { tasks, labNotes, components } from "./coding.js";

const concepts = all.flatMap(({ id, q, code }) => {
  const { answer, follow, reply } = interview[id];
  return [
    { id, q, code, a: answer, kind: "Concept", key: "ask-" + id },
    { id, q: follow, a: reply, kind: "Follow-up", key: "deep-" + id },
  ];
});
const programs = tasks.map((task, i) => {
  const [id, a] = labNotes[i];
  const [name, q, args, answer] = task;
  return {
    id,
    q: name + " — " + q,
    a,
    kind: "Coding",
    task,
    code: "function solve(" + args + ") {\n  return " + answer + "\n}",
    key: "solve-" + name,
  };
});
export const questions = [
  ...concepts,
  ...scenarios,
  ...components,
  ...programs,
].map((item) => ({ ...item, lesson: all.find((l) => l.id === item.id) }));
