// Álbum de fotos por giro y editor. Se baja solo cuando alguien lo abre
import { ico, esc, $, $$, toast, calm } from './common.js'

// Las que empiezan con n y número están en img/a; las demás son las de los diseños, en img/p
const L = t => t.split(' ')
export const ALBUM = {
  'Belleza': L('pel3 pel33 nn26 n127 pel2 n128 pel29 n30 pel26 n31 pel7 n126 kl6 n34 kl14 n28 kl10 n47 kl13 n101 n129 n35 kl20 n27 kl16 n44 kl9 n98 kl29 n124 kl8 n100 pel1 n62 n68 n69 una4 una6'),
  'Barbería': L('bar10 bar5 n1 bar2 bar9 n105 bar23 kb18 kb15 n109 bar28 n106 bar8 kb19 bar21 n107 kb10 kb16 kb25 n4 kb9 n104 bar12 kb7 n67 kb5 n0 kb27'),
  'Uñas': L('una2 una9 nn13 una5 nn3 una4 nn5 una8 una1 n26 una6 n123 nn8 nn7 n154'),
  'Estética': L('est1 est6 n14 n111 est2 ke14 n40 n9 ke8 n41 n127 ke5 n152 ks23 est27 n33 ks24 kl13 n10 n62 n112 n98'),
  'Spa y masajes': L('spa26 n37 spa5 spa2 n130 spa8 n38 spa10 n131 ks5 n115 spa9 spa6 ks8 n132 ks22 ks9 n113 n40 ks23 n5 ks13 ks24 ks27 n39 ks12 ks14 n112'),
  'Salud': L('sal6 sal10 n21 sal7 sal4 n122 sal25 n22 sal13 n17 kh18 kh9 n121 kh1 sal30 kh8 n16 est4 n116 kh20 n25 kh10 n19 n114 n20 n13 n117'),
  'Tatuajes': L('tat14 tat3 tat1 tat8 tat2 n147 tat5 tat7 kt4 kt6 kt9'),
  'Entrenamiento': L('gym6 kg26 gym1 gym18 gym2 kg22 gym10 kg10 gym5 kg7 kg16 n138 gym8 kg2 gym17 n133 kg3 n137 kg21 kg14 n135 n23 kg5 n136'),
  'Clases': L('kc1 gym11 kc4 gym7 kc2 spa24 kc3 gym3 kc5 gym12 kc13 kc8 n134 kc17 kc19 kc25 kc16 kc18 kc22'),
  'Mascotas': L('mas1 mas14 km10 mas4 km6 mas10 km28 mas2 km17 n143 mas8 km21 n145 mas17 km31 n142 mas7 km18 n146 mas11 km32 km27 n139 mas18 km15 n141 km29 n144 n140')
}
const dir = n => /^n\d/.test(n) ? 'img/a/' : 'img/p/'
export const grande = n => `${dir(n)}${n}.webp`
export const cuadros = g => ALBUM[g].map((n, i) => `<button type="button" data-foto="${n}" aria-label="Foto ${i + 1} de ${g}"><img src="${dir(n)}c/${n}.webp" alt="" loading="lazy" decoding="async"></button>`).join('')

// giro vacío ("Otro") puede ver todos; los demás solo el suyo
export function abreAlbum(alta, giro, al) {
  const todos = Object.keys(ALBUM), uno = ALBUM[giro], g = uno ? giro : todos[0]
  const o = alta('album', '', uno ? `Álbum de ${giro}` : 'Álbum de fotos', `${uno ? '' : `<div class="chips">${todos.map(t => `<button type="button" data-g="${t}" aria-pressed="${t === g}">${t}</button>`).join('')}</div>`}<p class="intro">Escoge una foto y edítala a tu gusto</p><label class="btn line mia">${ico('plus', 20)}Subir mi foto<input class="vh" type="file" accept="image/*"></label><div class="album">${cuadros(g)}</div>`)
  $('.mia input', o.el).addEventListener('change', e => { const f = e.target.files[0]; e.target.value = ''; if (f) al(f, o) })
  o.el.addEventListener('click', e => {
    const f = e.target.closest('[data-foto]'), c = e.target.closest('[data-g]')
    if (f) al(grande(f.dataset.foto), o)
    if (c) { $$('[data-g]', o.el).forEach(b => b.setAttribute('aria-pressed', b === c)); $('.album', o.el).innerHTML = cuadros(c.dataset.g) }
  })
  return o
}

// ---------- Editor ----------
// Todo se calcula punto por punto: ctx.filter no existe en iPhones con iOS anterior al 18
const FILTROS = [['Original', {}], ['Cálido', { w: .3, s: .08 }], ['Frío', { w: -.3 }], ['Intenso', { c: .2, s: .3 }], ['Suave', { c: -.16, l: .07, f: .1 }], ['Elegante', { s: -.45, c: .1, f: .05 }], ['Blanco y negro', { s: -1, c: .1 }], ['Antiguo', { s: -.32, w: .42, f: .13 }]]
const FORMAS = [['Original', 0], ['Cuadrada', 1], ['Vertical', 4 / 5], ['Horizontal', 3 / 2]]
const LETRAS = [['Moderna', '700', 'Instrument, system-ui, sans-serif'], ['Clásica', '500', 'Georgia, "Times New Roman", serif'], ['Fuerte', '800', 'Jakarta, system-ui, sans-serif']]
const TINTAS = [['Blanco', '#ffffff'], ['Negro', '#111111'], ['Dorado', '#e8c06a'], ['Rosa', '#f5a9b8'], ['Morado', '#5046e0']]
function pinta(x, W, H, { l = 0, c = 0, s = 0, w = 0, f = 0 }) {
  if (!(l || c || s || w || f)) return
  const im = x.getImageData(0, 0, W, H), d = im.data, k = c >= 0 ? 1 + c * 1.3 : 1 + c * .75, luz = l * 90, sat = 1 + s, cal = w * 46
  const T = new Uint8ClampedArray(256); for (let i = 0; i < 256; i++) { const v = (i - 128) * k + 128 + luz; T[i] = v * (1 - f) + 255 * f * .55 }
  for (let i = 0; i < d.length; i += 4) {
    const r = T[d[i]], g = T[d[i + 1]], b = T[d[i + 2]], y = .3 * r + .59 * g + .11 * b
    d[i] = y + (r - y) * sat + cal; d[i + 1] = y + (g - y) * sat + cal * .22; d[i + 2] = y + (b - y) * sat - cal
  }
  x.putImageData(im, 0, 0)
}
async function trae(u) {
  // Como archivo y no como dirección: si no, el navegador no deja guardar una foto que viene de otro sitio
  const b = typeof u === 'string' ? await fetch(u).then(r => { if (!r.ok) throw new TypeError('Failed to fetch'); return r.blob() }) : u
  const s = URL.createObjectURL(b), im = new Image(); im.src = s
  try { await im.decode() } catch { throw new Error('foto') } finally { setTimeout(() => URL.revokeObjectURL(s), 4e3) }
  return im
}
const barra = (k, n, min, max, v) => `<label class="desl"><span>${n}</span><input type="range" data-k="${k}" min="${min}" max="${max}" step="1" value="${v}"></label>`
// `cuadro`: para fotos de perfil, que siempre van cuadradas
export async function editor(alta, fuente, listo, cuadro) {
  let im; try { im = await trae(fuente) } catch (e) { if (e.message === 'foto') return toast('No se pudo abrir esa foto. Prueba con JPG o PNG.'); throw e }
  const E = { asp: cuadro ? 1 : 0, z: 100, x: 0, y: 0, rot: 0, esp: false, fil: 0, l: 0, c: 0, s: 0, w: 0, txt: '', let: 0, tinta: 0, tam: 50, tx: .5, ty: .82 }
  let tab = 'encuadre'
  const chips = (k, l) => `<div class="chips">${l.map((x, i) => `<button type="button" data-${k}="${i}" aria-pressed="${E[k] === i}">${x[0]}</button>`).join('')}</div>`
  const PANEL = {
    encuadre: () => `${cuadro ? '' : chips('asp', FORMAS)}${barra('z', 'Acercar', 100, 300, E.z)}<div class="duo"><button type="button" class="btn line" data-e="gira">${ico('rotate-cw', 19)}Girar</button><button type="button" class="btn line" data-e="voltea">${ico('flip', 19)}Voltear</button></div>`,
    filtros: () => `<div class="filtros">${FILTROS.map(([n], i) => `<button type="button" data-fil="${i}" aria-pressed="${E.fil === i}"><canvas width="150" height="150"></canvas><span>${n}</span></button>`).join('')}</div>`,
    ajustes: () => barra('l', 'Luz', -50, 50, E.l) + barra('c', 'Contraste', -50, 50, E.c) + barra('s', 'Color', -100, 100, E.s) + barra('w', 'Calidez', -50, 50, E.w),
    texto: () => `<div class="cp"><input id="e-t" maxlength="60" placeholder=" " autocomplete="off" value="${esc(E.txt)}"><label for="e-t">Escribe algo (opcional)</label></div>${chips('let', LETRAS)}<div class="tintas">${TINTAS.map(([n, c], i) => `<button type="button" data-tinta="${i}" aria-pressed="${E.tinta === i}" aria-label="${n}" style="--t:${c}"></button>`).join('')}</div>${barra('tam', 'Tamaño', 20, 100, E.tam)}<p class="hint">Arrastra el texto sobre la foto para acomodarlo</p>`
  }
  const o = alta('edita', '', 'Editar foto', `<div class="lienzo"><canvas aria-label="Tu foto"></canvas></div><div class="tabs-e" role="tablist">${[['encuadre', 'Encuadre'], ['filtros', 'Filtros'], ['ajustes', 'Ajustes'], ['texto', 'Texto']].map(([k, n]) => `<button type="button" role="tab" data-tab-e="${k}" aria-selected="${k === tab}">${n}</button>`).join('')}</div><div class="herr"></div><button type="button" class="txt" data-e="cero">Empezar de nuevo</button>`, 'Usar foto', true)
  const cv = $('.lienzo canvas', o.el), herr = $('.herr', o.el), caja = $('.lienzo', o.el)
  const lados = () => E.rot % 2 ? [im.naturalHeight, im.naturalWidth] : [im.naturalWidth, im.naturalHeight]
  const medida = lado => { const [a, b] = lados(), r = FORMAS[E.asp][1] || Math.max(.5, Math.min(2, a / b)); return r >= 1 ? [lado, Math.round(lado / r)] : [Math.round(lado * r), lado] }
  const escala = (W, H) => { const [a, b] = lados(); return Math.max(W / a, H / b) * E.z / 100 }
  // x, y: cuánto se corrió la foto, en partes del cuadro. Nunca deja orillas vacías
  const topa = (W, H) => { const [a, b] = lados(), k = escala(W, H), mx = Math.max(0, (a * k - W) / 2 / W), my = Math.max(0, (b * k - H) / 2 / H); E.x = Math.max(-mx, Math.min(mx, E.x)); E.y = Math.max(-my, Math.min(my, E.y)) }
  const mezcla = f => ({ l: E.l / 100 + (f.l || 0), c: E.c / 100 + (f.c || 0), s: Math.max(-1, E.s / 100 + (f.s || 0)), w: E.w / 100 + (f.w || 0), f: f.f || 0 })
  function foto(c, W, H, f) {
    c.width = W; c.height = H; topa(W, H); const x = c.getContext('2d', { willReadFrequently: true }), k = escala(W, H)
    x.imageSmoothingQuality = 'high'; x.translate(W / 2 + E.x * W, H / 2 + E.y * H); x.rotate(E.rot * Math.PI / 2); x.scale((E.esp && E.rot % 2 === 0 ? -1 : 1) * k, (E.esp && E.rot % 2 ? -1 : 1) * k); x.drawImage(im, -im.naturalWidth / 2, -im.naturalHeight / 2); x.setTransform(1, 0, 0, 1, 0, 0)
    pinta(x, W, H, mezcla(f)); return x
  }
  function texto(x, W, H) {
    const t = E.txt.trim(); if (!t) return
    const p = Math.min(W, H) * E.tam / 480, max = W * .9, r = []; x.font = `${LETRAS[E.let][1]} ${p}px ${LETRAS[E.let][2]}`; x.textAlign = 'center'; x.textBaseline = 'middle'
    let li = ''; for (const q of t.split(/\s+/)) { const n = li ? li + ' ' + q : q; if (li && x.measureText(n).width > max) { r.push(li); li = q } else li = n } r.push(li)
    const an = Math.max(...r.map(q => x.measureText(q).width)), k = Math.min(1, max / an); if (k < 1) x.font = `${LETRAS[E.let][1]} ${p * k}px ${LETRAS[E.let][2]}`
    const alto = p * k * 1.12, mh = r.length * alto / 2 / H, mw = Math.min(.5, an * k / 2 / W)
    E.tx = Math.max(mw, Math.min(1 - mw, E.tx)); E.ty = Math.max(Math.min(.5, mh), Math.min(1 - Math.min(.5, mh), E.ty))
    x.fillStyle = TINTAS[E.tinta][1]; x.shadowColor = E.tinta === 1 ? 'rgba(255,255,255,.35)' : 'rgba(0,0,0,.35)'; x.shadowBlur = p * .22
    r.forEach((q, i) => x.fillText(q, E.tx * W, E.ty * H + (i - (r.length - 1) / 2) * alto)); x.shadowBlur = 0; x.shadowColor = 'transparent'
  }
  let turno = 0
  const ve = () => { cancelAnimationFrame(turno); turno = requestAnimationFrame(() => { const [W, H] = medida(820); texto(foto(cv, W, H, FILTROS[E.fil][1]), W, H) }) }
  const minis = () => { const [W, H] = medida(820), q = [E.x, E.y]; $$('.filtros canvas', herr).forEach((c, i) => { const t = document.createElement('canvas'), r = 150 / Math.min(W, H); foto(t, Math.round(W * r), Math.round(H * r), FILTROS[i][1]); c.getContext('2d').drawImage(t, (150 - t.width) / 2, (150 - t.height) / 2) }); [E.x, E.y] = q }
  const panel = () => { herr.innerHTML = PANEL[tab](); if (tab === 'filtros') minis() }
  panel(); ve(); document.fonts.load('800 20px Jakarta').then(ve, () => {})
  // Arrastrar mueve la foto (o el texto, en su pestaña); con dos dedos o la rueda se acerca
  const dedos = new Map(); let d0 = 0, z0 = 100
  const lejos = () => { const [a, b] = [...dedos.values()]; return Math.hypot(a.x - b.x, a.y - b.y) }
  cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); dedos.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (dedos.size === 2) { d0 = lejos(); z0 = E.z } }
  cv.onpointermove = e => {
    const a = dedos.get(e.pointerId); if (!a) return; const q = cv.getBoundingClientRect(), dx = (e.clientX - a.x) / q.width, dy = (e.clientY - a.y) / q.height; dedos.set(e.pointerId, { x: e.clientX, y: e.clientY })
    if (dedos.size === 2) acerca(z0 * lejos() / (d0 || 1)); else if (tab === 'texto' && E.txt.trim()) { E.tx += dx; E.ty += dy } else { E.x += dx; E.y += dy }
    ve()
  }
  cv.onpointerup = cv.onpointercancel = e => dedos.delete(e.pointerId)
  const acerca = z => { E.z = Math.max(100, Math.min(300, Math.round(z))); const r = $('[data-k=z]', herr); if (r) { r.value = E.z; tono(r) } }
  cv.addEventListener('wheel', e => { e.preventDefault(); acerca(E.z - e.deltaY / 6); ve() }, { passive: false })
  const tono = r => r.style.setProperty('--v', (r.value - r.min) / (r.max - r.min) * 100 + '%')
  const tonos = () => $$('[type=range]', herr).forEach(tono); tonos()
  herr.addEventListener('input', e => { const t = e.target; if (t.dataset.k) { E[t.dataset.k] = +t.value; tono(t) } else if (t.id === 'e-t') E.txt = t.value; ve() })
  o.el.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset
    if (d.tabE) { tab = d.tabE; $$('[data-tab-e]', o.el).forEach(x => x.setAttribute('aria-selected', x === b)); panel(); tonos(); return }
    for (const k of ['asp', 'fil', 'let', 'tinta']) if (d[k] !== undefined) { E[k] = +d[k]; $$(`[data-${k}]`, herr).forEach(x => x.setAttribute('aria-pressed', x === b)); if (k === 'fil' && !calm()) b.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); return ve() }
    if (d.e === 'gira') { E.rot = (E.rot + 1) % 4; E.x = E.y = 0; ve() }
    if (d.e === 'voltea') { E.esp = !E.esp; E.x = -E.x; ve() }
    if (d.e === 'cero') { Object.assign(E, { asp: cuadro ? 1 : 0, z: 100, x: 0, y: 0, rot: 0, esp: false, fil: 0, l: 0, c: 0, s: 0, w: 0, txt: '', let: 0, tinta: 0, tam: 50, tx: .5, ty: .82 }); panel(); tonos(); ve() }
  })
  $('form', o.el).listo = async () => {
    const c = document.createElement('canvas'), [W, H] = medida(Math.min(1600, Math.max(im.naturalWidth, im.naturalHeight))); texto(foto(c, W, H, FILTROS[E.fil][1]), W, H)
    const b = await new Promise(ok => c.toBlob(ok, 'image/jpeg', .93)); if (!b) return toast('No se pudo guardar la foto. Inténtalo de nuevo.')
    await listo(b, o)
  }
  return o
}
