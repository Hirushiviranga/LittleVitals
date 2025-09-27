import React from "react";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const admin = localStorage.getItem("adminLoggedIn");
  if (!admin) return <Navigate to="/admin-login" replace />;
  return children;
};

export default PrivateRoute;

