import { APP, DESIGNS, GIROS, suyo, ico, sb, esc, $, $$, say, busy, calm, globo, L as L_ } from './common.js'
import { A1, A2, MEDIO, barra, mancha, llena, entra, sale, bolitas, pasarela } from './mueve.js'

const valid = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
let root, email = '', cambia = false
export function stopAuth() { email = ''; clearInterval(cuenta) }
export function auth(el) { root = el; location.search === '?menu' ? acceso('entrar') : welcome() } // ?menu: viene de su propia página
// Recuperar la contraseña (función `recuperar` de Supabase). `listo` dice si el correo ya está conectado: mientras no, no se ofrece
let cuenta, listo, token = '', alEntrar, pedido = { a: '', hasta: 0 }
const correoListo = () => listo ||= sb.functions.invoke('recuperar', { method: 'GET' }).then(r => r.error ? (listo = null, false) : r.data.listo, () => (listo = null, false))
// Llegó desde el link de su correo
export function authClave(el, t, hecho) { root = el; token = t; alEntrar = hecho; acceso('clave') }
const L = '<linearGradient id="lg" x1="0" x2="1" y1="0" y2=".6"><stop stop-color="#2B90FF"/><stop offset="1" stop-color="#8B4DFF"/></linearGradient><path d="M19 14h10v27h17v9H19z" fill="url(#lg)"/><circle cx="43" cy="21" r="6" fill="#8B4DFF"/>'
export const MARCA = '<img class="iso" src="icon.svg" alt="" width="30" height="30">'
const OJO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12Z"/><circle cx="12" cy="12" r="3"/><path class="raya" d="M4 20 20 4"/></svg>'

const HERO = `<header class="w-top"><span><img src="icon.svg" alt="" width="30" height="30"><b>Luxbel</b></span><div><button class="idi" data-idi aria-label="Cambiar idioma"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.500 3.900 5.500 3.900 9s-1.300 6.500-3.900 9c-2.600-2.500-3.900-5.500-3.900-9S9.400 5.500 12 3z"/></svg><i data-cual>ES</i></button><button data-acc="entrar">Iniciar sesión</button></div></header><div class="pasarela" aria-hidden="true"></div><div class="w-foot"><h1>Crea tu página de citas y recibe reservas en un solo lugar</h1><p>Para salones, barberías, uñas, spas, consultorios, gimnasios y todo negocio que trabaja con cita.</p><button class="azul" id="go">Comenzar</button><button class="w-ver" id="ver" hidden>Ver cómo funciona</button></div>`
// Lo que hace la app, con capturas reales (img/portada). Va debajo de la primera pantalla, que vive en index.html
const fila = g => DESIGNS.filter(d => d.g === g).map(d => `<a href="r/?demo&d=${d.id}" target="_blank" rel="noopener"><img src="img/disenos/${d.id}.webp" width="390" height="780" alt="" loading="lazy" decoding="async"><b>${d.name}</b></a>`).join('')
const foto = (n, w, h, c, alt) => `<img class="foto ${c}" src="img/portada/${n}.webp" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async">`
const mas = () => `<div class="mas"><section class="dosp mi" id="como"><div><h2>Abres la app y lo primero que ves es tu página</h2><p>Tal como la ven tus clientes. Lo demás está en el menú de las rayitas.</p><ul class="lis"><li><b>Cámbiala cuando quieras</b><span>Otro diseño, tus fotos, tus precios. Se actualiza al momento y tu link sigue igual.</span></li><li><b>Compártela en un toque</b><span>Mándala por WhatsApp, ponla en Instagram o imprime tu código QR.</span></li><li><b>Tus clientes reservan solos</b><span>Eligen servicio, día y hora, sin descargar nada ni crear una cuenta.</span></li></ul></div><div class="par">${foto('pagina', 390, 780, '', 'La página de un negocio dentro de la app')}${foto('menu', 390, 780, '', 'El menú con todas las opciones')}</div></section>
  <section class="vit"><div><h2>Busca tu giro y mira cómo quedaría</h2><p>${DESIGNS.length} diseños hechos por giro. Toca uno para abrirlo completo.</p></div><div class="gf" role="group" aria-label="Giros">${GIROS.filter(g => fila(g)).map((g, i) => `<button data-giro="${g}" aria-pressed="${!i}">${g}</button>`).join('')}</div><div class="fila">${fila(GIROS[0])}</div></section>
  <section class="ag"><h2>Tu día completo, sin libreta ni mensajes perdidos</h2><p>Cada reserva cae en su hora. Ves quién sigue, qué servicio pidió y cuánto llevas en el día.</p>${foto('agenda-compu', 1366, 800, 'ancha', 'La agenda de la semana en computadora')}${foto('agenda', 390, 780, 'cel', 'La agenda en el celular')}
  <ul class="lis"><li><b>Por confirmar, a la vista</b><span>El menú te dice cuántas citas esperan tu respuesta.</span></li><li><b>Nadie se encima</b><span>En cuanto alguien toma una hora, deja de aparecer para los demás.</span></li><li><b>Tú pones las reglas</b><span>Horario, días libres, anticipación y si confirmas cada cita o se confirma sola.</span></li></ul></section>
  <section class="dosp"><div><h2>Clientes que regresan</h2><p>Se guardan solos cuando reservan, con su historial y lo que han gastado.</p><ul class="lis"><li><b>Tarjeta de lealtad</b><span>Eliges cuántas visitas y qué premio. Cada cita terminada suma una.</span></li><li><b>WhatsApp a un toque</b><span>Mándales su recordatorio o avísales que ya ganaron su premio.</span></li><li><b>Números claros</b><span>Ingresos del mes, citas y los servicios que más te piden.</span></li></ul></div>${foto('cliente', 390, 780, 'cel', 'La ficha de un cliente con su tarjeta de lealtad')}</section>
  <section><h2>Lista en tres pasos</h2><ol class="pasos"><li><img src="img/r/negocio.webp" alt="" loading="lazy"><b>Elige tu giro</b><span>Y agrega tus servicios, precios y horario.</span></li><li><img src="img/r/diseno.webp" alt="" loading="lazy"><b>Elige tu diseño</b><span>Solo ves los que van con tu giro.</span></li><li><img src="img/r/link.webp" alt="" loading="lazy"><b>Comparte tu link</b><span>En WhatsApp, en Instagram o con tu código QR.</span></li></ol></section>
  <section class="preg"><h2>Preguntas frecuentes</h2><div>${[['¿Mis clientes tienen que descargar algo?', 'No. Abren tu link, eligen su hora y dejan su nombre y teléfono.'], ['¿Pueden cambiar o cancelar su cita?', 'Sí, desde el link de su cita y con la anticipación que tú decidas.'], ['¿Puedo cambiar el diseño después?', 'Sí, las veces que quieras. Tus citas, tus clientes y tu link se quedan igual.'], ['¿Sirve en celular y en computadora?', 'Sí. Es la misma cuenta y todo se actualiza en los dos.'], ['¿Qué pasa si me voy de vacaciones?', 'Bloqueas esos días y nadie puede reservar. También puedes pausar tu página cuando quieras.']].map(([q, r]) => `<details><summary>${q}${ico('chevron-down', 20)}</summary><p>${r}</p></details>`).join('')}</div></section>
  <section class="fin"><h2>Tu página puede quedar lista hoy</h2><p>Crea tu cuenta, elige tu diseño y comparte tu link.</p><button class="azul" data-acc="nueva">Crear mi cuenta</button></section>
  <footer class="pie-p"><b>${MARCA}${APP}</b><span>Página, agenda y reservas para negocios que trabajan con cita</span>${globo()}</footer></div>`

function welcome() {
  barra('#ffffff')
  // La primera vez ya viene pintada en index.html, para que se vea antes de bajar la app
  if (!$('.sin .welcome')) root.innerHTML = `<main class="welcome">${HERO}</main>`; $('[data-cual]').textContent = L_.toUpperCase()
  $('.esq')?.remove(); if (!$('.pasarela figure')) pasarela($('.pasarela'))
  document.documentElement.classList.add('portada'); $('.welcome').insertAdjacentHTML('afterend', mas())
  const ver = $('#ver'); ver.hidden = false; ver.onclick = () => $('#como').scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' })
  $$('[data-giro]').forEach(b => { b.onclick = () => {
    $$('[data-giro]').forEach(x => x.setAttribute('aria-pressed', x === b)); const f = $('.vit .fila'); f.innerHTML = fila(b.dataset.giro); f.scrollLeft = 0
    b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: calm() ? 'auto' : 'smooth' })
  } })
  const abre = async (b, m) => {
    if (cambia) return; cambia = true
    // El color llena solo la pantalla, no la página completa
    const t = document.createElement('div'); t.className = 'tapa'; Object.assign(t.style, { top: scrollY + 'px', height: innerHeight + 'px' }); root.append(t)
    const quita = await llena(b, t); acceso(m, true); quita(); cambia = false
  }
  $('#go').onclick = e => abre(e.currentTarget, 'nueva'); $$('[data-acc]', root).forEach(b => { b.onclick = () => abre(b, b.dataset.acc) })
  if (window.__ya) { window.__ya = 0; $('#go').classList.remove('busy'); $('#go').click() }
}
const VISTAS = {
  entrar: { sub: '¡Bienvenido! Inicia sesión para continuar.', t: 'Iniciar sesión', b: 'Iniciar sesión', pie: '¿No tienes cuenta?', ir: 'Crear cuenta' },
  nueva: { sub: 'Crea tu cuenta y abre tu página de citas.', t: 'Crear cuenta', b: 'Crear cuenta', pie: '¿Ya tienes cuenta?', ir: 'Iniciar sesión' },
  olvido: { sub: 'Te mandamos un link para poner una nueva.', t: 'Recuperar contraseña', b: 'Enviar link', pie: '¿Ya la recordaste?', ir: 'Iniciar sesión' },
  clave: { sub: 'Elige una contraseña nueva para tu cuenta.', t: 'Contraseña nueva', b: 'Guardar y entrar', pie: '¿Ya la recordaste?', ir: 'Iniciar sesión' }
}
function acceso(m, primera) {
  barra(MEDIO); document.documentElement.classList.remove('portada'); scrollTo(0, 0)
  root.innerHTML = `<main class="auth"><svg class="mancha" preserveAspectRatio="none" aria-hidden="true"><linearGradient id="mg" gradientUnits="userSpaceOnUse" x1="0" x2="1" y1="0" y2="0"><stop stop-color="${A1}"/><stop offset="1" stop-color="${A2}"/></linearGradient><path fill="url(#mg)"/></svg>
    <header class="marca"><svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="15" fill="#fff"/>${L}</svg><b>${APP}</b><p id="sub"></p></header><div class="vista"></div></main>`
  const ola = mancha($('.mancha')); let w = innerWidth
  addEventListener('resize', function r() { if (!root.querySelector('.mancha')) return removeEventListener('resize', r); if (innerWidth !== w) { w = innerWidth; mancha($('.mancha')).quieta() } })
  form(m); if (primera) { ola.recoge(); entra($$('.marca > *'), 380, 80); entra($$('[data-in]'), 420, 45) } else ola.quieta()
}
async function pasa(m) {
  if (cambia) return; cambia = true; email = $('#ae')?.value.trim() ?? email; document.activeElement?.blur()
  await sale([...$$('[data-in]'), $('#sub')]); $('#sub').getAnimations().forEach(a => a.cancel()); form(m); entra([$('#sub')]); entra($$('[data-in]'), 40, 45); cambia = false
}
function form(m) {
  clearInterval(cuenta); if (m === 'olvido') return olvido()
  const v = VISTAS[m], nu = m === 'nueva', rec = m === 'clave', otra = m === 'entrar' ? 'nueva' : 'entrar'
  $('#sub').textContent = v.sub
  $('.vista').innerHTML = `<form id="af" novalidate><h1 data-in>${v.t}</h1>
    ${rec ? '' : CORREO()}
    <label data-in for="ap">Contraseña</label><div class="campo" data-in><input id="ap" name="password" type="password" autocomplete="${nu || rec ? 'new-password' : 'current-password'}" maxlength="72" placeholder="••••••••"><button type="button" class="ojo" id="eye" aria-label="Ver contraseña" aria-pressed="false">${OJO}</button></div>
    ${nu || rec ? '<p class="nota" data-in>Mínimo 8 caracteres.</p>' : '<p class="olv" data-in><button type="button" id="olv" hidden>¿Olvidaste tu contraseña?</button></p>'}
    <p class="err" id="er" role="alert"></p><button class="entra" type="submit" data-in><span>${v.b}</span></button></form>
    <p class="pie" data-in>${v.pie} <button type="button" data-ir="${otra}">${v.ir}</button></p>`
  const er = $('#er'), ps = $('#ap'), bt = $('.entra')
  // Desde el link del correo se vuelve a abrir la app limpia, por si ya había una sesión
  $('[data-ir]').onclick = () => rec ? location.replace(location.pathname) : pasa(otra)
  if (!rec) correoListo().then(si => {
    if (!er.isConnected) return
    if (nu) { if (!si) $('.nota').textContent = 'Mínimo 8 caracteres. Guárdala bien: por ahora no se puede recuperar por correo.' }
    else if (si) { $('#olv').hidden = false; $('#olv').onclick = () => pasa('olvido') }
  })
  $('#eye').onclick = () => { const on = ps.type === 'password'; ps.type = on ? 'text' : 'password'; $('#eye').setAttribute('aria-pressed', on) }
  $('#af').onsubmit = async e => {
    e.preventDefault(); if (bt.classList.contains('carga')) return; er.textContent = ''
    const c = rec ? '' : $('#ae').value.trim().toLowerCase(), password = ps.value, mal = malo(er)
    if (!rec && !valid(c)) return mal('Escribe un correo válido, como tu@correo.com.', $('#ae'))
    if (!password) return mal('Escribe tu contraseña.', ps)
    if ((nu || rec) && password.length < 8) return mal('La contraseña necesita al menos 8 caracteres.', ps)
    // Si entra bien, las bolitas siguen hasta que la app aparece
    bt.classList.add('carga'); const para = bolitas(bt), fin = () => { para(); bt.classList.remove('carga') }
    await busy(null, async () => {
      if (rec) {
        const { data, error } = await sb.functions.invoke('recuperar', { body: { accion: 'cambiar', token, password } })
        if (error) return void (er.textContent = say(error))
        if (data.error === 'link_vencido') {
          er.innerHTML = 'Este link ya se usó o venció. <button type="button">Pedir otro</button>'
          return void ($('button', er).onclick = () => { alEntrar(); pasa('olvido') })
        }
        if (data.error) return void (er.textContent = say({ code: data.error }))
        alEntrar(); const r = await sb.auth.signInWithPassword({ email: data.email, password })
        if (r.error) location.replace(location.pathname)
        return
      }
      if (nu) {
        const { data, error } = await sb.functions.invoke('crear-cuenta', { body: { email: c, password } })
        if (error) return void (er.textContent = say(error))
        if (data.error === 'email_exists') {
          er.innerHTML = 'Ya hay una cuenta con ese correo. <button type="button">Iniciar sesión</button>'
          return void ($('button', er).onclick = () => pasa('entrar'))
        }
        if (data.error) return void (er.textContent = say({ code: data.error }))
      }
      const { error } = await sb.auth.signInWithPassword({ email: c, password })
      if (error && er.isConnected) er.textContent = say(error)
    })
    if (er.textContent || $('#toast.on')) fin()
  }
}
const CORREO = () => `<label data-in for="ae">Correo electrónico</label><div class="campo" data-in><input id="ae" name="email" type="email" inputmode="email" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="120" placeholder="Tu correo" value="${esc(email)}"></div>`
const malo = er => (t, i) => { er.textContent = t; i.focus(); if (!calm()) i.parentNode.animate([0, -7, 6, -4, 2, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 380, easing: 'ease-out' }) }

function olvido() {
  const v = VISTAS.olvido
  $('#sub').textContent = v.sub
  $('.vista').innerHTML = `<form id="af" novalidate><h1 data-in>${v.t}</h1><div id="pide">${CORREO()}</div><div id="ya" role="status" hidden><p>Te mandamos un link a</p><b></b><p>Ábrelo para elegir tu contraseña nueva. Sirve una hora. Si no lo ves, busca en Spam.</p></div>
    <p class="err" id="er" role="alert"></p><button class="entra" type="submit" data-in><span>${v.b}</span></button></form>
    <p class="pie" data-in>${v.pie} <button type="button" data-ir="entrar">${v.ir}</button></p>`
  const er = $('#er'), bt = $('.entra'), tx = $('span', bt), mal = malo(er)
  $('[data-ir]').onclick = () => pasa('entrar')
  // Cuenta con la hora y no con pasos: sigue bien aunque se vaya a ver su correo y regrese
  const enviado = () => {
    email = pedido.a; suyo(email); $('#pide').hidden = true; $('#ya').hidden = false; $('#ya b').textContent = email
    const pinta = () => { const s = Math.ceil((pedido.hasta - Date.now()) / 1000); bt.disabled = s > 0; tx.textContent = s > 0 ? `Enviar otra vez en ${s} s` : 'Enviar otra vez'; if (s <= 0) clearInterval(cuenta) }
    clearInterval(cuenta); cuenta = setInterval(pinta, 500); pinta()
  }
  if (pedido.a && pedido.a === email.toLowerCase() && pedido.hasta > Date.now()) enviado()
  $('#af').onsubmit = async e => {
    e.preventDefault(); if (bt.disabled || bt.classList.contains('carga')) return; er.textContent = ''
    const c = $('#ae').value.trim().toLowerCase(); if (!valid(c)) return mal('Escribe un correo válido, como tu@correo.com.', $('#ae'))
    document.activeElement?.blur(); bt.classList.add('carga'); const para = bolitas(bt)
    await busy(null, async () => {
      const { data, error } = await sb.functions.invoke('recuperar', { body: { accion: 'pedir', email: c, idioma: L_ } })
      if (!er.isConnected) return
      if (error) return void (er.textContent = say(error))
      if (data.error === 'sin_cuenta') {
        er.innerHTML = 'No hay una cuenta con ese correo. <button type="button">Crear cuenta</button>'
        return void ($('button', er).onclick = () => pasa('nueva'))
      }
      if (data.error) return void (er.textContent = say({ code: data.error }))
      pedido = { a: c, hasta: Date.now() + data.espera * 1000 }; enviado()
    })
    para(); bt.classList.remove('carga')
  }
}
