export const letra = 'family=Zilla+Slab:wght@400;600;700'
export const ph = ['sal122', 'kh1'], gal = ['sal121', 'sal6', 'kh20', 'sal7', 'sal4']
export const ej = { name: 'Dr. Andrés Molina', description: 'Medicina interna. Consulta sin prisa y receta que sí se entiende.', address: 'Colonia Roma, Ciudad de México', instagram: 'dr.andresmolina' }
export default x => { const g = x.g('', '(min-width:900px) 25vw,50vw'); return `<div class="pg"><section class="he" id="inicio">${x.i(0, '', '(min-width:900px) 60vw,140vw', 1)}</section><main class="rx"><div class="ca">${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}<p class="ab">${x.ab}</p></div>
<section id="servicios"><h2>${x.t.serv}</h2>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><strong>${s.p}</strong><span>${s.d ? s.d + '. ' : ''}${s.t.replace(/ /g, '\u00a0')}</span></button>`).join('') || x.vacio}${x.c()}</section>
<section><h2>${x.t.antes}</h2>${x.pol}</section><section id="horario"><h2>Horario</h2>${x.hs}</section><section id="contacto">${x.con}</section></main>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : x.i(1, 'un', '100vw')}<footer>${x.fin}</footer></div>` }
