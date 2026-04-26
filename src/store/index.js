import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import examReducer from "./examSlice";
import settingsReducer from "./settingsSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    exam: examReducer,
    settings: settingsReducer,
  },
});
