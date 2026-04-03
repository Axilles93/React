import React from "react";

const Variable = () => {
  const title = (
    <h1>Jsx e deyisken gondermek ve icerisinden deyiskeni istifade etmek</h1>
  );
  const name = "Sheyx";

  const bithYear = 1993;
  const howOldYou = () => 2025 - bithYear;
  const description = <div>React Oyrenirem</div>;
  const stylee = {
    displey: "grid",
    placeItems: "center",
  };

  return (
    <div style={stylee}>
      {title}
      <div>{name}</div>
      <div>{howOldYou()}</div>
      {description}
    </div>
  );
};

export default Variable;
