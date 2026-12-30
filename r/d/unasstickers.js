export const letra = 'family=Dela+Gothic+One&family=Caveat+Brush&family=Rubik:wght@400;600'
export const ph = ['una8', 'una9', 'nn8', 'una5'], gal = ['nn13', 'una1', 'nn3', 'una4']
export const ej = { name: 'Garra Rosa', description: 'Acrílico, press-on y dibujos raros. Si lo puedes imaginar, te lo pintamos.', address: 'Barrio Antiguo, Monterrey', instagram: 'garrarosa.nails' }
const est = '<svg class="ds" viewBox="0 0 60 60" aria-hidden="true"><path d="M30 3c2 17 9 25 27 27-18 2-25 10-27 27-2-17-9-25-27-27C21 28 28 20 30 3z"/></svg>', cor = '<svg class="dc" viewBox="0 0 90 100" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" aria-hidden="true"><path d="M46 90C20 70 4 46 9 27 14 9 38 8 45 32 50 8 76 4 82 23c6 20-14 48-39 71"/></svg>'
export default x => { const g = x.g('', '(min-width:900px) 24vw,60vw'); return `<div class="pg"><header>${x.mk}${x.c('b', 'Cita')}</header>
<section class="he" id="inicio">${cor}${est}${x.h(3)}<svg class="su" viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true"><path d="M3 12C60 2 130 4 170 9s90 4 127-4" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>${x.d ? `<p>${x.d}</p>` : ''}</section>
<div class="sc ti">${[0, 1, 2, 3].map(k => x.i(k, '', '(min-width:900px) 24vw,56vw', !k)).join('')}<a href="#servicios"><b>Ver precios</b>${est}</a></div>
<section class="bo" id="servicios"><h2>Precios</h2><div>${x.s.map(s => `<button ${s.a}><span><b>${s.n}</b><small>${s.d ? s.d + '. ' : ''}${s.t}</small></span><strong>${s.p}</strong></button>`).join('') || x.vacio}</div></section>
<section class="pe"><div class="n1" id="horario"><h2>Cuándo abrimos</h2>${x.hc}</div><div class="n2"><h2>Antes de venir</h2>${x.pol}</div>${x.cons.length ? `<div class="n3" id="contacto"><h2>Escríbenos</h2>${x.con}</div>` : ''}${cor}</section>
${g.length ? `<section class="po" id="fotos">${g.join('')}</section>` : ''}<footer>${x.fin}</footer></div>` }
