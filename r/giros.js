// Palabras y negocio de ejemplo de cada giro
const g = (cta, serv, gal, antes, menu = serv) => ({ cta, serv, gal, antes, menu }) // menu: cómo se llama esa sección en el menú de arriba
export const GIRO = {
  'Barbería': g('Reservar cita', 'Servicios', 'Cortes', 'Antes de venir'),
  'Belleza': g('Agendar mi cita', 'Servicios', 'El salón', 'Antes de tu cita'),
  'Uñas': g('Agendar mi cita', 'Servicios', 'Nuestros trabajos', 'Antes de tu cita'),
  'Estética': g('Agendar valoración', 'Tratamientos', 'La clínica', 'Antes de tu tratamiento'),
  'Spa y masajes': g('Reservar un masaje', 'Masajes y rituales', 'El lugar', 'Tu visita', 'Servicios'),
  'Salud': g('Agendar cita', 'Consultas', 'Instalaciones', 'Prepara tu consulta'),
  'Tatuajes': g('Apartar mi cita', 'Servicios', 'Trabajos', 'Antes de tatuarte'),
  'Entrenamiento': g('Reservar sesión', 'Sesiones', 'El gimnasio', 'Antes de entrenar'),
  'Clases': g('Reservar mi lugar', 'Clases', 'Nuestras clases', 'Antes de tu clase'),
  'Mascotas': g('Agendar cita', 'Servicios', 'Nuestros clientes', 'Antes de traerlo'),
  'Otro': g('Reservar cita', 'Servicios', 'Fotos', 'Antes de tu cita')
}
const semana = (a, b, sab) => [1, 2, 3, 4, 5].map(weekday => ({ weekday, opens: a, closes: b })).concat(sab ? [{ weekday: 6, opens: sab[0], closes: sab[1] }] : [])
export const MAS = {
  'Uñas': { name: 'Estudio Coral', category: 'Uñas', description: 'Manicure, gel y diseños a mano. Trae tu idea o escoge una de nuestro catálogo.', address: 'Colonia Del Valle, Ciudad de México', instagram: 'estudiocoral', policy: 'Si traes gel de otro lugar, avísanos para apartar tiempo de retiro.', hours: semana('10:00', '19:00', ['10:00', '17:00']),
    services: [['Manicure en gel', 'Limpieza, forma y esmalte', 60, 350], ['Uñas acrílicas', 'Con el largo que quieras', 120, 550], ['Diseño a mano', 'Dibujo en dos uñas', 30, 120], ['Pedicure', 'Exfoliación y esmalte', 60, 390], ['Retiro de gel', 'Sin lastimar la uña', 30, 100]] },
  'Tatuajes': { name: 'Tinta Norte', category: 'Tatuajes', description: 'Línea fina, sombras y piezas grandes. Dibujamos tu tatuaje antes de la cita.', address: 'Barrio Antiguo, Monterrey', instagram: 'tintanorte.tattoo', policy: 'Come bien antes de venir y trae identificación. Solo atendemos a mayores de 18 años.', hours: semana('12:00', '20:00', ['11:00', '20:00']),
    services: [['Asesoría y boceto', 'Revisamos tu idea y el tamaño', 30, 200], ['Tatuaje chico', 'Hasta 7 cm', 90, 900], ['Tatuaje mediano', 'Hasta 15 cm', 180, 2200], ['Sesión larga', 'Brazo, espalda o pierna', 300, 4500], ['Retoque', 'Piezas hechas aquí', 60, 400]] },
  'Entrenamiento': { name: 'Fuerza Sur', category: 'Entrenamiento', description: 'Entrenamiento personal y en grupos chicos. Tu primera sesión sirve para medir y armar tu plan.', address: 'Colonia Narvarte, Ciudad de México', instagram: 'fuerzasur.gym', policy: 'Trae toalla y agua. Llega 10 minutos antes para calentar.', hours: semana('06:00', '21:00', ['08:00', '14:00']),
    services: [['Primera sesión', 'Medidas y plan de trabajo', 60, 250], ['Sesión personal', 'Uno a uno con tu entrenador', 60, 400], ['Entrenar en pareja', 'Precio por los dos', 60, 600], ['Grupo de fuerza', 'Hasta 6 personas', 60, 150], ['Revisión de avance', 'Medidas y ajuste del plan', 30, 180]] },
  'Clases': { name: 'Casa Prisma', category: 'Clases', description: 'Yoga, pilates y movilidad en grupos chicos. Hay clases para quien empieza desde cero.', address: 'Centro, Querétaro', instagram: 'casaprisma', policy: 'Trae ropa cómoda. Aquí te prestamos tapete.', hours: semana('07:00', '20:00', ['08:00', '13:00']),
    services: [['Clase muestra', 'Para conocernos', 60, 80], ['Yoga', 'Todos los niveles', 60, 180], ['Pilates en piso', 'Abdomen y postura', 50, 200], ['Movilidad', 'Espalda, cadera y hombros', 45, 160], ['Clase privada', 'Tú y tu maestra', 60, 450]] },
  'Mascotas': { name: 'Patas Limpias', category: 'Mascotas', description: 'Baño, corte y consulta para perros y gatos. Los tratamos con calma y te avisamos cuando están listos.', address: 'Colonia Chapalita, Guadalajara', instagram: 'pataslimpias.mx', policy: 'Trae su cartilla de vacunación y su correa. Los gatos, en transportadora.', hours: semana('09:00', '18:00', ['09:00', '15:00']),
    services: [['Baño', 'Secado, uñas y oídos', 60, 280], ['Baño y corte', 'Según su raza', 90, 420], ['Consulta veterinaria', 'Revisión general', 30, 350], ['Vacuna', 'Incluye registro en cartilla', 20, 300], ['Corte de uñas', 'Perros y gatos', 15, 90]] }
}
// Fotos de muestra por servicio en los giros nuevos. Si nada coincide, el servicio va sin foto.
export const TEMA = {
  'Tatuajes': [[/boceto|asesor|dise/, 'tat8'], [/chico|peque|l[ií]nea|mini/, 'tat7'], [/mediano/, 'tat14'], [/larga|grande|espalda|manga/, 'tat2'], [/retoque|tatua/, 'tat5']],
  'Entrenamiento': [[/primera|valorac|medida|avance/, 'gym1'], [/personal|privad/, 'gym5'], [/grupo|funcional/, 'gym18'], [/pareja/, 'gym8'], [/fuerza|pesas/, 'gym2'], [/yoga/, 'gym11']],
  'Clases': [[/yoga/, 'gym11'], [/pilates/, 'gym7'], [/movilidad|estira/, 'gym3'], [/zumba|baile|aer[oó]bic/, 'gym18'], [/muestra|grupo/, 'spa24'], [/privada|personal/, 'gym12']],
  'Mascotas': [[/gat[oa]/, 'mas14'], [/ba[ñn]o y corte|corte.*(pelo|raza)|grooming|est[eé]tica/, 'mas8'], [/ba[ñn]o/, 'mas1'], [/consulta|veterin|vacuna|gato/, 'mas14'], [/perro|paseo|guarder/, 'mas11']],
  'Otro': []
}
