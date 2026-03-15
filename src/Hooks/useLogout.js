import { useMutation } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logoutAdmin, logoutUser } from "../Services/Auth";
// import { setData, setRoles, setToken } from "../Store/actions";
import { setData } from "../Store/reducers/dataSlice";
import { setRoles } from "../Store/reducers/roleSlice";
import { setToken } from "../Store/reducers/tokenSlice";
import { removeCookie } from "../Utils/cookieHelper";

export function useLogout() {
  let navigate = useNavigate();
  const dispatch = useDispatch();

  return useMutation({
    mutationFn: async (role) =>
      role === "admin" ? logoutAdmin() : role === "user" ? logoutUser() : null,
    onSuccess: (_, role) => {
      try {
        // Remove authentication cookie
        removeCookie('token');
        
        // Clear Redux store
        dispatch(setToken());
        dispatch(setRoles());
        dispatch(setData());

        // Navigate based on the role
        navigate(role === "admin" ? "/admin/login" : "/login");
      } catch (error) {
        console.error('Error during logout cleanup:', error);
        // Still navigate even if cookie removal fails
        navigate(role === "admin" ? "/admin/login" : "/login");
      }
    },
    onError: () => {
      // Even if API logout fails, we should still clear local state
      try {
        removeCookie('token');
        dispatch(setToken());
        dispatch(setRoles());
        dispatch(setData());
      } catch (error) {
        console.error('Error during logout cleanup:', error);
      }
      // Always redirect to login
      navigate("/admin/login");
    },
  });
}
