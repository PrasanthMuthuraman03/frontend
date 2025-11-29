import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function ProtectedRoute({ children, adminOnly }) {
  const { auth } = useContext(AuthContext);

  if (!auth.token) return <Navigate to="/login" />;

  if (adminOnly && auth.role !== "admin") return <Navigate to="/user-home" />;

  return children;
}
