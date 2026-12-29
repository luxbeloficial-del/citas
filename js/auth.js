import { APP, sb, esc, ico, $, say, toast, busy, calm } from './common.js'

let root, mode = 'nueva', email = '', tick, sentAt = 0
const KEY = 'codigo-pendiente'
export function stopAuth() { clearInterval(tick); sessionStorage.removeItem(KEY) }
export function auth(el) {
  root = el; clearInterval(tick)
  // Si la persona salió a ver su correo y la página se recargó, vuelve al paso del código
  try { const p = JSON.parse(sessionStorage.getItem(KEY)); if (p && Date.now() - p.at < 36e5) { ({ email, mode, at: sentAt } = p); return code() } } catch {}
  welcome()
}
function show(html, dir = 'fwd') {
  root.innerHTML = html; const s = root.firstElementChild; s.classList.add(dir)
}
const slip = (t, n, s) => `<li><time>${t}</time><span><b>${n}</b><small>${s}</small></span></li>`
function welcome(dir) {
  const a = [slip('9:00', 'Mariana', 'Corte y peinado'), slip('10:30', 'Diego', 'Barba y corte'), slip('12:00', 'Sofía', 'Manicure en gel'), slip('1:30', 'Andrés', 'Masaje de espalda'), slip('4:00', 'Camila', 'Color completo')].join('')
  show(`<div class="welcome"><p class="brand"><img src="icon.svg" alt="" width="34" height="34">${APP}</p><div class="roll" aria-hidden="true"><ul>${a}${a}</ul></div><div class="w-foot"><h1>Tu agenda, abierta todo el día</h1><p>Comparte un link y deja que tus clientes reserven solos.</p><button class="btn" id="go">Comenzar</button></div></div>`, dir)
  $('#go').onclick = () => form()
}
function form(dir) {
  clearInterval(tick)
  const nu = mode === 'nueva'
  show(`<div class="auth"><button class="round" id="bk" aria-label="Volver">${ico('chevron-left', 24)}</button><div class="seg" role="group" aria-label="Acceso"><button data-m="nueva" aria-pressed="${nu}">Crear cuenta</button><button data-m="entrar" aria-pressed="${!nu}">Iniciar sesión</button><i></i></div>
    <h1>${nu ? 'Crea tu cuenta' : 'Qué bueno verte de nuevo'}</h1><p class="mute">${nu ? 'Escribe tu correo y te enviamos un código para confirmarlo. No necesitas contraseña.' : 'Te enviamos un código a tu correo para entrar.'}</p>
    <form id="af" novalidate><div class="field"><label for="ae">Correo electrónico</label><input id="ae" type="email" inputmode="email" autocomplete="email" autocapitalize="none" spellcheck="false" maxlength="120" placeholder="tu@correo.com" value="${esc(email)}"></div><p class="err" id="er" role="alert"></p><button class="btn" type="submit">Enviarme el código</button></form></div>`, dir)
  $('#bk').onclick = () => welcome('bwd')
  root.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { if (mode === b.dataset.m) return; email = $('#ae').value.trim(); mode = b.dataset.m; form('still') })
  $('#af').onsubmit = async e => {
    e.preventDefault(); const v = $('#ae').value.trim().toLowerCase(), er = $('#er'); er.textContent = ''
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { er.textContent = 'Escribe un correo válido, como tu@correo.com.'; return $('#ae').focus() }
    if (v === email && Date.now() - sentAt < 6e4) return code()
    email = v
    await busy($('[type=submit]', e.target), () => send(er))
  }
}
// El mismo método crea la cuenta o entra a la que ya existe, así nunca hay cuentas duplicadas
async function send(er) {
  const { error } = await sb.auth.signInWithOtp({ email, options: { shouldCreateUser: mode === 'nueva' } })
  if (error) {
    if (mode === 'entrar' && /otp_disabled|signups not allowed/i.test(`${error.code} ${error.message}`)) {
      er.innerHTML = 'No hay una cuenta con ese correo. <button type="button" class="txt">Crear cuenta</button>'
      $('button', er).onclick = () => { mode = 'nueva'; form('still') }
    } else er.textContent = say(error)
    return false
  }
  sentAt = Date.now(); sessionStorage.setItem(KEY, JSON.stringify({ email, mode, at: sentAt }))
  code(); return true
}
function code() {
  show(`<div class="auth"><button class="round" id="bk" aria-label="Cambiar correo">${ico('chevron-left', 24)}</button><h1>Revisa tu correo</h1><p class="mute">Enviamos un código a <b>${esc(email)}</b>. Si no lo ves, busca en spam.</p>
    <form id="cf" novalidate><div class="field"><label for="cd">Código</label><input id="cd" class="code" inputmode="numeric" autocomplete="one-time-code" maxlength="10" pattern="[0-9]*"></div><p class="err" id="er" role="alert"></p><button class="btn" type="submit">Continuar</button></form><button class="txt" id="re"></button></div>`)
  const i = $('#cd'), er = $('#er'), re = $('#re')
  setTimeout(() => i.isConnected && i.focus(), calm() ? 0 : 420)
  $('#bk').onclick = () => { sessionStorage.removeItem(KEY); form('bwd') }
  i.oninput = () => { i.value = i.value.replace(/\D/g, ''); er.textContent = '' }
  i.onpaste = e => { const v = e.clipboardData.getData('text').replace(/\D/g, ''); if (v.length >= 6 && v.length <= 10) { e.preventDefault(); i.value = v; $('#cf').requestSubmit() } }
  $('#cf').onsubmit = async e => {
    e.preventDefault(); if (i.value.length < 6) { er.textContent = 'Escribe el código completo.'; return i.focus() }
    await busy($('[type=submit]', e.target), async () => {
      const { error } = await sb.auth.verifyOtp({ email, token: i.value, type: 'email' })
      if (error && i.isConnected) { er.textContent = say(error); i.classList.remove('no'); i.offsetWidth; i.classList.add('no'); i.select() }
    })
  }
  const left = () => { const s = Math.ceil((sentAt + 6e4 - Date.now()) / 1000); re.disabled = s > 0; re.textContent = s > 0 ? `Enviar otro código en ${s} s` : 'Enviar otro código' }
  clearInterval(tick); left(); tick = setInterval(left, 1000)
  re.onclick = () => busy(re, async () => { if (await send(er)) toast('Te enviamos otro código') })
}
