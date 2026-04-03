import React from "react";
import UseCustomsHook from "./UseCustomsHook";

const Counter = () => {
  const { count, increment, decrement } = UseCustomsHook();

  return (
    <div>
      <button onClick={increment}>Artir</button>
      <button onClick={decrement}>Azalt</button>
      <p>{count}</p>
    </div>
  );
};

export default Counter;
