const BurgerStack = ({ stack, removeFromBurger }) => {
  return (
    <div className="burger-stack">
      <h2>Your Burger</h2>
      <ul>
        {stack.map((ingredient, index) => (
          <li
            key={index}
            style={{ backgroundColor: ingredient.color }}
          >
            {ingredient.name}
            <button onClick={() => removeFromBurger(index)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BurgerStack;