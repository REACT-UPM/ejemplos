# CSR y SSR: la misma página, servida de dos formas

`src/Pagina.jsx` es un componente normal, con estado y un efecto. El servidor lo entrega de dos maneras y se ve qué cambia.

## Cómo ejecutarlo

```
npm install
npm start
```

Abre http://localhost:3000. `npm start` compila y arranca el servidor: si cambias algo, para con Ctrl+C y vuelve a ejecutarlo.

Requiere Node 22.22 o superior de la versión 22, o Node 24 o superior.

## Qué mirar

1. **El HTML que llega.** Abre `/csr` y `/ssr` y pulsa Ctrl+U en cada una. Se ven igual, pero en `/csr` el `div` está vacío y en `/ssr` están los libros.
2. **Sin JavaScript.** En las DevTools, Ctrl+Mayús+P, «Disable JavaScript» y recarga. `/csr` se queda en blanco. `/ssr` enseña la lista, pero el botón no hace nada.
3. **La hidratación.** Abre `/csr?lento` y `/ssr?lento`: el JavaScript tarda cuatro segundos.
   - En `/csr?lento`, cuatro segundos en blanco.
   - En `/ssr?lento`, la página se ve enseguida. Pulsa el botón: no cuenta hasta que llega el JavaScript.
4. **Las peticiones.** En la pestaña Network, `/csr` pide el HTML, el JavaScript y después `/api/libros`. `/ssr` no pide los libros: ya venían.
5. **Cuando no cuadra.** Añade a `Pagina.jsx` `<p>{new Date().toLocaleTimeString()}</p>`, vuelve a ejecutar `npm start` y mira la consola en `/ssr`. El servidor y el navegador han pintado una hora distinta y React avisa con el error 418.

## Qué hace cada fichero

| Fichero | Dónde se ejecuta | Qué hace |
| --- | --- | --- |
| `src/Pagina.jsx` | En los dos | La página |
| `src/entrada-servidor.jsx` | Node | `renderToString`: del componente sale texto |
| `src/entrada-navegador.jsx` | Navegador | `hydrateRoot` si hay HTML, `createRoot` si no |
| `servidor.js` | Node | Las rutas `/csr` y `/ssr` |

Es lo mínimo para ver cómo funciona. En un proyecto de verdad esto lo hace un framework, como Next.js o React Router en modo framework, que además resuelve las rutas, los datos y el envío por partes.
