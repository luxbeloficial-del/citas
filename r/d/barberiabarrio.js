export const letra = 'family=Bowlby+One&family=Barlow+Semi+Condensed:wght@500;700'
export const ph = ['bar9', 'bar106', 'kb5'], gal = ['kb15', 'bar28', 'kb9', 'kb27', 'bar5', 'bar12']
export const ej = { name: 'Esquina 32', description: 'Fades, líneas y diseños. Pasa con tu foto y te lo dejamos igual.', address: 'Colonia Doctores, Ciudad de México', instagram: 'esquina32.cortes' }
export default x => { const g = x.g('', '(min-width:900px) 25vw,50vw'); return `<div class="pg"><section class="he" id="inicio"><div class="t1">${x.h(3)}</div>${x.i(0, '', '(min-width:900px) 50vw,88vw', 1)}<p class="et">${x.ab}</p>${x.c()}</section>
${x.d ? `<p class="de">${x.d}</p>` : ''}<section class="nu" id="servicios">${x.s.map(s => `<button ${s.a}><strong>${s.p}</strong><b>${s.n}</b><span>${s.t}</span></button>`).join('') || x.vacio}</section>
<section class="dos">${x.i(1, '', '(min-width:900px) 40vw,60vw')}<div><h2>${x.t.antes}</h2>${x.pol}</div></section>
<section class="ho" id="horario"><h2>Horario</h2>${x.hs}</section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
