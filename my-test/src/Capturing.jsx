import React from "react";

const Capturing = () => {
  const parentClick = () => {
    console.log("parent kliklendi");
  };
  const childClick = () => {
    console.log("child kliklendi");
  };
  return (
    <div onClickCapture={parentClick}>
      <button onClickCapture={childClick}>Capturing Klik</button>
    </div>
  );
};

export default Capturing;
