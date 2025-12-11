"use client";

import React from "react";
import { Navigate } from "react-router-dom";

type Props = { children: React.ReactNode };

const AdminRoute = ({ children }: Props) => {
  const isLoggedIn =
    sessionStorage.getItem("isLoggedIn") === "true" ||
    localStorage.getItem("isLoggedIn") === "true" ||
    sessionStorage.getItem("loggedIn") === "true" ||
    localStorage.getItem("loggedIn") === "true";

  if (!isLoggedIn) return <Navigate to="/" replace />;

  const role =
    sessionStorage.getItem("role") ||
    localStorage.getItem("role") ||
    "agency";

  // ✅ only admin allowed
  if (role !== "admin") return <Navigate to="/dashboard" replace />;

  return <>{children}</>;
};

export default AdminRoute;
