import React, { useRef, useEffect, useState, useMemo } from "react";
import {
  Play,
  ArrowRight,
  Eye,
  RotateCcw,
  Copy,
  Check,
  ArrowLeft,
  CodeXml,
  Languages,
} from "lucide-react";
import { Heading, Pager, Draft, Mark, pad } from "./ui";
import {
  pages,
  labs,
  questions,
  predictions,
  tricks,
  go,
  book,
  storeContext,
} from "./model";

import { copyText, shuffle } from "./trainer/util";
import { lang, setLang } from "./trainer/i18n";
import { loadTools } from "./trainer/components/sandbox";
import * as lesson from "./trainer/views/lesson";
import * as library from "./trainer/views/catalog";
import * as training from "./trainer/views/training";
import * as progress from "./trainer/views/progress";
import * as playground from "./trainer/views/playground";
import { Statistics } from "./Home";
const views = { lessons: library, l: lesson, training, progress, playground };
export function Trainer({ path, item }) {
  const [language, update] = useState(lang);
  const root = useRef();
  const [page] = path.split("/");
  useEffect(() => {
    const [key, qs] = location.hash.slice(2).split("?");
    const [, id, tab] = key.split("/");
    if (page === "l" || page === "playground") loadTools();
    const el = document.createElement("div");
    root.current.replaceChildren(el);
    return views[page].render({
      ...storeContext,
      root: el,
      query: new URLSearchParams(qs),
      params: { id, tab, mode: id },
      setTitle: (title) => {
        document.title = title + " · ReactReady";
      },
    });
  }, [path, language]);
  return (
    <>
      <div className="row toolheading">
        <div className="kicker">
          {page === "progress" ? "Activity overview" : "React trainer"}
        </div>
        <div className="row">
          {item && <Mark item={item} label />}
          <button
            className="smallbtn"
            onClick={() => {
              setLang(language === "en" ? "fa" : "en");
              update(lang());
            }}
          >
            <Languages size={16} />
            {language === "en" ? "فارسی" : "English"}
          </button>
        </div>
      </div>
      {page === "progress" && <Statistics />}
      <div
        className="rt"
        lang={language}
        dir={language === "en" ? "ltr" : "rtl"}
        ref={root}
      />
    </>
  );
}
export function Back({ route, text, children }) {
  return (
    <div className="row toolheading">
      <a className="textlink" href={"#/" + route}>
        <ArrowLeft size={16} />
        {text}
      </a>
      {children}
    </div>
  );
}
function RenderText({ html }) {
  return <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />;
}
export function CodeBlock({ code, title }) {
  const [copied, set] = useState(false);
  return (
    <div className="codebox">
      <div className="row">
        <span>{title}</span>
        <button
          className="iconbtn"
          aria-label="Copy code"
          onClick={async () => {
            const ok = await copyText(code);
            set(ok !== false);
            setTimeout(() => set(false), 1500);
          }}
        >
          {copied ? <Check size={15} /> : <Copy size={15} />}
        </button>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}
export function Reader({ item }) {
  const target = labs.find((l) => l.guide === item.path);
  return (
    <div className="readwidth">
      <Back text="Study library" route="library">
        <Mark item={item} label />
      </Back>
      <div className="row wrap readerbar">
        <span className="kicker">{item.groupName}</span>
        <select
          aria-label="Jump to page"
          value={item.path}
          onChange={(e) => go(e.target.value)}
        >
          {book.names.map((g, n) => (
            <optgroup key={g} label={g}>
              {pages
                .filter((p) => p.group === n)
                .map((p) => (
                  <option key={p.path} value={p.path}>
                    {p.title}
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
      </div>
      {target && (
        <a className="smallbtn primary" href={"#/" + target.path}>
          <CodeXml size={17} />
          Open in code lab
        </a>
      )}
      <article className="panel reading">
        {target &&
          [
            ["Starter files", target.starter],
            ["Tests", target.tests],
            ["Reference solution", target.solution],
          ].map(([label, files]) => (
            <details key={label}>
              <summary>{label}</summary>
              {Object.entries(files).map(([name, code]) => (
                <CodeBlock key={name} title={name} code={code} />
              ))}
            </details>
          ))}
        <RenderText html={item.html} />
      </article>
      {item.group === 5 && (
        <Draft item={item} placeholder="Save your notes for this round…" />
      )}
      <Pager items={pages} item={item} />
    </div>
  );
}
export function Question({ item }) {
  const [show, reveal] = useState(false);
  return (
    <div className="readwidth">
      <Back route="questions" text="Question bank">
        <Mark item={item} label />
      </Back>
      <div className="panel reading">
        <div className="kicker">
          {pad(item.number)} / {questions.length} &nbsp; · &nbsp;{" "}
          {item.groupName} &nbsp; · &nbsp; {item.level} {item.type}
        </div>
        <h2 className="prompt">{item.prompt}</h2>
        {item.code && (
          <CodeBlock code={item.code} title={item.codeLang || "Code"} />
        )}
        <Draft item={item} />
        <button className="smallbtn primary" onClick={() => reveal(!show)}>
          <Eye size={16} />
          {show ? "Hide answer" : "Reveal answer"}
        </button>
        {show && (
          <div className="prose reveal">
            <h3>What a strong answer covers</h3>
            <ul>
              {item.keyPoints.map((k, i) => (
                <li key={i}>{k}</li>
              ))}
            </ul>
            {item.followUps?.length > 0 && (
              <>
                <h3>Interview follow-ups</h3>
                {item.followUps.map((f, i) => (
                  <p key={i}>
                    {i + 1}. {f}
                  </p>
                ))}
              </>
            )}
            <h3>Further reading</h3>
            {item.sources.map((s, i) => (
              <p key={i}>
                <a href={s.url} target="_blank" rel="noreferrer">
                  {s.label} ↗
                </a>
              </p>
            ))}
          </div>
        )}
      </div>
      <Pager items={questions} item={item} />
    </div>
  );
}
function Demo({ q }) {
  const frame = useRef(),
    log = useRef();
  const [stopped, set] = useState(false);
  useEffect(() => {
    const logs = log.current,
      win = frame.current;
    const handle = (e) => {
      if (e.source !== win.contentWindow || typeof e.data?.text !== "string")
        return;
      const line =
        (e.data.tag === "log" ? "" : e.data.tag + " · ") + e.data.text;
      logs.textContent = (logs.textContent + line + "\n").slice(-6000);
      logs.scrollTop = logs.scrollHeight;
    };
    window.addEventListener("message", handle);
    const runner = [
      'const send=(tag,...a)=>parent.postMessage({tag,text:a.map(x=>typeof x==="object"?JSON.stringify(x):String(x)).join(" ")},"*");',
      'console.log=(...a)=>send("log",...a);console.error=(...a)=>send("error",...a);window.alert=x=>send("alert",x);window.onerror=m=>send("error",m);',
      tricks.runtime,
      "(function(){const module={exports:{}};const require=name=>modules[name];",
      q.program,
      "root.render(modules.react.createElement(modules.react.StrictMode,null,modules.react.createElement(module.exports." +
        q.component +
        ")));})();",
    ].join("\n");
    win.srcdoc =
      '<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; script-src \'unsafe-inline\'"><style>body{padding:6px;font:15px system-ui;color:#e9e7ff;color-scheme:dark}button,input,select{font:inherit;padding:8px;margin:3px;border-radius:7px;max-width:95%;border:1px solid #8473cd}button{background:#5945bc;color:white;cursor:pointer}button:disabled{opacity:.5}</style><div id="root"></div><script>' +
      runner.replace(/<\/script/gi, "<\\/script") +
      "</script>";
    const timeout = setTimeout(() => set(true), 60000);
    return () => {
      window.removeEventListener("message", handle);
      clearTimeout(timeout);
    };
  }, [q]);
  return (
    <>
      <h4 className="kicker">Live component</h4>
      {stopped ? (
        <p>Paused after one minute. Restart to try again.</p>
      ) : (
        <iframe
          ref={frame}
          className="example"
          sandbox="allow-scripts"
          title="Component preview"
        />
      )}
      <h4 className="kicker">Console</h4>
      <pre className="logs" ref={log} />
    </>
  );
}
export function Trick({ item }) {
  const [run, setRun] = useState(0);
  return (
    <>
      <Back route="tricks" text="Predict output">
        <Mark item={item} label />
      </Back>
      <div className="kicker">
        {item.name} · {pad(item.number)} of {predictions.length}
      </div>
      <Heading title={item.title}>
        <select
          aria-label="Select prediction"
          value={item.path}
          onChange={(e) => go(e.target.value)}
        >
          {predictions.map((q) => (
            <option key={q.path} value={q.path}>
              {q.number}. {q.title}
            </option>
          ))}
        </select>
      </Heading>
      <div className="split">
        <CodeBlock
          code={item.source}
          title={item.id.split("/").pop() + " · React 19 production"}
        />
        <div className="panel reading response">
          <h3 dangerouslySetInnerHTML={{ __html: item.prompt }} />
          <Draft item={item} placeholder="What do you expect to happen?" />
          <div className="row wrap">
            <button
              className="smallbtn primary"
              onClick={() => setRun(run + 1)}
            >
              {run ? (
                <>
                  <RotateCcw size={16} />
                  Restart demo
                </>
              ) : (
                <>
                  <Play size={16} />
                  Reveal answer
                </>
              )}
            </button>
            {run > 0 && (
              <button className="smallbtn" onClick={() => setRun(0)}>
                Hide answer
              </button>
            )}
          </div>
          {run > 0 && (
            <div className="reveal">
              <Demo key={run} q={item} />
              <RenderText html={item.body} />
            </div>
          )}
        </div>
      </div>
      <Pager items={predictions} item={item} />
    </>
  );
}

export function StackAnswer({ item, items }) {
  const [show, set] = useState(false);
  const [choice, answer] = useState("");
  const l = item.lesson,
    core = item.type === "Concept";
  const options = useMemo(() => shuffle([l.right, l.b, l.c]), [l]);
  return (
    <div className="readwidth">
      <Back route="answers" text="Full-stack Q&A">
        <Mark item={item} label />
      </Back>
      <div className="panel reading">
        <div className="kicker">
          {item.number} / {items.length} · {item.groupName} · {item.type}
        </div>
        <h2 className="prompt">{item.q}</h2>
        {core && <CodeBlock code={item.code} title={l.name} />}
        <Draft
          item={item}
          placeholder="How would you answer in the interview?"
        />
        <button className="smallbtn primary" onClick={() => set(!show)}>
          <Eye size={16} />
          {show ? "Hide answer" : "Reveal answer"}
        </button>
        {show && (
          <div className="reveal">
            <h3>Sample answer</h3>
            <p>{item.a}</p>
            {!core && item.code && (
              <CodeBlock code={item.code} title="Reference solution" />
            )}
            {item.check && <p>{item.check}</p>}
            <h3>{l.name}</h3>
            <p>{l.lesson}</p>
            {!core && <CodeBlock code={l.code} title="Related example" />}
            <h3>Quick check</h3>
            <p>{l.test}</p>
            <div className="checks">
              {options.map((x) => (
                <button
                  key={x}
                  onClick={() => answer(x)}
                  className={
                    "smallbtn " +
                    (choice === x
                      ? choice === l.right
                        ? "green"
                        : "incorrect"
                      : "")
                  }
                >
                  {x}
                </button>
              ))}
            </div>
            {choice && (
              <div role="status">
                <p>
                  {choice === l.right
                    ? "Correct. " + l.why
                    : "Try once more. Read the example one line at a time."}
                </p>
              </div>
            )}
            <div className="chips">
              {items
                .filter((x) => x.lesson === l && x !== item)
                .map((q) => (
                  <a key={q.path} className="textlink" href={"#/" + q.path}>
                    {q.type} · {q.q}
                    <ArrowRight size={13} />
                  </a>
                ))}
            </div>
          </div>
        )}
      </div>
      <Pager item={item} items={items} />
    </div>
  );
}
