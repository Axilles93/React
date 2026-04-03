import React, { useEffect } from "react";
import axios from "axios";

const AxiosMy = () => {
  useEffect(() => {
    getUsers();
  }, []);

  const getUsers = async () => {
    try {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/users"
      );
      console.log(response.data);
    } catch (error) {
      console.log(error + "bas verdi");
    }
  };
  return <div></div>;
};

export default AxiosMy;
