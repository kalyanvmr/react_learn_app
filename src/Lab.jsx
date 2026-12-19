import React, { useState, useEffect, useMemo } from "react";
import {
  Play,
  Maximize2,
  Minimize2,
  RotateCcw,
  Download,
  BookOpen,
  Eye,
  FlaskConical,
} from "lucide-react";
import runtime from "virtual:preview";
import Editor from "../challenges/Editor";
import frame from "../challenges/frame.js?raw";
import base from "../challenges/base.css?raw";
import { preview } from "../challenges/compile.js";
import { starter } from "../challenges/starter";
import { store } from "./trainer/store";
import { confirmDialog } from "./trainer/util";
import { example, harness } from "./samples";
import { labs } from "./model";
import { Mark, Pager } from "./ui";
import { Back, CodeBlock } from "./Study";
const classic = import.meta.glob("../challenges/solutions/**/*", {
  query: "?raw",
  import: "default",
  eager: true,
});
function originals(item) {
  if (item.starter) {
    const extra =
      item.group === 7
        ? { "example.js": example(parseInt(item.path.split("-")[1]) - 1) }
        : {};
    return [
      { ...item.starter, ...extra },
      { ...item.solution, ...extra },
    ];
  }
  const prefix = "../challenges/solutions/" + item.id + "/";
  const solution = Object.fromEntries(
    Object.entries(classic)
      .filter(([key]) => key.startsWith(prefix))
      .map(([key, value]) => [key.slice(prefix.length), value]),
  );
  return [starter(item, solution), solution];
}
const theme =
  "body{color:#172038;background:#f7f8ff;font:15px/1.5 system-ui;margin:16px}button,select,input,textarea{padding:7px;border:1px solid #bfbad4;border-radius:6px;font:inherit;margin:3px;max-width:100%}button{cursor:pointer;background:#ecebff;color:#322575}button:disabled{opacity:.6}*{box-sizing:border-box}pre{font:14px/1.8 monospace;white-space:pre-wrap;overflow-wrap:anywhere}button:hover{box-shadow:0 0 0 1px #7764cd}";
const jsTheme =
  "body{background:#101426;color:#dddefd}pre{white-space:pre-wrap;overflow-wrap:anywhere;font:14px/1.9 monospace}";
function runCode(files, entry, js, old) {
  try {
    const html = preview(
      js ? { ...files, "__runner.jsx": harness } : files,
      js ? "__runner.jsx" : entry,
      { runtime, frame, base: js ? jsTheme : old ? base : theme },
    );
    return { html };
  } catch (e) {
    return { error: e.message };
  }
}
function Brief({ item, tab }) {
  if (tab === "Tests")
    return (
      <div className="labtext">
        {item.tests ? (
          <>
            <p>
              These are the original Vitest suites. For the full automated
              checks, use the included practice project in VS Code.
            </p>
            <p>
              Save your edits in{" "}
              <code>{item.file.replace("/README.md", "")}</code> and run this
              from the practice-app folder after npm ci.
            </p>
            <pre>
              npm test --{" "}
              {item.file.split("practice-app/")[1].split("/README")[0]}
            </pre>
            {Object.entries(item.tests).map(([name, code]) => (
              <CodeBlock key={name} title={name} code={code} />
            ))}
          </>
        ) : (
          <>
            <h3>Check your work</h3>
            <p>{item.check}</p>
            <h3>Interview follow-up</h3>
            <p>{item.question}</p>
            <details>
              <summary>See answer</summary>
              <p>{item.answer}</p>
            </details>
          </>
        )}
      </div>
    );
  return item.html ? (
    <article
      className="prose labtext"
      dangerouslySetInnerHTML={{ __html: item.html }}
    />
  ) : (
    <div className="labtext">
      <a
        className="textlink"
        href={
          "https://github.com/sadanandpai/frontend-mini-challenges/tree/48b7dae8bae41e4c69b904c7793bb8a4f892f337/apps/react/src/challenges/" +
          item.folder
        }
        target="_blank"
        rel="noreferrer"
      >
        Original by {item.author} ↗
      </a>
      <h3>Your task</h3>
      <p>{item.task}</p>
      <h3>Verify</h3>
      <p>{item.check}</p>
      <details>
        <summary>Solution walkthrough</summary>
        <p>{item.approach}</p>
        <p>{item.detail}</p>
      </details>
      <h3>Interview question</h3>
      <p>{item.question}</p>
      <details>
        <summary>See answer</summary>
        <p>{item.answer}</p>
      </details>
    </div>
  );
}
export default function Lab({ item }) {
  const original = useMemo(() => originals(item), [item]);
  const js = item.group === 7;
  const [mode, changeMode] = useState(0),
    [tab, select] = useState("Preview"),
    [wide, expand] = useState(false),
    [version, reset] = useState(0);
  const [auto, toggle] = useState(() => store.pref("labLive", false));
  const key = item.path + "." + mode;
  const entry = js ? "index.js" : mode && item.entry ? item.entry : "App.jsx";
  const [name, pick] = useState(entry);
  const [changes, save] = useState(() =>
    original.map((_, n) => {
      try {
        return JSON.parse(store.loadDraft(item.path + "." + n)) || {};
      } catch {
        return {};
      }
    }),
  );
  const files = { ...original[mode], ...changes[mode] };
  // Compile on explicit runs, workspace switches and resets. A fresh frame for each
  // run prevents a starter preview from appearing under the solution tab.
  const [revision, refresh] = useState(0);
  const output = useMemo(
    () => runCode(files, entry, js, !!item.id),
    [revision, mode, version],
  );
  const [dirty, edit] = useState(false);
  function run() {
    refresh((n) => n + 1);
    edit(false);
    select("Preview");
  }
  function change(text) {
    const draft = { ...changes[mode], [name]: text };
    store.saveDraft(key, JSON.stringify(draft));
    save(changes.map((x, i) => (i === mode ? draft : x)));
    edit(true);
  }
  useEffect(() => {
    if (auto && dirty) {
      const timeout = setTimeout(run, 700);
      return () => clearTimeout(timeout);
    }
  }, [changes, auto, dirty, mode]);
  useEffect(() => {
    function close(e) {
      if (e.key === "Escape") expand(false);
    }
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  async function restore() {
    if (
      !(await confirmDialog({
        title: "Reset this workspace?",
        body: "Your edits to all files in the current tab will be removed.",
        confirmLabel: "Reset",
        danger: true,
      }))
    )
      return;
    store.clearDraft(key);
    save(changes.map((x, i) => (i === mode ? {} : x)));
    reset(version + 1);
    edit(false);
    select("Preview");
  }
  function download() {
    const a = document.createElement("a");
    a.download = name.split("/").pop();
    a.href = URL.createObjectURL(
      new Blob([files[name]], { type: "text/plain" }),
    );
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  }
  return (
    <div className={wide ? "wide" : ""}>
      <Back text="Code lab" route="lab">
        <div className="row">
          <Mark item={item} />
          <button
            className="smallbtn"
            title={wide ? "Exit focus mode" : "Focus mode"}
            onClick={() => expand(!wide)}
          >
            {wide ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
          </button>
        </div>
      </Back>
      <div className="row wrap labtitle">
        <h2>{item.title}</h2>
        <div className="switcher">
          {["My code", "Solution"].map((label, i) => (
            <button
              key={i}
              className={i === mode ? "selected" : ""}
              onClick={() => {
                if (i !== mode) {
                  pick(
                    js ? "index.js" : i && item.entry ? item.entry : "App.jsx",
                  );
                  changeMode(i);
                  edit(false);
                  select("Preview");
                }
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <p className="brief">
        {item.task || "Open the brief for requirements, hints and examples."}{" "}
        {js && "Run example.js to check your implementation."}
      </p>
      <div className="workspace">
        <section className="pane">
          <div className="row worktools">
            <select
              value={name}
              onChange={(e) => pick(e.target.value)}
              aria-label="Current file"
            >
              {[entry, ...Object.keys(files).filter((k) => k !== entry)].map(
                (f) => (
                  <option key={f}>{f}</option>
                ),
              )}
            </select>
            <button
              className="iconbtn"
              title="Download current file"
              onClick={download}
            >
              <Download size={16} />
            </button>
            <button className="iconbtn" title="Reset files" onClick={restore}>
              <RotateCcw size={16} />
            </button>
            <label className="auto">
              <input
                type="checkbox"
                checked={auto}
                onChange={() => {
                  store.setPref("labLive", !auto);
                  toggle(!auto);
                }}
              />
              Live
            </label>
            <button
              className="smallbtn primary"
              title="Run (Ctrl + Enter)"
              onClick={run}
            >
              <Play size={14} fill="currentColor" />
              Run{dirty ? " •" : ""}
            </button>
          </div>
          <Editor
            key={key + name + version}
            name={name}
            initial={files[name]}
            change={change}
            run={run}
          />
        </section>
        <section className="pane">
          <div className="switcher labtabs">
            {[
              ["Brief", BookOpen],
              ["Preview", Eye],
              ["Tests", FlaskConical],
            ].map(([t, I]) => (
              <button
                key={t}
                onClick={() => select(t)}
                className={tab === t ? "selected" : ""}
              >
                <I size={15} />
                {t}
              </button>
            ))}
          </div>
          <div hidden={tab !== "Preview"} className="output">
            {output.html ? (
              <iframe
                title="Code preview"
                key={key + "." + version + "." + revision}
                data-mode={mode}
                srcDoc={output.html}
                sandbox="allow-scripts allow-modals"
                style={{ background: js ? "#101426" : "#f7f8ff" }}
              />
            ) : (
              <pre className="error">{output.error}</pre>
            )}
          </div>
          {tab !== "Preview" && <Brief item={item} tab={tab} />}
        </section>
      </div>
      <Pager items={labs} item={item} />
    </div>
  );
}
