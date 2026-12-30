export const letra = 'family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800'
export const ph = ['spa132', 'spa115'], gal = ['spa26', 'spa6', 'spa9', 'spa2']
export const ej = { name: 'Buen Lomo', description: 'Masaje deportivo y descontracturante. Vienes torcido, sales derecho.', address: 'Colonia Narvarte, Ciudad de México', instagram: 'buenlomo.masajes' }
const hr = t => { const [h, m] = t.split(':'); return +h + m / 60 }
export default x => { const g = x.g('', '(min-width:900px) 25vw,50vw'), T = x.B.hours, a = Math.min(...T.map(h => hr(h.opens)), 24), z = Math.max(...T.map(h => hr(h.closes)), a + 1), q = v => ((hr(v) - a) / (z - a) * 100).toFixed(1)
  return `<div class="pg"><section class="he" id="inicio">${x.h(3)}<div class="fo">${x.i(0, '', '(min-width:900px) 50vw,62vw', 1)}<div><p>${x.ab}</p>${x.c()}</div></div>${x.d ? `<p class="de">${x.d}</p>` : ''}</section>
<section class="fi" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a}><em>${s.t}</em><b>${s.n}</b><strong>${s.p}</strong></button>`).join('') || x.vacio}</div></section>
<section class="an">${x.i(1, '', '(min-width:900px) 50vw,100vw')}<div><h2>${x.t.antes}</h2>${x.pol}</div></section>
<section class="se" id="horario"><h2>Horario</h2>${x.dias.map(d => `<div class="${d.hoy ? 'hoy' : ''}"><b>${d.c}</b><i>${d.h.map(h => `<u style="left:${q(h.opens)}%;width:${(q(h.closes) - q(h.opens)).toFixed(1)}%"></u>`).join('')}</i><span>${d.t}</span></div>`).join('')}</section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
