export const letra = 'family=Staatliches&family=IBM+Plex+Sans+Condensed:wght@400;600'
export const ph = ['gym2', 'gym8'], gal = ['gym137', 'gym1', 'kg14', 'gym5', 'kg16']
export const ej = { name: 'Veinte Kilos', description: 'Barra, discos y buena técnica. Te enseñamos a levantar antes de ponerle peso.', address: 'Santa Catarina, Nuevo León', instagram: 'veintekilos' }
export default x => { const g = x.g('', '(min-width:900px) 40vw,100vw'), M = Math.max(...x.s.map(s => s.m), 1); return `<div class="pg"><section class="he" id="inicio">${x.i(0, '', '(min-width:900px) 100vw,190vw', 1)}<div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}</div></section>
<section class="di" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button style="--k:${(.62 + .38 * s.m / M).toFixed(2)}" ${s.a}><i><strong>${s.p}</strong></i><b>${s.n}</b><span>${s.t}</span></button>`).join('') || x.vacio}</div>${x.c()}</section>
<section class="an"><div><h2>${x.t.antes}</h2>${x.pol}</div>${x.i(1, '', '(min-width:900px) 50vw,100vw')}<div class="ho" id="horario"><h2>Horario</h2>${x.hc}</div></section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
