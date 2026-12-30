import { createAsyncThunk, createSlice, nanoid } from "@reduxjs/toolkit";

// Acción asíncrona. Al lanzarla se emiten solas otras acciones:
// tareas/cargar/pending y, después, fulfilled o rejected
export const cargarTareas = createAsyncThunk(
  "tareas/cargar",
  async () => {
    const res = await fetch("/tareas.json");
    if (!res.ok) throw new Error(`Error ${res.status}`);
    return res.json(); // será action.payload en fulfilled
  },
  {
    // Si devuelve false, no se pide. Evita la petición doble de StrictMode
    condition: (_, { getState }) => getState().tareas.carga === "inicial",
  },
);

const tareasSlice = createSlice({
  name: "tareas",
  initialState: { lista: [], carga: "inicial", error: null },
  reducers: {
    tareaCreada: {
      reducer(state, action) {
        state.lista.push(action.payload);
      },
      // El id es aleatorio: no puede generarse en el reducer, que debe ser puro
      prepare(texto) {
        return { payload: { id: nanoid(), texto, hecha: false } };
      },
    },
    tareaAlternada(state, action) {
      const tarea = state.lista.find((t) => t.id === action.payload);
      if (tarea) tarea.hecha = !tarea.hecha;
    },
    tareaBorrada(state, action) {
      state.lista = state.lista.filter((t) => t.id !== action.payload);
    },
  },
  // Acciones que no se han creado en este slice
  extraReducers: (builder) => {
    builder
      .addCase(cargarTareas.pending, (state) => {
        state.carga = "cargando";
      })
      .addCase(cargarTareas.fulfilled, (state, action) => {
        state.carga = "lista";
        state.lista = action.payload;
      })
      .addCase(cargarTareas.rejected, (state, action) => {
        state.carga = "error";
        state.error = action.error.message;
      });
  },
});

export const { tareaCreada, tareaAlternada, tareaBorrada } =
  tareasSlice.actions;
export default tareasSlice.reducer;
