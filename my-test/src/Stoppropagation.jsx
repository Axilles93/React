import React from "react";

const Stoppropagation = () => {

    //childen parente kecmesinin qarsini alir 
  const childClick = (e) => {
    e.stopPropagation();
    console.log("child kliklendi");
  };
  const parentClick = () => {
    console.log("parent kliklendi");
  };

  return (
    <div>
      <div onClick={parentClick}>
        <button onClick={childClick}>Stoppagation Klik</button>
      </div>
    </div>
  );
};

export default Stoppropagation;
