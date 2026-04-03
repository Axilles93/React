import "./Main.css";
import { Routes, Route } from "react-router-dom";
import Dilerler from "../components/dilerler/Dilerler";
import Avtokataloq from "../components/avtokataloq/Avtokataloq";
import Moto from "../components/moto/Moto";
import Icare from "../components/icare/Icare";
import Login from "../components/login/Login";
import Ehtiyyat from "../components/ehtiyyat/Ehtiyyat";
import Home from "../components/home/Home";

import { useEffect, useState } from "react";
import DataJson from "../dataJson/DataJson.json";
import ProductDetail from "../components/product-details/ProductDetail";

const Main = () => {
  const [cars, setCars] = useState([]);
  useEffect(() => {
    setCars(DataJson);
  }, []);
  return (
    <>
      <Routes>
        <Route path="/" element={<Home data={cars} />} />

        <Route path="/dilerler" element={<Dilerler />} />

        <Route path="/avtokataloq" element={<Avtokataloq data={cars} />} />
        <Route
          path="/avtokataloq/:id"
          element={<ProductDetail data={cars} />}
        />

        <Route path="/moto" element={<Moto />} />
        <Route path="/ehtiyyat" element={<Ehtiyyat />} />
        <Route path="/icare" element={<Icare />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  );
};

export default Main;
