import React, { useState as state, useEffect as effect } from "react";
import { createRoot } from "react-dom/client";
import {
  Layers3,
  LayoutDashboard,
  BookOpen,
  Target,
  Mic,
  Bookmark,
  Flame,
  ArrowRight,
  ChevronRight,
  Atom,
  Braces,
  Anchor,
  Globe,
  Gauge,
  ShieldCheck,
  Network,
  Brain,
  Copy,
  Check,
  ArrowLeft,
  Play,
  Clock,
  Search,
  Settings2,
  Menu,
  Terminal,
  FolderKanban,
  Hexagon,
  Workflow,
  FileText,
} from "lucide-react";
import "@fontsource-variable/inter";
import "./style.css";
import { groups, all, resources } from "./course";
import Stack from "./Stack";
const tabs = [
  "Overview",
  "Curriculum",
  "Practice",
  "Mock interviews",
  "Bookmarks",
  "Projects",
];
const modes = ["Quick quiz", "Flashcards", "Coding lab"];
const symbols = [
  "JS",
  "JS",
  "TS",
  "⚛",
  "⚛",
  "RX",
  "JS",
  "API",
  "⚛",
  "UI",
  "SD",
];
const icons = [
  null,
  Braces,
  null,
  Atom,
  Anchor,
  Workflow,
  Hexagon,
  Globe,
  Gauge,
  ShieldCheck,
  Network,
];
const colors = [
  "#ffe052",
  "#fff4c9",
  "#327ad7",
  "#daf4ff",
  "#dcecff",
  "#eee5ff",
  "#dff7e5",
  "#e4e9ff",
  "#e1f7f5",
  "#ffe5ed",
  "#efebff",
];
const num = (n) => String(n + 1).padStart(2, "0");
function Logo({ i }) {
  const Icon = icons[i];
  return (
    <span className={"logo l" + i} style={{ background: colors[i] }}>
      {Icon ? <Icon size={27} /> : symbols[i]}
    </span>
  );
}
const shuffle = (a) => {
  let b = [...a];
  for (let i = b.length - 1; i; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};
const date = (n = 0) => {
  let d = new Date();
  d.setDate(d.getDate() + n);
  return d.toDateString();
};
function App() {
  const [data, set] = state(
    () =>
      JSON.parse(localStorage.getItem("rr1")) || {
        done: [],
        saved: [],
        days: {},
        goal: 3,
      },
  );
  const [page, P] = state(0),
    [topic, T] = state(null),
    [mode, M] = state(-1),
    [search, S] = state(""),
    [group, G] = state(-1),
    [goal, H] = state(false);
  effect(() => {
    localStorage.setItem("rr1", JSON.stringify(data));
  }, [data]);
  const { done, saved, days } = data,
    has = (l) => done.includes(l.id),
    next = all.find((l) => !has(l)) || all[0];
  function go(p, m = -1) {
    P(p);
    T(null);
    S("");
    G(-1);
    M(m);
    H(false);
    window.scrollTo(0, 0);
  }
  function open(l) {
    T(l);
    window.scrollTo(0, 0);
  }
  function save(l) {
    set({
      ...data,
      saved: saved.includes(l.id)
        ? saved.filter((i) => i !== l.id)
        : [...saved, l.id],
    });
  }
  function finish(l) {
    if (!has(l))
      set({
        ...data,
        done: [...done, l.id],
        days: { ...days, [date()]: (days[date()] || 0) + 1 },
      });
  }
  const mark = (l) => (
    <button
      aria-label={saved.includes(l.id) ? "Remove bookmark" : "Bookmark"}
      onClick={() => save(l)}
    >
      <Bookmark fill={saved.includes(l.id) ? "#775bed" : "none"} />
    </button>
  );
  let streak = 0,
    today = days[date()] || 0;
  while (days[date((today ? 0 : -1) - streak)]) streak++;
  const [menu, setMenu] = state(false),
    [filter, F] = state(-1),
    [scope, D] = state(-1);
  const current = groups[next.g],
    percent = Math.floor((100 * done.length) / all.length);
  function navigate(p, m) {
    go(p, m);
    F(-1);
    D(-1);
    setMenu(false);
  }
  function modulePage(i) {
    navigate(1);
    G(i);
  }
  const nav = (p, I) => (
    <button className={page === p ? "active" : ""} onClick={() => navigate(p)}>
      <I />
      {tabs[p]}
      {p === 4 && saved.length > 0 ? <small>{saved.length}</small> : null}
    </button>
  );
  function path(g, i) {
    const count = g.items.filter(has).length;
    return (
      <button className="module" key={i} onClick={() => modulePage(i)}>
        <Logo i={i} />
        <div className="grow">
          <strong>{g.title}</strong>
          <small>
            {g.items.length} lessons <b>·</b> {g.level}
          </small>
        </div>
        <div className="meter">
          <span>
            {count}/{g.items.length}
          </span>
          <progress value={count} max={g.items.length} />
        </div>
        <ChevronRight size={17} />
      </button>
    );
  }
  const practice = (
    <div className="panel practice">
      {modes.map((m, i) => {
        const Icon = [Brain, Copy, Terminal][i];
        return (
          <button key={m} onClick={() => navigate(2, i)}>
            <span className={"mini m" + i}>
              <Icon size={20} />
            </span>
            <div className="grow">
              {m}
              <small>
                {
                  [
                    "5 questions",
                    "Active recall",
                    tasks.length + " challenges",
                  ][i]
                }
              </small>
            </div>
            <ChevronRight size={17} />
          </button>
        );
      })}
    </div>
  );
  const list = all.filter(
    (l) =>
      (page !== 4 || saved.includes(l.id)) &&
      (group < 0 || l.g === group) &&
      [l.name, l.lesson, l.q, groups[l.g].title]
        .join(" ")
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );
  const rows = (
    <div className="panel">
      {list.length ? (
        list.map((l) => (
          <div className="lessonRow" key={l.id}>
            <button className="grow" onClick={() => open(l)}>
              {has(l) ? <Check color="#169675" /> : <FileText />}
              <div>
                {l.name}
                <small>{groups[l.g].title}</small>
              </div>
            </button>
            {mark(l)}
          </div>
        ))
      ) : (
        <p className="pad">
          {search
            ? "No matching lessons."
            : "Bookmark a lesson to find it here."}
        </p>
      )}
    </div>
  );
  const project = (g, i) => (
    <article className="brief" key={i}>
      <div className="flex">
        <Logo i={i} />
        <h3>{g.title}</h3>
      </div>
      <p>{g.project}</p>
      <details>
        <summary>Plan & self-review</summary>
        {[
          "Write requirements and define edge cases",
          "Implement the feature and test failure paths",
          "Explain a design trade-off and demonstrate the result",
        ].map((s, j) => {
          const key = "project" + i + j;
          return (
            <label className="check" key={j}>
              <input
                type="checkbox"
                checked={!!data[key]}
                onChange={() => set({ ...data, [key]: !data[key] })}
              />
              {s}
            </label>
          );
        })}
      </details>
      <button className="link" onClick={() => modulePage(i)}>
        Study module <ArrowRight size={16} />
      </button>
    </article>
  );
  return (
    <>
      {menu && (
        <button
          className="overlay"
          aria-label="Close navigation"
          onClick={() => setMenu(false)}
        />
      )}
      <aside className={menu ? "visible" : ""}>
        <button className="brand" onClick={() => navigate(0)}>
          <span>
            <Layers3 size={23} />
          </span>
          ReactReady
        </button>
        <label>Workspace</label>
        {nav(0, LayoutDashboard)}
        {nav(1, BookOpen)}
        {nav(5, FolderKanban)}
        {nav(4, Bookmark)}
        <label>Practice</label>
        {modes.map((m, i) => {
          const I = [Brain, Copy, Terminal][i];
          return (
            <button
              className={page === 2 && mode === i ? "active" : ""}
              key={m}
              onClick={() => navigate(2, i)}
            >
              <I />
              {m}
            </button>
          );
        })}
        {nav(3, Mic)}
        <div className="spacer" />
        <div className="target">
          <label>
            <Target size={16} /> Interview target
          </label>
          <strong>
            Deloitte<span>.</span>
          </strong>
          <small>React Developer · 5 YOE</small>
        </div>
        <div className="profile">
          <span>KV</span>
          <div>
            Kalyan<small>{done.length * 20} XP earned</small>
          </div>
        </div>
      </aside>
      <div className="workspace">
        <header>
          <button
            className="mobile"
            aria-label="Menu"
            onClick={() => setMenu(true)}
          >
            <Menu />
          </button>
          <span className="crumb">
            Workspace <ChevronRight size={15} />
          </span>
          <strong>{modes[mode] || tabs[page]}</strong>
          <div className="spacer" />
          <div className="search">
            <Search size={17} />
            <input
              type="search"
              placeholder="Search lessons..."
              value={search}
              onChange={(e) => {
                const term = e.target.value;
                if (page !== 1 || topic) navigate(1);
                G(-1);
                S(term);
              }}
            />
          </div>
          <span className="streak">
            <Flame color="#f48237" fill="#ffad63" size={19} />
            {streak} day streak
          </span>
          <button aria-label="Bookmarks" onClick={() => navigate(4)}>
            <Bookmark size={20} />
          </button>
        </header>
        <main>
          {topic ? (
            <>
              <div className="between">
                <button onClick={() => T(null)}>
                  <ArrowLeft size={17} />
                  {tabs[page]}
                </button>
                {mark(topic)}
              </div>
              <Lesson
                key={topic.id}
                l={topic}
                done={has(topic)}
                complete={finish}
                advance={() => {
                  const n =
                    all.slice(all.indexOf(topic) + 1).find((l) => !has(l)) ??
                    all.find((l) => !has(l));
                  n ? open(n) : navigate(1);
                }}
              />
            </>
          ) : page === 0 ? (
            <>
              <h1>Welcome back, Kalyan</h1>
              <p className="subtitle">
                Your roadmap to a senior React developer interview.
              </p>
              <section className="hero">
                <Stack symbol={symbols[next.g]} />
                <div className="heroText">
                  <label>
                    <span />{" "}
                    {done.length === all.length
                      ? "Review"
                      : done.length
                        ? "Continue learning"
                        : "Start here"}{" "}
                    <em /> Module {num(next.g)} / {groups.length}
                  </label>
                  <h2>{current.title}</h2>
                  <div className="flex">
                    <BookOpen size={17} />
                    Lesson {next.i + 1} <b>·</b> {next.name}
                  </div>
                  <button className="primary" onClick={() => open(next)}>
                    {done.length === all.length
                      ? "Review lessons"
                      : done.length
                        ? "Continue learning"
                        : "Start learning"}{" "}
                    <ArrowRight size={18} />
                  </button>
                </div>
              </section>
              <div className="grid">
                <div>
                  <div className="between heading">
                    <h3>Learning path</h3>
                    <button className="link" onClick={() => navigate(1)}>
                      View all <ArrowRight size={15} />
                    </button>
                  </div>
                  <div className="panel">{groups.slice(0, 6).map(path)}</div>
                </div>
                <div>
                  <div className="heading between">
                    <h3>Your progress</h3>
                    <button aria-label="Daily goal" onClick={() => H(!goal)}>
                      <Settings2 size={18} />
                    </button>
                  </div>
                  <div className="panel pad">
                    {goal ? (
                      <>
                        <strong>Daily lesson goal</strong>
                        <div className="between choices">
                          {[1, 2, 3, 5, 10].map((n) => (
                            <button
                              className="soft"
                              key={n}
                              onClick={() => {
                                set({ ...data, goal: n });
                                H(false);
                              }}
                            >
                              {n}
                            </button>
                          ))}
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex">
                          <div
                            className="ring"
                            style={{ "--p": percent + "%" }}
                          >
                            <strong>{percent}%</strong>
                          </div>
                          <div>
                            <strong>
                              {done.length} of {all.length} lessons
                            </strong>
                            <small>Overall completion</small>
                          </div>
                        </div>
                        <div className="between daily">
                          <span>
                            <Target size={16} /> Daily goal
                          </span>
                          <strong>
                            {today} / {data.goal} lessons
                          </strong>
                        </div>
                        <progress value={today} max={data.goal} />
                      </>
                    )}
                  </div>
                  <h3 className="quick">Quick practice</h3>
                  {practice}
                </div>
              </div>
            </>
          ) : (
            <>
              {group >= 0 && (
                <button onClick={() => navigate(1)}>
                  <ArrowLeft /> All modules
                </button>
              )}
              <h1>{modes[mode] || groups[group]?.title || tabs[page]}</h1>
              {page === 5 ? (
                <>
                  <p>
                    Build these projects locally. Track your implementation,
                    testing and interview walkthrough.
                  </p>
                  {groups.map(project)}
                </>
              ) : page === 1 || page === 4 ? (
                <>
                  {page === 1 && group < 0 && !search ? (
                    <>
                      <p>
                        {groups.length} modules · {all.length} lessons ·{" "}
                        {done.length} completed
                      </p>
                      <div className="filters">
                        {[
                          "All",
                          "Beginner",
                          "Core",
                          "Intermediate",
                          "Advanced",
                          "Expert",
                        ].map((v, i) => (
                          <button
                            key={v}
                            className={filter === i - 1 ? "primary" : "soft"}
                            onClick={() => F(i - 1)}
                          >
                            {v}
                          </button>
                        ))}
                      </div>
                      <div className="panel">
                        {groups.map(
                          (g, i) =>
                            (filter < 0 ||
                              g.level ===
                                [
                                  "Beginner",
                                  "Core",
                                  "Intermediate",
                                  "Advanced",
                                  "Expert",
                                ][filter]) &&
                            path(g, i),
                        )}
                      </div>
                    </>
                  ) : (
                    <>
                      {rows}
                      {group >= 0 && project(groups[group], group)}
                    </>
                  )}
                </>
              ) : mode === 2 ? (
                <Lab />
              ) : (
                <>
                  <p>
                    {page === 3
                      ? "Five prompts, two minutes each. Rehearse aloud and assess your reasoning."
                      : "Choose a focus area or practice the full curriculum."}
                  </p>
                  <select
                    aria-label="Practice module"
                    value={scope}
                    onChange={(e) => D(+e.target.value)}
                  >
                    <option value={-1}>All modules</option>
                    {groups.map((g, i) => (
                      <option value={i} key={i}>
                        {g.title}
                      </option>
                    ))}
                  </select>
                  <Drill
                    key={mode + "-" + scope + "-" + page}
                    mode={page === 3 ? 3 : mode}
                    mark={mark}
                    scope={scope}
                  />
                </>
              )}
            </>
          )}
        </main>
      </div>
    </>
  );
}
function Question({ l, onAnswer }) {
  let [options] = state(() => shuffle([l.right, l.b, l.c])),
    [pick, A] = state("");
  return (
    <>
      <h3>{l.test}</h3>
      {options.map((a) => (
        <button
          key={a}
          className={
            "option " +
            (pick ? (a === l.right ? "good" : a === pick ? "bad" : "") : "")
          }
          disabled={!!pick}
          onClick={() => {
            A(a);
            onAnswer(a === l.right);
          }}
        >
          {a}
        </button>
      ))}
      {pick && (
        <p>
          <strong>
            {pick === l.right ? "Correct!" : "Review the green answer."}
          </strong>{" "}
          {l.why}
        </p>
      )}
    </>
  );
}
function Lesson({ l, done, complete, advance }) {
  const [reference, url, prompt] = resources[l.g];
  const key = "rr-note-" + l.id;
  const [note, setNote] = state(() => localStorage.getItem(key) ?? "");
  const [answered, A] = state(false),
    [attempt, B] = state(0);
  return (
    <article>
      <label>
        {groups[l.g].title} • {done ? "Completed" : "20 XP"}
      </label>
      <h1>{l.name}</h1>
      <h3>{l.q}</h3>
      <p>{l.lesson}</p>
      <label>Example</label>
      <pre>{l.code}</pre>
      <details>
        <summary>Senior interview follow-up</summary>
        <p>{prompt}</p>
        <textarea
          aria-label="Interview notes"
          placeholder="Draft your answer. Notes save in this browser."
          value={note}
          onChange={(e) => {
            setNote(e.target.value);
            localStorage.setItem(key, e.target.value);
          }}
        />
      </details>
      <details>
        <summary>Apply this in a project</summary>
        <p>{groups[l.g].project}</p>
        <a href={"https://" + url} target="_blank" rel="noreferrer">
          {reference} ↗
        </a>
      </details>
      <hr />
      <label>Knowledge check</label>
      <Question
        key={attempt}
        l={l}
        onAnswer={(ok) => {
          A(true);
          if (ok) complete(l);
        }}
      />
      {answered &&
        (done ? (
          <button className="dark" onClick={advance}>
            Next unfinished lesson <ArrowRight />
          </button>
        ) : (
          <button
            className="dark"
            onClick={() => {
              B(attempt + 1);
              A(false);
            }}
            id="retry"
          >
            Retry
          </button>
        ))}
    </article>
  );
}
function Drill({ mode, mark, scope }) {
  const mock = mode === 3,
    quiz = mode === 0;
  const pool = groups[scope]?.items ?? all;
  const deck = () =>
    mock && scope < 0
      ? [
          ...shuffle(all.filter((l) => l.g < 3)).slice(0, 2),
          ...shuffle(all.filter((l) => [3, 4, 5, 8].includes(l.g))).slice(0, 2),
          shuffle(all.filter((l) => [6, 7, 9, 10].includes(l.g)))[0],
        ]
      : shuffle(pool).slice(0, quiz || mock ? 5 : pool.length);
  const [list, L] = state(deck),
    [i, I] = state(0),
    [show, R] = state(false),
    [score, C] = state(0),
    [notes, N] = state(""),
    [time, U] = state(120),
    [missed, F] = state([]);
  const l = list[i];
  effect(() => {
    if (mock && l && !show) {
      let id = setInterval(() => U((v) => Math.max(0, v - 1)), 1000);
      return () => clearInterval(id);
    }
  }, [i, show]);
  function rate(ok) {
    if (ok) C((v) => v + 1);
    else F((v) => [...v, l]);
    R(true);
  }
  function next() {
    R(false);
    I(i + 1);
    N("");
    U(120);
  }
  return (
    <article>
      {!l ? (
        <>
          <h2>
            {score} / {list.length} {quiz ? "correct" : "confident"}
          </h2>
          {missed.map((x) => (
            <p key={x.id}>
              <strong>{x.name}</strong> — {x.lesson}
            </p>
          ))}
          <button
            className="dark"
            onClick={() => {
              L(missed.length ? missed : deck());
              I(0);
              F([]);
              C(0);
            }}
          >
            {missed.length ? "Review missed questions" : "New round"}
          </button>
        </>
      ) : (
        <>
          <div className="between">
            <label>
              {i + 1} / {list.length} • {l.name}
            </label>
            {mark(l)}
          </div>
          {quiz ? (
            <Question key={l.id} l={l} onAnswer={rate} />
          ) : (
            <>
              {mock && (
                <p>
                  <Clock size={16} />{" "}
                  {time ? time + "s remaining" : "Time’s up"} · Answer aloud,
                  then compare your reasoning.
                </p>
              )}
              <h2>{l.q}</h2>
              {mock && (
                <textarea
                  placeholder="Outline your answer and trade-offs…"
                  value={notes}
                  onChange={(e) => N(e.target.value)}
                />
              )}
              {show ? (
                <>
                  <p>{l.lesson}</p>
                  {mock && (
                    <p>
                      Did you explain the mechanism, give a project example and
                      discuss a trade-off?
                    </p>
                  )}
                  <button
                    className="soft"
                    onClick={() => {
                      rate(false);
                      next();
                    }}
                  >
                    Needs review
                  </button>{" "}
                  <button
                    className="dark"
                    onClick={() => {
                      rate(true);
                      next();
                    }}
                  >
                    Got it <Check />
                  </button>
                </>
              ) : (
                <button className="dark" onClick={() => R(true)}>
                  Reveal answer
                </button>
              )}
            </>
          )}
          {quiz && show && (
            <button className="dark" onClick={next}>
              Next <ArrowRight />
            </button>
          )}
        </>
      )}
    </article>
  );
}
const tasks = [
  [
    "Cart total",
    "Sum price times quantity for all items. Return zero for an empty cart.",
    "cart",
    "cart.reduce((sum,x)=>sum+x.price*x.quantity,0)",
    "solve([{price:4,quantity:2},{price:3,quantity:0}])===8 && solve([])===0",
  ],
  [
    "Safe display name",
    "Return user.profile.name or Guest when missing. Preserve an empty string.",
    "user",
    'user?.profile?.name ?? "Guest"',
    'solve(null)==="Guest" && solve({})==="Guest" && solve({profile:{name:""}})==="" && solve({profile:{name:"Jo"}})==="Jo"',
  ],
  [
    "Group by status",
    "Return an object mapping status strings to their frequencies.",
    "rows",
    "rows.reduce((a,r)=>({...a,[r.status]:(a[r.status]??0)+1}),{})",
    'solve([{status:"ok"},{status:"ok"}]).ok===2 && Object.keys(solve([])).length===0',
  ],
  [
    "Private counter",
    "Return a function that increments a private counter before returning it. Each counter must be independent.",
    "start",
    "() => ++start",
    "(()=>{const a=solve(0),b=solve(4);return a()===1 && b()===5 && a()===2})()",
  ],
  [
    "Memoize one argument",
    "Accept a function of one number and cache its result per argument, including zero results.",
    "fn",
    "(()=>{const cache=new Map(); return x=>{if(!cache.has(x))cache.set(x,fn(x)); return cache.get(x)}})()",
    "(()=>{let n=0;const f=solve(x=>{n++;return x*2});return f(0)===0 && f(2)===4 && f(0)===0 && n===2})()",
  ],

  [
    "Functional updater",
    "Return the updater function you would pass to setCount to add step to the latest count.",
    "step",
    "prev => prev + step",
    "solve(2)(3)===5 && solve(-1)(0)===-1",
  ],
  [
    "Immutable toggle",
    "Toggle done for a matching id. Return a new array and preserve unchanged item references.",
    "items, id",
    "items.map(x => x.id === id ? {...x, done: !x.done} : x)",
    "out!==items && out[0]===items[0] && out[1].done===true && items[1].done===false && solve(out,2)[1].done===false",
  ],
  [
    "Derived state",
    "Return only open items (done is false) without mutating the array.",
    "items",
    "items.filter(x => !x.done)",
    "solve(items).length===1 && solve(items)[0].id===2 && solve([]).length===0 && items.length===2",
  ],
  [
    "Counter reducer",
    'Support actions {type:"add", amount:number} and {type:"reset"}. Return the old numeric state for unknown actions.',
    "state, action",
    'action.type==="add" ? state+action.amount : action.type==="reset" ? 0 : state',
    'solve(4,{type:"add",amount:3})===7 && solve(7,{type:"reset"})===0 && solve(1,{})===1',
  ],
  [
    "Deduplication",
    "Merge two pages of numeric IDs, preserving first occurrence order and removing duplicates.",
    "a, b",
    "[...new Set([...a,...b])]",
    'JSON.stringify(solve([3,1,3],[1,2]))==="[3,1,2]" && solve([],[]).length===0',
  ],
  [
    "Normalize entities",
    "Return an object with ids in input order and an entities dictionary keyed by id.",
    "rows",
    "({ids:rows.map(x=>x.id), entities:Object.fromEntries(rows.map(x=>[x.id,x]))})",
    'solve(items).entities[2]===items[1] && solve(items).ids.join()==="1,2" && solve([]).ids.length===0',
  ],
  [
    "Redux selector",
    "Return the names of active users in the order specified by state.ids.",
    "state",
    "state.ids.map(id=>state.entities[id]).filter(u=>u.active).map(u=>u.name)",
    'solve({ids:[2,1,3],entities:{1:{active:true,name:"A"},2:{active:true,name:"B"},3:{active:false,name:"C"}}}).join()==="B,A"',
  ],
  [
    "Runtime validation",
    "Accept only non-null objects with an integer id and a string name. Return a boolean.",
    "x",
    'Number.isInteger(x?.id) && typeof x.name==="string"',
    'solve(null)===false && solve({id:"1",name:"A"})===false && solve({id:1,name:"A"})===true && solve({id:1.2,name:"A"})===false',
  ],
  [
    "API pagination",
    "Given numeric page and size, return {limit, offset}. Pages start at one. Clamp size between 1 and 100 and page to at least 1. Inputs are integers.",
    "page,size",
    "(()=>{const limit=Math.max(1,Math.min(100,size)); return {limit,offset:(Math.max(1,page)-1)*limit}})()",
    "solve(3,200).offset===200 && solve(0,8).offset===0 && solve(1,0).limit===1 && solve(3,10).offset===20",
  ],
  [
    "Express middleware",
    "Return a middleware function that calls next() for req.user.role matching role, and otherwise calls res.sendStatus(403).",
    "role",
    "(req,res,next)=>req.user?.role===role ? next() : res.sendStatus(403)",
    '(()=>{const f=solve("editor"),calls=[],r={sendStatus:x=>calls.push(x)},next=()=>calls.push(200);f({},r,next);f({user:{role:"viewer"}},r,next);f({user:{role:"editor"}},r,next);return calls.join()==="403,403,200"})()',
  ],
];
function Lab() {
  const [index, I] = state(0);
  return (
    <>
      <p>
        Write JavaScript in the editor and run the checks. Backend exercises use
        simulated requests in a browser worker.
      </p>
      <select value={index} onChange={(e) => I(+e.target.value)}>
        {tasks.map(([t], i) => (
          <option key={t} value={i}>
            {t}
          </option>
        ))}
      </select>
      <Editor key={index} task={tasks[index]} />
    </>
  );
}
function Editor({ task: [title, desc, args, answer, test] }) {
  const template = "function solve(" + args + ") {\n  return ";
  const [code, E] = state(template + "undefined\n}"),
    [result, R] = state("");
  function run() {
    R("Running…");
    const url = URL.createObjectURL(
      new Blob(
        [
          '"use strict"; try {\n' +
            code +
            "\nconst items=[{id:1,done:true},{id:2,done:false}];" +
            (title === "Immutable toggle" ? "const out=solve(items,2);" : "") +
            "postMessage((" +
            test +
            ')?"Tests passed!":"Tests failed. Review the sample checks.")} catch(e){postMessage(e.message)}',
        ],
        { type: "text/javascript" },
      ),
    );
    const w = new Worker(url);
    function end(msg) {
      clearTimeout(timer);
      w.terminate();
      URL.revokeObjectURL(url);
      R(String(msg));
    }
    const timer = setTimeout(() => end("Timed out"), 2000);
    w.onmessage = (e) => end(e.data);
    w.onerror = (e) => end(e.message);
  }
  return (
    <article>
      <h3>{title}</h3>
      <p>{desc}</p>
      <textarea
        spellCheck={false}
        className="code"
        value={code}
        onChange={(e) => {
          E(e.target.value);
          R("");
        }}
      />
      <button className="dark" disabled={result === "Running…"} onClick={run}>
        Run tests <Play size={16} />
      </button>
      <p>{result}</p>
      <details>
        <summary>Sample checks</summary>
        <pre>{test}</pre>
      </details>
      <details>
        <summary>Solution</summary>
        <pre>{template + answer + "\n}"}</pre>
      </details>
    </article>
  );
}
createRoot(document.getElementById("root")).render(<App />);
