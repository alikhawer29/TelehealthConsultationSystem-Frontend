import { useMutation } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { loginAdmin, loginUser } from "../Services/Auth";
// import { setData, setRoles, setToken } from "../Store/actions";
import { setData } from "../Store/reducers/dataSlice";
import { setRoles } from "../Store/reducers/roleSlice";
import { setToken } from "../Store/reducers/tokenSlice";

import { showErrorToast } from "../Utils/helper";
import { saveCredentials } from "../Utils/rememberMeHelper";
import { setSecureCookie } from "../Utils/cookieHelper";

export function useLogin(role = "admin") {
  const dispatch = useDispatch();
  return useMutation({
    mutationFn: (credentials) =>
      role === "admin"
        ? loginAdmin(credentials)
        : role === "user"
        ? loginUser(credentials)
        : null,
    onSuccess: (data, variables) => {
      const { rememberMe, email, password } = variables;

      //remeber me functionality
      if (data?.token && rememberMe) {
        saveCredentials(email, password, rememberMe);
      }

      // Set the user in the store upon successful login
      dispatch(setToken(data.token));
      dispatch(setRoles(data.role));
      dispatch(setData(data.user));
      // Set authentication token in a secure cookie (expires in 7 days)
      document.cookie = `token=${data.token}; path=/; secure; samesite=strict`;
      // setSecureCookie("token", data.token);
    },
    onError: (error) => {
      showErrorToast(error);
      // Handle errors here (e.g., display a notification)
    },
  });
}
