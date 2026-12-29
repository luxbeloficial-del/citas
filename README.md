# Luxbel: citas y reservas

App web para que un negocio reciba reservas con su propio link.

- `index.html`, `js/`, `css/`: la app del negocio.
- `r/`: la página pública donde reservan los clientes (`r/?nombre-del-negocio`).
- `img/r/`: imágenes sin fondo para la app; `img/locales/`: locales de la entrada.
- `css/app.css` y `js/mueve.js`: estilo y animaciones del panel (las páginas públicas no los usan).
- `img/`: fotos de Unsplash (licencia Unsplash, uso comercial libre).
- `supabase/functions/crear-cuenta`: función que da de alta cuentas con correo y contraseña, sin enviar correos.

No necesita compilación: GitHub Pages publica los archivos tal como están. La clave de `js/common.js` es la pública; los datos se protegen con las reglas de la base de datos.
