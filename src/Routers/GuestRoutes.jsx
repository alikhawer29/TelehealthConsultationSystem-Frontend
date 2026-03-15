import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../Hooks/useAuth";

const GuestRoutes = ({ roleType }) => {
  const { role, token } = useAuth();

  // 🛠 Normalize to always be an array
  const allowedRoles = Array.isArray(roleType) ? roleType : [roleType];

  if (token) {
    // ✅ Authenticated: check if their role is allowed here
    if (allowedRoles.includes(role)) {
      if (role === "admin") {
        return <Navigate to="/admin/dashboard" />;
      } else {
        return <Navigate to="/dashboard" />;
      }
    } else {
      // ❌ Token exists but role not allowed for this guest route
      // Redirect to correct dashboard
      if (role === "admin") {
        return <Navigate to="/admin/dashboard" replace />;
      } else {
        return <Navigate to="/dashboard" replace />;
      }
    }
  }

  return <Outlet />;
};

export default GuestRoutes;

