# envíos

App personal (PWA) para seguir envíos. Sin compilación. Interfaz, comentarios y respuestas en español.

- Lo que llega a `main` se publica solo en GitHub Pages. No hay entorno de pruebas.
- Al cambiar cualquier archivo, sube `CACHE` en `sw.js`.
- Los datos reales están en Supabase, detrás del inicio de sesión. No pruebes contra ellos: usa datos inventados.
- El repositorio no guarda datos personales, pedidos ni claves privadas.
- Comparte origen (`localStorage` y caché) con las demás apps de `finercarlos.github.io`, que están en otros repositorios. Usa claves con el prefijo de la app y no borres cachés ajenas.

## Cuánto comprobar

- Prueba una vez lo que hayas cambiado. En lo visual, mira capturas de móvil y escritorio, en claro y en oscuro si la página tiene los dos temas.
- Haz lo que se ha pedido. Si ves otra cosa que merezca la pena, apúntala al final y no la toques.
