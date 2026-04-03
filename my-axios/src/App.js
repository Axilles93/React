import React, { useEffect, useState } from "react";
import Login from "./loginUser/Login";
import List from "./loginUser/List";

const App = () => {
  const [users, setUsers] = useState([]); // istifadəçilərin siyahısını saxlayırıq

  // onLogin funksiyasını təyin edirik
  const handleLogin = (email) => {
    setUsers((prevUsers) => [...prevUsers, email]); // yeni istifadəçi e-mailini əlavə edirik
  };

  return (
    <div>
      <Login onLogin={handleLogin} />
      {/* List komponentinə istifadəçilərin siyahısını göndəririk */}
      <List users={users} />
    </div>
  );
};

export default App;
