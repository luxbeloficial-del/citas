export const letra = 'family=Saira+Stencil+One&family=Saira:wght@400;600;700'
export const ph = ['gym138', 'gym8'], gal = ['kg10', 'gym1', 'kg2', 'gym135', 'gym17']
export const ej = { name: 'Local y Visita', description: 'Entrenamos por marcador: cada semana apuntas tus números y los rompes.', address: 'Colonia Independencia, Toluca', instagram: 'localyvisita.gym' }
export default x => { const g = x.g('', '(min-width:900px) 25vw,50vw'); return `<div class="pg"><section class="he" id="inicio">${x.i(0, '', '(min-width:900px) 100vw,170vw', 1)}<div class="tb">${x.h(3)}<div class="lu"><span>${x.ab}</span>${x.c()}</div></div></section>
${x.d ? `<p class="de">${x.d}</p>` : ''}<section class="ma" id="servicios"><h2>${x.t.serv}</h2>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><i>${s.m}<small>min</small></i><i>${s.p}</i></button>`).join('') || x.vacio}</section>
<section class="an">${x.i(1, '', '(min-width:900px) 50vw,100vw')}<div><h2>${x.t.antes}</h2>${x.pol}</div></section>
<section class="ho" id="horario"><h2>Horario</h2>${x.hs}</section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
