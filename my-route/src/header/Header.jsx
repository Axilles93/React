import React from "react";
import "../header/Header.css";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header>
      <div className="header_top">
        <div className="header_top_left">
          <a href="https://tap.az/" target="_blank" rel="noopener noreferrer">
            Tap.az
          </a>
          <a href="https://bina.az/" target="_blank" rel="noopener noreferrer">
            Bina.az
          </a>
          <a href="https://boss.az/" target="_blank" rel="noopener noreferrer">
            Boss.az
          </a>
        </div>
        <div className="header_top_right">
          <span>Dəstək: (012) 526-47-47</span>
          <Link to="#">Yardım</Link>
          <Link to="#">RU</Link>
          <Link to="#">Mesajlar</Link>
          <Link to="#">Seçilmişlər</Link>
          <Link to="#">Giriş</Link>
        </div>
      </div>
      <div className="header_bottom">
        <div className="header_bottom_left">
          <h1>TURBO.AZ</h1>
        </div>
        <div className="header_bottom_center">
          <nav>
            <ul>
              <li>
                <Link to="/">Bütün elanlar</Link>
              </li>
              <li>
                <Link to="/dilerler">Dilerler</Link>
              </li>
              <li>
                <Link to="/avtokataloq">Avtokataloq</Link>
              </li>
              <li>
                <Link to="/moto">Moto</Link>
              </li>
              <li>
                <Link to="/ehtiyyat">Ehtiyyat hissələri və aksesuarlar</Link>
              </li>
              <li>
                <Link to="/icare">İcarə</Link>
              </li>
            </ul>
          </nav>
        </div>
        <div className="header_bottom_right">
          <button className="header_bottom_right_btn">Yeni elan</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
