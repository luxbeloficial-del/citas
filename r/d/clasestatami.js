// Lo arma herramientas/disenos.mjs (acomodo corte): los cambios van en disenos.txt o en acomodos/
export const letra = 'family=Oswald:wght@700&family=Heebo:wght@400;600;700'
export const ph = ['rg64','rg97'], gal = ['rg57','kg21','rg134','rh59']
export const ej = { name: 'Dojo Sol', description: 'Karate y judo para todas las edades.', address: 'Centro, Mazatlán', instagram: 'dojosol', policy: 'Trae uniforme si ya tienes. Se entrena sin zapatos.', services: [['Clase muestra', 'Ven a conocernos', 60, 80], ['Karate infantil', 'De 5 a 12 años', 60, 180], ['Karate adultos', 'Todos los grados', 75, 220], ['Judo', 'Caídas y agarres', 75, 220]] }
export default x => { const g = x.g('', '(min-width:900px) 33vw,100vw'); return `<div class="pg"><section class="he" id="inicio">${x.i(0, '', '(min-width:900px) 62vw,100vw', 1)}<div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div></section>
<section class="ba" id="servicios"><h2>${x.t.serv}</h2>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><span>${s.t}</span><strong>${s.p}</strong></button>`).join('') || x.vacio}</section>
<section class="cr">${x.i(1, '', '100vw')}<div><h2>${x.t.antes}</h2>${x.pol}</div></section>
<section class="hr" id="horario"><h2>Horario</h2>${x.hs}</section>
${g.length ? `<section class="gx" id="fotos">${g.join('')}</section>` : ''}
<section class="ct" id="contacto"><h2>Contacto</h2>${x.con}</section><footer>${x.fin}</footer></div>` }
