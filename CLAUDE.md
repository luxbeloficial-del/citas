# Luxbel

- Antes de cada commit corre `node herramientas/version.mjs`: escribe `sw.js` con la huella de cada archivo. Si se olvida, quien ya abrió la app no recibe el cambio. `--revisa` dice si está al día.
- Ese mismo comando pone la versión en `index.html`, `r/index.html` y `js/common.js` (si no coinciden, la app se baja de nuevo sola) y copia los colores de `index.html` a `css/app.css`.
- La app es blanca aunque el celular esté en modo oscuro: no quitar `color-scheme: only light` de las dos portadas.
- `js/mueve.js` no debe importar nada: `index.html` lo usa antes de que baje el resto.
- La bienvenida, el esqueleto de carga y el vigilante de arranque están dentro de `index.html` y `r/index.html` para que se vean sin esperar ningún archivo.
- Los estilos de cada diseño (`r/d/<id>.css`) se agregan al final de `<body>`, después de los generales; si van antes, los diseños se mueven.
- Foto nueva en `img/p/`: también va en `img/p/m/` (800) e `img/p/c/` (480), y con su medida y color en `r/fotos.js`.
- Todo dato que lee el panel al abrir viene de la función `mi_panel` de Supabase, en una sola consulta.
