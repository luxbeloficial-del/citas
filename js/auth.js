import { APP, sb, esc, ico, $, say, toast, busy } from './common.js'

const valid = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
let root, mode = 'nueva', email = ''
export function stopAuth() { email = '' }
export function auth(el) { root = el; welcome() }
function show(html, dir = 'fwd') {
  root.innerHTML = html; const s = root.firstElementChild; s.classList.add(dir)
}
const slip = (t, n, s) => `<li><time>${t}</time><span><b>${n}</b><small>${s}</small></span></li>`
function welcome(dir) {
  const a = [slip('9:00', 'Mariana', 'Corte y peinado'), slip('10:30', 'Diego', 'Barba y corte'), slip('12:00', 'Sofía', 'Manicure en gel'), slip('1:30', 'Andrés', 'Masaje de espalda'), slip('4:00', 'Camila', 'Color completo')].join('')
  show(`<div class="welcome"><div class="fondo" aria-hidden="true">${['belleza', 'barberia', 'spa', 'estetica'].map((n, i) => `<img src="img/m/${n}.jpg" alt="" style="animation-delay:${i * 4 - 1}s" ${i ? '' : 'fetchpriority="high"'}>`).join('')}</div><p class="brand"><img src="icon.svg" alt="" width="34" height="34">${APP}</p><div class="roll" aria-hidden="true"><ul>${a}${a}</ul></div><div class="w-foot"><h1>Tu agenda, abierta todo el día</h1><p>Comparte un link y deja que tus clientes reserven solos.</p><button class="btn" id="go">Comenzar</button></div></div>`, dir)
  $('#go').onclick = () => form()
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
