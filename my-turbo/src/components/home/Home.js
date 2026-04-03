import React from "react";

import Card from "../card/Card";
import { useNavigate } from "react-router-dom";
const Home = ({ data }) => {
  const navigate = useNavigate();
  const handleClick = (id) => {
    navigate(`/avtokataloq/${id}`);
  };
  return (
    <div className="container">
      {/* HOME ÜÇÜN KARTLAR BURADA GÖSTƏRİLİR */}
      <div className="mainTitle">
        <h1>PREMIUM ELANLAR</h1>
      </div>

      <div className="cards">
        {data?.length > 0 ? (
          data.map((item, index) => (
            <Card item={item} key={index} handleClick={handleClick} />
          ))
        ) : (
          <h1>Melumat tapilmadi</h1>
        )}
      </div>
    </div>
  );
};

export default Home;
