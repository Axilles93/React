import React from "react";
import "../src/Button.css";

const Button = () => {
  const val = 0;
  const click = (val) => {
    console.log(val, "klik edildi");
  };
  return (
    <div>
      <button onClick={() => click(val)}>Click me</button>
    </div>
  );
};

export default Button;
