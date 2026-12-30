export const letra = 'family=Marcellus&family=Hanken+Grotesk:wght@400;600'
export const ph = ['est27', 'ke8'], gal = ['est41', 'ks24', 'est1', 'ke5']
export const ej = { name: 'Helecho', description: 'Tratamientos con plantas que crecen en nuestro patio: sábila, árnica y romero.', address: 'Xalapa, Veracruz', instagram: 'helecho.botanica' }
export default x => { const g = x.g('', '(min-width:900px) 33vw,100vw'); return `<div class="pg"><div class="la">${x.i(0, '', '(min-width:900px) 44vw,100vw', 1)}<div><p>${x.ab}</p>${x.c()}</div></div><main><section class="he" id="inicio">${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}${x.nav()}</section>
<section class="ho2" id="servicios"><h2>${x.t.serv}</h2>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><strong>${s.p}</strong><span>${s.t}</span></button>`).join('') || x.vacio}</section>
<section class="an"><h2>${x.t.antes}</h2>${x.pol}${x.i(1, '', '(min-width:900px) 50vw,100vw')}</section>
<section class="ho" id="horario"><h2>Horario</h2>${x.hs}</section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer id="contacto">${x.con}<p>${x.fin}</p></footer></main></div>` }
