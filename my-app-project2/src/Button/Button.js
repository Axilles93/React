import React from "react";
import "../Button/Button.css";

const Button = (props) => {
  const { content, handleClick } = props;

  return (
    <div>
      <button onClick={handleClick}>{content}</button>
    </div>
  );
};

export default Button;
