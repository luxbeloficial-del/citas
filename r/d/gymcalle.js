export const letra = 'family=Lilita+One&family=Outfit:wght@400;600'
export const ph = ['gym18', 'kg2'], gal = ['gym6', 'kg26', 'kg3', 'gym8', 'kg22', 'kg5']
export const ej = { name: 'La Banda', description: 'Grupos de mañana y de noche. Nadie entrena solo y siempre hay quien te eche porras.', address: 'Colonia Las Granjas, Chihuahua', instagram: 'labanda.fit' }
export default x => { const g = x.g('', '(min-width:900px) 30vw,50vw'); return `<div class="pg"><section class="he" id="inicio">${x.h(3)}<div class="ro">${x.i(0, '', '(min-width:900px) 90vw,150vw', 1)}</div><div class="su">${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div></section>
<section class="ta" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><span>${s.t}</span><strong>${s.p}</strong></button>`).join('') || x.vacio}</div></section>
<section class="an"><div><h2>${x.t.antes}</h2>${x.pol}</div>${x.i(1, '', '(min-width:900px) 50vw,94vw')}</section>
<section class="ho" id="horario"><h2>Horario</h2>${x.hs}</section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
