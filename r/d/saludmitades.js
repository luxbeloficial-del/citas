// Lo arma herramientas/disenos.mjs (acomodo doble): los cambios van en disenos.txt o en acomodos/
export const letra = 'family=Outfit:wght@400;600;700;800'
export const ph = ['rh19','sal30'], gal = ['rh15','kh9','rh2','kh10']
export const ej = { name: 'Molar', description: 'Ortodoncia, limpieza y blanqueamiento con precio cerrado.', address: 'Angelópolis, Puebla', instagram: 'molar', policy: 'Si es tu primera vez, llega 10 minutos antes.', services: [['Valoración', 'Con radiografía', 30, 400], ['Ortodoncia', 'Ajuste mensual', 30, 900], ['Limpieza', 'Con ultrasonido', 45, 700], ['Blanqueamiento', 'En una sesión', 90, 2800]] }
export default x => { const g = x.g('', '(min-width:900px) 33vw,66vw'); return `<div class="pg"><section class="he" id="inicio"><div class="iz">${x.nav()}${x.h(4)}${x.c()}</div>${x.i(0, '', '(min-width:900px) 50vw,100vw', 1)}</section>
${x.d ? `<section class="fr"><p>${x.d}</p></section>` : ''}
<section class="im" id="servicios">${x.i(1, '', '(min-width:900px) 50vw,100vw')}<div><h2>${x.t.serv}</h2>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><strong>${s.p}</strong>${s.d ? `<span>${s.d}</span>` : ''}<em>${s.t}</em></button>`).join('') || x.vacio}</div></section>
<section class="hh" id="horario"><h2>Horario</h2>${x.hs}</section>
${g.length ? `<section class="gz sc" id="fotos">${g.join('')}</section>` : ''}
<section class="zz" id="contacto"><div><h2>${x.t.antes}</h2>${x.pol}</div><div><h2>Contacto</h2>${x.con}</div></section><footer>${x.fin}</footer></div>` }
