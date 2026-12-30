export const letra = 'family=Red+Hat+Display:wght@400;700;900'
export const ph = ['gym10', 'kg3', 'gym5'], gal = ['kg5', 'gym6', 'kg10', 'kg7']
export const ej = { name: 'Sala Clara', description: 'Un gimnasio con ventanas, sin gritos y con lugar para todos. Máximo doce personas por hora.', address: 'Juriquilla, Querétaro', instagram: 'salaclara.gym' }
export default x => { const g = x.g('', '(min-width:900px) 40vw,80vw'); return `<div class="pg"><header>${x.mk}${x.ham}</header>${x.menu}<section class="he" id="inicio">${x.i(0, '', '100vw', 1)}<div class="az">${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div></section>
<section class="se" id="servicios"><h2>${x.t.serv}</h2><div class="sc">${x.s.map(s => `<button ${s.a}><strong>${s.p}</strong><b>${s.n}</b><span>${s.d ? `${s.d}<br>` : ''}${s.t}</span></button>`).join('') || x.vacio}</div></section>
<section class="do">${x.i(1, '', '(min-width:900px) 45vw,60vw')}${x.i(2, '', '(min-width:900px) 45vw,60vw')}<div><h2>${x.t.antes}</h2>${x.pol}</div></section>
<section class="ho" id="horario"><h2>Horario</h2>${x.hs}</section>
${g.length ? `<section class="gg sc" id="fotos">${g.join('')}</section>` : ''}<footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
