import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

function AdminControl({ children }) {
  const { user } = useSelector((state) => state.auth);
  if (!user || String(user.id) !== '12') {
    return null;
  }
  return <>{children}</>;
}

export default AdminControl;
