import React from "react";
import "./Header.css";
import Button from "./component/Button";

const Header = (props) => {
  return (
    <header>
      <div className="header_left">
        <h3>Logo</h3>
      </div>
      <div className="header_right">
        <ul>
          <li>Ana sheife</li>
          <li>Haqqimizda</li>
          <li>Elaqe</li>
        </ul>
        <Button
          content={"Yeni kurs elave et"}
          handleClick={props.handleCreateClick}
        />
      </div>
    </header>
  );
};

export default Header;
