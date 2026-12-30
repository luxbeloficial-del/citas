export const letra = 'family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;1,6..96,400;1,6..96,500&family=Questrial'
export const ph = ['spa131', 'spa2'], gal = ['spa26', 'spa40', 'spa9', 'spa5']
export const ej = { name: 'Casa Orquídea', description: 'Rituales para una, para dos o para la mamá que nunca se da tiempo.', address: 'San Ángel, Ciudad de México', instagram: 'casaorquidea.spa' }
export default x => { const g = x.g('', '(min-width:900px) 24vw,46vw'); return `<div class="pg"><section class="ma" id="inicio"><div class="ho1">${x.i(0, '', '(min-width:900px) 36vw,76vw', 1)}${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}${x.c('b')}</div>
<div class="ho2" id="servicios"><h2>${x.t.serv}</h2>${x.s.map(s => `<button ${s.a}><span><b>${s.n}</b><i></i><strong>${s.p}</strong></span><small>${s.d ? `${s.d}. ` : ''}${s.t}</small></button>`).join('') || x.vacio}</div></section>
<section class="ro">${x.i(1, '', '(min-width:900px) 50vw,100vw')}<div><h2>${x.t.antes}</h2>${x.pol}</div></section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}
<section class="ta"><div id="horario"><h2>Horario</h2>${x.hc}</div>${x.cons.length ? `<div id="contacto"><h2>Contacto</h2>${x.con}</div>` : ''}</section><footer>${x.fin}</footer></div>` }
