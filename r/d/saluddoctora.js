// Lo arma herramientas/disenos.mjs (acomodo arco): los cambios van en disenos.txt o en acomodos/
export const letra = 'family=Libre+Baskerville:wght@700&family=Source+Sans+3:wght@400;600;700'
export const ph = ['sal22','rh60'], gal = ['rh18','rs106','sal6','kh20']
export const ej = { name: 'Dra. Inés Robles', description: 'Pediatría con paciencia y sin salas llenas.', address: 'Del Valle, Ciudad de México', instagram: 'drainesrobles', policy: 'Trae la cartilla de vacunación y llega 10 minutos antes.', services: [['Consulta pediátrica', 'De 0 a 16 años', 40, 700], ['Control de niño sano', 'Peso, talla y desarrollo', 40, 650], ['Vacunas', 'Con registro en cartilla', 20, 450], ['Lactancia', 'Asesoría para mamás', 50, 600]] }
export default x => { const g = x.g('', '(min-width:900px) 30vw,46vw'); return `<div class="pg"><section class="he" id="inicio"><div class="ar">${x.i(0, '', '(min-width:900px) 40vw,78vw', 1)}</div><div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div></section>
<section class="ca" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a}><b>${s.n}</b>${s.d ? `<span>${s.d}</span>` : ''}<strong>${s.p}</strong><small>${s.t}</small></button>`).join('') || x.vacio}</div></section>
<section class="ve"><div class="ar">${x.i(1, '', '(min-width:900px) 34vw,60vw')}</div><div id="horario"><h2>Horario</h2>${x.hc}</div></section>
${g.length ? `<section class="gg" id="fotos">${g.map(i => `<div class="ar">${i}</div>`).join('')}</section>` : ''}
<section class="fn" id="contacto"><h2>${x.t.antes}</h2>${x.pol}${x.con}</section><footer>${x.fin}</footer></div>` }
