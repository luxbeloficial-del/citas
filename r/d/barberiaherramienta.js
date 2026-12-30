export const letra = 'family=Chivo:wght@400;700&family=Chivo+Mono:wght@400;600'
export const ph = ['bar107', 'kb25', 'kb9'], gal = ['bar5', 'kb10', 'bar23', 'bar105', 'bar21']
export const ej = { name: 'Taller del Corte', description: 'Navaja, tijera y máquina. Cada herramienta se lava y se desinfecta delante de ti.', address: 'Barrio Santa Ana, Zacatecas', instagram: 'tallerdelcorte' }
export default x => { const g = x.g('', '(min-width:900px) 33vw,50vw'); return `<div class="pg"><header>${x.mk}<a href="#horario">Horario</a></header><section class="he" id="inicio">${x.i(0, '', '100vw', 1)}<div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}</div></section>
<section class="fi" id="servicios">${x.s.map(s => `<button ${s.a}><b>${s.n}</b><dl><div><dt>Tiempo</dt><dd>${s.t}</dd></div><div><dt>Precio</dt><dd>${s.p}</dd></div></dl></button>`).join('') || x.vacio}${x.c()}</section>
<section class="de"><div><h2>${x.t.antes}</h2>${x.pol}</div>${x.i(1, '', '(min-width:900px) 34vw,100vw')}<div id="horario"><h2>Horario</h2>${x.hc}</div></section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
