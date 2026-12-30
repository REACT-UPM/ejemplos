import { configureStore } from "@reduxjs/toolkit";
import filtroReducer from "./filtroSlice";
import tareasReducer from "./tareasSlice";

export const store = configureStore({
  // Cada clave es un trozo del estado: state.tareas y state.filtro
  reducer: {
    tareas: tareasReducer,
    filtro: filtroReducer,
  },
});
