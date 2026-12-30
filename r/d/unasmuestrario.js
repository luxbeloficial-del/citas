export const letra = 'family=Gabarito:wght@400;600;800'
export const ph = ['una9', 'una2'], gal = ['nn3', 'una8', 'una6', 'una123', 'nn8', 'una5']
export const ej = { name: 'Diez Dedos', description: 'Gel, acrílico y rubber. Escoge el color del muestrario y nosotras hacemos el resto.', address: 'Colonia Chapultepec, Tijuana', instagram: 'diezdedos.nails' }
export default x => { const g = x.g('', '(min-width:900px) 25vw,50vw'); return `<div class="pg"><section class="he" id="inicio">${x.h(3)}${x.i(0, '', '(min-width:900px) 50vw,100vw', 1)}<div>${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div></section>
<section class="mu" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a}><strong>${s.p}</strong><b>${s.n}</b><span>${s.t}</span></button>`).join('') || x.vacio}</div></section>
<section class="an">${x.i(1, '', '(min-width:900px) 50vw,100vw')}<div><h2>${x.t.antes}</h2>${x.pol}</div></section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<section class="ho" id="horario"><h2>Horario</h2>${x.hs}</section><footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
