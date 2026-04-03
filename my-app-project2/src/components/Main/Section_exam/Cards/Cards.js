import React from "react";
import "../Cards/Cards.css";
import Card from "./Card";

function Cards(props) {
  //Cards.jsx — handleDelete-i Card-a ötür
  const { popUpOpenKlik, data, onDelete, onEdit } = props;

  return (
    <div className="cards">
      <button className="examAdd" onClick={popUpOpenKlik}>
        Imtahan elave et
      </button>

      {data?.map((item, index) => {
        return (
          <Card key={index} item={item} onDelete={onDelete} onEdit={onEdit} />
        );
      })}
    </div>
  );
}

export default Cards;
