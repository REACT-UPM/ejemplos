import { useEffect, useState } from "react";

export function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function cargar() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error(`Error HTTP ${res.status}`);
        setData(await res.json());
        setLoading(false);
      } catch (err) {
        // Cancelada: hay otra petición en marcha o el componente ya no está
        if (controller.signal.aborted) return;
        setError(err.message);
        setLoading(false);
      }
    }

    cargar();
    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}
