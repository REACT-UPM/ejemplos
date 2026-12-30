# Tres en raya con Redux Toolkit

Ejercicio de la presentación «Opcional - Redux Toolkit». Parte de la rama `main` de
https://github.com/REACT-UPM/ejemplo_tres_en_raya y pasa el estado de `App` a Redux.

```
npm install
npm run dev
```

Cambia respecto a `main`:

- `src/redux/gameSlice.js` y `src/redux/store.js`: nuevos.
- `src/main.jsx`: envuelve `App` en `Provider`.
- `src/App.jsx`: lee con `useSelector` y cambia el estado con `dispatch`.

`Board`, `Square`, `Header` y `Reset` no cambian: siguen recibiendo props.
