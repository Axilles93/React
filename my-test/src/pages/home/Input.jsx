import React, { useState } from "react";

const Input = () => {
  const [text, setText] = useState("");
  return (
    <div style={{ padding: "20px" }}>
      <form action="">
        <input
          type="text"
          placeholder="metni daxil et "
          onChange={(e) => setText(e.target.value)}
        />
        <h1>Yazdigim metn:</h1>
        <p> {text}</p>
      </form>
    </div>
  );
};

export default Input;
