import { useState } from "react";
import IngredientList from "./components/IngredientList/IngredientList";
import BurgerStack from "./components/BurgerStack/BurgerStack";
import "./index.css";

const App = () => {

  const availableIngredients = [
    { name: "Lettuce", color: "chartreuse" },
    { name: "Tomato", color: "tomato" },
    { name: "Cheese", color: "gold" },
    { name: "Beef Patty", color: "saddlebrown" },
    { name: "Bacon", color: "crimson" },
    { name: "Onion", color: "lightgray" },
    { name: "Pickles", color: "green" },
    { name: "Ketchup", color: "red" },
    { name: "Mayo", color: "white" },
    { name: "Bottom Bun", color: "burlywood" },
    { name: "Top Bun", color: "peru" },
  ];


  const [stack, setStack] = useState([]);

  
  const addToBurger = (ingredient) => {
    setStack([ingredient, ...stack]);
  };

 
  const removeFromBurger = (index) => {
    setStack(stack.filter((_, i) => i !== index));
  };

  return (
    <main>
      <h1>Burger Stacker</h1>
      <section className="burger-section">
        <IngredientList
          ingredients={availableIngredients}
          addToBurger={addToBurger}
        />
        <BurgerStack stack={stack} removeFromBurger={removeFromBurger} />
      </section>
    </main>
  );
};

export default App;

