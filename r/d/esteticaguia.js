export const letra = 'family=Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400&family=Figtree:wght@400;500;600'
export const ph = ['est6', 'est4'], gal = ['est1', 'ks23', 'ke5', 'est2']
export const ej = { name: 'Doctora Villaseñor', category: 'Medicina estética', description: 'Medicina estética con consulta antes de cada tratamiento. Primero vemos tu piel y después decidimos juntas.', address: 'Santa Fe, Ciudad de México', instagram: 'dravillasenor' }
export default x => { const g = x.g('', '(min-width:900px) 30vw,70vw'); return `<div class="pg"><header>${x.mk}${x.nav()}</header>
<section class="he" id="inicio"><div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}</div><div class="qu" id="servicios"><h2>${x.mio ? '¿Qué te gustaría tratar?' : '¿Qué necesitas?'}</h2>${x.s.map(s => `<a href="#s${s.i}">${s.n}</a>`).join('') || x.vacio}</div></section>
<section class="fr">${x.i(0, '', '100vw', 1)}</section>
<section class="ti sc">${x.s.map(s => `<article id="s${s.i}"><h3>${s.n}</h3>${s.d ? `<p>${s.d}.</p>` : ''}<dl><div><dt>Duración</dt><dd>${s.t}</dd></div><div><dt>Precio</dt><dd>${s.p}</dd></div></dl><button ${s.a}>Ver fechas</button></article>`).join('')}</section>
<section class="pa"><h2>Cómo es tu cita</h2><ol><li><b>Elige y reserva</b><p>Escoge servicio, día y hora. ${x.B.auto_confirm ? 'Tu lugar queda apartado al momento.' : 'Te confirmamos lo antes posible.'}</p></li><li><b>Antes de venir</b>${x.pol}</li><li id="horario"><b>Te recibimos</b>${x.hc}</li></ol></section>
<section class="lu" id="contacto">${x.i(1, '', '(min-width:900px) 50vw,100vw')}<div><h2>${x.dir ? 'Ubicación' : 'Contacto'}</h2>${x.con}</div></section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer>${x.fin}</footer></div>` }
