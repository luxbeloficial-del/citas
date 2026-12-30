export const letra = 'family=Schibsted+Grotesk:wght@400;600;800'
export const ph = ['kc4', 'gym11'], gal = ['kc2', 'kc3', 'gym3', 'kc8']
export const ej = { name: 'Centro', description: 'Pilates y respiración con pocas palabras y mucha atención a la postura.', address: 'Del Valle, San Pedro Garza García', instagram: 'centro.pilates' }
export default x => { const g = x.g('', '(min-width:900px) 25vw,50vw'); return `<div class="pg"><section class="he" id="inicio"><div class="ci2">${x.i(0, '', '(min-width:900px) 50vw,120vw', 1)}</div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</section>
<section class="se" id="servicios"><h2>${x.t.serv}</h2>${x.s.map(s => `<button ${s.a}><i style="--a:${Math.min(s.m / 60, 1) * 360}deg"></i><b>${s.n}</b><span>${s.t}</span><strong>${s.p}</strong></button>`).join('') || x.vacio}</section>
<section class="ne">${x.i(1, '', '100vw')}<div><div><h2>${x.t.antes}</h2>${x.pol}</div><div id="horario"><h2>Horario</h2>${x.hc}</div></div></section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
