export const letra = 'family=Lexend+Deca:wght@400;600;700'
export const ph = ['sal4', 'sal13'], gal = ['sal7', 'kh9', 'sal21', 'sal30', 'kh1']
export const ej = { name: 'Clínica Norte 50', description: 'Seis especialidades en un piso. Llegas a tu hora y pasas a tu hora.', address: 'Colonia Lindavista, Ciudad de México', instagram: 'clinicanorte50' }
export default x => { const g = x.g('', '(min-width:900px) 33vw,100vw'), fl = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M12.500 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3.200"/></svg>'; return `<div class="pg"><section class="he" id="inicio"><div class="l1">${x.h(3)}</div>${x.i(0, '', '100vw', 1)}${x.d ? `<p>${x.d}</p>` : ''}</section>
<section class="di" id="servicios">${x.s.map(s => `<button ${s.a}><i>${String.fromCharCode(65 + s.i % 26)}</i><b>${s.n}</b><span>${s.t}, ${s.p}</span>${fl}</button>`).join('') || x.vacio}</section>
<section class="in"><div class="ho" id="horario"><h2>Horario</h2><p>${x.ab}</p>${x.hc}</div><div class="an"><h2>${x.t.antes}</h2>${x.pol}</div>${x.i(1, '', '(min-width:900px) 33vw,100vw')}</section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer id="contacto">${x.con}<p>${x.fin}</p></footer></div>` }
