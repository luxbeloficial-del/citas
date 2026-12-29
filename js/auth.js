import { APP, sb, esc, ico, $, say, toast, busy, calm } from './common.js'

const valid = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
let root, mode = 'nueva', email = ''
export function stopAuth() { email = '' }
export function auth(el) { root = el; welcome() }
function show(html, dir = 'fwd') {
  root.innerHTML = html; const s = root.firstElementChild; s.classList.add(dir)
}
const LOCALES = [['barberia', 'Barbería'], ['belleza', 'Belleza'], ['consultorio', 'Consultorio'], ['spa', 'Spa'], ['estetica', 'Estética'], ['dentista', 'Dentista'], ['gimnasio', 'Gimnasio'], ['barberia-2', 'Barbería']]
function welcome(dir) {
  const l = LOCALES.map(([f, n], i) => `<li><img src="img/locales/${f}.jpg" alt="" draggable="false" ${i < 2 ? 'fetchpriority="high"' : ''}><span>${n}</span></li>`).join('')
  show(`<div class="welcome"><p class="brand"><img src="icon.svg" alt="" width="34" height="34">${APP}</p><div class="pasarela" aria-hidden="true"><ul>${l}${l}</ul></div><div class="w-foot"><h1>Tu agenda, abierta todo el día</h1><p>Comparte un link y deja que tus clientes reserven solos.</p><button class="btn" id="go">Comenzar</button></div></div>`, dir)
  $('#go').onclick = () => form(); pasar($('.pasarela'))
}
// Avanza sola y sin fin; al deslizarla con el dedo se detiene un momento
function pasar(p) {
  let x = 0, last = 0, quieta = 0
  const pausa = () => { quieta = performance.now() + 1800 }
  for (const e of ['pointerdown', 'touchmove', 'wheel']) p.addEventListener(e, pausa, { passive: true })
  const paso = t => {
    if (!p.isConnected) return
    const largo = p.firstElementChild.scrollWidth / 2, dt = Math.min(50, t - last); last = t
    if (t < quieta) x = p.scrollLeft
    else if (!calm()) { x += dt * .045; p.scrollLeft = x }
    if (x >= largo) { x -= largo; p.scrollLeft = x }
    requestAnimationFrame(paso)
  }
  requestAnimationFrame(paso)
}
function form(dir) {
  const nu = mode === 'nueva'
  show(`<div class="auth"><button class="round" id="bk" aria-label="Volver">${ico('chevron-left', 24)}</button><div class="seg" role="group" aria-label="Acceso"><button data-m="nueva" aria-pressed="${nu}">Crear cuenta</button><button data-m="entrar" aria-pressed="${!nu}">Iniciar sesión</button><i></i></div>
    <h1>${nu ? 'Crea tu cuenta' : 'Qué bueno verte de nuevo'}</h1><p class="mute">${nu ? 'Solo necesitas un correo y una contraseña.' : 'Entra con tu correo y tu contraseña.'}</p>
    <form id="af" novalidate><div class="field"><label for="ae">Correo electrónico</label><input id="ae" name="email" type="email" inputmode="email" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="120" placeholder="tu@correo.com" value="${esc(email)}"></div>
    <div class="field"><label for="ap">Contraseña</label><div class="pass"><input id="ap" name="password" type="password" autocomplete="${nu ? 'new-password' : 'current-password'}" maxlength="72"><button type="button" class="round" id="eye" aria-label="Mostrar contraseña" aria-pressed="false">${ico('eye', 20)}</button></div>${nu ? '<p class="hint">Mínimo 8 caracteres. Guárdala bien: por ahora no se puede recuperar por correo.</p>' : ''}</div>
    <p class="err" id="er" role="alert"></p><button class="btn" type="submit">${nu ? 'Crear cuenta' : 'Entrar'}</button></form></div>`, dir)
  const er = $('#er'), ps = $('#ap')
  $('#bk').onclick = () => welcome('bwd')
  $('#eye').onclick = () => { const on = ps.type === 'password'; ps.type = on ? 'text' : 'password'; $('#eye').setAttribute('aria-pressed', on) }
  const swap = m => { email = $('#ae').value.trim(); mode = m; form('still') }
  root.querySelectorAll('[data-m]').forEach(b => b.onclick = () => mode !== b.dataset.m && swap(b.dataset.m))
  $('#af').onsubmit = async e => {
    e.preventDefault(); er.textContent = ''
    const v = $('#ae').value.trim().toLowerCase(), password = ps.value, bad = (m, i) => { er.textContent = m; i.focus() }
    if (!valid(v)) return bad('Escribe un correo válido, como tu@correo.com.', $('#ae'))
    if (!password) return bad('Escribe tu contraseña.', ps)
    if (nu && password.length < 8) return bad('La contraseña necesita al menos 8 caracteres.', ps)
    await busy($('[type=submit]', e.target), async () => {
      if (nu) {
        const { data, error } = await sb.functions.invoke('crear-cuenta', { body: { email: v, password } })
        if (error) return void (er.textContent = say(error))
        if (data.error === 'email_exists') {
          er.innerHTML = 'Ya hay una cuenta con ese correo. <button type="button" class="txt">Iniciar sesión</button>'
          return void ($('button', er).onclick = () => swap('entrar'))
        }
        if (data.error) return void (er.textContent = say({ code: data.error }))
      }
      const { error } = await sb.auth.signInWithPassword({ email: v, password })
      if (error && er.isConnected) er.textContent = say(error)
    })
  }
}
