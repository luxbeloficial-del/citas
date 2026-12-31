// Lo arma herramientas/disenos.mjs (acomodo circulo): los cambios van en disenos.txt o en acomodos/
export const letra = 'family=Montserrat:wght@400;600;700;800'
export const ph = ['rg19','rg99'], gal = ['rg79','rg62','rg134','rg112']
export const ej = { name: 'Carril Seis', description: 'Natación para adultos, niños y los que le temen a lo hondo.', address: 'Ciudad Deportiva, Mérida', instagram: 'carrilseis', policy: 'Trae traje de baño, gorra y sandalias.', services: [['Clase muestra', 'Medimos tu nivel', 45, 120], ['Natación infantil', 'Desde los 4 años', 45, 220], ['Natación adultos', 'Desde cero', 60, 250], ['Nado libre', 'Carril reservado', 60, 130]] }
export default x => { const g = x.g('', '(min-width:900px) 18vw,40vw'); return `<div class="pg"><section class="he" id="inicio"><div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}</div><div class="rdo">${x.i(0, '', '(min-width:900px) 52vw,108vw', 1)}</div>${x.c()}</section>
<section class="ps" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><span>${s.t}</span><strong>${s.p}</strong></button>`).join('') || x.vacio}</div></section>
<section class="ju"><div class="rdo">${x.i(1, '', '(min-width:900px) 34vw,80vw')}</div><div><h2>${x.t.antes}</h2>${x.pol}</div></section>
${g.length ? `<section class="bu sc" id="fotos">${g.join('')}</section>` : ''}
<section class="fo"><div id="horario"><h2>Horario</h2>${x.hs}</div><div id="contacto"><h2>Contacto</h2>${x.con}</div></section><footer>${x.fin}</footer></div>` }
