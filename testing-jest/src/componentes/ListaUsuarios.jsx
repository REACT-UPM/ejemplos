import { useFetch } from "../hooks/useFetch";

export default function ListaUsuarios() {
  const { data, loading, error } = useFetch("https://dummyjson.com/users?limit=5");

  if (loading) return <p role="status">Cargando...</p>;
  if (error) return <p role="alert">No se han podido cargar los usuarios.</p>;

  return (
    <ul>
      {data.users.map((u) => (
        <li key={u.id}>{u.firstName}</li>
      ))}
    </ul>
  );
}
