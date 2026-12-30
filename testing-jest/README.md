# Ejemplo de tests con Jest y React Testing Library

Proyecto de React 19 con Vite. Jest no usa Vite: tiene su propia configuración en `jest.config.js`.

El proyecto `testing-vitest` tiene la misma aplicación y los mismos tests, pero con Vitest.

```
npm install
npm test
```

| Comando | Qué hace |
| --- | --- |
| `npm test` | Pasa todos los tests una vez |
| `npm run test:watch` | Los repite cada vez que guardas un fichero |
| `npm run test:coverage` | Indica qué líneas del código no recorre ningún test |
| `npm test -- Contador` | Pasa solo los ficheros cuyo nombre contiene «Contador» |

Los ficheros de `src/__tests__` van de menos a más y se pueden dar por separado:

1. `1-precio`: una función normal.
2. `2-Contador` y `3-FormularioLibro`: componentes, clics, formularios y callbacks.
3. `4-ListaUsuarios`: API simulada.
4. `5-hooks`: custom hooks y reloj simulado.
5. `6-rutas`: contexto, rutas y ruta protegida.
