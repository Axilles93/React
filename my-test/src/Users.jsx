import React, { useMemo } from "react";

const Users = ({ users = [], searchValue = "" }) => {
  const filteredData = useMemo(() => {
    console.log("filter isledir");

    return users.filter((user) =>
      user.toLowerCase().includes(searchValue.toLowerCase())
    );
  }, [users, searchValue]);

  return (
    <>
      <h1>Usersler</h1>

      {filteredData.length > 0 &&
        filteredData.map((user, index) => {
          console.log(user);
          return <p key={index}>{user}</p>;
        })}
    </>
  );
};

export default Users;
