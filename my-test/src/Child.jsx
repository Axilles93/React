import React, { useCallback, useState } from "react";

const Child = () => {
  const [count, setCount] = useState(0);
  const [persons, setPersons] = useState(["Ramin"]);

  const addPersons = useCallback(() => {
    setPersons((previtems) => [...previtems, "Items"]);
  });
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
};

export default Child;
