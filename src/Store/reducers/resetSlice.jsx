import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  data: null,
};

const resetDataSlice = createSlice({
  name: 'resetData',
  initialState,
  reducers: {
    // your slice-specific reducers here (if any)
  },
  extraReducers: (builder) => {
    builder.addCase('LOGOUT', () => initialState);
  },
});

export default resetDataSlice.reducer;
