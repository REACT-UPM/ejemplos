import { useDispatch, useSelector } from "react-redux";
import { filtroCambiado } from "../redux/filtroSlice";
import { selectFiltro, selectPendientes } from "../redux/selectores";

const FILTROS = ["todas", "pendientes", "hechas"];

export default function Filtros() {
  const filtro = useSelector(selectFiltro);
  const pendientes = useSelector(selectPendientes);
  const dispatch = useDispatch();

  return (
    <p>
      Pendientes: {pendientes}{" "}
      {FILTROS.map((f) => (
        <button
          key={f}
          aria-pressed={f === filtro}
          onClick={() => dispatch(filtroCambiado(f))}
        >
          {f}
        </button>
      ))}
    </p>
  );
}
