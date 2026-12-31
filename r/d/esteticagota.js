// Lo arma herramientas/disenos.mjs (acomodo pantalla): los cambios van en disenos.txt o en acomodos/
export const letra = 'family=Urbanist:wght@400;600;700;800'
export const ph = ['rs55','rs21'], gal = ['rs22','rs70','ke8','n41']
export const ej = { name: 'Gota a Gota', description: 'Sueros hechos para tu tipo de piel.', address: 'Santa Fe, Ciudad de México', instagram: 'gotaagota' }
export default x => { const g = x.g('', '(min-width:900px) 40vw,88vw'); return `<div class="pg"><section class="he" id="inicio">${x.i(0, '', '100vw', 1)}<header>${x.mk}${x.ham}</header><div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div></section>${x.menu}
<section class="fc" id="servicios"><h2>${x.t.serv}</h2><div class="sc">${x.s.map(s => `<button ${s.a}>${x.sf(s) || `<i>${x.ini}</i>`}<b>${s.n}</b><span>${s.t}</span><strong>${s.p}</strong></button>`).join('') || x.vacio}</div></section>
<section class="ab"><div id="horario"><h2>Horario</h2>${x.hs}</div><div><h2>${x.t.antes}</h2>${x.pol}</div></section>
<section class="an">${x.i(1, '', '100vw')}</section>
${g.length ? `<section class="gr" id="fotos"><h2>${x.t.gal}</h2>${g.map(i => `<figure>${i}</figure>`).join('')}</section>` : ''}
<section class="co" id="contacto"><h2>Contacto</h2>${x.con}${x.mapa}</section><footer>${x.fin}</footer></div>` }
