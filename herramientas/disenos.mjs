// Arma r/d/<id>.js y .css de los diseños de herramientas/disenos.txt con los acomodos de herramientas/acomodos/. Uso: node herramientas/disenos.mjs
// Un acomodo se usa una sola vez por giro. Los colores de letra se calculan solos para que siempre se lea (contraste de 5 o más)
import { readFileSync, writeFileSync } from 'node:fs'
import FOTO from '../r/fotos.js'
const R = new URL('../', import.meta.url), lee = p => readFileSync(new URL(p, R), 'utf8')
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), hex = c => '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join('')
const luz = h => rgb(h).map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((t, v, i) => t + v * [.2126, .7152, .0722][i], 0)
export const con = (a, b) => { const [x, y] = [luz(a), luz(b)].sort((p, q) => q - p); return (x + .05) / (y + .05) }
const mez = (a, b, p) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v + (y[i] - v) * p)) }
const encima = f => con('#ffffff', f) >= 4.6 ? '#ffffff' : '#141414'
// Si ni el blanco ni el negro se leen bien encima, el color se oscurece un poco
const firme = c => { while (con('#ffffff', c) < 4.6 && con('#141414', c) < 4.8) c = mez(c, '#000000', .03); return c }
const lleva = (c, fin, fs, m) => { for (let p = 0; p <= 1; p += .04) { const x = mez(c, fin, p); if (fs.every(f => con(x, f) >= m)) return x } return fin }
let giro
const vistos = new Set(), portadas = {}, fallas = []
const filas = lee('herramientas/disenos.txt').split('\n').filter(l => l && l[0] !== '#')
for (const [nf, f] of filas.entries()) {
  if (f[0] === '>') continue
  if (f[0] === '=') { giro = f.slice(2); continue }
  const [id, , acom, letras, estilo, col, fotos, nombre, desc, dir] = f.split(' | ').map(s => s.trim())
  if (vistos.has(giro + acom)) fallas.push(`${giro}: ${acom} dos veces`); vistos.add(giro + acom)
  const [H, B = H] = letras.split(' + '), [hw = '700', r = '0'] = estilo.split(' '), [bg, c2, ac, card0] = col.split(' ').map((c, i) => i ? firme('#' + c) : '#' + c)
  const osc = luz(bg) < .2, ink = osc ? '#ffffff' : mez(c2, '#0c0c0c', luz(c2) < .06 ? .35 : .86), card = card0 || mez(bg, osc ? '#ffffff' : c2, osc ? .1 : luz(c2) > .5 ? .34 : .08), on = encima(ac), o2 = encima(c2)
  const mute = lleva(mez(ink, bg, .42), ink, [bg, card], 5), tx = lleva(ac, ink, [bg, card], 4.8)
  for (const [n, a, b] of [['on/ac', on, ac], ['o2/c2', o2, c2], ['ink/card', ink, card], ['mute', mute, card], ['tx', tx, card]]) if (con(a, b) < 4.6) fallas.push(`${id}: ${n} ${con(a, b).toFixed(1)}`)
  if (['ventana', 'columna', 'corte', 'marco', 'agenda', 'mosaico'].includes(acom) && con(ac, c2) < 1.5) fallas.push(`${id}: el botón se pierde sobre c2`)
  const [ph, gal] = fotos.split(' / ').map(s => s.split(' ')); for (const n of [...ph, ...gal]) if (!FOTO[n]) fallas.push(`${id}: falta foto ${n}`)
  if (portadas[ph[0]]) fallas.push(`${id}: portada repetida con ${portadas[ph[0]]}`); portadas[ph[0]] = id
  const pesos = n => [...new Set([...(n === B ? [400, 600, 700] : []), ...(n === H && (hw !== '400' || n === B) ? [+hw] : [])])].sort((a, b) => a - b), fam = n => `family=${n.replace(/ /g, '+')}${pesos(n).length ? `:wght@${pesos(n).join(';')}` : ''}`
  const [js, css] = lee(`herramientas/acomodos/${acom}.txt`).split('\n===\n'), q = s => `'${s.replace(/'/g, "\\'")}'`
  const [aviso, ...sv] = filas[nf + 1]?.[0] === '>' ? filas[nf + 1].slice(2).split(' | ') : [], extra = aviso ? `, policy: ${q(aviso)}, services: [${sv.map(s => { const [n, d, m, p, f] = s.split(' · '); if (!+m || isNaN(p) || (f && !FOTO[f])) fallas.push(`${id}: servicio ${s}`); return `[${q(n)}, ${q(d)}, ${m}, ${p}${f ? ', ' + q(f) : ''}]` }).join(', ')}]` : ''
  writeFileSync(new URL(`r/d/${id}.js`, R), `// Lo arma herramientas/disenos.mjs (acomodo ${acom}): los cambios van en disenos.txt o en acomodos/
export const letra = '${[...new Set([H, B])].map(fam).join('&')}'
export const ph = [${ph.map(q)}], gal = [${gal.map(q)}]
export const ej = { name: ${q(nombre)}, description: ${q(desc)}, address: ${q(dir)}, instagram: ${q(nombre.normalize('NFD').replace(/[^a-z]/gi, '').toLowerCase())}${extra} }
export default x => { ${js.trim()} }
`)
  writeFileSync(new URL(`r/d/${id}.css`, R), `[data-d=${id}]{--bg:${bg};--ink:${ink};--mute:${mute};--line:${mez(ink, bg, .78)};--card:${card};--ac:${ac};--on:${on};--tx:${tx};--c2:${c2};--o2:${o2};--r:${r}px;--hf:"${H}",system-ui,sans-serif;--bf:"${B}",system-ui,sans-serif;--hw:${hw};font-size:18px}
${css}`)
}
console.log(`${Object.keys(portadas).length} diseños`); if (fallas.length) { console.log(fallas.join('\n')); process.exitCode = 1 }
