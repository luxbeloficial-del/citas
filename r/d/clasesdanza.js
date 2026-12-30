export const letra = 'family=Syne:wght@400;600;800'
export const ph = ['kc13', 'kc1'], gal = ['gym18', 'gym7', 'gym3', 'kc4']
export const ej = { name: 'Compás', description: 'Danza contemporánea, jazz y ritmos latinos. Entra aunque tengas dos pies izquierdos.', address: 'Colonia San Rafael, Ciudad de México', instagram: 'compas.danza', services: [['Clase muestra', 'De cualquier ritmo', 60, 90], ['Danza contemporánea', 'Principiantes e intermedios', 75, 220], ['Jazz', 'Técnica y coreografía', 60, 200], ['Salsa y bachata', 'Con o sin pareja', 60, 180], ['Clase privada', 'Bodas y quince años', 60, 520]] }
export default x => { const g = x.g('', '(min-width:900px) 25vw,60vw'); return `<div class="pg"><section class="he" id="inicio">${x.i(0, '', '(min-width:900px) 45vw,100vw', 1)}${x.h(2)}</section><section class="su">${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</section>
<section class="pa" id="servicios">${x.s.map(s => `<button ${s.a}><b>${s.n}</b><span>${s.t}</span><strong>${s.p}</strong></button>`).join('') || x.vacio}</section>
<section class="an">${x.i(1, '', '(min-width:900px) 60vw,100vw')}<div><h2>${x.t.antes}</h2>${x.pol}</div></section>
<section class="ho" id="horario"><h2>Horario</h2>${x.dias.map(d => `<div class="${d.hoy ? 'hoy' : ''} ${d.h.length ? '' : 'no'}"><b>${d.c}</b><span>${d.t}</span></div>`).join('')}</section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
