export const letra = 'family=Krona+One&family=Manrope:wght@400;600'
export const ph = ['una1', 'nn13'], gal = ['nn8', 'una5', 'una8', 'nn5']
export const ej = { name: 'Uña Negra', description: 'Cromo, mate y diseños oscuros. Hechos a mano alzada, sin calcomanías.', address: 'Barrio Antiguo, Monterrey', instagram: 'unanegra.studio' }
export default x => { const g = x.g('', '(min-width:900px) 40vw,80vw'); return `<div class="pg"><section class="he" id="inicio">${x.i(0, '', '(min-width:900px) 50vw,100vw', 1)}<div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}</div></section>
<section class="se" id="servicios"><h2>${x.t.serv}</h2>${x.s.map(s => `<button ${s.a}><i></i><b>${s.n}</b><span>${s.t}</span><strong>${s.p}</strong></button>`).join('') || x.vacio}${x.c()}</section>
${g.length ? `<section class="gg sc" id="fotos">${g.join('')}</section>` : ''}<section class="in"><div><h2>${x.t.antes}</h2>${x.pol}</div><div id="horario"><h2>Horario</h2>${x.hc}</div></section>${x.i(1, 'an', '100vw')}<footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
