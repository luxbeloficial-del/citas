// Lo arma herramientas/disenos.mjs (acomodo boleto): los cambios van en disenos.txt o en acomodos/
export const letra = 'family=Josefin+Sans:wght@400;600;700'
export const ph = ['rc148','rc0'], gal = ['rc25','kc18','rc146','rc145']
export const ej = { name: 'Tecla Blanca', description: 'Piano para niños y adultos, con piano de cola para practicar.', address: 'Centro, Guanajuato', instagram: 'teclablanca', policy: 'No necesitas piano en casa para empezar.', services: [['Clase muestra', 'Conoce el piano', 45, 120], ['Piano inicial', 'Dos manos y lectura', 50, 300], ['Piano para niños', 'Desde los 5 años', 40, 260], ['Repertorio', 'Prepara tu recital', 60, 380]] }
export default x => { const g = x.g('', '(min-width:900px) 25vw,50vw'); return `<div class="pg"><section class="he" id="inicio"><div class="bo"><div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}</div><div class="ta">${x.c()}<small>${x.ab}</small></div></div>${x.i(0, '', '100vw', 1)}</section>
<section class="cp" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a}><span><b>${s.n}</b><em>${s.t}</em></span><strong>${s.p}</strong></button>`).join('') || x.vacio}</div></section>
${g.length ? `<section class="gb" id="fotos">${g.join('')}</section>` : ''}
<section class="hb"><div id="horario"><h2>Horario</h2>${x.hs}</div>${x.i(1, '', '(min-width:900px) 50vw,100vw')}</section>
<section class="ub" id="contacto"><div><h2>${x.t.antes}</h2>${x.pol}</div><div><h2>Contacto</h2>${x.con}</div></section><footer>${x.fin}</footer></div>` }
