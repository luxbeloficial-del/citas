export const letra = 'family=Archivo:wdth,wght@125,900;100,500;100,700'
export const ph = ['kg16', 'kg14'], gal = ['gym2', 'kg3', 'gym17', 'kg2'], usa = 2
export const ej = { name: 'Doble Carga', description: 'Entrenamiento de fuerza en grupos de seis. Llegas, calientas y cargas. Nosotros llevamos la cuenta.', address: 'San Jerónimo, Monterrey', instagram: 'doblecarga' }
export default x => { const g = x.g('', '(min-width:900px) 50vw,100vw'); return `<div class="pg"><section class="he" id="inicio">${x.i(0, '', '100vw', 1)}<div>${x.h(3)}${x.c()}</div></section>
<section class="fi" id="servicios">${x.s.map(s => `<button ${s.a}><b>${s.n}</b><span><strong>${s.p}</strong><small>${s.t}</small></span></button>`).join('') || `<div>${x.vacio}</div>`}</section>
<section class="tx">${x.i(1, '', '(min-width:900px) 50vw,100vw')}<div>${x.d ? `<p class="gr">${x.d}</p>` : ''}<h2>${x.t.antes}</h2>${x.pol}</div></section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}
<section class="ab"><div id="horario"><h2>${x.abre ? 'Abierto' : 'Horario'}</h2>${x.hs}</div><div id="contacto">${x.con}<p>${x.fin}</p></div></section></div>` }
