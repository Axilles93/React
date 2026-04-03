import React, { useContext, useEffect } from "react";
import { UserContext } from "./UserContext";

const ContextApi = () => {
  const { user, setUser } = useContext(UserContext);
  useEffect(() => {
    console.log(user);
  }, []);
  return (
    <div>
      <h1>istifadeci: {user.name}</h1>
      <h2>soyad: {user.surname}</h2>

      <button
        onClick={() => {
          setUser({
            ...user,
            name: "Ismayil",
          });
        }}
      >
        deyis
      </button>
    </div>
  );
};

export default ContextApi;
