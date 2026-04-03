import React from "react";
import { useMYAuth } from "../../../hooks/AuthContext";

const Logout = () => {
  const { logOut } = useMYAuth();
  return (
    <div>
      <button
        onClick={logOut}
        style={{
          padding: "8px 10px",
          color: "white",
          backgroundColor: "green",
          borderRadius: "10px",
        }}
      >
        {" "}
        Log out
      </button>
    </div>
  );
};

export default Logout;
