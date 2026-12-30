export const letra = 'family=Tilt+Neon&family=Barlow:wght@400;600'
export const ph = ['bel100', 'bel44', 'kl29'], gal = ['kl8', 'pel26', 'bel27', 'kl9', 'nn26', 'pel1']
export const ej = { name: 'Muy Bonita', description: 'Color de fantasía, decoloración y corte. Abrimos hasta tarde y la música la pones tú.', address: 'Zona Río, Tijuana', instagram: 'muybonita.color' }
export default x => { const g = x.g('', '(min-width:900px) 25vw,50vw'); return `<div class="pg"><section class="he" id="inicio">${x.i(0, '', '(min-width:900px) 100vw,190vw', 1)}<div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div></section>
<section class="ne" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><span>${s.t}</span><strong>${s.p}</strong></button>`).join('') || x.vacio}</div></section>
<section class="ro">${x.i(1, '', '100vw')}<div><h2>${x.t.antes}</h2>${x.pol}</div></section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<section class="ho" id="horario">${x.i(2, '', '(min-width:900px) 40vw,100vw')}<div><h2>Horario</h2>${x.hs}</div></section><footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
