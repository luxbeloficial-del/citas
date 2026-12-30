export const letra = 'family=Young+Serif&family=Hanken+Grotesk:wght@400;500;700'
export const ph = ['kh8', 'kh9', 'kh10'], gal = ['sal30', 'sal13', 'sal10']
export const ej = { name: 'Muela Sana', category: 'Consultorio dental', description: 'Dentistas para toda la familia. Te explicamos cada paso y el costo antes de empezar.', address: 'Colonia Del Valle, Ciudad de México', instagram: 'muelasana', policy: 'Cepíllate antes de venir y trae tus radiografías recientes si tienes.', services: [['Revisión y limpieza', 'Con aplicación de flúor', 45, 600, 'kh9'], ['Resina', 'Una pieza', 40, 750], ['Alineadores', 'Valoración y escaneo', 60, 500, 'kh8'], ['Blanqueamiento', 'En consultorio', 75, 2200], ['Extracción simple', 'Incluye anestesia', 45, 900], ['Primera visita infantil', 'De 3 a 10 años', 30, 350]] }
const C = ['#1f4f9e', '#ef8a1d', '#eaa09c', '#12836d']
const m = (c, g) => `<svg viewBox="0 0 100 100" aria-hidden="true"><path fill="${c}" transform="rotate(${g} 50 50)" d="M0 50a50 50 0 0 0 100 0z"/></svg>`
export default x => { const g = x.g('', '(min-width:900px) 33vw,100vw'); return `<div class="pg"><header>${x.mk}${x.nav(x.c('b', 'Citas'))}</header>
<section class="he" id="inicio">${m(C[1], 180)}${x.i(0, 'c', '(min-width:900px) 22vw,50vw', 1)}${m(C[0], 45)}${m(C[2], 270)}${m(C[3], 0)}${x.i(2, 'c', '(min-width:900px) 22vw,50vw', 1)}<div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}</div></section>
<section class="se" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a}>${m(C[s.i % 4], [0, 90, 180, 270][(s.i * 3) % 4])}<b>${s.n}</b><small>${s.d || '&nbsp;'}</small><span>${s.p}<i>${s.t}</i></span></button>`).join('') || x.vacio}</div></section>
<section class="ho" id="horario"><h2>¿Cuándo abrimos?</h2><ul>${x.dias.map(d => `<li class="${d.h.length ? 'si' : ''} ${d.hoy ? 'hoy' : ''}"><i></i><b>${d.n}</b><span>${d.t}</span></li>`).join('')}</ul></section>
<section class="vi">${x.i(1, '', '(min-width:900px) 50vw,100vw')}<div><h2>${x.t.antes}</h2>${x.pol}<div id="contacto">${x.con}</div></div></section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer>${x.fin}</footer></div>` }
