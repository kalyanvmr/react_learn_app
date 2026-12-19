import { useEffect, useState } from "react";
import style from "./style.module.css";

const DraggableList = () => {
  const [items, setItems] = useState<
    { id: number; name: string; website: string }[]
  >([]);

  const fetchUserData = async () => {
    const data = ["Sam", "Ira", "Jin", "Dev", "May"].map((name, i) => ({
      name,
      id: i + 1,
      website: name.toLowerCase() + ".test",
    }));
    setItems(data);
  };

  useEffect(() => {
    const savedItems = localStorage.getItem("savedList");
    if (savedItems) {
      setItems(JSON.parse(savedItems));
    } else {
      fetchUserData();
    }
  }, []);

  const handleDragStart = (e, index) => {
    e.dataTransfer.setData("itemIndex", index);
  };

  const [saved, setSaved] = useState(false);
  const saveList = () => {
    localStorage.setItem("savedList", JSON.stringify(items));
    setSaved(true);
  };

  const handleDragOver = (e) => {
    e.preventDefault(); // Necessary for allowing drop
  };

  const handleDrop = (e, dropIndex) => {
    //dropIndex gives where (which index) planning to drop
    //itemIndex gives which index item you are dragging
    const itemIndex = parseInt(e.dataTransfer.getData("itemIndex"));
    move(itemIndex, dropIndex);
  };
  const move = (itemIndex: number, dropIndex: number) => {
    if (
      Number.isInteger(itemIndex) &&
      itemIndex >= 0 &&
      itemIndex < items.length &&
      dropIndex !== itemIndex
    ) {
      const updatedItems = [...items];
      const item = updatedItems.splice(itemIndex, 1)[0];
      updatedItems.splice(dropIndex, 0, item);
      setItems(updatedItems);
      setSaved(false);
    }
  };

  return (
    <div className={style.container}>
      {items.slice(0, 5).map((item, index) => {
        return (
          <div
            key={item.id}
            draggable
            onDragStart={(e) => handleDragStart(e, index)}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, index)}
            className={style.listContainer}
          >
            <span className={style.userDetail}>{item.id}</span>
            <span className={style.userDetail}>{item.name}</span>
            <span className={style.userDetail}>{item.website}</span>
            <button disabled={!index} onClick={() => move(index, index - 1)}>
              ↑
            </button>
            <button
              disabled={index === items.length - 1}
              onClick={() => move(index, index + 1)}
            >
              ↓
            </button>
          </div>
        );
      })}
      <button className={style.saveBtn} onClick={saveList}>
        {saved ? "Saved in preview" : "Save List"}
      </button>
    </div>
  );
};

export default DraggableList;
