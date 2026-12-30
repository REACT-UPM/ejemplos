# Ejemplos de rutas

Cuatro proyectos independientes con React Router. Van con el módulo 15, en este orden:

| Carpeta | Qué enseña | Qué probar |
| --- | --- | --- |
| `SIMPLE` | `Routes`, `Route` y `Link` | Cambia de página y pulsa Atrás |
| `SIMPLE2` | Parámetros en la ruta, `Outlet` y página de error | Entra en `usuario 1` y en `Ruta rota` |
| `INTERMEDIO` | Rutas anidadas y búsqueda en la URL | Entra en los recibos, busca uno y ábrelo |
| `COMPLETO` | El tutorial de contactos de React Router, con `loader` y `action` | Crea, edita y borra un contacto |

## Cómo ejecutarlos

Cada uno se instala por separado. Por ejemplo:

```
cd SIMPLE
npm install
npm run dev
```

Abre http://localhost:5173/. En `COMPLETO` la dirección es http://localhost:5173/react-router-tutorial/

Las rutas que piden iniciar sesión y las páginas que se descargan al entrar en ellas están en `ejemplos_por_temas`, en `src/rutas`.
