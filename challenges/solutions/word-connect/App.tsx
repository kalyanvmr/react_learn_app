import { getConnectedGroups } from "./utils/helpers";
import { useCallback, useEffect, useState } from "react";
import Game from "./components/game";
import { ItemGroup } from "./utils/types";

import styles from "./styles.module.css";

const App = () => {
  const [groupSize, setGroupSize] = useState(2);
  const [itemCount, setItemCount] = useState(8);
  const [columns, setColumns] = useState(4);

  const [itemGroups, setItemsGroup] = useState<ItemGroup[]>([]);
  const [allItems, setAllItems] = useState<string[]>([]);

  const reset = useCallback(() => {
    const [newItemGroups, newAllItems] = getConnectedGroups(
      itemCount,
      groupSize,
    );
    setItemsGroup(newItemGroups);
    setAllItems(newAllItems);
  }, [setAllItems, itemCount, groupSize]);

  useEffect(reset, [itemCount, groupSize, reset]);

  return (
    <>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <label>
          groupSize {groupSize}
          <input
            type="range"
            min="2"
            max="4"
            step="1"
            value={groupSize}
            onChange={(e) => setGroupSize(Number(e.target.value))}
          />
        </label>
        <label>
          itemCount {itemCount}
          <input
            type="range"
            min="4"
            max="12"
            step="1"
            value={itemCount}
            onChange={(e) => setItemCount(Number(e.target.value))}
          />
        </label>
        <label>
          columns {columns}
          <input
            type="range"
            min="2"
            max="4"
            step="1"
            value={columns}
            onChange={(e) => setColumns(Number(e.target.value))}
          />
        </label>
      </div>

      <h3 className={styles.center}>
        Connect group of {groupSize} words by clicking on related words
      </h3>
      <Game
        itemGroups={itemGroups}
        allItems={allItems}
        columns={columns}
        groupSize={groupSize}
      />
      <div className={styles.center}>
        <button className={styles.reset} onClick={() => reset()}>
          Reset
        </button>
      </div>
    </>
  );
};

export default App;
