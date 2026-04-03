import React from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";

import Header from "./components/Header/Header";
import Slayder from "./components/Slayder/Slayder";
import Main from "./components/Main/Main";

const App = () => {
  return (
    <>
      <Header />
      <Slayder />
      <Main />
    </>
  );
};

export default App;
