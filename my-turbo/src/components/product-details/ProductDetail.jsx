import React from "react";
import { Link, useParams } from "react-router-dom";
import "../product-details/ProductDetail.css";

const ProductDetail = ({ data }) => {
  const { id } = useParams();

  // ID-yə uyğun maşını tapırıq
  const car = data?.find((item) => item.id == id);

  if (!car) {
    return <h1>Maşın tapılmadı</h1>;
  }

  return (
    <div className="productDetail">
      <div className="cardDetail">
        <div className="detailRight">
          <h1>
            {car.marka}, {car.engine}, {car.year} il
          </h1>

          <div className="detailImg">
            <img src={car.img} alt="" />
          </div>

          <div>
            <div className="cardRefresh">
              <p>Yeniləndi:</p>
              <span>05.12.2025</span>
            </div>

            <div className="cardView">
              <p>Baxış sayı:</p>
              <span>4906</span>
            </div>
          </div>
        </div>

        <div className="detailLeft">
          <h3>{car.price} ₼</h3>

          <button>
            <p>Nomrəni göstər</p>
            <span>+994 77 724 44 42</span>
          </button>

          <button>Mesaj yaz</button>

          <h3>Keyfiyyəti seçənlər üçün</h3>
          <p>
            Çin brendlərinin hibrid və elektrik avtomobillərinin satış mərkəzi.
          </p>

          <div className="day">
            <p>Hər gün</p>
            <span>09:00–21:00</span>
          </div>

          <div className="adress">
            <p>Bakı ş., Nəsimi r., Abbas Səhhət küç., 67-69</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
