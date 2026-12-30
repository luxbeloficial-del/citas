export const letra = 'family=Special+Elite&family=Karla:wght@400;500;700'
export const ph = ['ks13', 'ks5'], gal = ['ks12', 'spa8', 'ks23', 'ks24']
export const ej = { name: 'Musgo', description: 'Una casa entre árboles con tina, vapor y masaje. Solo escuchas agua, viento y nada más.', address: 'Coatepec, Veracruz', instagram: 'musgo.spa' }
const ola = c => `<svg class="ola" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true"><path fill="${c}" d="M0 90C240 180 420 10 720 50s520 130 720 0v110H0z"/></svg>`
export default x => { const g = x.g('', '(min-width:900px) 24vw,46vw'), B = ['b1', 'b2', 'b3']; return `<div class="pg"><header>${x.mk}${x.c('b', 'Reservar')}</header>
<section class="he" id="inicio">${x.i(0, 'b1', '(min-width:900px) 55vw,100vw', 1)}<div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}</div>${ola('#fff')}</section>
<section class="ri" id="servicios"><h2>${x.t.serv}</h2>${x.s.map(s => `<button ${s.a}>${s.u ? x.sf(s, B[(s.i + 1) % 3]) : ''}<span><b>${s.n}</b>${s.d ? `<small>${s.d}.</small>` : ''}<strong>${s.t}, ${s.p}</strong><u>Reservar</u></span></button>`).join('') || x.vacio}</section>
<section class="ve">${ola('#33432f')}<div>${x.i(1, 'b3', '(min-width:900px) 40vw,90vw')}<div><h2>${x.t.antes}</h2>${x.pol}</div></div></section>
<section class="fi"><div id="horario"><h2>Horario</h2>${x.hs}</div>${x.cons.length ? `<div id="contacto"><h2>Llegar</h2>${x.con}</div>` : ''}</section>
${g.length ? `<section class="pi" id="fotos">${g.map((i, k) => i.replace('class=""', `class="${B[k % 3]}"`)).join('')}</section>` : ''}<footer>${x.fin}</footer></div>` }
