"use client"
import { useState } from "react";

type LeButtonProps = {
  value: string;
  color: string;
  padding: number;
};

export default function LeButton({ value, color, padding }: LeButtonProps) {
  const [counter, setCounter] = useState(0);

  function increaseCounter() {
    setCounter(counter + 1);
  }

  return (
    <div style={{ width: 100, height: 100 }}>
      <button onClick={increaseCounter}>{value}</button>
      <span style={{ marginLeft: "10px", color: color, padding: padding }}>
        {counter}
      </span>
    </div>
  );
}
