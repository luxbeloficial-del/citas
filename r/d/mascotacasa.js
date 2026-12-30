export const letra = 'family=Epilogue:wght@400;600;700'
export const ph = ['km21', 'km28', 'mas8'], gal = ['km29', 'mas146', 'km17', 'mas141', 'mas4']
export const ej = { name: 'Quédate', description: 'Cuidado en casa: tu perro duerme en su cama mientras tú estás de viaje.', address: 'Colonia Condesa, Ciudad de México', instagram: 'quedate.pets', policy: 'La primera visita es para conocernos. Déjanos su comida, sus medicinas y el teléfono de su veterinario.', services: [['Primera visita', 'Para que nos conozca', 45, 0], ['Visita de paseo', 'Paseo, agua y comida', 45, 180], ['Día completo', 'De nueve a siete', 600, 450], ['Noche en casa', 'Dormimos con él', 720, 700], ['Baño a domicilio', 'Con su propia toalla', 90, 420]] }
export default x => { const g = x.g('', '(min-width:900px) 33vw,72vw'); return `<div class="pg"><header>${x.mk}${x.c('c')}</header><section class="he" id="inicio">${x.h(3)}${x.i(0, '', '(min-width:900px) 100vw,130vw', 1)}${x.d ? `<p>${x.d}</p>` : ''}</section>
<section class="se" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a}><b>${s.n}</b>${s.d ? `<small>${s.d}</small>` : ''}<span>${s.t}, ${s.p}</span></button>`).join('') || x.vacio}</div></section>
<section class="an">${x.i(1, '', '(min-width:900px) 50vw,100vw')}<div><h2>${x.t.antes}</h2>${x.pol}</div></section>
<section class="ho" id="horario">${x.i(2, '', '(min-width:900px) 34vw,70vw')}<div><h2>Horario</h2>${x.hs}</div></section>
${g.length ? `<section class="gg sc" id="fotos">${g.join('')}</section>` : ''}<footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
