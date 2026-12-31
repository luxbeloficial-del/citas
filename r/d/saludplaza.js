// Lo arma herramientas/disenos.mjs (acomodo ventana): los cambios van en disenos.txt o en acomodos/
export const letra = 'family=Montserrat:wght@400;600;700;800'
export const ph = ['rh51','sal7'], gal = ['sal6','kh1','sal121','rs103']
export const ej = { name: 'Clínica La Plaza', description: 'Medicina general y especialistas en el mismo piso.', address: 'Centro, San Luis Potosí', instagram: 'clinicalaplaza' }
export default x => { const g = x.g('', '(min-width:900px) 25vw,50vw'); return `<div class="pg"><section class="he" id="inicio">${x.i(0, '', '100vw', 1)}<div class="ta">${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}${x.c()}<small class="${x.abre ? 'si' : ''}">${x.ab}</small></div></section>
<section class="li" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><i></i><strong>${s.p}</strong><span>${s.d ? s.d + ' · ' : ''}${s.t}</span></button>`).join('') || x.vacio}</div></section>
<section class="do"><div>${x.i(1, '', '(min-width:900px) 50vw,100vw')}</div><div id="horario"><h2>Horario</h2>${x.hs}</div></section>
${g.length ? `<section class="ga" id="fotos">${g.join('')}</section>` : ''}
<section class="pi" id="contacto"><div><h2>${x.t.antes}</h2>${x.pol}</div><div>${x.con}</div></section><footer>${x.fin}</footer></div>` }
