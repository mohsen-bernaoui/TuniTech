// ProtectedRoute.js
import React from "react";
import { Navigate } from "react-router-dom";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowUnAuth?: boolean;
}

const ProtectedRoute = ({
  children,
  allowUnAuth = false,
}: ProtectedRouteProps) => {
  const isAuthenticated = !!localStorage.getItem("token");

  if (allowUnAuth || isAuthenticated) {
    return <>{children}</>;
  }

  return <Navigate to="/home" />;
};

export default ProtectedRoute;
