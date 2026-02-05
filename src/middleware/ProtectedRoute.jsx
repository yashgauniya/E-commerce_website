import React from "react";
import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { My_Auth_context } from "../context/Auth_context";

const ProtectedRoute = ({ children }) => {
  const { isLogin } = useContext(My_Auth_context);

  if (!isLogin) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
