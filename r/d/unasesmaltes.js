export const letra = 'family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800'
export const ph = ['nn5', 'nn13'], gal = ['nn3', 'una8', 'nn8', 'una6', 'una1']
export const ej = { name: 'Brillo', description: 'Más de 200 tonos en gel y esmalte. Escoge el tuyo al llegar o mándanos una foto.', address: 'Colonia Condesa, Ciudad de México', instagram: 'brillo.unas', services: [['Manicure en gel', 'Limpieza, forma y color', 60, 350], ['Uñas acrílicas', 'Con el largo que quieras', 120, 550], ['Diseño a mano', 'Dibujo en dos uñas', 30, 120], ['Pedicure', 'Exfoliación y esmalte', 60, 390], ['Baño de color', 'Sobre uña natural', 45, 260], ['Retiro de gel', 'Sin lastimar la uña', 30, 100]] }
export default x => { const g = x.g('', '(min-width:900px) 30vw,70vw'); return `<div class="pg"><section class="he${x.mio && !x.suyas ? '' : ' sf'}" id="inicio"><header>${x.nav()}</header>${x.h(1)}${x.i(0, 'fr', '(min-width:900px) 60vw,100vw', 1)}<div>${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div></section>
<section class="un" id="servicios"><h2>Escoge tu servicio</h2><div>${x.s.map(s => `<button ${s.a} class="u${s.i % 6}"><small>${s.t}</small><b>${s.n}</b><strong>${s.p}</strong></button>`).join('') || x.vacio}</div></section>
<section class="ho" id="horario">${x.i(1, '', '(min-width:900px) 50vw,100vw')}<div><h2>Horario</h2>${x.hs}<h2>${x.t.antes}</h2>${x.pol}</div></section>
${g.length ? `<section class="tr" id="fotos"><h2>${x.t.gal}</h2><div class="sc">${g.join('')}</div></section>` : ''}
<footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
