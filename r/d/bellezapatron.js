export const letra = 'family=Josefin+Sans:wght@400;600;700'
export const ph = ['pel3', 'pel7', 'kl20'], gal = ['kl6', 'pel29', 'nn26', 'kl16']
export const ej = { name: 'Peine & Listón', description: 'Peinamos, cortamos y pintamos en un salón con música, café y luz de día.', address: 'Colonia Americana, Guadalajara', instagram: 'peineyliston' }
const P = (c, o) => `<svg class="pt" aria-hidden="true"><defs><pattern id="${o}" width="54" height="40" patternUnits="userSpaceOnUse"><path d="M4 8h20M4 8v11M8 8v8M12 8v11M16 8v8M20 8v11M24 8v8M31 34c4-10 14-10 18 0M36 34c2-5 7-5 9 0M3 34l9-8 9 8" fill="none" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/></pattern></defs><rect width="100%" height="100%" fill="url(#${o})"/></svg>`
export default x => { const g = x.g('', '(min-width:900px) 25vw,60vw'); return `<div class="pg"><header><p>${x.ab}</p><div>${x.mk}${x.nav()}</div></header>
<section class="uno" id="inicio">${P('#1b1b1b', 'pa')}${x.i(0, '', '(min-width:900px) 62vw,100vw', 1)}<div class="cj am">${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div></section>
<section class="tres" id="servicios"><h2>¿Qué te hacemos hoy?</h2><div>${x.s.map(s => `<button ${s.a}>${x.sf(s)}<b>${s.n}</b><small>${s.d || s.t}</small><strong>${s.p}</strong></button>`).join('') || x.vacio}</div></section>
<section class="uno dos" id="horario">${P('#fff', 'pb')}${x.i(1, '', '(min-width:900px) 62vw,100vw')}<div class="cj te"><h2>Nuestro horario</h2>${x.hs}</div></section>
<section class="pr">${x.i(2, '', '(min-width:900px) 40vw,100vw')}<div class="cj ro"><h2>${x.t.antes}</h2>${x.pol}</div></section>
${g.length ? `<section class="gl" id="fotos">${g.join('')}</section>` : ''}
${x.cons.length ? `<section class="cn" id="contacto"><h2>Pásale</h2>${x.con}</section>` : ''}
<div class="cin" aria-hidden="true"><p>${(x.s.map(s => `<span>${s.n}</span>`).join('') || `<span>${x.n}</span>`).repeat(4)}</p></div><footer>${x.fin}</footer><a class="lad" href="#servicios">Reservar cita</a></div>` }
