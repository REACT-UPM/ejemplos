# Ejemplos

## Cómo se usan

- **Los ejemplos cortos están en `ejemplos_por_temas`.** Es un solo proyecto: se instala una vez y en `src/main.jsx` se elige cuál se ve.
- **Los demás son proyectos completos.** Entra en su carpeta y sigue su README. Casi todos se arrancan con `npm install` y `npm run dev`.

Con Node 24 funcionan todos. Con Node 22 hace falta la 22.22 o posterior.

## Qué hay

| Módulo | Carpeta | Qué enseña |
| --- | --- | --- |
| 01 y Repaso de JavaScript | `MPA_con_SPA` | Una web de varias páginas con dos SPA dentro: cuándo conviene cada cosa |
| 04 a 21 | `ejemplos_por_temas` | Los ejemplos cortos de cada tema |
| 13 | `ejemplo_error_boundary` | Qué ve el usuario cuando falla un componente |
| 17 | `ejemplo_tres_en_raya` | Un juego completo con componentes, props y estado |
| 17 | `ejemplos_rutas` | React Router, de menos a más, en cuatro proyectos |
| Después del 17 | `ejemplo_peliculas` | Una aplicación que junta estado, efectos, formularios y rutas |
| 19 y 22 | `biblioteca` | La misma aplicación ordenada y sin ordenar, un ejercicio para ordenarla y tests de extremo a extremo con Playwright |
| 21 | `ejemplo_llamada_IA_con_y_sin_server` | Por qué la clave de una IA no puede estar en el navegador |
| 21 | `seguridad-web` | Seis ataques en una aplicación completa (XSS, robo del token, permisos, CSRF, secretos e IA), con la versión que falla y la que lo corrige |
| 21 y Complemento - Seguridad en el servidor | `seguridad-servidor` | Contraseñas, JWT, ids y servidor intermedio con sesión y límite |
| 22 | `testing-vitest` | Tests de componentes, hooks y rutas con Vitest |
| 22 | `testing-jest` | Los mismos tests con Jest |
| 23 | `csr-y-ssr` | La misma página pintada en el navegador y en el servidor. Se arranca con `npm start` |
| Opcional - Redux Toolkit | `redux-toolkit` | Lista de tareas con Redux Toolkit |
| Opcional - Redux Toolkit | `tres-en-raya-redux-toolkit` | El tres en raya con el estado en Redux Toolkit |

En el módulo 21 se practica sobre todo con `seguridad-web`. Para la clave de la IA, primero `ejemplo_llamada_IA_con_y_sin_server` y después `npm run proxy` de `seguridad-servidor`.
