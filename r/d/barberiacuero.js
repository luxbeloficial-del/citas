export const letra = 'family=Ultra&family=Vollkorn:wght@400;600'
export const ph = ['bar8', 'bar105', 'bar2'], gal = ['kb19', 'kb10', 'bar21', 'bar107', 'bar28']
export const ej = { name: 'Sillón Viejo', description: 'Un solo sillón de 1940, una sola persona a la vez. Corte a tijera y afeitado con toalla caliente.', address: 'Centro Histórico, Morelia', instagram: 'sillonviejo' }
export default x => { const g = x.g('', '(min-width:900px) 40vw,100vw'); return `<div class="pg"><section class="he" id="inicio">${x.i(0, '', '(min-width:900px) 100vw,170vw', 1)}<div class="pz">${x.h(3)}${x.c()}</div></section>
<section class="cu">${x.d ? `<p class="de">${x.d}</p>` : ''}<h2 id="servicios">${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><span>${s.t}</span><strong>${s.p}</strong></button>`).join('') || x.vacio}</div></section>
<section class="af">${x.i(1, '', '100vw')}<div class="pz"><h2>${x.t.antes}</h2>${x.pol}</div></section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<section class="ho" id="horario"><h2>Horario</h2>${x.hc}</section><footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
