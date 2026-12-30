import { L } from '../../js/idioma.js'
export const letra = 'family=Antonio:wght@300;400;600'
export const ph = ['kt12', 'kt6', 'kt4'], gal = ['tat7', 'tat8', 'tat2', 'kt9', 'tat1']
export const ej = { name: 'Tercer Piso', description: 'Estudio privado. Solo con cita, una persona por sesión.', address: 'Colonia Juárez, Ciudad de México', instagram: 'tercerpiso.tattoo' }
export default x => { const g = x.g('', '(min-width:900px) 34vw,74vw'); return `<div class="pg"><nav class="la"><a href="#inicio">${x.ini}</a><a href="#servicios">${L === 'es' ? 'Citas' : 'Cita'}</a>${g.length ? '<a href="#fotos">Trabajos</a>' : ''}<a href="#contacto">Estudio</a></nav>
<div class="fj" aria-hidden="true">${x.i(0, 'on', '100vw', 1)}${x.i(1, '', '100vw')}${x.i(2, '', '100vw')}</div><div class="co"><section class="pa" id="inicio"><div class="tx">${x.h(3)}${x.dir ? `<p>${x.dir}</p>` : ''}</div></section>
<section class="pa" id="servicios"><div class="tx"><ul>${x.s.map(s => `<li><button ${s.a}><b>${s.n}</b><span>${s.p}</span><span>${s.t}</span></button></li>`).join('') || x.vacio}</ul></div></section>
${g.length ? `<section class="ca sc" id="fotos">${g.join('')}</section>` : ''}
<section class="pa" id="contacto"><div class="tx es">${x.d ? `<p class="gr">${x.d}</p>` : ''}<div id="horario">${x.hc}</div><div>${x.con}</div><div>${x.pol}</div></div></section><footer>${x.fin}</footer></div></div>` }
// La foto se queda quieta y cambia según la parte de la página que se está viendo
export function vive(r) {
  const f = [...r.querySelectorAll('.fj img')], p = [...r.querySelectorAll('.pa')]
  const o = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) f.forEach((d, k) => d.classList.toggle('on', k === p.indexOf(e.target))) }), { rootMargin: '-50% 0px -49% 0px' })
  p.forEach(b => o.observe(b))
}
