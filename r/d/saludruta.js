// Lo arma herramientas/disenos.mjs (acomodo corte): los cambios van en disenos.txt o en acomodos/
export const letra = 'family=Barlow+Condensed:wght@700&family=Barlow:wght@400;600;700'
export const ph = ['rh46','rh39'], gal = ['rh41','n20','kh1','rs103']
export const ej = { name: 'Kilómetro Cero', description: 'Medicina del deporte para volver a correr sin dolor.', address: 'Ciudad Deportiva, Chihuahua', instagram: 'kilometrocero', policy: 'Trae ropa deportiva y los tenis con los que corres.', services: [['Valoración deportiva', 'Fuerza y movilidad', 60, 750], ['Estudio de pisada', 'Con plantillas si hacen falta', 45, 600], ['Terapia de lesión', 'Rodilla, tobillo y cadera', 60, 700], ['Vendaje', 'Antes de tu carrera', 20, 250]] }
export default x => { const g = x.g('', '(min-width:900px) 33vw,100vw'); return `<div class="pg"><section class="he" id="inicio">${x.i(0, '', '(min-width:900px) 62vw,100vw', 1)}<div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div></section>
<section class="ba" id="servicios"><h2>${x.t.serv}</h2>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><span>${s.t}</span><strong>${s.p}</strong></button>`).join('') || x.vacio}</section>
<section class="cr">${x.i(1, '', '100vw')}<div><h2>${x.t.antes}</h2>${x.pol}</div></section>
<section class="hr" id="horario"><h2>Horario</h2>${x.hs}</section>
${g.length ? `<section class="gx" id="fotos">${g.join('')}</section>` : ''}
<section class="ct" id="contacto"><h2>Contacto</h2>${x.con}</section><footer>${x.fin}</footer></div>` }
