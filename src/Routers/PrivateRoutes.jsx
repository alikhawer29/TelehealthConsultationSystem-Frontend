import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../Hooks/useAuth";

const PrivateRoutes = ({ allowedRoles }) => {
  const { role, token, user } = useAuth();
  const isAuthorized = token && allowedRoles.includes(role);
  const location = useLocation();

  if (isAuthorized) {
    return <Outlet />;
  }

  // Authenticated but wrong role
  if (token) {
    if (role === "admin") {
      return <Navigate to="/admin/dashboard" replace />;
    } else if (["doctor", "nurse", "physician"].includes(role)) {
      if (!user?.complete_profile && location.pathname !== "/edit-profile") {
        return <Navigate to="/edit-profile" />;
      } else {
        return <Navigate to="/dashboard" replace />;
      }
    }
  }

  // Not authenticated
  if (role === "admin") {
    return <Navigate to="/admin/login" replace />;
  }

  return <Navigate to="/login" replace />;
};

export default PrivateRoutes;
