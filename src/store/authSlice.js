import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    users: [],
    currentUser: null,
    isAuthenticated: false,
  },
  reducers: {
    registerUser: (state, action) => {
      const { name, email } = action.payload;
      const exists = state.users.find((u) => u.email === email);
      if (!exists) {
        state.users.push({ id: Date.now(), name, email });
      }
    },
    loginUser: (state, action) => {
      const { name, email } = action.payload;
      const user = state.users.find((u) => u.email === email && u.name === name);
      if (user) {
        state.currentUser = user;
        state.isAuthenticated = true;
      }
    },
    logoutUser: (state) => {
      state.currentUser = null;
      state.isAuthenticated = false;
    },
  },
});

export const { registerUser, loginUser, logoutUser } = authSlice.actions;
export default authSlice.reducer;
