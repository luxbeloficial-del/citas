// Lo arma herramientas/disenos.mjs (acomodo circulo): los cambios van en disenos.txt o en acomodos/
export const letra = 'family=Quicksand:wght@400;600;700'
export const ph = ['sal13','kh10'], gal = ['kh9','rh15','sal30','rh2']
export const ej = { name: 'Muela Feliz', description: 'Dentistas para niños y para adultos con miedo al dentista.', address: 'Zapopan, Jalisco', instagram: 'muelafeliz', policy: 'Si es tu primera vez, llega 10 minutos antes.', services: [['Revisión dental', 'Diagnóstico y plan', 30, 350], ['Limpieza', 'Con ultrasonido', 45, 650], ['Resina', 'Del color de tu diente', 45, 850], ['Dentista para niños', 'Sin prisas', 40, 500]] }
export default x => { const g = x.g('', '(min-width:900px) 18vw,40vw'); return `<div class="pg"><section class="he" id="inicio"><div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}</div><div class="rdo">${x.i(0, '', '(min-width:900px) 52vw,108vw', 1)}</div>${x.c()}</section>
<section class="ps" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><span>${s.t}</span><strong>${s.p}</strong></button>`).join('') || x.vacio}</div></section>
<section class="ju"><div class="rdo">${x.i(1, '', '(min-width:900px) 34vw,80vw')}</div><div><h2>${x.t.antes}</h2>${x.pol}</div></section>
${g.length ? `<section class="bu sc" id="fotos">${g.join('')}</section>` : ''}
<section class="fo"><div id="horario"><h2>Horario</h2>${x.hs}</div><div id="contacto"><h2>Contacto</h2>${x.con}</div></section><footer>${x.fin}</footer></div>` }
