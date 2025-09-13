import { configureStore } from "@reduxjs/toolkit";
import serviceReducer from "./servicesSlice";

export const store = configureStore({
  reducer: {
    services: serviceReducer,
  },
});
