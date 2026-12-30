# Seguridad en aplicaciones web

Una aplicación pequeña de React con su servidor y, aparte, la web de un atacante.
Son seis casos. En cada uno está la versión que falla y la que lo corrige, para
probar las dos y comparar el código.

Es la práctica de la presentación «21 Seguridad en aplicaciones web».

> Todo funciona en tu ordenador, con usuarios, claves y datos inventados. Estos
> ataques solo se prueban aquí o en aplicaciones tuyas. Hacerlo en la web de otra
> persona sin su permiso es delito.

## Arrancar

Hace falta Node 22.22 o posterior, o Node 24.

1. Instala las dependencias:

   ```
   npm ci
   ```

2. Copia el fichero `.env.example` y llama `.env` a la copia (es para el caso 5).

3. Abre dos terminales en esta carpeta, uno para cada orden:

   ```
   npm run servidor
   npm run dev
   ```

| Dirección | Qué es |
|---|---|
| http://localhost:5173 | La aplicación |
| http://localhost:3100 | Nuestro servidor (la API) |
| http://127.0.0.1:4100/premio | La web del atacante |
| http://127.0.0.1:4100/botin | Lo que ha robado el atacante |

Escribe `localhost` y `127.0.0.1` tal como están en la tabla. Para el navegador
son dos sitios distintos, y el caso 4 depende de eso.

Usa Chrome o Edge: está probado con Chromium. Safari puede no guardar en
`localhost` las cookies con `Secure`, y entonces no funcionan los casos 2, 3 y 4.

## Los casos

| Caso | Qué se ve | Cliente | Servidor |
|---|---|---|---|
| 1. XSS | Un comentario y un enlace que ejecutan código. Pintar como texto, limpiar el HTML y comprobar los enlaces | `src/casos/1-xss` | `servidor/1-xss.js` |
| 2. Robo del token | El mismo XSS con el token en `localStorage` y en una cookie `HttpOnly` | `src/casos/2-token` | `servidor/sesion.js` |
| 3. Permisos | Ocultar un botón frente a comprobar el permiso. Bajar datos de más | `src/casos/3-permisos` | `servidor/3-permisos.js` |
| 4. CSRF | Otra web hace una transferencia con la sesión de Ana | `src/casos/4-csrf` | `servidor/4-csrf.js` |
| 5. Secretos | Una variable `VITE_` acaba escrita en `dist` | `src/casos/5-secretos` | `scripts/buscar-clave.mjs` |
| 6. Respuesta de una IA | Una reseña con una orden para la IA consigue que se ejecute código | `src/casos/6-ia` | `servidor/6-ia.js` |

El primer comentario de cada caso responde a tres preguntas: qué hace el
atacante, por qué funciona y qué lo corrige.

### 1. XSS

Pulsa los tres botones. Con «MAL» sale un aviso al pintar el comentario de Malo.
Prueba también su enlace, «Su web». En los otros dos no se ejecuta nada.

### 2. Robo del token

1. A la izquierda, entra como Ana y pulsa «Ver los comentarios».
2. A la derecha, haz lo mismo.
3. Abre http://127.0.0.1:4100/botin y compara los dos robos.
4. En el primero, pulsa «Usar el token desde aquí».

Con la cookie, el atacante no se lleva la sesión, pero sí lee los datos de Ana
mientras ella tiene la página abierta. `HttpOnly` reduce el daño. Lo que lo evita
es no tener el XSS.

### 3. Permisos

Entra como Ana, que es lectora, y pulsa «Cargar los usuarios» y «Borrar a Eva sin
el botón» en los dos lados. Fíjate también en todo lo que llega con «MAL» y no se
pinta. Después entra como Luis, que es administrador.

«Reiniciar los datos» devuelve los usuarios y los saldos a su sitio.

### 4. CSRF

Entra como Ana con cada tipo de cookie y prueba los tres ataques de la web del
atacante. Esto es lo que contesta el servidor:

| Ataque | `SameSite=None` | `SameSite=Lax` |
|---|---|---|
| 1. Formulario contra la ruta mala | Transfiere | 401: la cookie no llega |
| 2. Enlace contra un GET que cambia datos | Transfiere | Transfiere |
| 3. Formulario contra la ruta buena | 403 | 403 |

En el terminal del servidor se ve de dónde viene cada petición.

### 5. Secretos

```
npm run buscar-clave
```

Compila la aplicación y busca en `dist` las dos claves inventadas del `.env`.

### 6. Respuesta de una IA

Pulsa «Resumir con IA» en los dos lados. La IA es simulada y no necesita clave.
El resumen es falso en los dos: lo que cambia es que en uno, además, se ejecuta
código.

## Con una Content Security Policy

Para el servidor (Ctrl+C) y ejecuta:

```
npm run csp
```

Compila la aplicación y la sirve en http://localhost:3100 con una CSP. Repite
allí los casos 1, 2 y 6: el fallo sigue en el código, pero el navegador no lo
ejecuta y lo explica en la consola. Con `npm run dev` no hay CSP.

## Para practicar

- Añade a `src/urlSegura.js` los enlaces de correo (`mailto:`).
- Haz que en el caso 3 nadie pueda borrarse a sí mismo. ¿Dónde se comprueba?
- Busca en el caso 6 otra reseña que engañe a la IA. ¿Qué parte del código sigue
  protegiendo al usuario?

Lo que pasa solo en el servidor (contraseñas, ids e IDOR, proxy con límite de
peticiones) está en [seguridad-servidor](../seguridad-servidor).
