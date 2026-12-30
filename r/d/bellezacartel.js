export const letra = 'family=Big+Shoulders+Display:wght@800;900&family=Hanken+Grotesk:wght@400;500;600'
export const ph = ['kl29', 'kl13', 'pel26', 'pel1', 'pel33'], gal = ['kl8', 'kl10', 'nn26', 'kl20']
export const ej = { name: 'Nudo', description: 'Estudio de corte y color. Trabajamos el cabello como es: su caída, su textura y el tiempo que quieres darle cada mañana.', address: 'Barrio de Jalatlaco, Oaxaca', instagram: 'nudo.estudio' }
export default x => { const g = x.g('', '(min-width:900px) 50vw,100vw'); return `<div class="pg"><section class="he" id="inicio">${x.i(0, '', '100vw', 1)}${x.h(2)}<a class="fl" href="#quien" aria-label="Bajar"><svg viewBox="0 0 40 24" width="40" fill="none" stroke="currentColor" stroke-width="4"><path d="M3 3l17 17L37 3"/></svg></a></section>
<section class="qu" id="quien"><div class="mi">${[1, 2, 3, 4].map(k => x.i(k, '', '25vw')).join('')}</div><h2 data-fit="2">${x.cat || x.t.serv}</h2>${x.d ? `<p>${x.d}</p>` : ''}</section>
<section class="se" id="servicios">${x.s.map(s => `<button ${s.a}><b>${s.n}</b><span>${s.p}<small>${s.t}</small></span></button>`).join('') || x.vacio}</section>
<section class="aj" id="horario"><div class="ce"><h2>Horario</h2>${x.hs}</div><div>${x.i(2, '', '(min-width:900px) 50vw,100vw')}</div><div>${x.i(3, '', '(min-width:900px) 50vw,100vw')}</div><div class="ce ng" id="contacto"><h2>Visita</h2>${x.con}<div class="po">${x.pol}</div></div>${g.map(i => `<div>${i}</div>`).join('')}</section>
<footer><p>${x.fin}</p></footer><a class="pg-r" href="#servicios">Reservar</a></div>` }
