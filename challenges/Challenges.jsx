import { storage } from "../storage";
import React, { useState, useRef, useEffect, useMemo } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  Search,
  CircleCheck,
  CodeXml,
  Lightbulb,
  Play,
  RotateCcw,
  Maximize2,
  Minimize2,
  MonitorPlay,
  FlaskConical,
  MessagesSquare,
  ExternalLink,
  Hash,
  CaseSensitive,
  Images,
  PanelsTopLeft,
  Palette,
  SunMoon,
  Trophy,
  Grid2X2,
  Target,
  BookOpen,
  Layers3,
  TextCursorInput,
  Thermometer,
  Star,
  Phone,
  Braces,
  Gamepad2,
  Wallet,
  Timer,
  Scale,
  ListChecks,
  Calculator,
  Blend,
  TrafficCone,
  Mail,
  Bell,
  AppWindow,
  KeyRound,
  LayoutGrid,
  Table2,
  ListTodo,
  Smile,
  TrendingUp,
  TimerReset,
  ChartNoAxesColumn,
  Brain,
  Crown,
  ListTree,
  Utensils,
  ListFilter,
  MessageCircle,
  Lock,
  Shapes,
  ArrowLeftRight,
  Infinity as LoopIcon,
  Copy,
  WholeWord,
  ScanLine,
  FolderTree,
  SearchCode,
  Cloud,
  GlassWater,
  MousePointerClick,
  Clock,
  Grid3X3,
  Heart,
  Puzzle,
  Tags,
  PanelTop,
  GripVertical,
  Circle,
  Watch,
  AlarmClock,
  CalendarDays,
  Languages,
  Disc,
} from "lucide-react";
import catalog from "./catalog.json";
import base from "./base.css?raw";
import frame from "./frame.js?raw";
import runtime from "virtual:preview";
import license from "./LICENSE?raw";
import { preview } from "./compile";
import { starter } from "./starter";
import Editor from "./Editor";
import "./challenges.css";

const solutionFiles = import.meta.glob("./solutions/**/*", {
  query: "?raw",
  import: "default",
  eager: true,
});
const icons = [
  Hash,
  CaseSensitive,
  Images,
  PanelsTopLeft,
  Palette,
  SunMoon,
  Trophy,
  Grid2X2,
  Target,
  BookOpen,
  Layers3,
  TextCursorInput,
  Thermometer,
  Star,
  Phone,
  Braces,
  Gamepad2,
  Wallet,
  Timer,
  Scale,
  ListChecks,
  Calculator,
  Blend,
  TrafficCone,
  Mail,
  Bell,
  AppWindow,
  KeyRound,
  LayoutGrid,
  Table2,
  ListTodo,
  Smile,
  TrendingUp,
  TimerReset,
  ChartNoAxesColumn,
  Brain,
  Crown,
  ListTree,
  Utensils,
  ListFilter,
  MessageCircle,
  Lock,
  Shapes,
  ArrowLeftRight,
  LoopIcon,
  Copy,
  WholeWord,
  ScanLine,
  FolderTree,
  SearchCode,
  Cloud,
  GlassWater,
  MousePointerClick,
  Clock,
  Grid3X3,
  Heart,
  Puzzle,
  Tags,
  PanelTop,
  GripVertical,
  Circle,
  Watch,
  AlarmClock,
  CalendarDays,
  Languages,
  Disc,
];
const sourceURL =
  "https://github.com/sadanandpai/frontend-mini-challenges/tree/48b7dae8bae41e4c69b904c7793bb8a4f892f337/apps/react/src/challenges/";
const levels = ["Easy", "Medium", "Hard"];
const items = catalog
  .map((item, i) => ({ ...item, Icon: icons[i] ?? CodeXml }))
  .sort((a, b) => levels.indexOf(a.level) - levels.indexOf(b.level));
const num = (item) => String(items.indexOf(item) + 1).padStart(2, "0");
const key = "rr:challenges:1:";
function read(id, fallback) {
  try {
    return JSON.parse(storage.getItem(key + id)) ?? fallback;
  } catch {
    return fallback;
  }
}
function write(id, value) {
  try {
    return storage.setItem(key + id, JSON.stringify(value));
  } catch {
    return false;
  }
}
function Badge({ item }) {
  return <span className={"rr-badge rr-" + item.level}>{item.level}</span>;
}

export default function Challenges() {
  const [selected, select] = useState(null);
  const [done, setDone] = useState(() => read("done", []));
  const [last, setLast] = useState(() => read("last", null));
  const [saved, setSaved] = useState(true);
  const [query, search] = useState("");
  const [level, filter] = useState("");
  const [status, show] = useState("");
  const [interview, focus] = useState(false);
  const [scrollTop, remember] = useState(0);
  const solved = (item) => done.includes(item.id);
  const first =
    items.find((x) => x.id === last) ??
    items.find((x) => !solved(x)) ??
    items[0];
  const shown = items.filter(
    (item) =>
      (!level || level === item.level) &&
      (!status || solved(item) === (status === "done")) &&
      (!interview || item.interview) &&
      (item.title + " " + item.concept + " " + item.task + " " + item.id)
        .toLowerCase()
        .includes(query.toLowerCase().trim()),
  );
  function open(item) {
    if (!selected) remember(window.scrollY);
    select(item);
    if (item) {
      setLast(item.id);
      setSaved(write("last", item.id));
    }
    requestAnimationFrame(() => window.scrollTo(0, item ? 0 : scrollTop));
  }
  function complete() {
    const updated = solved(selected)
      ? done.filter((id) => id !== selected.id)
      : [...done, selected.id];
    setDone(updated);
    setSaved(write("done", updated));
  }
  function surprise() {
    const unfinished = shown.filter((item) => !solved(item));
    const pool = unfinished.length ? unfinished : shown;
    open(pool[Math.floor(Math.random() * pool.length)]);
  }
  const number = shown.indexOf(selected);
  return (
    <div className="rr-challenges">
      {!saved && (
        <p role="alert">
          Browser storage is unavailable. Progress may be lost on reload.
        </p>
      )}
      {selected ? (
        <Workspace
          key={selected.id}
          item={selected}
          done={solved(selected)}
          complete={complete}
          back={() => open(null)}
          previous={number > 0 ? () => open(shown[number - 1]) : null}
          next={
            number >= 0 && number + 1 < shown.length
              ? () => open(shown[number + 1])
              : null
          }
        />
      ) : (
        <>
          <div className="rr-heading">
            <div>
              <h1>React challenges</h1>
              <p>Build the UI, test it live and talk through your approach.</p>
            </div>
            <button
              className="rr-outline"
              onClick={surprise}
              disabled={!shown.length}
            >
              <Shuffle size={16} />
              Surprise me
            </button>
          </div>
          <div className="rr-feature">
            <div>
              <div className="rr-overline">
                <CodeXml size={17} />
                {last ? "Last opened" : "Start here"} · {num(first)}
              </div>
              <h2>{first.title}</h2>
              <p>{first.task}</p>
              <button onClick={() => open(first)}>
                {last ? "Resume challenge" : "Start coding"}
                <ArrowRight size={16} />
              </button>
            </div>
            <div
              className="rr-progress"
              style={{ "--amount": (360 * done.length) / items.length + "deg" }}
            >
              <div>
                <strong>
                  {done.length}
                  <span> / {items.length}</span>
                </strong>
                Completed
              </div>
            </div>
          </div>
          <div className="rr-filters">
            <label>
              <Search size={17} />
              <input
                aria-label="Search challenges"
                type="search"
                placeholder="Search by name or concept"
                value={query}
                onChange={(e) => search(e.target.value)}
              />
            </label>
            <select
              aria-label="Difficulty"
              value={level}
              onChange={(e) => filter(e.target.value)}
            >
              <option value="">All levels</option>
              {levels.map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
            <select
              aria-label="Completion"
              value={status}
              onChange={(e) => show(e.target.value)}
            >
              <option value="">All progress</option>
              <option value="todo">To practice</option>
              <option value="done">Completed</option>
            </select>
            <button
              aria-pressed={interview}
              className="rr-outline"
              onClick={() => focus(!interview)}
            >
              <Target size={16} />
              Interview picks
            </button>
          </div>
          <div className="rr-total" aria-live="polite">
            <strong>
              {shown.length} {shown.length === 1 ? "challenge" : "challenges"}
            </strong>
            {query || level || status || interview ? (
              <button
                onClick={() => {
                  search("");
                  filter("");
                  show("");
                  focus(false);
                }}
              >
                Clear filters
              </button>
            ) : (
              <span>Easy to hard</span>
            )}
          </div>
          <div className="rr-grid">
            {shown.map((item, i) => (
              <button
                data-id={item.id}
                key={item.id}
                onClick={() => open(item)}
                className="rr-card"
              >
                <div className="rr-line">
                  <span className={"rr-icon rr-palette-" + (i % 6)}>
                    <item.Icon size={21} />
                  </span>
                  <span className="rr-no">{num(item)}</span>
                  {solved(item) ? (
                    <CircleCheck
                      color="#118561"
                      aria-label="Completed"
                      size={19}
                    />
                  ) : (
                    <Badge item={item} />
                  )}
                </div>
                <strong>{item.title}</strong>
                <span className="rr-task">{item.task}</span>
                <div className="rr-foot">
                  {item.interview && (
                    <Target aria-label="Interview pick" size={15} />
                  )}
                  {item.concept}
                  <ArrowRight size={16} />
                </div>
              </button>
            ))}
          </div>
          {!shown.length && (
            <p>
              No matching challenges. Try a different keyword or clear the
              filters.
            </p>
          )}
          <p className="rr-credit">
            Adapted from{" "}
            <a href={sourceURL} target="_blank" rel="noreferrer">
              Frontend Mini Challenges
            </a>{" "}
            by Sadanand Pai and contributors. Interview picks follow the
            original project’s tags.
          </p>
          <details>
            <summary>MIT license</summary>
            <pre>{license}</pre>
          </details>
        </>
      )}
    </div>
  );
}

function solutions(item) {
  const prefix = "./solutions/" + item.id + "/";
  return Object.fromEntries(
    Object.entries(solutionFiles)
      .filter(([path]) => path.startsWith(prefix))
      .map(([path, text]) => [path.slice(prefix.length), text]),
  );
}

function Workspace({ item, back, next, previous, done, complete }) {
  const original = useMemo(() => {
    const files = solutions(item);
    return [starter(item, files), files];
  }, [item]);
  const [mode, setMode] = useState(0);
  const [file, setFile] = useState(["App.jsx", item.entry]);
  const storageKey = "drafts:" + item.id;
  const [drafts, setDrafts] = useState(() => read(storageKey, [{}, {}]));
  const [saved, setSaved] = useState(true);
  const [resetKey, setResetKey] = useState(0);
  const [live, setLive] = useState(true);
  const [expanded, expand] = useState(false);
  const [answer, reveal] = useState(false);
  const [output, setOutput] = useState(null);
  const [dirty, updateDirty] = useState(false);
  const [showGuide, toggle] = useState(false);
  const guide = useRef(null),
    timer = useRef(null);
  const name = file[mode],
    files = { ...original[mode], ...drafts[mode] };
  const entry = mode ? item.entry : "App.jsx";
  const edited = Object.keys(drafts[mode]).length > 0;
  function render(which, source) {
    clearTimeout(timer.current);
    const target = which === 2,
      index = target ? 1 : which;
    const title = target
      ? "Reference demo"
      : index
        ? "Solution preview"
        : "Your preview";
    try {
      const html = preview(
        { ...original[index], ...(target ? {} : source[index]) },
        index ? item.entry : "App.jsx",
        { runtime, frame, base: index ? base : "" },
      );
      setOutput((prev) => ({ title, html, id: (prev?.id ?? 0) + 1 }));
    } catch (e) {
      setOutput({ title, error: e.message });
    }
    updateDirty(false);
  }
  useEffect(() => {
    render(edited ? 0 : 2, drafts);
    return () => clearTimeout(timer.current);
  }, []);
  function run() {
    render(mode, drafts);
  }
  function runAndView() {
    run();
    if (window.matchMedia("(max-width:800px)").matches) {
      document.activeElement?.blur();
      document.querySelector(".rr-preview")?.scrollIntoView({ block: "start" });
    }
  }
  function change(text, reset = false) {
    const nextDrafts = [...drafts];
    const diff = { ...drafts[mode] };
    if (text === original[mode][name]) delete diff[name];
    else diff[name] = text;
    nextDrafts[mode] = diff;
    setDrafts(nextDrafts);
    setSaved(write(storageKey, nextDrafts));
    clearTimeout(timer.current);
    updateDirty(true);
    if (reset) {
      setResetKey((k) => k + 1);
      render(mode, nextDrafts);
    } else if (live)
      timer.current = setTimeout(() => render(mode, nextDrafts), 500);
  }
  function switchMode(m) {
    setMode(m);
    render(m, drafts);
  }
  function reset() {
    if (
      window.confirm(
        "Discard your changes to " + name + " and restore the original file?",
      )
    )
      change(original[mode][name], true);
  }
  function explain() {
    toggle(true);
    requestAnimationFrame(() =>
      guide.current?.scrollIntoView({ block: "start" }),
    );
  }
  const demoStorage = [
    "word-count",
    "light-dark-mode",
    "drag-drop",
    "todo-list",
    "password-generator",
  ].includes(item.id);
  return (
    <>
      <div className="rr-line rr-nav">
        <button onClick={back}>
          <ArrowLeft size={16} />
          All challenges
        </button>
        <span className="rr-space" />
        <button
          disabled={!previous}
          onClick={previous}
          aria-label="Previous challenge"
        >
          <ChevronLeft size={17} />
        </button>
        <span>
          {num(item)} / {items.length}
        </span>
        <button disabled={!next} onClick={next} aria-label="Next challenge">
          <ChevronRight size={17} />
        </button>
      </div>
      <div className="rr-heading">
        <div>
          <div className="rr-line rr-meta">
            <Badge item={item} />
            {item.concept}
            {item.sample && <span>Offline sample data</span>}
          </div>
          <h1>{item.title}</h1>
        </div>
        <button className="rr-outline" aria-pressed={done} onClick={complete}>
          <CircleCheck size={17} />
          {done ? "Completed" : "Mark complete"}
        </button>
      </div>
      <p className="rr-brief">{item.task}</p>
      <div className="rr-line rr-tools">
        <div className="rr-switch">
          <button aria-pressed={!mode} onClick={() => switchMode(0)}>
            <CodeXml size={16} />
            Your code
          </button>
          <button aria-pressed={!!mode} onClick={() => switchMode(1)}>
            <Lightbulb size={16} />
            Solution
          </button>
        </div>
        <button
          className="rr-jump"
          onClick={() =>
            document.querySelector(".rr-preview")?.scrollIntoView()
          }
        >
          Preview
        </button>
        <button className="rr-explain" onClick={explain}>
          <BookOpen size={16} />
          Explanation
        </button>
      </div>
      <div className={"rr-studio" + (expanded ? " rr-wide" : "")}>
        <div className="rr-pane rr-editor">
          <div className="rr-line rr-bar">
            <select
              aria-label="Editor file"
              value={name}
              onChange={(e) => {
                const next = [...file];
                next[mode] = e.target.value;
                setFile(next);
              }}
            >
              {[
                entry,
                ...Object.keys(files)
                  .filter((n) => n !== entry)
                  .sort(),
              ].map((n) => (
                <option key={n} value={n}>
                  {n}
                  {drafts[mode][n] != null ? " •" : ""}
                </option>
              ))}
            </select>
            <span className="rr-space" />
            <button
              onClick={reset}
              disabled={drafts[mode][name] == null}
              title="Reset this file"
              aria-label="Reset this file"
            >
              <RotateCcw size={15} />
            </button>
            <button
              className="rr-run"
              onClick={runAndView}
              title="Run (Ctrl or ⌘ + Enter)"
            >
              <Play size={14} fill="currentColor" />
              Run
            </button>
          </div>
          <Editor
            key={mode + name + resetKey}
            name={name}
            initial={files[name]}
            change={change}
            run={run}
          />
          <div className="rr-line rr-editor-foot">
            <label>
              <input
                type="checkbox"
                checked={live}
                onChange={(e) => {
                  setLive(e.target.checked);
                  clearTimeout(timer.current);
                  if (e.target.checked) run();
                }}
              />
              Live preview
            </label>
            <span>
              {!saved
                ? "Storage full · unsaved"
                : dirty
                  ? "Waiting to run"
                  : edited
                    ? "Draft saved"
                    : mode
                      ? "Editable solution"
                      : "Starter code"}
            </span>
          </div>
        </div>
        <div className="rr-pane rr-preview">
          <div className="rr-line rr-bar">
            <MonitorPlay size={16} />
            <strong>{output?.title}</strong>
            <span className="rr-space" />
            <button
              onClick={() => render(2, drafts)}
              title="Run the original solution"
            >
              Demo
            </button>
            <button
              className="rr-jump"
              onClick={() =>
                document.querySelector(".rr-tools")?.scrollIntoView()
              }
            >
              Editor
            </button>
            <button
              className="rr-grow"
              onClick={() => expand((v) => !v)}
              aria-label={expanded ? "Restore split view" : "Widen preview"}
            >
              {expanded ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
            </button>
          </div>
          {output?.error ? (
            <pre role="alert">{output.error}</pre>
          ) : (
            output && (
              // Form events stay local. The preview CSP blocks form destinations.
              <iframe
                title="Challenge preview"
                key={output.id}
                sandbox="allow-scripts allow-forms"
                srcDoc={output.html}
              />
            )
          )}
        </div>
      </div>
      <div className="rr-info">
        Run or edit to preview your code. Demo always opens the original
        solution. {mode ? "Solution edits are saved separately. " : ""}JSX and
        TSX run without type checking.{" "}
        {demoStorage ? "In-demo storage resets on every run. " : ""}
        {item.sample
          ? "This example uses local fixtures and makes no network requests."
          : ""}
      </div>
      <div className="rr-check">
        <FlaskConical size={20} />
        <div>
          <strong>Test it yourself</strong>
          <p>{item.check}</p>
        </div>
      </div>
      <div className="rr-guide" ref={guide}>
        <button
          className="rr-guide-button"
          aria-expanded={showGuide}
          onClick={() => toggle(!showGuide)}
        >
          <BookOpen size={19} />
          Solution walkthrough <span className="rr-space" />
          {showGuide ? "−" : "+"}
        </button>
        {showGuide && (
          <div className="rr-walk">
            <h3>How it works</h3>
            <p>{item.approach}</p>
            <h3>Implementation details</h3>
            <p>{item.detail}</p>
            <div className="rr-interview">
              <div className="rr-overline">
                <MessagesSquare size={16} />
                Interview follow-up
              </div>
              <h3>{item.question}</h3>
              {answer && <p>{item.answer}</p>}
              <button onClick={() => reveal((v) => !v)}>
                {answer ? "Hide answer" : "Reveal sample answer"}
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        )}
      </div>
      <div className="rr-line rr-bottom">
        <a target="_blank" rel="noreferrer" href={sourceURL + item.folder}>
          Original by {item.author} <ExternalLink size={13} />
        </a>
        <button className="primary" onClick={next ?? back}>
          {next ? "Next challenge" : "Back to catalog"}
          <ArrowRight size={16} />
        </button>
      </div>
    </>
  );
}
