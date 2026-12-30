export const letra = 'family=Gloock&family=Instrument+Sans:wght@400;500;600'
export const ph = ['kb7', 'bar21', 'bar23'], gal = ['kb10', 'kb5', 'kb19', 'bar5']
export const ej = { name: 'Rivas & Hijo', description: 'Un corte bien hecho dura semanas. Atendemos a una persona a la vez, con tiempo y sin prisa.', address: 'Polanco, Ciudad de México', instagram: 'rivasehijo' }
export default x => { const g = x.g('', '(min-width:900px) 40vw,80vw'); return `<div class="pg"><header><a class="q" href="#contacto">Contacto</a>${x.c('q', x.t.cta)}</header>
<section class="he" id="inicio">${x.i(0, '', '(min-width:900px) 60vw,100vw', 1)}<div class="no">${x.h(3)}</div></section>
<section class="li" id="servicios"><h2>Servicios</h2><ul>${x.s.map(s => `<li><button ${s.a}><span>${s.n}</span><strong>${s.p}</strong><small>${s.t}</small></button></li>`).join('') || x.vacio}</ul></section>
<section class="so">${x.i(1, '', '(min-width:900px) 60vw,100vw')}<aside id="horario"><h2>Horario</h2>${x.hc}${x.dir ? `<p>${x.dir}</p>` : ''}<p>${x.ab}</p></aside></section>
${x.d ? `<p class="fr">${x.d}</p>` : ''}
<section class="am">${x.i(2)}</section>
${g.length ? `<section class="de" id="fotos">${g.join('')}</section>` : ''}
<section class="cie" id="contacto"><div><h2>Tu visita</h2>${x.pol}</div><div>${x.cot}</div></section><footer><p>${x.fin}</p>${x.c('q', 'Reservar')}</footer></div>` }
