import axios from "axios";
import React, { useEffect } from "react";

const PostAxios = () => {
  useEffect(() => {
    postUser();
  }, []);

  const postUser = async () => {
    const userData = {
      name: "sheyx",
      surname: "sheyxov",
    };
    try {
      const response = await axios.post(
        "https://api.example.com/users",
        userData
      );
      console.log(" Serverdən gələn cavab:", response.data); // Serverdən gələn cavab
    } catch (error) {
      console.log("error bas verdi " + error);
    }
  };

  return <div>Post sorgusu</div>;
};

export default PostAxios;
