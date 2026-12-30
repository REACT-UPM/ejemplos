# Biblioteca

La aplicación de los laboratorios en pequeño, para dos cosas:

- **Arquitectura de una aplicación (módulo 19):** el mismo programa escrito dos veces, ordenado y sin ordenar.
- **Tests de extremo a extremo con Playwright (módulo 22):** los tests están en `e2e` y pasan con las dos versiones.

## Cómo ejecutarla

```
npm install
npm run dev
```

Abre http://localhost:5173/. El servidor de los libros va incluido: no hay que arrancar nada más. La página **Explorar** pregunta a Open Library y necesita internet.

Requiere Node 22.22 o superior de la versión 22, o Node 24 o superior.

## Las versiones

Se elige en `src/main.jsx`, dejando sin comentar un solo `import`.

| Carpeta en `src` | Qué es |
| --- | --- |
| `ordenada` | Cada cosa en su sitio |
| `desordenada` | Todo en un `App.jsx`. Funciona igual |
| `ejercicio` | Otra aplicación, la lista de préstamos, para que la ordenes tú |

## Dónde está cada cosa en la versión ordenada

| Carpeta o fichero | Qué hay | Qué no puede haber |
| --- | --- | --- |
| `api` | Las peticiones: URL, método y formato | Hooks ni JSX |
| `hooks` | Estado y datos que usan varias páginas | JSX |
| `componentes` | Piezas que reciben props y pintan | Peticiones |
| `paginas` | Una por ruta: une los hooks con los componentes | `fetch` |
| `favoritos`, `sesion` | Todo lo de esa funcionalidad junto: contexto, proveedor y componentes | |
| `catalogo.js` | Funciones sin React: buscar y ordenar | Estado |

## Tests de extremo a extremo

La primera vez hay que descargar el navegador de pruebas. Son varios cientos de MB: hazlo con buena conexión.

```
npm run e2e:instalar
```

| Orden | Qué hace |
| --- | --- |
| `npm run e2e` | Pasa todos los tests sin abrir ninguna ventana |
| `npm run e2e:ui` | Abre la interfaz de Playwright: se ve cada paso |
| `npm run e2e:ver` | Los pasa con el navegador a la vista |
| `npm run e2e:inestable` | Repite diez veces unos tests mal escritos a propósito: fallan a ratos |
| `npm run e2e:informe` | Abre el informe de la última vez |

No hace falta tener la aplicación arrancada: Playwright lo hace solo.

| Fichero en `e2e` | Qué enseña |
| --- | --- |
| `1-primer-test.spec.js` | Ir, actuar y comprobar |
| `2-recorridos.spec.js` | La URL, `localStorage`, la sesión y guardar en el servidor |
| `3-red-simulada.spec.js` | Contestar en lugar de Open Library, también con errores |
| `4-esperas.inestable.js` | Por qué un test falla unas veces sí y otras no |

Los libros nuevos se guardan en memoria: al reiniciar `npm run dev` vuelven a estar los del principio.
