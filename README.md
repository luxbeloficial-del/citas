# Luxbel: citas y reservas

App web para que un negocio reciba reservas con su propio link.

- `index.html`, `js/`, `css/`: la app del negocio.
- `r/`: la página pública donde reservan los clientes (`r/?nombre-del-negocio`).
- `img/r/`: fotos del panel; `img/locales/`: locales de la entrada; `img/p/` (1500), `img/p/m/` (800) y `img/p/c/` (480): fotos de los diseños en tres tamaños. Sus medidas y color están en `r/fotos.js`.
- `sw.js`: guarda la app en el celular para que abra al instante y sin internet. Lo escribe `node herramientas/version.mjs`.
- `css/app.css` y `js/mueve.js`: estilo y animaciones del panel (las páginas públicas no los usan).
- `img/`: fotos de Unsplash (licencia Unsplash, uso comercial libre).
- `supabase/functions/crear-cuenta`: función que da de alta cuentas con correo y contraseña, sin enviar correos.

**Antes de subir cualquier cambio hay que correr `node herramientas/version.mjs`.** Si no, quien ya abrió la app sigue viendo la versión anterior.

No necesita compilación: GitHub Pages publica los archivos tal como están. La clave de `js/common.js` es la pública; los datos se protegen con las reglas de la base de datos.
