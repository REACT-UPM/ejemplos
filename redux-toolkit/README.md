# Tareas con Redux Toolkit

Ejemplo de la presentación «Opcional - Redux Toolkit». Una lista de tareas con filtro y carga inicial.

```
npm install
npm run dev
npm test
```

Orden de lectura:

1. `src/redux/tareasSlice.js`: estado inicial, reducers y acciones, incluida la carga asíncrona.
2. `src/redux/filtroSlice.js`: el slice más pequeño posible.
3. `src/redux/store.js`: une los dos reducers.
4. `src/main.jsx`: `Provider` da acceso al store.
5. `src/redux/selectores.js`: qué lee cada componente.
6. `src/componentes/`: `useSelector` para leer y `useDispatch` para cambiar.
7. `src/redux/tareasSlice.test.js`: los reducers se prueban sin React.

Requiere Node 22.12 o superior.
