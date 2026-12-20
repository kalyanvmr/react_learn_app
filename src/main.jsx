import React, { useState, useEffect, useLayoutEffect, useReducer } from "react";
import { createRoot } from "react-dom/client";
import {
  LayoutDashboard,
  LibraryBig,
  Layers,
  CodeXml,
  SquareTerminal,
  Gamepad2,
  ChartNoAxesColumn,
  Bookmark,
  Search,
  Menu,
  X,
  Settings2,
  MessageSquareText,
  Mic,
  Flame,
  Zap,
  PanelLeft,
  PanelLeftClose,
  ChevronDown,
  ChevronRight,
  GraduationCap,
  Star,
  ArrowRight,
} from "lucide-react";
import Home from "./Home";
import Install from "./Install";
import { Logo } from "./Championship";
import { store, levelInfo } from "./trainer/store";
import { Catalog, SearchDialog, Meter, Heading } from "./ui";
import { Trainer, Trick, Reader, Question, StackAnswer } from "./Study";
import Lab from "./Lab";
import Simulator from "../vendor/study-guides/react-interview/src/App.tsx";
import {
  answers,
  trainer,
  pages,
  book,
  guides,
  labs,
  predictions,
  questions,
  paths,
  saved,
  recent,
  recordAnswers,
  go,
  streak,
} from "./model";
import "@fontsource-variable/inter/index.css";
import "@fontsource/barlow-condensed/latin-800-italic.css";
import "codemirror5/lib/codemirror.css";
import "./style.css";
import "virtual:themes.css";
import "./integrations.css";
import "./championship.css";
import "@fontsource/noto-sans-telugu/telugu-400.css";
import "./mentoring/mentoring.css";

const groups = [
  [
    "Overview",
    [
      ["", "Dashboard", LayoutDashboard],
      ["lessons", "Learning path", GraduationCap],
      ["library", "Study library", LibraryBig],
    ],
  ],
  [
    "Practice",
    [
      ["lab", "Code lab", CodeXml],
      ["tricks", "Predict output", Layers],
      ["training", "Training games", Gamepad2],
      ["playground", "Playground", SquareTerminal],
    ],
  ],
  [
    "Interview",
    [
      ["questions", "Question bank", MessageSquareText],
      ["mock", "Mock interview", Mic],
    ],
  ],
  [
    "Personal",
    [
      ["saved", "Bookmarks", Bookmark],
      ["progress", "My progress", ChartNoAxesColumn],
    ],
  ],
];
const current = () => location.hash.replace(/^#\/?/, "");
function Navigation({ page, close }) {
  const lvl = levelInfo();
  return (
    <>
      <div className="brandrow">
        <a href="#/" className="brand">
          <Logo />
          React<span>Ready</span>
        </a>
        <button
          className="iconbtn mobile"
          aria-label="Close navigation"
          onClick={close}
        >
          <X />
        </button>
      </div>
      <nav aria-label="Primary">
        {groups.map(([name, items]) => (
          <div key={name} className="navgroup">
            <div className="navtitle">{name}</div>
            {items.map(([url, title, I]) => (
              <a
                href={"#/" + url}
                key={url}
                className="navitem"
                aria-current={page === url ? "page" : undefined}
              >
                <I size={18} />
                {title}
                {url === "saved" && saved().length > 0 ? (
                  <small>{saved().length}</small>
                ) : null}
              </a>
            ))}
          </div>
        ))}
      </nav>
      <div className="levelbox">
        <a href="#/progress">
          <span className="medal">
            <Star size={17} fill="currentColor" />
          </span>
          <div className="grow">
            <h4>Level {lvl.level}</h4>
            <div>
              {lvl.xp} / {lvl.ceil || "Max"} XP
            </div>
          </div>
          <ChevronRight size={16} />
        </a>
        <Meter value={lvl.pct} />
      </div>
      <a className="navitem settings" href="#/settings">
        <Settings2 size={18} />
        Settings
      </a>
    </>
  );
}
function Settings({ name, rename, motion, toggle }) {
  const [value, set] = useState(name);
  return (
    <div className="readwidth">
      <Heading title="Settings" info="Make this your own study space." />
      <div className="panel reading">
        <h3>Profile</h3>
        <form
          className="row wrap tools"
          onSubmit={(e) => {
            e.preventDefault();
            if (value.trim()) {
              rename(value.trim());
              store.setPref("name", value.trim());
              go("");
            }
          }}
        >
          <input
            className="field grow"
            aria-label="Display name"
            value={value}
            maxLength={24}
            onChange={(e) => set(e.target.value)}
          />
          <button className="smallbtn primary" disabled={!value.trim()}>
            Save name
          </button>
        </form>
        <label className="motion">
          <input
            type="checkbox"
            checked={!motion}
            onChange={() => {
              toggle(!motion);
              store.setPref("motion", !motion);
            }}
          />
          Reduce animations
        </label>
        <Install />
        <h3>Progress and privacy</h3>
        <p>
          Progress and drafts stay in this browser. Export a backup before
          moving your file or switching devices. Keep company data out of
          answers and only run code you trust.
        </p>
        <a href="#/progress" className="textlink">
          Manage progress <ArrowRight size={15} />
        </a>
        <h3>Open-source credits</h3>
        <p>
          ReactReady combines these MIT-licensed projects. Their credits and
          license texts are in the ZIP.
        </p>
        <div className="credits">
          {[
            ["React Trainer", "omidrazzaghi2000/react-trainer"],
            ["React Interview Prep", "interview-prep-hub/React-interview-prep"],
            ["React Tricks", "geogeorgiou/react-tricks"],
            ["React Interview Simulator", "miguelobando/study-guides"],
            ["Classic challenges", "sadanandpai/frontend-mini-challenges"],
          ].map(([title, url]) => (
            <a
              key={url}
              className="textlink"
              href={"https://github.com/" + url}
              target="_blank"
              rel="noreferrer"
            >
              {title} ↗
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
function BankTabs({ current }) {
  return (
    <div className="subnav">
      <a className={current === "questions" ? "chosen" : ""} href="#/questions">
        Interview bank · {questions.length}
      </a>
      <a className={current === "answers" ? "chosen" : ""} href="#/answers">
        Full-stack Q&A · {answers.length}
      </a>
    </div>
  );
}
function Page({ path, name, rename, motion, toggle }) {
  const [route, qs] = path.split("?"),
    [page, id] = route.split("/");
  const query = new URLSearchParams(qs);
  const item = paths.get(page + "/" + id);
  if (["l", "lessons", "progress", "training", "playground"].includes(page))
    return <Trainer path={path} item={item} />;
  if (item) {
    if (page === "answers") return <StackAnswer item={item} items={answers} />;
    if (page === "questions") return <Question item={item} />;
    if (page === "library") return <Reader item={item} />;
    if (page === "tricks") return <Trick item={item} />;
    if (page === "lab") return <Lab item={item} />;
  }
  switch (page) {
    case "library":
      return (
        <Catalog
          title="Study library"
          info="Read the guides, practice nine interview rounds and compare your answers."
          items={pages}
          groups={book.names}
          initial={query.get("group") || ""}
        />
      );
    case "lab":
      return (
        <Catalog
          title="Code lab"
          info="Choose an exercise, edit the starter and run it beside the solution."
          items={labs}
          groups={["React", "JavaScript", "Classic"]}
          initial={query.get("group") || ""}
        />
      );
    case "answers":
      return (
        <Catalog
          title="Full-stack Q&A"
          info="Rehearse sample answers, then check your understanding with a short exercise."
          items={answers}
          filters={["groupName", "type"]}
        >
          <BankTabs current={page} />
        </Catalog>
      );
    case "questions":
      return (
        <Catalog
          title="Question bank"
          info="Practice aloud or write an answer, then check the key points and follow-ups."
          items={questions}
          groupBy="level"
          groups={["junior", "mid", "senior"]}
          filters={["groupName", "type"]}
          initial={query.get("level") || ""}
        >
          <BankTabs current={page} />
        </Catalog>
      );
    case "tricks":
      return (
        <Catalog
          title="Predict output"
          info="Read a React snippet, make your prediction and reveal the live result."
          items={predictions}
          filters={["groupName"]}
        />
      );
    case "saved":
      return (
        <Catalog
          title="Bookmarks"
          info="Your saved lessons, exercises, predictions and questions."
          items={saved()}
          filters={["kind"]}
        />
      );
    case "recent":
      return <Catalog title="Recently opened" items={recent()} />;
    case "mock":
      return (
        <div className="simulator">
          <Simulator onAnswered={recordAnswers} />
        </div>
      );
    case "settings":
      return <Settings {...{ name, rename, motion, toggle }} />;
    default:
      return <Home name={name} />;
  }
}
function App() {
  const [path, navigate] = useState(current);
  const [drawer, open] = useState(false),
    [compact, collapse] = useState(false),
    [search, find] = useState(false);
  const [name, rename] = useState(() => store.pref("name", "Kalyan"));
  const [motion, toggle] = useState(() => store.pref("motion", true));
  const [, update] = useReducer((n) => n + 1, 0);
  const page = path.split(/[/?]/)[0];
  const active =
    page === "answers" ? "questions" : page === "l" ? "lessons" : page;
  useEffect(() => store.subscribe(() => update()), []);
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("still", !motion);
  }, [motion]);
  useEffect(() => {
    function route() {
      navigate(current());
      open(false);
      find(false);
    }
    function keys(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        find((v) => !v);
      }
      if (e.key === "Escape") open(false);
    }
    window.addEventListener("hashchange", route);
    window.addEventListener("keydown", keys);
    return () => {
      window.removeEventListener("hashchange", route);
      window.removeEventListener("keydown", keys);
    };
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
    const item = paths.get(path.split("?")[0].split("/").slice(0, 2).join("/"));
    if (item) store.remember(item.path);
    if (!["l", "training", "progress", "playground", "lessons"].includes(page))
      document.title =
        (item?.title ||
          groups.flatMap((g) => g[1]).find((g) => g[0] === active)?.[1] ||
          "Interview studio") + " · ReactReady";
  }, [path]);
  const close = () => open(false);
  return (
    <div
      className={"app " + (drawer ? "open " : "") + (compact ? "compact" : "")}
    >
      <div
        className="sprite"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: trainer.icons }}
      />
      <div className="rt" id="rt-portal">
        <div id="toasts" className="toasts" role="status" />
      </div>
      <a
        href="#main"
        className="skip"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main").focus();
        }}
      >
        Skip to content
      </a>
      {drawer && (
        <button aria-label="Dismiss menu" className="shade" onClick={close} />
      )}
      <aside
        className="sidebar"
        onClick={(e) => {
          if (e.target.closest("a")) close();
        }}
      >
        <Navigation page={active} close={close} />
      </aside>
      <div className="content">
        <header className="bar">
          <div className="barinside">
            <button
              aria-label="Open navigation"
              className="iconbtn mobile"
              onClick={() => open(true)}
            >
              <Menu size={22} />
            </button>
            <a href="#/" className="mobile mobilebrand">
              <Logo />
              React<span>Ready</span>
            </a>
            <button
              aria-label="Toggle sidebar"
              className="iconbtn desktop"
              onClick={() => collapse(!compact)}
            >
              {compact ? <PanelLeft size={19} /> : <PanelLeftClose size={19} />}
            </button>
            <button
              className="searchbutton"
              onClick={() => find(true)}
              aria-label="Search everything"
            >
              <Search size={18} />
              <span>Search lessons, challenges, questions...</span>
              <kbd>Ctrl K</kbd>
            </button>
            <div className="barstats">
              <a className="streak" href="#/progress" title="Study streak">
                <Flame size={19} fill="currentColor" />
                {streak()}
                <span>day{streak() === 1 ? "" : "s"}</span>
              </a>
              <a className="points" key={levelInfo().xp} href="#/progress">
                <Zap size={17} fill="currentColor" />
                {levelInfo().xp} XP
              </a>
            </div>
            <a
              className="profile"
              aria-label="Profile settings"
              href="#/settings"
            >
              <span>{name.charAt(0).toUpperCase()}</span>
              <ChevronDown size={15} />
            </a>
          </div>
        </header>
        <main id="main" tabIndex="-1" className="page" key={path}>
          <Page {...{ path, name, rename, motion, toggle }} />
        </main>
      </div>
      {search && <SearchDialog close={() => find(false)} />}
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App />);
