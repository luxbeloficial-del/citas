// Versión de celular: composición propia por giro. La de computadora vive en plantillas.js
import { esc, ico, dur, wa, globo } from '../js/common.js'
import { TEMA } from './giros.js'
import { fotoDe } from './foto.js'

const FUERTE = { barberia: ['barberia-1', 'barberia-2', 'barberia-3', 'barberia-4'], belleza: ['belleza-1', 'belleza-2', 'belleza-3', 'belleza-4'], spa: ['spa-1', 'spa-2', 'spa-3'] }
// Foto de muestra según el nombre del servicio. Cada negocio puede poner la suya desde su app.
const TEMAS = [
  [/corte.*barba|barba.*corte|completo/, 'corte-barba'], [/navaja|rasurad|afeitad/, 'navaja'], [/barba|bigote/, 'barba'], [/niñ|infantil/, 'nino'], [/fade|degradad|desvanecid/, 'fade'],
  [/^corte de (cabello|pelo)|^corte (de |para )?(dama|caballero|mujer|hombre)/, 'corte'], [/balayage|mechas|luces|babylights/, 'balayage'], [/ra[ií]z|tinte|color|keratina|capilar|alaciado|acondicionamiento|lavado/, 'raiz'], [/peinado|trenza/, 'peinado'], [/secado|brushing|planchado/, 'secado'],
  [/(acr[ií]lic|gel|esmalt|uñas).*pies/, 'pedicure'], [/manicur|uñas|gelish|acr[ií]lic/, 'manicure'], [/pedicur|pies/, 'pedicure'], [/maquillaj|pestañ|ceja/, 'maquillaje'],
  [/peeling/, 'peeling'], [/l[aá]ser|depilaci|cera/, 'piel'], [/radiofrec|rostro|b[oó]tox|lifting/, 'rostro'], [/drenaje|reductiv|corporal|fisio|rehabilita|presoterapia|maderoterapia|cavitaci|celulitis|post ?operatorio/, 'cuerpo'], [/valoraci|psic|\bterapia|asesor/, 'platica'],
  [/piedra/, 'piedras'], [/pareja|para dos/, 'dos'], [/profundo|descontractur|deportivo/, 'profundo'], [/masaje|relajante/, 'relajante'],
  [/dental|diente|muela|ortodon|endodon|resina|bracket|limpieza dental/, 'dental'], [/nutri|dieta/, 'nutricion'], [/certificad/, 'papel'], [/consulta|m[eé]dic|general/, 'medico'], [/facial|limpieza/, 'facial'], [/corte|cabello/, 'corte']
]
// Cada giro solo toma fotos de lo suyo: si ninguna queda, el servicio va sin foto
const DE = {
  'Barbería': 'corte-barba navaja barba nino fade corte', 'Belleza': 'balayage raiz peinado secado manicure pedicure maquillaje corte', 'Uñas': 'manicure pedicure',
  'Estética': 'maquillaje peeling piel rostro cuerpo platica facial', 'Spa y masajes': 'piedras dos profundo relajante cuerpo facial peeling pedicure', 'Salud': 'platica dental nutricion papel medico cuerpo'
}
export function fotoServicio(s, id, giro) {
  if (s.photo) return s.photo
  const n = s.name.toLowerCase(), otro = TEMA[giro]
  if (otro) { const k = otro.find(t => t[0].test(n))?.[1]; return k || '' }
  if (id === 'estetica' && /limpieza|facial/.test(n) && !/radiofrec/.test(n)) return '../img/s/limpieza.webp'
  const de = DE[giro]?.split(' '), k = TEMAS.find(t => t[0].test(n) && (!de || de.includes(t[1])))?.[1]; if (!k) return ''
  return `../img/s/${k === 'corte' && (id === 'belleza' || giro === 'Belleza') ? 'secado' : k}.webp`
}

export function movil(x, id, demo, giro) {
  const { B, t } = x, ajeno = !!TEMA[giro], own = (B.photos || [])
  const img = (u, cls = '', now) => fotoDe(u, cls, '100vw', now)
  const portada = img(own[0] || `../img/m/${id}.webp`, 'pic', true)
  const local = own[1] || (demo && !ajeno ? `../img/m/${id}-local.webp` : ''), resto = own.length > 2 ? own.slice(2) : demo && !ajeno ? (FUERTE[id] || []).map(n => `../img/m/${n}.webp`) : []
  const largo = Math.max(...B.name.split(/\s+/).map(w => w.length), 4)
  const h1 = f => `<h1 style="--n:${(1 / (largo * f)).toFixed(3)}">${esc(B.name)}</h1>`
  const desc = B.description ? `<p class="desc">${esc(B.description)}</p>` : ''
  const abre = `<p class="hoyes ${x.turn ? 'si' : ''}">${x.abierto}</p>`
  const cta = q => `<a class="go" href="#servicios">${q}</a>`
  const tel = B.phone ? `tel:+${B.phone.replace(/\D/g, '')}` : '', ws = B.phone ? wa(B.phone, 'Hola, tengo una pregunta sobre las citas.') : ''
  const marca = `<a class="mk" href="#inicio">${B.logo ? `<img src="${esc(B.logo)}" alt="">` : ''}<span>${esc(B.name)}</span></a>`
  const top = `<header class="mh">${marca}<button class="ham" data-menu aria-label="Abrir menú"><i></i><i></i></button></header>
    <dialog class="mm" aria-label="Menú"><div>${marca}<button class="ham x" data-cierra aria-label="Cerrar menú"><i></i><i></i></button></div><nav><a href="#servicios">${t.menu}</a>${resto.length > 1 ? '<a href="#fotos">Fotos</a>' : ''}<a href="#horario">Horario</a>${B.address || B.phone ? '<a href="#ubicacion">Contacto</a>' : ''}</nav>${x.contacto}</dialog>`
  const vias = `<div class="vias">${tel ? `<a href="${tel}">${ico('phone', 21)}Llamar</a><a href="${esc(ws)}" target="_blank" rel="noopener">${ico('message-circle', 21)}WhatsApp</a>` : ''}${x.maps ? `<a href="${x.maps}" target="_blank" rel="noopener">${ico('map-pin', 21)}Cómo llegar</a>` : ''}</div>`
  const horario = `<section class="mhor" id="horario"><h2>Horario</h2>${x.horas}</section>`
  const lugar = B.address || B.phone || B.instagram ? `<section class="mlug" id="ubicacion">${local ? img(local) : ''}<div><h2>${B.address ? 'Encuéntranos' : 'Contacto'}</h2>${x.contacto}${x.maps ? `<a class="go sec" href="${x.maps}" target="_blank" rel="noopener">Abrir en Google Maps</a>` : ''}</div></section>` : ''
  const antes = t => `<section class="mant"><h2>${t}</h2>${x.antes}</section>`
  const fotos = t => resto.length > 1 ? `<section class="mfot" id="fotos"><h2>${t}</h2><div>${resto.map(u => img(u)).join('')}</div></section>` : ''
  const fin = `<footer class="mpie"><b>${esc(B.name)}</b><p>${demo ? 'Página de ejemplo. El negocio, los precios y los datos son ficticios.' : `© ${new Date().getFullYear()} ${esc(B.name)}`}</p>${globo()}</footer><div class="mfija"><a href="#servicios">${t.cta}</a></div>`
  const serv = f => B.services.map(s => { const u = fotoServicio(s, id, giro); return `<button class="${u ? '' : 'nf'}" data-svc="${esc(s.id)}">${u ? img(u) : ''}${f(s)}</button>` }).join('') || x.antes && '<p class="none">Pronto publicaremos nuestros servicios.</p>'
  const d1 = s => s.description ? `<small>${esc(s.description)}</small>` : ''

  const cuerpo = {
    barberia: () => `<section class="mhero" id="inicio">${portada}<div>${h1(.5)}${desc}${cta(t.cta)}${abre}</div></section>
      <section class="msv" id="servicios"><h2>${t.serv}</h2>${serv(s => `<span><b>${esc(s.name)}</b>${d1(s)}<em>${x.p(s)}<i>${dur(s.duration_min)}</i></em></span>`)}</section>
      ${fotos(t.gal)}${lugar}${horario}${antes(t.antes)}`,
    belleza: () => `<section class="mhero" id="inicio">${portada}${h1(.56)}</section><section class="mpre">${desc}${cta(t.cta)}${abre}</section>
      <section class="msv" id="servicios"><h2>${t.serv}</h2><div>${serv(s => `<b>${esc(s.name)}</b>${d1(s)}<em>${x.p(s)}<i>${dur(s.duration_min)}</i></em>`)}</div></section>
      ${fotos(t.gal)}${antes(t.antes)}${horario}${lugar}`,
    estetica: () => `<section class="mhero" id="inicio">${portada}<div>${h1(.56)}${desc}${cta(t.cta)}</div></section>
      <section class="msv" id="servicios"><h2>${t.serv}</h2><div>${serv(s => `<b>${esc(s.name)}</b><em>${x.p(s)}</em><small>${dur(s.duration_min)}</small>`)}</div></section>
      ${antes(t.antes)}${fotos(t.gal)}${lugar}${abre}${horario}`,
    spa: () => `<section class="mhero" id="inicio">${portada}<div>${h1(.52)}${cta(t.cta)}</div></section>${desc ? `<section class="mpre">${desc}</section>` : ''}
      <section class="msv" id="servicios"><h2 class="vh">${t.serv}</h2>${serv(s => `<span><b>${esc(s.name)}</b>${d1(s)}<em>${dur(s.duration_min)}<i>${x.p(s)}</i></em><u>Reservar</u></span>`)}</section>
      ${antes(t.antes)}${fotos(t.gal)}${horario}${lugar}`,
    salud: () => `<section class="mhero" id="inicio">${portada}</section><section class="mpre">${h1(.62)}${desc}
      ${B.services.length ? `<form class="agenda" data-agenda><label for="sv">${giro === 'Salud' ? '¿Qué consulta necesitas?' : '¿Qué necesitas?'}</label><select id="sv">${B.services.map(s => `<option value="${esc(s.id)}">${esc(s.name)}</option>`).join('')}</select><button type="submit">Ver horarios</button></form>` : ''}${abre}${vias}</section>
      <section class="msv" id="servicios"><h2>${t.serv}</h2>${serv(s => `<span><b>${esc(s.name)}</b>${d1(s)}<em>${x.p(s)}<i>${dur(s.duration_min)}</i></em></span>`)}</section>
      ${antes(t.antes)}${fotos(t.gal)}${horario}${lugar}`
  }[id]()
  return `<div class="mv">${top}${cuerpo}${fin}</div>`
}

// Encabezado transparente sobre la foto y botón fijo que aparece al pasar la portada
let ojo
const sube = () => document.querySelector('.mv')?.classList.toggle('sube', scrollY > 30)
addEventListener('scroll', sube, { passive: true })
export function vivir() {
  ojo?.disconnect(); const h = document.querySelector('.mv .mhero'), m = document.querySelector('.mv'); if (!h) return
  ojo = new IntersectionObserver(([e]) => { m.classList.toggle('baja', !e.isIntersecting) }, { rootMargin: '-90px 0px 0px' }); ojo.observe(h); sube()
}
document.addEventListener('click', e => {
  const m = document.querySelector('.mm'); if (!m) return
  if (e.target.closest('[data-menu]')) m.showModal()
  else if (e.target.closest('[data-cierra],.mm a')) m.close()
}, true)
