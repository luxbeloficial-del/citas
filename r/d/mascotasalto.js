// Lo arma herramientas/disenos.mjs (acomodo corte): los cambios van en disenos.txt o en acomodos/
export const letra = 'family=Barlow+Condensed:wght@700&family=Barlow:wght@400;600;700'
export const ph = ['rm1','mas143'], gal = ['rm16','mas146','rm32','mas11']
export const ej = { name: 'Pista Perruna', description: 'Agilidad, obediencia y buena compañía.', address: 'Metepec, Estado de México', instagram: 'pistaperruna', policy: 'Trae su correa, su cartilla y agua.', services: [['Clase muestra', 'Conoce la pista', 45, 150], ['Agilidad', 'Saltos y túnel', 60, 320], ['Obediencia', 'En grupo', 60, 300], ['Clase privada', 'Uno a uno', 60, 480]] }
export default x => { const g = x.g('', '(min-width:900px) 33vw,100vw'); return `<div class="pg"><section class="he" id="inicio">${x.i(0, '', '(min-width:900px) 62vw,100vw', 1)}<div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div></section>
<section class="ba" id="servicios"><h2>${x.t.serv}</h2>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><span>${s.t}</span><strong>${s.p}</strong></button>`).join('') || x.vacio}</section>
<section class="cr">${x.i(1, '', '100vw')}<div><h2>${x.t.antes}</h2>${x.pol}</div></section>
<section class="hr" id="horario"><h2>Horario</h2>${x.hs}</section>
${g.length ? `<section class="gx" id="fotos">${g.join('')}</section>` : ''}
<section class="ct" id="contacto"><h2>Contacto</h2>${x.con}</section><footer>${x.fin}</footer></div>` }
