export const letra = 'family=Unbounded:wght@400;800&family=Figtree:wght@400;600'
export const ph = ['bel47', 'pel29'], gal = ['pel2', 'nn26', 'kl6', 'bel127', 'pel7', 'kl16']
export const ej = { name: 'Aire Rosa', description: 'Secado, ondas y peinado en cuarenta minutos. Entras con el cabello mojado y sales lista.', address: 'Providencia, Guadalajara', instagram: 'airerosa.salon' }
export default x => { const g = x.g('', '(min-width:900px) 33vw,50vw'); return `<div class="pg"><section class="he" id="inicio">${x.h(3)}<div>${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div>${x.i(0, '', '(min-width:900px) 46vw,80vw', 1)}</section>
<section class="pi" id="servicios"><h2>${x.t.serv}</h2>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><span>${s.t}</span><strong>${s.p}</strong></button>`).join('') || x.vacio}</section>
<section class="do">${x.i(1, '', '(min-width:900px) 50vw,100vw')}<div><h2>${x.t.antes}</h2>${x.pol}</div></section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<section class="ho" id="horario"><h2>Horario</h2>${x.hs}</section><footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
