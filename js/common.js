import ICONS from './icons.js'

export const APP = 'Luxbel'
const URL_SB = 'https://ertycamsmzpguksirvet.supabase.co'
// Clave pública: está hecha para ir en la página. La seguridad la dan las reglas de la base de datos.
const KEY_SB = 'sb_publishable_5Rb_98RbnAjVsPBi9IUhDg_0qS9pZmA'
export const sb = window.supabase.createClient(URL_SB, KEY_SB)

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
export const ico = (n, s = 22) => `<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`
export const $ = (q, r = document) => r.querySelector(q)
export const $$ = (q, r = document) => [...r.querySelectorAll(q)]
export const wait = ms => new Promise(r => setTimeout(r, ms))
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// ---------- Fechas: siempre en la zona horaria del negocio ----------
export const DAYS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']
export const dayKey = (d, tz) => new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(d))
export const time = (d, tz) => new Intl.DateTimeFormat('es-MX', { timeZone: tz, hour: 'numeric', minute: '2-digit', hour12: true }).format(new Date(d))
const noon = k => new Date(k + 'T12:00:00Z')
export const addDays = (k, n) => { const d = noon(k); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10) }
export const weekday = k => noon(k).getUTCDay()
export const fmtDay = (k, o = { weekday: 'long', day: 'numeric', month: 'long' }) => { const t = new Intl.DateTimeFormat('es-MX', { timeZone: 'UTC', ...o }).format(noon(k)); return t[0].toUpperCase() + t.slice(1) }
export const hhmm = t => { const [h, m] = t.split(':').map(Number); return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 || h === 24 ? 'a.m.' : 'p.m.'}` }
export const dur = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`
export const money = (n, c) => { n = Number(n); return new Intl.NumberFormat('es-MX', { style: 'currency', currency: c, currencyDisplay: 'narrowSymbol', minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }).format(n) }
export const price = (n, c) => Number(n) ? money(n, c) : 'Gratis'
export const initials = n => (n || '?').trim().split(/\s+/).slice(0, 2).map(w => [...w][0]).join('').toUpperCase()

// ---------- País, moneda y teléfono ----------
export const COUNTRIES = [['México', '52', 'MXN'], ['Estados Unidos', '1', 'USD'], ['Colombia', '57', 'COP'], ['Argentina', '54', 'ARS'], ['Chile', '56', 'CLP'], ['Perú', '51', 'PEN'], ['Ecuador', '593', 'USD'], ['Venezuela', '58', 'USD'], ['Guatemala', '502', 'GTQ'], ['Honduras', '504', 'HNL'], ['El Salvador', '503', 'USD'], ['Nicaragua', '505', 'NIO'], ['Costa Rica', '506', 'CRC'], ['Panamá', '507', 'USD'], ['Rep. Dominicana', '1', 'DOP'], ['Bolivia', '591', 'BOB'], ['Paraguay', '595', 'PYG'], ['Uruguay', '598', 'UYU'], ['Puerto Rico', '1', 'USD'], ['España', '34', 'EUR']]
const TZ = { Bogota: 2, Buenos_Aires: 3, Cordoba: 3, Santiago: 4, Lima: 5, Guayaquil: 6, Caracas: 7, Guatemala: 8, Tegucigalpa: 9, El_Salvador: 10, Managua: 11, Costa_Rica: 12, Panama: 13, Santo_Domingo: 14, La_Paz: 15, Asuncion: 16, Montevideo: 17, Puerto_Rico: 18, Madrid: 19, Canary: 19 }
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
export const readTel = f => { const n = f.phone.value.replace(/[^\d ]/g, '').trim(); return n ? `+${f.code.value} ${n}` : '' }
export const wa = (phone, text) => `https://wa.me/${digits(phone)}?text=${encodeURIComponent(text)}`

// ---------- Errores en palabras claras ----------
const ERR = {
  slot_taken: 'Esa hora ya está ocupada. Elige otra.', page_inactive: 'Esta página no está recibiendo reservas ahora.', service_gone: 'Ese servicio ya no está disponible.',
  bad_name: 'Escribe el nombre completo.', bad_phone: 'Revisa el número de teléfono.', too_many: 'Ya tienes 3 citas pendientes en este negocio. Cancela una para reservar otra.',
  too_late: 'Ya no se puede cambiar en línea. Escríbele al negocio.', hours_overlap: 'Hay turnos encimados en el mismo día.', setup_incomplete: 'Agrega al menos un servicio y un horario antes de activar.',
  appointments_no_overlap: 'Esa hora ya está ocupada por otra cita.', businesses_slug_key: 'Ese link ya lo usa otro negocio. Prueba con otro.', services_name_unique: 'Ya tienes un servicio con ese nombre.',
  clients_business_id_phone_key_key: 'Ya tienes un cliente con ese teléfono.', time_off_business_id: 'Esas fechas ya están marcadas.',
  over_email_send_rate_limit: 'Se enviaron demasiados correos. Espera un rato y vuelve a intentarlo.', email_address_not_authorized: 'Todavía no se pueden enviar códigos a este correo: falta configurar el envío de correos en Supabase.',
  otp_expired: 'El código no es correcto o ya venció. Pide uno nuevo.', email_address_invalid: 'Revisa el correo, parece que está mal escrito.', validation_failed: 'Revisa el correo, parece que está mal escrito.',
  over_request_rate_limit: 'Demasiados intentos. Espera un momento.', signup_disabled: 'El registro está cerrado por ahora.', unexpected_failure: 'No se pudo enviar el correo. Inténtalo en unos minutos.'
}
export function say(e) {
  const t = [e?.code, e?.message, e?.details].join(' ')
  for (const k in ERR) if (t.includes(k)) return ERR[k]
  if (/security purposes|after \d+ seconds/i.test(t)) return 'Espera un minuto antes de pedir otro código.'
  if (/fetch|network|load failed/i.test(t) || !navigator.onLine) return 'No hay conexión. Revisa tu internet e inténtalo de nuevo.'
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
export const sheets = []
export function sheet(html, label = '') {
  const w = document.createElement('div'), from = document.activeElement
  w.className = 'sheet'
  w.innerHTML = `<div class="shade"></div><section role="dialog" aria-modal="true" aria-label="${esc(label)}" tabindex="-1"><div class="grab"><i></i></div><div class="sheet-in">${html}</div></section>`
  document.body.append(w)
  const s = $('section', w), g = $('.grab', w)
  const o = { el: w, close() {
    if (o.gone) return; o.gone = true
    sheets.splice(sheets.indexOf(o), 1); w.classList.remove('on'); s.style.transform = ''
    setTimeout(() => w.remove(), calm() ? 0 : 340); from?.isConnected && from.focus({ preventScroll: true })
  } }
  sheets.push(o)
  $('.shade', w).onclick = o.close
  let y0 = null, y = 0, t0
  g.onpointerdown = e => { y0 = e.clientY; t0 = e.timeStamp; y = 0; g.setPointerCapture(e.pointerId); s.style.transition = 'none' }
  g.onpointermove = e => { if (y0 === null) return; y = Math.max(0, e.clientY - y0); s.style.transform = `translateY(${y}px)` }
  g.onpointerup = g.onpointercancel = e => { if (y0 === null) return; y0 = null; s.style.transition = ''; if (y > 110 || y / (e.timeStamp - t0 + 1) > .6) o.close(); else s.style.transform = '' }
  w.offsetWidth; w.classList.add('on'); s.focus({ preventScroll: true })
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
export function confirmSheet(title, text, yes, danger = true) {
  return new Promise(res => {
    const o = sheet(`<h2>${esc(title)}</h2><p class="mute">${esc(text)}</p><div class="stack"><button class="btn ${danger ? 'danger' : ''}" data-yes>${esc(yes)}</button><button class="btn plain" data-no>Volver</button></div>`, title)
    const c = o.close; o.close = () => { c(); res(false) }
    $('.shade', o.el).onclick = o.close
    $('[data-yes]', o.el).onclick = () => { res(true); c() }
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
  catch { prompt('Copia tu link:', t) }
}

// ---------- Catálogo de diseños ----------
export const DESIGNS = [
  { id: 'clasico', name: 'Clásico', kind: 'Para todo', text: 'Blanco, limpio y directo. Tus servicios son lo primero que se ve.' },
  { id: 'noir', name: 'Noir', kind: 'Belleza', text: 'Fondo negro y letra editorial, para estudios y marcas de lujo.' },
  { id: 'rosa', name: 'Rosa', kind: 'Belleza', text: 'Rosa y vino con tarjetas suaves. Va muy bien con uñas, pestañas y maquillaje.' },
  { id: 'barbero', name: 'Barbero', kind: 'Barbería', text: 'Letra alta y franja de poste de barbero. Con carácter de barrio.' },
  { id: 'estudio', name: 'Estudio', kind: 'Barbería', text: 'Amarillo con bordes negros. Para tatuajes, piercing y gente sin miedo.' },
  { id: 'spa', name: 'Spa', kind: 'Bienestar', text: 'Verdes tranquilos, arco y letra ligera. Para masajes, yoga y terapias.' },
  { id: 'clinica', name: 'Clínica', kind: 'Bienestar', text: 'Azul claro y ordenado. Para dentistas, psicólogos y consultorios.' },
  { id: 'pop', name: 'Pop', kind: 'Para todo', text: 'Lila y naranja con formas redondas. Para clases, mascotas y negocios alegres.' }
]
export const FONTS = 'https://fonts.googleapis.com/css2?family=Bodoni+Moda:opsz,wght@6..96,500&family=Archivo+Black&family=Cormorant+Garamond:wght@500;600&family=DM+Serif+Display&family=Figtree:wght@400;500;600;700&family=Oswald:wght@500;600&family=Unbounded:wght@600&display=swap'
export function loadFonts() { if ($('#gf')) return; const l = document.createElement('link'); l.id = 'gf'; l.rel = 'stylesheet'; l.href = FONTS; document.head.append(l) }
