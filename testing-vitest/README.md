# Ejemplo de tests con Vitest y React Testing Library

Proyecto de React 19 con Vite. Vitest usa la misma configuración que la aplicación: `vite.config.js`, con una sección `test`.

El proyecto `testing-jest` tiene la misma aplicación y los mismos tests, pero con Jest.

```
npm install
npm test
```

| Comando | Qué hace |
| --- | --- |
| `npm test` | Pasa todos los tests una vez |
| `npm run test:watch` | Repite los que afectan a lo que cambias, cada vez que guardas |
| `npm run test:coverage` | Indica qué líneas del código no recorre ningún test |
| `npm test -- Contador` | Pasa solo los ficheros cuyo nombre contiene «Contador» |

Los ficheros de `src/__tests__` van de menos a más y se pueden dar por separado:

1. `1-precio`: una función normal.
2. `2-Contador` y `3-FormularioLibro`: componentes, clics, formularios y callbacks.
3. `4-ListaUsuarios`: API simulada.
4. `5-hooks`: custom hooks y reloj simulado.
5. `6-rutas`: contexto, rutas y ruta protegida.
