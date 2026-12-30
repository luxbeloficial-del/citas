export const letra = 'family=Gilda+Display&family=Karla:wght@400;600'
export const ph = ['bel127', 'bel34'], gal = ['bel27', 'kl20', 'pel33', 'kl10', 'pel7']
export const ej = { name: 'Rubor', description: 'Maquillaje y peinado para bodas, graduaciones y fotos. También a domicilio.', address: 'Reforma, Oaxaca', instagram: 'rubor.maquillaje' }
export default x => { const g = x.g('', '(min-width:900px) 30vw,60vw'); return `<div class="pg"><header>${x.mk}${x.ham}</header>${x.menu}<section class="he" id="inicio">${x.i(0, '', '(min-width:900px) 56vw,100vw', 1)}<div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div></section>
<section class="pa" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a}><i>${s.p}</i><b>${s.n}</b><span>${s.t}</span></button>`).join('') || x.vacio}</div></section>
<section class="an"><div><h2>${x.t.antes}</h2>${x.pol}</div>${x.i(1, '', '(min-width:900px) 50vw,100vw')}<div id="horario"><h2>Horario</h2>${x.hs}</div></section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
