import React from "react";

const Bubbling = () => {
  const parentClick = () => {
    console.log("parent kliklendi");
  };
  const childClick = () => {
    console.log("child kliklendi");
  };
  return (
    <div onClick={parentClick}>
      <button onClick={childClick}>Bubbling Klik</button>
    </div>
  );
};

export default Bubbling;
