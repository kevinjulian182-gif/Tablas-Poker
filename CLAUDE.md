# Pokermagia · Tablas

Tablas de rangos de póker en HTML estático, sin build ni dependencias. Repo público.

- `index.html` es la página principal, con las tablas `tablas_micros.html` y `tablas_nl25.html`. Los datos están en `ranges.js`, `ranges25.js` y `splits.js`.
- `ranges25.js` se genera con `_build_ranges25.py` / `_build25.ps1`: se cambia el generador, no el archivo a mano.
- Servidor local en Windows: `serve.ps1` (puerto 7823). En cualquier otro sistema basta un servidor estático.

## Variables para una sesión en la nube

Ninguna.
