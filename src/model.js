import data from "virtual:ready";
import { questions as practice } from "../bank";
import { groups } from "../course";
import catalog from "../challenges/catalog.json";
import { QUESTIONS } from "../vendor/study-guides/react-interview/src/data/index.ts";
import { store } from "./trainer/store.js";
import { initLang, t } from "./trainer/i18n.js";
import { toast, confetti } from "./trainer/util.js";
export const { trainer, book, tricks } = data;
export const lessons = trainer.db["api/lessons.json"];
export const meta = trainer.db["api/meta.json"];
export const categories = meta.categories;
export const storeContext = {
  lessons,
  meta,
  categories,
  byId: new Map(lessons.map((l) => [l.id, l])),
  catById: new Map(categories.map((c) => [c.id, c])),
};
initLang();
store.init(lessons);
store.subscribe((_, change) => {
  if (!change) return;
  if (change.xp > 0)
    toast("+" + change.xp + " XP", {
      iconName: "star",
      tone: "amber",
      timeout: 1900,
    });
  for (const b of change.badges)
    toast(t("badges." + b.id)[0], { iconName: b.icon, tone: b.tone });
  if (change.levelUp) {
    toast("Level " + change.levelUp + " unlocked!", {
      iconName: "trophy",
      tone: "amber",
    });
    confetti();
  }
});
const plain = (text) => text.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
export const course = lessons.map((l, i) => ({
  path: "l/" + l.id,
  title: l.name.en,
  group: l.category,
  desc: l.tagline.en,
  kind: "Lesson",
  number: i + 1,
  l,
}));
export const pages = book.pages.map((p, i) => ({
  ...p,
  path: "library/" + i,
  groupName: book.names[p.group],
  kind: p.group === 5 ? "Interview round" : "Study guide",
  number: i + 1,
}));
export const guides = pages.filter((p) => p.group < 6);
export const labs = [
  ...pages
    .filter((p) => p.group >= 6)
    .map((p) => ({
      ...p,
      path:
        "lab/" +
        p.file.split("exercises/")[1].split("/README")[0].replace("/", "-"),
      kind: "Code lab",
      guide: p.path,
      groupName: p.group === 6 ? "React" : "JavaScript",
      title: p.title.replace(/^\d+ - /, ""),
    })),
  ...catalog.map((c) => ({
    ...c,
    path: "lab/bonus-" + c.id,
    kind: "Code lab",
    groupName: "Classic",
    desc: c.task,
  })),
];
export const predictions = tricks.drills.map((d, i) => ({
  ...d,
  path: "tricks/" + i,
  number: i + 1,
  kind: "Prediction",
  groupName: d.name,
  desc: plain(d.prompt),
}));
export const questions = QUESTIONS.map((q, i) => ({
  ...q,
  path: "questions/" + q.id,
  title: q.prompt,
  number: i + 1,
  groupName: q.category.replaceAll("-", " "),
  kind: "Question",
  desc: q.level + " · " + q.type,
}));
export const answers = practice.map((q, i) => ({
  ...q,
  title: q.q,
  desc: q.a,
  path: "answers/" + i,
  kind: "Question",
  type: q.kind,
  groupName: groups[q.lesson.g].title,
  number: i + 1,
}));
export const all = [
  ...course,
  ...guides,
  ...labs,
  ...predictions,
  ...questions,
  ...answers,
];
export const paths = new Map([...all, ...pages].map((i) => [i.path, i]));
export const done = (item) =>
  item.l ? store.isLearned(item.l.id) : Boolean(store.get().done[item.path]);
export const count = (items) => items.filter(done).length;
export const pct = (items) =>
  items.length ? Math.round((count(items) * 100) / items.length) : 0;
export const saved = () =>
  Object.keys(store.get().saved)
    .sort((a, b) => store.get().saved[b] - store.get().saved[a])
    .map((p) => paths.get(p))
    .filter(Boolean);
export const recent = () =>
  store
    .get()
    .recent.map((p) => paths.get(p))
    .filter(Boolean);
export const go = (path) => {
  location.hash = "/" + path;
};
export const random = (list) => list[Math.floor(Math.random() * list.length)];
export const points = (item) =>
  item.kind === "Code lab" ? 50 : item.kind === "Prediction" ? 25 : 10;
export const recordAnswers = (ids) =>
  store.complete(
    ids
      .filter((id) => paths.has("questions/" + id))
      .map((id) => "questions/" + id),
  );
export function matches(list, term) {
  const words = term.toLowerCase().trim().split(/\s+/);
  if (!term.trim()) return list;
  const results = [];
  for (const item of list) {
    const title = item.title.toLowerCase();
    item.search ??= [
      item.kind,
      item.groupName,
      item.desc,
      item.group,
      item.l?.name.fa,
      item.l?.intent.en,
      item.concept,
      item.lesson?.name,
      item.keyPoints?.join(" "),
      item.html ? plain(item.html) : "",
      item.level,
      item.challenge,
      item.answer,
    ]
      .join(" ")
      .toLowerCase();
    if (words.every((w) => title.includes(w) || item.search.includes(w)))
      results.push({
        item,
        rank: words.reduce(
          (n, w) => n + (title.startsWith(w) ? 4 : title.includes(w) ? 2 : 0),
          0,
        ),
      });
  }
  return results.sort((a, b) => b.rank - a.rank).map((x) => x.item);
}
export function day(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}
export const streak = () =>
  [day(), day(-1)].includes(store.get().streak.last)
    ? store.get().streak.count
    : 0;
