export const letra = 'family=Chango&family=Rubik:wght@400;600'
export const ph = ['mas10', 'mas1'], gal = ['mas8', 'km28', 'mas7', 'km6', 'mas143']
export const ej = { name: 'Orejas', description: 'Baño, corte y limpieza de oídos. Sobre todo los oídos.', address: 'Colonia Nápoles, Ciudad de México', instagram: 'orejas.perros' }
export default x => { const g = x.g('', '(min-width:900px) 33vw,50vw'); return `<div class="pg"><section class="he" id="inicio">${x.h(2)}${x.i(0, '', '(min-width:900px) 50vw,100vw', 1)}</section><div class="su">${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div>
<section class="li" id="servicios"><h2>${x.t.serv}</h2>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><span>${s.t}</span><strong>${s.p}</strong></button>`).join('') || x.vacio}</section>
<section class="an">${x.i(1, '', '(min-width:900px) 50vw,100vw')}<div><h2>${x.t.antes}</h2>${x.pol}</div></section>
<section class="ho" id="horario"><h2>Horario</h2>${x.hs}</section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
