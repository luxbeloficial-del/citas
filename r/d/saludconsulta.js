// Lo arma herramientas/disenos.mjs (acomodo marco): los cambios van en disenos.txt o en acomodos/
export const letra = 'family=Work+Sans:wght@400;600;700;800'
export const ph = ['rh24','rh15'], gal = ['rh2','sal13','kh9','rh37']
export const ej = { name: 'Consultorio Doce', description: 'Un consultorio tranquilo donde sí te explican.', address: 'Centro, Querétaro', instagram: 'consultoriodoce', policy: 'Si es tu primera vez, llega 10 minutos antes.', services: [['Primera consulta', 'Revisión y plan', 45, 450], ['Limpieza dental', 'Con ultrasonido', 45, 700], ['Endodoncia', 'Una o dos sesiones', 90, 3200], ['Corona', 'Medida y ajuste', 60, 4500]] }
export default x => { const g = x.g('', '(min-width:900px) 45vw,100vw'); return `<div class="pg"><section class="he" id="inicio"><div class="mr">${x.i(0, '', '100vw', 1)}<div class="et">${x.h(3)}</div></div><div class="ba">${x.d ? `<p>${x.d}</p>` : `<p>${x.ab}</p>`}${x.c()}</div></section>
<section class="ds" id="servicios"><div><h2>${x.t.serv}</h2><p>${x.ab}</p></div><div>${x.s.map(s => `<button ${s.a}><em>${s.t}</em><b>${s.n}</b><strong>${s.p}</strong></button>`).join('') || x.vacio}</div></section>
<section class="ds os" id="horario"><div><h2>Horario</h2></div><div>${x.hs}</div></section>
<section class="mr dos">${x.i(1, '', '100vw')}</section>
<section class="ds"><div><h2>${x.t.antes}</h2></div><div class="po">${x.pol}</div></section>
${g.length ? `<section class="gq" id="fotos">${g.join('')}</section>` : ''}
<section class="ds os" id="contacto"><div><h2>Contacto</h2></div><div>${x.con}</div></section><footer>${x.fin}</footer></div>` }
