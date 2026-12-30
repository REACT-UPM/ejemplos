# Ejemplos de seguridad en el servidor

Cuatro programas cortos e independientes. `jwt` y `proxy` son del módulo 21, «Seguridad en aplicaciones web»; `contrasenas` e `ids`, de la presentación «Complemento - Seguridad en el servidor». No necesitan base de datos ni la aplicación de React.

```
npm install
```

| Comando | Qué enseña |
| --- | --- |
| `npm run contrasenas` | Hash con salt frente a SHA-256 |
| `npm run jwt` | Un JWT se lee sin la clave, pero no se puede modificar |
| `npm run ids` | Id numérico, uuid y autorización |
| `npm run proxy` | Middleware para llamar a una IA u otra API: sesión, límite y validación |

Los dos últimos usan el puerto 3000: arranca uno cada vez. En Windows PowerShell escribe `curl.exe` en vez de `curl`.
