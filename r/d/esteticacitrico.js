export const letra = 'family=Familjen+Grotesk:wght@400;500;700'
export const ph = ['ke14'], gal = ['ks23', 'ke8', 'est27', 'ks24'], usa = 1
export const ej = { name: 'Pulpa', category: 'Cabina facial', description: 'Faciales con fruta, vitamina C y las manos. Sales con la piel limpia y descansada.', address: 'Colonia Lomas del Valle, Zapopan', instagram: 'pulpa.facial' }
export default x => { const g = x.g('', '(min-width:900px) 40vw,80vw'); return `<div class="pg"><section class="he" id="inicio">${x.i(0, '', '100vw', 1)}<div>${x.h(2)}</div></section>
<section class="su"><p>${x.d || x.cat}</p>${x.c()}</section>
<section class="zi" id="servicios">${x.s.map(s => `<button ${s.a}>${s.u ? x.sf(s) : '<i></i>'}<span><strong>${s.p}</strong><b>${s.n}</b><small>${s.d ? s.d + '. ' : ''}${s.t}</small></span></button>`).join('') || x.vacio}</section>
<div class="ru" aria-hidden="true"><p>${`<span>${x.n}</span><span>${x.t.cta}</span>`.repeat(8)}</p></div>
<section class="do"><div id="horario"><h2>Horario</h2>${x.hs}</div><div><h2>${x.t.antes}</h2>${x.pol}${x.con}</div></section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer id="contacto"><p>${x.fin}</p></footer><a class="ve" href="#servicios">Reservar</a></div>` }
