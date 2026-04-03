import React from "react";

const Button = ({ handclickBtn, content }) => {
  return (
    <div>
      <button
        style={{
          padding: "8px 10px",
          color: "white",
          backgroundColor: "green",
          borderRadius: "10px",
        }}
        onClick={handclickBtn}
      >
        {content}
      </button>
    </div>
  );
};

export default Button;
