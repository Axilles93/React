import React, { useEffect } from "react";
import api from "../axiosİnstance";

const InterseptorGetUser = () => {
  useEffect(() => {
    getUserInt();
    getAlbomsInt();
  }, []);

  const getUserInt = async () => {
    try {
      const response = await api.get("/users"); // axios instansiyasından istifadə edirik
      console.log(response.data);
    } catch (error) {
      console.log(error, "bas verdi"); // Səhv mesajı düzgün yazılıb
    }
  };
  const getAlbomsInt = async () => {
    try {
      const response = await api.get("/albums"); // axios instansiyasından istifadə edirik
      console.log(response.data);
    } catch (error) {
      console.log(error, "bas verdi"); // Səhv mesajı düzgün yazılıb
    }
  };

  return <div>Users</div>;
};

export default InterseptorGetUser;
