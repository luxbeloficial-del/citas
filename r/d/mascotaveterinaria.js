export const letra = 'family=Roboto+Condensed:wght@400;600;800'
export const ph = ['mas14', 'km17'], gal = ['km31', 'km15', 'mas1', 'km29']
export const ej = { name: 'Veterinaria Lomas', description: 'Consulta, vacunas y urgencias de día. Te explicamos qué tiene y cuánto cuesta antes de hacer cualquier cosa.', address: 'Lomas del Valle, Chihuahua', instagram: 'vetlomas', policy: 'Trae su cartilla de vacunación. Los gatos, en transportadora. Si es una urgencia, márcanos antes de salir.', services: [['Consulta general', 'Revisión de pies a cabeza, peso y temperatura', 30, 350, 'mas14'], ['Vacuna', 'Incluye registro en su cartilla', 20, 300, 'km29'], ['Desparasitación', 'Interna y externa según su peso', 20, 180, 'km28'], ['Limpieza dental', 'Con valoración previa', 90, 1200, 'mas4'], ['Revisión para gatos', 'En consultorio aparte, sin perros cerca', 30, 380, 'km17']] }
const I = { i: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.01"/>', h: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>', d: '<path d="M12 21s7-6.1 7-11.500a7 7 0 0 0-14 0C5 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>', t: '<path d="M5 4h4l2 5-2.5 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>' }
const ic = k => `<svg viewBox="0 0 24 24" width="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${I[k]}</svg>`
export default x => { const g = x.g('', '(min-width:900px) 25vw,50vw'), hoy = x.dias.find(d => d.hoy), tel = x.cons.find(c => c[0] === 'Teléfono') || x.cons.find(c => c[0] === 'Instagram')
  return `<div class="pg"><div class="tr"><p>${ic('h')}<span><b>Hoy</b>${hoy.t}</span></p>${x.dir ? `<p>${ic('d')}<span><b>Dirección</b>${x.dir}</span></p>` : ''}${tel ? `<p>${ic(tel[0] === 'Teléfono' ? 't' : 'i')}<span><b>${tel[0]}</b>${tel[1]}</span></p>` : ''}</div>
<section class="he" id="inicio">${x.i(0, '', '100vw', 1)}<div class="pa"><div class="lg">${x.B.logo ? `<img src="${x.mk.match(/src="([^"]+)"/)[1]}" alt="">` : `<span>${x.ini}</span>`}</div>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div></section>
<section class="se" id="servicios"><h2>${x.t.serv}</h2><div class="li">${x.s.map(s => `<details name="sv" ${s.i ? '' : 'open'}><summary><b>${s.n}</b><strong>${s.p}</strong></summary><div>${x.sf(s) || x.i(s.i % 2, '', '(min-width:900px) 50vw,100vw')}<h3>${s.n}</h3><p>${s.d ? s.d + '. ' : ''}Dura ${s.t}.</p><button class="b" ${s.a}>Elegir día y hora</button></div></details>`).join('') || x.vacio}</div></section>
<section class="ho">${x.i(1, '', '(min-width:900px) 50vw,100vw')}<div id="horario"><h2>Horario</h2>${x.hs}</div></section>
<section class="an"><div><h2>${x.t.antes}</h2>${x.pol}</div><div id="contacto"><h2>Contacto</h2>${x.con}</div></section>
${g.length ? `<section class="gg" id="fotos">${g.join('')}</section>` : ''}<footer>${x.fin}</footer></div>` }
// En computadora siempre queda un servicio abierto a la derecha; los navegadores viejos no cierran los demás solos
export function vive(r) {
  const l = [...r.querySelectorAll('.li details')], pc = matchMedia('(min-width:900px)')
  l.forEach(d => d.querySelector('summary').addEventListener('click', e => { if (d.open && pc.matches) return e.preventDefault(); if (!d.open) l.forEach(o => { if (o !== d) o.open = false }) }))
}
