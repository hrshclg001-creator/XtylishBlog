import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice"; // Add this import

const store = configureStore({
  reducer: {
    auth: authReducer, // Add your authentication reducer here
  },
});

export default store; // Don't forget to export your store default!
