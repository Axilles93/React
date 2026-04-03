import React from "react";

const Praktika = () => {
  const users = [
    {
      id: 1,
      name: "ali",
    },
    {
      id: 2,
      name: "sheyx",
    },
  ];

  const deleteUser = (id) => {
    console.log(id + "silindi");
  };

  return (
    <div>
      {users?.map((item) => {
        return (
          <button
            onClick={() => {
              deleteUser(item.id);
            }}
          >
            sil
          </button>
        );
      })}
    </div>
  );
};

export default Praktika;
