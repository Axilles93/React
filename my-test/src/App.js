// import { Route, Routes } from "react-router-dom";
// import "./App.css";

// import Header from "./Header";
// import Contact from "./pages/contact/Contact";
// import Home from "./pages/home/Home";
// import About from "./pages/about/About";
// import Praktika from "./Praktika";

// import Bubbling from "./Bubbling";
// import Capturing from "./Capturing";
// import Stoppropagation from "./Stoppropagation";
// import Prevendefault from "./Prevendefault";
// import OutletMotorlar from "./OutletMotorlar";
// import OutletCArs from "./OutletCArs";

// import IfSertler from "./IfSertler";
// import UseEffectt from "./UseEffectt";

// import Count from "./Count";
// import Users from "./Users";
// import { useState } from "react";
// import Child from "./Child";
// import CustomsHook from "./component/customhook/CustomsHook";
// import Dropdown from "./pages/Dropdown";
// import Input from "./pages/home/Input";
// import Counter from "./component/customhook/Counter";
// import UseSearchParams from "./component/useSearchParams/UseSearchParams";
// import { UserProvider } from "./component/useContextApi/UserContext";

// import ContextApi from "./component/useContextApi/ContextApi";
// import UserHome from "./component/useContextApi/UserHome";

import Pagination from "./component/pagination/Pagination";
import Parent from "./component/useMemo-useCallback-memo/Parent";
import UseMemoMy from "./component/useMemo-useCallback-memo/UseMemoMy";
import UseSearchParams from "./component/useSearchParams/UseSearchParams";

function App() {
  // const [inputValue, setinputValue] = useState("");
  // const [users, setUsers] = useState(["Sheyx", "Rovshen", "Sahin", "Eli"]);
  return (
    <div className="App">
      {/* <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />}>
          <Route path="motors" element={<OutletMotorlar />} />
          <Route path="cars" element={<OutletCArs />} />
        </Route>
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Praktika />
      <Bubbling />
      <Capturing />
      <Stoppropagation />
      <Prevendefault />
      <IfSertler />
      <UseEffectt />
      <CustomsHook />
      <Count />
      <div>
        <input
          type="text"
          placeholder="axtar"
          onChange={(e) => setinputValue(e.target.value)}
        />
        <Users users={users} searchValue={inputValue} />
      </div>
      <Child />

      <Dropdown />

      <div>
        <Input />
      </div>
      <Counter />

      <UserProvider>
        <ContextApi />
        <UserHome />
      </UserProvider> */}

      {/* <UseMemoMy /> */}
      {/* <UseSearchParams /> */}
      <Pagination />
    </div>
  );
}

export default App;
