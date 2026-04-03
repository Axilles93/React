import React, { useEffect } from "react";
import { useParams } from "react-router-dom";

const ProductDetail = () => {
  const query = useParams();
  console.log();
  const { id } = useParams();

  useEffect(() => {
    console.log(query);
  }, []);

  return <div>product id</div>;
};

export default ProductDetail;
