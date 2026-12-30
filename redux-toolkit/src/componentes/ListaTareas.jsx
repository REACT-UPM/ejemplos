import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectCarga, selectError, selectVisibles } from "../redux/selectores";
import {
  cargarTareas,
  tareaAlternada,
  tareaBorrada,
} from "../redux/tareasSlice";

export default function ListaTareas() {
  const tareas = useSelector(selectVisibles);
  const carga = useSelector(selectCarga);
  const error = useSelector(selectError);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(cargarTareas());
  }, [dispatch]);

  if (carga === "error") return <p role="alert">{error}</p>;
  if (carga !== "lista") return <p>Cargando...</p>;

  return (
    <ul>
      {tareas.map((t) => (
        <li key={t.id}>
          <label>
            <input
              type="checkbox"
              checked={t.hecha}
              onChange={() => dispatch(tareaAlternada(t.id))}
            />
            {t.texto}
          </label>{" "}
          <button
            aria-label={`Borrar ${t.texto}`}
            onClick={() => dispatch(tareaBorrada(t.id))}
          >
            Borrar
          </button>
        </li>
      ))}
    </ul>
  );
}
