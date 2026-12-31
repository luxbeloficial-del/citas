// Lo arma herramientas/disenos.mjs (acomodo marco): los cambios van en disenos.txt o en acomodos/
export const letra = 'family=Barlow+Condensed:wght@700&family=Barlow:wght@400;600;700'
export const ph = ['rg53','qg74'], gal = ['rg22','rg99','rg112','rg79']
export const ej = { name: 'Manos al Muro', description: 'Escalada en muro los martes y en roca los domingos.', address: 'Huasteca, Nuevo León', instagram: 'manosalmuro', policy: 'Las zapatillas y el arnés están incluidos.', services: [['Primera escalada', 'Seguridad y nudos', 90, 280], ['Técnica en muro', 'Pies, manos y equilibrio', 90, 320], ['Escalada infantil', 'Desde los 7 años', 60, 220], ['Salida a roca', 'Domingos, medio día', 300, 950]] }
export default x => { const g = x.g('', '(min-width:900px) 45vw,100vw'); return `<div class="pg"><section class="he" id="inicio"><div class="mr">${x.i(0, '', '100vw', 1)}<div class="et">${x.h(3)}</div></div><div class="ba">${x.d ? `<p>${x.d}</p>` : `<p>${x.ab}</p>`}${x.c()}</div></section>
<section class="ds" id="servicios"><div><h2>${x.t.serv}</h2><p>${x.ab}</p></div><div>${x.s.map(s => `<button ${s.a}><em>${s.t}</em><b>${s.n}</b><strong>${s.p}</strong></button>`).join('') || x.vacio}</div></section>
<section class="ds os" id="horario"><div><h2>Horario</h2></div><div>${x.hs}</div></section>
<section class="mr dos">${x.i(1, '', '100vw')}</section>
<section class="ds"><div><h2>${x.t.antes}</h2></div><div class="po">${x.pol}</div></section>
${g.length ? `<section class="gq" id="fotos">${g.join('')}</section>` : ''}
<section class="ds os" id="contacto"><div><h2>Contacto</h2></div><div>${x.con}</div></section><footer>${x.fin}</footer></div>` }
