import { configureStore } from "@reduxjs/toolkit";
import vaultReducer from "./Slice"; // Imports from your Slice.js in the same folder

export const store = configureStore({
  reducer: {
    vault: vaultReducer,
  },
});