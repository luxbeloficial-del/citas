export const letra = 'family=League+Spartan:wght@400;600;800'
export const ph = ['gym12', 'spa24'], gal = ['cla134', 'kc3', 'kc5', 'gym7', 'kc8']
export const ej = { name: 'Última Luz', description: 'Yoga en la playa a la hora en que baja el sol. Traes toalla, el resto lo pone el mar.', address: 'Playa Zicatela, Puerto Escondido', instagram: 'ultimaluz.yoga' }
export default x => { const g = x.g('', '(min-width:900px) 33vw,50vw'); return `<div class="pg"><section class="he" id="inicio">${x.h(3)}<div>${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div>${x.i(0, '', '(min-width:900px) 100vw,190vw', 1)}</section>
<section class="no" id="servicios"><h2>${x.t.serv}</h2>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><strong>${s.p}</strong><span>${s.d ? s.d + '. ' : ''}${s.t.replace(/ /g, '\u00a0')}</span></button>`).join('') || x.vacio}</section>
<section class="ma">${x.i(1, '', '100vw')}<div><h2>${x.t.antes}</h2>${x.pol}</div></section>
<section class="ho" id="horario"><h2>Horario</h2>${x.hs}</section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
