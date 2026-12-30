export const letra = 'family=Playfair+Display:ital,wght@1,500&family=Rubik:wght@400;500;800'
export const ph = ['kc2', 'kc4', 'kc8'], gal = ['kc5', 'gym3', 'kc3', 'kc1']
export const ej = { name: 'Estudio Poniente', description: 'Pilates y yoga en grupos de ocho. La maestra sabe tu nombre y qué rodilla te duele.', address: 'Colonia Americana, Guadalajara', instagram: 'estudioponiente' }
const L = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
export default x => { const g = x.g('', '(min-width:900px) 25vw,50vw'), im = x.s.length ? x.s : [{ i: 1 }]; return `<div class="pg"><section class="he" id="inicio"><div class="no">${x.nav()}${x.h(3)}</div>${x.i(0, '', '(min-width:900px) 34vw,66vw', 1)}<a class="ti" href="#servicios"><span>${x.t.cta}</span></a>${x.d ? `<p>${x.d}</p>` : ''}</section>
<section class="pi" id="servicios"><div class="fo">${im.map((s, k) => `<div class="${k ? '' : 'on'}">${x.sf(s) || x.i(s.i % 3, '', '(min-width:900px) 50vw,100vw')}</div>`).join('')}</div><div class="ps">${x.s.map(s => `<button class="p${s.i % 4}" ${s.a}><i aria-hidden="true">${L[s.i % 26]}</i><b>${s.n}</b>${s.d ? `<span>${s.d}</span>` : ''}<strong>${s.p}<em>${s.t}</em></strong></button>`).join('') || x.vacio}</div></section>
<section class="ab"><div id="horario"><h2>Horario</h2>${x.hs}</div>${x.i(2, '', '(min-width:900px) 34vw,100vw')}<div class="an"><h2>${x.t.antes}</h2>${x.pol}<div id="contacto">${x.con}</div></div></section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer>${x.fin}</footer></div>` }
export function vive(r) {
  const f = [...r.querySelectorAll('.fo>div')], p = [...r.querySelectorAll('.ps>button')]
  const o = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) f.forEach((d, k) => d.classList.toggle('on', k === p.indexOf(e.target))) }), { rootMargin: matchMedia('(min-width:900px)').matches ? '-50% 0px -49% 0px' : '-72% 0px -27% 0px' })
  p.forEach(b => o.observe(b))
}
