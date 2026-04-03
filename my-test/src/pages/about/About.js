import React from "react";
import { Outlet, useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();
  return (
    <div>
      <div>
        <button
          onClick={() => {
            navigate("motors");
          }}
        >
          Cars
        </button>
        <button
          onClick={() => {
            navigate("cars");
          }}
        >
          Motors
        </button>
      </div>
      <Outlet />
    </div>
  );
};

export default About;
