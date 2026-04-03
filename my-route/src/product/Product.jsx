import React from "react";
import "../product/Product.css";

const Product = (props) => {
  const { product, handleClick } = props;
  return (
    <div
      className="card"
      onClick={() => {
        handleClick(product?.id);
      }}
    >
      <div className="cardImg">
        <img src={product.imgUrl} alt="" />
      </div>
      <h2>{product.title}</h2>
      <p>{product.price}</p>
      <span>{product.desc}</span>
    </div>
  );
};

export default Product;
