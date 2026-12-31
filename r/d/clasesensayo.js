// Lo arma herramientas/disenos.mjs (acomodo pantalla): los cambios van en disenos.txt o en acomodos/
export const letra = 'family=Bebas+Neue&family=Mulish:wght@400;600;700'
export const ph = ['qc54','rc10'], gal = ['qc55','rc7','rc21','kc16']
export const ej = { name: 'Sala de Ensayo', description: 'Batería, bajo y guitarra para armar tu primera banda.', address: 'Doctores, Ciudad de México', instagram: 'saladeensayo', policy: 'Trae tus baquetas o tu guitarra. Los amplificadores los ponemos nosotros.', services: [['Batería', 'Ritmos y lectura', 60, 320, 'rc10'], ['Guitarra eléctrica', 'Riffs y escalas', 60, 300, 'rc21'], ['Bajo', 'Técnica y groove', 60, 300, 'qc55'], ['Ensayo de banda', 'Sala equipada', 120, 450, 'qc54']] }
export default x => { const g = x.g('', '(min-width:900px) 40vw,88vw'); return `<div class="pg"><section class="he" id="inicio">${x.i(0, '', '100vw', 1)}<header>${x.mk}${x.ham}</header><div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div></section>${x.menu}
<section class="fc" id="servicios"><h2>${x.t.serv}</h2><div class="sc">${x.s.map(s => `<button ${s.a}>${x.sf(s) || `<i>${x.ini}</i>`}<b>${s.n}</b><span>${s.t}</span><strong>${s.p}</strong></button>`).join('') || x.vacio}</div></section>
<section class="ab"><div id="horario"><h2>Horario</h2>${x.hs}</div><div><h2>${x.t.antes}</h2>${x.pol}</div></section>
<section class="an">${x.i(1, '', '100vw')}</section>
${g.length ? `<section class="gr" id="fotos"><h2>${x.t.gal}</h2>${g.map(i => `<figure>${i}</figure>`).join('')}</section>` : ''}
<section class="co" id="contacto"><h2>Contacto</h2>${x.con}${x.mapa}</section><footer>${x.fin}</footer></div>` }
