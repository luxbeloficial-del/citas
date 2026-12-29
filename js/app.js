import { APP, sb, esc, ico, $, $$, ask, say, toast, busy, sheet, closeSheets, confirmSheet, copy, wait, calm, DESIGNS, designFor, COUNTRIES, guess, myTz, telField, readTel, wa, digits, DAYS, dayKey, time, addDays, weekday, fmtDay, hhmm, dur, money, price, initials } from './common.js'
import { auth, stopAuth } from './auth.js'

const app = $('#app')
const BASE = location.origin + location.pathname.replace(/[^/]*$/, '')
const S = { user: null, biz: null, services: [], hours: [], off: [], clients: [], appts: [], notes: [], day: null, q: '' }
const tz = () => S.biz?.timezone || myTz()
const today = () => dayKey(Date.now(), tz())
const link = () => `${BASE}r/?${S.biz.slug}`
const cur = () => S.biz?.currency || 'MXN'
const LIVE = ['pending', 'confirmed']
const STATUS = { pending: 'Por confirmar', confirmed: 'Confirmada', completed: 'Terminada', cancelled: 'Cancelada', no_show: 'No asistió' }

// ---------- Datos ----------
async function load() {
  const biz = await ask(sb.from('businesses').select('*').maybeSingle())
  S.biz = biz
  if (biz) {
    const since = new Date(Date.now() - 180 * 864e5).toISOString()
    ;[S.services, S.hours, S.off, S.clients, S.appts, S.notes] = await Promise.all([
      ask(sb.from('services').select('*').order('created_at')), ask(sb.from('business_hours').select('*').order('weekday').order('opens')),
      ask(sb.from('time_off').select('*').order('start_date')), ask(sb.from('clients').select('*').order('name').limit(1000)),
      ask(sb.from('appointments').select('*').gte('starts_at', since).order('starts_at', { ascending: false }).limit(1000)),
      ask(sb.from('notifications').select('*').order('created_at', { ascending: false }).limit(60))])
    S.appts.reverse()
  }
  S.day ||= today()
}
let chan, reT
function live() {
  if (!S.biz || chan) return
  const again = p => {
    if (p.table === 'notifications' && p.eventType === 'INSERT') toast(`${p.new.title}: ${p.new.body}`)
    clearTimeout(reT); reT = setTimeout(refresh, 250)
  }
  const f = `business_id=eq.${S.biz.id}`
  chan = sb.channel('negocio').on('postgres_changes', { event: '*', schema: 'public', table: 'appointments', filter: f }, again).on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'notifications', filter: f }, again).subscribe()
}
async function refresh() { if (!S.user) return; try { await load(); draw() } catch (e) { console.warn(e) } }
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.user && $('.shell')) refresh() })

// ---------- Rutas ----------
const TABS = [['reservas', 'Reservas', 'calendar-days'], ['disenos', 'Diseños', 'palette'], ['clientes', 'Clientes', 'users'], ['menu', 'Menú', 'menu']]
const route = () => { const [a, b] = location.hash.replace(/^#\/?/, '').split('/'); return { name: a || 'reservas', id: b } }
const go = h => { closeSheets(); location.hash = '#/' + h }
let lastTab = 'reservas', depth = 0
function back() { if (depth > 0) history.back(); else go(lastTab) }
addEventListener('hashchange', () => { if (S.user && $('.shell')) paint() })

function shell() {
  app.innerHTML = `<div class="shell"><main id="tab"></main><nav class="tabs" aria-label="Secciones">${TABS.map(([id, n, i]) => `<button data-tab="${id}">${id === 'menu' ? '<span class="rays" aria-hidden="true"><i></i><i></i><i></i></span>' : ico(i, 24)}<span>${n}</span></button>`).join('')}</nav></div><div id="panel" hidden></div>`
  paint(true)
}
function paint(first) {
  const r = route(), isTab = r.name in tabs, p = $('#panel')
  if (isTab) {
    const change = lastTab !== r.name || first
    lastTab = r.name
    if (!p.hidden) { depth = Math.max(0, depth - 1); p.classList.remove('on'); $('.shell').classList.remove('under'); setTimeout(() => { if (route().name in tabs) { p.hidden = true; p.innerHTML = '' } }, calm() ? 0 : 340) }
    drawTab(change)
  } else if (panels[r.name]) {
    if (first) drawTab(true)
    const was = !p.hidden && p.classList.contains('on')
    if (!first) depth = was && p.dataset.at === location.hash ? depth : depth + 1
    drawPanel(true)
    p.hidden = false; p.offsetWidth; p.classList.add('on'); $('.shell').classList.add('under')
    const h = $('h1', p); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }) }
  } else go('reservas')
}
function drawTab(anim) {
  const t = $('#tab'), y = t.scrollTop, st = $('.strip', t)?.scrollLeft
  t.innerHTML = tabs[lastTab]()
  $$('[data-tab]').forEach(b => b.dataset.tab === lastTab ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'))
  if (anim) { t.scrollTop = 0; t.classList.remove('enter'); t.offsetWidth; t.classList.add('enter') } else { t.classList.remove('enter'); t.scrollTop = y }
  if (lastTab === 'reservas') { if (st != null && !anim) $('.strip').scrollLeft = st; else center(false) }
}
function drawPanel(force) {
  const p = $('#panel'), r = route()
  if (!panels[r.name] || (!force && $('form', p))) return
  const same = p.dataset.at === location.hash, y = $('.scroll', p)?.scrollTop
  p.innerHTML = panels[r.name](r.id); p.dataset.at = location.hash
  if (same && y) $('.scroll', p).scrollTop = y
  after[r.name]?.(p)
}
function draw() { if (!$('.shell')) return; drawTab(false); if (!$('#panel').hidden) drawPanel(false) }

// ---------- Piezas ----------
const top = (title, right = '') => `<header class="top"><button class="round" data-a="back" aria-label="Volver">${ico('chevron-left', 24)}</button><h1>${esc(title)}</h1><div class="right">${right}</div></header>`
const rec = (n, c = '') => `<img class="rec ${c}" src="img/r/${n}.webp" alt="" decoding="async">`
// Foto recortada y una línea al inicio de cada sección
const PIEZAS = {
  'Mi negocio': ['negocio', 'Estos datos salen en tu página.'],
  Fotos: ['fotos', 'La primera es tu portada y las demás salen en la galería. Si no subes ninguna, usamos fotos de muestra.'],
  Servicios: ['servicio', 'Lo que ofreces, con su duración y su precio.'],
  Horario: ['horario', 'Tus clientes solo ven horas libres en estos días.'],
  'Días libres': ['lentes', 'Cierra tu agenda cuando no vas a atender.'],
  'Reglas de reserva': ['reglas', 'Tú decides cómo y cuándo te reservan.'],
  Reportes: ['reportes', 'Elige otro mes en el calendario para ver sus números.'],
  Ayuda: ['ayuda', 'Respuestas a las dudas más comunes.']
}
const pieza = t => PIEZAS[t] ? `<div class="pieza"><p>${PIEZAS[t][1]}</p>${rec(PIEZAS[t][0])}</div>` : ''
const screen = (title, body, right) => `${top(title, right)}<div class="scroll"><div class="wrap">${body.includes('class="empty"') ? '' : pieza(title)}${body}</div></div>`
const VACIO = { 'calendar-days': 'silla', users: 'clientes', store: 'negocio', camera: 'fotos', scissors: 'servicio', bell: 'avisos' }
const empty = (icon, h, p, btn = '') => `<div class="empty">${rec(VACIO[icon])}<h3>${esc(h)}</h3><p>${esc(p)}</p>${btn}</div>`
const avatar = (n, img) => `<span class="av">${img ? `<img src="${esc(img)}" alt="">` : esc(initials(n))}</span>`
const field = (id, label, input, hint = '') => `<div class="field"><label for="${id}">${label}</label>${input}${hint ? `<p class="hint">${hint}</p>` : ''}</div>`
const badge = s => `<span class="badge ${s}">${STATUS[s]}</span>`
const row = (icon, title, sub, act, extra = '') => `<button class="row" ${act}>${ico(icon)}<span><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</span>${extra}${ico('chevron-right', 18)}</button>`
const select = (id, name, opts, v) => `<select id="${id}" name="${name}">${opts.map(([k, t]) => `<option value="${k}"${String(k) === String(v) ? ' selected' : ''}>${t}</option>`).join('')}</select>`
const apptRow = (a, date) => `<button class="appt ${a.status}" data-a="appt" data-id="${a.id}"><time>${date ? `<b>${fmtDay(dayKey(a.starts_at, tz()), { day: 'numeric', month: 'short' })}</b>` : ''}${date ? `<small>${time(a.starts_at, tz())}</small>` : `<b>${time(a.starts_at, tz())}</b><small>${dur(a.duration_min)}</small>`}</time><span><b>${esc(a.client_name)}</b><small>${esc(a.service_name)}</small></span>${a.status === 'confirmed' ? '' : badge(a.status)}</button>`

// ---------- Guía de activación ----------
function steps() {
  const b = S.biz
  return [
    { t: 'Ponle nombre a tu negocio', d: 'Nombre, teléfono y dirección. También eliges cómo se lee tu link.', b: 'Agregar mis datos', im: 'negocio', go: 'negocio', ok: !!b },
    { t: 'Agrega tus servicios', d: 'Qué ofreces, cuánto dura y cuánto cuesta. Con uno ya puedes empezar.', b: 'Agregar servicio', im: 'servicio', go: 'servicios', ok: S.services.some(s => s.active) },
    { t: 'Marca tu horario', d: 'Tus clientes solo verán horas libres dentro de los días que atiendes.', b: 'Poner horario', im: 'horario', go: 'horario', ok: S.hours.length > 0 },
    { t: 'Elige el diseño de tu página', d: 'Belleza, barbería, estética, spa o salud. Puedes cambiarlo cuando quieras.', b: 'Ver diseños', go: 'disenos', ok: !!b?.design },
    { t: 'Define tus reglas', d: 'Con cuánta anticipación reservan, hasta cuándo cancelan y si confirmas tú cada cita.', b: 'Revisar reglas', im: 'reglas', go: 'reglas', ok: !!b?.rules_done },
    { t: 'Activa tu link', d: 'Tu página queda abierta y empiezas a recibir reservas.', b: 'Activar mi link', im: 'clientes', act: 'activate', ok: !!b?.active }
  ]
}
let openStep = null
function guide() {
  const st = steps(), n = st.filter(s => s.ok).length, next = st.findIndex(s => !s.ok), open = openStep ?? next
  return `<section class="card guide"><div class="g-head"><h2>Activa tu link de reservas</h2><p>${n ? `${n} de ${st.length} pasos listos` : 'Son seis pasos cortos. Ve uno por uno.'}</p><div class="prog" role="progressbar" aria-valuenow="${n}" aria-valuemin="0" aria-valuemax="${st.length}" aria-label="Pasos listos"><i style="transform:scaleX(${n / st.length})"></i></div></div>
  <ol>${st.map((s, i) => { const lock = !s.ok && i > next
    return `<li class="${s.ok ? 'ok' : ''} ${i === open ? 'open' : ''} ${lock ? 'lock' : ''}"><button class="g-row" data-a="step" data-i="${i}" ${lock ? 'disabled' : ''} aria-expanded="${i === open}"><span class="dot">${s.ok ? ico('check', 14) : ''}</span>${s.t}${s.ok ? '<span class="vh">, listo</span>' : ''}</button><div class="g-body"><div>${s.im ? rec(s.im) : `<img class="rec hoja" src="img/disenos/${S.biz ? designFor(S.biz.category) : 'belleza'}.jpg" alt="">`}<p>${s.d}</p><button class="btn small ${s.ok ? 'line' : ''}" ${i === open ? '' : 'tabindex="-1"'} ${s.act ? `data-a="${s.act}"` : `data-go="${s.go}"`}>${s.ok ? 'Editar' : s.b}</button></div></div></li>` }).join('')}</ol></section>`
}
const linkCard = () => `<section class="card linkc"><div><p class="on-dot">Recibiendo reservas</p><a href="${esc(link())}" target="_blank" rel="noopener">${esc(link().replace(/^https?:\/\//, ''))}</a></div><button class="round" data-a="copy" aria-label="Copiar link">${ico('copy', 20)}</button><button class="round" data-a="share" aria-label="Compartir link">${ico('share-2', 20)}</button></section>`

// ---------- Pestañas ----------
const unread = () => S.notes.filter(n => !n.read_at).length
const tabs = {
  reservas() {
    const t = today(), n = unread(), list = S.appts.filter(a => dayKey(a.starts_at, tz()) === S.day), on = list.filter(a => a.status !== 'cancelled'), pend = S.appts.filter(a => a.status === 'pending' && new Date(a.starts_at) > Date.now())
    const has = new Set(S.appts.filter(a => a.status !== 'cancelled').map(a => dayKey(a.starts_at, tz())))
    const ds = []; for (let i = -14; i <= 90; i++) ds.push(addDays(t, i)); if (!ds.includes(S.day)) S.day = t
    const total = on.filter(a => a.status !== 'no_show').reduce((s, a) => s + Number(a.price), 0)
    return `<header class="home"><button data-go="perfil" aria-label="Mi perfil">${avatar(S.biz?.name || S.user.email, S.biz?.logo)}</button><button class="search" data-go="buscar">${ico('search', 19)}<span>Buscar citas o clientes</span></button><button class="round bell" data-go="notificaciones" aria-label="Notificaciones${n ? `, ${n} sin leer` : ''}">${ico('bell', 23)}${n ? `<i>${n > 9 ? '9+' : n}</i>` : ''}</button></header>
    <div class="cal"><div class="cal-h"><h1>${fmtDay(S.day, { month: 'long', year: 'numeric' })}</h1>${S.day !== t ? '<button class="txt" data-a="today">Ir a hoy</button>' : ''}</div>
    <div class="strip">${ds.map(k => `<button data-a="day" data-k="${k}" aria-pressed="${k === S.day}" class="${k === t ? 'today' : ''}" aria-label="${fmtDay(k)}${has.has(k) ? ', con citas' : ''}"><small>${fmtDay(k, { weekday: 'short' }).slice(0, 3)}</small><b>${+k.slice(8)}</b><i class="${has.has(k) ? 'has' : ''}"></i></button>`).join('')}</div></div>
    <div class="wrap">${S.biz?.active ? linkCard() : guide()}
    ${pend.length ? `<section class="card"><h2 class="ch">Por confirmar (${pend.length})</h2>${pend.slice(0, 5).map(a => apptRow(a, true)).join('')}</section>` : ''}
    <section class="card"><div class="ch"><div><h2>${S.day === t ? 'Hoy' : fmtDay(S.day)}</h2>${on.length ? `<p class="mute">${on.length} ${on.length === 1 ? 'cita' : 'citas'} · ${money(total, cur())}</p>` : ''}</div>${S.services.length ? `<button class="btn small line" data-a="newappt">${ico('plus', 18)}Nueva cita</button>` : ''}</div>
    ${list.length ? list.map(a => apptRow(a)).join('') : empty('calendar-days', 'Sin citas este día', S.biz?.active ? 'Comparte tu link para que te reserven.' : 'Cuando actives tu link, las reservas llegarán aquí.')}</section></div>`
  },
  disenos() {
    const rec = S.biz ? designFor(S.biz.category) : '', l = [...DESIGNS].sort((a, b) => (b.id === rec) - (a.id === rec))
    return `<header class="big"><h1>Tienda de diseños</h1><p>Páginas completas para tu negocio. Todas son gratis.</p></header>
    <div class="shop">${l.map(d => `<button class="item" data-go="diseno/${d.id}"><img src="img/disenos/${d.id}.jpg" alt="Página de ${d.name}" loading="lazy" width="390" height="560"><span><b>${d.name}</b>${S.biz?.design === d.id ? '<em>En uso</em>' : d.id === rec ? '<em class="rec">Para ti</em>' : ''}</span></button>`).join('')}</div>`
  },
  clientes() {
    return `<header class="big"><h1>Clientes</h1>${S.biz ? `<button class="round solid" data-a="editclient" aria-label="Agregar cliente">${ico('plus', 22)}</button>` : ''}</header><div class="wrap">
    ${S.clients.length ? `<div class="find">${ico('search', 19)}<input id="cq" type="search" placeholder="Buscar por nombre o teléfono" aria-label="Buscar clientes" value="${esc(S.q)}"></div><section class="card" id="clist">${clientList()}</section>` : `<section class="card">${empty('users', 'Aún no tienes clientes', S.biz ? 'Se guardan solos cuando alguien reserva. También puedes agregarlos tú.' : 'Primero ponle nombre a tu negocio en la guía de Reservas.')}</section>`}</div>`
  }
}
const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const match = (c, q) => norm(c.name).includes(norm(q)) || (digits(q).length > 2 && digits(c.phone).includes(digits(q)))
function clientList() {
  const l = S.clients.filter(c => !S.q || match(c, S.q))
  return l.length ? l.map(clientRow).join('') : `<p class="nores">Nadie coincide con “${esc(S.q)}”.</p>`
}
const clientRow = c => { const n = S.appts.filter(a => a.client_id === c.id && a.status !== 'cancelled').length; return `<button class="row" data-go="cliente/${c.id}">${avatar(c.name)}<span><b>${esc(c.name)}</b><small>${esc(c.phone || 'Sin teléfono')}</small></span><small class="mute">${n} ${n === 1 ? 'cita' : 'citas'}</small></button>` }

// ---------- Pantallas ----------
const CATS = ['Belleza', 'Barbería', 'Estética', 'Spa y masajes', 'Salud', 'Uñas', 'Tatuajes', 'Entrenamiento', 'Clases', 'Mascotas', 'Otro']
const fotoUrl = p => sb.storage.from('fotos').getPublicUrl(p).data.publicUrl
async function subirFoto(f) {
  const u = URL.createObjectURL(f), im = new Image(); im.src = u
  try { await im.decode() } catch { return null } finally { URL.revokeObjectURL(u) }
  const k = Math.min(1, 1600 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = im.width * k; c.height = im.height * k
  const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height)
  const p = `${S.user.id}/${crypto.randomUUID()}.jpg`, blob = await new Promise(ok => c.toBlob(ok, 'image/jpeg', .8))
  await ask(sb.storage.from('fotos').upload(p, blob, { contentType: 'image/jpeg', cacheControl: '31536000' })); return p
}
const slugify = s => norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-+$/, '')
let hoursDraft = null
const need = f => (...a) => S.biz ? f(...a) : screen('Falta un paso', `<section class="card">${empty('store', 'Primero ponle nombre a tu negocio', 'Es el primer paso y toma menos de un minuto.', '<button class="btn small" data-go="negocio">Agregar mis datos</button>')}</section>`)
const panels = {
  negocio() {
    const b = S.biz || {}, z = tz()
    return screen('Mi negocio', `<form data-f="negocio" class="card pad" novalidate>
      ${b.id ? `<div class="logoform">${avatar(b.name, b.logo)}<div><label class="btn small line" for="lg">${ico('camera', 18)}${b.logo ? 'Cambiar foto' : 'Poner foto o logo'}</label><input class="vh" id="lg" type="file" accept="image/*">${b.logo ? '<button type="button" class="txt" data-a="nologo">Quitar</button>' : ''}</div></div>` : ''}
      ${field('b-name', 'Nombre del negocio', `<input id="b-name" name="name" maxlength="60" autocomplete="organization" value="${esc(b.name)}">`)}
      ${field('b-slug', 'Tu link', `<div class="slug"><span>…/r/?</span><input id="b-slug" name="slug" maxlength="40" autocapitalize="none" autocorrect="off" spellcheck="false" value="${esc(b.slug)}"></div>`, `<span id="slug-msg">${b.active ? 'Si lo cambias, el link anterior deja de funcionar.' : 'Usa letras, números y guiones.'}</span>`)}
      ${field('b-cat', 'Tipo de negocio', select('b-cat', 'category', CATS.map(c => [c, c]), b.category || 'Otro'))}
      ${field('b-desc', 'Descripción <span>(opcional)</span>', `<textarea id="b-desc" name="description" rows="3" maxlength="300">${esc(b.description)}</textarea>`)}
      ${field('b-tel', 'WhatsApp del negocio <span>(opcional)</span>', telField('b-tel', b.phone, z), 'Aparece en tu página para que te escriban.')}
      ${field('b-dir', 'Dirección <span>(opcional)</span>', `<input id="b-dir" name="address" maxlength="160" autocomplete="street-address" value="${esc(b.address)}">`)}
      ${field('b-ig', 'Instagram <span>(opcional)</span>', `<input id="b-ig" name="instagram" maxlength="60" autocapitalize="none" placeholder="tunegocio" value="${esc(b.instagram)}">`)}
      ${field('b-cur', 'Moneda', select('b-cur', 'currency', [...new Set(COUNTRIES.map(c => c[2]))].map(c => [c, c]), b.currency || guess(z)[2]))}
      ${field('b-tz', 'Zona horaria', select('b-tz', 'timezone', [...new Set([z, myTz(), ...(Intl.supportedValuesOf?.('timeZone') || []).filter(t => /^(America|Europe|Atlantic)\//.test(t))])].map(t => [t, t.replace(/_/g, ' ')]), z))}
      <button class="btn" type="submit">Guardar</button></form>`)
  },
  fotos: need(() => { const f = S.biz.photos || []
    return screen('Fotos', `${f.length ? `<div class="fotos">${f.map((p, i) => `<figure><img src="${esc(fotoUrl(p))}" alt="Foto ${i + 1}">${i ? `<button class="btn small line" data-a="cover" data-p="${esc(p)}">Usar de portada</button>` : '<b>Portada</b>'}<button class="round" data-a="delfoto" data-p="${esc(p)}" aria-label="Quitar foto ${i + 1}">${ico('trash-2', 19)}</button></figure>`).join('')}</div>` : `<section class="card">${empty('camera', 'Sube fotos de tu negocio', 'Tu local, tu equipo trabajando y tus resultados.')}</section>`}
      ${f.length < 8 ? `<label class="btn" for="fts">${ico('plus', 20)}Agregar fotos</label><input class="vh" id="fts" type="file" accept="image/*" multiple>` : '<p class="hint out">Llegaste al máximo de 8 fotos.</p>'}`) }),
  servicios: need(() => screen('Servicios', `<section class="card">${S.services.length ? S.services.map(s => `<button class="row" data-a="editservice" data-id="${s.id}"><span><b>${esc(s.name)}</b><small>${dur(s.duration_min)}${s.buffer_min ? ` + ${dur(s.buffer_min)} de pausa` : ''}${s.active ? '' : ' · Oculto'}</small></span><b>${price(s.price, cur())}</b>${ico('chevron-right', 18)}</button>`).join('') : empty('scissors', 'Agrega tu primer servicio', 'Por ejemplo: corte, manicure, consulta o clase.')}</section><button class="btn" data-a="editservice">${ico('plus', 20)}Agregar servicio</button>`)),
  horario: need(() => {
    hoursDraft = [0, 1, 2, 3, 4, 5, 6].map(d => S.hours.filter(h => h.weekday === d).map(h => [h.opens.slice(0, 5), h.closes.slice(0, 5)]))
    if (!S.hours.length) for (const d of [1, 2, 3, 4, 5]) hoursDraft[d] = [['09:00', '18:00']]
    return screen('Horario', `<form data-f="horario" novalidate><section class="card" id="hrs">${hoursRows()}</section><p class="hint out">Para la hora de comida, agrega un segundo turno. Ejemplo: 9:00 a 14:00 y 16:00 a 19:00.</p><button class="btn" type="submit">Guardar horario</button></form>`)
  }),
  libres: need(() => screen('Días libres', `<form data-f="libre" class="card pad" novalidate><div class="duo">${field('o-a', 'Desde', `<input id="o-a" name="a" type="date" min="${today()}" value="${today()}">`)}${field('o-b', 'Hasta', `<input id="o-b" name="b" type="date" min="${today()}" value="${today()}">`)}</div>${field('o-r', 'Motivo <span>(solo lo ves tú)</span>', '<input id="o-r" name="reason" maxlength="80" placeholder="Vacaciones, feriado…">')}<button class="btn" type="submit">Bloquear estos días</button></form>
    ${S.off.filter(o => o.end_date >= today()).length ? `<section class="card">${S.off.filter(o => o.end_date >= today()).map(o => `<div class="row"><span><b>${fmtDay(o.start_date, { day: 'numeric', month: 'long' })}${o.end_date !== o.start_date ? ` al ${fmtDay(o.end_date, { day: 'numeric', month: 'long' })}` : ''}</b><small>${esc(o.reason || 'Cerrado')}</small></span><button class="round" data-a="deloff" data-id="${o.id}" aria-label="Quitar">${ico('trash-2', 20)}</button></div>`).join('')}</section>` : ''}<p class="hint out">Bloquear días no cancela las citas que ya tenías.</p>`)),
  reglas: need(() => { const b = S.biz; return screen('Reglas de reserva', `<form data-f="reglas" class="card pad" novalidate>
      ${field('r-c', 'Cuando alguien reserva', select('r-c', 'auto', [[1, 'Se confirma sola'], [0, 'Yo confirmo cada cita']], b.auto_confirm ? 1 : 0))}
      ${field('r-n', 'Anticipación mínima', select('r-n', 'min_notice_hours', [[0, 'Sin mínimo'], [1, '1 hora'], [2, '2 horas'], [4, '4 horas'], [12, '12 horas'], [24, '1 día'], [48, '2 días']], b.min_notice_hours))}
      ${field('r-d', 'Se puede reservar hasta', select('r-d', 'max_days_ahead', [[7, '1 semana antes'], [15, '15 días antes'], [30, '1 mes antes'], [45, 'Mes y medio antes'], [60, '2 meses antes'], [90, '3 meses antes']], b.max_days_ahead))}
      ${field('r-s', 'Mostrar horas cada', select('r-s', 'slot_step', [10, 15, 20, 30, 60].map(m => [m, dur(m)]), b.slot_step))}
      ${field('r-x', 'Cancelar o cambiar en línea', select('r-x', 'cancel_hours', [[0, 'Hasta que empiece la cita'], [2, 'Hasta 2 horas antes'], [6, 'Hasta 6 horas antes'], [12, 'Hasta 12 horas antes'], [24, 'Hasta 1 día antes'], [48, 'Hasta 2 días antes']], b.cancel_hours))}
      ${field('r-p', 'Mensaje para tus clientes <span>(opcional)</span>', `<textarea id="r-p" name="policy" rows="3" maxlength="400" placeholder="Ejemplo: llega 5 minutos antes de tu cita.">${esc(b.policy)}</textarea>`)}
      <button class="btn" type="submit">Guardar reglas</button></form>`) }),
  pagina: need(() => S.biz.active ? screen('Mi página', `<section class="card pad qr"><div id="qr"></div><a href="${esc(link())}" target="_blank" rel="noopener">${esc(link().replace(/^https?:\/\//, ''))}</a><div class="duo"><button class="btn line" data-a="copy">${ico('copy', 20)}Copiar</button><button class="btn" data-a="share">${ico('share-2', 20)}Compartir</button></div></section>
    <section class="card">${row('eye', 'Ver mi página', '', 'data-a="view"')}${row('palette', 'Cambiar diseño', DESIGNS.find(d => d.id === S.biz.design)?.name || 'Sin elegir', 'data-go="disenos"')}${row('camera', 'Fotos', 'Portada y galería de tu página', 'data-go="fotos"')}${row('qr-code', 'Descargar código QR', 'Para imprimir y ponerlo en tu local', 'data-a="dlqr"')}</section><button class="btn plain red" data-a="pause">Pausar mi página</button>`) : screen('Mi página', guide())),
  diseno(id) {
    const d = DESIGNS.find(x => x.id === id) || DESIGNS[0], used = S.biz?.design === d.id
    return `${top(d.name)}<div class="demo"><iframe title="Vista previa del diseño ${d.name}" src="r/?${S.biz ? `${S.biz.slug}&d=${d.id}` : `demo&d=${d.id}`}"></iframe></div><footer class="buy"><p>${d.text} <a href="r/?demo&d=${d.id}" target="_blank" rel="noopener">Ver en pantalla completa</a></p><button class="btn" data-a="usedesign" data-id="${d.id}" ${used ? 'disabled' : ''}>${used ? 'Ya lo estás usando' : 'Usar este diseño'}</button></footer>`
  },
  cliente: need(id => {
    const c = S.clients.find(x => x.id === id); if (!c) return screen('Cliente', `<section class="card">${empty('users', 'Este cliente ya no existe', 'Puede que lo hayas borrado.')}</section>`)
    const l = S.appts.filter(a => a.client_id === id).reverse(), done = l.filter(a => a.status === 'completed')
    return screen(c.name, `<section class="card pad who">${avatar(c.name)}<div class="nums"><div><b>${l.filter(a => a.status !== 'cancelled').length}</b><small>Citas</small></div><div><b>${money(done.reduce((s, a) => s + +a.price, 0), cur())}</b><small>Gastado</small></div><div><b>${l.filter(a => a.status === 'no_show').length}</b><small>Faltas</small></div></div>
      ${c.phone ? `<div class="duo"><a class="btn line" href="tel:+${digits(c.phone)}">${ico('phone', 20)}Llamar</a><a class="btn line" target="_blank" rel="noopener" href="${esc(wa(c.phone, `Hola ${c.name.split(' ')[0]}, te escribo de ${S.biz.name}.`))}">${ico('message-circle', 20)}WhatsApp</a></div>` : ''}
      ${c.email ? `<p>${esc(c.email)}</p>` : ''}${c.notes ? `<p class="mute">${esc(c.notes)}</p>` : ''}</section>
      <section class="card"><h2 class="ch">Historial</h2>${l.length ? l.map(a => apptRow(a, true)).join('') : empty('calendar-days', 'Sin citas todavía', 'Agéndale la primera.')}</section>${S.services.length ? `<button class="btn" data-a="newappt" data-client="${c.id}">${ico('plus', 20)}Nueva cita</button>` : ''}`, `<button class="round" data-a="editclient" data-id="${c.id}" aria-label="Editar cliente">${ico('pencil', 20)}</button>`)
  }),
  buscar: () => `<header class="top"><button class="round" data-a="back" aria-label="Volver">${ico('chevron-left', 24)}</button><h1 class="vh">Buscar</h1><div class="find">${ico('search', 19)}<input id="gq" type="search" placeholder="Nombre, teléfono o servicio" aria-label="Buscar"></div></header><div class="scroll"><div class="wrap" id="res">${results('')}</div></div>`,
  notificaciones: () => screen('Notificaciones', `<section class="card">${S.notes.length ? S.notes.map(n => `<button class="row note ${n.read_at ? '' : 'new'}" data-a="note" data-id="${n.appointment_id || ''}">${ico({ new: 'calendar-plus', cancelled: 'x', moved: 'clock-3' }[n.kind])}<span><b>${esc(n.title)}</b><small>${esc(n.body)}</small></span><small class="mute">${ago(n.created_at)}</small></button>`).join('') : empty('bell', 'Todo tranquilo por aquí', 'Te avisaremos cuando alguien reserve, cambie o cancele.')}</section>`),
  reportes: need(() => {
    const m = S.day.slice(0, 7), l = S.appts.filter(a => dayKey(a.starts_at, tz()).startsWith(m)), ok = l.filter(a => a.status === 'completed'), sum = ok.reduce((s, a) => s + +a.price, 0)
    const by = {}; l.filter(a => !['cancelled', 'no_show'].includes(a.status)).forEach(a => by[a.service_name] = (by[a.service_name] || 0) + 1)
    const topS = Object.entries(by).sort((a, b) => b[1] - a[1]).slice(0, 6), mx = topS[0]?.[1] || 1
    return screen('Reportes', `<section class="card pad"><p class="mute">Ingresos de citas terminadas, ${fmtDay(S.day, { month: 'long', year: 'numeric' }).toLowerCase()}</p><p class="huge">${money(sum, cur())}</p><div class="nums"><div><b>${l.length}</b><small>Reservas</small></div><div><b>${ok.length}</b><small>Terminadas</small></div><div><b>${l.filter(a => a.status === 'cancelled').length}</b><small>Canceladas</small></div><div><b>${l.filter(a => a.status === 'no_show').length}</b><small>Faltas</small></div></div></section>
      <section class="card pad"><h2>Servicios más pedidos</h2>${topS.length ? `<ul class="bars">${topS.map(([n, c]) => `<li><span>${esc(n)}</span><b>${c}</b><i style="width:${c / mx * 100}%"></i></li>`).join('')}</ul>` : '<p class="mute">Cuando tengas citas este mes, las verás aquí.</p>'}</section><p class="hint out">Marca tus citas como terminadas para que cuenten en los ingresos.</p>`)
  }),
  perfil: () => screen('Perfil', `<section class="card pad me">${avatar(S.biz?.name || S.user.email, S.biz?.logo)}<h2>${esc(S.biz?.name || 'Tu negocio')}</h2><p class="mute">${esc(S.user.email)}</p></section><section class="card">${row('store', 'Datos del negocio', 'Nombre, foto, contacto y link', 'data-go="negocio"')}${row('link-2', 'Mi página', S.biz?.active ? 'Activa' : 'Sin activar', 'data-go="pagina"')}</section><section class="card">${row('pencil', 'Cambiar contraseña', '', 'data-a="password"')}${row('log-out', 'Cerrar sesión', '', 'data-a="logout"')}</section><button class="btn plain red" data-a="delaccount">Eliminar mi cuenta</button>`),
  ayuda: () => screen('Ayuda', `<section class="card faq">${[
    ['¿Cómo recibo reservas?', 'Termina los pasos de la guía, activa tu link y compártelo en WhatsApp, Instagram o con el código QR.'],
    ['¿Pueden reservar dos personas a la misma hora?', 'No. En cuanto alguien toma una hora, deja de aparecer para los demás.'],
    ['¿Tengo que guardar a mis clientes a mano?', 'No. Se guardan solos al reservar, y si vuelven con el mismo teléfono no se repiten.'],
    ['¿Cómo cierro un día?', 'En Menú, entra a Días libres y elige las fechas.'],
    ['¿Mis clientes necesitan una cuenta?', 'No. Solo dejan su nombre y teléfono. Con el link de su cita pueden cambiarla o cancelarla.'],
    ['¿Cómo dejo de recibir reservas por un tiempo?', 'En Mi página, toca Pausar mi página. Tus datos y citas se quedan guardados.']
  ].map(([q, a]) => `<details><summary>${q}${ico('chevron-down', 20)}</summary><p>${a}</p></details>`).join('')}</section>`)
}
const ago = d => { const m = (Date.now() - new Date(d)) / 6e4; return m < 1 ? 'Ahora' : m < 60 ? `${m | 0} min` : m < 1440 ? `${m / 60 | 0} h` : `${m / 1440 | 0} d` }
function results(q) {
  if (q.trim().length < 2) return '<p class="nores">Escribe al menos dos letras.</p>'
  const c = S.clients.filter(x => match(x, q)).slice(0, 20), a = S.appts.filter(x => norm(x.client_name).includes(norm(q)) || norm(x.service_name).includes(norm(q))).slice(-30).reverse()
  return (c.length ? `<section class="card"><h2 class="ch">Clientes</h2>${c.map(clientRow).join('')}</section>` : '') + (a.length ? `<section class="card"><h2 class="ch">Citas</h2>${a.map(x => apptRow(x, true)).join('')}</section>` : '') || `<p class="nores">Nada coincide con “${esc(q)}”.</p>`
}
function hoursRows() {
  return [1, 2, 3, 4, 5, 6, 0].map(d => { const h = hoursDraft[d]; return `<div class="hday"><label class="sw"><input type="checkbox" data-hd="${d}" ${h.length ? 'checked' : ''}><i></i><span>${DAYS[d]}</span></label>${h.length ? `<div class="turns">${h.map((t, i) => `<div><input type="time" step="300" data-h="${d}-${i}-0" value="${t[0]}" aria-label="${DAYS[d]}, abre"><span>a</span><input type="time" step="300" data-h="${d}-${i}-1" value="${t[1]}" aria-label="${DAYS[d]}, cierra">${i ? `<button type="button" class="round" data-a="delturn" data-d="${d}" data-i="${i}" aria-label="Quitar turno">${ico('x', 18)}</button>` : h.length < 3 ? `<button type="button" class="round" data-a="addturn" data-d="${d}" aria-label="Agregar otro turno el ${DAYS[d]}">${ico('plus', 18)}</button>` : '<span></span>'}</div>`).join('')}${d === 1 ? '<button type="button" class="txt" data-a="copyday">Copiar a los demás días abiertos</button>' : ''}</div>` : '<p class="mute">Cerrado</p>'}</div>` }).join('')
}
function qr() { const q = window.qrcode(0, 'M'); q.addData(link()); q.make(); return q }
const after = {
  pagina: p => { const e = $('#qr', p); if (e) e.innerHTML = qr().createSvgTag({ cellSize: 5, margin: 0, scalable: true }) },
  buscar: p => setTimeout(() => $('#gq', p)?.focus(), 350),
  async notificaciones() { if (!unread()) return; const n = new Date().toISOString(); const { error } = await sb.from('notifications').update({ read_at: n }).is('read_at', null); if (!error) { S.notes.forEach(x => x.read_at ||= n); drawTab(false) } }
}

// ---------- Hojas ----------
function menuSheet() {
  const m = [['negocio', 'Datos del negocio', 'negocio'], ['servicio', 'Servicios', 'servicios'], ['horario', 'Horario', 'horario'], ['fotos', 'Fotos', 'fotos'], ['reglas', 'Reglas de reserva', 'reglas'], ['lentes', 'Días libres', 'libres'], ['reportes', 'Reportes', 'reportes'], ['ayuda', 'Ayuda', 'ayuda']]
  const g = [[['link-2', 'Mi página', 'pagina'], ['user', 'Perfil', 'perfil'], ['bell', 'Notificaciones', 'notificaciones']]]
  const o = sheet(`<h2>Menú</h2><div class="mosaico">${m.map(([i, n, h]) => `<button data-go="${h}"><b>${n}</b>${rec(i)}</button>`).join('')}</div><div class="menu">${g.map(l => `<div>${l.map(([i, n, h]) => `<button data-go="${h}">${ico(i)}<span>${n}</span>${h === 'notificaciones' && unread() ? `<i>${unread()}</i>` : ''}</button>`).join('')}</div>`).join('')}<div><button data-a="logout">${ico('log-out')}<span>Cerrar sesión</span></button></div></div>`, 'Menú')
  const t = $('[data-tab=menu]'); t.classList.add('x'); const c = o.close; o.close = () => { t.classList.remove('x'); c() }; $('.shade', o.el).onclick = o.close
}
function apptSheet(id) {
  const a = S.appts.find(x => x.id === id); if (!a) return toast('Esa cita ya no está disponible.')
  const c = S.clients.find(x => x.id === a.client_id), day = fmtDay(dayKey(a.starts_at, tz())), t = time(a.starts_at, tz()), b = (s, n, k = '') => `<button class="btn ${k}" data-a="status" data-id="${a.id}" data-s="${s}">${n}</button>`
  const msg = a.status === 'pending' ? `Hola ${a.client_name.split(' ')[0]}, recibimos tu solicitud de ${a.service_name} para el ${day} a las ${t}.` : `Hola ${a.client_name.split(' ')[0]}, te recordamos tu cita de ${a.service_name} el ${day} a las ${t} en ${S.biz.name}.${a.source === 'online' ? ` Para cambiarla o cancelarla: ${link()}&cita=${a.token}` : ''}`
  sheet(`${badge(a.status)}<h2>${esc(a.client_name)}</h2><p class="mute">${esc(a.service_name)} · ${price(a.price, cur())}</p><div class="when"><b>${day}</b><span>${t} a ${time(a.ends_at, tz())}</span></div>${a.notes ? `<p class="quote">${esc(a.notes)}</p>` : ''}
    ${c?.phone ? `<div class="duo"><a class="btn line" href="tel:+${digits(c.phone)}">${ico('phone', 20)}Llamar</a><a class="btn line" target="_blank" rel="noopener" href="${esc(wa(c.phone, msg))}">${ico('message-circle', 20)}${a.status === 'confirmed' ? 'Recordar' : 'WhatsApp'}</a></div>` : ''}
    <div class="stack">${a.status === 'pending' ? b('confirmed', 'Confirmar cita') + b('cancelled', 'Rechazar', 'plain red') : a.status === 'confirmed' ? b('completed', 'Marcar como terminada') + `<div class="duo">${b('no_show', 'No asistió', 'line')}${b('cancelled', 'Cancelar cita', 'line red')}</div>` : a.status === 'cancelled' ? b('confirmed', 'Volver a agendar', 'line') : b('confirmed', 'Volver a confirmada', 'line')}
    ${c ? `<button class="btn plain" data-go="cliente/${c.id}">Ver cliente</button>` : ''}</div>`, 'Detalle de la cita')
}
// La foto recortada se asoma por arriba de la hoja
function asoma(n, html, label) {
  const o = sheet(html, label); o.el.classList.add('con'); $('section', o.el).insertAdjacentHTML('afterbegin', rec(n, 'asoma')); return o
}
function serviceSheet(id) {
  const s = S.services.find(x => x.id === id) || { duration_min: 60, buffer_min: 0, price: '', active: true }, mins = [15, 20, 30, 40, 45, 60, 75, 90, 105, 120, 150, 180, 240, 300, 360]
  asoma('servicio', `<h2>${id ? 'Editar servicio' : 'Nuevo servicio'}</h2><form data-f="servicio" data-id="${id || ''}" novalidate>${field('s-n', 'Nombre', `<input id="s-n" name="name" maxlength="60" value="${esc(s.name)}" placeholder="Corte de cabello">`)}
    <div class="duo">${field('s-p', `Precio (${cur()})`, `<input id="s-p" name="price" inputmode="decimal" value="${s.price === '' ? '' : +s.price}" placeholder="0">`)}${field('s-d', 'Duración', select('s-d', 'duration_min', [...new Set([...mins, s.duration_min])].sort((a, b) => a - b).map(m => [m, dur(m)]), s.duration_min))}</div>
    ${field('s-b', 'Pausa después', select('s-b', 'buffer_min', [0, 5, 10, 15, 20, 30, 45, 60].map(m => [m, m ? dur(m) : 'Sin pausa']), s.buffer_min), 'Tiempo para limpiar o prepararte antes del siguiente cliente.')}
    ${field('s-f', 'Foto <span>(opcional)</span>', `<div class="sfoto">${s.photo ? `<img src="${esc(fotoUrl(s.photo))}" alt="">` : ''}<input id="s-f" name="foto" type="file" accept="image/*"></div>`, 'Si no subes una, usamos una de muestra según el nombre del servicio.')}
    ${field('s-t', 'Descripción <span>(opcional)</span>', `<textarea id="s-t" name="description" rows="2" maxlength="200">${esc(s.description)}</textarea>`)}
    <label class="sw line"><input type="checkbox" name="active" ${s.active ? 'checked' : ''}><i></i><span>Mostrar en mi página</span></label>
    <div class="stack"><button class="btn" type="submit">Guardar</button>${id ? `<button type="button" class="btn plain red" data-a="delservice" data-id="${id}">Eliminar servicio</button>` : ''}</div></form>`, 'Servicio')
}
function clientSheet(id) {
  const c = S.clients.find(x => x.id === id) || {}
  asoma('cliente', `<h2>${id ? 'Editar cliente' : 'Nuevo cliente'}</h2><form data-f="cliente" data-id="${id || ''}" novalidate>${field('c-n', 'Nombre', `<input id="c-n" name="name" maxlength="80" value="${esc(c.name)}">`)}${field('c-t', 'Teléfono', telField('c-t', c.phone, tz()))}${field('c-e', 'Correo <span>(opcional)</span>', `<input id="c-e" name="email" type="email" maxlength="120" value="${esc(c.email)}">`)}${field('c-o', 'Notas <span>(solo las ves tú)</span>', `<textarea id="c-o" name="notes" rows="3" maxlength="500">${esc(c.notes)}</textarea>`)}<div class="stack"><button class="btn" type="submit">Guardar</button>${id ? `<button type="button" class="btn plain red" data-a="delclient" data-id="${id}">Eliminar cliente</button>` : ''}</div></form>`, 'Cliente')
}
function bookSheet(clientId) {
  asoma('cita', `<h2>Nueva cita</h2><form data-f="cita" novalidate>${field('n-c', 'Cliente', select('n-c', 'client', [['', 'Cliente nuevo'], ...S.clients.map(c => [c.id, esc(c.name)])], clientId || ''))}
    <div id="n-new" ${clientId ? 'hidden' : ''}>${field('n-n', 'Nombre', '<input id="n-n" name="name" maxlength="80">')}${field('n-t', 'Teléfono <span>(opcional)</span>', telField('n-t', '', tz()))}</div>
    ${field('n-s', 'Servicio', select('n-s', 'service', S.services.map(s => [s.id, `${esc(s.name)} · ${dur(s.duration_min)}`])))}
    <div class="duo">${field('n-d', 'Día', `<input id="n-d" name="date" type="date" value="${S.day}">`)}${field('n-h', 'Hora', '<input id="n-h" name="time" type="time" step="300" value="10:00">')}</div>
    ${field('n-o', 'Notas <span>(opcional)</span>', '<textarea id="n-o" name="notes" rows="2" maxlength="500"></textarea>')}<button class="btn" type="submit">Agendar</button></form>`, 'Nueva cita')
}
function liveSheet() {
  asoma('clientes', `<div class="yay"><h2>Tu link ya está activo</h2><p class="mute">Compártelo donde te encuentran tus clientes.</p><p class="url">${esc(link().replace(/^https?:\/\//, ''))}</p></div><div class="stack"><button class="btn" data-a="share">${ico('share-2', 20)}Compartir</button><button class="btn line" data-a="copy">${ico('copy', 20)}Copiar link</button><button class="btn plain" data-a="view">Ver mi página</button></div>`, 'Link activo')
}

// ---------- Acciones ----------
function center(smooth) { const st = $('.strip'), b = $('[aria-pressed=true]', st); if (b) st.scrollTo({ left: b.offsetLeft - st.clientWidth / 2 + b.offsetWidth / 2, behavior: smooth && !calm() ? 'smooth' : 'auto' }) }
function setDay(k) { S.day = k; drawTab(false); center(true); const c = $$('#tab .card').at(-1); c?.classList.add('swap') }
async function saveBiz(v) { S.biz = await ask(sb.from('businesses').update(v).eq('id', S.biz.id).select().single()) }
const acts = {
  back, today: () => setDay(today()), day: d => setDay(d.k),
  step(d) {
    const i = +d.i, next = steps().findIndex(s => !s.ok); openStep = (openStep ?? next) === i ? -1 : i
    $$('.guide li').forEach((li, n) => { const on = n === openStep; li.classList.toggle('open', on); $('.g-row', li).setAttribute('aria-expanded', on); $('.btn', li).tabIndex = on ? 0 : -1 })
  },
  appt: d => apptSheet(d.id), note: d => d.id && apptSheet(d.id),
  newappt: d => bookSheet(d.client), editservice: d => serviceSheet(d.id), editclient: d => clientSheet(d.id),
  copy: () => copy(link()), view: () => open(link(), '_blank', 'noopener'),
  share: () => navigator.share ? navigator.share({ title: S.biz.name, text: `Reserva tu cita en ${S.biz.name}`, url: link() }).catch(() => {}) : copy(link()),
  async activate() { await saveBiz({ active: true }); openStep = null; draw(); liveSheet() },
  async pause() { if (await confirmSheet('¿Pausar tu página?', 'Nadie podrá reservar hasta que la actives otra vez. Tus citas se quedan.', 'Pausar')) { await saveBiz({ active: false }); go('reservas'); drawTab(false); toast('Tu página está en pausa') } },
  dlqr() { const u = qr().createDataURL(16, 64), a = document.createElement('a'); a.href = u; a.download = `qr-${S.biz.slug}.gif`; a.click() },
  async usedesign(d) {
    if (!S.biz) { toast('Primero ponle nombre a tu negocio'); return go('negocio') }
    await saveBiz({ design: d.id }); toast(`Tu página ahora usa ${DESIGNS.find(x => x.id === d.id).name}`); drawTab(false); openStep = null; go(S.biz.active ? 'disenos' : 'reservas')
  },
  async status(d) {
    if (d.s === 'cancelled' && !await confirmSheet('¿Cancelar esta cita?', 'La hora quedará libre. Avísale a tu cliente por WhatsApp o llamada.', 'Sí, cancelar')) return
    const r = await ask(sb.from('appointments').update({ status: d.s }).eq('id', d.id).select().single())
    S.appts = S.appts.map(a => a.id === r.id ? r : a); closeSheets(); draw(); toast(`Cita: ${STATUS[d.s].toLowerCase()}`)
  },
  async delservice(d) { if (!await confirmSheet('¿Eliminar este servicio?', 'Las citas que ya tienes no se borran.', 'Eliminar')) return; const f = S.services.find(s => s.id === d.id)?.photo; await ask(sb.from('services').delete().eq('id', d.id)); if (f) sb.storage.from('fotos').remove([f]); await load(); closeSheets(); drawPanel(true); drawTab(false) },
  async delclient(d) { if (!await confirmSheet('¿Eliminar este cliente?', 'Se borran sus datos de contacto y notas. Sus citas siguen en tu agenda.', 'Eliminar')) return; await ask(sb.from('clients').delete().eq('id', d.id)); await load(); go('clientes'); drawTab(false) },
  async deloff(d) { await ask(sb.from('time_off').delete().eq('id', d.id)); await load(); drawPanel(true) },
  async cover(d) { await saveBiz({ photos: [d.p, ...S.biz.photos.filter(p => p !== d.p)] }); drawPanel(true) },
  async delfoto(d) { if (!await confirmSheet('¿Quitar esta foto?', 'Dejará de verse en tu página.', 'Quitar')) return; await saveBiz({ photos: S.biz.photos.filter(p => p !== d.p) }); drawPanel(true); await sb.storage.from('fotos').remove([d.p]) },
  async nologo() { await saveBiz({ logo: null }); drawPanel(true); drawTab(false) },
  addturn(d) {
    const h = hoursDraft[d.d]
    if (h.length === 1 && h[0][0] < '14:00' && h[0][1] > '16:00') { h.splice(0, 1, [h[0][0], '14:00'], ['16:00', h[0][1]]); $('#hrs').innerHTML = hoursRows(); return }
    const last = +h.at(-1)[1].split(':')[0]; if (last > 21) return toast('Ya no cabe otro turno ese día.'); const p = n => String(n).padStart(2, '0'); h.push([`${p(last + 1)}:00`, `${p(Math.min(23, last + 4))}:00`]); $('#hrs').innerHTML = hoursRows() },
  delturn(d) { hoursDraft[d.d].splice(d.i, 1); $('#hrs').innerHTML = hoursRows() },
  copyday() { hoursDraft.forEach((h, i) => { if (h.length && i !== 1) hoursDraft[i] = hoursDraft[1].map(t => [...t]) }); $('#hrs').innerHTML = hoursRows(); toast('Horario copiado') },
  password() { sheet(`<h2>Cambiar contraseña</h2><form data-f="password" novalidate><input class="vh" type="text" autocomplete="username" value="${esc(S.user.email)}" tabindex="-1" aria-hidden="true" readonly>${field('p-n', 'Contraseña nueva', '<input id="p-n" name="password" type="password" autocomplete="new-password" maxlength="72">', 'Mínimo 8 caracteres.')}${field('p-r', 'Escríbela otra vez', '<input id="p-r" name="repeat" type="password" autocomplete="new-password" maxlength="72">')}<button class="btn" type="submit">Guardar contraseña</button></form>`, 'Cambiar contraseña') },
  async logout() { closeSheets(); if (await confirmSheet('¿Cerrar sesión?', 'Para volver a entrar necesitas tu correo y tu contraseña.', 'Cerrar sesión', false)) await sb.auth.signOut({ scope: 'local' }) },
  async delaccount() { if (await confirmSheet('¿Eliminar tu cuenta?', 'Se borran para siempre tu negocio, tus clientes y todas tus citas. No se puede deshacer.', 'Eliminar todo')) { const todas = [...(S.biz?.photos || []), ...S.services.map(s => s.photo).filter(Boolean)]; if (todas.length) await sb.storage.from('fotos').remove(todas); await ask(sb.rpc('delete_my_account')); await sb.auth.signOut({ scope: 'local' }) } }
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a],[data-go],[data-tab]'); if (!b || b.disabled || !S.user) return
  const d = b.dataset
  if (d.tab) return d.tab === 'menu' ? menuSheet() : lastTab === d.tab && route().name === d.tab ? $('#tab').scrollTo({ top: 0, behavior: 'smooth' }) : go(d.tab)
  if (d.go) return go(d.go)
  busy(acts[d.a].constructor.name === 'AsyncFunction' ? b : null, () => acts[d.a](d))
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
    const v = { name: val(f, 'name'), slug: slugify(f.elements.slug.value || f.elements.name.value), category: val(f, 'category'), description: val(f, 'description'), phone: readTel(f) || null, address: val(f, 'address'), instagram: (val(f, 'instagram') || '').replace(/^.*instagram\.com\//i, '').replace(/[/?].*$/, '').replace(/^@/, '') || null, currency: val(f, 'currency'), timezone: val(f, 'timezone') }
    if ((v.name || '').length < 2) return fail(f, 'name', 'Escribe el nombre de tu negocio.')
    if (v.slug.length < 3) return fail(f, 'slug', 'Tu link necesita al menos 3 letras o números.')
    if (v.phone && digits(v.phone).length < 8) return fail(f, 'phone', 'Revisa el número de teléfono.')
    if (v.instagram && !/^[A-Za-z0-9._]{1,30}$/.test(v.instagram)) return fail(f, 'instagram', 'Escribe solo tu usuario de Instagram.')
    if (S.biz) await saveBiz(v)
    else {
      const { data, error } = await sb.from('businesses').insert(v).select().single()
      if (error && /owner_id/.test(error.message)) { await load(); await saveBiz(v) } else if (error) throw error; else S.biz = data
      live()
    }
    leave('Datos guardados')
  },
  async servicio(f) {
    const p = Number((f.elements.price.value || '0').replace(',', '.')), v = { name: val(f, 'name'), description: val(f, 'description'), price: p, duration_min: +f.elements.duration_min.value, buffer_min: +f.elements.buffer_min.value, active: f.elements.active.checked }
    if ((v.name || '').length < 2) return fail(f, 'name', 'Escribe el nombre del servicio.')
    if (!(p >= 0 && p < 1e9)) return fail(f, 'price', 'El precio debe ser un número.')
    const nueva = f.elements.foto.files[0], vieja = S.services.find(s => s.id === f.dataset.id)?.photo
    if (nueva) { v.photo = await subirFoto(nueva); if (!v.photo) return fail(f, 'foto', 'No se pudo abrir esa foto. Prueba con JPG o PNG.') }
    await ask(f.dataset.id ? sb.from('services').update(v).eq('id', f.dataset.id) : sb.from('services').insert({ ...v, business_id: S.biz.id }))
    if (nueva && vieja) sb.storage.from('fotos').remove([vieja])
    await load(); openStep = null; closeSheets(); drawPanel(true); drawTab(false); toast('Servicio guardado')
  },
  async horario() {
    const l = hoursDraft.flatMap((h, d) => h.map(([opens, closes]) => ({ weekday: d, opens, closes })))
    if (!l.length) return toast('Abre al menos un día.')
    const bad = l.find(h => !h.opens || !h.closes || h.closes <= h.opens); if (bad) return toast(`${DAYS[bad.weekday]}: la hora de cierre debe ser después de la de apertura.`)
    await ask(sb.rpc('save_hours', { p_hours: l })); await load(); leave('Horario guardado')
  },
  async libre(f) {
    const a = val(f, 'a'), b = val(f, 'b') || a; if (!a || b < a) return fail(f, 'b', 'La fecha final debe ser igual o después de la inicial.')
    await ask(sb.from('time_off').insert({ business_id: S.biz.id, start_date: a, end_date: b, reason: val(f, 'reason') })); await load(); drawPanel(true); toast('Días bloqueados')
  },
  async reglas(f) {
    const v = { auto_confirm: f.elements.auto.value === '1', policy: val(f, 'policy'), rules_done: true }; for (const k of ['min_notice_hours', 'max_days_ahead', 'slot_step', 'cancel_hours']) v[k] = +f.elements[k].value
    await saveBiz(v); leave('Reglas guardadas')
  },
  async cliente(f) {
    const v = { name: val(f, 'name'), phone: readTel(f) || null, email: val(f, 'email'), notes: val(f, 'notes') }
    if ((v.name || '').length < 2) return fail(f, 'name', 'Escribe el nombre.')
    if (v.phone && digits(v.phone).length < 8) return fail(f, 'phone', 'Revisa el número de teléfono.')
    await ask(f.dataset.id ? sb.from('clients').update(v).eq('id', f.dataset.id) : sb.from('clients').insert({ ...v, business_id: S.biz.id })); await load(); closeSheets(); draw(); toast('Cliente guardado')
  },
  async cita(f) {
    const c = val(f, 'client'); if (!c && (val(f, 'name') || '').length < 2) return fail(f, 'name', 'Escribe el nombre del cliente.')
    if (!val(f, 'date') || !val(f, 'time')) return toast('Elige día y hora.')
    const day = val(f, 'date')
    await ask(sb.rpc('owner_book', { p_service: val(f, 'service'), p_date: day, p_time: val(f, 'time'), p_client: c, p_name: val(f, 'name'), p_phone: c ? null : readTel(f), p_notes: val(f, 'notes') }))
    await load(); closeSheets(); if (route().name === 'reservas') setDay(day); else draw(); toast('Cita agendada')
  }
}
function leave(msg) { toast(msg); openStep = null; if (S.biz.active) { drawTab(false); back() } else { go('reservas'); drawTab(false); setTimeout(() => $('.guide')?.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' }), 380) } }
document.addEventListener('submit', e => { const f = e.target, k = f.dataset.f; if (!k) return; e.preventDefault(); busy($('[type=submit]', f), () => forms[k](f)) })

let slugT, slugMine = false
document.addEventListener('input', e => {
  const t = e.target
  if (t.id === 'cq') { S.q = t.value; $('#clist').innerHTML = clientList() }
  else if (t.id === 'gq') $('#res').innerHTML = results(t.value)
  else if (t.id === 'b-name' && !S.biz && !slugMine) { $('#b-slug').value = slugify(t.value); checkSlug() }
  else if (t.id === 'b-slug') { slugMine = !!t.value; checkSlug() }
  else if (t.dataset.h) { const [d, i, j] = t.dataset.h.split('-'); hoursDraft[d][i][j] = t.value }
})
function checkSlug() {
  clearTimeout(slugT); slugT = setTimeout(async () => {
    const v = slugify($('#b-slug')?.value || ''), m = $('#slug-msg'); if (!m || v.length < 3) return
    const { data } = await sb.rpc('slug_available', { p_slug: v }); if (!m.isConnected || slugify($('#b-slug').value) !== v) return
    m.textContent = data === false ? 'Ese link ya lo usa otro negocio.' : data ? `Disponible: …/r/?${v}` : ''
  }, 400)
}
document.addEventListener('change', e => {
  const t = e.target
  if (t.dataset.hd) { hoursDraft[t.dataset.hd] = t.checked ? [['09:00', '18:00']] : []; $('#hrs').innerHTML = hoursRows(); $(`[data-hd="${t.dataset.hd}"]`).focus({ preventScroll: true }) }
  else if (t.id === 'n-c') $('#n-new').hidden = !!t.value
  else if (t.id === 'o-a') { const b = $('#o-b'); b.min = t.value; if (b.value < t.value) b.value = t.value }
  else if (t.id === 'fts' && t.files.length) busy($('label[for=fts]'), async () => {
    const add = []; let bad = 0
    for (const f of [...t.files].slice(0, 8 - S.biz.photos.length)) {
      const p = await subirFoto(f); if (p) add.push(p); else bad++
    }
    if (add.length) await saveBiz({ photos: [...S.biz.photos, ...add] })
    drawPanel(true); toast(bad ? 'Algunas fotos no se pudieron abrir. Prueba con JPG o PNG.' : 'Fotos guardadas')
  })
  else if (t.id === 'lg' && t.files[0]) busy(null, async () => {
    const u = URL.createObjectURL(t.files[0]), im = new Image(); im.src = u
    try { await im.decode() } catch { return toast('No pudimos abrir esa imagen. Prueba con JPG o PNG.') } finally { setTimeout(() => URL.revokeObjectURL(u), 1000) }
    const c = document.createElement('canvas'), n = Math.min(im.width, im.height); c.width = c.height = 256
    const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 256, 256); x.drawImage(im, (im.width - n) / 2, (im.height - n) / 2, n, n, 0, 0, 256, 256)
    await saveBiz({ logo: c.toDataURL('image/jpeg', .82) }); const a = $('.logoform .av'); if (a) a.innerHTML = `<img src="${esc(S.biz.logo)}" alt="">`; drawTab(false); toast('Foto guardada')
  })
})

// ---------- Arranque ----------
let entering = null
async function enter(session) {
  if (S.user?.id === session.user.id || entering === session.user.id) return
  entering = session.user.id
  app.innerHTML = '<div class="boot"><span></span></div>'
  try { S.user = session.user; await load(); stopAuth(); shell(); live() }
  catch (e) { S.user = null; app.innerHTML = `<div class="boot"><p>${esc(say(e))}</p><button class="btn" id="again">Intentar de nuevo</button></div>`; $('#again').onclick = () => location.reload() }
  finally { entering = null }
}
sb.auth.onAuthStateChange((ev, session) => setTimeout(() => {
  if (session) enter(session)
  else if (ev === 'SIGNED_OUT' || ev === 'INITIAL_SESSION') {
    if (chan) { sb.removeChannel(chan); chan = null }
    closeSheets(); Object.assign(S, { user: null, biz: null, services: [], hours: [], off: [], clients: [], appts: [], notes: [], day: null, q: '' }); openStep = null; slugMine = false; lastTab = 'reservas'; depth = 0
    if (ev === 'SIGNED_OUT') history.replaceState(null, '', location.pathname)
    auth(app)
  }
}))
document.title = `${APP}: agenda de citas y reservas`
