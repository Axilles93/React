import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { isAuthenticated } from "./isAuthenticated";

const ProtextedRouted = () => {
  if (!isAuthenticated()) {
    //eger login deyilse logine yonlendir
    return <Navigate to={"/login"} />;
  }
  //eger logindise nested routu goster
  return <Outlet />;
};

export default ProtextedRouted;
