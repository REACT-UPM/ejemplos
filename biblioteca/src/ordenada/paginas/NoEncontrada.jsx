import { Link } from "react-router";

export default function NoEncontrada() {
  return (
    <>
      <title>No encontrada | Biblioteca</title>
      <h1>Página no encontrada</h1>
      <Link to="/">Ir al catálogo</Link>
    </>
  );
}
