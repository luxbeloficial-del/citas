export const letra = 'family=Figtree:wght@400;600;800'
export const ph = ['kc5', 'kc3', 'kc1'], gal = ['kc8', 'gym3', 'kc4', 'kc2']
export const ej = { name: 'raíz', description: 'Movimiento lento para gente con prisa. Yoga, respiración y movilidad en grupos chicos, descalzos y sin espejos.', address: 'Barrio de Analco, Puebla', instagram: 'raiz.movimiento' }
// Las fotos van metidas entre las palabras de la descripción
const frase = x => { const w = x.d.split(' '), n = w.length; if (n < 5) return x.d + x.i(0, 'pz', '40vw', 1); return w.map((p, k) => p + (k === Math.floor(n * .26) ? ' ' + x.i(0, 'pz', '40vw', 1) : k === Math.floor(n * .66) ? ' ' + x.i(1, 'pz', '40vw', 1) : '')).join(' ') }
export default x => { const g = x.g('', '(min-width:900px) 30vw,70vw'); return `<div class="pg"><section class="he" id="inicio"><header><span>${x.ab.toLowerCase()}</span>${x.c('b')}</header><p class="fr ${x.d.length > 130 ? 'la' : ''}">${x.d ? frase(x) : x.i(0, 'gz', '100vw', 1)}</p>${x.h(2)}</section>
<section class="st" id="servicios">${x.s.map(s => `<button class="c${s.i % 5}" style="--i:${Math.min(s.i, 5)}" ${s.a}><b>${s.n}</b><strong>${s.p}</strong><span>${s.d ? s.d + '. ' : ''}${s.t}.</span>${x.sf(s)}</button>`).join('') || x.vacio}</section>
<section class="gr">${x.i(2, '', '100vw')}</section>
<section class="in"><div id="horario"><h2>horario</h2>${x.hc}</div><div><h2>${x.t.antes.toLowerCase()}</h2>${x.pol}</div><div id="contacto"><h2>dónde</h2>${x.con}</div></section>
${g.length ? `<section class="gg sc" id="fotos">${g.join('')}</section>` : ''}<footer>${x.fin}</footer></div>` }
