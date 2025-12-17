import { Navigate } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";

interface RequireAuthProps {
  isAuthenticated: boolean
}

export default function RequireAuth({ isAuthenticated } : RequireAuthProps) {
  return isAuthenticated ? <MainLayout /> : <Navigate to="/login" />;
}
