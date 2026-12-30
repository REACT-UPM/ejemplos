import { useContador } from "./useContador";

// Mismo hook, dos llamadas: dos estados independientes
export default function DosContadores() {
  const likes = useContador();
  const visitas = useContador(100);

  return (
    <section>
      <h2>Un hook comparte lógica, no estado</h2>
      <button onClick={likes.sumar}>Likes: {likes.cuenta}</button>
      <button onClick={visitas.sumar}>Visitas: {visitas.cuenta}</button>
      <button onClick={likes.reiniciar}>Reiniciar likes</button>
    </section>
  );
}
