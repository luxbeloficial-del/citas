// Lo arma herramientas/disenos.mjs (acomodo columna): los cambios van en disenos.txt o en acomodos/
export const letra = 'family=Archivo+Black&family=Archivo:wght@400;600;700'
export const ph = ['pel2','n31'], gal = ['pel26','kl6','n128','n30']
export const ej = { name: 'Melena Larga', description: 'Cuidamos el largo mientras te cambiamos el color.', address: 'Angelópolis, Puebla', instagram: 'melenalarga' }
export default x => { const g = x.g('', '(min-width:900px) 30vw,74vw'); return `<div class="pg"><section class="he" id="inicio"><div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}</div><figure>${x.i(0, '', '(min-width:900px) 45vw,82vw', 1)}${x.c()}</figure></section>
<section class="nu" id="servicios"><h2>${x.t.serv}</h2><ol>${x.s.map((s, k) => `<li><button ${s.a}><em>${k + 1}</em><b>${s.n}</b><span>${s.t}</span><strong>${s.p}</strong></button></li>`).join('')}</ol>${x.s.length ? '' : x.vacio}</section>
${g.length ? `<section class="ti sc" id="fotos">${g.join('')}</section>` : ''}
<section class="ho" id="horario"><h2>Horario</h2>${x.hc}<p>${x.ab}</p></section>
<section class="fi">${x.i(1, '', '(min-width:900px) 40vw,100vw')}<div id="contacto"><h2>Contacto</h2>${x.cot}<div class="po">${x.pol}</div></div></section><footer>${x.fin}</footer></div>` }
