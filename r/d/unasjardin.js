export const letra = 'family=Rozha+One&family=Hind:wght@400;600'
export const ph = ['una26', 'una123', 'nn7'], gal = ['una4', 'una2', 'nn3', 'una6', 'una154']
export const ej = { name: 'Flor de Mayo', description: 'Pedicure con flores, exfoliación de azúcar y masaje de piernas.', address: 'Las Ánimas, Puebla', instagram: 'flordemayo.pies' }
export default x => { const g = x.g('', '(min-width:900px) 33vw,50vw'); return `<div class="pg"><section class="he" id="inicio">${x.i(0, '', '100vw', 1)}<svg viewBox="0 0 390 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40V14Q32.500 -14 65 14T130 14T195 14T260 14T325 14T390 14V40z"/></svg><div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div></section>
<section class="fl" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map((s, k) => `<button ${s.a}>${x.s.findIndex(o => o.u === s.u) === k && x.sf(s) || '<i></i>'}<b>${s.n}</b><span>${s.t}</span><strong>${s.p}</strong></button>`).join('') || x.vacio}</div></section>
<section class="an">${x.i(1, '', '(min-width:900px) 50vw,100vw')}<div><h2>${x.t.antes}</h2>${x.pol}</div></section>
<section class="ho" id="horario"><div><h2>Horario</h2>${x.hs}</div>${x.i(2, '', '(min-width:900px) 30vw,60vw')}</section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
