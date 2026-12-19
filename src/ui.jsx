import React, { useState, useRef, useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronRight,
  Search,
  Shuffle,
  X,
  BookOpen,
  Braces,
  CodeXml,
  Layers,
  MessageCircleQuestion,
  FileText,
} from "lucide-react";
import { store } from "./trainer/store";
import {
  all,
  count,
  matches,
  points,
  go,
  done,
  random,
  recent,
  saved,
} from "./model";
export const pad = (n) => String(n).padStart(2, "0");
export function Heading({ title, info, children }) {
  return (
    <div className="row heading">
      <div>
        <h1>{title}</h1>
        {info && <p>{info}</p>}
      </div>
      {children}
    </div>
  );
}
export function Meter({ value }) {
  return (
    <div className="meterline" aria-hidden="true">
      <span style={{ width: value + "%" }} />
    </div>
  );
}
export function Mark({ item, label = false }) {
  const active = !!store.get().saved[item.path];
  return (
    <button
      className={"smallbtn bookmark " + (active ? "active" : "")}
      title={active ? "Remove bookmark" : "Bookmark"}
      aria-pressed={active}
      onClick={() => store.bookmark(item.path)}
    >
      <Bookmark size={17} fill={active ? "currentColor" : "none"} />
      {label && (active ? "Saved" : "Save")}
    </button>
  );
}
export function Complete({ item }) {
  return (
    <button
      className={"smallbtn " + (done(item) ? "green" : "primary")}
      onClick={() => store.complete([item.path], points(item), true)}
      aria-pressed={done(item)}
    >
      {done(item) ? (
        <>
          <CheckCircle2 size={17} />
          Completed
        </>
      ) : (
        <>
          <Check size={17} />
          Mark complete
          {!store.get().rewarded[item.path] && " · +" + points(item) + " XP"}
        </>
      )}
    </button>
  );
}
export function Pager({ items, item, label = "Next" }) {
  const i = items.indexOf(item),
    prev = items[i - 1],
    next = items[i + 1];
  return (
    <div className="row wrap pagerow">
      {prev ? (
        <a href={"#/" + prev.path} className="smallbtn" title={prev.title}>
          <ArrowLeft size={16} />
          Previous
        </a>
      ) : (
        <span />
      )}
      <Complete item={item} />
      {next ? (
        <a href={"#/" + next.path} title={next.title} className="smallbtn">
          {label}
          <ArrowRight size={16} />
        </a>
      ) : (
        <a className="smallbtn" href="#/">
          Dashboard
          <ArrowRight size={16} />
        </a>
      )}
    </div>
  );
}
export const glyphs = {
  Lesson: [BookOpen, "purple"],
  "Code lab": [CodeXml, "teal"],
  Prediction: [Layers, "peach"],
  Question: [MessageCircleQuestion, "rose"],
  "Study guide": [FileText, "purple"],
  "Interview round": [Braces, "sky"],
};
export function ItemRow({ item, index, compact = false, focus = false }) {
  const [Icon, color] = glyphs[item.kind];
  return (
    <div className={"itemrow " + (focus ? "focused" : "")}>
      <a href={"#/" + item.path} className="itemmain">
        {index !== undefined ? (
          <span className={"itemnum " + (done(item) ? "green" : "")}>
            {done(item) ? <Check size={17} /> : pad(index + 1)}
          </span>
        ) : (
          <span className={"square " + color}>
            <Icon size={19} />
          </span>
        )}
        <div className="grow">
          <div className="itemtitle">{item.title}</div>
          <div className="sub">
            {[item.kind, item.groupName || item.group, item.level, item.type]
              .filter(Boolean)
              .join("  ·  ")}
          </div>
        </div>
        {done(item) && index === undefined && (
          <CheckCircle2 size={17} className="green" />
        )}
        {compact && <ChevronRight size={17} />}
      </a>
      {!compact && <Mark item={item} />}
    </div>
  );
}
export function SearchDialog({ close }) {
  const [term, setTerm] = useState(""),
    [sel, setSel] = useState(0);
  const dialog = useRef();
  useEffect(() => {
    const d = dialog.current;
    d.showModal();
    return () => d.close();
  }, []);
  const last = recent(),
    list = term.trim()
      ? matches(all, term)
      : [...new Set([...last, ...[all[0], all[2], all[6], all[4]]])].slice(
          0,
          6,
        );
  useEffect(() => {
    dialog.current
      .querySelector(".focused")
      ?.scrollIntoView({ block: "nearest" });
  }, [sel, term]);
  return (
    <dialog
      className="finder"
      ref={dialog}
      onCancel={close}
      onClick={(e) => {
        if (e.target === dialog.current || e.target.closest("a")) close();
      }}
    >
      <div>
        <div className="searchfield">
          <Search size={20} />
          <input
            autoFocus
            placeholder="Find a lesson, topic or question…"
            value={term}
            onChange={(e) => {
              setTerm(e.target.value);
              setSel(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && list[sel]) {
                go(list[sel].path);
                close();
              }
              if (["ArrowDown", "ArrowUp"].includes(e.key) && list.length) {
                e.preventDefault();
                setSel(
                  (sel + list.length + (e.key === "ArrowDown" ? 1 : -1)) %
                    list.length,
                );
              }
            }}
          />
          <button onClick={close} className="iconbtn" aria-label="Close search">
            <X size={18} />
          </button>
        </div>
        <div className="kicker">
          {term.trim()
            ? list.length + " results"
            : last.length
              ? "Recently opened & suggested"
              : "Suggested lessons"}
        </div>
        <div className="results">
          {list.map((item, i) => (
            <ItemRow key={item.path} item={item} compact focus={i === sel} />
          ))}
          {!list.length && (
            <p className="empty">Try a different topic, like state or JSX.</p>
          )}
        </div>
      </div>
    </dialog>
  );
}
export function Catalog({
  title,
  info,
  items,
  groups,
  groupBy = "groupName",
  filters = [],
  initial = "",
  children,
}) {
  const [term, setTerm] = useState(""),
    [group, setGroup] = useState(initial),
    [pending, setPending] = useState(false),
    [options, setOptions] = useState({});
  const [limit, setLimit] = useState(40);
  const list = matches(
    items.filter(
      (x) =>
        (!pending || !done(x)) &&
        (!group || x[groupBy] === group) &&
        Object.keys(options).every((k) => !options[k] || options[k] === x[k]),
    ),
    term,
  );
  const selectOptions = (key) => [
    ...new Set(items.map((x) => x[key]).filter(Boolean)),
  ];
  return (
    <>
      <Heading title={title} info={info}>
        {!!items.length && (
          <button
            className="smallbtn"
            disabled={!list.length}
            onClick={() => go(random(list).path)}
          >
            <Shuffle size={16} />
            Surprise me
          </button>
        )}
      </Heading>
      {children}
      <div className="row wrap tools">
        <div className="searchfield grow">
          <Search size={18} />
          <input
            type="search"
            placeholder={"Search " + title.toLowerCase()}
            value={term}
            onChange={(e) => setTerm(e.target.value)}
          />
        </div>
        {filters.map((key) => (
          <select
            key={key}
            aria-label={key}
            value={options[key] || ""}
            onChange={(e) => setOptions({ ...options, [key]: e.target.value })}
          >
            <option value="">
              All {key === "groupName" ? "topics" : key + "s"}
            </option>
            {selectOptions(key).map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        ))}
        <button
          className={"smallbtn " + (pending ? "active" : "")}
          aria-pressed={pending}
          onClick={() => setPending(!pending)}
        >
          {pending ? <Check size={16} /> : null}Unfinished
        </button>
      </div>
      {groups && (
        <div className="chips">
          {["", ...groups].map((g) => (
            <button
              key={g}
              className={g === group ? "selected" : ""}
              onClick={() => setGroup(g)}
            >
              {g || "All"}{" "}
              <small>
                {g
                  ? items.filter((i) => i[groupBy] === g).length
                  : items.length}
              </small>
            </button>
          ))}
        </div>
      )}
      <div className="row resultinfo">
        <span>{list.length} items</span>
        <span>
          {count(items)} of {items.length} completed
        </span>
      </div>
      <section className="panel list">
        {list.slice(0, limit).map((item) => (
          <ItemRow key={item.path} item={item} />
        ))}
        {!list.length && (
          <div className="empty">
            {items.length
              ? "No matches. Try changing the filters."
              : "Use the bookmark icon to save practice for later."}
          </div>
        )}
        {limit < list.length && (
          <button className="more" onClick={() => setLimit(limit + 40)}>
            Show more
            <ArrowUpRight size={16} />
          </button>
        )}
      </section>
    </>
  );
}
export function Draft({
  item,
  placeholder = "Write your answer before revealing the key points…",
}) {
  const [answer, setAnswer] = useState(() => store.loadDraft(item.path) || "");
  return (
    <textarea
      className="draft"
      rows="5"
      placeholder={placeholder}
      aria-label={placeholder}
      value={answer}
      onChange={(e) => {
        setAnswer(e.target.value);
        store.saveDraft(item.path, e.target.value);
      }}
    />
  );
}
