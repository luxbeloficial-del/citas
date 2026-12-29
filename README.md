# Luxbel: citas y reservas

App web para que un negocio reciba reservas con su propio link.

- `index.html`, `js/`, `css/`: la app del negocio.
- `r/`: la página pública donde reservan los clientes (`r/?nombre-del-negocio`).
- `supabase/correo-codigo.html`: plantilla del correo con el código de acceso. Se pega en Supabase, en las plantillas "Confirm sign up" y "Magic link or OTP".

No necesita compilación: GitHub Pages publica los archivos tal como están. La clave de `js/common.js` es la pública; los datos se protegen con las reglas de la base de datos.
