# Ejemplos

## Cómo se usan

- **Los ejemplos cortos están en `ejemplos_por_temas`.** Es un solo proyecto: se instala una vez y en `src/main.jsx` se elige cuál se ve.
- **Los demás son proyectos completos.** Entra en su carpeta y sigue su README. Casi todos se arrancan con `npm install` y `npm run dev`.

Con Node 24 funcionan todos. Con Node 22 hace falta la 22.22 o posterior.

## Qué hay

| Módulo | Carpeta | Qué enseña |
| --- | --- | --- |
| 01 y Repaso de JavaScript | `MPA_con_SPA` | Una web de varias páginas con dos SPA dentro: cuándo conviene cada cosa |
| 04 a 20 | `ejemplos_por_temas` | Los ejemplos cortos de cada tema |
| 13 | `ejemplo_error_boundary` | Qué ve el usuario cuando falla un componente |
| 17 | `ejemplo_tres_en_raya` | Un juego completo con componentes, props y estado |
| 17 | `ejemplos_rutas` | React Router, de menos a más, en cuatro proyectos |
| Después del 17 | `ejemplo_peliculas` | Una aplicación que junta estado, efectos, formularios y rutas |
| 20 | `ejemplo_llamada_IA_con_y_sin_server` | Por qué la clave de una IA no puede estar en el navegador |
| 20 | `seguridad-web` | Seis ataques en una aplicación completa (XSS, robo del token, permisos, CSRF, secretos e IA), con la versión que falla y la que lo corrige |
| 20 y Complemento - Seguridad en el servidor | `seguridad-servidor` | Contraseñas, JWT, ids y servidor intermedio con sesión y límite |
| 21 | `testing-vitest` | Tests de componentes, hooks y rutas con Vitest |
| 21 | `testing-jest` | Los mismos tests con Jest |
| Opcional - Redux Toolkit | `redux-toolkit` | Lista de tareas con Redux Toolkit |
| Opcional - Redux Toolkit | `tres-en-raya-redux-toolkit` | El tres en raya con el estado en Redux Toolkit |

En el módulo 20 se practica sobre todo con `seguridad-web`. Para la clave de la IA, primero `ejemplo_llamada_IA_con_y_sin_server` y después `npm run proxy` de `seguridad-servidor`.
