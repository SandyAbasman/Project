import { configureStore } from "@reduxjs/toolkit";
import { employeeSlice } from "./employeeSlice";
import { adminSlice } from "./adminSlice";
import { authSlice } from "./authSlice";
import { profileSlice } from "./profileSlice";
import { employerSlice } from "./employerSlice";

const store = configureStore({
  reducer: {
    [adminSlice.reducerPath]: adminSlice.reducer,
    [authSlice.reducerPath]: authSlice.reducer,
    [employeeSlice.reducerPath]: employeeSlice.reducer,
    [employerSlice.reducerPath]: employerSlice.reducer,
    [profileSlice.reducerPath]: profileSlice.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(authSlice.middleware)
      .concat(adminSlice.middleware)
      .concat(employeeSlice.middleware)
      .concat(profileSlice.middleware)
      .concat(employerSlice.middleware),
});

export default store;
