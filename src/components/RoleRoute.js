import React from "react";
import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

/*
RoleRoute wraps children and only renders if user exists and role matches.
roles: array of allowed roles
*/
export default function RoleRoute({ children, roles = [] }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }
  if (!roles.includes(user.role)) {
    // redirect to dashboard if not authorized
    return <Navigate to="/dashboard" replace />;
  }
  return children;
}
