export default function Paginacion({ pagina, totalPaginas, onPagina }) {
  return (
    <nav aria-label="Paginación">
      <button onClick={() => onPagina(pagina - 1)} disabled={pagina <= 1}>
        Anterior
      </button>{" "}
      Página {pagina} de {totalPaginas}{" "}
      <button onClick={() => onPagina(pagina + 1)} disabled={pagina >= totalPaginas}>
        Siguiente
      </button>
    </nav>
  );
}
