import React from "react";
import "../loginUser/User.css";
import Login from "./Login";
import List from "./List";

const User = () => {
  return (
    <div className="userDiv">
      <h1>Ana sehife</h1>
      <div className="userButtom">
        <Login />
        <List />
      </div>
    </div>
  );
};

export default User;
