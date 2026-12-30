export const letra = 'family=Titan+One&family=Nunito:wght@600;800'
export const ph = ['km10', 'km18', 'mas17'], gal = ['mas7', 'km31', 'mas4', 'mas18']
export const ej = { name: 'Bola de Pelos', description: 'Baño, corte y uñas para perros y gatos. Uno a la vez, sin jaulas y con mucha paciencia.', address: 'Colonia Escandón, Ciudad de México', instagram: 'boladepelos.mx' }
// Cada renglón toma el color del fondo de su retrato, así la mascota parece salir del renglón
const R = [['km32', '#0476a4', '#fff'], ['mas10', '#dd642d', '#fff'], ['km10', '#e2c4b9', '#3a1f14'], ['mas17', '#edb507', '#2b2005'], ['mas18', '#c30305', '#fff']]
export default x => { const g = x.g('', '(min-width:900px) 25vw,50vw'); return `<div class="pg"><section class="he" id="inicio">${x.i(0, 'a', '(min-width:900px) 34vw,100vw', 1)}${x.i(1, 'b', '(min-width:900px) 33vw,50vw', 1)}${x.i(2, 'c', '(min-width:900px) 33vw,50vw', 1)}${x.h(2)}</section>
<section class="in">${x.d ? `<p>${x.d}</p>` : ''}<div>${x.c()}${x.ws ? `<a class="w" href="${x.ws}" target="_blank" rel="noopener">WhatsApp</a>` : ''}</div></section>
<section class="se" id="servicios">${x.s.map(s => { const r = R[s.i % 5]; return `<button style="background:${r[1]};color:${r[2]}" ${s.a}><span><b>${s.n}</b><small>${s.d ? s.d + '. ' : ''}${s.t}</small><strong>${s.p}</strong></span>${x.mio && !s.own ? x.f(r[0], 'z' + (s.i % 5), '(min-width:900px) 40vw,50vw') : x.sf(s)}</button>` }).join('') || x.vacio}</section>
<section class="ho" id="horario"><h2>${x.abre ? 'Hoy sí abrimos' : 'Horario'}</h2><ul>${x.dias.map(d => `<li class="${d.hoy ? 'hoy' : ''}"><b>${d.n}</b><span>${d.t}</span></li>`).join('')}</ul></section>
<section class="an"><h2>${x.t.antes}</h2><div>${x.pol}</div><div id="contacto">${x.con}</div></section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer>${x.fin}</footer></div>` }
