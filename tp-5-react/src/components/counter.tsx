import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState<number>(0);

  function increment() {
    setCount((prev) => prev + 1);
  }

  function decrement() {
    setCount((prev) => prev - 1);
  }

  return (
    <div>
      <h2>Compteur : {count}</h2>
      <button style={{background: "black", borderRadius: "15px", padding: "15px", gap: "12px", marginTop: "10px"}} onClick={increment}>+1</button>
      <button style={{background: "black", borderRadius: "15px", padding: "15px", gap: "12px", marginTop: "10px"}} onClick={decrement}>-1</button>
    </div>
  );
}
