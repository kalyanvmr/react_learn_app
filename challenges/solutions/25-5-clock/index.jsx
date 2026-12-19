import { useEffect, useState } from "react";
import styles from "./Style.module.css";

export default function Clock() {
  const [minutes, setMinutes] = useState({ work: 25, break: 5 });
  const [phase, setPhase] = useState("work");
  const [remaining, setRemaining] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    if (remaining === 0) {
      const next = phase === "work" ? "break" : "work";
      setPhase(next);
      setRemaining(minutes[next] * 60);
      return;
    }
    const timer = setTimeout(() => setRemaining((value) => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [minutes, phase, running, remaining]);
  function reset() {
    setRunning(false);
    setPhase("work");
    setRemaining(minutes.work * 60);
  }
  return (
    <div className={styles.container}>
      <div className={styles.clockWrapper}>
        <div className={styles.timeSection} style={{ flexWrap: "wrap" }}>
          {Object.entries(minutes).map(([name, n]) => (
            <label key={name}>
              {name} (min)
              <input
                type="number"
                min="1"
                max="60"
                disabled={running}
                value={n}
                onChange={(e) => {
                  const value = Math.max(
                    1,
                    Math.min(60, Math.floor(+e.target.value)),
                  );
                  setMinutes({ ...minutes, [name]: value });
                  if (name === phase) setRemaining(value * 60);
                }}
              />
            </label>
          ))}
        </div>
        <div className={styles.timerDisplay}>
          <p>{phase}</p>
          <p>
            <span>
              {String(Math.floor(remaining / 60)).padStart(2, "0")}:
              {String(remaining % 60).padStart(2, "0")}
            </span>
          </p>
          <div className={styles.buttonGroup} style={{ gap: 18 }}>
            <button onClick={() => setRunning((on) => !on)}>
              {running ? "Pause" : "Start"}
            </button>
            <button onClick={reset}>Reset</button>
          </div>
        </div>
      </div>
    </div>
  );
}
