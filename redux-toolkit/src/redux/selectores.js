import { createSelector } from "@reduxjs/toolkit";

// Selector sencillo: lee un trozo del estado
export const selectLista = (state) => state.tareas.lista;
export const selectCarga = (state) => state.tareas.carga;
export const selectError = (state) => state.tareas.error;
export const selectFiltro = (state) => state.filtro;

// Devuelve un número: si no cambia, el componente no se repinta
export const selectPendientes = (state) =>
  state.tareas.lista.filter((t) => !t.hecha).length;

// Selector con memoria: filter crea un array nuevo cada vez, así que solo se
// recalcula si cambian la lista o el filtro
export const selectVisibles = createSelector(
  [selectLista, selectFiltro],
  (lista, filtro) => {
    if (filtro === "todas") return lista;
    return lista.filter((t) => t.hecha === (filtro === "hechas"));
  },
);
