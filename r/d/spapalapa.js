export const letra = 'family=Shrikhand&family=Outfit:wght@400;600'
export const ph = ['spa39', 'ks9'], gal = ['spa24', 'ks8', 'spa40', 'spa2']
export const ej = { name: 'Brisa Mar', description: 'Masajes bajo la palapa, a veinte pasos del agua. Llegas descalzo.', address: 'Playa Zicatela, Puerto Escondido', instagram: 'brisamar.masajes' }
const sello = '<svg viewBox="0 0 120 60" width="120" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="30" cy="30" r="27"/><circle cx="30" cy="30" r="19"/><path d="M58 16c8-5 14 5 22 0s14 5 22 0 10 2 16 0M60 27c8-5 14 5 22 0s14 5 22 0 8 2 14 0M60 38c8-5 14 5 22 0s14 5 22 0 8 2 14 0"/></svg>'
export default x => { const g = x.g('', '(min-width:900px) 24vw,70vw'); return `<div class="pg"><section class="he" id="inicio"><div class="po">${x.i(0, '', '(min-width:900px) 50vw,92vw', 1)}<b class="es">${x.ini}</b>${sello}</div><div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div></section>
<section class="bo" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a}><span><b>${s.n}</b>${s.d ? `<small>${s.d}</small>` : ''}<em>${s.t}</em></span><strong>${s.p}</strong></button>`).join('') || x.vacio}</div></section>
<section class="so">${x.i(1, '', '100vw')}<div><h2>${x.t.antes}</h2>${x.pol}</div></section>
${g.length ? `<section class="ca sc" id="fotos">${g.map(i => `<figure>${i}</figure>`).join('')}</section>` : ''}
<section class="re" id="contacto"><div id="horario"><h2>Horario</h2>${x.hc}</div>${x.cons.length ? `<div class="di"><b class="es">${x.ini}</b><h2>Cómo llegar</h2>${x.con}</div>` : ''}</section><footer>${x.fin}</footer></div>` }
