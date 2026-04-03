import React from "react";
import "../card/Card.css";
import { Outlet } from "react-router-dom";

const Card = (props) => {
  const { handleClick, item } = props;
  return (
    <>
      <div
        className="card"
        onClick={() => {
          if (handleClick) {
            handleClick(item.id); // yalnız varsa işləsin
          }
        }}
      >
        <div className="cardImg">
          <img src={item.img} alt="" />
        </div>

        <div className="cardText">
          <h3>{item.price} €</h3>
          <p>{item.marka}</p>

          <div className="carInfo">
            <p>{item.year}</p>
            <p>{item.engine} L</p>
            <p>{item.km} </p>
          </div>

          <span>Bakı, bugün 10:05</span>
        </div>
      </div>
    </>
  );
};

export default Card;
