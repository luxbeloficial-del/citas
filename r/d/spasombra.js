export const letra = 'family=Antic+Didone&family=Albert+Sans:wght@400;600'
export const ph = ['ks23', 'spa105', 'spa40'], gal = ['ks24', 'spa5', 'spa9', 'ks14']
export const ej = { name: 'Barro y Sol', description: 'Envolturas de arcilla, aceites y masaje en un patio con sombra.', address: 'Jalatlaco, Oaxaca', instagram: 'barroysol.spa' }
// Servicio sin foto: un detalle de spa, y si el negocio es de otro giro, un color liso
const detalle = ['ks24', 'spa9', 'ks14', 'ks5', 'spa2', 'ks22']
export default x => { const g = x.g('', '(min-width:900px) 30vw,72vw'); return `<div class="pg"><section class="he" id="inicio">${x.i(0, '', '(min-width:900px) 50vw,100vw', 1)}<div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}</div>${x.c()}</section>
<section class="mo" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a}>${x.sf(s) || (x.mio ? x.f(detalle[s.i % 6], '', '(min-width:900px) 24vw,46vw') : '<i></i>')}<b>${s.n}</b><span>${s.t}</span><strong>${s.p}</strong></button>`).join('') || x.vacio}</div></section>
<section class="pa">${x.i(1, '', '100vw')}<div><h2>${x.t.antes}</h2>${x.pol}</div></section>
<section class="ho" id="horario">${x.i(2, '', '(min-width:900px) 40vw,60vw')}<div><h2>Horario</h2>${x.hs}</div></section>
${g.length ? `<section class="ca sc" id="fotos">${g.join('')}</section>` : ''}<footer id="contacto"><h2>${x.n}</h2>${x.con}<p>${x.fin}</p></footer></div>` }
