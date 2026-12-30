export const letra = 'family=Abril+Fatface&family=Work+Sans:wght@400;600'
export const ph = ['kl13', 'bel126', 'kl16'], gal = ['kl20', 'bel127', 'pel29', 'kl14', 'pel2']
export const ej = { name: 'Vanidosa', description: 'Color, corte y maquillaje en un estudio de tres sillas.', address: 'San Pedro Garza García, Nuevo León', instagram: 'vanidosa.estudio' }
export default x => { const g = x.g('', '(min-width:900px) 40vw,80vw'), l = x.s.slice(0, 3); return `<div class="pg"><section class="he" id="inicio">${x.i(0, '', '(min-width:900px) 60vw,170vw', 1)}${x.h(2)}<div class="lin">${l.map(s => `<a href="#servicios"><b>${s.n}</b><span>${s.p}</span></a>`).join('')}</div><div class="abj"><p>${x.ab}</p>${x.c()}</div></section>
<section class="in" id="servicios"><h2>${x.t.serv}</h2>${x.d ? `<p>${x.d}</p>` : ''}${x.s.map(s => `<button ${s.a}><em>${s.p}</em><b>${s.n}</b><span>${s.d ? s.d + '. ' : ''}${s.t.replace(/ /g, '\u00a0')}</span></button>`).join('') || x.vacio}</section>
<section class="ar">${x.i(1, '', '(min-width:900px) 60vw,100vw')}<div><h2>${x.t.antes}</h2>${x.pol}</div></section>
${g.length ? `<section class="gg sc" id="fotos">${g.join('')}</section>` : ''}<section class="ho" id="horario"><div><h2>Horario</h2>${x.hs}</div>${x.i(2, '', '(min-width:900px) 40vw,100vw')}</section><footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
