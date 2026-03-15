import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cart: [], // assuming cart is an array, update if different
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    resetCartData(state) {
      state.cart = [];
    },
  },
});

export const { resetCartData } = cartSlice.actions;
export default cartSlice.reducer;
