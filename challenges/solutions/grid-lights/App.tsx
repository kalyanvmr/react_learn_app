import React, { useEffect, useState } from "react";
import classes from "./styles.module.css";

function App() {
  const [selections, setSelections] = useState<number[][]>([]);
  const [gridSize, setGridSize] = useState(3);
  const [delay, setDelay] = useState(300);
  const cellCount = gridSize * gridSize;

  const [isUndoing, setUndoing] = useState(false);

  function onCellClick(e: React.MouseEvent<HTMLButtonElement>) {
    const { row, col } = e.currentTarget.dataset;
    setSelections((previous) => [...previous, [Number(row), Number(col)]]);
    if (selections.length + 1 === cellCount) setUndoing(true);
  }

  useEffect(() => {
    if (!isUndoing) return;
    if (!selections.length) {
      setUndoing(false);
      return;
    }
    const timer = setTimeout(
      () => setSelections((previous) => previous.slice(0, -1)),
      delay,
    );
    return () => clearTimeout(timer);
  }, [isUndoing, selections.length, delay]);

  useEffect(() => setSelections([]), [gridSize]);

  return (
    <div className={classes.wrapper}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <label>
          gridSize {gridSize}
          <input
            disabled={isUndoing}
            type="range"
            min="2"
            max="4"
            step="1"
            value={gridSize}
            onChange={(e) => setGridSize(Number(e.target.value))}
          />
        </label>
        <label>
          delay {delay}
          <input
            disabled={isUndoing}
            type="range"
            min="100"
            max="700"
            step="100"
            value={delay}
            onChange={(e) => setDelay(Number(e.target.value))}
          />
        </label>
      </div>

      <p>
        Click on cells to select them. Once all cells are selected, they will be
        unselected one by one in the reverse order they were selected.
      </p>

      <div
        className={classes.grid}
        style={{ "--grid-size": gridSize } as React.CSSProperties}
      >
        {Array.from({ length: gridSize }, (_, row) =>
          Array.from({ length: gridSize }, (_, col) => {
            const isSelected = selections.some(
              (s) => s[0] === row && s[1] === col,
            );
            return (
              <button
                key={`${row}-${col}`}
                type="button"
                className={isSelected ? classes.selected : ""}
                data-row={row}
                data-col={col}
                onClick={onCellClick}
                disabled={isSelected || isUndoing}
              />
            );
          }),
        )}
      </div>
    </div>
  );
}

export default App;
