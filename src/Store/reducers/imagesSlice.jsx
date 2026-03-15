import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  images: {}, // Changed to object to match usage
};

const imagesSlice = createSlice({
  name: "images",
  initialState,
  reducers: {
    addImage(state, action) {
      const { name, dataURL } = action.payload;
      state.images[name] = dataURL; // Immer lets us mutate safely
    },
    deleteAllImages(state) {
      state.images = {};
      sessionStorage.removeItem("images"); // side effect preserved here
    },
  },
});

export const { addImage, deleteAllImages } = imagesSlice.actions;
export default imagesSlice.reducer;
