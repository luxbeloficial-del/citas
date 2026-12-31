// Lo arma herramientas/disenos.mjs (acomodo agenda): los cambios van en disenos.txt o en acomodos/
export const letra = 'family=Space+Grotesk:wght@400;600;700'
export const ph = ['rt33','rt12'], gal = ['rt45','rt30','rt24','rt51']
export const ej = { name: 'Media Sesión', description: 'Tatuajes chicos en una hora, con precio desde el inicio.', address: 'Del Valle, Ciudad de México', instagram: 'mediasesion' }
export default x => { const g = x.g('', '(min-width:900px) 20vw,42vw'); return `<div class="pg"><section class="he" id="inicio"><header>${x.mk}${x.tel ? `<a class="te" href="${x.tel}">Llamar</a>` : `<a class="te" href="#contacto">Contacto</a>`}</header><div class="fo">${x.i(0, '', '(min-width:900px) 60vw,100vw', 1)}</div><div class="hy"><p class="${x.abre ? 'si' : ''}">${x.ab}</p>${x.h(3)}${x.d ? `<p>${x.d}</p>` : ''}${x.c()}</div></section>
<section class="bl" id="servicios"><h2>${x.t.serv}</h2><div>${x.s.map(s => `<button ${s.a}><i><b>${s.m < 60 || s.m % 60 ? s.m : s.m / 60}</b><small>${s.m < 60 || s.m % 60 ? 'min' : 'h'}</small></i><span><b>${s.n}</b><em>${s.p}</em></span></button>`).join('') || x.vacio}</div></section>
<section class="se" id="horario"><h2>Horario</h2><div class="sc">${x.dias.map(d => `<p class="${d.hoy ? 'hoy' : ''}${d.h.length ? '' : ' no'}"><b>${d.c}</b><span>${d.t}</span></p>`).join('')}</div></section>
<section class="mi">${x.i(1, '', '(min-width:900px) 50vw,100vw')}<div><h2>${x.t.antes}</h2>${x.pol}</div></section>
${g.length ? `<section class="gc sc" id="fotos">${g.join('')}</section>` : ''}
<section class="cc" id="contacto"><h2>Contacto</h2>${x.con}</section><footer>${x.fin}</footer></div>` }
