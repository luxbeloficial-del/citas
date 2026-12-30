export const letra = 'family=Big+Shoulders+Display:wght@800&family=Familjen+Grotesk:wght@400;600'
export const ph = ['spa10', 'spa8'], gal = ['spa5', 'ks5', 'ks22', 'ks8']
export const ej = { name: 'Fuego Lento', description: 'Vapor, tina helada y masaje. En ese orden, las veces que aguantes.', address: 'Valle de Bravo, Estado de México', instagram: 'fuegolento.mx' }
export default x => { const g = x.g('', '(min-width:900px) 33vw,100vw'); return `<div class="pg"><section class="he" id="inicio"><div class="ba"><span>${x.ab}</span><a href="#horario">Horario</a></div>${x.h(3)}${x.i(0, '', '100vw', 1)}${x.d ? `<p>${x.d}</p>` : ''}</section>
<section class="ta" id="servicios">${x.s.map(s => `<button ${s.a}><b>${s.n}</b><span>${s.t}</span><strong>${s.p}</strong></button>`).join('') || x.vacio}${x.c()}</section>
<section class="cu"><div><h2>${x.t.antes}</h2>${x.pol}</div>${x.i(1, '', '(min-width:900px) 50vw,100vw')}</section>
<section class="ho" id="horario"><h2>Horario</h2>${x.hs}</section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
