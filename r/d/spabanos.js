export const letra = 'family=Bellefair&family=Nunito+Sans:opsz,wght@6..12,400;6..12,600'
export const ph = ['spa10', 'ks27'], gal = ['spa8', 'ks22', 'spa9', 'spa5']
export const ej = { name: 'Baños del Canal', description: 'Circuito de agua fría, tibia y caliente bajo arcos de cantera, con masaje al terminar.', address: 'Centro histórico, Querétaro', instagram: 'banosdelcanal' }
export default x => { const g = x.g('', '(min-width:900px) 50vw,100vw'); return `<div class="pg">${x.i(1, 'fo', '100vw')}<header>${x.nav()}</header>
<section class="he" id="inicio"><svg viewBox="0 0 80 40" width="80" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 14c10-10 18-10 26 0s16 10 25 0 16-10 25 0M2 28c10-10 18-10 26 0s16 10 25 0 16-10 25 0"/></svg>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}</section>
<section class="ca sc" id="servicios">${x.s.map(s => `<button ${s.a}>${x.sf(s) || x.i(1)}<span><b>${s.n}</b><small>${s.t}, ${s.p}</small></span></button>`).join('') || x.vacio}</section>
<a class="fr" href="#servicios"><span>${x.ab}</span><b>${x.t.cta}</b></a>
<section class="ar">${x.i(0, '', '(min-width:900px) 50vw,100vw')}<div><h2>${x.t.antes}</h2>${x.pol}</div></section>
<section class="ho" id="horario"><h2>Horario</h2><div>${x.dias.map(d => `<p class="${d.hoy ? 'hoy' : ''}"><b>${d.c}</b><span>${d.t}</span></p>`).join('')}</div></section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
