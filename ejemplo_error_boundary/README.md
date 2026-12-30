# ErrorBoundary con react-error-boundary

Qué ve el usuario cuando un componente falla al pintarse, con `ErrorBoundary` y sin él. Va con el módulo 16.

## Cómo ejecutarlo

```
npm install
npm run dev
```

Abre http://localhost:5173/ con la consola del navegador abierta.

## Qué probar

1. Pulsa «Provocar error». Solo desaparece la tarjeta del usuario: en su lugar sale el aviso de `ErrorFallback` y en la consola, `[onCaughtError]`.
2. Pulsa «Reintentar». `onReset` devuelve un usuario válido y la tarjeta vuelve.
3. Pulsa «Provocar error sin protección». La página entera se queda en blanco y en la consola sale `[onUncaughtError]`. Recarga para volver a empezar.

## Dónde mirar

- `src/App.jsx`: qué parte está dentro de `<ErrorBoundary>` y qué parte no.
- `src/ErrorFallback.jsx`: lo que se ve en lugar del componente que ha fallado.
- `src/main.jsx`: el registro de errores de `createRoot`.
- `src/main2.jsx`: cómo enviar esos errores a un servidor. Es solo de consulta: la aplicación no lo usa.
