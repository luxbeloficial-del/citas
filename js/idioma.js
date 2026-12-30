// Idiomas. La app se escribe en español; aquí se cambia el texto de la pantalla antes de que se vea.
// Los textos viven en herramientas/textos.txt. Qué idioma toca lo decide el script de index.html (window.IDI) según el país.
const I = window.IDI || { l: 'es', loc: 'es-MX' }, D = window.DIC
export const L = D ? I.l : 'es', LOC = D || I.l === 'es' ? I.loc : 'es-MX', H24 = !!I.h24
export const IDIOMAS = [['es', 'Español'], ['en', 'English'], ['pt', 'Português'], ['fr', 'Français']]
export const elegido = () => I.auto ? '' : I.l
export const deAqui = I.auto1 || 'es'
export const pais = (l = LOC) => { try { return I.pais && new Intl.DisplayNames(l, { type: 'region' }).of(I.pais) || '' } catch { return '' } }
export function ponIdioma(l) { try { l ? localStorage.setItem('luxbel-idioma', l) : localStorage.removeItem('luxbel-idioma') } catch {} location.reload() }

// Lo que escribió la persona (nombres, servicios, notas) y lo que ya salió en su idioma (fechas, precios) nunca se traduce
const suyos = new Set(), hecho = new Map()
export function suyo(...l) {
  if (L === 'es') return
  for (const v of l.flat()) if (v) { const s = String(v).trim(); if (suyos.has(s)) continue; hecho.delete(s); suyos.add(s); suyos.add(s.replace(/\.$/, '')); for (const r of s.split(/\n+/)) suyos.add(r.trim()) }
}
export const ya = s => { if (L !== 'es') suyos.add(s); return s }

const TIPO = { '{}': '(.+?)', '{#}': '(\\d[\\d.,\\s]*?)', '{t}': '(\\d{1,2}:\\d\\d(?:\\s?[ap]\\.?\\s?m\\.?)?)', '{m}': '(\\d+ (?:min|h)(?: \\d+ min)?)', '{d}': '(domingo|lunes|martes|miércoles|jueves|viernes|sábado|dom|lun|mar|mié|jue|vie|sáb)' }
let formas, chicas
function arma() {
  chicas = new Map(); formas = []
  for (const k in D) {
    if (!/\{[#tmd]?\}/.test(k)) { chicas.set(k.toLowerCase(), D[k]); continue }
    formas.push([k.replace(/\{[#tmd]?\}/g, '').length, new RegExp('^' + k.split(/(\{[#tmd]?\})/).map(p => TIPO[p] || p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('') + '$', 'i'), D[k]])
  }
  formas.sort((a, b) => b[0] - a[0])
}
const DIA = /^(domingo|lunes|martes|miércoles|jueves|viernes|sábado)$/
function busca(s) {
  if (Object.hasOwn(D, s)) return D[s]
  if (!formas) arma()
  // "viernes" en medio de una frase: se busca sin importar mayúsculas y se respeta la chica
  if (s.length > 2) { const c = chicas.get(s.toLowerCase()); if (c) return s[0] === s[0].toLowerCase() && !(L === 'en' && DIA.test(s)) ? c[0].toLowerCase() + c.slice(1) : c }
  for (const [, r, t] of formas) {
    const m = s.match(r); if (!m) continue
    let i = 0; return t.replace(/\{(\d?)\}/g, (_, n) => T(m[n ? +n : ++i]))
  }
  if (s.includes(' · ')) return s.split(' · ').map(T).join(' · ')
}
// Traduce un texto. Si no lo conoce lo deja igual
export function T(s) {
  if (L === 'es' || !s) return s
  const v = s.trim(); if (suyos.has(v) || !/\p{L}/u.test(v)) return s
  let r = hecho.get(v)
  if (r === undefined) { r = busca(v) ?? v; if (hecho.size > 4000) hecho.clear(); hecho.set(v, r) }
  return r === v ? s : s.replace(v, () => r)
}

const PROP = ['placeholder', 'aria-label', 'title', 'alt'], NO = /^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/, puesto = new WeakMap()
function texto(n) { const s = n.data; if (puesto.get(n) === s) return; const t = T(s); puesto.set(n, t); if (t !== s) n.data = t }
function props(e) {
  for (const p of PROP) { const s = e.getAttribute(p); if (!s) continue; const h = puesto.get(e) || {}; if (h[p] === s) continue; const t = T(s); h[p] = t; puesto.set(e, h); if (t !== s) e.setAttribute(p, t) }
}
function todo(n) {
  if (n.nodeType === 3) return NO.test(n.parentNode?.nodeName) ? 0 : texto(n)
  if (n.nodeType !== 1 || NO.test(n.nodeName) && n.nodeName !== 'TEXTAREA') return
  props(n); if (n.nodeName !== 'TEXTAREA') for (const c of n.childNodes) todo(c)
}
const ve = l => { for (const m of l) if (m.type === 'childList') m.addedNodes.forEach(todo); else if (m.type === 'characterData') todo(m.target); else props(m.target) }
let ojo
// Para medir algo recién puesto en la pantalla: lo traduce ya, sin esperar
export const pinta = () => { if (ojo) ve(ojo.takeRecords()) }
if (L !== 'es') {
  document.documentElement.lang = LOC
  ojo = new MutationObserver(ve); ojo.observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: PROP })
  todo(document.documentElement)
}
