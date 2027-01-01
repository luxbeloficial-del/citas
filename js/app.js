import { APP, uid, malTel, sb, sinSenal, wait, esc, ico, $, $$, ask, say, toast, busy, sheet, closeSheets, confirmSheet, encima, capa, sinCapas, mapsUrl, copy, calm, DESIGNS, GIROS, designFor, COUNTRIES, guess, myTz, telField, readTel, wa, digits, DAYS, dayKey, time, addDays, weekday, fmtDay, hhmm, dur, money, price, initials, T, suyo, pinta, L, idiomaActual, listaIdiomas } from './common.js'
import { ponGiro, EJ } from './palabras.js'
import { auth, authClave, stopAuth, MARCA } from './auth.js'
import { SUAVE, barra, bolitas, confeti } from './mueve.js'

const app = $('#app')
const BASE = location.origin + location.pathname.replace(/[^/]*$/, '')
// En inglés los meses van con mayúscula también a media frase
const baja = t => L === 'en' ? t : t.toLowerCase()
const S = { user: null, biz: null, services: [], hours: [], off: [], clients: [], appts: [], notes: [], day: null, q: '', ord: 'nuevo', mes: null, vista: 'prox', verN: 5 }
const tz = () => S.biz?.timezone || myTz()
const today = () => dayKey(Date.now(), tz())
const link = () => `${BASE}r/?${S.biz.slug}`
const cur = () => S.biz?.currency || 'MXN'
const LIVE = ['pending', 'confirmed']
const STATUS = { pending: 'Por confirmar', confirmed: 'Confirmada', completed: 'Terminada', cancelled: 'Cancelada', no_show: 'No asistió' }

// ---------- Datos ----------
// Lo último que se vio queda guardado en el celular: la app abre con eso al instante y luego se pone al día
const SESION = 'sb-ertycamsmzpguksirvet-auth-token', COPIA = 'luxbel-copia', DATOS = ['biz', 'services', 'hours', 'off', 'clients', 'appts', 'notes']
const lee = k => { try { return JSON.parse(localStorage.getItem(k)) } catch { return null } }
const datos = () => JSON.stringify(DATOS.map(k => S[k]))
function guarda() { if (S.biz?.active) try { localStorage.setItem('luxbel-mio', S.biz.slug) } catch {} // su link público enseña el menú en este celular (r/reserva.js), aunque cierre sesión
  if (S.user) try { localStorage.setItem(COPIA, JSON.stringify({ u: S.user.id, d: Object.fromEntries(DATOS.map(k => [k, S[k]])) })) } catch { localStorage.removeItem(COPIA) } }
async function load() {
  const u = S.user?.id, d = await ask(sb.rpc('mi_panel')); if (S.user?.id !== u) return
  for (const k of DATOS) S[k] = d[k] || (k === 'biz' ? null : [])
  S.day ||= today(); guarda(); ponSuyos()
}
// Lo que escribió el negocio y sus clientes no se traduce
function ponSuyos() {
  ponGiro(giroAct()) // clase, sesión, consulta… según el giro
  const b = S.biz
  if (b) suyo(b.name, b.description, b.address, b.policy, b.instagram, b.name.split(' ')[0])
  for (const s of S.services) suyo(s.name, s.description)
  for (const c of S.clients) suyo(c.name, c.name.split(' ')[0], c.notes, c.email)
  for (const a of S.appts) suyo(a.client_name, a.client_name.split(' ')[0], a.service_name, a.notes)
  for (const o of S.off) suyo(o.reason)
}
// La base arma "Ana · Corte · 31/12 a las 4:00 p.m."; la fecha y la hora se acomodan al idioma
const avisoBien = t => L === 'es' ? t : String(t).split(' · ').map((x, i) => { const m = x.match(/^(\d\d)\/(\d\d) a las (\d+):(\d\d) ([ap])\.m\.$/); if (!m) { if (i < 2) suyo(x); return x } return `${fmtDay(`2024-${m[2]}-${m[1]}`, { day: 'numeric', month: 'short' })}, ${hhmm(`${m[3] % 12 + (m[5] === 'p' ? 12 : 0)}:${m[4]}`)}` }).join(' · ')
let chan, reT
function live() {
  if (!S.biz || chan) return
  const again = p => {
    if (p.table === 'notifications' && p.eventType === 'INSERT') toast(`${p.new.title}: ${avisoBien(p.new.body)}`)
    clearTimeout(reT); reT = setTimeout(refresh, 250)
  }
  const f = `business_id=eq.${S.biz.id}`
  chan = sb.channel('negocio').on('postgres_changes', { event: '*', schema: 'public', table: 'appointments', filter: f }, again).on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'notifications', filter: f }, again).subscribe()
}
let pintado = ''
async function refresh() {
  if (!S.user) return; const antes = datos()
  try { await load(); viejo = false; conSenal(); live(); if (antes !== datos() || pintado !== today()) draw() } catch (e) { if (sinSenal(e)) { viejo = true; sinRed() } else console.warn(e) }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.user && $('.shell')) refresh() })

// ---------- Rutas ----------
const lleno = d => `<svg viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd" aria-hidden="true"><path d="${d}"/></svg>`
const linea = (d, w = 2) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
const PIC = {
  agenda: lleno('M7.500 2.300a1.100 1.100 0 0 1 1.100 1.100v.9h6.800v-.9a1.100 1.100 0 0 1 2.200 0v.9h.4a3 3 0 0 1 3 3v1.500H3V7.300a3 3 0 0 1 3-3h.4v-.9a1.100 1.100 0 0 1 1.100-1.100ZM3 10.700h18V18a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Z'),
  tienda: lleno('M5.900 3.500h12.200c.6 0 1.100.4 1.300.9l1.900 4.900a3.100 3.100 0 0 1-6.200.6 3.100 3.100 0 0 1-6.200 0 3.100 3.100 0 0 1-6.200-.6l1.900-4.900c.2-.5.7-.9 1.300-.9ZM4.600 14.200a5 5 0 0 0 4.300-1.200 5 5 0 0 0 6.200 0 5 5 0 0 0 4.300 1.200v4.300a2 2 0 0 1-2 2h-3v-3.300a2.400 2.400 0 0 0-4.800 0v3.300h-3a2 2 0 0 1-2-2Z'),
  gente: lleno('M9 4a3.900 3.900 0 1 1 0 7.800A3.900 3.900 0 0 1 9 4ZM9 13.300c3.900 0 6.800 2.200 7.300 5.300a1.400 1.400 0 0 1-1.400 1.600H3.100a1.400 1.400 0 0 1-1.400-1.600c.5-3.100 3.400-5.300 7.300-5.300ZM15.300 4.400a3.600 3.600 0 0 1 0 7 6 6 0 0 0 0-7ZM16.800 13.200c3 .4 5.100 2.300 5.500 5a1.300 1.300 0 0 1-1.300 1.500h-2.700c.3-2.500-.2-4.700-1.500-6.500Z'),
  rayas: linea('<path d="M4.500 7h15M4.500 12h15M4.500 17h15"/>', 2.6), mas: linea('<path d="M12 5v14M5 12h14"/>', 2.6),
  persona: '<svg viewBox="0 0 40 40" fill="#fff" aria-hidden="true"><circle cx="20" cy="15.500" r="6"/><path d="M8.500 31.500c1.800-5.200 6.200-8 11.500-8s9.700 2.800 11.500 8A16.500 16.500 0 0 1 20 36.500a16.500 16.500 0 0 1-11.500-5Z"/></svg>',
  campana: lleno('M12 2.500a6.600 6.600 0 0 1 6.600 6.600v3.300c0 .7.200 1.300.6 1.900l.9 1.400a1.400 1.400 0 0 1-1.200 2.100H5.100a1.400 1.400 0 0 1-1.200-2.100l.9-1.400c.4-.6.6-1.200.6-1.900V9.100A6.600 6.600 0 0 1 12 2.500ZM8.700 19.200h6.600a3.400 3.400 0 0 1-6.600 0Z'),
  clave: lleno('M12 2.300l7.300 2.600a1.500 1.500 0 0 1 1 1.400V11.500c0 4.900-3.300 8.400-8.300 10.200-5-1.800-8.300-5.300-8.300-10.200V6.300a1.500 1.500 0 0 1 1-1.400zM16.700 9.700l-1.600-1.600-4.200 4.200-1.900-1.900-1.600 1.600 3.500 3.500z'),
  candado: lleno('M12 2.500a4.700 4.700 0 0 1 4.700 4.700v2.100h.3a2.500 2.500 0 0 1 2.500 2.500v7a2.500 2.500 0 0 1-2.500 2.500H7a2.500 2.500 0 0 1-2.500-2.500v-7A2.500 2.500 0 0 1 7 9.300h.3V7.200A4.700 4.700 0 0 1 12 2.500Zm0 2.200a2.500 2.500 0 0 0-2.500 2.500v2.100h5V7.200A2.500 2.500 0 0 0 12 4.700Z'),
  pantalla: lleno('M12 6.800a5.200 5.200 0 1 1 0 10.400 5.200 5.200 0 0 1 0-10.400zM11 1.800h2v3h-2zM11 19.200h2v3h-2zM1.800 11h3v2h-3zM19.200 11h3v2h-3zM4.100 5.500l1.400-1.400 2.100 2.100-1.400 1.400zM16.400 17.800l1.400-1.400 2.100 2.100-1.400 1.400zM4.100 18.500l2.100-2.100 1.400 1.400-2.100 2.100zM16.400 6.200l2.100-2.100 1.400 1.400-2.100 2.100z'),
  idioma: linea('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.600 2.500 3.900 5.500 3.900 9s-1.300 6.500-3.900 9c-2.600-2.500-3.900-5.500-3.900-9S9.400 5.500 12 3z"/>'),
  actualiza: lleno('M12 3.500a8.500 8.500 0 0 1 6.300 2.800V3.500h2.200v6.800h-6.800V8.100h3.200A6.300 6.300 0 0 0 5.900 10.500l-2.100-.6A8.500 8.500 0 0 1 12 3.500zM3.500 13.700h6.800v2.200H7.100a6.300 6.300 0 0 0 11-2.400l2.100.6A8.500 8.500 0 0 1 5.700 17.700v2.800H3.500z'),
  salir: lleno('M5 3h7.500v2.300H6v13.400h6.500V21H5a1.500 1.500 0 0 1-1.500-1.500v-15A1.500 1.500 0 0 1 5 3zm11 4.300L20.700 12 16 16.700l-1.600-1.600 1.900-1.950H9.500v-2.300h6.800L14.400 8.900z'),
  regalo: linea('<path d="M4 11.500h16V20a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM3 7.500h18v4H3zM12 7.500V21M12 7.500C10.500 3.500 6.500 2.500 6.500 5.200c0 1.500 1.800 2.300 5.500 2.300zM12 7.500c1.500-4 5.500-5 5.500-2.300 0 1.500-1.800 2.300-5.500 2.300z"/>', 1.9),
  duda: lleno('M12 2.500a9.500 9.500 0 1 1 0 19 9.500 9.500 0 0 1 0-19Zm0 4.300c-1.900 0-3.200 1.100-3.400 2.800l2 .3c.1-.8.6-1.200 1.400-1.200s1.300.4 1.300 1.100c0 .6-.3.900-1 1.400-.9.600-1.300 1.200-1.300 2.300v.3h2v-.2c0-.6.2-.9 1-1.400.9-.6 1.400-1.300 1.400-2.400 0-1.800-1.400-3-3.400-3ZM12 15a1.200 1.200 0 1 0 0 2.400 1.200 1.200 0 0 0 0-2.400Z'),
  imagen: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3.500"/><circle cx="8.700" cy="9.400" r="1.600"/><path d="m4 18 5.200-4.800 3 2.600L16 12l5 4.600"/></svg>`,
  puntos: lleno('M4.500 10a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM12 10a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM19.500 10a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z'),
  orden: linea('<path d="M8 19.500V5M3.700 9.200 8 4.900l4.300 4.300M16 4.500V19M11.700 14.800l4.300 4.300 4.300-4.300"/>'), agrega: linea('<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>', 1.9)
}
// Mientras se configura, la app enseña los pasos y los diseños. Con la página activa, lo primero es la página y lo demás va en las rayitas
const abierta = () => !!S.biz?.active, casa = () => abierta() ? 'inicio' : 'reservas'
const TABS = () => [...(abierta() ? [['inicio', 'Mi página', 'tienda'], ['reservas', 'Agenda', 'agenda']] : [['reservas', 'Reservas', 'agenda'], ['disenos', 'Diseños', 'tienda']]), ['clientes', 'Clientes', 'gente'], ['menu', 'Menú', 'rayas']]
const esTab = n => n in tabs && !(abierta() ? ['disenos', 'menu'] : ['inicio']).includes(n)
// En compu las secciones van en una barra lateral con nombre; en celular se queda la barra que flota
const NEGOCIO = ['Tu negocio', [['servicios', 'Servicios', 'tag'], ['horario', 'Horario', 'clock-3'], ['libres', 'Días libres', 'sun'], ['reglas', 'Reglas de reserva', 'sliders-horizontal'], ['fotos', 'Fotos', 'camera'], ['lealtad', 'Tarjeta de lealtad', 'gift']]], MAS = ['Más', [['reportes', 'Estadísticas', 'chart-no-axes-column']]]
const LADO = () => abierta()
  ? [['', [['inicio', 'Mi página', 'eye'], ['reservas', 'Agenda', 'calendar-days'], ['clientes', 'Clientes', 'users']]], ['Tu página', [['disenos', 'Diseñar mi página', 'palette'], ['pagina', 'Compartir mi página', 'share-2'], ['fotos', 'Fotos', 'camera'], ['negocio', 'Información de negocio', 'store']]], [NEGOCIO[0], NEGOCIO[1].filter(x => x[0] !== 'fotos')], MAS]
  : [['', [['reservas', 'Agenda', 'calendar-days'], ['clientes', 'Clientes', 'users']]], ['Tu página', [['pagina', 'Mi página', 'link-2'], ['disenos', 'Diseños', 'palette'], ['negocio', 'Información', 'store']]], NEGOCIO, MAS]
const RAIZ = ['inicio', 'reservas', 'clientes', 'disenos', 'pagina', 'negocio', ...NEGOCIO[1].map(x => x[0]), 'reportes', 'ayuda', 'perfil']
const porVer = () => S.appts.filter(a => a.status === 'pending' && new Date(a.ends_at) > Date.now()).length
const opciones = () => LADO().map(([t, l]) => `${t ? `<p>${t}</p>` : ''}${l.map(([r, n, i]) => `<button data-go="${r === 'pagina' ? irPagina() : r}" data-r="${r}">${ico(i, 19)}<span>${n}</span>${r !== 'pagina' && cerrada(r) ? PIC.candado : r === 'reservas' && abierta() && porVer() ? `<em aria-label="${porVer()} por confirmar">${porVer()}</em>` : ''}</button>`).join('')}`).join('')
const lado = () => `<aside class="lado"><a class="lm" href="#/${casa()}">${MARCA}<b>${APP}</b></a><button class="btn" data-a="newappt" ${S.biz ? '' : 'hidden'}>${ico('plus', 19)}Nueva cita</button><nav aria-label="Menú">${opciones()}</nav><div class="lp"><button data-go="ayuda" data-r="ayuda">${ico('circle-help', 19)}<span>Ayuda</span></button><button class="lc" data-go="perfil" data-r="perfil"><span class="av">${miFoto() ? `<img src="${esc(miFoto())}" alt="">` : PIC.persona}</span><span><b>${esc(mios().nombre || S.biz?.name || 'Tu cuenta')}</b><small>${esc(S.user.email)}</small></span></button></div></aside>`
function pintaLado() { const e = $('.lado'), y = $('.lado nav')?.scrollTop || 0; if (!e) return; e.outerHTML = lado(); $('.lado nav').scrollTop = y; marcaLado() }
function marcaLado() { const r = route().name, k = { cliente: 'clientes', diseno: 'disenos', datos: 'perfil', privacidad: 'perfil', idioma: 'perfil' }[r] || r; $$('[data-r]').forEach(b => b.dataset.r === k ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')); app.classList.toggle('raiz', RAIZ.includes(r)) }
const route = () => { const [a, b] = location.hash.replace(/^#\/?/, '').split('/'); return { name: a || casa(), id: b } }
const go = h => { closeSheets(); quitaPop(); sinCapas(() => { location.hash = '#/' + h }) }
let lastTab = 'reservas', depth = 0
function back() { sinCapas(() => { if (depth > 0) history.back(); else go(lastTab) }) }
addEventListener('pagehide', () => { if (S.user && !viejo) guarda() })
addEventListener('hashchange', () => { if (S.user && $('.shell')) paint() })

// La página completa se desliza (ver .dentro en app.css). Al abrir una pantalla, la sección se queda detrás en su lugar y regresa a donde ibas
history.scrollRestoration = 'manual'
let yTab = 0, saleT
function abre(p) {
  const s = $('.shell'); clearTimeout(saleT); yTab = scrollY
  s.style.top = -yTab + 'px'; s.classList.add('atras'); p.style.cssText = ''; p.hidden = false; scrollTo(0, 0)
  p.offsetWidth; p.classList.add('on'); s.classList.add('under'); saleT = setTimeout(() => s.classList.add('fuera'), calm() ? 0 : 520)
}
function cierra(p) {
  const s = $('.shell'), y = scrollY; clearTimeout(saleT)
  s.classList.remove('atras', 'fuera'); s.style.top = ''; p.style.cssText = `position:absolute;left:var(--lado);right:0;top:${yTab - y}px`; scrollTo(0, yTab)
  s.offsetWidth; p.classList.remove('on'); s.classList.remove('under')
  saleT = setTimeout(() => { p.hidden = true; p.innerHTML = p.style.cssText = '' }, calm() ? 0 : 500)
}
function shell() {
  const ya = $('.esq'); pintado = today(); document.documentElement.classList.add('dentro'); scrollTo(0, 0)
  app.innerHTML = `${lado()}<div class="shell"><main id="tab"></main><section id="mia" aria-label="Mi página" hidden></section></div><div id="panel" hidden></div><nav class="nav" aria-label="Secciones"><div></div><button class="nav-c" data-a="newappt" ${S.biz ? '' : 'hidden'} aria-label="Nueva cita">${PIC.mas}</button></nav>`
  // Al abrir la app sale su página, aunque la última vez se haya quedado en otra sección
  if (abierta() && esTab(route().name) && performance.getEntriesByType('navigation')[0]?.type !== 'reload') history.replaceState(history.state, '', '#/inicio')
  const menu = location.search === '?menu'; if (menu) history.replaceState(history.state, '', location.pathname + location.hash)
  if (!S.biz && !mios().giro && route().name === 'reservas') history.replaceState(history.state, '', '#/giro') // recién registrado: lo primero es su giro
  paint(true); if (menu && abierta()) cajon()
  if (!calm() && !ya) $('.nav').animate([{ transform: 'scale(.9)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 600, delay: 120, easing: SUAVE, fill: 'backwards' })
}
function paint(first) {
  const r = route(), isTab = esTab(r.name), p = $('#panel')
  app.classList.toggle('sin-nav', r.name === 'diseno'); app.classList.toggle('en-mia', r.name === 'inicio' && isTab); fondo(); marcaLado()
  if (isTab) {
    const change = lastTab !== r.name || first
    lastTab = r.name
    if (p.classList.contains('on')) { depth = Math.max(0, depth - 1); if (change) yTab = 0; cierra(p) }
    drawTab(change)
  } else if (panels[r.name]) {
    if (first) { lastTab = casa(); drawTab(true) }
    const was = !p.hidden && p.classList.contains('on')
    if (!first) depth = was && p.dataset.at === location.hash ? depth : depth + 1
    drawPanel(true)
    if (!was) abre(p)
    const h = $('h1', p); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }) }
  } else location.replace('#/' + casa())
}
// La barra cambia cuando la página se activa o se pausa
function pintaNav() { const e = $('.nav>div'), k = casa(); if (e.dataset.k === k) return; e.dataset.k = k; e.innerHTML = `<i class="bola"></i>${TABS().map(([id, n, i]) => `<button data-tab="${id}" aria-label="${n}">${PIC[i]}</button>`).join('')}` }
// Mi página: la de verdad, a pantalla completa. Vive fuera de #tab para no cargarse otra vez en cada cambio; solo se vuelve a pedir si algo suyo cambió
const huella = t => { let h = 5381; for (let i = 0; i < t.length; i++) h = h * 33 ^ t.charCodeAt(i); return (h >>> 0).toString(36) }
let colorMia = ''
const fondo = () => { document.body.style.background = app.classList.contains('en-mia') ? colorMia : '' } // Safari pinta con este color lo que queda detrás de la dirección
function pintaMia() {
  const m = $('#mia'), b = S.biz, n = porVer(), v = huella(window.V + JSON.stringify([b, S.services, S.hours, S.off])), url = `r/?${b.slug}&mia&v=${v}`
  if (!m.firstChild) {
    m.innerHTML = '<header></header><iframe title="Mi página"></iframe>'
    m.lastChild.addEventListener('lista', e => { colorMia = e.detail; fondo() })
  }
  m.firstChild.innerHTML = `<button class="round ray" data-a="cajon" aria-label="Menú" aria-haspopup="dialog">${PIC.rayas}${n ? '<i></i>' : ''}</button><div><h1>${esc(b.name)}</h1><p>Recibiendo reservas</p></div>${redondo(ico('share-2', 20), 'Compartir mi página', 'data-a="share"')}${campana()}`
  if (m.dataset.v === v) return
  const f = m.lastChild; if (m.dataset.v) f.contentWindow.location.replace(url); else f.src = url // replace: no deja pasos de más en "atrás"
  m.dataset.v = v
}
function cajon() {
  sheet(`<button class="yo-m" data-go="perfil"><span class="av">${miFoto() ? `<img src="${esc(miFoto())}" alt="">` : PIC.persona}</span><span><b>${esc(mios().nombre || S.biz.name)}</b><small>Ver y cambiar mi perfil</small></span>${ico('chevron-right', 18)}</button><nav aria-label="Menú">${opciones()}<button data-go="ayuda" data-r="ayuda">${ico('circle-help', 19)}<span>Ayuda</span></button></nav>`, 'Menú', 'cajon'); marcaLado()
}
function drawTab(anim) {
  const t = $('#tab'), y = scrollY, viva = !$('.shell').classList.contains('atras'), st = $('.strip', t)?.scrollLeft
  if (!esTab(lastTab)) lastTab = casa()
  const mia = lastTab === 'inicio'; t.hidden = mia; $('#mia').hidden = !mia
  ponSuyos(); t.innerHTML = mia ? '' : tabs[lastTab](); if (mia) pintaMia(); pintaLado(); pintaNav()
  const mas = $('.nav-c'); if (mas.hidden && S.biz) { mas.hidden = false; if (!calm()) mas.animate([{ transform: 'scale(0)' }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.3,1.5,.5,1)' }) } else mas.hidden = !S.biz
  $$('.nav [data-tab]').forEach((b, i) => { const on = b.dataset.tab === lastTab; if (on) { b.setAttribute('aria-current', 'page'); $('.bola').style.setProperty('--n', i) } else b.removeAttribute('aria-current') })
  if (anim) { t.classList.remove('enter'); t.offsetWidth; t.classList.add('enter') } else t.classList.remove('enter')
  if (viva) scrollTo(0, anim ? 0 : y); else if (anim) yTab = 0
  if (lastTab === 'reservas') { if (st != null && !anim) $('.strip').scrollLeft = st; else center(false) }
}
function drawPanel(force) {
  const p = $('#panel'), r = route()
  if (!panels[r.name] || (!force && $('form', p))) return
  const same = p.dataset.at === location.hash, y = scrollY
  ponSuyos(); p.innerHTML = panels[r.name](r.id); p.dataset.at = location.hash
  if (p.classList.contains('on')) scrollTo(0, same ? y : 0)
  after[r.name]?.(p)
}
function draw() { if (!$('.shell')) return; pintado = today(); const r = route().name; if (esTab(r) ? r !== lastTab : !panels[r]) return paint(true); drawTab(false); if (!$('#panel').hidden) drawPanel(false) }

// ---------- Piezas ----------
const redondo = (icon, label, attr) => `<button class="round" ${attr} aria-label="${label}">${icon}</button>`
const VOLVER = redondo(ico('chevron-left', 22), 'Volver', 'data-a="back"')
const top = (title, right = '', left = VOLVER) => `<header class="top"><div>${left}</div>${title ? `<h1>${esc(title)}</h1>` : ''}<div>${right}</div></header>`
// Fotos del panel según el giro. En Servicios y Negocio manda la foto que haya subido el negocio
const FG = { 'Barbería': 'barberia', 'Belleza': 'belleza', 'Uñas': 'unas', 'Estética': 'estetica', 'Spa y masajes': 'spa', 'Salud': 'salud', 'Tatuajes': 'tatuajes', 'Entrenamiento': 'entrenamiento', 'Clases': 'clases', 'Mascotas': 'mascotas' }
// El giro es lo primero que se elige; mientras no hay negocio vive en los datos del usuario
const giroAct = () => S.biz ? S.biz.category : mios().giro || ''
const deGiro = (n, c = '') => { const g = FG[giroAct()]; return g && ['servicio', 'cliente', 'negocio'].includes(n) ? `img/r/g/${c}${g}-${n}.webp` : `img/r/${c}${n}.webp` }
const suya = n => { const p = n === 'servicio' ? S.services.find(s => s.photo)?.photo : n === 'negocio' ? S.biz?.photos?.[0] : ''; return p ? esc(fotoUrl(p)) : '' }
const rec = n => `<img class="rec" src="${suya(n) || deGiro(n, 'c/')}" alt="" width="144" height="144" decoding="async">`
const screen = (title, body, right, clase = '') => `${top(title, right)}<div class="scroll"><div class="wrap ${clase}">${body}</div></div>`
// Sección vacía: foto, título, una línea y su botón negro
const cero = (img, h, p, btn = '') => `<div class="cero"><img class="gran" src="${deGiro(img)}" alt="" width="960" height="720" decoding="async"><h2>${esc(h)}</h2><p>${esc(p)}</p>${btn}</div>`
const nada = (h, p) => `<div class="nada"><b>${esc(h)}</b><p>${esc(p)}</p></div>`
const letras = n => `<span class="av le" aria-hidden="true">${esc(initials(n))}</span>`
const avatar = (n, img) => `<span class="av">${img ? `<img src="${esc(img)}" alt="">` : esc(initials(n))}</span>`
// Casilla: el nombre va adentro y sube al escribir
const field = (id, label, input, hint = '') => `<div class="field"><div class="cp">${input.replace(/<(input|textarea)(?![^>]*placeholder)/, '<$1 placeholder=" "').replace('aria-label="@"', `aria-label="${label}"`)}<label for="${id}">${label}</label></div>${hint ? `<p class="hint">${hint}</p>` : ''}</div>`
// Ejemplo de lo que verá el cliente según cada cuánto se ofrecen horarios
const horasEj = p => {
  const l = (d, n) => `<b>${[0, 1, 2, 3].slice(0, n).map(i => hora24(600 + i * d)).join(', ')}…</b>`
  return p ? `<span>Tu cliente podrá escoger:</span> ${l(p, p > 30 ? 3 : 4)}<br><span>No cambia lo que dura la cita: eso se pone en cada servicio.</span>`
    : `<span>Las horas se acomodan solas según lo que dura cada servicio:</span><br>${dur(60)}: ${l(60, 3)}<br>${dur(90)}: ${l(90, 3)}<br><span>Si ya tienes una cita, la siguiente hora empieza cuando esa termina.</span>`
}
const grupo = (t, html) => `<h3>${t}</h3><div class="card cc">${html}</div>`
const badge = s => `<span class="badge ${s}">${STATUS[s]}</span>`
const row = (icon, title, sub, act, val = '') => `<button class="row" ${act}>${icon.startsWith('<') ? icon : ico(icon)}<span><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</span>${val ? `<em>${val}</em>` : ''}${ico('chevron-right', 18)}</button>`
// En vez de la lista gris del celular, el mismo menú blanco de ordenar
const ELIGE = '<button type="button" class="elige" data-a="elige" aria-haspopup="menu" aria-label="@"></button>'
const select = (id, name, opts, v) => `<select id="${id}" name="${name}">${opts.map(([k, t]) => `<option value="${k}"${String(k) === String(v) ? ' selected' : ''}>${t}</option>`).join('')}</select>${ELIGE}`
const telBien = p => String(p || '').replace(/^\+?52(\d\d)(\d{4})(\d{4})$/, '+52 $1 $2 $3')
const apptRow = (a, date, suyo) => `<button class="appt ${a.status}" data-a="appt" data-id="${a.id}"><time>${date ? `<b>${fmtDay(dayKey(a.starts_at, tz()), { day: 'numeric', month: 'short' })}</b>` : ''}${date ? `<small>${time(a.starts_at, tz())}</small>` : `<b>${time(a.starts_at, tz())}</b><small>${dur(a.duration_min)}</small>`}</time><span><b>${esc(suyo ? a.service_name : a.client_name)}</b><small>${suyo ? `${price(a.price, cur())}, ${dur(a.duration_min)}` : esc(a.service_name)}</small></span>${a.status === 'confirmed' ? '' : badge(a.status)}</button>`
// Cita con su fecha en un cuadrito, para listas de varios días. `suyo`: en la ficha del cliente manda el servicio y no su nombre
const hojita = k => `<time class="hj" datetime="${k}"><small>${fmtDay(k, { month: 'short' }).slice(0, 3)}</small><b>${+k.slice(8)}</b><small>${fmtDay(k, { weekday: 'short' }).slice(0, 3)}</small></time>`
function citaCard(a, suyo) {
  const viva = LIVE.includes(a.status), paso = new Date(a.ends_at) < Date.now(), pil = (t, attr, c = '') => `<button class="pil ${c}" ${attr} data-id="${a.id}">${t}</button>`
  return `<div class="ci ${a.status}"><button class="ci-a" data-a="appt" data-id="${a.id}">${hojita(dayKey(a.starts_at, tz()))}<span><b>${esc(suyo ? a.service_name : a.client_name)}</b><small>${suyo ? price(a.price, cur()) : esc(a.service_name)}</small><small>${time(a.starts_at, tz())}</small></span></button>
    <div>${suyo ? '' : letras(a.client_name)}${!viva ? badge(a.status) : paso ? pil('Marcar', 'data-a="appt"') : a.status === 'pending' ? pil('Confirmar', 'data-a="status" data-era="pending" data-s="confirmed"', 'si') : pil('Cambiar hora', 'data-a="mover"')}</div></div>`
}
// Próximas y anteriores. Las del día que se está viendo ya salen arriba
function misCitas() {
  const ya = Date.now(), l = S.appts.filter(a => dayKey(a.starts_at, tz()) !== S.day), viva = a => LIVE.includes(a.status)
  const prox = l.filter(a => viva(a) && new Date(a.ends_at) >= ya).sort((a, b) => (b.status === 'pending') - (a.status === 'pending') || a.starts_at.localeCompare(b.starts_at))
  const falta = a => viva(a) && dayKey(a.starts_at, tz()) >= addDays(today(), -14), ant = l.filter(a => new Date(a.ends_at) < ya && a.status !== 'cancelled').sort((a, b) => falta(b) - falta(a) || b.starts_at.localeCompare(a.starts_at))
  if (!prox.length && !ant.length) return ''
  const v = !prox.length ? 'ant' : !ant.length ? 'prox' : S.vista, ve = v === 'prox' ? prox : ant, pen = prox.filter(a => a.status === 'pending').length, sin = ant.filter(falta).length, n = S.verN
  const tab = (k, t, c) => `<button role="tab" aria-selected="${v === k}" data-a="vista" data-v="${k}">${t}${c ? `<i>${c}</i>` : ''}</button>`
  return `<section class="citas">${prox.length && ant.length ? `<div class="seg" role="tablist" aria-label="Citas">${tab('prox', 'Próximas', pen)}${tab('ant', 'Anteriores', sin)}</div>` : `<h3>${v === 'prox' ? 'Próximas' : 'Anteriores'}</h3>`}
    ${v === 'ant' && sin ? '<p class="sub-h">Marca si vinieron, para que cuenten en tus ingresos</p>' : ''}<div class="cis">${ve.slice(0, n).map(a => citaCard(a)).join('')}</div>${ve.length > n ? '<button class="suelto" data-a="mascitas">Ver más</button>' : ''}</section>`
}
const partido = l => l.map(x => `<i>${x}</i>`).join('')
const negro = (t, attr) => `<button class="btn neg" ${attr}>${ico('plus', 20)}${t}</button>`

// Menú chico que nace del botón
function quitaPop() { const p = $('.pop.on'); if (!p) return; p.classList.remove('on'); p.suelta?.(); p.libre?.(); p.style.pointerEvents = 'none'; setTimeout(() => p.remove(), calm() ? 0 : 200) }
function pop(btn, items) {
  if (!btn) return; const q = btn.getBoundingClientRect(), p = document.createElement('div'), der = q.left + q.width / 2 > innerWidth / 2 - 8
  p.className = 'pop'; p.innerHTML = `<div role="menu" style="top:${q.top}px;${der ? `right:${innerWidth - q.right}px` : `left:${q.left}px`};transform-origin:${der ? 'calc(100% - 22px)' : '22px'} 22px">${items.map((x, i) => `<button role="menuitem" data-n="${i}" class="${x.rojo ? 'rojo' : ''}"><i>${x.si ? ico('check', 18) : x.ic ? ico(x.ic, 19) : ''}</i>${x.n}</button>`).join('')}</div>`
  document.body.append(p); p.suelta = encima(p); p.libre = capa(quitaPop)
  const m = p.firstChild, y = Math.max(12, Math.min(q.top, innerHeight - m.offsetHeight - 12)), si = items.findIndex(x => x.si)
  m.style.top = y + 'px'; m.style.transformOrigin = `${der ? 'calc(100% - 22px)' : '22px'} ${q.top - y + 22}px`
  if (si > 0) m.scrollTop = m.children[si].offsetTop - m.clientHeight / 2 + 24
  p.offsetWidth; p.classList.add('on'); m.children[Math.max(0, si)].focus({ preventScroll: true })
  const cierra = () => { quitaPop(); btn.isConnected && btn.focus({ preventScroll: true }) }
  p.onclick = e => { const b = e.target.closest('button'); cierra(); if (b) busy(null, async () => items[b.dataset.n].ir()) }
  p.onkeydown = e => {
    e.stopPropagation(); if (e.key === 'Escape' || e.key === 'Tab') { e.preventDefault(); return cierra() }
    const k = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (k) { e.preventDefault(); const l = $$('button', p); l[(l.indexOf(document.activeElement) + k + l.length) % l.length].focus() }
  }
}

// ---------- Pasos para activar ----------
// En el orden en que se configura. `req`: sin eso no se puede activar. `op`: se puede saltar
function steps() {
  const b = S.biz, sv = S.services.filter(s => s.active).length, dias = new Set(S.hours.map(h => h.weekday)).size, off = S.off.filter(o => o.end_date >= today()).length, f = b?.photos?.length || 0
  const salto = k => !!b && (S.appts.length > 0 || (mios().saltos || []).includes(k))
  return [
    { t: 'Elige tu giro', d: giroAct() || 'Te mostramos fotos y diseños de lo que haces', im: 'negocio', go: b ? 'negocio' : 'giro', ok: !!b || !!mios().giro },
    { t: 'Configura tu página', d: !b ? 'Nombre, foto de perfil y diseño' : b.design ? esc(b.name) : 'Elige cómo la verán tus clientes', im: 'diseno', go: b ? 'disenos' : 'negocio', ok: !!b?.design, req: !b },
    { t: 'Agrega tus servicios', d: sv ? `${sv} ${sv === 1 ? 'servicio' : 'servicios'} en tu página` : 'Qué ofreces, cuánto dura y cuánto cuesta', im: 'servicio', go: 'servicios', k: 'servicios', ok: sv > 0, req: true },
    { t: 'Marca tu horario', d: dias ? `Abres ${dias} ${dias === 1 ? 'día' : 'días'} a la semana` : 'Los días y las horas que atiendes', im: 'horario', go: 'horario', ok: dias > 0, req: true },
    { t: 'Aparta tus días libres', d: off ? `${off} ${off === 1 ? 'periodo' : 'periodos'} por venir` : 'Vacaciones y descansos (opcional)', im: 'libres', go: 'libres', k: 'libres', ok: off > 0 || salto('libres'), op: true },
    { t: 'Define tus reglas', d: b?.rules_done ? (b.auto_confirm ? 'Las citas se confirman solas' : 'Tú confirmas cada cita') : 'Anticipación, cambios y cancelaciones', im: 'reglas', go: 'reglas', ok: !!b?.rules_done },
    { t: 'Agrega tus fotos', d: f ? `${f} ${f === 1 ? 'foto' : 'fotos'}` : 'De tu giro o tuyas (opcional)', im: 'fotos', go: 'fotos', k: 'fotos', ok: f > 0 || salto('fotos'), op: true },
    { t: 'Activa tu link', d: 'Tu página se abre y empiezas a recibir reservas', im: 'link', act: 'activate', ok: !!b?.active }
  ]
}
// Al terminar un paso se abre el que sigue; si ya solo falta activar, se regresa al inicio
function avanza() {
  const s = steps().find(s => !s.ok); if (s?.go) { drawTab(false); return go(s.go) }
  go('reservas'); drawTab(false); setTimeout(() => $('.guide')?.scrollIntoView({ block: 'end', behavior: calm() ? 'auto' : 'smooth' }), 380)
}
const sigue = k => { if (S.biz.active) return ''; const s = steps().find(s => s.k === k), hay = { servicios: S.services.length, libres: S.off.length, fotos: S.biz.photos?.length }[k]; return hay || s.op ? `<button type="button" class="${hay ? 'btn neg' : 'suelto'} sig" data-a="sigue" data-k="${k}">${hay ? 'Siguiente paso' : 'Saltar este paso'}</button>` : '' }
function guide() {
  const st = steps(), n = st.filter(s => s.ok).length, va = st.findIndex(s => !s.ok)
  return `<section class="pas guide"><header><h2>Prepara tu página</h2><p>${n} de ${st.length} pasos listos</p></header><ol>${st.map((s, i) => `<li class="${s.ok ? 'ok' : i === va ? 'va' : ''}"><i class="aro" aria-hidden="true"><u></u><u></u><b>${s.ok ? ico('check', 18) : i + 1}</b></i>${i < st.length - 1 ? '<i class="hilo" aria-hidden="true"></i>' : ''}<button ${s.act ? `data-a="${s.act}"` : `data-go="${s.go}"`} aria-label="Paso ${i + 1}: ${s.t}. ${s.ok ? 'Listo' : 'Pendiente'}"><span><b>${s.t}</b><small>${s.d}</small></span>${rec(s.im)}</button></li>`).join('')}</ol></section>`
}
const linkCard = () => `<section class="card linkc"><div><p class="on-dot">Recibiendo reservas</p><a href="${esc(link())}" target="_blank" rel="noopener">${esc(link().replace(/^https?:\/\//, ''))}</a></div>${redondo(ico('copy', 20), 'Copiar link', 'data-a="copy"')}${redondo(ico('share-2', 20), 'Compartir link', 'data-a="share"')}</section>`

// ---------- Secciones ----------
const unread = () => S.notes.filter(n => !n.read_at).length
const campana = () => { const n = unread(); return `<button class="camp" data-go="notificaciones" aria-label="Notificaciones${n ? `, ${n} sin leer` : ''}">${PIC.campana}${n ? '<i></i>' : ''}</button>` }
// Tus datos se guardan en tu usuario. La foto es la tuya o, si no has puesto, la del negocio
const mios = () => S.user?.user_metadata || {}, miFoto = () => mios().foto ? fotoUrl(mios().foto) : S.biz?.logo
async function guardaMios(v) { S.user = (await ask(sb.auth.updateUser({ data: v }))).user; drawTab(false) }
// La cita que sigue y cómo va el día
const min = d => { const [h, m] = new Intl.DateTimeFormat('en-GB', { timeZone: tz(), hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date(d)).split(':'); return h * 60 + +m }
// Lo cancelado se ve, pero nunca entra en los ingresos
const noCuenta = l => { const x = l.filter(a => a.status === 'cancelled'), v = x.reduce((s, a) => s + +a.price, 0); return x.length ? `<p class="hint out">${x.length === 1 ? '1 cancelada' : `${x.length} canceladas`}${v ? `, ${money(v, cur())} que ya no cuentan` : ''}</p>` : '' }
function resumen() {
  const t = today(), ya = Date.now(), hoy = S.appts.filter(a => dayKey(a.starts_at, tz()) === t && a.status !== 'cancelled'), va = S.appts.filter(a => LIVE.includes(a.status) && new Date(a.ends_at) > ya).sort((a, b) => a.starts_at.localeCompare(b.starts_at))[0]
  if (!va && !hoy.length) return ''
  const k = va && dayKey(va.starts_at, tz()), falta = va && Math.ceil((new Date(va.starts_at) - ya) / 6e4), c = va && S.clients.find(c => c.id === va.client_id)
  const cuando = va && (falta <= 0 ? 'En este momento' : falta < 60 ? `En ${falta} min` : k === t ? 'Hoy' : k === addDays(t, 1) ? 'Mañana' : fmtDay(k))
  const hechas = hoy.filter(a => a.status === 'completed'), espera = hoy.filter(a => a.status !== 'no_show').reduce((s, a) => s + +a.price, 0)
  return `<section class="card res">${va ? `<div class="sig"><p>${falta <= 0 ? 'Atendiendo' : 'Tu próxima cita'}<em>${cuando}</em></p><button data-a="appt" data-id="${va.id}"><strong>${time(va.starts_at, tz())}</strong><span><b>${esc(va.client_name)}</b><small>${esc(va.service_name)}, ${dur(va.duration_min)}</small></span></button>${c?.phone ? `<a class="round" target="_blank" rel="noopener" href="${esc(wa(c.phone, `Hola ${c.name.split(' ')[0]}, te escribo de ${S.biz.name}.`))}" aria-label="Escribir a ${esc(c.name)} por WhatsApp">${ico('message-circle', 21)}</a>` : ''}</div>` : ''}${hoy.length ? `<dl><div><dt>Citas de hoy</dt><dd>${hoy.length}</dd></div><div><dt>Terminadas</dt><dd>${hechas.length}</dd></div><div><dt>Valor del día</dt><dd>${money(espera, cur())}</dd></div></dl>` : ''}</section>`
}
// Semana completa por horas (solo en compu). Las citas que se enciman se reparten el ancho
function semana(ds) {
  const t = today(), l1 = addDays(S.day, -((weekday(S.day) + 6) % 7)), dias = [...Array(7)].map((_, i) => addDays(l1, i)), PX = 60
  const ci = S.appts.filter(a => { const k = dayKey(a.starts_at, tz()); return k >= dias[0] && k <= dias[6] }).map(a => ({ a, k: dayKey(a.starts_at, tz()), i: min(a.starts_at), f: min(a.starts_at) + Math.max(20, +a.duration_min || 0) }))
  const de = Math.floor(Math.min(540, ...S.hours.map(h => hm(h.opens)), ...ci.map(c => c.i)) / 60), a = Math.min(24, Math.ceil(Math.max(1080, ...S.hours.map(h => hm(h.closes)), ...ci.map(c => c.f)) / 60))
  const y = m => (m - de * 60) / 60 * PX, ahora = min(Date.now())
  const col = k => {
    const l = ci.filter(c => c.k === k).sort((p, q) => p.i - q.i || q.f - p.f); let g = [], fin = -1
    const cierra = () => { const n = Math.max(0, ...g.map(c => c.n)) + 1; g.forEach(c => { c.de = n }); g = [] }
    l.forEach(c => { if (c.i >= fin) { cierra(); fin = -1 } const usa = g.filter(x => x.f > c.i).map(x => x.n); c.n = 0; while (usa.includes(c.n)) c.n++; g.push(c); fin = Math.max(fin, c.f) }); cierra()
    const libre = S.off.some(o => k >= o.start_date && k <= o.end_date), h = libre ? [] : S.hours.filter(h => h.weekday === weekday(k))
    return `<div class="d ${k === t ? 'hoyd' : ''}">${h.map(h => `<i class="ab" style="top:${y(hm(h.opens))}px;height:${y(hm(h.closes)) - y(hm(h.opens))}px"></i>`).join('')}${l.map(({ a, i, f, n, de: d }) => `<button class="c ${a.status}${f - i < 40 ? ' corta' : f - i < 60 ? ' media' : ''}" data-a="appt" data-id="${a.id}" style="top:${y(i) + 1}px;height:${(f - i) / 60 * PX - 3}px;left:calc(${n / d * 100}% + 3px);width:calc(${100 / d}% - 6px)" aria-label="${time(a.starts_at, tz())}, ${esc(a.client_name)}, ${esc(a.service_name)}, ${STATUS[a.status]}"><b>${esc(a.client_name)}</b><small>${time(a.starts_at, tz())}</small><small>${esc(a.service_name)}</small></button>`).join('')}${k === t && ahora >= de * 60 && ahora <= a * 60 ? `<i class="ya" style="top:${y(ahora)}px"></i>` : ''}</div>`
  }
  return `<section class="card sem" aria-label="Semana"><header><span></span>${dias.map(k => `<button data-a="day" data-k="${k}" ${ds.includes(k) ? '' : 'disabled'} class="${k === t ? 'today' : ''}" aria-label="${fmtDay(k)}"><small>${fmtDay(k, { weekday: 'short' }).slice(0, 3)}</small><b>${+k.slice(8)}</b></button>`).join('')}</header><div class="cu" style="--px:${PX}px;height:${(a - de) * PX}px"><div class="hs">${[...Array(a - de)].map((_, i) => `<small style="top:${i * PX}px">${hhmm(`${de + i}:00`).replace(':00', '')}</small>`).join('')}</div>${dias.map(col).join('')}</div></section>`
}
const tabs = {
  inicio: () => '', // la pinta pintaMia()
  reservas() {
    const t = today(), list = S.appts.filter(a => dayKey(a.starts_at, tz()) === S.day), on = list.filter(a => a.status !== 'cancelled')
    const has = new Set(S.appts.filter(a => a.status !== 'cancelled').map(a => dayKey(a.starts_at, tz())))
    const ds = []; for (let i = -14; i <= 90; i++) ds.push(addDays(t, i)); if (!ds.includes(S.day)) S.day = t
    const total = on.filter(a => a.status !== 'no_show').reduce((s, a) => s + Number(a.price), 0)
    const ver = S.biz?.active || S.appts.length > 0 // sin página activa no hay días que mostrar
    return `<header class="arriba"><div class="busca-f"><button class="yo" data-go="perfil" aria-label="Tu cuenta">${miFoto() ? `<img src="${esc(miFoto())}" alt="">` : PIC.persona}</button><button class="buscar" data-go="buscar">${ico('search', 20)}<span>Buscar</span></button>${campana()}</div>
    ${ver ? `<div class="cal-h"><h1>${fmtDay(S.day, { month: 'long', year: 'numeric' })}</h1><div>${S.day !== t ? '<button class="hoy" data-a="today">Hoy</button>' : ''}<span class="sem-b">${[[-7, 'chevron-left', 'Semana anterior'], [7, 'chevron-right', 'Semana siguiente']].map(([n, i, l]) => { const k = addDays(S.day, n); return `<button class="round" data-a="day" data-k="${k}" aria-label="${l}" ${ds.includes(k) ? '' : 'disabled'}>${ico(i, 20)}</button>` }).join('')}</span></div></div>
    <div class="strip">${ds.map(k => `<button data-a="day" data-k="${k}" aria-pressed="${k === S.day}" class="${k === t ? 'today' : ''}" aria-label="${fmtDay(k)}${has.has(k) ? ', con citas' : ''}"><small>${fmtDay(k, { weekday: 'short' }).slice(0, 3)}</small><b>${+k.slice(8)}</b><i class="${has.has(k) ? 'has' : ''}"></i></button>`).join('')}</div>` : '<h1 class="vh">Inicio</h1>'}</header>
    <div class="wrap ini">${S.biz?.active ? `${resumen()}${linkCard()}` : guide()}
    ${list.length ? `<section id="dia"><h3>${S.day === t ? 'Hoy' : fmtDay(S.day)}${on.length ? `<small>${on.length} ${on.length === 1 ? 'cita' : 'citas'} · ${money(total, cur())}</small>` : ''}</h3>
    <div class="card">${list.map(a => apptRow(a)).join('')}</div>${noCuenta(list)}</section>` : ''}${misCitas()}${ver ? semana(ds) : ''}</div>`
  },
  disenos() {
    const usa = S.biz?.design, mio = GIROS.includes(giroAct()) ? giroAct() : ''
    const uno = d => `<button class="item" data-go="diseno/${d.id}" aria-label="${d.g}, diseño ${d.name}${usa === d.id ? ', en uso' : ''}"><img src="img/disenos/${d.id}.webp" alt="" loading="lazy" width="390" height="780"><span><b>${d.name}</b>${usa === d.id ? '<em>En uso</em>' : ''}</span></button>`
    const sec = g => { const l = DESIGNS.filter(d => d.g === g).sort((a, b) => (b.id === usa) - (a.id === usa)); return `<section class="giro${g === mio ? ' mio' : ''}"><h2>${g}</h2><div>${l.map(uno).join('')}</div></section>` }
    return `${top(abierta() ? 'Diseñar mi página' : 'Diseños', '', abierta() ? VOLVER : '')}<div class="giros">${(mio ? [mio] : GIROS).map(sec).join('')}</div>`
  },
  clientes() {
    if (!S.clients.length) return `${top('Clientes', '', '')}${cero('cliente', 'Haz que siempre regresen', 'Se guardan solos cuando reservan, y también puedes agregarlos tú', negro('Crear cliente', 'data-a="editclient"') + (S.biz ? '<button class="suelto" data-go="lealtad">Tarjeta de lealtad</button>' : ''))}`
    return `${top('Clientes', redondo(PIC.agrega, 'Crear cliente', 'data-a="editclient"'), '')}<div class="pegado"><div class="find">${ico('search', 21)}<input id="cq" type="search" placeholder="Buscar" aria-label="Buscar clientes" autocomplete="off" enterkeyhint="search" value="${esc(S.q)}"><button data-a="orden" aria-label="Ordenar">${PIC.orden}</button></div></div>${S.clients.length > 6 ? lealFila() : ''}<div class="lista${leal() ? ' cl5' : ''}" id="clist">${clientList()}</div>${S.clients.length > 6 ? '' : lealFila()}`
  },
  menu() {
    const b = S.biz, sv = S.services.length, dias = new Set(S.hours.map(h => h.weekday)).size, off = S.off.filter(o => o.end_date >= today()).length, f = b?.photos?.length || 0, n = (x, u, p) => `${x} ${x === 1 ? u : p}`
    const g = [['Tu página', [['pagina', 'Mi página', irPagina(), b?.active ? 'Recibiendo reservas' : listo() ? 'Tu link y código QR' : 'Configura cómo la verán tus clientes'], ['negocio', 'Información de negocio', 'negocio', 'Contacto, dirección y link']]],
      ['Tu negocio', [['servicio', 'Servicios', 'servicios', sv ? n(sv, 'servicio', 'servicios') : 'Qué ofreces y cuánto cuesta'], ['horario', 'Horario', 'horario', dias ? `Abres ${n(dias, 'día', 'días')} a la semana` : 'Los días y horas que atiendes'], ['libres', 'Días libres', 'libres', off ? `${n(off, 'periodo', 'periodos')} por venir` : 'Vacaciones y días de descanso'], ['reglas', 'Reglas de reserva', 'reglas', b?.rules_done ? (b.auto_confirm ? 'Las citas se confirman solas' : 'Tú confirmas cada cita') : 'Anticipación y cancelaciones'], ['fotos', 'Fotos', 'fotos', f ? n(f, 'foto', 'fotos') : 'Tu local y tus resultados']]],
      ['Más', [['reportes', 'Informes y estadísticas', 'reportes', 'Ingresos, citas y lo más pedido'], ['ayuda', 'Ayuda', 'ayuda', 'Respuestas rápidas']]]]
    return `<h1 class="vh">Menú</h1><div class="mzs">${b ? `<button class="card mb" data-go="negocio">${avatar(b.name, b.logo)}<span><b>${esc(b.name)}</b><small>${b.category === 'Otro' ? 'Tu negocio' : esc(b.category)}</small></span>${ico('chevron-right', 18)}</button>` : ''}${g.map(([t, l]) => `<section><h3>${t}</h3><ul class="mz card">${l.map(([i, n, h, d]) => `<li><button data-go="${h}">${rec(i)}<span><b>${n}</b><small>${d}</small></span>${cerrada(h) ? `<i class="cerrado" role="img" aria-label="Bloqueada">${PIC.candado}</i>` : ico('chevron-right', 18)}</button></li>`).join('')}</ul></section>`).join('')}</div>`
  }
}
const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const match = (c, q) => norm(c.name).includes(norm(q)) || (digits(q).length > 2 && digits(c.phone).includes(digits(q)))
const ORDEN = { nuevo: 'Más recientes', nombre: 'Nombre (A-Z)', total: 'Más gastado', citas: 'Más citas' }
const suma = id => { const l = S.appts.filter(a => a.client_id === id && a.status !== 'cancelled'); return { n: l.length, v: l.filter(a => a.status === 'completed').reduce((s, a) => s + +a.price, 0) } }

// ---------- Tarjeta de lealtad ----------
// Cada cita terminada suma una visita (lo hace la base). Ideas según el giro: [visitas, descuento, cortesías]
const LEAL = {
  'Belleza': [6, 20, ['Un peinado de cortesía', 'Un tratamiento capilar de cortesía', 'Una hidratación de cortesía']],
  'Barbería': [6, 50, ['Un corte de cortesía', 'Un arreglo de barba de cortesía', 'Una bebida de cortesía']],
  'Estética': [5, 20, ['Una limpieza facial de cortesía', 'Una mascarilla de cortesía', 'Un diseño de ceja de cortesía']],
  'Spa y masajes': [5, 20, ['15 minutos más de masaje', 'Una exfoliación de cortesía', 'Aromaterapia de cortesía']],
  'Salud': [6, 15, ['Una revisión de cortesía', 'Una consulta de seguimiento de cortesía']],
  'Uñas': [6, 20, ['Un diseño de uñas de cortesía', 'Un esmaltado de cortesía', 'Un retiro de cortesía']],
  'Tatuajes': [3, 15, ['Un retoque de cortesía', 'Un tatuaje mini de cortesía', 'Una crema de cuidado de regalo']],
  'Entrenamiento': [10, 20, ['Una sesión de cortesía', 'Un pase para un amigo', 'Una evaluación física de cortesía']],
  'Clases': [10, 20, ['Una clase de cortesía', 'Un pase para un amigo']],
  'Mascotas': [6, 20, ['Un baño de cortesía', 'Un corte de uñas de cortesía', 'Un moño o pañuelo de regalo']],
  'Otro': [6, 15, ['Un servicio de cortesía', 'Un regalo sorpresa']]
}
// Con giro elegido solo hay diseños de ese giro; "Otro" puede usar cualquiera
const deSuGiro = () => GIROS.includes(giroAct()) ? DESIGNS.filter(d => d.g === giroAct()) : DESIGNS
const leal = () => S.biz?.loyalty_on, premio = (b = S.biz) => b.loyalty_pct ? `${b.loyalty_pct}% de descuento` : b.loyalty_gift
const gano = c => leal() && c.stamps >= S.biz.loyalty_visits, nVis = n => `${n} ${n === 1 ? 'visita' : 'visitas'}`
function tarjeta(n, meta, p) {
  const col = Math.min(meta, [6, 5, 4].find(k => meta % k === 0) || 5), v = Math.min(n, meta)
  return `<div class="leal"><header><b>${esc(S.biz.name)}</b>${S.biz.logo ? `<img src="${esc(S.biz.logo)}" alt="">` : ''}</header><div class="sellos" style="--c:${col}" role="img" aria-label="${v} de ${nVis(meta)}">${[...Array(meta)].map((_, i) => `<i class="${i < v ? 'si' : ''}">${i === meta - 1 ? PIC.regalo : i < v ? ico('check', 18) : i + 1}</i>`).join('')}</div><footer><span>${v} de ${nVis(meta)}</span><b>${esc(p)}</b></footer></div>`
}
// Va al final de la lista; con muchos clientes sube, para no tener que bajar hasta allá
const lealFila = () => S.biz ? `<section class="lealw"><div class="lealb"><div><h2>Tarjeta de lealtad</h2><p>${leal() ? `${nVis(S.biz.loyalty_visits)}: ${esc(premio())}` : 'Premia a los que siempre regresan'}</p><button data-go="lealtad">${leal() ? 'Ver tarjeta' : 'Activar'}</button></div><div class="mt" aria-hidden="true">${PIC.regalo}<i></i><i></i><u>${'<s></s>'.repeat(5)}</u></div></div></section>` : ''
function lealMira(f) {
  const e = f.elements, d = e.tipo.value === 'd'
  $('.l-d', f).hidden = !d; $('.l-c', f).hidden = d
  $('#l-ve').innerHTML = tarjeta(Math.max(1, +e.visitas.value - 2), +e.visitas.value, d ? `${e.pct.value}% de descuento` : e.gift.value.trim() || 'Tu cortesía')
  $$('.ideas button', f).forEach(b => b.setAttribute('aria-pressed', T(b.textContent) === T(e.gift.value.trim())))
}
function lealCliente(c) {
  if (!leal()) return ''
  const m = S.biz.loyalty_visits, falta = m - c.stamps, ya = falta <= 0, nom = c.name.split(' ')[0]
  const msg = ya ? `Hola ${nom}, ya completaste tu tarjeta de lealtad en ${S.biz.name}. Tu premio: ${premio()}. Úsalo en tu próxima visita.` : `Hola ${nom}, llevas ${c.stamps} de ${nVis(m)} en ${S.biz.name}. Te ${falta === 1 ? 'falta 1' : `faltan ${falta}`} para tu premio: ${premio()}.`
  return `<section><h3>Tarjeta de lealtad</h3>${tarjeta(c.stamps, m, premio())}<p class="lealt">${ya ? 'Ya ganó su premio' : `Le ${falta === 1 ? 'falta 1 visita' : `faltan ${falta} visitas`} para su premio`}${c.rewards ? `. Lleva ${c.rewards} ${c.rewards === 1 ? 'premio entregado' : 'premios entregados'}` : ''}</p>
    ${ya ? `<button class="btn" data-a="premio" data-id="${c.id}">Entregar premio</button>` : ''}<div class="duo"><button class="btn line" data-a="sello" data-id="${c.id}">${ico('plus', 19)}Visita</button>${c.phone ? `<a class="btn line" target="_blank" rel="noopener" href="${esc(wa(c.phone, msg))}">${ico('message-circle', 19)}Avisarle</a>` : ''}</div></section>`
}
async function ponSellos(c, v) {
  const l = await ask(sb.from('clients').update(v).eq('id', c.id).eq('stamps', c.stamps).select())
  if (l.length) S.clients = S.clients.map(x => x.id === c.id ? l[0] : x); else await load()
  draw(); return l.length
}
function clientList() {
  const t = Object.fromEntries(S.clients.map(c => [c.id, suma(c.id)])), nom = (a, b) => a.name.localeCompare(b.name), k = S.ord
  const l = S.clients.filter(c => !S.q || match(c, S.q)).sort((a, b) => k === 'nombre' ? nom(a, b) : k === 'total' ? t[b.id].v - t[a.id].v || nom(a, b) : k === 'citas' ? t[b.id].n - t[a.id].n || nom(a, b) : String(b.created_at).localeCompare(String(a.created_at)))
  return l.length ? `<div class="cab" aria-hidden="true"><span></span><span>Nombre</span><span>Teléfono</span><span class="num">Citas</span><span class="num">Gastado</span>${leal() ? '<span>Lealtad</span>' : ''}</div>` + l.map(clientRow).join('') : nada('Sin resultados', `No hay clientes que coincidan con “${S.q}”.`)
}
const clientRow = c => { const { n, v } = suma(c.id); return `<div class="fc"><button class="cl con" data-go="cliente/${c.id}">${letras(c.name)}<b>${esc(c.name)}</b><small>${partido([money(v, cur()), `${n} ${n === 1 ? 'cita' : 'citas'}`])}</small>${leal() ? `<small class="vis">${PIC.regalo}${gano(c) ? '<span class="gano">Premio listo</span>' : `<span>${c.stamps} de ${nVis(S.biz.loyalty_visits)}</span>`}</small>` : ''}<i class="pc">${esc(telBien(c.phone))}</i><i class="pc num">${n}</i><i class="pc num">${money(v, cur())}</i>${leal() ? `<i class="pc">${gano(c) ? '<span class="gano">Premio listo</span>' : `${c.stamps} de ${S.biz.loyalty_visits}`}</i>` : ''}</button>${S.biz ? `<button class="pil si" data-a="newappt" data-client="${c.id}" aria-label="Agendar a ${esc(c.name)}">Agendar</button>` : ''}</div>` }

// ---------- Pantallas ----------
const CATS = ['Belleza', 'Barbería', 'Estética', 'Spa y masajes', 'Salud', 'Uñas', 'Tatuajes', 'Entrenamiento', 'Clases', 'Mascotas', 'Otro']
const chica = p => p.replace(/\.(\w+)$/, '-m.$1'), conChicas = l => l.flatMap(p => [p, chica(p)])
const fotoUrl = p => sb.storage.from('fotos').getPublicUrl(chica(p)).data.publicUrl
async function subirFoto(f) {
  const u = URL.createObjectURL(f), im = new Image(); im.src = u
  try { await im.decode() } catch { return null } finally { URL.revokeObjectURL(u) }
  const hazla = (lado, q) => new Promise(ok => {
    const k = Math.min(1, lado / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = im.width * k; c.height = im.height * k
    const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height)
    c.toBlob(b => b?.type === 'image/webp' ? ok(b) : c.toBlob(ok, 'image/jpeg', q), 'image/webp', q) // Safari no hace webp
  })
  const [g, m] = await Promise.all([hazla(1440, .74), hazla(640, .7)]), t = g.type, p = `${S.user.id}/${crypto.randomUUID()}.${t === 'image/webp' ? 'webp' : 'jpg'}`
  const sube = (n, b) => ask(sb.storage.from('fotos').upload(n, b, { contentType: t, cacheControl: '31536000' }))
  await Promise.all([sube(p, g), sube(chica(p), m)]); return p
}
// Álbum del giro y editor (js/album.js), se bajan al abrirlos
const MAXF = 8, conAlbum = () => import('./album.js'), nAlbum = (g = giroAct()) => GIROS.includes(g) ? `Álbum de ${g}` : 'Álbum de fotos'
const fotoEntera = p => sb.storage.from('fotos').getPublicUrl(p).data.publicUrl
async function eligeFoto(usa, giro = giroAct(), cuadro) { const m = await conAlbum(); m.abreAlbum(alta, giro, (u, o) => busy($('.album', o.el), () => m.editor(alta, u, async (b, e) => { await usa(b, u); e.close(); o.close() }, cuadro))) }
async function retoca(u, usa, cuadro) { const m = await conAlbum(); await m.editor(alta, u, async (b, e) => { await usa(b); e.close() }, cuadro) }
// Foto de perfil del negocio: debajo del tipo de negocio salen solo fotos de ese giro. `logoGiro`: de qué álbum salió, antes de crear el negocio
let logoGiro = null
const giroElegido = () => $('#b-cat')?.value || ''
function tira(g) {
  const hay = GIROS.includes(g); if (!g) return '<p class="hint">Al elegirlo verás fotos de tu giro para tu perfil</p>'
  if (hay) conAlbum().then(m => { const c = $('#tira .tira-f'); if (c && giroElegido() === g) c.innerHTML = m.cuadros(g) }, () => {})
  return `<p class="hint">Elige tu foto de perfil o sube una tuya</p>${hay ? '<div class="tira-f"></div>' : ''}<div class="fbs"><button type="button" data-a="albumlogo">${PIC.imagen}${nAlbum(g)}</button><label for="lg">${ico('plus', 19)}Subir mi foto</label></div>`
}
async function ponLogo(b, giro = null) {
  const u = URL.createObjectURL(b), im = new Image(); im.src = u
  try { await im.decode() } finally { URL.revokeObjectURL(u) }
  const c = document.createElement('canvas'), n = Math.min(im.width, im.height); c.width = c.height = 256
  const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.fillStyle = '#fff'; x.fillRect(0, 0, 256, 256); x.drawImage(im, (im.width - n) / 2, (im.height - n) / 2, n, n, 0, 0, 256, 256)
  const foto = c.toDataURL('image/jpeg', .85); if (S.biz) await saveBiz({ logo: foto }); else { logoNuevo = foto; logoGiro = giro }
  const a = $('.logoform'); if (a) a.innerHTML = logoHtml(); drawTab(false); toast(S.biz ? 'Foto guardada' : 'Foto lista')
}
async function ponMia(b) {
  const p = await subirFoto(b), vieja = mios().foto; if (!p) throw new TypeError('Failed to fetch')
  await guardaMios({ foto: p }); if (route().name === 'datos') drawPanel(true); toast('Foto guardada'); if (vieja) sb.storage.from('fotos').remove(conChicas([vieja]))
}
// El link se arma solo: nombre del negocio y una clave corta que no se repite. La clave va sin vocales ni letras que se confunden (0/o, 1/l)
const LETRA = 'bcdfghjkmnpqrstvwxz23456789', CLAVE = /-([bcdfghjkmnpqrstvwxz2-9]{4})$/
const clave = () => [...crypto.getRandomValues(new Uint32Array(4))].map(n => LETRA[n % LETRA.length]).join('')
const base = (s, giro) => norm(s).replace(/&/g, ' y ').replace(/[^a-z0-9]+/g, '-').replace(/^-+/, '').slice(0, 32).replace(/-+$/, '') || FG[giro] || 'negocio'
// Se acomoda al nombre mientras nadie lo ha usado; ya que se puede compartir no vuelve a cambiar
const linkFijo = () => !!S.biz && listo()
let claveNueva
const linkDe = (n, giro) => `${base(n, giro)}-${S.biz?.slug.match(CLAVE)?.[1] || (claveNueva ||= clave())}`
const verLink = s => { const c = s.match(CLAVE); return `<span>/r/?</span>${c ? `${esc(s.slice(0, c.index))}<b>${c[0]}</b>` : esc(s)}` }
let hoursDraft = null, logoNuevo = null, puntoNuevo = null // la foto y el punto elegida antes de crear el negocio se guarda junto con él
const logoHtml = () => { const f = S.biz ? S.biz.logo : logoNuevo; return `<label for="lg">${f ? avatar('', f) : `<span class="av vacio">${ico('camera', 32)}</span>`}<span class="round">${ico(f ? 'pencil' : 'plus', f ? 17 : 20)}</span><b>${f ? 'Cambiar foto de perfil' : 'Agregar foto de perfil'}</b></label><input class="vh" id="lg" type="file" accept="image/*" aria-label="Foto de perfil del negocio">${f ? '<button type="button" class="txt" data-a="nologo">Quitar foto</button>' : ''}` }
// Hay secciones que no sirven hasta terminar de configurar. Clientes, diseños, notificaciones y cuenta nunca se bloquean
const TODO = ['pagina', 'reportes'], listo = () => !!S.biz && (S.biz.active || S.appts.length > 0 || steps().every(s => s.ok || s.op || s.act))
// Mientras se configura, "Mi página" lleva a lo que falta de ella
const irPagina = () => listo() ? 'pagina' : steps()[0].ok ? steps()[1].go : 'giro'
const cerrada = k => TODO.includes(k) ? !listo() : ['servicios', 'horario', 'libres', 'reglas', 'fotos', 'lealtad'].includes(k) && !S.biz
function traba(titulo, im) {
  const st = steps(), n = st.filter(s => s.ok).length, sig = st.find(s => !s.ok) || st.at(-1)
  return `${top(titulo)}<div class="scroll">${cero(im, 'Todavía no puedes usar esta sección', S.biz ? 'Termina de configurar tu negocio y se abre sola' : 'Agrega primero la información de tu negocio', `<div class="avance" role="img" aria-label="${n} de ${st.length} pasos listos">${st.map(s => `<i class="${s.ok ? 'ok' : ''}"></i>`).join('')}</div><small class="sigue">${n} de ${st.length} pasos listos. Sigue: ${sig.t.toLowerCase()}</small>${S.biz ? `<button class="btn neg" ${sig.act ? `data-a="${sig.act}"` : `data-go="${sig.go}"`}>Seguir configurando</button>` : negro('Agregar mi negocio', `data-go="${irPagina()}"`)}`)}</div>`
}
const need = (k, titulo, im, f) => (...a) => cerrada(k) ? traba(titulo, im) : f(...a)
const panels = {
  disenos: () => `<div class="scroll">${tabs.disenos()}</div>`.replace(/^(<div class="scroll">)([^]*?<\/header>)/, '$2$1'),
  giro: () => screen('', `<div class="gi"><h1>¿A qué se dedica tu negocio?</h1><p>Te mostramos fotos y diseños solo de tu giro</p><div class="gis">${GIROS.map(g => `<button data-a="giro" data-g="${g}" aria-pressed="${giroAct() === g}"><img src="img/r/g/${FG[g]}-servicio.webp" alt="" width="400" height="300" decoding="async"><b>${g}</b></button>`).join('')}</div><button class="btn line" data-a="giro" data-g="Otro">Otro giro</button></div>`),
  negocio() {
    const b = S.biz || { category: giroAct() }, z = tz()
    return screen('Información de negocio', `<form data-f="negocio" novalidate>
      <div class="logoform">${logoHtml()}</div>
      ${grupo('Nombre del negocio', field('b-name', 'Nombre del negocio', `<input id="b-name" name="name" maxlength="60" autocomplete="organization" value="${esc(b.name)}">`, 'Se muestra en tu página') + field('b-cat', 'Tipo de negocio', select('b-cat', 'category', [...(S.biz ? [] : [['', 'Elige tu tipo de negocio']]), ...CATS.map(c => [c, c])], b.category || '').replace('<option value=""', '<option hidden value=""')) + `<div id="tira">${tira(b.category)}</div>` + field('b-desc', 'Descripción (opcional)', `<textarea id="b-desc" name="description" rows="3" maxlength="300">${esc(b.description)}</textarea>`))}
      ${grupo('Tu link', `<div class="tulink">${ico('link-2', 21)}<p id="b-link">${verLink(linkFijo() ? b.slug : linkDe(b.name || 'tu negocio', b.category))}</p></div><p class="hint">${linkFijo() ? 'Es solo tuyo y no cambia, aunque cambies el nombre del negocio' : 'Se crea solo con el nombre de tu negocio. La clave del final es para que nadie más tenga uno igual'}</p>`)}
      ${grupo('Detalles de contacto', tel('b-tel', 'WhatsApp (opcional)', b.phone, z, 'Aparece en tu página para que te escriban') + field('b-ig', 'Instagram (opcional)', `<input id="b-ig" name="instagram" maxlength="60" autocapitalize="none" value="${esc(b.instagram)}">`))}
      ${grupo('Dirección del negocio', field('b-dir', 'Dirección (opcional)', `<input id="b-dir" name="address" maxlength="160" autocomplete="street-address" value="${esc(b.address)}">`, 'Escribe calle, número y colonia') + `<div id="punto">${puntoHtml()}</div>`)}
      ${grupo('Moneda y hora', field('b-cur', 'Moneda', select('b-cur', 'currency', [...new Set(COUNTRIES.map(c => c[2]))].map(c => [c, c]), b.currency || guess(z)[2])) + field('b-tz', 'Zona horaria', select('b-tz', 'timezone', [...new Set([z, myTz(), ...(Intl.supportedValuesOf?.('timeZone') || []).filter(t => /^(America|Europe|Atlantic)\//.test(t))])].map(t => [t, t.split('/').pop().replace(/_/g, ' ')]), z)))}
      <button class="btn" type="submit">Guardar</button></form>`)
  },
  fotos: need('fotos', 'Fotos', 'fotos', () => { const f = S.biz.photos || [], lleno = f.length >= MAXF, sube = `<div class="stack">${lleno ? `<p class="hint out">Llegaste al máximo de ${MAXF} fotos.</p>` : `<button class="btn neg" data-a="album">${PIC.imagen}${nAlbum()}</button><label class="btn line" for="fts">${ico('plus', 20)}Subir mis fotos</label><input class="vh" id="fts" type="file" accept="image/*" multiple>`}</div>`
    return f.length ? screen('Fotos', `<p class="intro">La primera es tu portada y las demás salen en la galería. Toca el lápiz para editarlas.</p><div class="fotos">${f.map((p, i) => `<figure><img src="${esc(fotoUrl(p))}" alt="Foto ${i + 1}">${i ? `<button class="chico" data-a="cover" data-p="${esc(p)}">Usar de portada</button>` : '<b class="chico">Portada</b>'}<button class="round izq-f" data-a="editfoto" data-p="${esc(p)}" aria-label="Editar foto ${i + 1}">${ico('pencil', 17)}</button><button class="round" data-a="delfoto" data-p="${esc(p)}" aria-label="Quitar foto ${i + 1}">${ico('trash-2', 18)}</button></figure>`).join('')}</div>${sube}${sigue('fotos')}`)
      : `${top('Fotos')}<div class="scroll">${cero('fotos', 'Pon fotos en tu página', 'Sube las tuyas o escoge del álbum y edítalas a tu gusto', sube + sigue('fotos'))}</div>` }),
  servicios: need('servicios', 'Servicios', 'servicio', () => S.services.length ? screen('Servicios', `<div class="lista sv card">${S.services.map(s => `<button class="cl" data-a="editservice" data-id="${s.id}">${s.photo ? `<img src="${esc(fotoUrl(s.photo))}" alt="">` : `<span class="sf">${PIC.imagen}</span>`}<b>${esc(s.name)}</b><small>${partido([price(s.price, cur()), dur(s.duration_min), ...(s.active ? [] : ['Oculto'])])}</small>${ico('chevron-right', 18)}</button>`).join('')}</div>${sigue('servicios')}`, redondo(PIC.agrega, 'Agregar servicio', 'data-a="editservice"'))
    : `${top('Servicios')}<div class="scroll">${cero('servicio', 'Agrega tu primer servicio', 'Ponle precio y duración, y empieza a recibir reservas', negro('Agregar servicio', 'data-a="editservice"'))}</div>`),
  horario: need('horario', 'Horario', 'horario', () => {
    hoursDraft = [0, 1, 2, 3, 4, 5, 6].map(d => S.hours.filter(h => h.weekday === d).map(h => [h.opens.slice(0, 5), h.closes.slice(0, 5)]))
    if (!S.hours.length) for (const d of [1, 2, 3, 4, 5]) hoursDraft[d] = [['09:00', '18:00']]
    return screen('Horario', `<form data-f="horario" novalidate><div class="card" id="hrs">${hoursRows()}</div><p class="hint out">Para la hora de comida agrega un segundo turno, por ejemplo de 9:00 a 14:00 y de 16:00 a 19:00.</p><button class="btn" type="submit">Guardar horario</button></form>`)
  }),
  libres: need('libres', 'Días libres', 'libres', () => { const l = S.off.filter(o => o.end_date >= today()); return screen('Días libres', `<form data-f="libre" novalidate><p class="intro">Cierra tu agenda cuando no vas a atender. Las citas que ya tenías no se cancelan.</p><div class="card cc"><div class="duo">${field('o-a', 'Desde', `<input id="o-a" name="a" type="date" min="${today()}" value="${today()}">`)}${field('o-b', 'Hasta', `<input id="o-b" name="b" type="date" min="${today()}" value="${today()}">`)}</div>${field('o-r', 'Motivo (solo lo ves tú)', '<input id="o-r" name="reason" maxlength="80">')}</div><button class="btn" type="submit">Bloquear estos días</button></form>
    ${l.length ? `<section><h3>Bloqueados</h3><div class="card">${l.map(o => `<div class="row"><span><b>${fmtDay(o.start_date, { day: 'numeric', month: 'long' })}${o.end_date !== o.start_date ? ` al ${fmtDay(o.end_date, { day: 'numeric', month: 'long' })}` : ''}</b><small>${esc(o.reason || 'Cerrado')}</small></span><button class="ic" data-a="deloff" data-id="${o.id}" aria-label="Quitar">${ico('trash-2', 20)}</button></div>`).join('')}</div></section>` : ''}${sigue('libres')}`) }),
  reglas: need('reglas', 'Reglas de reserva', 'reglas', () => { const b = S.biz; return screen('Reglas de reserva', `<form data-f="reglas" novalidate>
      ${grupo('Al reservar', field('r-c', 'Cuando alguien reserva', select('r-c', 'auto', [[1, 'Se confirma sola'], [0, 'Yo confirmo cada cita']], b.auto_confirm ? 1 : 0))
      + field('r-n', 'Anticipación mínima', select('r-n', 'min_notice_hours', [[0, 'Sin mínimo'], [1, '1 hora'], [2, '2 horas'], [4, '4 horas'], [12, '12 horas'], [24, '1 día'], [48, '2 días']], b.min_notice_hours))
      + field('r-d', 'Se puede reservar hasta', select('r-d', 'max_days_ahead', [[7, '1 semana antes'], [15, '15 días antes'], [30, '1 mes antes'], [45, 'Mes y medio antes'], [60, '2 meses antes'], [90, '3 meses antes']], b.max_days_ahead))
      + field('r-s', 'Cada cuánto ofreces horarios', select('r-s', 'slot_step', [[0, 'Automático, según el servicio'], ...[10, 15, 20, 30, 60].map(m => [m, dur(m)])], b.slot_step), horasEj(b.slot_step)))}
      ${grupo('Cambios y cancelaciones', field('r-x', 'Cancelar o cambiar en línea', select('r-x', 'cancel_hours', [[0, 'Hasta que empiece la cita'], [2, 'Hasta 2 horas antes'], [6, 'Hasta 6 horas antes'], [12, 'Hasta 12 horas antes'], [24, 'Hasta 1 día antes'], [48, 'Hasta 2 días antes']], b.cancel_hours)))}
      ${grupo('Mensaje para tus clientes', field('r-p', 'Mensaje (opcional)', `<textarea id="r-p" name="policy" rows="3" maxlength="400">${esc(b.policy)}</textarea>`, (EJ[b.category] || EJ.Otro)[1]))}
      <button class="btn" type="submit">Guardar reglas</button></form>`) }),
  pagina: need('pagina', 'Mi página', 'pagina', () => S.biz.active ? screen('Compartir mi página', `<section class="card qr"><div id="qr"></div><a href="${esc(link())}" target="_blank" rel="noopener">${esc(link().replace(/^https?:\/\//, ''))}</a><button class="btn" data-a="share">Compartir mi página</button><button class="btn line" data-a="copy">Copiar link</button></section>
    <section class="card">${row('eye', 'Ver mi página', '', 'data-a="view"')}${row('palette', 'Diseño', '', 'data-go="disenos"', DESIGNS.find(d => d.id === S.biz.design)?.name || 'Sin elegir')}${row('camera', 'Fotos', '', 'data-go="fotos"', S.biz.photos?.length || '')}${row('qr-code', 'Descargar código QR', '', 'data-a="dlqr"')}</section><button class="suelto rojo" data-a="pause">Pausar mi página</button>`) : screen('Mi página', guide())),
  diseno(id) {
    const l = deSuGiro(), d = l.find(x => x.id === id) || l[0], used = S.biz?.design === d.id, nf = d.nf, faltan = S.biz ? (S.biz.photos?.length || 0) < nf : false
    return `${top(d.name, `<a class="round" href="r/?demo&d=${d.id}" target="_blank" rel="noopener" aria-label="Ver en pantalla completa">${ico('external-link', 19)}</a>`)}<div class="demo"><iframe title="Vista previa del diseño ${d.name}" src="r/?${S.biz ? `${S.biz.slug}&d=${d.id}` : `demo&d=${d.id}`}"></iframe></div><footer class="buy">${faltan ? `<p>${nf > 1 ? `Esta portada lleva ${nf} fotos` : 'Las fotos son de muestra'}. Pon las tuyas en Menú, Fotos.</p>` : ''}<button class="btn" data-a="usedesign" data-id="${d.id}" ${used ? 'disabled' : ''}>${used ? 'Ya lo estás usando' : 'Usar este diseño'}</button></footer>`
  },
  agendar: () => traba('Nueva cita', 'libres'),
  lealtad: need('lealtad', 'Tarjeta de lealtad', 'cliente', () => {
    const b = S.biz, [v0, d0, ideas] = LEAL[b.category] || LEAL.Otro, nueva = !b.loyalty_pct && !b.loyalty_gift, v = nueva ? v0 : b.loyalty_visits, corte = !nueva && !b.loyalty_pct
    return screen('Tarjeta de lealtad', `<form data-f="lealtad" novalidate><div id="l-ve">${tarjeta(Math.max(1, v - 2), v, nueva ? `${d0}% de descuento` : premio())}</div>
      <div class="card cc"><label class="sw"><input type="checkbox" name="on" ${b.loyalty_on || nueva ? 'checked' : ''}><i></i><span>Tarjeta activa</span></label></div>
      ${grupo('Premio', field('l-v', 'Se gana con', select('l-v', 'visitas', [...Array(19)].map((_, i) => [i + 2, nVis(i + 2)]), v)) + field('l-t', 'Qué se gana', select('l-t', 'tipo', [['d', 'Un descuento'], ['c', 'Una cortesía']], corte ? 'c' : 'd'))
      + `<div class="l-d" ${corte ? 'hidden' : ''}>${field('l-p', 'Descuento', select('l-p', 'pct', [5, 10, 15, 20, 25, 30, 40, 50, 100].map(p => [p, `${p}%`]), b.loyalty_pct || d0))}</div>
      <div class="l-c" ${corte ? '' : 'hidden'}>${field('l-g', 'Cortesía', `<input id="l-g" name="gift" maxlength="80" autocomplete="off" value="${esc(b.loyalty_gift || ideas[0])}">`)}<div class="ideas" aria-label="Ideas para tu negocio">${ideas.map(t => `<button type="button" data-a="idea" aria-pressed="${t === (b.loyalty_gift || ideas[0])}">${t}</button>`).join('')}</div></div>`)}
      <p class="intro">Cada cita que marcas como terminada suma una visita. Empieza a contar desde que la activas.</p>
      <button class="btn" type="submit">Guardar tarjeta</button></form>`)
  }),
  cliente: id => {
    const c = S.clients.find(x => x.id === id); if (!c) return screen('Cliente', nada('Este cliente ya no existe', 'Puede que lo hayas borrado.'))
    const l = S.appts.filter(a => a.client_id === id).reverse(), { n, v } = suma(id), faltas = l.filter(a => a.status === 'no_show').length
    const mas = (t, attr) => `<button class="btn line izq" ${attr}>${PIC.agrega}<span>${t}</span></button>`
    return screen('', `<div class="quien">${letras(c.name)}<div><h1>${esc(c.name)}</h1><p>${c.created_at ? `Desde ${baja(fmtDay(dayKey(c.created_at, tz()), { day: 'numeric', month: 'short', year: 'numeric' }))}` : ''}</p><small>${partido([money(v, cur()), `${n} ${n === 1 ? 'cita' : 'citas'}`, ...(faltas ? [`${faltas} ${faltas === 1 ? 'falta' : 'faltas'}`] : [])])}</small></div></div>
      <section><h3>Información de contacto</h3>${c.phone || c.email ? `<div class="card">${c.phone ? `<a class="row" href="tel:+${digits(c.phone)}">${ico('phone')}<span><b>${esc(telBien(c.phone))}</b></span>${ico('chevron-right', 18)}</a><a class="row" target="_blank" rel="noopener" href="${esc(wa(c.phone, `Hola ${c.name.split(' ')[0]}, te escribo${S.biz ? ` de ${S.biz.name}` : ''}.`))}">${ico('message-circle')}<span><b>Escribir por WhatsApp</b></span>${ico('chevron-right', 18)}</a>` : ''}${c.email ? `<a class="row" href="mailto:${esc(c.email)}">${ico('mail')}<span><b>${esc(c.email)}</b></span>${ico('chevron-right', 18)}</a>` : ''}</div>` : mas('Agregar información de contacto', `data-a="editclient" data-id="${c.id}"`)}</section>
      ${lealCliente(c)}<section><h3>Nota</h3>${c.notes ? `<button class="card nota-c" data-a="editclient" data-id="${c.id}" aria-label="Cambiar nota">${esc(c.notes)}</button>` : mas('Agregar nota', `data-a="editclient" data-id="${c.id}" data-nota="1"`)}</section>
      <section class="hist"><h3>Citas</h3>${l.length ? `<div class="cis">${l.map(a => citaCard(a, true)).join('')}</div>` : mas('Agendar la primera cita', `data-a="newappt" data-client="${c.id}"`)}</section>${l.length ? negro('Nueva cita', `data-a="newappt" data-client="${c.id}"`) : ''}`, redondo(PIC.puntos, 'Más opciones', `data-a="masclient" data-id="${c.id}"`), 'ficha')
  },
  buscar: () => `<header class="top b"><div>${VOLVER}</div><h1 class="vh">Buscar</h1><div class="find">${ico('search', 21)}<input id="gq" type="search" placeholder="Buscar" aria-label="Buscar citas o clientes" autocomplete="off" enterkeyhint="search"></div></header><div class="scroll"><div class="wrap" id="res">${results('')}</div></div>`,
  notificaciones: () => screen('Notificaciones', S.notes.length ? `<div class="card">${S.notes.map(n => `<button class="row note ${n.read_at ? '' : 'new'}" data-a="note" data-id="${n.appointment_id || ''}">${ico({ new: 'calendar-plus', cancelled: 'x', moved: 'clock-3' }[n.kind])}<span><b>${esc(n.title)}</b><small>${esc(avisoBien(n.body))}</small></span><em>${ago(n.created_at)}</em></button>`).join('')}</div>` : nada('Aún no hay nada que ver', 'Aquí recibirás avisos cuando alguien reserve, cambie o cancele una cita.')),
  reportes: need('reportes', 'Estadísticas', 'reportes', () => {
    const m = S.mes ||= today().slice(0, 7), dias = new Date(Date.UTC(+m.slice(0, 4), +m.slice(5), 0)).getUTCDate(), l = S.appts.filter(a => dayKey(a.starts_at, tz()).startsWith(m)), ok = l.filter(a => a.status === 'completed'), vivas = l.filter(a => a.status !== 'cancelled')
    const por = (x, f) => { const v = Array(dias).fill(0); x.forEach(a => v[+dayKey(a.starts_at, tz()).slice(8) - 1] += f(a)); return v }
    const by = {}; l.filter(a => !['cancelled', 'no_show'].includes(a.status)).forEach(a => by[a.service_name] = (by[a.service_name] || 0) + 1)
    const topS = Object.entries(by).sort((a, b) => b[1] - a[1]).slice(0, 6), mx = topS[0]?.[1] || 1
    // Contra el mes pasado; si el mes va a la mitad, contra los mismos días
    const ant = new Date(Date.UTC(+m.slice(0, 4), +m.slice(5) - 2, 1)).toISOString().slice(0, 7), corte = m === today().slice(0, 7) ? today().slice(8) : '99', va = S.appts.filter(a => { const k = dayKey(a.starts_at, tz()); return k.startsWith(ant) && k.slice(8) <= corte }), nAnt = baja(fmtDay(ant + '-01', { month: 'long' }))
    const gana = ok.reduce((s, a) => s + +a.price, 0), vs = (x, y) => { if (!y) return ''; const p = Math.round((x - y) / y * 100); return `<em class="vs">${p ? `${Math.abs(p)}% ${p > 0 ? 'más' : 'menos'} que` : 'Igual que'} ${corte === '99' ? '' : 'a estas fechas '}en ${nAnt}</em>` }
    const hasta = l => corte === '99' ? l : l.filter(a => dayKey(a.starts_at, tz()).slice(8) <= corte)
    return screen('Estadísticas', `<button class="fecha" data-a="mes">${ico('calendar-days', 19)}${fmtDay(m + '-01', { month: 'long', year: 'numeric' })}${ico('chevron-down', 18)}</button>
      <section class="card graf"><p>Ingresos de citas terminadas</p><b>${money(gana, cur())}</b>${vs(gana, va.filter(a => a.status === 'completed').reduce((s, a) => s + +a.price, 0))}${grafica(por(ok, a => +a.price), m, 'd')}</section>
      <section class="card graf"><p>Citas en este mes</p><b>${vivas.length}</b>${vs(hasta(vivas).length, va.filter(a => a.status !== 'cancelled').length)}${grafica(por(vivas, () => 1), m, 'n')}</section>
      <section class="card totales">${ok.length ? `<div><span>Promedio por cita</span><b>${money(Math.round(gana / ok.length), cur())}</b></div>` : ''}<div><span>Terminadas</span><b>${ok.length}</b></div><div><span>Canceladas</span><b>${l.length - vivas.length}</b></div>${l.some(a => a.status === 'cancelled' && +a.price) ? `<div><span>Cancelado, no cuenta en ingresos</span><b>${money(l.filter(a => a.status === 'cancelled').reduce((s, a) => s + +a.price, 0), cur())}</b></div>` : ''}<div><span>No asistieron</span><b>${l.filter(a => a.status === 'no_show').length}</b></div></section>
      ${topS.length ? `<section class="card graf"><p>Servicios más pedidos</p><ul class="bars">${topS.map(([n, c]) => `<li><span>${esc(n)}</span><b>${c}</b><i style="width:${c / mx * 100}%"></i></li>`).join('')}</ul></section>` : ''}<p class="hint out">Marca tus citas como terminadas para que cuenten en los ingresos.</p>`, '', 'est2')
  }),
  perfil: () => screen('Cuenta', `<div class="cta"><button class="card yo-c" data-go="datos" aria-label="Tus datos">${`<span class="av">${miFoto() ? `<img src="${esc(miFoto())}" alt="">` : esc(S.user.email[0].toUpperCase())}</span>`}<b>${esc(S.user.email)}</b>${ico('chevron-right', 20)}</button>
    <h3>Datos de la cuenta</h3><div class="card">${row(PIC.clave, 'Contraseña', '', 'data-a="password"')}${row(PIC.candado, 'Datos y privacidad', '', 'data-go="privacidad"')}</div>
    <h3>Otras configuraciones</h3><p>Solo cambian en este dispositivo</p><div class="card">${navigator.wakeLock ? `<label class="row sw">${PIC.pantalla}<span><b>Pantalla siempre encendida</b></span><input type="checkbox" id="vela" ${cel().despierta ? 'checked' : ''}><i></i></label>` : ''}${row(PIC.idioma, 'Idioma', '', 'data-go="idioma"', idiomaActual())}${row(PIC.actualiza, 'Actualizar la app', '', 'data-a="actualiza"')}</div>
    <button class="suelto" data-a="logout">${PIC.salir}Cerrar sesión</button></div>`, campana()),
  datos() {
    const m = mios(), f = miFoto(), dato = (k, n, mas) => `<label class="dato"><span>${n}</span><input data-mio="${k}" value="${esc(m[k])}" placeholder="Agregar ${n.toLowerCase()}" enterkeyhint="done" ${mas}></label>`
    return screen('Tus datos', `<div class="cta"><div class="mifoto"><label for="yf"><span class="av">${f ? `<img src="${esc(f)}" alt="">` : PIC.persona}</span><span class="round">${ico(m.foto ? 'pencil' : 'plus', m.foto ? 17 : 20)}</span></label><input class="vh" id="yf" type="file" accept="image/*" aria-label="Tu foto"></div>
      <div class="fbs centro">${S.biz ? `<button type="button" data-a="albummio">${PIC.imagen}${nAlbum()}</button>` : ''}<label for="yf">${ico('plus', 19)}Subir mi foto</label></div>
      ${S.biz?.active ? '<button class="btn line ver" data-a="view">Ver mi página</button>' : ''}
      <div class="card">${dato('nombre', 'Nombre', 'autocomplete="given-name" autocapitalize="words" maxlength="40"')}${dato('apellido', 'Apellido', 'autocomplete="family-name" autocapitalize="words" maxlength="40"')}<div class="dato"><span>Correo</span><em>${esc(S.user.email)}</em>${PIC.candado}</div>${dato('telefono', 'Teléfono', 'type="tel" inputmode="tel" autocomplete="tel" maxlength="18"')}
      <label class="dato"><span>Cumpleaños</span><em class="${m.cumple ? '' : 'sin-d'}">${m.cumple ? esc(m.cumple.split('-').reverse().join('/')) : 'DD/MM/AAAA'}</em><input data-mio="cumple" type="date" min="1900-01-01" max="${today()}" value="${esc(m.cumple)}" autocomplete="bday"></label></div></div>`)
  },
  privacidad: () => screen('Datos y privacidad', `<div class="cta texto"><h3>Uso de tus datos</h3><p>Solo tú ves tus clientes y tus citas.</p><p>En tu página pública salen los datos y el contacto de tu negocio, tus servicios, tu horario y tus fotos.</p>
    <button data-a="delaccount">Eliminar cuenta${ico('chevron-right', 19)}</button></div>`),
  idioma: () => screen('Idioma', `<div class="cta texto"><p>Solo cambia en este dispositivo</p>${listaIdiomas()}<p>Las fechas, las horas y los precios también se acomodan a tu país. Lo que tú escribes (nombres, servicios y descripciones) se queda como lo pusiste.</p><p>Tus clientes ven tu página en el idioma de su país, y también pueden cambiarlo.</p></div>`),
  ayuda: () => screen('Ayuda', `<section class="card faq">${[
    ['¿Cómo recibo reservas?', 'Termina los pasos de la guía, activa tu link y compártelo en WhatsApp, Instagram o con el código QR.'],
    ['¿Pueden reservar dos personas a la misma hora?', 'No. En cuanto alguien toma una hora, deja de aparecer para los demás.'],
    ['¿Tengo que guardar a mis clientes a mano?', 'No. Se guardan solos al reservar, y si vuelven con el mismo teléfono no se repiten.'],
    ['¿Cómo funciona la tarjeta de lealtad?', 'En Clientes, entra a Tarjeta de lealtad y elige cuántas visitas y qué premio. Cada cita terminada suma una visita, y cuando alguien la completa te avisamos.'],
    ['¿Cómo cierro un día?', 'En Menú, entra a Días libres y elige las fechas.'],
    ['¿Mis clientes necesitan una cuenta?', 'No. Solo dejan su nombre y teléfono. Con el link de su cita pueden cambiarla o cancelarla.'],
    ['¿Cómo dejo de recibir reservas por un tiempo?', 'En el menú, entra a Compartir mi página y toca Pausar mi página. Tus datos y citas se quedan guardados.']
  ].map(([q, a]) => `<details><summary>${q}${ico('chevron-down', 20)}</summary><p>${a}</p></details>`).join('')}</section>`)
}
const ago = d => { const m = (Date.now() - new Date(d)) / 6e4; return m < 1 ? 'Ahora' : m < 60 ? `${m | 0} min` : m < 1440 ? `${m / 60 | 0} h` : `${m / 1440 | 0} d` }
function results(q) {
  if (q.trim().length < 2) return nada('Busca a un cliente o una cita', 'Escribe su nombre, su teléfono o el servicio.')
  const c = S.clients.filter(x => match(x, q)).slice(0, 20), a = S.appts.filter(x => norm(x.client_name).includes(norm(q)) || norm(x.service_name).includes(norm(q))).slice(-30).reverse()
  return (c.length ? `<section><h3>Clientes</h3>${c.map(clientRow).join('')}</section>` : '') + (a.length ? `<section><h3>Citas</h3><div class="card">${a.map(x => apptRow(x, true)).join('')}</div></section>` : '') || nada('Sin resultados', `Nada coincide con “${q}”.`)
}
// Un punto por día del mes; al tocar la gráfica se lee el valor de ese día
function grafica(v, m, tipo) {
  const max = Math.max(...v), e = 10 ** Math.floor(Math.log10(max || 1)), tope = max ? [1, 2, 4, 5, 10].map(k => k * e).find(k => k >= max) : tipo === 'd' ? 100 : 4, T = Math.max(tope, tipo === 'd' ? 1 : 4), n = v.length
  const X = i => 44 + i / (n - 1) * 268, Y = x => 122 - x / T * 108, f = x => tipo === 'd' ? (x >= 1000 ? `$${+(x / 1000).toFixed(1)}k` : `$${+x.toFixed(1)}`) : +x.toFixed(1)
  const mesHoy = today().slice(0, 7), fin = m === mesHoy ? Math.max(+today().slice(8) - 1, v.findLastIndex(x => x > 0)) : n - 1, corto = baja(fmtDay(m + '-01', { month: 'short' }).replace('.', ''))
  return `<div class="g" data-v="${v.join()}" data-m="${m}" data-t="${tipo}" data-top="${T}"><svg viewBox="0 0 320 146" role="img" aria-label="Por día: ${v.map((x, i) => x ? `${i + 1} de ${corto}, ${f(x)}` : '').filter(Boolean).join('; ') || 'sin movimiento'}">${[T, T / 2, 0].map(k => `<path class="li" d="M44 ${Y(k)}H314"/><text x="36" y="${Y(k) + 4}" text-anchor="end">${f(k)}</text>`).join('')}${[0, 9, 19, n - 1].map((i, k) => `<text x="${X(i)}" y="142" text-anchor="${k === 3 ? 'end' : k ? 'middle' : 'start'}">${i + 1} ${corto}</text>`).join('')}<path class="ln" pathLength="1" d="${v.slice(0, fin + 1).map((x, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(x).toFixed(1)}`).join('')}"/><circle class="pt" r="4" cx="${X(fin)}" cy="${Y(v[fin])}"/></svg><span class="tip" hidden></span></div>`
}
function hoursRows() {
  return [1, 2, 3, 4, 5, 6, 0].map(d => { const h = hoursDraft[d]; return `<div class="hday"><label class="sw"><input type="checkbox" data-hd="${d}" ${h.length ? 'checked' : ''}><i></i><span>${DAYS[d]}</span></label>${h.length ? `<div class="turns">${h.map((t, i) => `<div><input type="time" step="300" data-h="${d}-${i}-0" value="${t[0]}" aria-label="${DAYS[d]}, abre"><span>a</span><input type="time" step="300" data-h="${d}-${i}-1" value="${t[1]}" aria-label="${DAYS[d]}, cierra">${i ? `<button type="button" class="round" data-a="delturn" data-d="${d}" data-i="${i}" aria-label="Quitar turno">${ico('x', 18)}</button>` : h.length < 3 ? `<button type="button" class="round" data-a="addturn" data-d="${d}" aria-label="Agregar otro turno el ${DAYS[d]}">${ico('plus', 18)}</button>` : '<span></span>'}</div>`).join('')}${d === 1 ? '<button type="button" class="txt" data-a="copyday">Copiar a los demás días abiertos</button>' : ''}</div>` : '<p class="mute">Cerrado</p>'}</div>` }).join('')
}
// ---------- Punto exacto del local ----------
const punto = () => S.biz ? (S.biz.lat != null ? S.biz : null) : puntoNuevo
const puntoHtml = () => punto() ? `<div class="punto">${ico('map-pin', 22)}<span><b>Lugar exacto marcado</b><a href="${mapsUrl(punto())}" target="_blank" rel="noopener">Ver en Google Maps</a></span><button type="button" class="round" data-a="mapa" aria-label="Mover el punto">${ico('pencil', 17)}</button></div><button type="button" class="txt" data-a="nopunto">Quitar punto</button>`
  : `<button type="button" class="btn line" data-a="mapa">${ico('map-pin', 20)}Marcar lugar exacto</button><p class="hint">Así tus clientes llegan justo a tu puerta</p>`
const trae = (tag, o) => new Promise((ok, mal) => { const e = Object.assign(document.createElement(tag), o); e.onload = ok; e.onerror = () => { e.remove(); mal(new TypeError('Failed to fetch')) }; document.head.append(e) })
const conMapa = () => window.L ? Promise.resolve() : Promise.all([trae('link', { rel: 'stylesheet', href: 'vendor/leaflet.css' }), trae('script', { src: 'vendor/leaflet.js' })])
async function guardaPunto(p) {
  if (S.biz) await saveBiz(p || { lat: null, lng: null }); else puntoNuevo = p
  const e = $('#punto'); if (e) { e.innerHTML = puntoHtml(); e.closest('form').puesto = true }
}
async function mapaSheet() {
  await conMapa()
  const dir = $('#b-dir')?.value.trim() || '', p = punto()
  const o = alta('mapa', '', 'Tu ubicación', `<div class="find"><input id="m-q" type="search" placeholder="Calle, número, colonia y ciudad" aria-label="Buscar dirección" autocomplete="off" enterkeyhint="search" value="${esc(dir)}"><button type="button" data-m="busca" aria-label="Buscar">${ico('search', 21)}</button></div>
    <div class="mapa-c"><div id="mapa"></div><svg class="pin" viewBox="0 0 36 46" aria-hidden="true"><path d="M18 1C8.600 1 1 8.500 1 17.800 1 30 18 45 18 45s17-15 17-27.200C35 8.500 27.400 1 18 1z"/><circle cx="18" cy="17.500" r="6.500"/></svg><button type="button" class="round" data-m="aqui" aria-label="Usar mi ubicación">${ico('locate', 21)}</button></div>
    <p class="hint">Mueve el mapa hasta que la punta quede en la entrada de tu local</p><button class="btn" type="submit">Usar este punto</button>`)
  const L = window.L, m = o.mapa = L.map($('#mapa', o.el), { zoomControl: false, attributionControl: false, maxZoom: 19 }).setView(p ? [p.lat, p.lng] : [20.6, -100.4], p ? 18 : 5)
  L.control.attribution({ prefix: false, position: 'bottomleft' }).addTo(m)
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>' }).addTo(m)
  m.on('click', e => m.panTo(e.latlng)); $('form', o.el).mapa = m; setTimeout(() => m.invalidateSize({ pan: false }), calm() ? 0 : 540)
  const busca = async callado => {
    const q = $('#m-q', o.el).value.trim(); if (q.length < 4) return callado || toast('Escribe tu dirección')
    try {
      const r = await (await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&accept-language=${L}&q=${encodeURIComponent(q)}`)).json(); if (o.gone) return
      if (r[0]) m.setView([+r[0].lat, +r[0].lon], 17); else toast('No encontramos esa dirección. Busca tu colonia y mueve el mapa.')
    } catch { callado || toast('No se pudo buscar. Mueve el mapa hasta tu local.') }
  }
  $('[data-m=busca]', o.el).onclick = e => { document.activeElement?.blur(); busy(e.currentTarget, () => busca()) }
  $('#m-q', o.el).onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); $('[data-m=busca]', o.el).click() } }
  $('[data-m=aqui]', o.el).onclick = e => busy(e.currentTarget, () => new Promise(ok => {
    if (!navigator.geolocation) { toast('Tu celular no comparte la ubicación'); return ok() }
    navigator.geolocation.getCurrentPosition(g => { if (!o.gone) m.setView([g.coords.latitude, g.coords.longitude], 18); ok() }, () => { toast('Permite la ubicación en tu celular, o mueve el mapa a mano'); ok() }, { enableHighAccuracy: true, timeout: 12000 })
  }))
  if (!p && dir) busca(true)
}
const conQr = () => window.qrcode ? Promise.resolve() : new Promise((ok, mal) => { const e = document.createElement('script'); e.src = 'vendor/qrcode.js'; e.onload = ok; e.onerror = () => { e.remove(); mal(new TypeError('Failed to fetch')) }; document.head.append(e) })
function qr() { const q = window.qrcode(0, 'M'); q.addData(link()); q.make(); return q }
const after = {
  pagina: p => { const e = $('#qr', p); if (e) conQr().then(() => { e.innerHTML = qr().createSvgTag({ cellSize: 5, margin: 0, scalable: true }) }, () => {}) },
  reportes(p) {
    for (const g of $$('.g', p)) {
      const v = g.dataset.v.split(',').map(Number), s = $('svg', g), tip = $('.tip', g), c = $('.pt', g), T = +g.dataset.top
      const lee = e => {
        const q = s.getBoundingClientRect(), i = Math.max(0, Math.min(v.length - 1, Math.round(((e.clientX - q.left) / q.width * 320 - 44) / 268 * (v.length - 1)))), x = 44 + i / (v.length - 1) * 268, y = 122 - v[i] / T * 108
        c.setAttribute('cx', x); c.setAttribute('cy', y); tip.hidden = false; tip.innerHTML = `<b>${g.dataset.t === 'd' ? money(v[i], cur()) : `${v[i]} ${v[i] === 1 ? 'cita' : 'citas'}`}</b> ${fmtDay(`${g.dataset.m}-${String(i + 1).padStart(2, '0')}`, { day: 'numeric', month: 'short' })}`
        tip.style.left = Math.max(22, Math.min(78, x / 3.2)) + '%'; tip.style.top = y / 146 * q.height - 12 + 'px'
      }
      s.onpointerdown = s.onpointermove = lee; s.onpointerleave = () => { tip.hidden = true }
    }
  },
  buscar: p => setTimeout(() => $('#gq', p)?.focus(), 350),
  async notificaciones() { if (!unread()) return; const n = new Date().toISOString(); const { error } = await sb.from('notifications').update({ read_at: n }).is('read_at', null); if (!error) { S.notes.forEach(x => x.read_at ||= n); drawTab(false) } }
}

// ---------- Hojas ----------
// Pantalla que sube: X, título en medio y Guardar cuando ya cambiaste algo
function alta(f, id, title, body, ok = 'Guardar', listo = false) {
  const o = sheet(`<form data-f="${f}" data-id="${id || ''}" class="hoja" novalidate><header><button type="button" class="round" data-x aria-label="Cerrar">${ico('x', 21)}</button><h2>${title}</h2><button class="ok" type="submit" ${listo ? '' : 'hidden'}>${ok}</button></header>${body}</form>`, title)
  o.el.classList.add('alta'); $('[data-x]', o.el).onclick = o.close; return o
}
function tel(id, label, v, z, hint = '') {
  return `<div class="field"><div class="cp tl">${telField(id, v, z).replace('placeholder="Número"', 'placeholder=" "').replace('</select>', '</select>' + ELIGE.replace('@', 'Código de país'))}<label for="${id}">${label}</label></div>${hint ? `<p class="hint">${hint}</p>` : ''}</div>`
}
const nota = (id, v, max, t = 'Nota', mas = 'Agregar nota', lb = 'Solo la ves tú') => `${t ? `<h3>${t}</h3>` : ''}<button type="button" class="btn line izq" data-a="nota" ${v ? 'hidden' : ''}>${PIC.agrega}<span>${mas}</span>${ico('chevron-right', 18)}</button><div class="field" ${v ? '' : 'hidden'}><div class="cp"><textarea id="${id}" name="notes" rows="4" maxlength="${max}" placeholder=" ">${esc(v)}</textarea><label for="${id}">${lb}</label></div></div>`
function apptSheet(id) {
  const a = S.appts.find(x => x.id === id); if (!a) return toast('Esa cita ya no está disponible.')
  const c = S.clients.find(x => x.id === a.client_id), day = fmtDay(dayKey(a.starts_at, tz())), t = time(a.starts_at, tz()), b = (s, n, k = '') => `<button class="btn ${k}" data-a="status" data-id="${a.id}" data-era="${a.status}" data-s="${s}">${n}</button>`
  const nom = a.client_name.split(' ')[0]
  const va = LIVE.includes(a.status), llego = dayKey(a.starts_at, tz()) <= today(), mover = `<button class="btn line" data-a="mover" data-id="${a.id}">Cambiar hora</button>`
  const msg = a.status === 'cancelled' ? [`Hola ${nom}, tu cita de ${a.service_name} del ${baja(day)} a las ${t} quedó cancelada.`, S.biz.active && `Si quieres otra hora, reserva aquí: ${link()}&cita=${a.token}`].filter(Boolean).map(T).join(' ')
    : a.status === 'completed' ? `Hola ${nom}, gracias por tu visita a ${S.biz.name}.` : a.status === 'no_show' ? [`Hola ${nom}, te esperábamos para tu cita de ${a.service_name}.`, S.biz.active && `Si quieres otra hora, reserva aquí: ${link()}`].filter(Boolean).map(T).join(' ')
    : a.status === 'pending' ? `Hola ${nom}, recibimos tu solicitud de ${a.service_name} para el ${baja(day)} a las ${t}.` : [`Hola ${nom}, te recordamos tu cita de ${a.service_name} el ${baja(day)} a las ${t} en ${S.biz.name}.`, `Para cambiarla o cancelarla: ${link()}&cita=${a.token}`, S.biz.lat != null && `Cómo llegar: ${mapsUrl(S.biz)}`].filter(Boolean).map(T).join(' ')
  const fila = (k, v) => `<div><span>${k}</span><b>${v}</b></div>`
  sheet(`<div class="cita-t"><h2>${esc(a.client_name)}</h2>${badge(a.status)}</div><div class="card totales">${fila('Día', day)}${fila('Hora', `${t} a ${time(a.ends_at, tz())}`)}${fila('Servicio', esc(a.service_name))}${fila(a.status === 'cancelled' ? 'No cuenta en tus ingresos' : 'Total', a.status === 'cancelled' ? `<s>${price(a.price, cur())}</s>` : price(a.price, cur()))}</div>${a.notes ? `<p class="quote">${esc(a.notes)}</p>` : ''}
    ${c && gano(c) && ['pending', 'confirmed', 'completed'].includes(a.status) ? `<p class="premio-l">${PIC.regalo}<span>Tiene premio: <b>${esc(premio())}</b></span></p>` : ''}<div class="stack">${c?.phone ? `<div class="duo"><a class="btn line" href="tel:+${digits(c.phone)}">${ico('phone', 19)}Llamar</a><a class="btn line" target="_blank" rel="noopener" href="${esc(wa(c.phone, msg))}">${ico('message-circle', 19)}${a.status === 'confirmed' ? 'Recordar' : a.status === 'cancelled' ? 'Avisarle' : 'WhatsApp'}</a></div>` : ''}
    ${va && new Date(a.ends_at) < Date.now() || a.status === 'confirmed' && llego ? b('completed', 'Marcar como terminada') + `<div class="duo">${b('no_show', 'No asistió', 'line')}${mover}</div>${b('cancelled', 'Cancelar cita', 'line rojo')}` : va ? `${a.status === 'pending' ? b('confirmed', 'Confirmar cita') : ''}<div class="duo">${mover}${a.status === 'pending' ? b('cancelled', 'Rechazar', 'line rojo') : b('cancelled', 'Cancelar cita', 'line rojo')}</div>` : a.status === 'cancelled' ? b('confirmed', 'Volver a agendar', 'line') : b('confirmed', 'Volver a confirmada', 'line')}
    ${c ? `<button class="suelto" data-go="cliente/${c.id}">Ver cliente</button>` : ''}</div>`, 'Detalle de la cita')
}
// La foto elegida para un servicio se ve al momento y se sube al guardar
function ponFoto(f, b) {
  f.lista = b; const u = URL.createObjectURL(b), i = new Image(); i.alt = ''; i.onload = () => { $('.sfoto .sf', f).replaceChildren(i); URL.revokeObjectURL(u) }; i.src = u
  $('[data-a=editserv]', f).hidden = false; $('.ok', f).hidden = false
}
function serviceSheet(id) {
  const s = S.services.find(x => x.id === id) || { duration_min: 60, buffer_min: 0, price: '', active: true }, mins = [15, 20, 30, 40, 45, 60, 75, 90, 105, 120, 150, 180, 240, 300, 360]
  const fila = (n, sel) => `<div class="fs"><b>${n}</b><em class="${/value="0" selected/.test(sel) && n === 'Estado del servicio' ? 'no' : ''}">${sel.match(/ selected>([^<]*)/)?.[1] || ''}</em>${sel.replace('<select', '<select class="vh" tabindex="-1" aria-hidden="true"').replace('@', n)}${ico('chevron-right', 18)}</div>`
  alta('servicio', id, id ? 'Editar servicio' : 'Agregar servicio', `<div class="card est">${fila('Estado del servicio', select('s-v', 'active', [[1, 'Activo'], [0, 'Oculto']], s.active ? 1 : 0))}</div>
    <div class="dos"><label class="card sfoto" for="s-f"><span class="sf">${s.photo ? `<img src="${esc(fotoUrl(s.photo))}" alt="">` : `${PIC.imagen}<b>${ico('plus', 16)}Agregar foto</b>`}</span><input class="vh" id="s-f" name="foto" type="file" accept="image/*" aria-label="Foto del servicio"></label>
    <div class="card nyp"><input id="s-n" name="name" maxlength="60" placeholder="${(EJ[S.biz.category] || EJ.Otro)[2] || 'Nombre'}" aria-label="Nombre" autocapitalize="sentences" autocomplete="off" value="${esc(s.name)}"><div><input id="s-p" name="price" inputmode="decimal" autocomplete="off" placeholder="Precio" aria-label="Precio" value="${s.price === '' ? '' : +s.price}"><small>${cur()}</small></div></div></div>
    <div class="fbs"><button type="button" data-a="albumserv">${PIC.imagen}${nAlbum()}</button><button type="button" data-a="editserv" ${s.photo ? '' : 'hidden'}>${ico('pencil', 17)}Editar foto</button></div>
    ${nota('s-t', s.description, 200, '', 'Agregar descripción', 'Descripción').replace('name="notes"', 'name="description"')}
    <h3>Tiempo</h3><div class="card">${fila('Duración', select('s-d', 'duration_min', [...new Set([...mins, s.duration_min])].sort((a, b) => a - b).map(m => [m, dur(m)]), s.duration_min))}${fila('Descanso después', select('s-b', 'buffer_min', [0, 5, 10, 15, 20, 30, 45, 60].map(m => [m, m ? dur(m) : 'Ninguno']), s.buffer_min))}</div>
    ${id ? `<button type="button" class="btn line rojo" data-a="delservice" data-id="${id}">Eliminar servicio</button>` : ''}`)
}
function clientSheet(id, conNota) {
  const c = S.clients.find(x => x.id === id) || {}, [n = '', ...ape] = (c.name || '').split(' ')
  const o = alta('cliente', id, id ? 'Información de contacto' : 'Crear cliente', `<div class="card cc">${field('c-n', 'Nombre', `<input id="c-n" name="name" maxlength="40" autocomplete="off" autocapitalize="words" value="${esc(n)}">`)}${field('c-a', 'Apellido', `<input id="c-a" name="ape" maxlength="39" autocomplete="off" autocapitalize="words" value="${esc(ape.join(' '))}">`)}${tel('c-t', 'Teléfono', c.phone, tz())}${field('c-e', 'Correo', `<input id="c-e" name="email" type="email" inputmode="email" autocomplete="off" maxlength="120" value="${esc(c.email)}">`)}</div>${nota('c-o', c.notes, 500)}`)
  if (conNota) acts.nota({}, $('[data-a=nota]', o.el))
}
// Cierra lo que flota y luego abre otra hoja
const sinHojas = f => { closeSheets(); sinCapas(f) }
// Lo que hay que saber de una hora antes de agendar: el dueño puede encajar citas fuera de su horario, pero se le avisa
const hm = h => +h.slice(0, 2) * 60 + +h.slice(3, 5), hora24 = m => `${String(m / 60 | 0).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
const abiertas = k => S.off.some(o => k >= o.start_date && k <= o.end_date) ? [] : S.hours.filter(h => h.weekday === weekday(k))
const chocan = (k, m, largo, salta) => S.appts.find(a => a.id !== salta && [...LIVE, 'completed'].includes(a.status) && dayKey(a.starts_at, tz()) === k && m < min(a.starts_at) + (new Date(a.blocked_until) - new Date(a.starts_at)) / 6e4 && m + largo > min(a.starts_at))
const yaPaso = (k, m) => k < today() || k === today() && m < min(Date.now())
function primeraLibre(k, dura, largo) {
  // En automático se avanza lo que dura el servicio, o hasta que termina la cita que estorba (igual que free_slots en la base)
  for (const h of abiertas(k)) for (let m = hm(h.opens); m + dura <= hm(h.closes);) {
    const c = chocan(k, m, largo); if (!yaPaso(k, m) && !c) return hora24(m)
    m = S.biz.slot_step ? m + S.biz.slot_step : c ? Math.max(m + 5, Math.ceil((min(c.starts_at) + (new Date(c.blocked_until) - new Date(c.starts_at)) / 6e4) / 5) * 5) : m + largo
  }
  return ''
}
function avisoHora(k, t, dura, largo, salta) {
  if (!k || !t) return ''
  const m = hm(t), l = abiertas(k)
  return chocan(k, m, largo, salta) ? 'Esa hora ya está ocupada.' : yaPaso(k, m) ? 'Esa hora ya pasó.' : !l.length ? 'Ese día no abres.' : l.some(h => m >= hm(h.opens) && m + dura <= hm(h.closes)) ? '' : 'Queda fuera de tu horario.'
}
function revisaHora(f, pone) {
  const e = f.elements, a = f.dataset.f === 'mover' && S.appts.find(x => x.id === f.dataset.id), s = S.services.find(x => x.id === e.service?.value)
  const dura = a ? (new Date(a.ends_at) - new Date(a.starts_at)) / 6e4 : s?.duration_min || 30, largo = a ? (new Date(a.blocked_until) - new Date(a.starts_at)) / 6e4 : dura + (s?.buffer_min || 0)
  if (pone && !f.tocada) e.time.value = primeraLibre(e.date.value, dura, largo) || e.time.value
  const t = avisoHora(e.date.value, e.time.value, dura, largo, a?.id), h = $('.av-h', f); h.textContent = t; h.hidden = !t
}
const diaHora = (k, t) => `<div class="duo">${field('n-d', 'Día', `<input id="n-d" name="date" type="date" value="${k}">`)}${field('n-h', 'Hora', `<input id="n-h" name="time" type="time" step="300" value="${t}">`)}</div><p class="hint av-h" role="status" hidden></p>`
function moverSheet(id) {
  const a = S.appts.find(x => x.id === id); if (!a) return
  const o = alta('mover', id, 'Cambiar hora', `<p class="intro">${esc(a.client_name)} · ${esc(a.service_name)}</p><div class="card cc">${diaHora(dayKey(a.starts_at, tz()), hora24(min(a.starts_at)))}</div>`)
  $('form', o.el).tocada = true
}
function bookSheet(clientId) {
  const o =   alta('cita', '', 'Nueva cita', `<div class="card cc">${field('n-c', 'Cliente', select('n-c', 'client', [['', 'Cliente nuevo'], ...[...S.clients].sort((a, b) => a.name.localeCompare(b.name)).map(c => [c.id, esc(c.name)])], clientId || ''))}
    <div id="n-new" ${clientId ? 'hidden' : ''}>${field('n-n', 'Nombre', '<input id="n-n" name="name" maxlength="80" autocomplete="off" autocapitalize="words">')}${tel('n-t', 'Teléfono (opcional)', '', tz())}</div></div>
    <h3>Servicio y hora</h3><div class="card cc">${field('n-s', 'Servicio', select('n-s', 'service', S.services.map(s => [s.id, `${esc(s.name)} · ${dur(s.duration_min)}`])))}
    ${diaHora(S.day < today() ? today() : S.day, '10:00')}</div>${nota('n-o', '', 500)}`, 'Agendar', true)
  revisaHora($('form', o.el), true)
}
function liveSheet() {
  sheet(`<div class="yay"><svg viewBox="0 0 80 80" aria-hidden="true"><linearGradient id="dg" x1="0" x2="1" y1="0" y2=".6"><stop stop-color="#2B90FF"/><stop offset="1" stop-color="#8B4DFF"/></linearGradient><circle cx="40" cy="40" r="38"/><path d="M24 41.500 35.500 53 57 30"/></svg><h2>Tu link ya está activo</h2><p>Compártelo donde te encuentran tus clientes</p><p class="url">${esc(link().replace(/^https?:\/\//, ''))}</p></div><div class="stack"><button class="btn" data-a="share">Compartir mi página</button><button class="btn line" data-a="copy">Copiar link</button><button class="suelto" data-go="inicio">Ver mi página</button></div>`, 'Link activo'); confeti()
}

// ---------- Acciones ----------
function center(smooth) { const st = $('.strip'); if (!st) return; const b = $('[aria-pressed=true]', st); if (b) st.scrollTo({ left: b.offsetLeft - st.clientWidth / 2 + b.offsetWidth / 2, behavior: smooth && !calm() ? 'smooth' : 'auto' }) }
function setDay(k) { const x = Math.sign(k.localeCompare(S.day)); S.day = k; drawTab(false); center(true); if (x && !calm()) $('#dia')?.animate([{ opacity: 0, transform: `translateX(${x * 46}px)` }, { opacity: 1, transform: 'none' }], { duration: 480, easing: SUAVE }) }
async function saveBiz(v) { S.biz = await ask(sb.from('businesses').update(v).eq('id', S.biz.id).select().single()) }
const acts = {
  back, today: () => setDay(today()), day: d => setDay(d.k),
  appt: d => apptSheet(d.id), note: d => d.id && apptSheet(d.id),
  vista(d) { S.vista = d.v; S.verN = 5; drawTab(false) },
  mascitas() { S.verN += 10; drawTab(false) },
  mover: d => sinHojas(() => moverSheet(d.id)),
  newappt(d) { S.services.length ? bookSheet(d.client) : go('agendar') },
  editservice: d => serviceSheet(d.id), editclient: d => clientSheet(d.id, d.nota),
  nota(d, b) { b.hidden = true; const f = b.nextElementSibling; f.hidden = false; $('textarea', f).focus() },
  orden: (d, b) => pop(b, Object.keys(ORDEN).map(k => ({ n: ORDEN[k], si: S.ord === k, ir() { S.ord = k; $('#clist').innerHTML = clientList() } }))),
  elige(d, b) {
    const s = b.previousElementSibling
    pop(b, [...s.options].filter(o => !o.hidden).map(o => ({ n: esc(o.textContent), si: o.selected, ir() { s.value = o.value; const em = $('em', b.parentNode); if (em) { em.textContent = o.textContent; em.className = o.value === '0' && s.name === 'active' ? 'no' : '' } s.dispatchEvent(new Event('input', { bubbles: true })); s.dispatchEvent(new Event('change', { bubbles: true })) } })))
  },
  mes: (d, b) => { const h = today().slice(0, 7), l = [...Array(6)].map((_, i) => new Date(Date.UTC(+h.slice(0, 4), +h.slice(5) - 1 - i, 1)).toISOString().slice(0, 7)); pop(b, l.map(m => ({ n: fmtDay(m + '-01', { month: 'long', year: 'numeric' }), si: S.mes === m, ir() { S.mes = m; drawPanel(true) } }))) },
  masclient: (d, b) => pop(b, [{ n: 'Editar cliente', ic: 'pencil', ir: () => clientSheet(d.id) }, ...(leal() && S.clients.find(c => c.id === d.id)?.stamps ? [{ n: 'Quitar una visita', ic: 'x', ir: () => busy(null, () => acts.quitasello(d)) }] : []), { n: 'Eliminar cliente', ic: 'trash-2', rojo: true, ir: () => acts.delclient(d) }]),
  mapa: mapaSheet, nopunto: async () => { if (await confirmSheet('¿Quitar el punto?', 'Tus clientes verán el mapa según la dirección que escribiste.', 'Quitar', true, 'Cancelar')) await guardaPunto(null) },
  idea(d, b) { const f = b.closest('form'); f.elements.gift.value = b.textContent; lealMira(f) },
  async sello(d) { const c = S.clients.find(x => x.id === d.id); if (c && await ponSellos(c, { stamps: c.stamps + 1 })) toast('Visita agregada') },
  async quitasello(d) { const c = S.clients.find(x => x.id === d.id); if (c?.stamps && await ponSellos(c, { stamps: c.stamps - 1 })) toast('Visita quitada') },
  async premio(d) {
    const c = S.clients.find(x => x.id === d.id); if (!c || !gano(c) || !await confirmSheet('¿Entregar el premio?', `${c.name.split(' ')[0]} recibe: ${premio()}. Su tarjeta empieza otra vez.`, 'Entregar', false, 'Cancelar')) return
    if (await ponSellos(c, { stamps: c.stamps - S.biz.loyalty_visits, rewards: c.rewards + 1 })) toast('Premio entregado')
  },
  cajon, copy: () => copy(link()), view: () => open(link(), '_blank', 'noopener'),
  share: () => navigator.share ? navigator.share({ title: S.biz.name, text: T(`Reserva tu cita en ${S.biz.name}`), url: link() }).catch(() => {}) : copy(link()),
  giro(d) {
    if (S.biz) return go('negocio')
    if (logoGiro && logoGiro !== d.g) logoNuevo = logoGiro = null
    S.user.user_metadata = { ...mios(), giro: d.g }; drawTab(false); go('negocio')
    guardaMios({ giro: d.g }).catch(() => {}) // si no hay señal, el giro también se guarda con el negocio
  },
  async sigue(d) {
    if (!steps().find(s => s.k === d.k).ok) await guardaMios({ saltos: [...(mios().saltos || []), d.k] })
    avanza()
  },
  async activate() {
    const falta = steps().find(s => s.req && !s.ok); if (falta) { toast(`Falta un paso: ${falta.t.toLowerCase()}`); return go(falta.go) }
    if (S.biz.active) return go('pagina')
    await saveBiz({ active: true }); go('inicio'); setTimeout(liveSheet, calm() ? 60 : 420)
  },
  async pause() { if (await confirmSheet('¿Pausar tu página?', 'Nadie podrá reservar hasta que la actives otra vez. Tus citas se quedan.', 'Pausar')) { await saveBiz({ active: false }); go('reservas'); drawTab(false); toast('Tu página está en pausa') } },
  async dlqr() { await conQr(); const u = qr().createDataURL(16, 64), a = document.createElement('a'); a.href = u; a.download = `qr-${S.biz.slug}.gif`; a.click() },
  async usedesign(d) {
    if (!S.biz) { toast('Primero ponle nombre a tu negocio'); return go('negocio') }
    await saveBiz({ design: d.id }); toast(`Tu página ahora usa ${DESIGNS.find(x => x.id === d.id).name}`); if (S.biz.active) { drawTab(false); go('inicio') } else avanza()
  },
  async status(d) {
    if (d.s === 'cancelled' && !await confirmSheet('¿Cancelar esta cita?', 'La hora quedará libre. Avísale a tu cliente por WhatsApp o llamada.', 'Sí, cancelar')) return
    // Solo si sigue como se veía: si el cliente la canceló mientras tanto, no se revive
    const [r] = await ask(sb.from('appointments').update({ status: d.s }).eq('id', d.id).eq('status', d.era).select())
    if (!r) { await load(); closeSheets(); draw(); if (S.appts.some(a => a.id === d.id)) apptSheet(d.id); return toast('Esta cita ya había cambiado. Así está ahora.') }
    const antes = S.appts.find(a => a.id === r.id)?.stamped; S.appts = S.appts.map(a => a.id === r.id ? r : a)
    if (antes !== r.stamped) await load()
    const c = r.stamped && S.clients.find(x => x.id === r.client_id)
    closeSheets(); draw(); if (d.s === 'cancelled' && S.clients.find(x => x.id === r.client_id)?.phone) apptSheet(r.id)
    toast(c && leal() ? gano(c) ? `${c.name.split(' ')[0]} ya ganó: ${premio()}` : `Terminada. Lleva ${c.stamps} de ${nVis(S.biz.loyalty_visits)}` : `Cita: ${baja(T(STATUS[d.s]))}`)
  },
  async delservice(d) { if (!await confirmSheet('¿Eliminar este servicio?', 'Las citas que ya tienes no se borran.', 'Eliminar')) return; const f = S.services.find(s => s.id === d.id)?.photo; await ask(sb.from('services').delete().eq('id', d.id)); if (f) sb.storage.from('fotos').remove(conChicas([f])); await load(); closeSheets(); drawPanel(true); drawTab(false) },
  async delclient(d) { if (!await confirmSheet('¿Eliminar este cliente?', 'Se borran sus datos de contacto y notas. Sus citas siguen en tu agenda.', 'Eliminar')) return; await ask(sb.from('clients').delete().eq('id', d.id)); await load(); go('clientes'); drawTab(false) },
  async deloff(d) { await ask(sb.from('time_off').delete().eq('id', d.id)); await load(); drawPanel(true) },
  async cover(d) { await saveBiz({ photos: [d.p, ...S.biz.photos.filter(p => p !== d.p)] }); drawPanel(true) },
  album: () => eligeFoto(async b => { const p = await subirFoto(b); if (!p) throw new TypeError('Failed to fetch'); await saveBiz({ photos: [...(S.biz.photos || []), p].slice(0, MAXF) }); drawPanel(true); drawTab(false); toast('Foto guardada') }),
  editfoto: d => retoca(fotoEntera(d.p), async b => { const p = await subirFoto(b); if (!p) throw new TypeError('Failed to fetch'); await saveBiz({ photos: S.biz.photos.map(x => x === d.p ? p : x) }); drawPanel(true); drawTab(false); toast('Foto guardada'); sb.storage.from('fotos').remove(conChicas([d.p])) }),
  albumserv: async (d, b) => { const f = b.form; await eligeFoto(x => ponFoto(f, x)) },
  editserv: async (d, b) => { const f = b.form, s = S.services.find(s => s.id === f.dataset.id); await retoca(f.lista || f.elements.foto.files[0] || fotoEntera(s.photo), x => ponFoto(f, x)) },
  async delfoto(d) { if (!await confirmSheet('¿Quitar esta foto?', 'Dejará de verse en tu página.', 'Quitar')) return; await saveBiz({ photos: S.biz.photos.filter(p => p !== d.p) }); drawPanel(true); await sb.storage.from('fotos').remove(conChicas([d.p])) },
  albumlogo: () => { const g = giroElegido(); return eligeFoto((b, u) => ponLogo(b, typeof u === 'string' ? g : null), g, true) },
  albummio: () => eligeFoto(b => ponMia(b), S.biz.category, true),
  async nologo() { if (S.biz) await saveBiz({ logo: null }); logoNuevo = null; $('.logoform').innerHTML = logoHtml(); drawTab(false) },
  addturn(d) {
    const h = hoursDraft[d.d]
    if (h.length === 1 && h[0][0] < '14:00' && h[0][1] > '16:00') { h.splice(0, 1, [h[0][0], '14:00'], ['16:00', h[0][1]]); $('#hrs').innerHTML = hoursRows(); return }
    const last = +h.at(-1)[1].split(':')[0]; if (last > 21) return toast('Ya no cabe otro turno ese día.'); const p = n => String(n).padStart(2, '0'); h.push([`${p(last + 1)}:00`, `${p(Math.min(23, last + 4))}:00`]); $('#hrs').innerHTML = hoursRows() },
  delturn(d) { hoursDraft[d.d].splice(d.i, 1); $('#hrs').innerHTML = hoursRows() },
  copyday() { hoursDraft.forEach((h, i) => { if (h.length && i !== 1) hoursDraft[i] = hoursDraft[1].map(t => [...t]) }); $('#hrs').innerHTML = hoursRows(); toast('Horario copiado') },
  password() { sheet(`<h2>Cambiar contraseña</h2><form data-f="password" novalidate><input class="vh" type="text" autocomplete="username" value="${esc(S.user.email)}" tabindex="-1" aria-hidden="true" readonly>${field('p-n', 'Contraseña nueva', '<input id="p-n" name="password" type="password" autocomplete="new-password" maxlength="72">', 'Mínimo 8 caracteres.')}${field('p-r', 'Escríbela otra vez', '<input id="p-r" name="repeat" type="password" autocomplete="new-password" maxlength="72">')}<button class="btn" type="submit">Guardar contraseña</button></form>`, 'Cambiar contraseña') },
  async actualiza() {
    if (!navigator.onLine) return toast('Necesitas internet para actualizar')
    const r = await navigator.serviceWorker?.getRegistration(); if (!r) return location.reload()
    await r.update(); const n = r.installing || r.waiting; if (!n) return toast('Ya tienes la última versión')
    toast('Actualizando…'); await new Promise(ok => { n.onstatechange = () => /activated|redundant/.test(n.state) && ok(); if (n.state === 'activated') ok() }); location.reload()
  },
  async logout() { closeSheets(); if (await confirmSheet('¿Cerrar sesión?', 'Tendrás que escribir tu correo y tu contraseña para volver a entrar. Tus citas y tus clientes se quedan guardados.', 'Cerrar sesión', true, 'Cancelar')) await sb.auth.signOut({ scope: 'local' }) },
  async delaccount() { if (await confirmSheet('¿Eliminar tu cuenta?', 'Se borran para siempre tu negocio, tus clientes y todas tus citas. No se puede deshacer.', 'Eliminar todo')) { localStorage.removeItem('luxbel-mio'); const todas = [...(S.biz?.photos || []), ...S.services.map(s => s.photo), mios().foto].filter(Boolean); if (todas.length) await sb.storage.from('fotos').remove(conChicas(todas)); await ask(sb.rpc('delete_my_account')); await sb.auth.signOut({ scope: 'local' }) } }
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a],[data-go],[data-tab]'); if (!b || b.disabled || !S.user) return
  const d = b.dataset
  if (d.tab === 'menu' && abierta()) return cajon()
  if (d.tab) return lastTab === d.tab && route().name === d.tab ? scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' }) : go(d.tab)
  if (d.go) return go(d.go)
  busy(acts[d.a].constructor.name === 'AsyncFunction' ? b : null, () => acts[d.a](d, b))
})
const fail = (f, name, msg) => { const i = f.elements[name]; toast(msg); i.setAttribute('aria-invalid', 'true'); i.focus(); i.addEventListener('input', () => i.removeAttribute('aria-invalid'), { once: true }) }
const val = (f, n) => f.elements[n].value.trim() || null
const forms = {
  async password(f) {
    const p = f.elements.password.value
    if (p.length < 8) return fail(f, 'password', 'La contraseña necesita al menos 8 caracteres.')
    if (p !== f.elements.repeat.value) return fail(f, 'repeat', 'Las contraseñas no son iguales.')
    await ask(sb.auth.updateUser({ password: p })); closeSheets(); toast('Contraseña cambiada')
  },
  async negocio(f) {
    const v = { name: val(f, 'name'), category: val(f, 'category'), description: val(f, 'description'), phone: readTel(f) || null, address: val(f, 'address'), instagram: (val(f, 'instagram') || '').replace(/^.*instagram\.com\//i, '').replace(/[/?].*$/, '').replace(/^@/, '') || null, currency: val(f, 'currency'), timezone: val(f, 'timezone') }
    if ((v.name || '').length < 2) return fail(f, 'name', 'Escribe el nombre de tu negocio.')
    if (!v.category) return fail(f, 'category', 'Elige tu tipo de negocio.')
    if (v.phone && malTel(v.phone)) return fail(f, 'phone', malTel(v.phone))
    if (v.instagram && !/^[A-Za-z0-9._]{1,30}$/.test(v.instagram)) return fail(f, 'instagram', 'Escribe solo tu usuario de Instagram.')
    const g = DESIGNS.find(d => d.id === S.biz?.design)?.g, otro = g && GIROS.includes(v.category) && g !== v.category
    if (otro) v.design = designFor(v.category) // cambió de giro: su diseño y sus fotos de muestra ya no le quedan
    const movio = S.biz?.lat != null && (S.biz.address || '') !== (v.address || '') && !f.puesto
    const pon = async () => {
      if (!linkFijo()) v.slug = linkDe(v.name, v.category)
      if (S.biz) return saveBiz(v)
      const { data, error } = await sb.from('businesses').insert({ ...v, ...puntoNuevo, logo: logoNuevo }).select().single()
      if (error && /owner_id/.test(error.message)) { await load(); await saveBiz({ ...v, ...puntoNuevo, ...(logoNuevo ? { logo: logoNuevo } : {}) }) } else if (error) throw error; else S.biz = data
      logoNuevo = puntoNuevo = null
      live()
    }
    // Si esa clave ya la tiene otro negocio, se hace otra
    for (let n = 1; ; n++) try { await pon(); break } catch (e) { if (n > 4 || !/businesses_slug_key/.test(e.message)) throw e; claveNueva = clave(); if (S.biz) S.biz.slug = '' }
    claveNueva = null
    leave(otro ? `Tu página ahora usa un diseño de ${v.category}` : movio ? 'Guardado. Cambiaste la dirección: revisa también el punto en el mapa' : 'Datos guardados')
  },
  async servicio(f) {
    const p = Number((f.elements.price.value || '0').replace(',', '.')), v = { name: val(f, 'name'), description: val(f, 'description'), price: p, duration_min: +f.elements.duration_min.value, buffer_min: +f.elements.buffer_min.value, active: f.elements.active.value === '1' }
    if ((v.name || '').length < 2) return fail(f, 'name', 'Escribe el nombre del servicio.')
    if (!(p >= 0 && p < 1e9)) return fail(f, 'price', 'El precio debe ser un número.')
    const nueva = f.lista || f.elements.foto.files[0], vieja = S.services.find(s => s.id === f.dataset.id)?.photo
    if (nueva) { v.photo = await subirFoto(nueva); if (!v.photo) return fail(f, 'foto', 'No se pudo abrir esa foto. Prueba con JPG o PNG.') }
    await ask(f.dataset.id ? sb.from('services').update(v).eq('id', f.dataset.id) : sb.from('services').insert({ ...v, business_id: S.biz.id }))
    if (nueva && vieja) sb.storage.from('fotos').remove(conChicas([vieja]))
    await load(); closeSheets(); drawPanel(true); drawTab(false); toast('Servicio guardado')
  },
  async horario() {
    const l = hoursDraft.flatMap((h, d) => h.map(([opens, closes]) => ({ weekday: d, opens, closes })))
    if (!l.length) return toast('Abre al menos un día.')
    const bad = l.find(h => !h.opens || !h.closes || h.closes <= h.opens); if (bad) return toast(`${DAYS[bad.weekday]}: la hora de cierre debe ser después de la de apertura.`)
    await ask(sb.rpc('save_hours', { p_hours: l })); await load(); leave('Horario guardado')
  },
  async libre(f) {
    const a = val(f, 'a'), b = val(f, 'b') || a; if (!a || b < a) return fail(f, 'b', 'La fecha final debe ser igual o después de la inicial.')
    const n = S.appts.filter(x => ['pending', 'confirmed'].includes(x.status) && new Date(x.ends_at) > Date.now() && dayKey(x.starts_at, tz()) >= a && dayKey(x.starts_at, tz()) <= b).length
    if (n && !await confirmSheet(n === 1 ? 'Ya tienes una cita en esas fechas' : `Ya tienes ${n} citas en esas fechas`, 'Bloquear los días no las cancela. Cámbialas o cancélalas desde tu agenda y avísales a tus clientes.', 'Bloquear de todos modos', false)) return
    await ask(sb.from('time_off').insert({ business_id: S.biz.id, start_date: a, end_date: b, reason: val(f, 'reason') })); await load(); drawPanel(true); toast('Días bloqueados')
  },
  async mapa(f) {
    const m = f.mapa; if (m.getZoom() < 16) return toast('Acércate más, hasta ver tu calle')
    const c = m.getCenter().wrap(); await guardaPunto({ lat: +c.lat.toFixed(6), lng: +c.lng.toFixed(6) }); closeSheets(); toast('Ubicación marcada')
  },
  edita: f => f.listo(), album() {},
  async lealtad(f) {
    const e = f.elements, d = e.tipo.value === 'd', gift = val(f, 'gift')
    if (!d && !gift) return fail(f, 'gift', 'Escribe qué le vas a regalar.')
    await saveBiz({ loyalty_on: e.on.checked, loyalty_visits: +e.visitas.value, loyalty_pct: d ? +e.pct.value : null, loyalty_gift: gift })
    drawTab(false); back(); toast(e.on.checked ? 'Tarjeta activada' : 'Tarjeta guardada, sin activar')
  },
  async reglas(f) {
    const v = { auto_confirm: f.elements.auto.value === '1', policy: val(f, 'policy'), rules_done: true }; for (const k of ['min_notice_hours', 'max_days_ahead', 'slot_step', 'cancel_hours']) v[k] = +f.elements[k].value
    await saveBiz(v); leave('Reglas guardadas')
  },
  async cliente(f) {
    const v = { name: [val(f, 'name'), val(f, 'ape')].filter(Boolean).join(' '), phone: readTel(f) || null, email: val(f, 'email'), notes: val(f, 'notes') }
    if ((v.name || '').length < 2) return fail(f, 'name', 'Escribe el nombre.')
    if (v.phone && malTel(v.phone)) return fail(f, 'phone', malTel(v.phone))
    await ask(f.dataset.id ? sb.from('clients').update(v).eq('id', f.dataset.id) : sb.from('clients').insert({ ...v, business_id: S.biz?.id || null })); await load(); closeSheets(); draw(); toast('Cliente guardado')
  },
  async mover(f) {
    if (!val(f, 'date') || !val(f, 'time')) return toast('Elige día y hora.')
    const id = f.dataset.id, day = val(f, 'date')
    await ask(sb.rpc('move_appointment', { p_id: id, p_date: day, p_time: val(f, 'time') }))
    await load(); closeSheets(); if (route().name === 'reservas') setDay(day); else draw(); toast('Hora cambiada. Avísale a tu cliente'); apptSheet(id)
  },
  async cita(f) {
    const c = val(f, 'client'); if (!c && (val(f, 'name') || '').length < 2) return fail(f, 'name', 'Escribe el nombre del cliente.')
    if (!val(f, 'date') || !val(f, 'time')) return toast('Elige día y hora.')
    const day = val(f, 'date'), hora = val(f, 'time').slice(0, 5), tel = c ? '' : readTel(f), id = f.clave ||= uid() // la misma en cada intento: si el primero sí llegó, no se hace otra
    if (tel && malTel(tel)) return fail(f, 'phone', malTel(tel))
    await ask(sb.rpc('owner_book', { p_id: id, p_service: val(f, 'service'), p_date: day, p_time: val(f, 'time'), p_client: c, p_name: val(f, 'name'), p_phone: tel || null, p_notes: val(f, 'notes') }))
    await load(); closeSheets(); const q = S.appts.find(a => a.id === id)
    if (q && (dayKey(q.starts_at, tz()) !== day || new Intl.DateTimeFormat('en-GB', { timeZone: tz(), hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date(q.starts_at)) !== hora)) { draw(); apptSheet(id); return toast('Tu primer intento sí se guardó. Revisa la hora.') }
     if (route().name === 'reservas') setDay(day); else draw(); toast('Cita agendada')
  }
}
function leave(msg) { toast(msg); if (S.biz.active) { drawTab(false); back() } else avanza() }
document.addEventListener('submit', e => { const f = e.target, k = f.dataset.f; if (!k) return; e.preventDefault(); busy($('[type=submit]', f), () => forms[k](f), document.activeElement?.blur()) })

document.addEventListener('input', e => {
  const t = e.target, ok = t.form && $('.hoja .ok[hidden]', t.form.parentNode); if (ok) ok.hidden = false
  if (t.form?.dataset.f === 'lealtad') lealMira(t.form)
  if (t.id === 'cq') { S.q = t.value; $('#clist').innerHTML = clientList() }
  else if (t.id === 'gq') $('#res').innerHTML = results(t.value)
  else if (t.id === 'b-cat') {
    $('#tira').innerHTML = tira(t.value)
    if (logoGiro && logoGiro !== t.value) { logoNuevo = logoGiro = null; $('.logoform').innerHTML = logoHtml() } // era foto de otro giro
  }
  else if (t.id === 'b-name' && !linkFijo()) $('#b-link').innerHTML = verLink(linkDe(t.value || 'tu negocio', t.form.elements.category.value))
  else if (t.dataset.h) { const [d, i, j] = t.dataset.h.split('-'); hoursDraft[d][i][j] = t.value }
})
// ---------- Lo que es de este celular ----------
const CEL = 'luxbel-celular', cel = () => lee(CEL) || {}; let vela
async function despierta() {
  if (!cel().despierta || !S.user) { vela?.release().catch(() => {}); vela = null; return }
  if (document.hidden || (vela && !vela.released)) return
  try { vela = await navigator.wakeLock.request('screen') } catch {} // con poca batería el celular puede negarlo
}
for (const n of ['visibilitychange', 'click']) document.addEventListener(n, despierta)

async function mio(t) {
  const k = t.dataset.mio, v = t.value.trim(), n = digits(v)
  if (k === 'telefono' && v && (n.length < 8 || n.length > 15)) return toast('Revisa el número: le faltan o le sobran dígitos')
  if (k === 'cumple' && v && (v > t.max || v < t.min)) { t.value = mios().cumple || ''; return toast('Revisa la fecha') }
  await guardaMios({ [k]: v || null }); toast('Guardado')
  if (k === 'cumple') { const e = t.previousElementSibling; e.textContent = v ? v.split('-').reverse().join('/') : 'DD/MM/AAAA'; e.classList.toggle('sin-d', !v) }
}
document.addEventListener('click', e => {
  const b = e.target.closest('#tira [data-foto]'); if (!b) return
  const g = giroElegido(); busy(b, async () => { const m = await conAlbum(); await retoca(m.grande(b.dataset.foto), x => ponLogo(x, g), true) })
})
document.addEventListener('change', e => {
  const t = e.target
  if (t.id === 'vela') { try { localStorage.setItem(CEL, JSON.stringify({ ...cel(), despierta: t.checked })) } catch {} return despierta() }
  if (t.dataset.mio) return busy(null, () => mio(t))
  if (t.id === 'yf' && t.files[0]) { const a = t.files[0]; t.value = ''; return busy(null, () => retoca(a, b => ponMia(b), true)) }
  if (t.id === 's-f' && t.files[0]) ponFoto(t.form, t.files[0])
  else if (t.dataset.hd) { hoursDraft[t.dataset.hd] = t.checked ? [['09:00', '18:00']] : []; $('#hrs').innerHTML = hoursRows(); $(`[data-hd="${t.dataset.hd}"]`).focus({ preventScroll: true }) }
  else if (t.id === 'r-s') t.closest('.field').querySelector('.hint').innerHTML = horasEj(+t.value)
  else if (t.id === 'n-c') $('#n-new').hidden = !!t.value
  else if (['n-s', 'n-d', 'n-h'].includes(t.id)) { if (t.id === 'n-h') t.form.tocada = true; revisaHora(t.form, true) }
  else if (t.id === 'o-a') { const b = $('#o-b'); b.min = t.value; if (b.value < t.value) b.value = t.value }
  else if (t.id === 'fts' && t.files.length) busy($('label[for=fts]'), async () => {
    const add = []; let bad = 0
    for (const f of [...t.files].slice(0, 8 - S.biz.photos.length)) {
      const p = await subirFoto(f); if (p) add.push(p); else bad++
    }
    if (add.length) await saveBiz({ photos: [...S.biz.photos, ...add] })
    drawPanel(true); toast(bad ? 'Algunas fotos no se pudieron abrir. Prueba con JPG o PNG.' : 'Fotos guardadas')
  })
  else if (t.id === 'lg' && t.files[0]) { const a = t.files[0]; t.value = ''; busy(null, () => retoca(a, b => ponLogo(b), true)) }
})

// ---------- Arranque ----------
let entering = null, viejo = false, otra, pausa = 4000, fallas = 0
const aviso = window.aviso || (() => {})
function conSenal() { clearTimeout(otra); pausa = 4000; fallas = 0; aviso() }
const tarda = window.tarda || (() => () => {})
// Sin señal nunca se cierra la sesión ni se queda en blanco: avisa y vuelve a intentar solo
function sinRed() {
  // Con internet, una falla suelta no se avisa: se reintenta callado. Solo se habla de señal si el celular dice que no tiene
  const off = !navigator.onLine
  if (++fallas < 2 && !off) { clearTimeout(otra); otra = setTimeout(reconecta, 1500); return }
  aviso(off ? (viejo ? 'Sin señal. Ves lo último que se guardó.' : 'Sin señal. Seguimos intentando…') : viejo ? 'No se pudo actualizar. Ves lo último que se guardó.' : 'No pudimos conectar. Seguimos intentando…', 'Reintentar', () => { pausa = 4000; aviso('Conectando…'); reconecta() })
  clearTimeout(otra); otra = setTimeout(reconecta, pausa); pausa = Math.min(pausa * 1.6, 30000)
}
async function reconecta() {
  clearTimeout(otra); if (recu || entering || (S.user && !viejo)) return
  const { data } = await sb.auth.getSession()
  if (data?.session) enter(data.session); else if (lee(SESION)) sinRed(); else sale()
}
addEventListener('online', reconecta)
async function enter(session) {
  const id = session.user.id
  if (entering === id || (S.user?.id === id && !viejo)) return
  entering = id; const lento = tarda(9, () => aviso(viejo ? 'Actualizando tu agenda…' : 'Cargando…'))
  if (!viejo && !$('.esq') && !$('.boot')) {
    // Del acceso a la app: el color se aclara a blanco
    if ($('.auth') && !calm()) { const v = document.createElement('div'); v.className = 'blanco'; app.append(v); await v.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease-out' }).finished }
    barra('#ffffff'); app.innerHTML = '<div class="boot"></div>'; bolitas($('.boot'))
  }
  try {
    S.user = session.user; const antes = datos(); await load()
    if (!$('.shell')) { stopAuth(); shell() } else if (antes !== datos()) draw()
    if (S.biz && route().name === 'giro') go(casa()) // la copia guardada aún no tenía el negocio
    viejo = false; lento(); conSenal(); live()
  } catch (e) {
    lento(); if (!viejo) S.user = null
    if (sinSenal(e) || viejo) setTimeout(sinRed)
    else { aviso(); app.innerHTML = `<div class="boot"><p>${esc(say(e))}</p><button class="btn" id="again">Intentar de nuevo</button></div>`; $('#again').onclick = () => location.reload() }
  } finally { entering = null }
}
function sale(fuera) {
  if (chan) { sb.removeChannel(chan); chan = null }
  localStorage.removeItem(COPIA); localStorage.removeItem('luxbel-mia'); colorMia = document.body.style.background = ''; app.classList.remove('en-mia', 'sin-nav'); conSenal(); viejo = false
  closeSheets(); document.documentElement.classList.remove('dentro'); scrollTo(0, 0); despierta(); Object.assign(S, { user: null, biz: null, services: [], hours: [], off: [], clients: [], appts: [], notes: [], day: null, q: '', ord: 'nuevo', mes: null }); claveNueva = null; lastTab = 'reservas'; depth = 0
  logoNuevo = puntoNuevo = null; if (fuera) sinCapas(() => history.replaceState(null, '', location.pathname))
  auth(app)
}
await window.estilos?.()
// Si ya había entrado, la agenda guardada se ve de inmediato, sin esperar al servidor
// Con el link de recuperar contraseña (#clave=…) manda esa pantalla, aunque haya una sesión abierta
const LINK_CLAVE = /^#clave=([\w-]{20,200})$/; let recu = location.hash.match(LINK_CLAVE)?.[1]
addEventListener('hashchange', () => { if (LINK_CLAVE.test(location.hash)) location.reload() })
const yo = !recu && lee(SESION)?.user, copia = yo && lee(COPIA)
if (copia?.u === yo?.id && copia?.d) { S.user = yo; viejo = true; Object.assign(S, copia.d); S.day = today(); shell() }
if (yo && !viejo) tarda(9, () => { if (!S.user && !entering && !$('.auth,.welcome:not([data-ini])')) aviso('Cargando…') })
sb.auth.onAuthStateChange((ev, session) => setTimeout(() => {
  if (recu) return void (ev === 'INITIAL_SESSION' && authClave(app, recu, () => { recu = null; history.replaceState(null, '', location.pathname) }))
  if (session) enter(session)
  else if (ev === 'SIGNED_OUT') sale(true)
  else if (ev === 'INITIAL_SESSION') lee(SESION) ? sinRed() : sale()
}))
window.lista?.()

// La app queda guardada en el celular (sw.js): abre aunque no haya internet y se actualiza sola
if ('serviceWorker' in navigator && isSecureContext) {
  const sw = navigator.serviceWorker, habia = !!sw.controller; let toco = false, nueva = false
  const cambia = () => { if (nueva && !$('.sheet,#panel form') && !$('#ae')?.value && !$('#ap')?.value) location.reload() }
  for (const n of ['pointerdown', 'keydown']) addEventListener(n, () => { toco = true }, { once: true, capture: true })
  sw.addEventListener('controllerchange', () => { if (!habia) return; nueva = true; if (!toco || document.hidden) cambia() })
  document.addEventListener('visibilitychange', () => { if (document.hidden) cambia() })
  const pon = () => sw.register('sw.js', { updateViaCache: 'none' }).catch(() => {})
  if (habia) pon(); else if (document.readyState === 'complete') wait(1500).then(pon); else addEventListener('load', () => wait(1500).then(pon))
}
document.title = `${APP}: agenda de citas y reservas`
