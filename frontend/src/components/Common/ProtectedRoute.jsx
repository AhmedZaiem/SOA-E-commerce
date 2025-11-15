import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { auth } from "../../utils/auth";

export default function ProtectedRoute() {
  if (!auth.isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}
