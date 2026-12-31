import ICONS from './icons.js'
export { T, suyo, pinta, L } from './idioma.js'
import { L, LOC, H24, IDIOMAS, T, ya, elegido, deAqui, pais, ponIdioma } from './idioma.js'

export const APP = 'Luxbel'
const URL_SB = 'https://ertycamsmzpguksirvet.supabase.co'
// Clave pública: está hecha para ir en la página. La seguridad la dan las reglas de la base de datos.
const KEY_SB = 'sb_publishable_5Rb_98RbnAjVsPBi9IUhDg_0qS9pZmA'
export const wait = ms => new Promise(r => setTimeout(r, ms))
// Si el celular guardó una portada de otra versión que este código, se baja todo de nuevo una sola vez y se recarga
const V = '90b4b6ac8c'
if (window.V !== V) try {
  if (sessionStorage.version !== V) {
    sessionStorage.version = V
    const l = [...document.querySelectorAll('script[src],link[rel=modulepreload],link[rel=stylesheet]')].map(e => e.src || e.href).filter(u => u.startsWith(location.origin))
    Promise.all([location.href.split('#')[0], ...l].map(u => fetch(u, { cache: 'reload' }))).then(() => location.reload(), () => { delete sessionStorage.version })
  }
} catch {}
// Con mala señal una petición puede quedarse colgada para siempre: aquí se corta, y si solo lee datos se reintenta
const LEE = /\/rpc\/(mi_panel|booking_page|available_slots|my_appointment|slug_available)/
// Al despertar el celular la primera conexión suele venir muerta. Si a los 4 s no hay respuesta sale otra petición igual y gana la que conteste
const pide = (u, o, ms) => {
  const c = new AbortController(), t = setTimeout(() => c.abort(), ms), corta = () => c.abort()
  if (o.signal?.aborted) corta(); o.signal?.addEventListener('abort', corta)
  const p = fetch(u, { ...o, signal: c.signal }).then(async r => new Response([204, 205, 304].includes(r.status) ? null : await r.arrayBuffer(), r)).finally(() => { clearTimeout(t); o.signal?.removeEventListener('abort', corta) })
  return { p, corta }
}
function doble(u, o, ms) {
  const a = pide(u, o, ms); let b, t
  const otra = new Promise((ok, mal) => { t = setTimeout(() => { b = pide(u, o, ms); b.p.then(ok, mal) }, 4000) })
  // Si la primera falla antes de los 4 s se avisa de una vez, para reintentar ya
  const una = a.p.catch(e => { if (b) return otra; throw e })
  return Promise.race([una, otra.catch(() => una)]).finally(() => { clearTimeout(t); a.corta(); b?.corta() })
}
async function red(u, o = {}) {
  const url = String(u?.url || u), lee = !o.method || o.method === 'GET' || LEE.test(url), veces = lee ? 4 : 1, ms = url.includes('/storage/') ? 9e4 : 15e3
  for (let i = 1; ; i++) {
    try { return await (LEE.test(url) || url.includes('grant_type=refresh_token') ? doble(u, o, ms) : pide(u, o, ms).p) }
    catch { if (o.signal?.aborted || i >= veces || !navigator.onLine) throw new TypeError('Failed to fetch'); await wait([250, 900, 2000][i - 1]) }
  }
}
// La página pública solo hace consultas sueltas: le basta esto y se ahorra bajar toda la librería
const ligero = { async rpc(n, a) {
  try {
    const r = await red(`${URL_SB}/rest/v1/rpc/${n}`, { method: 'POST', headers: { apikey: KEY_SB, 'Content-Type': 'application/json' }, body: JSON.stringify(a || {}) }), t = await r.text(), d = t ? JSON.parse(t) : null
    return r.ok ? { data: d, error: null } : { data: null, error: d || { message: r.statusText } }
  } catch (error) { return { data: null, error } }
} }
export const sb = window.supabase ? window.supabase.createClient(URL_SB, KEY_SB, { global: { fetch: red } }) : ligero

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
export const ico = (n, s = 22) => `<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`
export const $ = (q, r = document) => r.querySelector(q)
export const $$ = (q, r = document) => [...r.querySelectorAll(q)]
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// ---------- Fechas: siempre en la zona horaria del negocio ----------
export const DAYS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']
export const dayKey = (d, tz) => new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(d))
export const time = (d, tz) => ya(new Intl.DateTimeFormat(H24 ? 'en-GB' : LOC, { timeZone: tz, hour: 'numeric', minute: '2-digit', hourCycle: H24 ? 'h23' : 'h12' }).format(new Date(d)))
const noon = k => new Date(k + 'T12:00:00Z')
export const addDays = (k, n) => { const d = noon(k); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10) }
export const weekday = k => noon(k).getUTCDay()
export const fmtDay = (k, o = { weekday: 'long', day: 'numeric', month: 'long' }) => { const t = new Intl.DateTimeFormat(LOC, { timeZone: 'UTC', ...o }).format(noon(k)); return ya(t[0].toUpperCase() + t.slice(1)) }
const [AM, PM] = L === 'es' ? ['a.m.', 'p.m.'] : ['AM', 'PM']
export const hhmm = t => { const [h, m] = t.split(':').map(Number); if (H24) return `${String(h % 24).padStart(2, '0')}:${String(m).padStart(2, '0')}`; return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 || h === 24 ? AM : PM}` }
export const dur = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`
export const money = (n, c) => { n = Number(n); return new Intl.NumberFormat(LOC, { style: 'currency', currency: c, currencyDisplay: 'narrowSymbol', minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }).format(n) }
export const price = (n, c) => Number(n) ? money(n, c) : T('Gratis')
// El punto que marcó el negocio manda; si no hay, se busca por la dirección escrita
export const donde = b => b.lat != null ? `${b.lat},${b.lng}` : b.address || ''
export const mapsUrl = b => donde(b) && `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(donde(b))}`
export const mapsMarco = b => `https://maps.google.com/maps?q=${encodeURIComponent(donde(b))}&z=${b.lat != null ? 17 : 15}&output=embed`
export const initials = n => (n || '?').trim().split(/\s+/).slice(0, 2).map(w => [...w][0]).join('').toUpperCase()

// ---------- País, moneda y teléfono ----------
export const COUNTRIES = [['México', '52', 'MXN'], ['Estados Unidos', '1', 'USD'], ['Colombia', '57', 'COP'], ['Argentina', '54', 'ARS'], ['Chile', '56', 'CLP'], ['Perú', '51', 'PEN'], ['Ecuador', '593', 'USD'], ['Venezuela', '58', 'USD'], ['Guatemala', '502', 'GTQ'], ['Honduras', '504', 'HNL'], ['El Salvador', '503', 'USD'], ['Nicaragua', '505', 'NIO'], ['Costa Rica', '506', 'CRC'], ['Panamá', '507', 'USD'], ['Rep. Dominicana', '1', 'DOP'], ['Bolivia', '591', 'BOB'], ['Paraguay', '595', 'PYG'], ['Uruguay', '598', 'UYU'], ['Puerto Rico', '1', 'USD'], ['España', '34', 'EUR'], ['Brasil', '55', 'BRL'], ['Portugal', '351', 'EUR'], ['Francia', '33', 'EUR'], ['Canadá', '1', 'CAD'], ['Reino Unido', '44', 'GBP']]
const TZ = { Bogota: 2, Buenos_Aires: 3, Cordoba: 3, Santiago: 4, Lima: 5, Guayaquil: 6, Caracas: 7, Guatemala: 8, Tegucigalpa: 9, El_Salvador: 10, Managua: 11, Costa_Rica: 12, Panama: 13, Santo_Domingo: 14, La_Paz: 15, Asuncion: 16, Montevideo: 17, Puerto_Rico: 18, Madrid: 19, Canary: 19, Lisbon: 21, Madeira: 21, Azores: 21, Paris: 22, London: 24 }
for (const [i, l] of [[20, 'Sao_Paulo Fortaleza Recife Bahia Belem Manaus Cuiaba Campo_Grande Porto_Velho Boa_Vista Rio_Branco Maceio Araguaina Noronha Santarem Eirunepe'], [23, 'Toronto Vancouver Edmonton Winnipeg Halifax Montreal St_Johns Regina']]) for (const c of l.split(' ')) TZ[c] = i
const MX = ['Mexico_City', 'Monterrey', 'Tijuana', 'Cancun', 'Merida', 'Hermosillo', 'Chihuahua', 'Mazatlan', 'Matamoros', 'Ciudad_Juarez', 'Ojinaga', 'Bahia_Banderas']
export const guess = tz => { const c = tz.split('/').pop(); return COUNTRIES[c in TZ ? TZ[c] : MX.includes(c) ? 0 : 1] }
export const myTz = () => Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/Mexico_City'
export const digits = p => String(p || '').replace(/\D/g, '')
const codes = [...new Set(COUNTRIES.map(c => c[1]))]
export function telField(id, value, tz, req) {
  let code = guess(tz)[1], num = value || ''
  const m = num.match(/^\+(\d+) (.*)$/)
  if (m && codes.includes(m[1])) { code = m[1]; num = m[2] }
  return `<div class="tel"><select id="${id}-c" name="code" aria-label="Código de país">${codes.map(c => `<option value="${c}"${c === code ? ' selected' : ''}>+${c}</option>`).join('')}</select><input id="${id}" name="phone" type="tel" inputmode="tel" autocomplete="tel-national" maxlength="18" value="${esc(num)}" placeholder="Número"${req ? ' required' : ''}></div>`
}
// Quien repite la clave del país dentro del número ("52 55…", "044 55…") queda igual que quien no: así un cliente no sale dos veces
const LARGO = { 52: 10, 1: 10, 57: 10 }, SOBRA = { 52: /^(?:521?|1|04[45])(\d{10})$/, 1: /^1(\d{10})$/, 57: /^57(\d{10})$/ }
export const readTel = f => { const c = f.code.value, n = f.phone.value.replace(/[^\d ]/g, '').trim(), m = SOBRA[c] && digits(n).match(SOBRA[c]); return n ? `+${c} ${m ? m[1] : n}` : '' }
// Vacío si está bien; si no, qué le falta
export function malTel(p) {
  const [, c, n] = String(p).match(/^\+(\d+) (.*)$/) || [], t = digits(n).length
  return LARGO[c] ? t === LARGO[c] ? '' : 'Revisa el número: deben ser 10 dígitos.' : t >= 6 && t + (c || '').length <= 15 ? '' : 'Revisa el número de teléfono.'
}
export const uid = () => crypto.randomUUID?.() || '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, c => (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16))
export const wa = (phone, text) => `https://wa.me/${digits(phone)}?text=${encodeURIComponent(T(text))}`

// ---------- Errores en palabras claras ----------
const ERR = {
  slot_taken: 'Esa hora ya está ocupada. Elige otra.', page_inactive: 'Esta página no está recibiendo reservas ahora.', service_gone: 'Ese servicio ya no está disponible.',
  bad_name: 'Escribe el nombre completo.', bad_phone: 'Revisa el número de teléfono.', too_many: 'Ya tienes 3 citas pendientes en este negocio. Cancela una para reservar otra.',
  not_found: 'Esa cita ya cambió. Vuelve a abrirla.',
  too_late: 'Ya no se puede cambiar en línea. Escríbele al negocio.', hours_overlap: 'Hay turnos encimados en el mismo día.', setup_incomplete: 'Agrega al menos un servicio y un horario antes de activar.',
  appointments_no_overlap: 'Esa hora ya está ocupada por otra cita.', businesses_slug_key: 'Ese link ya lo usa otro negocio. Prueba con otro.', services_name_unique: 'Ya tienes un servicio con ese nombre.',
  clients_business_id_phone_key_key: 'Ya tienes un cliente con ese teléfono.', clients_owner_id_phone_key_key: 'Ya tienes un cliente con ese teléfono.', time_off_business_id: 'Esas fechas ya están marcadas.',
  invalid_credentials: 'El correo o la contraseña no son correctos.', weak_password: 'Usa una contraseña más segura, de al menos 8 caracteres.', same_password: 'Esa ya es tu contraseña actual.',
  email_address_invalid: 'Revisa el correo, parece que está mal escrito.', validation_failed: 'Revisa el correo, parece que está mal escrito.',
  over_request_rate_limit: 'Demasiados intentos. Espera un momento.', clave_tope: 'Ya pediste varios links. Espera una hora e inténtalo de nuevo.', correo_falla: 'No pudimos enviar el correo. Inténtalo de nuevo en un minuto.',
  signup_disabled: 'El registro está cerrado por ahora.'
}
export const sinSenal = e => !navigator.onLine || /fetch|network|load failed|module script/i.test([e?.code, e?.message, e?.details].join(' '))
export function say(e) {
  const t = [e?.code, e?.message, e?.details].join(' ')
  for (const k in ERR) if (t.includes(k)) return ERR[k]
  if (sinSenal(e)) return 'No hay conexión. Revisa tu internet e inténtalo de nuevo.'
  console.error(e)
  return 'Algo salió mal. Inténtalo de nuevo.'
}
export async function ask(q) { const { data, error } = await q; if (error) throw error; return data }

// ---------- Avisos y hojas ----------
let toastT
export function toast(msg) {
  let t = $('#toast')
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.setAttribute('role', 'status'); document.body.append(t) }
  t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 3200)
}
// En iPhone lo que tapa la pantalla es parte de la página y no `fixed`: si algo fijo toca la orilla de abajo, Safari pinta liso detrás de la dirección
export const IOS = /iP(hone|od|ad)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
if (IOS) document.documentElement.classList.add('ios')
export function encima(w) {
  const y = scrollY, h = document.documentElement
  // Se pregunta por las demás: al soltar, esta todavía puede tener `on`, y si se cuenta a sí misma la página se queda trabada
  if (!IOS) { h.classList.add('quieta'); return () => h.classList.toggle('quieta', $$('.sheet.on,.pop.on').some(x => x !== w)) }
  w.style.top = y + 'px'
  w.addEventListener('touchmove', e => { const s = e.target.closest('.sheet-in,.pop>div'); if (!s || s.scrollHeight <= s.clientHeight) e.preventDefault() }, { passive: false })
  // El teclado mueve la página; al quitarlo regresa a su lugar
  const vuelve = () => { if (Math.abs(scrollY - y) > 1) scrollTo(0, y) }
  w.addEventListener('focusout', () => setTimeout(() => { if (w.isConnected && !document.activeElement?.matches('input,select,textarea')) vuelve() }, 120))
  return vuelve
}
// Lo que flota (hojas, avisos, menús) es un paso del historial: "atrás" cierra solo lo de hasta arriba y no cambia de pantalla.
// Si se cierra de otra forma (deslizar, tachita, fondo), aquí se quita su paso
const capas = [], pasos = () => history.state?.capa || 0
let yendo = 0, capaT, luego = []
function regresa() {
  if (yendo || pasos() <= capas.length) return
  yendo = setTimeout(llega, 500); history.go(capas.length - pasos())
}
function llega() {
  clearTimeout(yendo); yendo = 0
  while (capas.length > pasos()) history.pushState({ capa: pasos() + 1 }, '')
  const l = luego; luego = []; l.forEach(f => f())
}
export function capa(cierra) {
  capas.push(cierra); if (!yendo) while (pasos() < capas.length) history.pushState({ capa: pasos() + 1 }, '')
  return () => { const i = capas.indexOf(cierra); if (i < 0) return; capas.splice(i, 1); clearTimeout(capaT); capaT = setTimeout(regresa, 60) }
}
// Para cambiar de pantalla: primero se quitan los pasos de lo que flotaba
export function sinCapas(f) { clearTimeout(capaT); regresa(); if (yendo) luego.push(f); else f() }
addEventListener('popstate', () => {
  if (yendo) return llega()
  while (capas.length > pasos()) { const c = capas.at(-1), n = capas.length; c(); if (capas.length === n) capas.pop() }
  regresa()
})
regresa()
export const sheets = []
export function sheet(html, label = '', clase = '') {
  const w = document.createElement('div'), from = document.activeElement
  w.className = 'sheet ' + clase
  w.innerHTML = `<div class="shade"></div><section role="dialog" aria-modal="true" aria-label="${esc(label)}" tabindex="-1"><div class="grab"><i></i></div><div class="sheet-in">${html}</div></section>`
  document.body.append(w)
  const suelta = encima(w), s = $('section', w), g = $('.grab', w)
  const o = { el: w, close() {
    if (o.gone) return; o.gone = true
    sheets.splice(sheets.indexOf(o), 1); libre(); s.style.transform = ''; suelta()
    // El encabezado deja de estar pegado antes de bajar (ver .dentro en app.css), sin moverse de donde se ve
    const h = $('.hoja header', w); if (h) h.style.top = $('.sheet-in', w).scrollTop + 'px'
    w.classList.remove('on', 'arriba-ya')
    setTimeout(() => w.remove(), calm() ? 0 : 340); from?.isConnected && from.focus({ preventScroll: true })
  } }
  sheets.push(o); const libre = capa(() => o.close())
  $('.shade', w).onclick = o.close
  let y0 = null, y = 0, t0
  g.onpointerdown = e => { y0 = e.clientY; t0 = e.timeStamp; y = 0; g.setPointerCapture(e.pointerId); s.style.transition = 'none' }
  g.onpointermove = e => { if (y0 === null) return; y = Math.max(0, e.clientY - y0); s.style.transform = `translateY(${y}px)` }
  g.onpointerup = g.onpointercancel = e => { if (y0 === null) return; y0 = null; s.style.transition = ''; if (y > 110 || y / (e.timeStamp - t0 + 1) > .6) o.close(); else s.style.transform = '' }
  w.offsetWidth; w.classList.add('on'); s.focus({ preventScroll: true }); setTimeout(() => o.gone || w.classList.add('arriba-ya'), calm() ? 0 : 520)
  return o
}
export const closeSheets = () => [...sheets].forEach(s => s.close())
addEventListener('keydown', e => {
  const o = sheets.at(-1); if (!o) return
  if (e.key === 'Escape') return o.close()
  if (e.key !== 'Tab') return
  const f = $$('a[href],button:not(:disabled),input,select,textarea', o.el)
  if (!f.length) return
  if (e.shiftKey && (document.activeElement === f[0] || !f.includes(document.activeElement))) { e.preventDefault(); f.at(-1).focus() }
  else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus() }
})
export function confirmSheet(title, text, yes, danger = true, no = 'Volver', otra = '') {
  const b = $('.busy'); b?.classList.remove('busy') // mientras preguntas no está cargando nada
  return new Promise(res => {
    const o = sheet(`<h2>${esc(title)}</h2><p class="mute">${esc(text)}</p><div class="stack">${otra ? `<button class="btn" data-cambia>${esc(otra)}</button>` : ''}<button class="btn ${otra ? 'line' : danger ? 'danger' : ''}" data-yes>${esc(yes)}</button><button class="${otra ? 'txt' : 'btn plain'}" data-no>${esc(no)}</button></div>`, title, 'cuadro')
    const c = o.close; o.close = () => { c(); res(false) }
    $('.shade', o.el).onclick = o.close
    $('[data-yes]', o.el).onclick = () => { b?.classList.add('busy'); res(true); c() }
    if (otra) $('[data-cambia]', o.el).onclick = () => { res('otra'); c() }
    $('[data-no]', o.el).onclick = o.close
  })
}
export async function busy(btn, fn) {
  if (btn?.classList.contains('busy')) return
  btn?.classList.add('busy'); btn?.setAttribute('aria-busy', 'true')
  try { return await fn() } catch (e) { toast(say(e)); return undefined }
  finally { btn?.classList.remove('busy'); btn?.removeAttribute('aria-busy') }
}
export async function copy(t) {
  try { await navigator.clipboard.writeText(t); toast('Link copiado') }
  catch { prompt(T('Copia tu link:'), t) }
}

// ---------- Idioma ----------
// Automático sigue al país; lo que se elige a mano se queda en este dispositivo. Los nombres de los idiomas van en su propio idioma
const botonIdi = (l, n, sub = '') => `<button type="button" data-l="${l}" aria-pressed="${elegido() === l}"><span>${n}${sub ? `<small>${sub}</small>` : ''}</span>${elegido() === l ? ico('check', 20) : ''}</button>`
export const idiomaActual = () => IDIOMAS.find(i => i[0] === L)[1]
export const listaIdiomas = () => { const p = pais(), n = IDIOMAS.find(i => i[0] === deAqui)[1]; return `<div class="idis">${botonIdi('', 'Automático', ya(p ? `${p} · ${n}` : n))}${IDIOMAS.map(i => botonIdi(...i)).join('')}</div>` }
export const globo = (c = 'idi') => `<button type="button" class="${c}" data-idi aria-label="Cambiar idioma">${ico('globe', 18)}<span>${idiomaActual()}</span></button>`
document.addEventListener('click', e => {
  if (e.target.closest('[data-idi]')) return void sheet(`<h2>Idioma</h2>${listaIdiomas()}`, 'Idioma')
  const b = e.target.closest('[data-l]'); if (!b) return
  const cambia = b.dataset.l !== elegido(); if (sheets.length) closeSheets(); if (cambia) sinCapas(() => ponIdioma(b.dataset.l))
})

// ---------- Catálogo de diseños ----------
export { DESIGNS, GIROS, giroDe, designFor } from './disenos.js'
export const FONTS = 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Barlow:wght@400;500;600&family=Gilda+Display&family=Jost:wght@400;500;600&family=Marcellus&family=Mulish:wght@400;500;600;700&family=Nunito+Sans:wght@400;600;700&family=Source+Sans+3:wght@400;600;700&display=swap'
export function loadFonts() { if ($('#gf')) return; const l = document.createElement('link'); l.id = 'gf'; l.rel = 'stylesheet'; l.href = FONTS; document.head.append(l) }
