export const letra = 'family=Overpass:wght@400;700;900&family=Overpass+Mono:wght@400;600'
export const ph = ['est41', 'est152'], gal = ['est33', 'est6', 'ke8', 'est1', 'est2']
export const ej = { name: 'Fórmula 8', description: 'Peelings, ácidos y sueros preparados para tu piel. Primero la revisamos, luego mezclamos.', address: 'Polanco, Ciudad de México', instagram: 'formula8.piel' }
export default x => { const g = x.g('', '(min-width:900px) 20vw,50vw'); return `<div class="pg"><section class="he" id="inicio"><div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div>${x.i(0, '', '(min-width:900px) 55vw,100vw', 1)}</section>
<section class="et" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><small>${s.d || '&nbsp;'}</small><span>${s.t}</span><strong>${s.p}</strong></button>`).join('') || x.vacio}</div></section>
<section class="an">${x.i(1, '', '(min-width:900px) 40vw,100vw')}<div><h2>${x.t.antes}</h2>${x.pol}<div id="horario"><h2>Horario</h2>${x.hs}</div></div></section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
