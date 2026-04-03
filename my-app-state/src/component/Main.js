import React, { useState } from "react";
import Count from "./Count/Count";

const Main = () => {
  let dataMY = ["sheyx", "rovshen", "samir", "ehmed"];

  let [userArray, setUserArray] = useState(dataMY);

  function handleChange() {
    let username = document.getElementById("user").value;
    console.log(username);
    setUserArray([...userArray, username]);
  }
  function removeUser(index) {
    setUserArray(userArray.filter((item, i) => i !== index));
  }
  return (
    <div>
      <input
        type="text"
        id="user"
        placeholder="metini daxil et "
        style={{ maxWidth: "300px" }}
      />
      <button onClick={handleChange}>elave et</button>
      <Count dataMY={userArray} removeUser={removeUser} />
    </div>
  );
};

export default Main;
