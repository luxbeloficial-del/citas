# Luxbel

- Antes de cada commit corre `node herramientas/version.mjs`: escribe `sw.js` con la huella de cada archivo. Si se olvida, quien ya abrió la app no recibe el cambio. `--revisa` dice si está al día.
- Ese mismo comando pone la versión en `index.html`, `r/index.html` y `js/common.js` (si no coinciden, la app se baja de nuevo sola) y copia los colores de `index.html` a `css/app.css`.
- La app es blanca aunque el celular esté en modo oscuro: no quitar `color-scheme: only light` de las dos portadas.
- `js/mueve.js` no debe importar nada: `index.html` lo usa antes de que baje el resto.
- La bienvenida, el esqueleto de carga y el vigilante de arranque están dentro de `index.html` y `r/index.html` para que se vean sin esperar ningún archivo.
- Los estilos de cada diseño (`r/d/<id>.css`) se agregan al final de `<body>`, después de los generales; si van antes, los diseños se mueven.
- Foto nueva en `img/p/`: también va en `img/p/m/` (800) e `img/p/c/` (480), y con su medida y color en `r/fotos.js`.
- Todo dato que lee el panel al abrir viene de la función `mi_panel` de Supabase, en una sola consulta.
- **Barra de dirección de Safari (iPhone).** Lo de atrás solo se ve si la página completa se desliza (`.dentro`, sin cuadros con scroll por dentro) y si nada `fixed` ni `sticky` toca los últimos 10px de abajo, ni transparente ni mientras se mueve. Los botones de abajo flotan a 14-16px y aparecen con opacidad o escala, nunca subiendo desde la orilla. Hojas, sombras y menús se abren con `encima()` de `js/common.js`: en iPhone son `absolute` y bajan 240px de más. Vale también para `r/`.
- **Secciones bloqueadas.** `cerrada(k)` en `js/app.js` decide qué sección espera a que se termine de configurar y `traba()` pinta la pantalla. Clientes, Diseños, Notificaciones, Cuenta y Ayuda nunca se bloquean. Un cliente guardado antes de crear el negocio lleva `owner_id` y `business_id` nulo; al crear el negocio, un trigger lo pasa a él.
- **Cuenta** copia la de EatShop. Nombre, teléfono, cumpleaños y foto de la persona van en `user_metadata`; la foto de perfil del negocio es otra (`businesses.logo`).
- **Avisos de conexión.** Nunca decir "internet lento": que algo tarde no dice por qué. "Sin señal" solo si `navigator.onLine` es falso; una falla suelta se reintenta callada. Los cronómetros usan `window.tarda()`, que no cuenta con la app dormida. Las lecturas (`doble()` en `js/common.js`) mandan una segunda petición a los 4 s, porque al despertar un iPhone la primera conexión suele venir muerta.
- **Tarjeta de lealtad** (en Clientes). La regla vive en `businesses.loyalty_*`; las visitas en `clients.stamps`. Las suma y corrige el trigger `private.suma_visita` cuando una cita pasa a terminada (`appointments.stamped` evita contar doble), solo con la tarjeta activa. Las ideas por giro están en `LEAL`, en `js/app.js`.
- **Atrás cierra lo que flota.** Hojas, avisos y menús son un paso del historial (`capa()` en `js/common.js`). Todo cambio de pantalla pasa por `go()`, `back()` o `sinCapas()`, nunca por `history` directo, para no dejar pasos de más. Algo nuevo que flote debe registrarse con `capa()`.
