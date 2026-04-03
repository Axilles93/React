import React, { useState } from "react";

const State = () => {
  const [firstname, setFirstname] = useState("sheyx");
  const [lastname, setLastname] = useState("samir");
  const handeClick = () => {
    setFirstname("rasim");
    setLastname("ismayil");
  };
  return (
    <div>
      <button onClick={handeClick}>deyisdir</button>
      <div>{firstname}</div>
      <div>{lastname}</div>
    </div>
  );
};

export default State;
