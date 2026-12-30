# Tres en raya

Un juego completo con componentes, props y estado en el componente superior. Va con el módulo 17 y es el punto de partida de «Opcional - Redux Toolkit».

## Cómo ejecutarlo

```
npm install
npm run dev
```

Abre http://localhost:5173/

## Qué probar

1. Al cargar, `src/App.jsx` pide una partida empezada a https://api.npoint.io. Sin conexión se empieza con el tablero vacío.
2. Juega un par de turnos: el título de la pestaña cambia con cada uno.
3. Pulsa el botón de reiniciar.

El juego no comprueba quién ha ganado.

## Otras versiones

Esta carpeta es la rama `main` de https://github.com/REACT-UPM/ejemplo_tres_en_raya. En ese repositorio hay tres ramas más:

| Rama | Qué añade |
| --- | --- |
| [`bootstrap`](https://github.com/REACT-UPM/ejemplo_tres_en_raya/tree/bootstrap) | React-Bootstrap |
| [`router`](https://github.com/REACT-UPM/ejemplo_tres_en_raya/tree/router) | React Router |
| [`redux`](https://github.com/REACT-UPM/ejemplo_tres_en_raya/tree/redux) | Redux |

La versión con Redux Toolkit está en la carpeta `tres-en-raya-redux-toolkit`.
