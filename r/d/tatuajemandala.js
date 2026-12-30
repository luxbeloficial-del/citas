export const letra = 'family=Cinzel:wght@500&family=Mulish:wght@400;600'
export const ph = ['tat147', 'tat2'], gal = ['tat7', 'tat1', 'tat5', 'tat3']
export const ej = { name: 'Geometría Sagrada', description: 'Mandalas, puntillismo y simetría. Medimos tu cuerpo antes de dibujar.', address: 'Tepoztlán, Morelos', instagram: 'geometria.tattoo' }
const man = `<svg class="ma" viewBox="-100 -100 200 200" aria-hidden="true">${[0, 1, 2].map(k => Array.from({ length: 16 }, (_, i) => `<path transform="rotate(${i * 22.5 + k * 11.25})" d="M0 ${-28 - k * 23}c${7 + k * 2} -9 ${7 + k * 2} -18 0 -27c${-7 - k * 2} 9 ${-7 - k * 2} 18 0 27z"/>`).join('')).join('')}<circle r="27"/><circle r="99"/><circle r="12"/></svg>`
export default x => { const g = x.g('', '(min-width:900px) 25vw,50vw'); return `<div class="pg"><section class="he" id="inicio">${man}${x.i(0, '', '(min-width:900px) 40vw,86vw', 1)}<div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div></section>
<section class="se" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a}><b>${s.n}</b>${s.d ? `<small>${s.d}</small>` : ''}<span>${s.t}</span><strong>${s.p}</strong></button>`).join('') || x.vacio}</div></section>
<section class="an">${x.i(1, '', '(min-width:900px) 40vw,100vw')}<div>${man}<h2>${x.t.antes}</h2>${x.pol}<div id="horario"><h2>Horario</h2>${x.hc}</div></div></section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
