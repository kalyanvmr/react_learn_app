import React, { useRef } from "react";
import { ArrowRight, ChevronRight, Crown, X } from "lucide-react";
import logo from "./assets/crest.svg?inline";
import { levelInfo } from "./trainer/store";
import { prefersReducedMotion } from "./trainer/util";
import { count, course, streak } from "./model";
import { Meter } from "./ui";

export function Logo() {
  return <img className="club-logo" src={logo} width="41" height="41" alt="" />;
}

export function SeasonLabel() {
  return (
    <div className="season">
      <Crown size={19} strokeWidth={2.25} />
      Team of the Year
    </div>
  );
}

// Animate light and individual flecks separately from the painted stadium.
function Stadium() {
  return (
    <span className="stadium" aria-hidden="true">
      <span className="floodlight" />
      <span className="crest-art">
        <i className="flare" />
        <i className="flare" />
        <i className="flare" />
      </span>
      <span className="foil">
        {Array.from({ length: 16 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 37 + 5) % 100) + "%",
              animationDelay: -i * 0.53 + "s",
              animationDuration: 5 + (i % 5) + "s",
            }}
          />
        ))}
      </span>
    </span>
  );
}

function aimLight(event) {
  if (prefersReducedMotion()) return;
  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();
  card.style.setProperty("--lit-x", event.clientX - bounds.left + "px");
  card.style.setProperty("--lit-y", event.clientY - bounds.top + "px");
}

export function PlayerCard({ name }) {
  const ref = useRef(null);
  const level = levelInfo();
  return (
    <>
      <button
        className="open-card"
        aria-haspopup="dialog"
        onClick={() => ref.current.showModal()}
      >
        <Stadium />
        <span className="card-link">
          My player card <ChevronRight size={14} />
        </span>
      </button>
      <dialog
        className="player-card"
        ref={ref}
        aria-labelledby="player-name"
        onClick={(e) => {
          if (e.target === e.currentTarget) ref.current.close();
        }}
      >
        <div className="player-inner" onPointerMove={aimLight}>
          <button
            className="iconbtn dismiss"
            aria-label="Close player card"
            onClick={() => ref.current.close()}
          >
            <X size={19} />
          </button>
          <SeasonLabel />
          <div className="prize">
            <Stadium />
          </div>
          <h2 id="player-name">{name}</h2>
          <strong>Level {level.level}</strong>
          <dl>
            {[
              ["Total XP", level.xp],
              ["Lessons", count(course)],
              ["Day streak", streak()],
            ].map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <Meter value={level.pct} />
          <p>
            {level.max
              ? "Top level reached"
              : level.toNext + " XP to level " + (level.level + 1)}
          </p>
          <a
            className="herocta"
            href="#/progress"
            onClick={() => ref.current.close()}
          >
            View progress <ArrowRight size={17} />
          </a>
        </div>
      </dialog>
    </>
  );
}
