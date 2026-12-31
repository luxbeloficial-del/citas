// Lo arma herramientas/disenos.mjs (acomodo ventana): los cambios van en disenos.txt o en acomodos/
export const letra = 'family=Playfair+Display:wght@700&family=Lato:wght@400;600;700'
export const ph = ['nn26','n126'], gal = ['pel29','kl6','n101','n128']
export const ej = { name: 'Balcón Rosa', description: 'Peinados, color y tratamientos en un salón con mucha luz.', address: 'Condesa, Ciudad de México', instagram: 'balconrosa' }
export default x => { const g = x.g('', '(min-width:900px) 25vw,50vw'); return `<div class="pg"><section class="he" id="inicio">${x.i(0, '', '100vw', 1)}<div class="ta">${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}${x.c()}<small class="${x.abre ? 'si' : ''}">${x.ab}</small></div></section>
<section class="li" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><i></i><strong>${s.p}</strong><span>${s.d ? s.d + ' · ' : ''}${s.t}</span></button>`).join('') || x.vacio}</div></section>
<section class="do"><div>${x.i(1, '', '(min-width:900px) 50vw,100vw')}</div><div id="horario"><h2>Horario</h2>${x.hs}</div></section>
${g.length ? `<section class="ga" id="fotos">${g.join('')}</section>` : ''}
<section class="pi" id="contacto"><div><h2>${x.t.antes}</h2>${x.pol}</div><div>${x.con}</div></section><footer>${x.fin}</footer></div>` }
