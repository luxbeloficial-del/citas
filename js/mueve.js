// Movimiento: la mancha de color del acceso, las bolitas de carga, la pasarela diagonal y el confeti
// No importa nada: index.html lo usa antes de que baje el resto
const $ = q => document.querySelector(q), calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
export const A1 = '#2B90FF', A2 = '#8B4DFF', MEDIO = '#5B6FFF', SUAVE = 'cubic-bezier(.22,1,.36,1)'
const NS = 'http://www.w3.org/2000/svg'
export const barra = c => { $('meta[name=theme-color]').content = c }

const bez = (x1, y1, x2, y2) => x => {
  if (x <= 0) return 0; if (x >= 1) return 1
  let a = 0, b = 1, t = x
  for (let i = 0; i < 24; i++) { const v = 3 * (1 - t) * (1 - t) * t * x1 + 3 * (1 - t) * t * t * x2 + t * t * t; if (v < x) a = t; else b = t; t = (a + b) / 2 }
  return 3 * (1 - t) * (1 - t) * t * y1 + 3 * (1 - t) * t * t * y2 + t * t * t
}
const FLUIDA = bez(.7, 0, .16, 1), M = .533, REF = [.251, .415, .0975], LLENO = [1.181, 1.345, 1.0275]
// La orilla de la mancha son 3 puntos (izquierda, centro, derecha), cada uno con su retraso: por eso se siente como tela.
// Solo se mueve con transform, así va fluida en cualquier celular.
export function mancha(svg) {
  const W = svg.parentNode.clientWidth, H = Math.max(420, svg.parentNode.clientHeight), n = v => (v * H).toFixed(1), [d0, e0, f0] = REF
  svg.setAttribute('viewBox', `0 ${n(-1.15)} ${W} ${n(1.6)}`)
  Object.assign(svg.style, { top: n(-1.15) + 'px', height: n(1.6) + 'px', transformOrigin: `0 ${n(1.15)}px` })
  $('linearGradient', svg).setAttribute('x2', W)
  $('path', svg).setAttribute('d', `M0 ${n(-1.15)}H${W}V${n(f0)}Q${W * M} ${n(e0)} 0 ${n(d0)}Z`)
  const tr = ([d, e, f]) => {
    const a = (e - d - (f - d) * M) / (e0 - d0 - (f0 - d0) * M), b = ((f - d) - a * (f0 - d0)) * H / W
    return `translateY(${((d - a * d0) * H).toFixed(2)}px) skewY(${Math.atan(b).toFixed(5)}rad) scaleY(${a.toFixed(4)})`
  }
  const ir = (de, a, ms, ret) => {
    svg.style.transform = tr(a); if (calm()) return Promise.resolve()
    const total = ms + Math.max(...ret), N = Math.ceil(total / 20), k = []
    for (let i = 0; i <= N; i++) k.push({ transform: tr(de.map((p, j) => p + (a[j] - p) * FLUIDA((i / N * total - ret[j]) / ms))) })
    return svg.animate(k, { duration: total }).finished.catch(() => {})
  }
  return { recoge: () => ir(LLENO, REF, 900, [60, 130, 0]), quieta: () => { svg.style.transform = tr(REF) } }
}
// El color nace en el botón y llena la pantalla; al final su degradado cae justo donde el de la mancha
export async function llena(btn, caja) {
  if (calm()) return () => {}
  const q = btn.getBoundingClientRect(), a = caja.getBoundingClientRect(), W = a.width, H = a.height, g = document.createElement('i')
  const x = q.left - a.left + q.width / 2, y = q.top - a.top + q.height / 2, d = 2 * Math.ceil(Math.hypot(Math.max(x, W - x), Math.max(y, H - y)) + 40)
  g.className = 'gota'; Object.assign(g.style, { width: d + 'px', height: d + 'px', left: x - d / 2 + 'px', top: y - d / 2 + 'px', background: `linear-gradient(90deg,${A1} ${d / 2 - x}px,${A2} ${d / 2 - x + W}px)` }); caja.append(g)
  btn.animate([{ color: '#fff' }, { color: 'transparent' }], { duration: 140, fill: 'forwards' })
  setTimeout(() => barra(MEDIO), 330)
  await g.animate([{ transform: `scale(${(q.height - 4) / d})` }, { transform: 'none' }], { duration: 560, easing: 'cubic-bezier(.6,0,.2,1)', fill: 'both' }).finished.catch(() => {})
  return () => g.remove()
}
export const entra = (els, ret = 0, cada = 55) => els.forEach((e, i) => e.animate([{ opacity: 0, transform: calm() ? 'none' : 'translateX(-44px)' }, { opacity: 1, transform: 'none' }], { duration: calm() ? 150 : 760, delay: calm() ? 0 : ret + i * cada, easing: SUAVE, fill: 'backwards' }))
export const sale = els => Promise.all(els.map((e, i) => e.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: calm() ? 'none' : 'translateX(44px)' }], { duration: calm() ? 80 : 240, delay: i * 12, easing: 'cubic-bezier(.5,0,.9,.5)', fill: 'both' }).finished.catch(() => {})))

// Dos bolitas unidas por un cuello líquido
function cuello(x1, r1, x2, r2, tope) {
  const d = Math.abs(x2 - x1); if (d <= Math.abs(r1 - r2) + .4 || d >= tope) return ''
  const dir = x2 > x1 ? 0 : Math.PI, v = .5 - .36 * Math.min(1, d / tope), ac = n => Math.acos(Math.max(-1, Math.min(1, n)))
  const u1 = d < r1 + r2 ? ac((r1 * r1 + d * d - r2 * r2) / (2 * r1 * d)) : 0, u2 = d < r1 + r2 ? ac((r2 * r2 + d * d - r1 * r1) / (2 * r2 * d)) : 0
  const ms = ac((r1 - r2) / d), a1 = u1 + (ms - u1) * v, a2 = Math.PI - u2 - (Math.PI - u2 - ms) * v, pt = (x, r, a) => [x + r * Math.cos(dir + a), r * Math.sin(dir + a)]
  const p1 = pt(x1, r1, a1), p2 = pt(x1, r1, -a1), p3 = pt(x2, r2, a2), p4 = pt(x2, r2, -a2), l = Math.min(v * 2.4, Math.hypot(p1[0] - p3[0], p1[1] - p3[1]) / (r1 + r2)) * Math.min(1, d * 2 / (r1 + r2))
  const h = (p, r, a) => [p[0] + r * l * Math.cos(dir + a), p[1] + r * l * Math.sin(dir + a)], q = Math.PI / 2, s = p => p[0].toFixed(2) + ' ' + p[1].toFixed(2)
  return `M${s(p1)}C${s(h(p1, r1, a1 - q))} ${s(h(p3, r2, a2 + q))} ${s(p3)}L${s(p4)}C${s(h(p4, r2, -a2 - q))} ${s(h(p2, r1, -a1 + q))} ${s(p2)}Z`
}
export function bolitas(caja) {
  const g = document.createElementNS(NS, 'svg'); g.setAttribute('class', 'bolas'); g.setAttribute('viewBox', '-50 -20 100 40'); g.setAttribute('aria-hidden', 'true')
  const [cu, gr, ch] = ['path', 'circle', 'circle'].map(t => { const e = document.createElementNS(NS, t); e.setAttribute('fill', 'currentColor'); g.append(e); return e })
  caja.append(g); const t0 = performance.now()
  const paso = t => {
    if (!g.isConnected) return
    const x = -30 * Math.cos((t - t0) / 1080 * Math.PI * 2), c = Math.max(0, 1 - Math.abs(x) / 21), s = c * c * (3 - 2 * c), R = 10.4 + 3.6 * s, r = 6.6 - .8 * s
    gr.setAttribute('r', R.toFixed(2)); ch.setAttribute('r', r.toFixed(2)); ch.setAttribute('cx', x.toFixed(2)); cu.setAttribute('d', cuello(x, r, 0, R, 33)); requestAnimationFrame(paso)
  }
  requestAnimationFrame(paso); return () => g.remove()
}

// Pasarela: las fotos bajan en diagonal, de arriba a la derecha a abajo a la izquierda, sin fin.
// Cada foto lleva su propia animación (solo transform) sobre su carril; los carriles tapan toda la zona.
export const LOCALES = [['barberia', 'Barbería', '593d2b'], ['belleza', 'Belleza', 'b3adad'], ['consultorio', 'Consultorio', 'bdc2c4'], ['spa', 'Spa', '8c8a80'], ['estetica', 'Estética', '505555'], ['dentista', 'Dentista', 'a38f83'], ['gimnasio', 'Gimnasio', '696560'], ['barberia-2', 'Barbería', '6d5643']]
export function pasarela(p, fotos = LOCALES) {
  const pinta = () => {
    p.replaceChildren()
    const W = p.clientWidth, H = p.clientHeight, w = Math.round(Math.max(138, Math.min(230, W * .37))), h = Math.round(w * 1.32), g = 12
    const dx = w + g, dy = Math.round(h * .74), n = Math.ceil((W + w) / dx) + 1, alto = h + g, baja = n * dy
    let k = 0
    for (let j = Math.floor(-baja / alto); j * alto < H + dy; j++) for (let i = 0; i < n; i++) {
      const y0 = j * alto, f = fotos[(((i + j * 3) % fotos.length) + fotos.length) % fotos.length]
      if (y0 > H || y0 + baja < -h) continue
      const e = document.createElement('figure'); e.style.cssText = `width:${w}px;height:${h}px;background:#${f[2]}`
      e.innerHTML = `<img src="img/locales/${f[0]}.webp" alt="" draggable="false" onload="this.style.opacity=1"><figcaption>${f[1]}</figcaption>`; p.append(e)
      const a = e.animate([{ transform: `translate(${W}px,${y0}px)` }, { transform: `translate(${W - n * dx}px,${y0 + baja}px)` }], { duration: n * 6200, iterations: Infinity, delay: -(i / n) * n * 6200 })
      if (calm()) a.pause()
      else e.animate([{ scale: .82, opacity: 0 }, { scale: 1, opacity: 1 }], { duration: 700, delay: 60 + (k++ % 9) * 55, easing: SUAVE, fill: 'backwards' })
    }
  }
  pinta(); let w0 = p.clientWidth, t
  const ro = new ResizeObserver(() => { if (!p.isConnected) return ro.disconnect(); if (p.clientWidth === w0) return; w0 = p.clientWidth; clearTimeout(t); t = setTimeout(pinta, 150) }); ro.observe(p)
}

export function confeti() {
  if (calm()) return
  const c = document.createElement('div'); c.className = 'confeti'; c.setAttribute('aria-hidden', 'true'); document.body.append(c)
  const col = ['#2B90FF', '#8B4DFF', '#FFC83D', '#FF6B5E', '#3ACB7A']
  for (let i = 0; i < 44; i++) {
    const b = document.createElement('i'), x = (Math.random() - .5) * Math.min(innerWidth, 620), y = -(innerHeight * (.25 + Math.random() * .35)), r = Math.random() * 720 - 360
    b.style.cssText = `background:${col[i % 5]};width:${6 + i % 4}px;height:${9 + i % 6}px;border-radius:${i % 3 ? 2 : 9}px`; c.append(b)
    b.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${x * .8}px,${y}px) rotate(${r}deg)`, opacity: 1, offset: .38, easing: 'cubic-bezier(.4,0,.8,.6)' }, { transform: `translate(${x * 1.15}px,${innerHeight * .5}px) rotate(${r * 2.4}deg)`, opacity: 0 }], { duration: 1900 + Math.random() * 900, easing: 'cubic-bezier(.12,.8,.3,1)', fill: 'both' })
  }
  setTimeout(() => c.remove(), 3000)
}
