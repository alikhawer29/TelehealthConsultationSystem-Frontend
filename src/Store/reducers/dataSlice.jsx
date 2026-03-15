import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  data: null,
};

const setDataSlice = createSlice({
  name: 'data',
  initialState,
  reducers: {
    setData(state, action) {
      state.data = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase('LOGOUT', (state) => {
      state.data = null; // reset data on logout
    });
  },
});

export const { setData } = setDataSlice.actions;
export default setDataSlice.reducer;
