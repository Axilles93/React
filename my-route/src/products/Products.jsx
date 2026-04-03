import React from "react";

import "../products/Products.css";
import Product from "../product/Product";
import { useNavigate } from "react-router-dom";

const Products = (props) => {
  const navigate = useNavigate();
  const handleClick = (id) => {
    console.log(id);
    navigate(`/product/${id}`);
  };
  const { data } = props;
  return (
    <div className="productsAll">
      {data?.map((item) => {
        return (
          <Product product={item} key={item.id} handleClick={handleClick} />
        );
      })}
    </div>
  );
};

export default Products;
