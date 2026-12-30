export const letra = 'family=Courier+Prime:wght@400;700&family=Yeseva+One'
export const ph = ['nn3', 'una6'], gal = ['una4', 'una2', 'nn7']
export const ej = { name: 'Mano a Mano', description: 'Manicure lento, sin máquinas ruidosas. Atendemos a dos personas por turno.', address: 'Centro, Mérida', instagram: 'manoamano.mid' }
export default x => { const g = x.g('', '33vw'); return `<div class="pg"><section class="he" id="inicio">${x.i(0, 'iz', '(min-width:900px) 28vw,50vw', 1)}${x.i(1, 'de', '(min-width:900px) 28vw,50vw', 1)}<div><p class="se">${x.ini}</p>${x.h(3)}${x.dir ? `<p>${x.dir}</p>` : ''}${x.c('b', 'Reservar')}</div></section>
<section class="ca" id="servicios">${x.d ? `<p class="in">${x.d}</p>` : ''}<h2>Menú de servicios</h2>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><strong>${s.p}</strong><small>${s.d ? s.d + ', ' : ''}${s.t}</small></button>`).join('') || x.vacio}</section>
${g.length ? `<div class="bn" id="fotos">${g.slice(0, 6).join('')}</div>` : ''}
<section class="ta"><div id="horario"><h2>Horario</h2>${x.hs}</div><div id="contacto"><h2>Datos</h2>${x.cot}<div class="po">${x.pol}</div></div></section><footer>${x.fin}</footer></div>` }
