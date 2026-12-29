// Catálogo de portadas. id: solo letras. base: estructura del resto de la página. c: composición de la portada (r/portadas.js)
const F = { cond: '"Barlow Condensed",Impact,sans-serif', anton: 'Anton,Impact,sans-serif', archivo: 'Archivo,system-ui,sans-serif', bodoni: '"Bodoni Moda",Georgia,serif', young: '"Young Serif",Georgia,serif', syne: 'Syne,system-ui,sans-serif', italiana: 'Italiana,Georgia,serif', bowlby: '"Bowlby One",Impact,sans-serif', jost: 'Jost,system-ui,sans-serif', gilda: '"Gilda Display",Georgia,serif', marc: 'Marcellus,Georgia,serif', source: '"Source Sans 3",system-ui,sans-serif' }
const W = { cond: 700, archivo: 800, syne: 700, bodoni: 500, jost: 500, source: 700 }
const claro = { bg: '#fff', ink: '#141414', mute: '#5d5d5d', line: '#dadada', card: '#f4f4f4', 'color-scheme': 'light' }
// v: cb fondo de portada, ci letra, cx botón, cxi letra del botón, ac acento, pie y sua tonos del resto
const n = (id, g, name, base, c, fo, f, v, o) => ({ id, g, name, base, c, fo, v: { hf: F[f], hw: W[f] || 400, ...(f === 'archivo' ? { h2: 'min(38px,8vw)', sb: '20px' } : {}), ...v }, ...o })
export const DESIGNS = [
  { id: 'barberia', g: 'Barbería', name: 'Clásica' },
  n('barberiarotulo', 'Barbería', 'Rótulo', 'barberia', 'letrero', ['bar2'], 'cond', { cb: '#120d0a', ci: '#fff', cx: '#fff', cxi: '#141414', ac: '#9a3b1c', vel: '#00000070' }, { up: 1 }),
  n('barberiacartel', 'Barbería', 'Cartel', 'barberia', 'cartel', ['bar9'], 'anton', { cb: '#17386b', ci: '#fff', cx: '#d8342b', cxi: '#fff', ac: '#c42c24', ...claro, pie: '#17386b' }, { up: 1 }),
  n('barberiaprecios', 'Barbería', 'Lista de precios', 'barberia', 'precios', ['bar28'], 'cond', { cb: '#1c1a19', ci: '#fff', cx: '#e0b04c', cxi: '#1c1a19', ac: '#a86f12' }, { up: 1 }),
  n('barberiacortes', 'Barbería', 'Cortes', 'barberia', 'tira', ['bar5', 'bar9', 'bar12', 'bar21', 'bar10'], 'archivo', { cb: '#fff', ci: '#141414', cx: '#141414', cxi: '#fff', ac: '#141414', ...claro, pie: '#141414' }, { up: 1 }),
  { id: 'belleza', g: 'Belleza', name: 'Retrato' },
  n('bellezarevista', 'Belleza', 'Revista', 'belleza', 'revista', ['pel26'], 'bodoni', { cb: '#5b4482', ci: '#fff', cx: '#fff', cxi: '#33264a', ac: '#5b4482', pie: '#33264a', pii: '#fff', sua: '#eeebf4', pos: '50% 30%' }),
  n('bellezasalon', 'Belleza', 'Tres fotos', 'belleza', 'trio', ['pel3', 'pel29', 'pel7'], 'jost', { cb: '#fff', ci: '#1f1c1b', cx: '#1f1c1b', cxi: '#fff', ac: '#7d4a32', pie: '#1f1c1b', pii: '#fff', sua: '#f3efec' }),
  n('bellezamitad', 'Belleza', 'Dos mitades', 'belleza', 'mitad', ['pel8'], 'young', { cb: '#5a1626', ci: '#fff', cx: '#fff', cxi: '#5a1626', ac: '#8a2239', pie: '#5a1626', pii: '#fff' }),
  n('bellezarosa', 'Belleza', 'Rosa', 'belleza', 'color', ['pel2'], 'syne', { cb: '#c993a4', ci: '#3d0f20', cx: '#3d0f20', cxi: '#fff', ac: '#8f2f50', pos: '62% 100%' }),
  n('unasrosa', 'Uñas', 'Color', 'belleza', 'color', ['una9'], 'syne', { cb: '#f58ca4', ci: '#4d0820', cx: '#4d0820', cxi: '#fff', ac: '#b3224c', pie: '#4d0820', pii: '#fff' }),
  n('unasgaleria', 'Uñas', 'Trabajos', 'belleza', 'tira', ['una8', 'una6', 'una1', 'una5', 'una4'], 'bodoni', { cb: '#fff', ci: '#201a1c', cx: '#b01f3c', cxi: '#fff', ac: '#b01f3c', pie: '#201a1c', pii: '#fff' }),
  n('unasmarco', 'Uñas', 'Marco', 'belleza', 'marco', ['una6'], 'italiana', { cb: '#ece6f0', ci: '#3b2f49', cx: '#3b2f49', cxi: '#fff', ac: '#6b5587', pie: '#3b2f49', pii: '#fff', sua: '#ece6f0' }),
  n('unasagenda', 'Uñas', 'Con precios', 'belleza', 'precios', ['una2'], 'jost', { cb: '#fff', ci: '#2a2023', cx: '#c23b63', cxi: '#fff', ac: '#c23b63' }),
  { id: 'estetica', g: 'Estética', name: 'Catálogo' },
  n('esteticamitad', 'Estética', 'Dos mitades', 'estetica', 'mitad', ['est6'], 'marc', { cb: '#cfe3df', ci: '#17403b', cx: '#17403b', cxi: '#fff', ac: '#1f5d55', ph: '#fff', sua: '#e2efec', pie: '#17403b', pii: '#fff' }),
  n('esteticapiel', 'Estética', 'Piel', 'estetica', 'color', ['est31'], 'bodoni', { cb: '#85483a', ci: '#fff', cx: '#fff', cxi: '#5d2c20', ac: '#85483a', pie: '#5d2c20', pii: '#fff', pos: '50% 100%' }),
  n('esteticaluz', 'Estética', 'Marco', 'estetica', 'marco', ['est26'], 'italiana', { cb: '#fff', ci: '#3a2a20', cx: '#3a2a20', cxi: '#fff', ac: '#7a5234', ph: '#fff', pos: '50% 40%' }),
  n('esteticamosaico', 'Estética', 'Mosaico', 'estetica', 'mosaico', ['est1', 'est25', 'est27'], 'jost', { cb: '#f3d5d3', ci: '#40201f', cx: '#40201f', cxi: '#fff', ac: '#93433f', ph: '#fff', sua: '#f8e6e5', pie: '#40201f', pii: '#fff' }),
  { id: 'spa', g: 'Spa y masajes', name: 'Ventanal' },
  n('spamarco', 'Spa y masajes', 'Calma', 'spa', 'marco', ['spa5'], 'gilda', { cb: '#fff', ci: '#4a3b36', cx: '#6b534b', cxi: '#fff', ac: '#6b534b', osc: '#4a3b36', sua: '#f1ebe8' }),
  n('sparevista', 'Spa y masajes', 'Mosaico azul', 'spa', 'revista', ['spa21'], 'marc', { cb: '#0f4a52', ci: '#fff', cx: '#fff', cxi: '#0f4a52', ac: '#0f5f69', osc: '#0f4a52', sua: '#e1eef0', pos: '50% 60%' }),
  n('spamosaico', 'Spa y masajes', 'Tres momentos', 'spa', 'mosaico', ['spa26', 'spa9', 'spa10'], 'young', { cb: '#dbe7ec', ci: '#1f3b48', cx: '#1f3b48', cxi: '#fff', ac: '#2d5567', osc: '#1f3b48', sua: '#e6eef2' }),
  n('spanoche', 'Spa y masajes', 'Sauna', 'spa', 'letrero', ['spa10'], 'italiana', { cb: '#1f1614', ci: '#fff', cx: '#fff', cxi: '#2b1f1c', vel: '#1a0f0c40', ac: '#6e4a3f', osc: '#2b1f1c', sua: '#f0eae7' }),
  { id: 'salud', g: 'Salud', name: 'Consultorio' },
  n('saluddoctor', 'Salud', 'Tu especialista', 'salud', 'color', ['sal29'], 'source', { cb: '#f4f5f6', ci: '#0c4b50', cx: '#0b7f86', cxi: '#fff', ac: '#0b767d', osc: '#0c4b50', sua: '#e3f1f2', pos: '50% 0%' }),
  n('saludagenda', 'Salud', 'Consultas y precios', 'salud', 'precios', ['sal7'], 'source', { cb: '#fff', ci: '#16302a', cx: '#1d7a55', cxi: '#fff', ac: '#1d7a55', osc: '#14493a', sua: '#e5f2ec' }),
  n('saludmitad', 'Salud', 'Dos mitades', 'salud', 'mitad', ['sal25'], 'young', { cb: '#21407a', ci: '#fff', cx: '#fff', cxi: '#21407a', ac: '#2c56a5', osc: '#21407a', sua: '#e8edf7' }),
  n('saluddental', 'Salud', 'Dental', 'salud', 'marco', ['sal30'], 'archivo', { cb: '#ffe0d3', ci: '#5a2413', cx: '#d1502b', cxi: '#fff', ac: '#bf4320', osc: '#5a2413', sua: '#fdeee8' }),
  n('tatuajeflash', 'Tatuajes', 'Portafolio', 'barberia', 'tira', ['tat1', 'tat10', 'tat7', 'tat2', 'tat14'], 'anton', { cb: '#0d0d0d', ci: '#fff', cx: '#fff', cxi: '#0d0d0d', ac: '#b3202a' }, { up: 1 }),
  n('tatuajepiel', 'Tatuajes', 'Lateral', 'barberia', 'costado', ['tat1'], 'anton', { cb: '#b3202a', ci: '#fff', cx: '#fff', cxi: '#141414', ac: '#b3202a' }, { up: 1 }),
  n('tatuajetinta', 'Tatuajes', 'Tinta', 'barberia', 'cartel', ['tat7'], 'bodoni', { cb: '#fff', ci: '#111', cx: '#111', cxi: '#fff', ac: '#111', ...claro, pie: '#111', h2: 'min(48px,10.5vw)' }),
  n('tatuajeestudio', 'Tatuajes', 'Estudio', 'barberia', 'letrero', ['tat8'], 'archivo', { cb: '#0d0d0d', ci: '#fff', cx: '#fff', cxi: '#0d0d0d', ac: '#444' }, { up: 1 }),
  n('gymfuerza', 'Entrenamiento', 'Fuerza', 'barberia', 'costado', ['gym6'], 'anton', { cb: '#e8491d', ci: '#fff', cx: '#fff', cxi: '#141414', ac: '#d23f16', pos: '55% 50%' }, { up: 1 }),
  n('gymbarra', 'Entrenamiento', 'Barra', 'barberia', 'cartel', ['gym2'], 'archivo', { cb: '#0e3b44', ci: '#fff', cx: '#ffd23c', cxi: '#0e2b31', ac: '#0e6575', ...claro, pie: '#0e3b44' }, { up: 1 }),
  n('gymsala', 'Entrenamiento', 'La sala', 'barberia', 'letrero', ['gym17'], 'anton', { cb: '#11100e', ci: '#fff', cx: '#2fbf71', cxi: '#08210f', vel: '#00000038', ac: '#1c7f49' }, { up: 1 }),
  n('gymplanes', 'Entrenamiento', 'Con precios', 'barberia', 'precios', ['gym5'], 'archivo', { cb: '#fff', ci: '#141414', cx: '#1e49d8', cxi: '#fff', ac: '#1e49d8', ...claro, pie: '#141414' }, { up: 1 }),
  n('clasesgrupo', 'Clases', 'En grupo', 'belleza', 'mitad', ['gym7'], 'archivo', { cb: '#7a2f8f', ci: '#fff', cx: '#fff', cxi: '#5b1f6c', ac: '#7a2f8f', pie: '#5b1f6c', pii: '#fff', sua: '#f3e8f6' }),
  n('clasescalma', 'Clases', 'Blanco y negro', 'belleza', 'marco', ['gym11'], 'young', { cb: '#fff', ci: '#161616', cx: '#161616', cxi: '#fff', ac: '#161616', pie: '#161616', pii: '#fff', sua: '#efefef' }),
  n('clasesplaya', 'Clases', 'Tres fotos', 'belleza', 'trio', ['gym12', 'spa24', 'gym3'], 'syne', { cb: '#fbe3d4', ci: '#4a2140', cx: '#4a2140', cxi: '#fff', ac: '#93406f', pie: '#4a2140', pii: '#fff', sua: '#fdf0e8' }),
  n('mascotasol', 'Mascotas', 'Amarillo', 'salud', 'color', ['mas17'], 'bowlby', { cb: '#efb70c', ci: '#1d1a12', cx: '#1d1a12', cxi: '#fff', ac: '#8a6400', osc: '#2b2616', sua: '#fdf3d3', pos: '50% 100%' }),
  n('mascotabano', 'Mascotas', 'Baño', 'salud', 'mitad', ['mas1'], 'young', { cb: '#2f5d50', ci: '#fff', cx: '#f6c667', cxi: '#24312c', ac: '#2f6b5a', osc: '#234a3f', sua: '#e4efeb', pos: '70% 40%' }),
  n('mascotamosaico', 'Mascotas', 'Álbum', 'salud', 'mosaico', ['mas10', 'mas5', 'mas7'], 'bowlby', { cb: '#fff', ci: '#1c2c4d', cx: '#1c2c4d', cxi: '#fff', ac: '#2a5bb8', osc: '#1c2c4d', sua: '#e8eef9' }),
  n('mascotaveterinaria', 'Mascotas', 'Veterinaria', 'salud', 'precios', ['mas14'], 'source', { cb: '#fff', ci: '#17324a', cx: '#c4502a', cxi: '#fff', ac: '#c04f27', osc: '#17324a', sua: '#e8f0f6', pos: '60% 40%' })
].map(d => ({ base: d.id, ...d }))
export const GIROS = [...new Set(DESIGNS.map(d => d.g))]
export const giroDe = cat => GIROS.includes(cat) ? cat : 'Otro'
export const designFor = cat => (DESIGNS.find(d => d.g === cat) || DESIGNS.find(d => d.id === (cat === 'Otro' ? 'salud' : 'belleza'))).id
