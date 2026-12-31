// Lo arma herramientas/disenos.mjs (acomodo circulo): los cambios van en disenos.txt o en acomodos/
export const letra = 'family=Outfit:wght@400;600;700'
export const ph = ['rc14','rc64'], gal = ['qc48','qc49','qc47','rc1']
export const ej = { name: 'Barro Bueno', description: 'Cerámica en torno: te llevas a casa lo que hagas.', address: 'Tlaquepaque, Jalisco', instagram: 'barrobueno', policy: 'Ven con ropa que se pueda manchar. El barro y el horno están incluidos.', services: [['Primera pieza', 'Una taza para ti', 90, 380], ['Torno inicial', 'Centrar y levantar', 120, 450], ['Modelado a mano', 'Platos y macetas', 120, 390], ['Esmaltado', 'Color y horno', 60, 250]] }
export default x => { const g = x.g('', '(min-width:900px) 18vw,40vw'); return `<div class="pg"><section class="he" id="inicio"><div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}</div><div class="rdo">${x.i(0, '', '(min-width:900px) 52vw,108vw', 1)}</div>${x.c()}</section>
<section class="ps" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><span>${s.t}</span><strong>${s.p}</strong></button>`).join('') || x.vacio}</div></section>
<section class="ju"><div class="rdo">${x.i(1, '', '(min-width:900px) 34vw,80vw')}</div><div><h2>${x.t.antes}</h2>${x.pol}</div></section>
${g.length ? `<section class="bu sc" id="fotos">${g.join('')}</section>` : ''}
<section class="fo"><div id="horario"><h2>Horario</h2>${x.hs}</div><div id="contacto"><h2>Contacto</h2>${x.con}</div></section><footer>${x.fin}</footer></div>` }
