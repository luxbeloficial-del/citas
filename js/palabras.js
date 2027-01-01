// Palabras de cada giro. La app se escribe con "cita", "servicio" y "cliente"; aquí se cambian por las del giro del negocio.
// BASE (textos que las llevan) sale de herramientas/textos.txt. Las demás palabras de cada giro viven en r/giros.js y en LEAL (js/app.js).
import { BASE } from './idiomas/base.js'
import { L, D0, giroTexto } from './idioma.js'
// [singular, plural] en español y en inglés. Las citas son siempre palabra femenina; `f`: el servicio también
const P = {
  'Clases': { cita: ['clase', 'clases', 'class', 'classes'], serv: ['clase', 'clases', 'class', 'classes'], cli: ['alumno', 'alumnos', 'student', 'students'], f: true },
  'Entrenamiento': { cita: ['sesión', 'sesiones', 'session', 'sessions'], serv: ['sesión', 'sesiones', 'session', 'sessions'], f: true },
  'Salud': { serv: ['consulta', 'consultas', 'consultation', 'consultations'], cli: ['paciente', 'pacientes', 'patient', 'patients'], f: true },
  'Estética': { serv: ['tratamiento', 'tratamientos', 'treatment', 'treatments'] }
}
// Frases donde cita y servicio serían la misma palabra
const IGUAL = {
  'No cambia lo que dura la cita: eso se pone en cada servicio.': 'No cambia lo que dura: eso se pone en cada {s}.',
  'Reserva tu cita en {}': 'Reserva tu {s} en {}',
  'Antes de tu cita': 'Antes de tu {s}'
}
const may = (de, a) => de[0] === de[0].toUpperCase() ? a[0].toUpperCase() + a.slice(1) : a
const par = (t, uno, varios, a) => t.replace(new RegExp(`(?<![\\p{L}])(${varios}|${uno})(?![\\p{L}])`, 'giu'), m => may(m, m.toLowerCase() === uno ? a[0] : a[1]))
export function dilo(t, g) {
  const p = P[g]; if (!p) return t
  if (p.cita && IGUAL[t]) return IGUAL[t].replace('{s}', p.serv[0])
  if (p.f) t = t.replace(/\b(d)el servicio\b/gi, '$1e la servicio').replace(/\b(un|el|este|ese|primer) servicio\b/gi, (m, a) => may(a, { un: 'una', el: 'la', este: 'esta', ese: 'esa', primer: 'primera' }[a.toLowerCase()]) + ' servicio')
    .replace(/\b(los|nuestros) servicios\b/gi, (m, a) => may(a, a.toLowerCase() === 'los' ? 'las' : 'nuestras') + ' servicios').replace(/(servicios más pedid)os/i, '$1as').replace(/(servicio (?:guardad|eliminad))o/i, '$1a')
  if (p.f && /servicio/i.test(t)) t = t.replace('Elige otro.', 'Elige otra.')
  if (p.serv) t = par(t, 'servicio', 'servicios', p.serv)
  if (p.cita) t = par(t, 'cita', 'citas', p.cita)
  if (p.cli) t = par(t, 'cliente', 'clientes', p.cli)
  return t
}
// Inglés: igual, cuidando "a / an"
function say(t, g) {
  const p = P[g]; if (!p) return t
  const en = (t, uno, varios, a) => a ? par(t.replace(new RegExp(`\\b(a)n? (?=${uno}\\b)`, 'gi'), '$1 '), uno, varios, a.slice(2)) : t
  return en(en(en(t, 'appointment', 'appointments', p.cita), 'service', 'services', p.serv), 'client', 'clients', p.cli)
}
const CLI = { pt: { Salud: ['paciente', 'pacientes'], Clases: ['aluno', 'alunos'] }, fr: { Salud: ['patient', 'patients'] } }
// Ejemplos de cada giro: qué puede avisar el cliente al reservar, qué mensaje puede dejar el negocio y cómo se llama un servicio
export const EJ = {
  'Barbería': ['Por ejemplo: el estilo de corte que buscas', 'Por ejemplo: te esperamos hasta 10 minutos después de tu hora', 'Ej. Corte y barba'],
  'Belleza': ['Por ejemplo: el largo de tu cabello o el look que buscas', 'Por ejemplo: si vienes por color, trae el cabello seco y sin productos', 'Ej. Corte y secado'],
  'Uñas': ['Por ejemplo: si traes gel o acrílico, o el diseño que quieres', 'Por ejemplo: si traes gel de otro lugar, avísanos para apartar tiempo de retiro', 'Ej. Manicure en gel'],
  'Estética': ['Por ejemplo: alergias o tratamientos recientes', 'Por ejemplo: llega sin maquillaje a los tratamientos faciales', 'Ej. Limpieza facial'],
  'Spa y masajes': ['Por ejemplo: una lesión, embarazo o la presión que prefieres', 'Por ejemplo: llega 15 minutos antes para relajarte', 'Ej. Masaje relajante'],
  'Salud': ['Por ejemplo: el motivo de tu consulta', 'Por ejemplo: trae tus estudios recientes', 'Ej. Consulta general'],
  'Tatuajes': ['Por ejemplo: tu idea, el tamaño y en qué parte del cuerpo', 'Por ejemplo: come bien antes de venir y trae identificación', 'Ej. Tatuaje chico'],
  'Entrenamiento': ['Por ejemplo: tu meta o si tienes una lesión', 'Por ejemplo: trae toalla y agua', 'Ej. Sesión personal'],
  'Clases': ['Por ejemplo: tu nivel o si es tu primera vez', 'Por ejemplo: trae ropa cómoda', 'Ej. Clase muestra'],
  'Mascotas': ['Por ejemplo: el nombre, la raza y la edad de tu mascota', 'Por ejemplo: trae su cartilla de vacunación y su correa', 'Ej. Baño y corte'],
  'Otro': ['', 'Por ejemplo: llega 5 minutos antes de tu cita', '']
}
let puesto
export function ponGiro(g) {
  g = P[g] ? g : ''; if (g === (puesto || '')) return
  puesto = g
  const m = {}
  if (g) for (const t of BASE) {
    const v = dilo(t, g)
    if (L === 'es') { if (v !== t) m[t] = v.replace(/\{[#tmd]\}/g, '{}') } else {
      let x = L === 'en' ? say(D0[t] || t, g) : D0[t], c = CLI[L]?.[g]; if (!x) continue
      if (L !== 'en' && /^(Servicios?|Nuestros servicios)$/.test(t) && D0[v]) x = D0[v]
      if (c) x = par(x, 'client' + (L === 'pt' ? 'e' : ''), 'client' + (L === 'pt' ? 'es' : 's'), c)
      if (x !== D0[t]) m[t] = x
    }
  }
  giroTexto(m)
}
