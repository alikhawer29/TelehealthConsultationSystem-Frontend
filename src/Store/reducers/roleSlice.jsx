import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  role: null,
};

const roleSlice = createSlice({
  name: 'role',
  initialState,
  reducers: {
    setRoles(state, action) {
      state.role = action.payload; 
    },
    clearRoles(state) {
      state.role = null;
    },
  },
});

export const { setRoles, clearRoles } = roleSlice.actions;
export default roleSlice.reducer;
