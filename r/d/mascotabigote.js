// Lo arma herramientas/disenos.mjs (acomodo tiras): los cambios van en disenos.txt o en acomodos/
export const letra = 'family=Raleway:wght@400;600;700;800'
export const ph = ['rm10','km17'], gal = ['rm15','km15','qm63','rm6']
export const ej = { name: 'Siete Vidas', description: 'Clínica solo para gatos: silencio, mantas y manos suaves.', address: 'Condesa, Ciudad de México', instagram: 'sietevidas', policy: 'Tráelo en transportadora con una manta que huela a casa.', services: [['Consulta felina', 'Revisión completa', 40, 450], ['Vacunas', 'Con registro en cartilla', 20, 350], ['Limpieza dental', 'Con valoración previa', 90, 1800], ['Cepillado y uñas', 'Sin baño', 45, 320]] }
export default x => { const g = x.g('', '(min-width:900px) 33vw,100vw'); return `<div class="pg"><section class="he" id="inicio"><div class="tt">${x.i(0, 'u', '(min-width:900px) 60vw,60vw', 1)}${x.i(1, 'd', '(min-width:900px) 20vw,40vw', 1)}<i></i></div><div class="tx">${x.h(2)}${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div></section>
<section class="gr" id="servicios"><h2>${x.t.serv}</h2>${x.s.map(s => `<button ${s.a}><b>${s.n}</b><span>${s.p} · ${s.t}</span></button>`).join('') || x.vacio}</section>
<section class="ho" id="horario"><h2>Horario</h2><div>${x.grupos.map(h => `<p><b>${h.b ? `${h.a.n} a ${h.b.n.toLowerCase()}` : h.a.n}</b><span>${h.t}</span></p>`).join('')}</div></section>
${g.length ? `<section class="gt" id="fotos">${g.slice(0, 3).join('')}</section>` : ''}
<section class="fz"><div><h2>${x.t.antes}</h2>${x.pol}</div><div id="contacto"><h2>Contacto</h2>${x.con}</div></section><footer>${x.fin}</footer></div>` }
