import { useState, useEffect } from "react";
import styles from "./Food.module.css";
import Food from "./Food";
import Dialog from "./Dialog";
export default function App() {
  const [data, setData] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const meals = [
        [
          "Tomato toast",
          "🍅",
          "Tomato",
          "Bread",
          "Toast the bread. Top with sliced tomato, olive oil and salt.",
        ],
        [
          "Mango bowl",
          "🥭",
          "Mango",
          "Yogurt",
          "Dice the mango, stir into yogurt and serve chilled.",
        ],
        [
          "Berry oats",
          "🫐",
          "Blueberries",
          "Oats",
          "Simmer the oats with water until soft. Fold in fresh berries.",
        ],
      ];
      const [strMeal, icon, strIngredient1, strIngredient2, strInstructions] =
        meals.filter((meal) => meal[0] !== data?.strMeal)[
          Math.floor(Math.random() * (data ? 2 : 3))
        ];
      const strMealThumb =
        "data:image/svg+xml," +
        encodeURIComponent(
          '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200"><rect width="320" height="200" fill="#fff0d6"/><text x="96" y="148" font-size="118">' +
            icon +
            "</text></svg>",
        );
      setData({
        strMeal,
        strMealThumb,
        strIngredient1,
        strIngredient2,
        strInstructions,
        strMeasure1: "1 serving",
        strMeasure2: "1 serving",
        strTags: "Quick,Vegetarian",
      });
    } catch (error) {
      console.error("Error on fetching data: ", error);
    }
  };

  const handleButtonClick = () => {
    fetchData();
  };

  const handleOpenDialog = () => {
    setIsOpen(true);
  };

  const handleCloseDialog = () => {
    setIsOpen(false);
  };

  return (
    <div className={styles.App}>
      <h1>Are you hungry 😋</h1>
      <button className={styles["foodBtn"]} onClick={handleButtonClick}>
        Another food 🍛
      </button>

      {isOpen && <Dialog data={data} handleCloseDialog={handleCloseDialog} />}
      {data && <Food data={data} handleOpenDialog={handleOpenDialog} />}
    </div>
  );
}
