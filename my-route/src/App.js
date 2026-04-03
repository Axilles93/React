import { useState } from "react";
import "./App.css";
import Header from "./header/Header";
import Products from "./products/Products";
import { Route, Routes } from "react-router-dom";
import ProductDetail from "./product-detail/ProductDetail";

function App() {
  const [courses, setCourses] = useState([
    {
      id: 1,
      title: "Baki",
      desc: "Baki gozel seher ",
      imgUrl:
        "https://upload.wikimedia.org/wikipedia/commons/b/b6/Image_created_with_a_mobile_phone.png",
      price: "50 azn",
    },
    {
      id: 2,
      title: "Goz",
      desc: "Goz gozel seher ",
      imgUrl:
        "https://media.istockphoto.com/id/814423752/photo/eye-of-model-with-colorful-art-make-up-close-up.jpg?s=612x612&w=0&k=20&c=l15OdMWjgCKycMMShP8UK94ELVlEGvt7GmB_esHWPYE=",
      price: "50 azn",
    },
    {
      id: 3,
      title: "Qus",
      desc: "Qus gozel seher ",
      imgUrl:
        "https://img.freepik.com/free-photo/closeup-scarlet-macaw-from-side-view-scarlet-macaw-closeup-head_488145-3540.jpg?semt=ais_hybrid&w=740&q=80",
      price: "50 azn",
    },
  ]);
  return (
    <div className="App">
      <Header />
      <div>
        <Routes>
          <Route path="/" element={<Products data={courses} />} />
          <Route path="/product/:id" element={<ProductDetail />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
