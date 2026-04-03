import React, { useReducer } from "react";
import Reducer from "./Reducer";

const Count = () => {
  const [state, dispatch] = useReducer(Reducer, { count: 0 });
  return (
    <div>
      <p>Say:{state.count}</p>
      <button onClick={() => dispatch({ type: "increment" })}>+</button>
      <button onClick={() => dispatch({ type: "decrement" })}>-</button>
    </div>
  );
};

export default Count;
