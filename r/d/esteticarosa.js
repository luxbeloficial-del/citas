export const letra = 'family=Sorts+Mill+Goudy:ital@0;1&family=Mulish:wght@400;600'
export const ph = ['est9', 'est33'], gal = ['ke5', 'est152', 'est41', 'est6', 'ks23']
export const ej = { name: 'Leche y Rosas', description: 'Hidratación, limpieza y depilación. Un consultorio chico, con luz de día.', address: 'Coyoacán, Ciudad de México', instagram: 'lecheyrosas' }
export default x => { const g = x.g('', '(min-width:900px) 40vw,72vw'); return `<div class="pg"><header>${x.mk}<a href="#servicios">Reservar</a></header><section class="he" id="inicio">${x.i(0, '', '(min-width:900px) 50vw,100vw', 1)}<div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}</div></section>
<section class="ro" id="servicios"><h2>${x.t.serv}</h2><ul>${x.s.map(s => `<li><button ${s.a}><b>${s.n}</b>${s.d ? `<small>${s.d}</small>` : ''}<span>${s.t}</span><strong>${s.p}</strong></button></li>`).join('')}</ul>${x.s.length ? '' : x.vacio}</section>
<section class="an">${x.i(1, '', '(min-width:900px) 45vw,100vw')}<div><h2>${x.t.antes}</h2>${x.pol}</div></section>
${g.length ? `<section class="gg sc" id="fotos">${g.join('')}</section>` : ''}<section class="ho" id="horario"><h2>Horario</h2>${x.hc}</section><footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
