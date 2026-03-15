import { useSelector } from "react-redux";

export const useAuth = () => {
  const token = useSelector((state) => state?.token?.token);
  const role = useSelector((state) => state?.role?.role);
  const user = useSelector((state) => state?.data?.data);
  // Check if the token exists
  const checkAuth = token !== null && token !== undefined;
  return {
    token,
    role,
    user,
    checkAuth,
  };
};
