import React from "react";

import "../Header/Header.css";

const Header = () => {
  return (
    <header>
      <div className="top-bar">
        <div className="top-left">
          <i className="fa-brands fa-square-twitter"></i>
          <i className="fa-brands fa-facebook"></i>
          <i className="ri-linkedin-fill"></i>
        </div>
        <div className="top-right">
          <span>
            <i className="fa-solid fa-phone"></i> +91-8886100031
          </span>
          <span>
            <i className="fa-solid fa-envelope"></i> info@sparkinfosys.com
          </span>
          <a href="#">Login</a>
          <a href="#">Register</a>
        </div>
      </div>
      <div className="header_bottom">
        <div className="logo">
          <img src="bird.avif" alt="" />
        </div>
        <nav>
          <ul>
            <li>
              <a href="#">Home</a>
            </li>
            <li>
              <a href="#">About</a>
            </li>
            <li>
              <a href="#">Exams</a>
            </li>
            <li>
              <a href="#">Features</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
