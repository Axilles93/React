import React from "react";
import "../Cards/Card.css";
import Button from "../../../../Button/Button";

export default function Card({ item, onDelete, onEdit }) {
  //Card.jsx — düyməyə basanda həmin id-i geri yuxarı göndər
  const deleteClick = () => {
    onDelete(item.id); // id-ni Main-ə göndər
  };

  const editClick = () => {
    onEdit(item); // bütün item-i göndəririk
  };

  return (
    <>
      <div className="card">
        <div className="icon">
          <img src={item.examImg} alt="" />
        </div>
        <h3>{item.titleInput}</h3>
        <p>{item.description}</p>
        <div className="btnDiv">
          <Button handleClick={deleteClick} content={"Sil"} />
          <Button handleClick={editClick} content={"Edit"} />
        </div>
      </div>
    </>
  );
}
