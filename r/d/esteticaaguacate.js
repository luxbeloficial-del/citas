export const letra = 'family=Caprasimo&family=Figtree:wght@400;600'
export const ph = ['est14', 'est2'], gal = ['est41', 'est152', 'ke5', 'est33', 'kl13']
export const ej = { name: 'Palta', description: 'Faciales con aguacate, avena y miel. Lo que te ponemos en la cara se podría desayunar.', address: 'Uruapan, Michoacán', instagram: 'palta.facial' }
export default x => { const g = x.g('', '(min-width:900px) 33vw,50vw'); return `<div class="pg"><section class="he" id="inicio">${x.i(0, '', '(min-width:900px) 70vw,140vw', 1)}<div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div></section>
<section class="ag" id="servicios"><h2>${x.t.serv}</h2>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><span>${s.d ? s.d + '. ' : ''}${s.t.replace(/ /g, '\u00a0')}</span><i>${s.p}</i></button>`).join('') || x.vacio}</section>
<section class="an"><div><h2>${x.t.antes}</h2>${x.pol}</div>${x.i(1, '', '(min-width:900px) 50vw,100vw')}</section>
<section class="ho" id="horario"><h2>Horario</h2>${x.hs}</section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
