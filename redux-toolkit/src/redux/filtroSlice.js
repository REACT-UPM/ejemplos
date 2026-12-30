import { createSlice } from "@reduxjs/toolkit";

const filtroSlice = createSlice({
  name: "filtro",
  initialState: "todas", // todas, pendientes o hechas
  reducers: {
    // El estado es un texto: no se puede modificar, se devuelve el nuevo
    filtroCambiado: (state, action) => action.payload,
  },
});

export const { filtroCambiado } = filtroSlice.actions;
export default filtroSlice.reducer;
