export const letra = 'family=Hanken+Grotesk:wght@300;400;600'
export const ph = ['ks24', 'spa9', 'spa2'], gal = ['ks23', 'ks14', 'spa5', 'spa40']
export const ej = { name: 'Taller de Calma', description: 'Una sola cabina, una sola persona a la vez. Aceites que preparamos aquí.', address: 'Colonia Americana, Guadalajara', instagram: 'tallerdecalma' }
export default x => { const g = x.g('', '(min-width:900px) 24vw,44vw'), max = Math.max(...x.s.map(s => s.m), 1); return `<div class="pg"><header>${x.mk}${x.c('b', 'Reservar')}</header>
<section class="he" id="inicio"><p class="la">${x.ab}</p>${x.i(0, '', '(min-width:900px) 50vw,82vw', 1)}${x.h(3)}${x.d ? `<p class="de">${x.d}</p>` : ''}</section>
<section class="ba" id="servicios"><h2>${x.t.serv}</h2>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><strong>${s.p}</strong>${s.d ? `<small>${s.d}</small>` : ''}<i style="--w:${Math.max(24, Math.round(s.m / max * 100))}%"><em>${s.t}</em></i></button>`).join('') || x.vacio}</section>
<section class="do">${x.i(1, '', '(min-width:900px) 30vw,56vw')}<div><h2>${x.t.antes}</h2>${x.pol}</div>${x.i(2, '', '(min-width:900px) 40vw,82vw')}<div id="horario"><h2>Horario</h2>${x.hs}</div></section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<section class="cn" id="contacto"><h2>Contacto</h2>${x.cot}</section><footer>${x.fin}</footer></div>` }
