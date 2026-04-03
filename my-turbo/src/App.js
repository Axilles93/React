import "./App.css";

import Slayder from "./components/slayder/Slayder";

import Header from "./header/Header";
import Main from "./main/Main";

function App() {
  return (
    <div className="App">
      <Header />
      <div className="main">
        <Slayder />
        <Main />

        <Slayder />
      </div>
    </div>
  );
}

export default App;
