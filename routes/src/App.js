import { Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Products from "./pages/Products";
import NotFoundPages from "./pages/NotFoundPages";
import Header from "./header/Header";
import Mercedes from "./components/Mercedes";
import Bmw from "./components/Bmw";

function App() {
  return (
    <div className="App">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/products" element={<Products />}>
          <Route path="mercedes" element={<Mercedes />} />
          <Route path="bmw" element={<Bmw />} />
        </Route>
        <Route path="*" element={<NotFoundPages />} />
      </Routes>
    </div>
  );
}

export default App;
