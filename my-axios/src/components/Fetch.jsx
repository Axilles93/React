import React, { useEffect } from "react";

const Fetch = () => {
  useEffect(() => {
    getUsers();
  }, []);

  const getUsers = async () => {
    console.log("render olundu");
    await fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) {
          throw new Error("yeni xeta bas verdir");
        }
        return res.json();
      })
      .then((dt) => {
        console.log(dt);
      })

      .catch((err) => {
        console.log("xeta" + err);
      });

    return <div>Users</div>;
  };
};

export default Fetch;
