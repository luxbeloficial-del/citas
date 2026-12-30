export const letra = 'family=Paytone+One&family=Mulish:wght@400;700'
export const ph = ['km32', 'km27'], gal = ['mas11', 'km31', 'mas18', 'mas17', 'km10']
export const ej = { name: 'Capitán Bulldog', description: 'Guardería y baño para perros chatos, chaparros y consentidos.', address: 'Zona Esmeralda, Atizapán', instagram: 'capitanbulldog' }
export default x => { const g = x.g('', '(min-width:900px) 25vw,60vw'); return `<div class="pg"><section class="he" id="inicio">${x.i(0, '', '(min-width:900px) 100vw,160vw', 1)}<div>${x.h(3)}</div></section><section class="su">${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</section>
<section class="pl" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a}><i></i><b>${s.n}</b><span>${s.t}</span><strong>${s.p}</strong></button>`).join('') || x.vacio}</div></section>
<section class="an"><div><h2>${x.t.antes}</h2>${x.pol}</div>${x.i(1, '', '(min-width:900px) 40vw,100vw')}<div id="horario"><h2>Horario</h2>${x.hc}</div></section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
