export const letra = 'family=Lexend:wght@400;600;800'
export const ph = ['kg26', 'kg5'], gal = ['kg10', 'gym3', 'kg7', 'gym18']
export const ej = { name: 'Entrena con Dani', category: 'Entrenamiento personal', description: 'Rutinas que sí caben en tu semana. Nos vemos en el gimnasio, en el parque o en tu sala.', address: 'Colonia Roma Sur, Ciudad de México', instagram: 'entrenacondani' }
const v = (c, t, h, k = '') => `<div class="vn ${k}" style="--c:${c}"><p class="ba"><i></i><i></i><i></i><span>${t}</span></p><div>${h}</div></div>`
export default x => { const g = x.g('', '(min-width:900px) 25vw,50vw'); return `<div class="pg"><aside>${x.mk}${x.nav()}</aside><main>
<section class="he" id="inicio"><div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div><div class="ve">${v('#ff8fc7', x.ab, x.i(0, '', '(min-width:900px) 40vw,90vw', 1))}</div></section>
<div class="ti" aria-hidden="true"><p>${x.s.concat(x.s.length ? [] : [{ n: x.n }]).map(s => `<span>${s.n}</span>`).join('').repeat(4)}</p></div>
<section class="se" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a} class="k${s.i % 4}"><small>${s.t}</small><b>${s.n}</b>${s.d ? `<span>${s.d}</span>` : ''}<strong>${s.p}</strong></button>`).join('') || x.vacio}</div></section>
<section class="in">${v('#7fe3ff', 'Horario', `<div id="horario">${x.hs}</div>`)}${v('#ffd84d', x.t.antes, x.pol)}${x.cons.length ? v('#00d696', 'Contacto', `<div id="contacto">${x.con}</div>`) : ''}${v('#ff8fc7', 'Foto', x.i(1, '', '(min-width:900px) 30vw,90vw'), 'ft')}</section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer>${x.fin}</footer></main></div>` }
