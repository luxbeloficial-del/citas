// Catálogo de diseños. id: solo letras. Los que no llevan estructura en r/plantillas.js viven completos en r/d/<id>.js y .css
// El tercer dato es cuántas fotos del negocio luce la página antes de la galería
const BASE = { 'Barbería': 'barberia', 'Belleza': 'belleza', 'Uñas': 'belleza', 'Estética': 'estetica', 'Spa y masajes': 'spa', 'Salud': 'salud', 'Tatuajes': 'barberia', 'Entrenamiento': 'barberia', 'Clases': 'belleza', 'Mascotas': 'salud' }
const L = {
  'Barbería': [['barberia', 'Clásica'], ['barberiaplaca', 'Placa', 4], ['barberiabloques', 'Bloques', 4], ['barberiacaballero', 'Caballero', 3], ['barberiaposte', 'Poste', 2], ['barberiacuero', 'Cuero', 2], ['barberiabarrio', 'Barrio', 2], ['barberiaherramienta', 'Herramienta', 2]],
  'Belleza': [['belleza', 'Retrato'], ['bellezacartel', 'Blanco y negro', 5], ['bellezapatron', 'Estampado', 3], ['bellezalookbook', 'Catálogo de looks', 4], ['bellezasecadora', 'Secadora', 2], ['bellezarevista', 'Revista', 3], ['bellezaneon', 'Neón', 3], ['bellezatocador', 'Tocador', 2]],
  'Uñas': [['unasesmaltes', 'Esmaltes', 2], ['unasstickers', 'Stickers', 4], ['unaspareja', 'Dos manos', 2], ['unasmuestrario', 'Muestrario', 2], ['unasnoche', 'Cromo', 2], ['unasjardin', 'Jardín', 3], ['unasamor', 'Corazones', 2]],
  'Estética': [['estetica', 'Catálogo'], ['esteticaguia', 'Guía', 2], ['esteticacitrico', 'Cítrico', 1], ['esteticaaguacate', 'Aguacate', 2], ['esteticarosa', 'Rosa', 2], ['esteticalaboratorio', 'Laboratorio', 2], ['esteticaverde', 'Botánica', 2]],
  'Spa y masajes': [['spa', 'Ventanal'], ['spaorganico', 'Orgánico', 2], ['spaazulejo', 'Azulejo', 2], ['spanocturno', 'Nocturno', 2], ['spahotel', 'Hotel', 4], ['spalino', 'Lino', 3], ['spapalapa', 'Palapa', 2], ['spamanos', 'Manos', 2], ['spabanos', 'Baños', 2], ['spaorquidea', 'Orquídea', 2], ['spasauna', 'Sauna', 2], ['spasombra', 'Sombra', 3]],
  'Salud': [['salud', 'Consultorio'], ['saluddental', 'Dental', 3], ['saludbuscador', 'Buscador', 1], ['saludcarta', 'Carta', 1], ['saludfamilia', 'Familia', 2], ['saludreceta', 'Receta', 2], ['saludnutricion', 'Nutrición', 2], ['saludturno', 'Directorio', 2]],
  'Tatuajes': [['tatuajeemblema', 'Emblema', 2], ['tatuajenoche', 'Noche', 3], ['tatuajeamor', 'Rojo y rosa', 2], ['tatuajelinea', 'Línea fina', 2], ['tatuajeflash', 'Hoja de flash', 2], ['tatuajebrasa', 'Brasa', 2], ['tatuajemandala', 'Mandala', 2]],
  'Entrenamiento': [['gymtablero', 'Tablero', 2], ['gymcoach', 'Coach', 2], ['gymgolpe', 'Golpe', 2], ['gymmarcador', 'Marcador', 2], ['gymluz', 'Luz', 3], ['gymcalle', 'Pandilla', 2], ['gymdisco', 'Discos', 2]],
  'Clases': [['clasesestudio', 'Estudio', 3], ['clasestierra', 'Tierra', 3], ['clasesescuela', 'Escuela', 3], ['clasesatardecer', 'Atardecer', 2], ['clasesdanza', 'Danza', 2], ['clasescuaderno', 'Cuaderno', 2], ['clasescirculo', 'Círculo', 2]],
  'Mascotas': [['mascotaretratos', 'Retratos', 3], ['mascotaparque', 'Parque', 2], ['mascotaveterinaria', 'Veterinaria', 2], ['mascotanaranja', 'Naranja', 2], ['mascotagato', 'Gatos', 2], ['mascotaplaca', 'Placas', 2], ['mascotacasa', 'En casa', 2]]
}
export const DESIGNS = Object.entries(L).flatMap(([g, l]) => l.map(([id, name, nf]) => ({ id, g, name, nf: nf || 1, estilo: BASE[g], propio: !!nf })))
export const GIROS = Object.keys(L)
export const giroDe = cat => GIROS.includes(cat) ? cat : 'Otro'
export const designFor = cat => (DESIGNS.find(d => d.g === cat) || DESIGNS.find(d => d.id === (cat === 'Otro' ? 'salud' : 'belleza'))).id
