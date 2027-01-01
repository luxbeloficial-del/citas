import { uid, malTel, sb, sinSenal, esc, ico, $, $$, ask, say, toast, busy, price, dur, time, dayKey, addDays, weekday, fmtDay, hhmm, telField, readTel, wa, loadFonts, DESIGNS, designFor, giroDe, confirmSheet, sinCapas, calm, wait, myTz, mapsUrl, T, suyo, pinta, L, globo } from '../js/common.js'
import { PLANTILLAS, sitio, ejemplo } from './plantillas.js'
import { movil, vivir, fotoServicio } from './movil.js'
import { kit, cabe } from './kit.js'
import { mini } from './foto.js'
import { ponGiro, EJ } from '../js/palabras.js'
import { confeti } from '../js/mueve.js'

const chico = matchMedia('(max-width:759px)')

const qs = new URLSearchParams(location.search)
const slug = [...qs.entries()].find(([k, v]) => !v && k !== 'demo')?.[0] || qs.get('n') || ''
const demo = qs.has('demo'), forced = DESIGNS.find(d => d.id === qs.get('d'))?.id, mia = qs.has('mia') && window.parent !== window, preview = demo || !!forced || mia // mia: el dueño viendo su página dentro de la app
const page = $('#page')
const sample = d => ({ active: true, slug: 'demo', phone: '', logo: '', photos: [], timezone: 'America/Mexico_City', currency: 'MXN', max_days_ahead: 30, cancel_hours: 12, auto_confirm: true, time_off: [], ...ejemplo(d.estilo, d.g) })
let M, B, D, giro, dz, svc, day, slot, done, token = qs.get('cita'), moving = false, req = 0, form = {}, intento // la clave de la cita que se está pidiendo: es la misma si hay que repetir el intento
// Las citas hechas o abiertas en este celular, para verlas juntas (?negocio&citas)
const lista = qs.has('citas'), GUARDA = 'luxbel-citas', todas = () => { try { return JSON.parse(localStorage.getItem(GUARDA)) || {} } catch { return {} } }, mias = () => todas()[slug] || []
const esMio = () => { try { return localStorage.getItem('luxbel-mio') === slug } catch {} } // este celular ya entró a la app como dueño
const guarda = t => { try { localStorage.setItem(GUARDA, JSON.stringify({ ...todas(), [slug]: [t, ...mias().filter(x => x !== t)].slice(0, 15) })) } catch {} }

// Cada diseño propio trae su estructura (.js), su estilo (.css) y sus letras
async function carga(d) {
  const css = href => new Promise((ok, mal) => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.dataset.d = ''; l.href = href; l.onload = ok; l.onerror = () => { l.remove(); mal(new TypeError('Failed to fetch')) }; document.body.append(l) }) // después de los estilos generales, para que mande el del diseño
  const [m] = await Promise.all([import(`./d/${d.id}.js`), css(`d/${d.id}.css`)])
  M = m; await Promise.race([css(`https://fonts.googleapis.com/css2?${m.letra}&display=swap`).catch(() => {}), wait(500)]) // si la señal es mala, la letra llega después
}
async function start(n = 1) {
  try {
    if (demo) { const d = DESIGNS.find(d => d.id === (forced || 'belleza')); B = sample(d); if (d.propio) { await carga(d); Object.assign(B, M.ej); if (M.ej.services) B.services = M.ej.services.map(([name, description, duration_min, price, ph], i) => ({ id: 's' + i, name, description, duration_min, price, ph })) } }
    else if (slug) {
      // En la app se abre al instante con lo último guardado; `v` cambia cuando el negocio cambia algo
      const v = qs.get('v'); let g; if (mia) try { g = JSON.parse(localStorage.getItem('luxbel-mia')) } catch {}
      B = g?.v === v && g?.s === slug ? g.B : await window.__pide?.catch(() => 0) || await ask(sb.rpc('booking_page', { p_slug: slug })) // index.html ya la pidió
      if (mia && B) try { localStorage.setItem('luxbel-mia', JSON.stringify({ v, s: slug, B })) } catch {}
    }
    if (!B) return blank('No encontramos esta página', 'Revisa que el link esté completo o pídeselo de nuevo al negocio.')
    suyo(B.name)
    // La cita se puede ver y cancelar aunque el negocio haya pausado su página
    if (!B.services && !token && lista) token = mias()[0] // página en pausa: los datos salen de una de sus citas
    if (!B.services && token) { const c = await ask(sb.rpc('my_appointment', { p_token: token })); if (c?.biz) B = { ...c.biz, services: [], hours: [], time_off: [], photos: [] } }
    if (!B.services) return blank(B.name, 'Todavía no está recibiendo reservas en línea.')
    if (B.lat != null) B.address ||= 'Ubicación en el mapa'
    suyo(B.description, B.address === 'Ubicación en el mapa' ? '' : B.address, B.policy, B.instagram); for (const s of B.services) suyo(s.name, s.description)
    D = DESIGNS.find(d => d.id === forced) || DESIGNS.find(d => d.id === B.design) || DESIGNS.find(d => d.id === designFor(B.category))
    dz = D.estilo; if (D.propio && !M) await carga(D); giro = demo ? D.g : giroDe(B.category); ponGiro(giro)
    if (forced && !B.services.length) B.services = ejemplo(dz, giro).services
    if (forced && !B.hours.length) B.hours = ejemplo(dz, giro).hours
    document.body.dataset.d = D.id; if (!D.propio) loadFonts()
    document.title = T(`Reservar en ${B.name}`)
    if (lista) { token = null; return await misCitas() }
    if (token) { await manage(); if (qs.has('mover') && done?.can_change && (B.active || preview)) mueve(); else if (qs.has('otra') && B.active && done && !done.can_change) otraVez(); return }
    if (!B.active && !preview) toast('Solo tú ves esta página: aún no está activa.')
    if (!preview && esMio()) page.insertAdjacentHTML('beforebegin', `<a class="duena" href="../?menu"><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg><span><b>Menú de mi negocio</b><small>Esta barra solo te sale a ti</small></span></a>`)
    home()
  } catch (e) { if (sinSenal(e) && n < 4) { n > 1 && window.aviso?.(navigator.onLine ? 'Cargando…' : 'Sin señal. Seguimos intentando…'); await wait(1500 * n); return start(n + 1) } blank('No se pudo abrir la página', say(e), true) }
}
function blank(h, p, retry) {
  window.lista?.(); page.innerHTML = `<div class="blank"><h1>${esc(h)}</h1><p>${esc(p)}</p>${retry ? '<button class="btn" id="again">Intentar de nuevo</button>' : ''}</div>`
  if (retry) $('#again').onclick = () => location.reload()
}
// Cada paso de la reserva es un paso del historial: "atrás" del celular regresa un paso y no saca de la página
let paso = 0, alto = 0
history.scrollRestoration = 'manual'
function entra(n) { if (n > paso) { if (!paso) alto = scrollY; history.pushState({ paso: n }, '') } paso = n }
// Quita del historial los pasos ya hechos (al terminar de reservar)
async function limpia() { const n = paso; paso = 0; if (n) { const ya = new Promise(r => { addEventListener('popstate', r, { once: true }); setTimeout(r, 500) }); history.go(-n); await ya } }
addEventListener('popstate', () => {
  if (history.state?.capa) return
  let n = history.state?.paso || 0; if (n && !svc) n = 0
  if (n === paso) return
  if (paso === 2) keep()
  paso = n
  if (n === 2 && slot) details(); else if (n) { const k = day; pick(true); if (k) choose(k) } else if (moving) { moving = false; manage().catch(e => toast(say(e))) } else if (vuelve) { token = vuelve; vuelve = null; manage().catch(e => toast(say(e))) } else { home(true); scrollTo(0, alto) }
})
function show(html, back) {
  const go = () => { window.lista?.(); page.innerHTML = html; pinta(); scrollTo(0, 0); page.classList.remove('fwd', 'bwd'); page.offsetWidth; page.classList.add(back ? 'bwd' : 'fwd'); if (mia) window.frameElement.dispatchEvent(new CustomEvent('lista', { detail: getComputedStyle(document.body).backgroundColor })); const h = $('h1', page); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }) } }
  go()
}
const today = () => dayKey(Date.now(), B.timezone)
const openOn = k => B.hours.some(h => h.weekday === weekday(k)) && !B.time_off.some(o => k >= o.start && k <= o.end)
const head = (t, sub, u) => `<header class="bar"><button class="round" data-back aria-label="Volver">${ico('chevron-left')}</button><div><h1>${esc(t)}</h1>${sub ? `<p>${sub}</p>` : ''}</div>${u ? `<img class="mini" src="${esc(u)}" alt="">` : ''}</header>`
const tzNote = () => time(Date.now(), B.timezone) !== time(Date.now(), myTz()) ? `<p class="note">Las horas están en el horario local del negocio (${esc(B.timezone.split('/').pop().replace(/_/g, ' '))}).</p>` : ''

function home(back) {
  moving = false; pinta_(back)
  // Quien ya reservó aquí encuentra sus citas al pie de la página
  if (!demo && mias().length) $$('[data-idi]', page).at(-1)?.insertAdjacentHTML('beforebegin', `<button type="button" class="idi" data-mis>${ico('calendar-days', 18)}<span>Mis citas</span></button>`)
}
function pinta_(back) {
  if (M) { show(M.default(kit(B, D, M, demo, giro)), back); cabe(); document.fonts.ready.then(cabe); M.vive?.(page); return }
  const x = sitio(B, dz, demo, giro)
  show(chico.matches ? movil(x, dz, demo, giro) : PLANTILLAS[dz](x), back)
  if (chico.matches) vivir()
}
let ancho = innerWidth
addEventListener('resize', () => { if (innerWidth !== ancho) { ancho = innerWidth; cabe() } })
document.fonts.addEventListener?.('loadingdone', cabe)
chico.onchange = () => { if (!M && $('.site,.mv')) home() }
function days() {
  const a = []; for (let i = 0; i <= B.max_days_ahead; i++) a.push(addDays(today(), i))
  return a
}
// Lo que se está reservando, siempre a la vista en compu y arriba de los datos en celular
const foto = () => svc.id ? mini(svc.ph || fotoServicio(svc, dz, giro)) : ''
const resumen = cuando => { const f = foto(); return `<aside class="pide">${f ? `<img src="${esc(f)}" alt="">` : ''}<div><b>${esc(svc.name)}</b><p>${dur(svc.duration_min)}${svc.price != null ? ` · ${price(svc.price, B.currency)}` : ''}</p>${cuando ? `<p class="cu">${cuando}</p>` : ''}<p class="dnd">${esc(B.name)}${B.address ? `<br>${esc(B.address)}` : ''}</p></div></aside>` }
function pick(back) {
  if (!back) entra(1)
  slot = null
  const ds = days(); day = ds.find(openOn)
  show(`${head(moving ? 'Elige la nueva hora' : 'Elige día y hora', `${esc(svc.name)} · ${dur(svc.duration_min)}`, foto())}
    <section class="col paso"><div class="elige-h"><p class="month" id="month"></p><div class="strip" id="strip" style="--ini:${weekday(ds[0]) + 1}">${ds.map(k => `<button data-day="${k}" ${openOn(k) ? '' : 'disabled'} aria-label="${esc(fmtDay(k))}"><small>${fmtDay(k, { weekday: 'short' }).slice(0, 3)}</small><b>${+k.slice(8)}</b></button>`).join('')}</div>
    <div id="slots"></div>${tzNote()}</div>${resumen()}</section>`, back)
  if (day) choose(day, true); else $('#slots').innerHTML = '<p class="none">No hay días disponibles por ahora.</p>'
}
async function slotsFor(k) {
  if (demo || (preview && svc.id.startsWith('s') && svc.id.length < 4)) {
    await wait(150); const out = [], h = B.hours.find(x => x.weekday === weekday(k)); if (!h) return out
    for (let m = +h.opens.slice(0, 2) * 60; m + svc.duration_min <= +h.closes.slice(0, 2) * 60; m += 30) if ((m / 30 + weekday(k)) % 4) out.push({ label: hhmm(`${m / 60 | 0}:${m % 60}`), h: m / 60 | 0 })
    return out
  }
  const r = await ask(sb.rpc('available_slots', { p_slug: slug, p_service: svc.id || null, p_day: k, p_token: moving ? token : null }))
  return r.map(t => ({ iso: t, label: time(t, B.timezone), h: +new Intl.DateTimeFormat('en-GB', { timeZone: B.timezone, hour: '2-digit', hourCycle: 'h23' }).format(new Date(t)) }))
}
async function choose(k, auto) {
  const me = ++req; let tries = 0
  for (;;) {
    day = k
    $$('[data-day]').forEach(b => b.setAttribute('aria-pressed', b.dataset.day === k))
    const b = $(`[data-day="${k}"]`), st = $('#strip')
    st.scrollTo({ left: b.offsetLeft - st.clientWidth / 2 + b.offsetWidth / 2, top: b.offsetTop - st.clientHeight / 2 + b.offsetHeight / 2, behavior: auto || calm() ? 'auto' : 'smooth' })
    $('#month').textContent = fmtDay(k)
    const box = $('#slots'); box.innerHTML = '<div class="ghost" aria-label="Buscando horas">' + '<i></i>'.repeat(8) + '</div>'
    let list
    try { list = await slotsFor(k) } catch (e) { if (me === req) { box.innerHTML = `<p class="none">${esc(say(e))}</p>` } return }
    if (me !== req || !$('#slots')) return
    if (!list.length && auto && ++tries < 10) { const n = days().find(d => d > k && openOn(d)); if (n) { k = n; continue } }
    window.__slots = list
    const g = [[L === 'es' ? 'Mañana' : 'En la mañana', x => x.h < 12], ['Tarde', x => x.h >= 12 && x.h < 19], [L === 'es' ? 'Noche' : 'En la noche', x => x.h >= 19]]
    box.innerHTML = list.length ? g.map(([n, f]) => { const l = list.filter(f); return l.length ? `<h2>${n}</h2><div class="slots">${l.map(x => `<button data-slot="${list.indexOf(x)}">${x.label}</button>`).join('')}</div>` : '' }).join('') : '<p class="none">Ese día ya está lleno. Prueba con otro.</p>'
    return
  }
}
function details(back) {
  entra(2)
  show(`${head('Tus datos')}<section class="col paso datos-p">${resumen(`${esc(fmtDay(day))}<br>${esc(slot.label)}`)}
    <form id="f" novalidate><label for="nm">Nombre y apellido</label><input id="nm" name="name" autocomplete="name" maxlength="80" value="${esc(form.name)}">
    <label for="ph">Teléfono</label>${telField('ph', form.phone, B.timezone)}
    <label for="em">Correo <span>(opcional)</span></label><input id="em" name="email" type="email" autocomplete="email" maxlength="120" value="${esc(form.email)}">
    <label for="nt">¿Algo que debamos saber? <span>(opcional)</span></label><textarea id="nt" name="notes" rows="3" maxlength="500" placeholder="${(EJ[giro] || EJ.Otro)[0]}">${esc(form.notes)}</textarea>
    <p class="err" id="err" role="alert"></p>
    <button class="btn" type="submit">${B.auto_confirm ? 'Reservar cita' : 'Pedir cita'}</button>
    ${B.policy ? `<p class="note">${esc(B.policy)}</p>` : ''}<p class="note">${reglaCambio()}</p>
    <p class="note">El negocio usará estos datos solo para atender tu cita.</p></form></section>`, back)
}
// Se avisa antes de reservar, no después
function reglaCambio() {
  const h = B.cancel_hours || 0
  if (slot.iso && new Date(slot.iso) - Date.now() < h * 36e5) return 'Por ser tan pronto, esta cita ya no se podrá cambiar ni cancelar en línea.'
  return h === 1 ? 'Puedes cambiar o cancelar tu cita hasta una hora antes.' : h ? `Puedes cambiar o cancelar tu cita hasta ${h} horas antes.` : 'Puedes cambiar o cancelar tu cita antes de que empiece.'
}
const link = () => `${location.origin}${location.pathname}?${slug}&cita=${token}`
const imagen = n => { const s = B.services.find(s => s.name === n) || { name: n }; return mini(s.ph || fotoServicio(s, dz, giro)) || '' }
const state = { pending: 'Por confirmar', confirmed: 'Confirmada', cancelled: 'Cancelada', completed: 'Terminada', no_show: 'No asististe' }
async function manage(fresh) {
  done = await ask(sb.rpc('my_appointment', { p_token: token }))
  if (!done) return blank('No encontramos esta cita', 'Revisa que el link esté completo.')
  guarda(token)
  suyo(done.service_name, done.client_name)
  const k = dayKey(done.starts_at, B.timezone), live = ['pending', 'confirmed'].includes(done.status) && new Date(done.ends_at) > Date.now(), abre = B.active && !live // ya no está en pie: se ofrece otra
  const f = imagen(done.service_name), dato = (i, t) => `<li>${ico(i, 20)}<span>${t}</span></li>`
  show(`<section class="col ok">${live ? `<svg class="tick" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31"/><path d="M20 33l8.5 8.5L45 24"/></svg>` : ''}
    <h1>${fresh === 'moved' ? 'Listo, cambiamos tu cita' : done.status === 'cancelled' ? 'Tu cita está cancelada' : fresh ? (done.status === 'pending' ? 'Recibimos tu solicitud' : 'Tu cita está reservada') : 'Tu cita'}</h1>
    ${live && done.status === 'pending' ? `<p>${esc(B.name)} tiene que confirmarla. Vuelve a esta página para ver si ya quedó.</p>` : fresh && live ? `<p>Te esperamos en ${esc(B.name)}.</p>` : done.status === 'cancelled' ? `<p>${abre ? 'Tu lugar quedó libre. Cuando quieras volver, agenda desde aquí.' : `Por ahora ${esc(B.name)} no está recibiendo reservas en línea.`}</p>` : ''}
    <div class="ticket"><div class="tk">${f ? `<img src="${esc(f)}" alt="">` : ''}<div><p class="st">${!live && ['pending', 'confirmed'].includes(done.status) ? 'Ya pasó' : state[done.status]}</p><b>${esc(done.service_name)}</b><p>${price(done.price, B.currency)}</p></div></div>
    <ul>${dato('calendar-days', esc(fmtDay(k)))}${dato('clock-3', `${time(done.starts_at, B.timezone)} a ${time(done.ends_at, B.timezone)}`)}${dato('map-pin', `${esc(B.name)}${B.address ? `<br>${esc(B.address)}` : ''}${B.lat != null && !demo ? `<br><a href="${mapsUrl(B)}" target="_blank" rel="noopener">Cómo llegar</a>` : ''}`)}</ul></div>
    ${tzNote()}
    ${abre ? `<button class="btn" data-otra>${ico('calendar-plus', 20)}Volver a agendar</button>` : ''}${live ? `<button class="btn" data-ics>${ico('calendar-plus', 20)}Agregar a mi calendario</button>
    <button class="btn line" data-savelink>${ico('link-2', 20)}Guardar el link de mi cita</button>` : ''}
    ${B.phone ? `<a class="btn line" target="_blank" rel="noopener" href="${esc(wa(B.phone, `Hola, soy ${done.client_name}. ${done.status === 'cancelled' ? 'Te escribo por mi cita cancelada' : live ? 'Tengo una cita' : 'Tuve una cita'} de ${done.service_name} el ${L === 'en' ? fmtDay(k) : fmtDay(k).toLowerCase()} a las ${time(done.starts_at, B.timezone)}.`))}">${ico('message-circle', 20)}Escribir al negocio</a>` : B.instagram ? `<a class="btn line" target="_blank" rel="noopener" href="https://instagram.com/${esc(B.instagram)}">${ico('instagram', 20)}Escribir por Instagram</a>` : ''}
    ${done.can_change ? `<div class="two">${B.active || preview ? '<button class="txt" data-move>Cambiar hora</button>' : ''}<button class="txt" data-cancel>Cancelar cita</button></div>` : live ? `<p class="note">${B.phone || B.instagram ? 'Ya no se puede cambiar en línea. Si no puedes ir, escríbele al negocio.' : 'Ya no se puede cambiar en línea.'}</p>` : ''}
    ${B.active || preview ? `<button class="txt" data-home>Ver la página del negocio</button>` : ''}${mias().length > 1 ? '<button class="txt" data-mis>Mis citas</button>' : ''}${globo('txt idi')}</section>`)
  if (fresh && live && !calm()) confeti()
}
const mueve = () => { moving = true; svc = { name: done.service_name, duration_min: (new Date(done.ends_at) - new Date(done.starts_at)) / 6e4 }; pick() }
// Otra cita del mismo servicio, desde una cancelada o que ya pasó. "Atrás" regresa a esa cita
let vuelve = null
function otraVez() {
  const s = B.services.find(s => s.name === done.service_name); form.name ||= done.client_name
  if (!s) { token = null; home(); return toast('Ese servicio ya no está disponible. Elige otro.') }
  vuelve = token; token = null; moving = false; svc = s; pick()
}
// Mis citas: próximas y anteriores
let citas, vista
async function misCitas() {
  const l = await Promise.all(mias().map(t => ask(sb.rpc('my_appointment', { p_token: t })).then(c => c && { ...c, t })))
  citas = l.filter(Boolean); if (!citas.length) return blank('No hay citas guardadas en este celular', 'Abre el link de tu cita para verla.')
  for (const c of citas) suyo(c.service_name)
  document.title = T('Mis citas'); pintaCitas()
}
function pintaCitas() {
  const va = c => ['pending', 'confirmed'].includes(c.status) && new Date(c.ends_at) > Date.now(), prox = citas.filter(va).sort((a, b) => a.starts_at.localeCompare(b.starts_at)), ant = citas.filter(c => !va(c)).sort((a, b) => b.starts_at.localeCompare(a.starts_at))
  const v = vista ||= prox.length ? 'prox' : 'ant', l = v === 'prox' ? prox : ant, tab = (k, t) => `<button role="tab" aria-selected="${v === k}" data-v="${k}">${t}</button>`
  const una = c => { const k = dayKey(c.starts_at, B.timezone), f = imagen(c.service_name), m = v === 'prox' && c.can_change && B.active; return `<div class="ci"><button class="ci-a" data-abre="${c.t}"><time class="hj" datetime="${k}"><small>${fmtDay(k, { month: 'short' }).slice(0, 3)}</small><b>${+k.slice(8)}</b><small>${fmtDay(k, { weekday: 'short' }).slice(0, 3)}</small></time><span><b>${esc(c.service_name)}</b><small>${time(c.starts_at, B.timezone)}</small>${c.status === 'confirmed' && v === 'prox' ? '' : `<small>${state[c.status]}</small>`}</span></button><div>${f ? `<img src="${esc(f)}" alt="">` : ''}${v === 'prox' ? `<button class="pil" data-abre="${c.t}" ${m ? 'data-mover' : ''}>${m ? 'Cambiar hora' : 'Ver cita'}</button>` : B.active ? `<button class="pil" data-abre="${c.t}" data-otra>Agendar</button>` : ''}</div></div>` }
  show(`<section class="col mis"><h1>Mis citas</h1><p class="note">${esc(B.name)}</p>${prox.length && ant.length ? `<div class="seg" role="tablist" aria-label="Mis citas">${tab('prox', 'Próximas')}${tab('ant', 'Anteriores')}</div>` : ''}<div class="cis">${l.map(una).join('')}</div>${B.active ? '<button class="btn" data-home>Reservar otra cita</button>' : ''}${globo('txt idi')}</section>`)
}
function ics() {
  const z = d => new Date(d).toISOString().replace(/[-:]|\.\d+/g, ''), t = s => String(s || '').replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n')
  const s = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Citas//ES', 'BEGIN:VEVENT', `UID:${token}`, `DTSTAMP:${z(Date.now())}`, `DTSTART:${z(done.starts_at)}`, `DTEND:${z(done.ends_at)}`, `SUMMARY:${t(done.service_name + (L === 'es' ? ' en ' : ' - ') + B.name)}`, `LOCATION:${t(B.address)}`, ...(B.lat != null ? [`GEO:${B.lat};${B.lng}`] : []), `DESCRIPTION:${t(link())}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n')
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([s], { type: 'text/calendar' })); a.download = 'mi-cita.ics'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000)
}
const keep = () => { const f = $('#f'); if (f) form = { name: f.name.value, phone: readTel(f), email: f.email.value, notes: f.notes.value } }

document.addEventListener('click', async e => {
  const a = e.target.closest('a[href^="#"],a[data-demo]')
  if (a) { e.preventDefault(); return a.dataset.demo === undefined ? $(a.getAttribute('href'))?.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' }) : toast('Es una página de ejemplo.') }
  const b = e.target.closest('button'); if (!b) return
  const d = b.dataset
  if ('svc' in d) { svc = B.services.find(s => s.id === d.svc); pick() }
  else if ('day' in d) choose(d.day)
  else if ('slot' in d) {
    slot = window.__slots[d.slot]
    if (moving) {
      await busy(b, async () => {
        try { await ask(sb.rpc('change_my_appointment', { p_token: token, p_start: slot.iso })); moving = false; await limpia(); await manage('moved') }
        catch (x) { toast(say(x)); if (/too_late|not_found|page_inactive/.test(x?.message)) { moving = false; await limpia(); await manage() } else choose(day) }
      })
    } else details()
  }
  else if ('back' in d) history.back()
  else if ('home' in d) home(true)
  else if ('ics' in d) ics()
  else if ('savelink' in d) {
    if (navigator.share) navigator.share({ title: T('Mi cita'), url: link() }).catch(() => {})
    else { try { await navigator.clipboard.writeText(link()); toast('Link copiado') } catch { prompt(T('Copia tu link:'), link()) } }
  }
  else if ('mis' in d) location.href = `${location.pathname}?${slug}&citas`
  else if ('abre' in d) location.href = `${location.pathname}?${slug}&cita=${d.abre}${'mover' in d ? '&mover' : 'otra' in d ? '&otra' : ''}`
  else if ('otra' in d) otraVez()
  else if ('v' in d) { vista = d.v; pintaCitas() }
  else if ('move' in d) mueve()
  else if ('cancel' in d) {
    const r = await confirmSheet('¿Cancelar tu cita?', B.active ? 'Puedes cambiarla de día, o cancelarla ahora y volver a agendar cuando tú quieras.' : 'Tu lugar quedará libre para otra persona.', 'Cancelar cita', true, 'Dejarla como está', B.active ? 'Cambiar día u hora' : '')
    if (r === 'otra') sinCapas(mueve)
    else if (r) await busy(b, async () => { await ask(sb.rpc('change_my_appointment', { p_token: token })).catch(x => { if (sinSenal(x)) throw x; toast(say(x)) }); await manage() }) // si el negocio ya la había cambiado, se ve cómo quedó
  }
})
document.addEventListener('submit', async e => {
  e.preventDefault()
  if (e.target.dataset.agenda !== undefined) { svc = B.services.find(s => s.id === $('#sv').value); return svc && pick() }
  keep()
  const err = $('#err'), fail = (m, id) => { err.textContent = m; if (id) $(id).focus() }
  err.textContent = ''
  if (form.name.trim().length < 2) return fail('Escribe tu nombre.', '#nm')
  if (malTel(form.phone)) return fail(malTel(form.phone), '#ph')
  if (form.email && !/^\S+@\S+\.\S+$/.test(form.email.trim())) return fail('Revisa tu correo.', '#em')
  if (preview) return fail('Esto es una vista previa: aquí no se guardan reservas.')
  const b = $('#f button[type=submit]')
  if (b.classList.contains('busy')) return
  intento ||= uid()
  await busy(b, async () => {
    try {
      const r = await ask(sb.rpc('book_appointment', { p_token: intento, p_slug: slug, p_service: svc.id, p_start: slot.iso, p_name: form.name, p_phone: form.phone, p_email: form.email, p_notes: form.notes })).catch(async x => {
        // Se cortó la señal: puede que sí haya quedado. Se pregunta antes de decir que falló
        const c = sinSenal(x) && await Promise.race([ask(sb.rpc('my_appointment', { p_token: intento })).catch(() => 0), wait(8000)]); if (c) return { token: intento, starts_at: c.starts_at }; throw x
      })
      if (+new Date(r.starts_at) !== +new Date(slot.iso)) setTimeout(toast, 400, 'Tu primer intento sí se guardó. Si quieres otra hora, cámbiala aquí.')
      token = r.token; intento = vuelve = null; await limpia(); history.replaceState(null, '', link()); await manage('new')
    } catch (x) {
      if (token) return blank('Tu cita quedó reservada', 'No pudimos mostrarla, pero ya está guardada. Vuelve a cargar la página para verla.', true)
      if (/slot_taken/.test(x?.message)) { toast(say(x)); history.back() } else fail(say(x))
    }
  })
})
Promise.resolve(window.estilos?.()).then(() => start())
