export const letra = 'family=Oleo+Script:wght@700&family=Asap:wght@400;600'
export const ph = ['una5', 'una4'], gal = ['una8', 'una1', 'una2', 'una6', 'nn8']
export const ej = { name: 'Cariñito', description: 'Letras, corazones e iniciales pintados a mano. Tráenos el nombre y lo escribimos.', address: 'Barrio de Xanenetla, Puebla', instagram: 'carinito.unas' }
const co = '<svg viewBox="0 0 24 22" aria-hidden="true"><path d="M12 21C4.500 15 1 11.500 1 7a5.800 5.800 0 0 1 11-2.600A5.800 5.800 0 0 1 23 7c0 4.500-3.500 8-11 14z"/></svg>'
export default x => { const g = x.g('', '(min-width:900px) 25vw,60vw'); return `<div class="pg"><section class="he" id="inicio">${x.i(0, '', '(min-width:900px) 100vw,150vw', 1)}<div class="ti">${x.h(3)}</div></section><div class="su">${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div>
<section class="ca" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a}>${co}<b>${s.n}</b>${s.d ? `<small>${s.d}</small>` : ''}<span>${s.t}</span><strong>${s.p}</strong></button>`).join('') || x.vacio}</div></section>
<section class="so"><div><h2>${x.t.antes}</h2>${x.pol}</div>${x.i(1, '', '(min-width:900px) 40vw,100vw')}<div id="horario"><h2>Horario</h2>${x.hc}</div></section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
