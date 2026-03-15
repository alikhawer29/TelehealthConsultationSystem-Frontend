import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  data: null,
};

const logoutSlice = createSlice({
  name: "logout",
  initialState,
  reducers: {
    logout: () => initialState,
  },
});

export const { logout } = logoutSlice.actions;
export default logoutSlice.reducer;
