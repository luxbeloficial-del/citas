// Lo arma herramientas/disenos.mjs (acomodo ventana): los cambios van en disenos.txt o en acomodos/
export const letra = 'family=Cormorant+Garamond:wght@700&family=Open+Sans:wght@400;600;700'
export const ph = ['qc34','qc32'], gal = ['rc86','qc30','rc92','qc40']
export const ej = { name: 'Punta y Talón', description: 'Ballet para niñas, niños y adultos que siempre quisieron.', address: 'Coyoacán, Ciudad de México', instagram: 'puntaytalon', policy: 'Trae el cabello recogido y zapatillas de media punta.', services: [['Clase muestra', 'Ven a conocernos', 60, 100], ['Ballet infantil', 'De 4 a 8 años', 45, 180], ['Ballet intermedio', 'Barra y centro', 75, 240], ['Adultos principiantes', 'Sin experiencia', 60, 220]] }
export default x => { const g = x.g('', '(min-width:900px) 25vw,50vw'); return `<div class="pg"><section class="he" id="inicio">${x.i(0, '', '100vw', 1)}<div class="ta">${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}${x.c()}<small class="${x.abre ? 'si' : ''}">${x.ab}</small></div></section>
<section class="li" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><i></i><strong>${s.p}</strong><span>${s.d ? s.d + ' · ' : ''}${s.t}</span></button>`).join('') || x.vacio}</div></section>
<section class="do"><div>${x.i(1, '', '(min-width:900px) 50vw,100vw')}</div><div id="horario"><h2>Horario</h2>${x.hs}</div></section>
${g.length ? `<section class="ga" id="fotos">${g.join('')}</section>` : ''}
<section class="pi" id="contacto"><div><h2>${x.t.antes}</h2>${x.pol}</div><div>${x.con}</div></section><footer>${x.fin}</footer></div>` }
