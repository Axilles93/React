import React from "react";

const Form = (props) => {
  const { handleSubmit } = props;
  return (
    <form onSubmit={handleSubmit}>
      <input />
      <button type="submit">Göndər</button>
    </form>
  );
};

export default Form;
