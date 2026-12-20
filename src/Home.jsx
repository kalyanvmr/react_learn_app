import React, { useState } from "react";
import {
  ArrowRight,
  ChevronRight,
  Play,
  ArrowUpRight,
  CalendarDays,
  Check,
  CheckCircle2,
  Target,
  GraduationCap,
  Zap,
} from "lucide-react";
import { PlayerCard, SeasonLabel } from "./Championship";
import { Meter, ItemRow, pad } from "./ui";
import {
  course,
  predictions,
  labs,
  meta,
  questions,
  answers,
  pages,
  categories,
  count,
  pct,
  day,
  done,
  recent,
} from "./model";
import { store } from "./trainer/store";
const titles = [
  ["React", "Foundations"],
  ["Hooks &", "Data Flow"],
  ["Patterns &", "Performance"],
  ["Concurrent", "React"],
];
const modes = [
  ["lab", "Code lab", labs.length + " challenges"],
  ["tricks", "Predict output", predictions.length + " puzzles"],
  ["training/quiz", "Quick quiz", meta.questionCount + " questions"],
  ["mock", "Mock interview", questions.length + " questions"],
];
function Practice() {
  return (
    <div className="modes">
      {modes.map(([url, title, sub]) => (
        <a key={url} className="mode" href={"#/" + url}>
          <div className="modetop">
            <span className="reward-icon" aria-hidden="true" />
            <ArrowUpRight size={19} />
          </div>
          <h3>{title}</h3>
          <span>{sub}</span>
        </a>
      ))}
    </div>
  );
}
function Hero({ name }) {
  const last = recent().find((x) => x.l);
  const active =
    last && !done(last) ? last : course.find((x) => !done(x)) || course[0];
  const level = categories.findIndex((c) => c.id === active.group);
  const section = course.filter((x) => x.group === active.group);
  const [first, second] = titles[level];
  return (
    <div className="heroart">
      <PlayerCard name={name} />
      <div className="herocopy">
        <div className="lesson-caption">
          <SeasonLabel />
          <h2 className={first.length + second.length > 18 ? "long-title" : ""}>
            {first} <span>{second}</span>
          </h2>
          <p>
            <span>Lesson {pad(active.number)}</span>
            <i />
            {active.title}
          </p>
        </div>
        <div className="heroprogress">
          <Meter value={pct(section)} />
          <b>
            {count(section)}/{section.length} lessons
          </b>
        </div>
        <div className="row start">
          <a className="herocta" href={"#/" + active.path}>
            <Play size={15} fill="currentColor" />
            {last ? "Continue lesson" : "Start learning"}
          </a>
          <a className="textlink" href="#/lessons">
            View path
            <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </div>
  );
}
function Weekly() {
  const state = store.get();
  const today = new Date();
  const [focus, setFocus] = useState(0);
  const days = Array.from({ length: 7 }, (_, i) => i - 6);
  const total = days.reduce((n, d) => n + (state.days[day(d)] || 0), 0);
  return (
    <div className="panel week">
      <div className="row">
        <h3>Weekly activity</h3>
        <CalendarDays size={18} />
      </div>
      <div className="weekdata">
        {days.map((d) => {
          const date = new Date(today);
          date.setDate(today.getDate() + d);
          const key = day(d);
          return (
            <button
              key={d}
              className={
                (d === focus ? "current " : "") +
                (state.days[key] !== undefined ? "earned" : "")
              }
              onClick={() => setFocus(d)}
              aria-label={key + " · " + (state.days[key] || 0) + " XP"}
            >
              <span>
                {date.toLocaleDateString("en", { weekday: "narrow" })}
              </span>
              <i>
                {state.days[key] !== undefined ? (
                  <Check size={15} />
                ) : (
                  date.getDate()
                )}
              </i>
            </button>
          );
        })}
      </div>
      <div className="row weekfoot">
        <span>
          <Zap size={16} fill="currentColor" />
          {total} XP this week
        </span>
        <span>
          {focus === 0 ? "Today" : day(focus).slice(5)} ·{" "}
          {state.days[day(focus)] || 0} XP
        </span>
      </div>
    </div>
  );
}
export function Statistics() {
  return (
    <div className="stats">
      {[
        ["Learning path", course, "lessons", "purple"],
        ["Study library", pages, "library pages", "sky"],
        ["Code lab", labs, "challenges", "teal"],
        ["Predict output", predictions, "predictions", "peach"],
        ["Questions", [...questions, ...answers], "reviewed", "rose"],
      ].map(([name, items, sub, color]) => (
        <div key={name} className={"panel " + color}>
          <h4>{name}</h4>
          <strong>
            {count(items)} <small>/ {items.length}</small>
          </strong>
          <Meter value={pct(items)} />
        </div>
      ))}
    </div>
  );
}
export default function Home({ name }) {
  const recentList = recent();
  const upcoming = (recentList.length ? recentList : course).slice(0, 3);
  const daily =
    predictions[Math.floor(Date.parse(day()) / 86400000) % predictions.length];
  return (
    <>
      <div className="welcome row">
        <div>
          <h1>
            {recentList.length ? "Welcome back" : "Welcome"},{" "}
            <span>{name}!</span>
          </h1>
          <p>
            {recentList.length
              ? "Pick up where you left off or try a new challenge."
              : "Ready to sharpen your React skills today?"}
          </p>
        </div>
        <a
          className="daily"
          title="Daily challenge"
          aria-label="Daily challenge"
          href={"#/" + daily.path}
        >
          {done(daily) ? <CheckCircle2 size={17} /> : <Target size={17} />}
          {done(daily) ? "Daily challenge done" : "Daily challenge"}
          <ChevronRight size={15} />
        </a>
      </div>
      <Hero name={name} />
      <div className="sectionlabel row">
        <h2>Practice arena</h2>
        <a className="textlink" href="#/training">
          All training modes
          <ArrowRight size={15} />
        </a>
      </div>
      <Practice />
      <div className="dashgrid">
        <section className="panel next">
          <div className="row">
            <h3>{recentList.length ? "Recently opened" : "Up next"}</h3>
            <a
              className="textlink"
              href={recentList.length ? "#/recent" : "#/lessons"}
            >
              View all
              <ArrowRight size={14} />
            </a>
          </div>
          {upcoming.map((item, i) => (
            <ItemRow
              key={item.path}
              item={item}
              compact
              index={recentList.length ? undefined : i}
            />
          ))}
        </section>
        <div>
          <Weekly />
          <a className="panel callout" href="#/questions?level=senior">
            <span className="square rose">
              <GraduationCap size={23} />
            </span>
            <div className="grow">
              <h4>Senior interview prep</h4>
              <span className="sub">
                {questions.filter((q) => q.level === "senior").length}{" "}
                senior-level questions
              </span>
            </div>
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </>
  );
}
