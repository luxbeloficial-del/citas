// Lo arma herramientas/disenos.mjs (acomodo circulo): los cambios van en disenos.txt o en acomodos/
export const letra = 'family=Montserrat:wght@400;600;700;800'
export const ph = ['km31','rm16'], gal = ['mas4','rm1','n141','rm32']
export const ej = { name: 'Tráela', description: 'Adiestramiento con premios, juego y mucha paciencia.', address: 'San Pedro, Nuevo León', instagram: 'traela', policy: 'Trae su correa y sus premios favoritos.', services: [['Primera sesión', 'Conocemos a tu perro', 45, 350], ['Obediencia básica', 'Sentado, quieto y ven', 60, 420], ['Cachorros', 'Buenos hábitos desde el inicio', 45, 380], ['Paseo sin jalones', 'En la calle', 60, 450]] }
export default x => { const g = x.g('', '(min-width:900px) 18vw,40vw'); return `<div class="pg"><section class="he" id="inicio"><div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}</div><div class="rdo">${x.i(0, '', '(min-width:900px) 52vw,108vw', 1)}</div>${x.c()}</section>
<section class="ps" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><span>${s.t}</span><strong>${s.p}</strong></button>`).join('') || x.vacio}</div></section>
<section class="ju"><div class="rdo">${x.i(1, '', '(min-width:900px) 34vw,80vw')}</div><div><h2>${x.t.antes}</h2>${x.pol}</div></section>
${g.length ? `<section class="bu sc" id="fotos">${g.join('')}</section>` : ''}
<section class="fo"><div id="horario"><h2>Horario</h2>${x.hs}</div><div id="contacto"><h2>Contacto</h2>${x.con}</div></section><footer>${x.fin}</footer></div>` }
