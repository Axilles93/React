import React from "react";
import "../src/Main.css";

const Main = (props) => {
  const { data } = props;

  // if (data?.length === 0) {
  //   return <h1>Melumat tapilmadi</h1>;
  // }

  return (
    <div className="courses">
      {data?.length > 0 ? (
        data?.map((item, index) => {
          return (
            <div className="card" key={index}>
              <div className="img">
                <img src={item.imgUrl} alt="" />
              </div>
              <h3 key={item.id}>{item.title}</h3>
              <p>{item.description} </p>
            </div>
          );
        })
      ) : (
        <h1>Melumat tapilmadi</h1>
      )}
    </div>
  );
};

export default Main;
