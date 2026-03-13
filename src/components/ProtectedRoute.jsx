import { Navigate, useLocation } from "react-router-dom";

export const ProtectedRoute = ({ children }) => {
  const location = useLocation();
  const isAuthenticated = localStorage.getItem("adminSession") === "true";

  if (!isAuthenticated) {
    return <Navigate to="/" state={{ from: location, requireLogin: true }} replace />;
  }

  return children;
};
