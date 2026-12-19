import { storage } from "./storage";
import Sprint from "./Sprint";
import React, { useState, useEffect, lazy, Suspense } from "react";
import {
  MessagesSquare,
  ArrowRight,
  ChevronDown,
  Check,
  Shuffle,
  Clock3,
  Mic,
  CodeXml,
  RotateCcw,
  Search,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  Trophy,
  BookOpen,
} from "lucide-react";
import { groups, all } from "./course";
import { interview } from "./interviews";
import { questions } from "./bank";
import "./practice.css";
const Playground = lazy(() => import("./Playground"));
const ratings = () =>
  JSON.parse(storage.getItem("interview-ratings") ?? "{}");
const countReady = (r) => questions.filter((q) => r[q.key] === "Ready").length;

export function Invite({ go }) {
  const ready = countReady(ratings());
  return (
    <button className="invite" onClick={go}>
      <span className="mini">
        <MessagesSquare size={22} />
      </span>
      <div className="grow">
        Interview Q&amp;A
        <small>
          {questions.length} questions ·{" "}
          {questions.filter((q) => q.code && q.kind !== "Concept").length}{" "}
          coding challenges
        </small>
      </div>
      <span className="score">
        <Trophy size={16} />
        {ready} ready
      </span>
      <ArrowRight size={18} />
    </button>
  );
}

export function Challenge({ l, rehearse }) {
  const { token, follow, reply } = interview[l.id];
  const [mode, M] = useState("Try it"),
    [guess, G] = useState(""),
    [hint, H] = useState(false);
  const start = l.code.indexOf(token);
  const ok = guess.trim() === token;
  return (
    <section className="challenge">
      <div className="switcher">
        {["Try it", "Example", "Follow-up"].map((x) => (
          <button key={x} aria-pressed={mode === x} onClick={() => M(x)}>
            {x}
          </button>
        ))}
      </div>
      {mode === "Example" ? (
        <pre>{l.code}</pre>
      ) : mode === "Follow-up" ? (
        <>
          <h3>{follow}</h3>
          <details>
            <summary>Compare your answer</summary>
            <p>{reply}</p>
          </details>
        </>
      ) : (
        <>
          <p>
            Complete the missing part of this {l.g === 10 ? "plan" : "example"}.
            Match the original wording.
          </p>
          <pre>
            {l.code.slice(0, start)}
            <mark>{ok ? token : " ____ "}</mark>
            {l.code.slice(start + token.length)}
          </pre>
          <div className="guess">
            <input
              aria-label="Missing part"
              autoComplete="off"
              placeholder="Fill in the blank"
              value={guess}
              onChange={(e) => G(e.target.value)}
            />
            <button className="soft" onClick={() => H(!hint)}>
              <Lightbulb size={16} /> Hint
            </button>
          </div>
          <div aria-live="polite" className="feedback">
            {ok ? (
              <span className="ready">
                <Check size={16} />
                Exactly right! Now explain why.
              </span>
            ) : hint ? (
              "Starts with “" +
              token.slice(0, Math.ceil(token.length / 3)) +
              "” · " +
              token.length +
              " characters"
            ) : guess ? (
              "Keep trying or check Example for the original."
            ) : (
              ""
            )}
          </div>
        </>
      )}
      <button className="link" onClick={rehearse}>
        Practice this topic in Interview Q&amp;A <ArrowRight size={16} />
      </button>
    </section>
  );
}
function Timer() {
  const [secs, S] = useState(90),
    [end, E] = useState(null);
  useEffect(() => {
    if (!end) return;
    const id = setInterval(() => {
      let n = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      S(n);
      if (n === 0) E(null);
    }, 250);
    return () => clearInterval(id);
  }, [end]);
  return (
    <button
      className="clock"
      onClick={() => {
        S(90);
        E(end ? null : Date.now() + 90000);
      }}
    >
      <Clock3 size={16} />
      {end ? secs + "s · Reset" : secs ? "90s rehearsal" : "Time’s up · Retry"}
    </button>
  );
}
function Card({ item, rate, status, Editor, study }) {
  const [show, R] = useState(false);
  const key = "voice-" + item.key;
  const [draft, N] = useState(() => storage.getItem(key) ?? "");
  return (
    <div className="rehearse">
      {item.task ? (
        <Editor embedded task={item.task} />
      ) : item.kind === "React coding" ? (
        <Suspense fallback={<p>Loading editor…</p>}>
          <Playground item={item} />
        </Suspense>
      ) : (
        <>
          <div className="between">
            <span className="caption">
              <Mic size={16} /> Say it out loud
            </span>
            <Timer />
          </div>
          <textarea
            aria-label="Rehearsal notes"
            placeholder="Explain the idea, give an example and mention a trade-off. Your notes save here."
            value={draft}
            onChange={(e) => {
              N(e.target.value);
              storage.setItem(key, e.target.value);
            }}
          />
        </>
      )}
      <button className="primary" onClick={() => R(!show)}>
        {show ? "Hide answer" : "Reveal answer"}
        <ChevronDown size={16} />
      </button>
      {show && (
        <div className="model">
          <label>How I’d answer</label>
          <p>{item.a}</p>
          <button className="link" onClick={() => study(item.lesson)}>
            <BookOpen size={16} /> Study {item.lesson.name}
          </button>
          {item.task && <pre>{item.code}</pre>}
          {item.id === "7-4" && (
            <small>Substitute a real example from your work.</small>
          )}
          {item.code && !item.task && <pre>{item.code}</pre>}
          <div className="filters">
            {["Review", "Ready"].map((v, i) => (
              <button
                key={v}
                className={status === v ? "primary" : "soft"}
                onClick={() => rate(v)}
              >
                {i ? <Check size={16} /> : <RotateCcw size={16} />}
                {i ? "Got it" : "Review again"}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
export function Bank({ initial, Editor, study }) {
  const [sprint, run] = useState(false);
  const [module, M] = useState(all.find((l) => l.id === initial)?.g ?? -1),
    [topic, T] = useState(initial ?? ""),
    [term, S] = useState(""),
    [type, Y] = useState("All"),
    [rating, F] = useState("Any status"),
    [scores, A] = useState(ratings),
    [page, P] = useState(0),
    [open, O] = useState(initial ? "ask-" + initial : null);
  const types = [
    "All",
    "Concept",
    "Follow-up",
    "Senior",
    "Coding",
    "React coding",
  ];
  const matches = questions.filter(
    (q) =>
      (module < 0 || module === q.lesson.g) &&
      (!topic || topic === q.id) &&
      (type === "All" || type === q.kind) &&
      (rating === "Any status" || (scores[q.key] ?? "New") === rating) &&
      [q.q, q.a, q.code, q.lesson.name, groups[q.lesson.g].title]
        .join(" ")
        .toLowerCase()
        .includes(term.trim().toLowerCase()),
  );
  const size = 10;
  const last = Math.max(0, Math.ceil(matches.length / size) - 1);
  const index = Math.min(last, page);
  function reset() {
    P(0);
    O(null);
  }
  function clear() {
    M(-1);
    T("");
    S("");
    Y("All");
    F("Any status");
    reset();
  }
  function surprise() {
    const pool = matches.filter((q) => q.key !== open);
    const pick = pool[Math.floor(Math.random() * pool.length)] ?? matches[0];
    P(Math.floor(matches.indexOf(pick) / size));
    O(pick.key);
    requestAnimationFrame(() =>
      document
        .querySelector(".qa.expanded")
        ?.scrollIntoView({ block: "start", behavior: "smooth" }),
    );
  }
  if (sprint)
    return (
      <Sprint
        pool={Array.from(new Set(matches.map((q) => q.lesson)))}
        close={() => run(false)}
      />
    );
  return (
    <div className="bank">
      <p>
        Rehearse in your own words, compare answers and revisit tricky
        questions.
      </p>
      <div className="arena">
        <div>
          <label>
            <Trophy size={15} /> Interview practice
          </label>
          <h2>
            {countReady(scores)} <span>/ {questions.length} ready</span>
          </h2>
          <progress max={questions.length} value={countReady(scores)} />
        </div>
        <div className="flex arenaButtons">
          <button
            disabled={!matches.length}
            className="soft"
            onClick={() => run(true)}
          >
            Recall sprint
          </button>
          <button
            className="primary"
            disabled={!matches.length}
            onClick={surprise}
          >
            <Shuffle size={17} /> Surprise me
          </button>
        </div>
      </div>
      <div className="tools">
        <div className="search">
          <Search size={17} />
          <input
            aria-label="Search Q&A"
            type="search"
            placeholder="Search questions, answers or code"
            value={term}
            onChange={(e) => {
              S(e.target.value);
              reset();
            }}
          />
        </div>
        <select
          aria-label="Module"
          value={module}
          onChange={(e) => {
            M(+e.target.value);
            T("");
            reset();
          }}
        >
          <option value={-1}>All modules</option>
          {groups.map((g, i) => (
            <option value={i} key={i}>
              {g.title}
            </option>
          ))}
        </select>
        <select
          aria-label="Topic"
          value={topic}
          onChange={(e) => {
            T(e.target.value);
            reset();
          }}
        >
          <option value="">All topics</option>
          {(groups[module]?.items ?? all).map((l) => (
            <option value={l.id} key={l.id}>
              {l.name}
            </option>
          ))}
        </select>
        <select
          aria-label="Confidence"
          value={rating}
          onChange={(e) => {
            F(e.target.value);
            reset();
          }}
        >
          {["Any status", "New", "Review", "Ready"].map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </div>
      <div className="filters">
        {types.map((v) => (
          <button
            key={v}
            className={type === v ? "primary" : "soft"}
            onClick={() => {
              Y(v);
              reset();
            }}
          >
            {v}
          </button>
        ))}
      </div>
      <div className="between qaCount">
        <strong>{matches.length} results</strong>
        <button className="link" onClick={clear}>
          Clear filters
        </button>
      </div>
      {!matches.length && (
        <p>No matches. Try a different topic or clear the filters.</p>
      )}
      {matches.slice(index * size, (index + 1) * size).map((item) => {
        const active = item.key === open;
        return (
          <section
            className={"panel qa " + (active ? "expanded" : "")}
            key={item.key}
          >
            <button
              className="qaHead"
              aria-expanded={active}
              onClick={() => O(active ? null : item.key)}
            >
              <span
                className={
                  "mini " +
                  (["Coding", "React coding"].includes(item.kind)
                    ? "m1"
                    : item.kind === "Follow-up"
                      ? "m2"
                      : "")
                }
              >
                {["Coding", "React coding"].includes(item.kind) ? (
                  <CodeXml />
                ) : item.kind === "Follow-up" ? (
                  <Mic />
                ) : (
                  <BookOpen />
                )}
              </span>
              <div className="grow">
                <small>
                  {item.kind} · {item.lesson.name}{" "}
                  {scores[item.key] && " · " + scores[item.key]}
                </small>
                {item.q}
              </div>
              <ChevronDown size={18} />
            </button>
            {active && (
              <Card
                study={study}
                item={item}
                Editor={Editor}
                status={scores[item.key]}
                rate={(v) => {
                  const next = { ...scores, [item.key]: v };
                  A(next);
                  storage.setItem(
                    "interview-ratings",
                    JSON.stringify(next),
                  );
                }}
              />
            )}
          </section>
        );
      })}
      {last > 0 && (
        <div className="between paging">
          <button
            disabled={!index}
            onClick={() => {
              P(index - 1);
              O(null);
              window.scrollTo(0, 0);
            }}
          >
            <ChevronLeft /> Previous
          </button>
          {index + 1} / {last + 1}
          <button
            disabled={index === last}
            onClick={() => {
              P(index + 1);
              O(null);
              window.scrollTo(0, 0);
            }}
          >
            Next <ChevronRight />
          </button>
        </div>
      )}
    </div>
  );
}
