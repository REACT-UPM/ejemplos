# Ejemplos por temas

Los ejemplos cortos del curso en un solo proyecto. Se elige cuál se ve en `src/main.jsx`.

## Cómo ejecutarlos

1. Instala las dependencias. Solo hace falta la primera vez:

   ```
   npm install
   ```

2. En `src/main.jsx`, deja sin comentar solo el `import` del ejemplo que quieras ver.

3. Arranca el servidor de desarrollo y abre http://localhost:5173/

   ```
   npm run dev
   ```

Para cambiar de ejemplo no hay que parar el servidor: cambia el `import`, guarda y abre otra vez http://localhost:5173/. Si la dirección conserva la ruta del ejemplo anterior, como `/perfil`, la página puede salir vacía.

Requiere Node 22.22 o superior de la versión 22, o Node 24 o superior.

## Qué carpeta va con cada módulo

| Módulo | Carpeta en `src` | Qué hay |
| --- | --- | --- |
| 04 y 05 | `componentes` | Primeros componentes, estilos y renderizado condicional |
| 06 | `props` | Props, `children` y composición |
| 07 | `typescript` | El mismo componente con y sin tipos |
| 08 | `estado` | `useState`, estado en el componente superior y reglas de los hooks |
| 08 y 14 | `clases` | Los mismos componentes con clases |
| 09 | `listas` | Listas y `key`: pintar, añadir, modificar, borrar, filtrar y ordenar |
| 10 | `formularios` | Acciones de React 19 y componentes controlados |
| 12 | `depurar` | Cuatro ejemplos con un fallo que hay que localizar. El síntoma está en el comentario de cada uno |
| 13 | `errores` | `try/catch`, validación, `fetch` con 404, 500 y sin red, reintentar, y qué captura un error boundary |
| 14 | `useref` | Usos correctos de `useRef` y uno incorrecto |
| 14 | `useeffect` | Efectos y limpieza |
| 16 | `custom-hooks` | En `basicos`, `useToggle` y `useFetch`. Fuera, `useContador`, `useDebounce`, `useLocalStorage` y un `useFetch` que cancela la petición |
| 16 | `librerias-hooks` | `usehooks-ts` y React Hook Form |
| 17 | `rutas/rutas-protegidas` | Rutas que piden sesión y rutas que piden un rol |
| 18 | `errores-y-suspense` | `Suspense` con `lazy` y un `ErrorBoundary` escrito a mano |
| 18 | `carga-datos` | De `useEffect` a React Query |
| 18 | `escribir-datos` | Crear y borrar: con `fetch`, con `useMutation` y con una actualización optimista |
| 20 | `optimizacion` | La misma página lenta y rápida para medirla con Lighthouse (`web-vitals`), `memo`, `useMemo`, estado más abajo y paginación |
| 20 | `rutas/rutas-lazy` | Páginas que se descargan al entrar en ellas |
| 21 | `seguridad` | XSS, CORS y por qué no basta con ocultar un botón |
| | `preguntas-de-examen` | Para pensar qué se verá antes de ejecutarlo |

Hay ejemplos que fallan a propósito: los que llevan `Roto` en el nombre, `Car2`, `UseRefBadExample`, la primera lista de `FalloKeyIndice`, todos los de `depurar`, los de la carpeta `mal` y `CargaDatosUseSinCache`, que repite peticiones sin parar. No lo dejes abierto.

`npm run lint` también da avisos en el código de los ejemplos.

## Ejemplos que necesitan algo más

- **Errores** (`src/errores`): los 404 y 500 los da el propio servidor de Vite (`src/errores/servidorDePruebas.js`, añadido en `vite.config.js`). Funcionan sin conexión.
- **Escribir datos** (`src/escribir-datos`): también los guarda el servidor de Vite (`servidorDeLecturas.js`), en memoria. Al reiniciar `npm run dev` vuelven a estar los del principio.
- **Web Vitals** (`src/optimizacion/web-vitals`): para medir con Lighthouse, `npm run build` y `npm run preview`. Con `npm run dev` salen peores notas, porque el código va sin compactar.
- **CORS** (`src/seguridad/cors`): arranca antes su servidor en otro terminal con `node src/seguridad/cors/servidor.js`.
- **React Query** (`src/carga-datos`): importa `AppReactQuery.jsx`, que añade el `QueryClientProvider`.
- **TypeScript** (`src/typescript`): `npx tsc -p .` enseña los errores de tipos que Vite no comprueba.
- **Sin conexión** no cargan datos `custom-hooks`, `carga-datos/CargaDatos.jsx`, `carga-datos/CargaDatosMejorado.jsx`, `carga-datos/AppReactQuery.jsx` ni `optimizacion/paginacion`.

`ejemplo_html_basico.html` se abre directamente en el navegador.

## Si buscas un ejemplo de `ejemplos_simples`

Esta carpeta reúne los ejemplos de https://github.com/REACT-UPM/ejemplos_simples con otros nuevos. Los ficheros conservan su nombre:

| En `ejemplos_simples/src` | Aquí, en `src` |
| --- | --- |
| `SaludoSimple`, `Saludo`, `SaludoConEstilo`, `SaludoCondicional`, `SaludoCondicional2`, `MailBox` | `componentes` |
| `composicion`, `sincomposicion`, `props_state3`, `props_state4` | `props` |
| `Contador`, `Contador2`, `Contador3`, `BotonCondicional`, `Car`, `Car2`, `Car3` | `estado` |
| `props_state`, `props_state2`, `useState_enComponenteSuperior`, `reglas_hooks`, `no_usamos_getElementById` | `estado` |
| `SaludoSimpleClase` | `clases` |
| `ListaProductos`, `Producto` | `listas` |
| `formularios` | `formularios` |
| `UseRef` | `useref` |
| `Contador4`, `Contador5` | `useeffect` |
| `customhooks` | `custom-hooks/basicos` |
| `ErrorBoundary`, `suspense` | `errores-y-suspense` |
| `cargaDatos` | `carga-datos` |
| `mainCargaDatosConProvider` | `carga-datos/AppReactQuery` |
| `UseMemo` | `optimizacion/UseMemo` |
| `xss`, `cors`, `BotonAutorizacion` | `seguridad` |
| `typescript` | `typescript` |
| `Examen`, `Examen2` | `preguntas-de-examen` |
