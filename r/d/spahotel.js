export const letra = 'family=Forum&family=Mulish:wght@400;500;600'
export const ph = ['ks8', 'spa5', 'ks22', 'ks5'], gal = ['ks9', 'spa9', 'spa26', 'spa2', 'spa6']
export const ej = { name: 'Casa Tule', category: 'Hotel y spa', description: 'Doce cuartos, una alberca y un spa abierto también a quien solo viene a pasar la tarde.', address: 'Sayulita, Nayarit', instagram: 'casatule.spa' }
export default x => { const g = x.g('', '(min-width:900px) 26vw,60vw'); return `<div class="pg"><header>${x.ham}<a class="mk" href="#inicio"><span>${x.n}</span></a>${x.c('b', 'Reservar')}</header>${x.menu}
<section class="he" id="inicio">${x.i(0, '', '100vw', 1)}<p>${x.ab}</p></section><section class="ti">${x.h(2)}${x.d ? `<p>${x.d}</p>` : ''}</section>
<section class="ta" id="servicios"><h2>${x.t.serv}</h2><div class="cb" aria-hidden="true"><span>Tratamiento</span><span>Duración</span><span>Precio</span></div>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><em>${s.t}</em><strong>${s.p}</strong>${s.d ? `<small>${s.d}</small>` : ''}</button>`).join('') || x.vacio}</section>
<section class="es">${x.i(1, '', '(min-width:900px) 46vw,100vw')}<div><h2>${x.t.antes}</h2>${x.pol}</div>${x.i(2, '', '(min-width:900px) 30vw,60vw')}${x.i(3, '', '(min-width:900px) 40vw,100vw')}<div id="horario"><h2>Horario</h2>${x.hc}</div></section>
${g.length ? `<section class="ca sc" id="fotos">${g.join('')}</section>` : ''}
<section class="cn" id="contacto"><h2>${x.dir ? 'Cómo llegar' : 'Contacto'}</h2>${x.cot}</section>${x.mapa}<footer><b>${x.n}</b><p>${x.fin}</p></footer></div>` }
