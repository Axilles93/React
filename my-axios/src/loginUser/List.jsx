import React from "react";
import "./List.css";

const List = ({ users }) => {
  if (!users || users.length === 0) {
    return <p>hec bir istifadeci yoxdur</p>;
  }
  return (
    <div className="listDiv">
      <h1>Istifadeci adlari</h1>;
      {users.map((user, index) => {
        return (
          <div className="usersList" key={index}>
            <p>Istifadeci adi:{user}</p>
          </div>
        );
      })}
    </div>
  );
};

export default List;
