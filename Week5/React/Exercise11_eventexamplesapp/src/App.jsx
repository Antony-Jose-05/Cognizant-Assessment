import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");
  const [inr, setInr] = useState(90);
  const [eur, setEur] = useState("");

  const handleIncrement = () => {
    setCount((value) => value + 1);
    setMessage("Hello! Counter increased");
  };

  const handleConvert = () => {
    setEur((Number(inr) / 90).toFixed(2));
  };

  return (
    <div>
      <h2>Counter: {count}</h2>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={() => setCount((value) => value - 1)}>Decrement</button>
      <button onClick={() => setMessage("Welcome to React events")}>Say Welcome</button>
      <button onClick={() => setMessage("I was clicked")}>OnPress</button>
      <p>{message}</p>
      <h3>Currency Convertor</h3>
      <input type="number" value={inr} onChange={(event) => setInr(event.target.value)} />
      <button onClick={handleConvert}>Convert</button>
      <p>EUR: {eur}</p>
    </div>
  );
}
