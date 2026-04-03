import React from "react";
import { Link, Outlet } from "react-router-dom";

const Products = () => {
  return (
    <div>
      <h1>Mehsullar</h1>
      <hr />
      <Link style={{ marginRight: "10px" }} to="mercedes">
        Mercedes firmasi masinlari
      </Link>

      <Link to="bmw">BMw firma masinlari</Link>
      <Outlet />
    </div>
  );
};

export default Products;
