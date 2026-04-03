import React, { useState } from "react";

const UseCustomsHook = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount((count) => count + 1);
  };
  const decrement = () => {
    setCount((prev) => prev - 1);
  };

  return { count, increment, decrement };
};

export default UseCustomsHook;
