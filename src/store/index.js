import { configureStore } from "@reduxjs/toolkit";
import { boardSlice } from "./boardSlice";
import { api } from "./api";

const store = configureStore({
  reducer: {
    board: boardSlice.reducer,
    [api.reducerPath]: api.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
});

export default store;
