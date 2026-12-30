# ejemplo_llamada_IA_con_y_sin_server
App de ejemplo con llamada a un proveedor de IA usando y sin usar un servidor

Enseña por qué la clave de la IA no puede estar en el navegador. Va con el módulo 20.

- `CLIENTE`: la aplicación de React, con dos versiones del mismo componente.
- `SERVER`: el servidor intermedio que guarda la clave.

Necesitas una clave de Groq: https://console.groq.com/keys

## 1. Sin servidor: la clave queda a la vista

1. En `CLIENTE/src/FetchIASinServer.jsx`, escribe tu clave en `GROQ_API_KEY`.
2. Arranca el cliente y abre http://localhost:5173/

   ```
   cd CLIENTE
   npm install
   npm run dev
   ```

3. Pide una recomendación con la pestaña Network abierta. La clave se lee en la cabecera `Authorization` de la petición.
4. Borra la clave del fichero antes de seguir. No la subas a GitHub.

## 2. Con servidor: la clave no sale de él

1. En `SERVER`, copia `.env.example` con el nombre `.env` y escribe ahí tu clave. `.gitignore` evita que `.env` se suba a GitHub.
2. En otro terminal, arranca el servidor:

   ```
   cd SERVER
   npm install
   npm start
   ```

3. En `CLIENTE/src/main.jsx`, importa `./FetchIAConServer.jsx` en lugar de `./FetchIASinServer.jsx` y usa ese componente.
4. Repite la petición. Ahora va a `localhost:3001` y no lleva ninguna clave.

## 3. Lo que falta para publicarlo

Este servidor atiende a cualquiera, así que cualquiera puede gastar tu cuota. El siguiente paso está en la carpeta `seguridad-servidor`: `npm run proxy` añade sesión, límite de peticiones y validación.
