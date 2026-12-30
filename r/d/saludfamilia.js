export const letra = 'family=Varela+Round&family=Nunito+Sans:wght@400;700'
export const ph = ['sal10', 'sal121'], gal = ['sal4', 'sal7', 'kh20', 'sal22', 'sal16']
export const ej = { name: 'Doctora Elena Ruiz', description: 'Médica familiar. Atiendo a los abuelos, a los papás y a los niños de la misma casa.', address: 'Colonia Del Carmen, Coyoacán', instagram: 'dra.elenaruiz' }
export default x => { const g = x.g('', '(min-width:900px) 33vw,72vw'); return `<div class="pg"><section class="he" id="inicio">${x.i(0, '', '(min-width:900px) 100vw,150vw', 1)}<div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}<div class="bt">${x.c()}${x.tel ? `<a class="c" href="${x.tel}">Llamar</a>` : ''}</div></div></section>
<section class="li" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a}><i></i><b>${s.n}</b><span>${s.d ? s.d + '. ' : ''}${s.t.replace(/ /g, '\u00a0')}</span><strong>${s.p}</strong></button>`).join('') || x.vacio}</div></section>
<section class="an"><div><h2>${x.t.antes}</h2>${x.pol}</div>${x.i(1, '', '(min-width:900px) 50vw,92vw')}</section>
<section class="ho"><div id="horario"><h2>Horario</h2><p class="ab ${x.abre ? 'si' : ''}">${x.ab}</p>${x.hc}</div><div id="contacto"><h2>Dónde estamos</h2>${x.con}${x.mapa}</div></section>
${g.length ? `<section class="gg sc" id="fotos">${g.join('')}</section>` : ''}<footer>${x.fin}</footer></div>` }
