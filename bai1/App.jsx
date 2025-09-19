import React, { useState } from "react";

function CounterDisplay({ value }) {
  return (
    <div style={{ margin: "20px 0" }}>
      <h1>Giá trị hiện tại: {value}</h1>
    </div>
  );
}

export default function App() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);

  return (
    <div style={{ padding: 24, fontFamily: "Arial, sans-serif" }}>
      <p><strong>Bài 1: Ứng dụng Đếm số</strong></p>

      <CounterDisplay value={count} />

      <div>
        <button onClick={decrement} style={{ marginRight: 8 }}>-</button>
        <button onClick={increment}>+</button>
      </div>
    </div>
  );
}
