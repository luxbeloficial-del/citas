import { APP, sb, esc, $, $$, say, busy, calm } from './common.js'
import { A1, A2, MEDIO, barra, mancha, llena, entra, sale, bolitas, pasarela } from './mueve.js'

const valid = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)
let root, email = '', cambia = false
export function stopAuth() { email = '' }
export function auth(el) { root = el; welcome() }
const L = '<linearGradient id="lg" x1="0" x2="1" y1="0" y2=".6"><stop stop-color="#2B90FF"/><stop offset="1" stop-color="#8B4DFF"/></linearGradient><path d="M19 14h10v27h17v9H19z" fill="url(#lg)"/><circle cx="43" cy="21" r="6" fill="#8B4DFF"/>'
const OJO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12Z"/><circle cx="12" cy="12" r="3"/><path class="raya" d="M4 20 20 4"/></svg>'

function welcome() {
  barra('#ffffff')
  // La primera vez ya viene pintada en index.html, para que se vea antes de bajar la app
  if (!$('.sin .welcome')) root.innerHTML = `<main class="welcome"><div class="pasarela" aria-hidden="true"></div><div class="w-foot"><h1>Crea tu página de citas<br>y recibe reservas<br>en un solo lugar</h1><button class="azul" id="go">Comenzar</button></div></main>`
  $('.esq')?.remove(); if (!$('.pasarela figure')) pasarela($('.pasarela'))
  $('#go').onclick = async e => { if (cambia) return; cambia = true; const quita = await llena(e.currentTarget, root); acceso('entrar', true); quita(); cambia = false }
  if (window.__ya) { window.__ya = 0; $('#go').classList.remove('busy'); $('#go').click() }
}
const VISTAS = {
  entrar: { sub: '¡Bienvenido! Inicia sesión para continuar.', t: 'Iniciar sesión', b: 'Iniciar sesión', pie: '¿No tienes cuenta?', ir: 'Crear cuenta' },
  nueva: { sub: 'Crea tu cuenta y abre tu página de citas.', t: 'Crear cuenta', b: 'Crear cuenta', pie: '¿Ya tienes cuenta?', ir: 'Iniciar sesión' }
}
function acceso(m, primera) {
  barra(MEDIO)
  root.innerHTML = `<main class="auth"><svg class="mancha" preserveAspectRatio="none" aria-hidden="true"><linearGradient id="mg" gradientUnits="userSpaceOnUse" x1="0" x2="1" y1="0" y2="0"><stop stop-color="${A1}"/><stop offset="1" stop-color="${A2}"/></linearGradient><path fill="url(#mg)"/></svg>
    <header class="marca"><svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="15" fill="#fff"/>${L}</svg><b>${APP}</b><p id="sub"></p></header><div class="vista"></div></main>`
  const ola = mancha($('.mancha')); let w = innerWidth
  addEventListener('resize', function r() { if (!root.querySelector('.mancha')) return removeEventListener('resize', r); if (innerWidth !== w) { w = innerWidth; mancha($('.mancha')).quieta() } })
  form(m); if (primera) { ola.recoge(); entra($$('.marca > *'), 380, 80); entra($$('[data-in]'), 420, 45) } else ola.quieta()
}
async function pasa(m) {
  if (cambia) return; cambia = true; email = $('#ae').value.trim(); document.activeElement?.blur()
  await sale([...$$('[data-in]'), $('#sub')]); $('#sub').getAnimations().forEach(a => a.cancel()); form(m); entra([$('#sub')]); entra($$('[data-in]'), 40, 45); cambia = false
}
function form(m) {
  const v = VISTAS[m], nu = m === 'nueva', otra = nu ? 'entrar' : 'nueva'
  $('#sub').textContent = v.sub
  $('.vista').innerHTML = `<form id="af" novalidate><h1 data-in>${v.t}</h1>
    <label data-in for="ae">Correo electrónico</label><div class="campo" data-in><input id="ae" name="email" type="email" inputmode="email" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="120" placeholder="Tu correo" value="${esc(email)}"></div>
    <label data-in for="ap">Contraseña</label><div class="campo" data-in><input id="ap" name="password" type="password" autocomplete="${nu ? 'new-password' : 'current-password'}" maxlength="72" placeholder="••••••••"><button type="button" class="ojo" id="eye" aria-label="Ver contraseña" aria-pressed="false">${OJO}</button></div>
    ${nu ? '<p class="nota" data-in>Mínimo 8 caracteres. Guárdala bien: por ahora no se puede recuperar por correo.</p>' : ''}
    <p class="err" id="er" role="alert"></p><button class="entra" type="submit" data-in><span>${v.b}</span></button></form>
    <p class="pie" data-in>${v.pie} <button type="button" data-ir="${otra}">${v.ir}</button></p>`
  const er = $('#er'), ps = $('#ap'), bt = $('.entra')
  $('[data-ir]').onclick = () => pasa(otra)
  $('#eye').onclick = () => { const on = ps.type === 'password'; ps.type = on ? 'text' : 'password'; $('#eye').setAttribute('aria-pressed', on) }
  $('#af').onsubmit = async e => {
    e.preventDefault(); if (bt.classList.contains('carga')) return; er.textContent = ''
    const c = $('#ae').value.trim().toLowerCase(), password = ps.value
    const mal = (t, i) => { er.textContent = t; i.focus(); if (!calm()) i.parentNode.animate([0, -7, 6, -4, 2, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 380, easing: 'ease-out' }) }
    if (!valid(c)) return mal('Escribe un correo válido, como tu@correo.com.', $('#ae'))
    if (!password) return mal('Escribe tu contraseña.', ps)
    if (nu && password.length < 8) return mal('La contraseña necesita al menos 8 caracteres.', ps)
    // Si entra bien, las bolitas siguen hasta que la app aparece
    bt.classList.add('carga'); const para = bolitas(bt), fin = () => { para(); bt.classList.remove('carga') }
    await busy(null, async () => {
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
