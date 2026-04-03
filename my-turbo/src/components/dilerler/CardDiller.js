import React from "react";
import "../dilerler/CardDiller.css";

const CardDiller = (props) => {
  const { data } = props;

  return (
    <>
      {data?.length > 0 ? (
        data?.map((item, index) => {
          return (
            <div className="cardDiler" key={index}>
              <div className="cardHeader">
                <div className="cardHeaderImg">
                  <img src={item.img} alt="" />
                </div>
                <h1>{item.title}</h1>
              </div>
              <div className="cardTitle">
                <h4>{item.info}</h4>
                <p>{item.address}</p>
              </div>
              <button className="cardDilerBtn">+9945845646</button>
            </div>
          );
        })
      ) : (
        <h2>Melumat tapilmadi</h2>
      )}
    </>
  );
};

export default CardDiller;
