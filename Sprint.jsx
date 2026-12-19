import React, { useState } from "react";
import { Zap, Check, ArrowRight, Trophy, X } from "lucide-react";
import { interview } from "./interviews";
function mix(values) {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
function round(pool) {
  return mix(pool)
    .slice(0, 5)
    .map((l) => ({ ...l, choices: mix([l.right, l.b, l.c]) }));
}
export default function Sprint({ pool, close }) {
  const [items, setItems] = useState(() => round(pool));
  const [index, I] = useState(0),
    [pick, A] = useState(null),
    [misses, M] = useState([]);
  const [combo, C] = useState(0);
  const l = items[index];
  function restart(target) {
    setItems(round(target));
    I(0);
    M([]);
    C(0);
    A(null);
  }
  return (
    <section className="sprint panel">
      <div className="between">
        <label className="caption">
          <Zap size={17} />
          Recall sprint
        </label>
        <button aria-label="Close sprint" onClick={close}>
          <X size={18} />
        </button>
      </div>
      {l ? (
        <>
          <div className="between">
            <strong>
              {index + 1} / {items.length} · {l.name}
            </strong>
            <span>{combo} in a row</span>
          </div>
          <progress max={items.length} value={index + (pick ? 1 : 0)} />
          <h3>{l.test}</h3>
          <pre>{l.code}</pre>
          {l.choices.map((choice, i) => (
            <button
              className={
                "option " +
                (!pick
                  ? ""
                  : choice === l.right
                    ? "good"
                    : pick === choice
                      ? "bad"
                      : "")
              }
              key={choice}
              disabled={!!pick}
              onClick={() => {
                A(choice);
                if (choice === l.right) C(combo + 1);
                else {
                  M([...misses, l]);
                  C(0);
                }
              }}
            >
              {String.fromCharCode(65 + i)}. {choice}
            </button>
          ))}
          {pick && (
            <div className="model" role="status">
              <strong>
                {pick === l.right ? "Correct!" : "Answer: " + l.right}
              </strong>
              <p>{l.why}</p>
              <details>
                <summary>How to explain this in an interview</summary>
                <p>{interview[l.id].answer}</p>
              </details>
              <button
                className="primary"
                onClick={() => {
                  I(index + 1);
                  A(null);
                }}
              >
                {index === items.length - 1 ? "See results" : "Next challenge"}{" "}
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </>
      ) : (
        <>
          <Trophy color="#6945dc" size={35} />
          <h2>
            {items.length - misses.length} of {items.length} correct
          </h2>
          {misses.map((x) => (
            <p key={x.id}>
              <strong>{x.name}</strong> — {x.why}
            </p>
          ))}
          <div className="filters">
            {misses.length > 0 && (
              <button className="primary" onClick={() => restart(misses)}>
                Retry missed
              </button>
            )}
            <button className="soft" onClick={() => restart(pool)}>
              New sprint
            </button>
          </div>
        </>
      )}
    </section>
  );
}
