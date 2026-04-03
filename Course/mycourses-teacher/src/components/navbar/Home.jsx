import React, { useEffect } from "react";
import Courses from "./courses/Courses";
import Teachers from "./teachers/Teachers";

const Home = () => {
  useEffect(() => {
    console.log("render olundu");
  }, []);
  return (
    <div>
      <Courses />
      <Teachers />
    </div>
  );
};

export default Home;
