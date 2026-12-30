export const letra = 'family=Bungee&family=Barlow:wght@500;700'
export const ph = ['kt4', 'tat8'], gal = ['tat5', 'tat3', 'tat1', 'kt6', 'tat14']
export const ej = { name: 'Fuego Fijo', description: 'Piezas grandes a color: brazos completos, espaldas y pantorrillas.', address: 'Colonia Obrera, León', instagram: 'fuegofijo.ink' }
export default x => { const g = x.g('', '(min-width:900px) 33vw,100vw'), v = `<span>${x.n}</span><span>${x.t.cta}</span>`; return `<div class="pg"><section class="he" id="inicio">${x.i(0, '', '(min-width:900px) 100vw,200vw', 1)}<div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}</div></section><a class="cinta" href="#servicios" aria-label="${x.t.cta}"><div aria-hidden="true">${v.repeat(8)}</div></a>
<section class="br" id="servicios">${x.s.map(s => `<button ${s.a}><b>${s.n}</b><strong>${s.p}</strong><span>${s.d ? s.d + '. ' : ''}${s.t.replace(/ /g, '\u00a0')}</span></button>`).join('') || x.vacio}</section>
<section class="an">${x.i(1, '', '100vw')}<div><h2>${x.t.antes}</h2>${x.pol}</div></section>
<section class="ho" id="horario"><h2>Horario</h2>${x.hc}</section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
