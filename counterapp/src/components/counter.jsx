import { useState } from "react";
import Button from "./Button";

function Counter({ intial }) {
  const [count, setCount] = useState(intial);
  const increment = () => {
    setCount(count + 1);
  };
  const decrement = () => {
    setCount(count - 1);
  };
  const reset = () => {
    setCount(0);
  };

  return (
    <div>
      <h1>Counter App</h1>
      <h2>{count}</h2>
      <Button type="+" onClick={increment} />
      <Button type="-" onClick={decrement} />
      <Button type="reset" onClick={reset} />
    </div>
  );
}

export default Counter;
