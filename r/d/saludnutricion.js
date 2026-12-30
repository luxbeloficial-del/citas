export const letra = 'family=Fredoka:wght@400;500;600'
export const ph = ['sal17', 'sal16'], gal = ['sal22', 'kh20', 'sal25', 'kh10', 'sal6']
export const ej = { name: 'Plato Lleno', description: 'Nutrióloga para gente que sí come. Sin licuados mágicos y sin quitarte la tortilla.', address: 'Colonia Americana, Guadalajara', instagram: 'platolleno.nutri', services: [['Primera consulta', 'Medidas, estudios y plan', 60, 650], ['Seguimiento', 'Ajuste del plan', 40, 450], ['Nutrición deportiva', 'Para quien entrena fuerte', 60, 750], ['Embarazo y lactancia', 'Mes con mes', 50, 600], ['Consulta en línea', 'Por videollamada', 40, 420]] }
export default x => { const g = x.g('', '(min-width:900px) 20vw,40vw'); return `<div class="pg"><section class="he" id="inicio"><div class="pl">${x.i(0, '', '(min-width:900px) 60vw,150vw', 1)}</div><div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div></section>
<section class="co" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a}><b>${s.n}</b>${s.d ? `<small>${s.d}</small>` : ''}<span>${s.t}</span><strong>${s.p}</strong></button>`).join('') || x.vacio}</div></section>
<section class="an">${x.i(1, '', '(min-width:900px) 50vw,100vw')}<div><h2>${x.t.antes}</h2>${x.pol}</div></section>
<section class="ho" id="horario"><h2>Horario</h2>${x.hs}</section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
