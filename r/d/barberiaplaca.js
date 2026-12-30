export const letra = 'family=Holtwood+One+SC&family=Barlow+Condensed:wght@500;600;700'
export const ph = ['kb16', 'kb15', 'kb10', 'kb25'], gal = ['bar28', 'kb21', 'bar9', 'kb18']
export const ej = { name: 'La Navaja de Tomás', description: 'Barbería de barrio desde hace tres generaciones. Tijera, navaja y buena plática.', address: 'Calle Hidalgo 48, Centro, Puebla', instagram: 'lanavajadetomas' }
export default x => `<div class="pg"><header class="to"><p>${x.dir || x.cat}</p>${x.nav()}</header>
<section class="pl" id="inicio"><div><p>${x.cat}</p>${x.h(3)}<p>${x.ab}</p></div>${x.c()}</section>
<section class="cu" id="servicios">${x.i(0, 'a', '(min-width:800px) 50vw,100vw', 1)}${x.i(1, 'b', '50vw')}${x.i(2, 'c', '50vw')}<div><h2>Servicios</h2>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><strong>${s.p}</strong><small>${s.d ? s.d + '. ' : ''}${s.t}</small></button>`).join('') || x.vacio}</div></section>
<section class="qu" id="horario">${x.i(3, '', '(min-width:800px) 66vw,100vw')}<div>${x.d ? `<p class="d">${x.d}</p>` : ''}<h2>Horario</h2>${x.hs}</div></section>
${x.g().length ? `<section class="fo" id="fotos">${x.g('', '(min-width:800px) 25vw,50vw').join('')}</section>` : ''}
<section class="fi" id="contacto"><h2>Antes de venir</h2>${x.pol}${x.c('b', 'Apartar mi lugar')}<hr>${x.con}<small>${x.fin}</small></section></div>`
