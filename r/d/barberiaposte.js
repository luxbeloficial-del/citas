export const letra = 'family=Alfa+Slab+One&family=Public+Sans:wght@400;700'
export const ph = ['kb18', 'bar12', 'bar10'], gal = ['bar5', 'bar106', 'bar23', 'kb25', 'bar9']
export const ej = { name: 'El Tío Beto', description: 'Tres generaciones cortando el pelo en la misma esquina. Papás, hijos y nietos.', address: 'Barrio de Santiago, Mérida', instagram: 'eltiobeto.barberia' }
export default x => { const g = x.g('', '(min-width:900px) 30vw,80vw'); return `<div class="pg"><div class="po" aria-hidden="true"></div><main><section class="he" id="inicio">${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}${x.i(0, '', '(min-width:900px) 50vw,90vw', 1)}${x.c()}</section>
<section class="pr" id="servicios"><h2>Precios</h2>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><i></i><strong>${s.p}</strong><span>${s.t}</span></button>`).join('') || x.vacio}</section>
<section class="ni">${x.i(1, '', '(min-width:900px) 50vw,90vw')}<div><h2>${x.t.antes}</h2>${x.pol}</div></section>
<section class="ho" id="horario"><h2>Horario</h2>${x.hs}<p>${x.ab}</p></section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
